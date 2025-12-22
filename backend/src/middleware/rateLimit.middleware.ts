import rateLimit from 'express-rate-limit';
import { redis } from '../config/redis';
import { config } from '../config/env';
import { Request, Response } from 'express';
import { rateLimitExceeded } from '../utils/response';

// Redis store for rate limiting (distributed)
class RedisStore {
  prefix: string;

  constructor(prefix: string = 'rl:') {
    this.prefix = prefix;
  }

  async increment(key: string): Promise<{ totalHits: number; resetTime: Date | undefined }> {
    const redisKey = `${this.prefix}${key}`;
    const ttl = config.rateLimit.windowMs / 1000;

    const current = await redis.incr(redisKey);

    if (current === 1) {
      await redis.expire(redisKey, ttl);
    }

    const ttlRemaining = await redis.ttl(redisKey);
    const resetTime = ttlRemaining > 0 ? new Date(Date.now() + ttlRemaining * 1000) : undefined;

    return {
      totalHits: current,
      resetTime,
    };
  }

  async decrement(key: string): Promise<void> {
    const redisKey = `${this.prefix}${key}`;
    await redis.decr(redisKey);
  }

  async resetKey(key: string): Promise<void> {
    const redisKey = `${this.prefix}${key}`;
    await redis.del(redisKey);
  }
}

const redisStore = new RedisStore();

// Global API rate limiter
export const apiLimiter = rateLimit({
  windowMs: config.rateLimit.windowMs,
  max: config.rateLimit.maxRequests,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    rateLimitExceeded(res);
  },
  // Use Redis store for distributed rate limiting
  store: {
    async increment(key: string) {
      return redisStore.increment(key);
    },
    async decrement(key: string) {
      await redisStore.decrement(key);
    },
    async resetKey(key: string) {
      await redisStore.resetKey(key);
    },
  } as any,
});

// Strict limiter for auth endpoints
export const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 5, // 5 attempts
  skipSuccessfulRequests: true,
  standardHeaders: true,
  legacyHeaders: false,
  handler: (req: Request, res: Response) => {
    rateLimitExceeded(res, 900); // 15 minutes in seconds
  },
  store: {
    async increment(key: string) {
      return redisStore.increment(`auth:${key}`);
    },
    async decrement(key: string) {
      await redisStore.decrement(`auth:${key}`);
    },
    async resetKey(key: string) {
      await redisStore.resetKey(`auth:${key}`);
    },
  } as any,
});

