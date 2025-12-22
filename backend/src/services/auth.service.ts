import { prisma } from '../config/database';
import { redis } from '../config/redis';
import { hashPassword, comparePassword } from '../utils/password';
import { generateTokenPair, verifyRefreshToken, hashToken } from '../utils/jwt';
import { AppError } from '../utils/response';
import { ErrorCode, DeviceInfo, TokenPair } from '../types';
import { User } from '@prisma/client';
import crypto from 'crypto';

export class AuthService {
  async register(
    email: string,
    password: string,
    firstName?: string,
    lastName?: string,
    timezone?: string
  ): Promise<{ user: Omit<User, 'passwordHash'>; tokens: TokenPair }> {
    // Check if user already exists
    const existingUser = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (existingUser) {
      throw new AppError(ErrorCode.CONFLICT, 'User with this email already exists', 409);
    }

    // Hash password
    const passwordHash = await hashPassword(password);

    // Create user
    const user = await prisma.user.create({
      data: {
        email: email.toLowerCase(),
        passwordHash,
        firstName,
        lastName,
        timezone: timezone || 'UTC',
      },
    });

    // Generate tokens
    const tokens = generateTokenPair(user.id);

    // Store refresh token
    await this.storeRefreshToken(user.id, tokens.refreshToken);

    // Remove password hash from response
    const { passwordHash: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      tokens,
    };
  }

  async login(
    email: string,
    password: string,
    deviceInfo?: DeviceInfo
  ): Promise<{ user: Omit<User, 'passwordHash'>; tokens: TokenPair }> {
    // Find user
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    if (!user) {
      throw new AppError(ErrorCode.INVALID_CREDENTIALS, 'Invalid email or password', 401);
    }

    // Check if account is deleted
    if (user.deletedAt) {
      throw new AppError(ErrorCode.FORBIDDEN, 'Account has been deleted', 403);
    }

    // Verify password
    const isPasswordValid = await comparePassword(password, user.passwordHash);

    if (!isPasswordValid) {
      throw new AppError(ErrorCode.INVALID_CREDENTIALS, 'Invalid email or password', 401);
    }

    // Check email verification (optional - can be enforced in production)
    // if (!user.emailVerified) {
    //   throw new AppError(ErrorCode.EMAIL_NOT_VERIFIED, 'Please verify your email first', 403);
    // }

    // Generate tokens
    const tokens = generateTokenPair(user.id);

    // Store refresh token
    await this.storeRefreshToken(user.id, tokens.refreshToken, deviceInfo);

    // Update last login
    await prisma.user.update({
      where: { id: user.id },
      data: { lastLoginAt: new Date() },
    });

    // Remove password hash from response
    const { passwordHash: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      tokens,
    };
  }

  async refreshTokens(refreshToken: string): Promise<TokenPair> {
    // Verify refresh token
    const payload = verifyRefreshToken(refreshToken);

    // Check if token exists in database
    const tokenHash = hashToken(refreshToken);
    const storedToken = await prisma.refreshToken.findUnique({
      where: { tokenHash },
    });

    if (!storedToken || storedToken.revoked) {
      throw new AppError(ErrorCode.UNAUTHORIZED, 'Invalid or revoked refresh token', 401);
    }

    // Check if token is expired
    if (storedToken.expiresAt < new Date()) {
      throw new AppError(ErrorCode.TOKEN_EXPIRED, 'Refresh token has expired', 401);
    }

    // Generate new token pair
    const tokens = generateTokenPair(payload.userId);

    // Store new refresh token
    await this.storeRefreshToken(payload.userId, tokens.refreshToken, storedToken.deviceInfo as DeviceInfo);

    // Revoke old refresh token
    await prisma.refreshToken.update({
      where: { id: storedToken.id },
      data: { revoked: true },
    });

    return tokens;
  }

  async logout(refreshToken: string): Promise<void> {
    const tokenHash = hashToken(refreshToken);

    await prisma.refreshToken.updateMany({
      where: { tokenHash },
      data: { revoked: true },
    });

    // Also clear from Redis if you're caching user sessions
    // await redis.del(`session:${userId}`);
  }

  async logoutAllDevices(userId: string): Promise<void> {
    await prisma.refreshToken.updateMany({
      where: { userId },
      data: { revoked: true },
    });
  }

  async verifyEmail(token: string): Promise<void> {
    // In a real implementation, you would:
    // 1. Look up the verification token
    // 2. Check if it's expired
    // 3. Update user.emailVerified = true
    // 4. Delete the verification token

    // For now, this is a placeholder
    throw new Error('Not implemented');
  }

  async forgotPassword(email: string): Promise<void> {
    const user = await prisma.user.findUnique({
      where: { email: email.toLowerCase() },
    });

    // Don't reveal if user exists (security best practice)
    if (!user) {
      return;
    }

    // Generate password reset token
    const resetToken = crypto.randomBytes(32).toString('hex');
    const resetTokenHash = hashToken(resetToken);
    const expiresAt = new Date(Date.now() + 3600000); // 1 hour

    // Store reset token in Redis
    await redis.setex(`password-reset:${resetTokenHash}`, 3600, user.id);

    // Send email with reset link (implement later)
    // await sendEmail(user.email, 'Password Reset', `Reset link: ${resetToken}`);
  }

  async resetPassword(token: string, newPassword: string): Promise<void> {
    const tokenHash = hashToken(token);
    const userId = await redis.get(`password-reset:${tokenHash}`);

    if (!userId) {
      throw new AppError(ErrorCode.UNAUTHORIZED, 'Invalid or expired reset token', 401);
    }

    // Hash new password
    const passwordHash = await hashPassword(newPassword);

    // Update user password
    await prisma.user.update({
      where: { id: userId },
      data: { passwordHash },
    });

    // Delete reset token
    await redis.del(`password-reset:${tokenHash}`);

    // Revoke all refresh tokens (force re-login)
    await this.logoutAllDevices(userId);
  }

  private async storeRefreshToken(
    userId: string,
    refreshToken: string,
    deviceInfo?: DeviceInfo
  ): Promise<void> {
    const tokenHash = hashToken(refreshToken);
    const expiresAt = new Date(Date.now() + 7 * 24 * 60 * 60 * 1000); // 7 days

    await prisma.refreshToken.create({
      data: {
        userId,
        tokenHash,
        expiresAt,
        deviceInfo: deviceInfo as any,
      },
    });
  }

  async getUserById(userId: string): Promise<Omit<User, 'passwordHash'> | null> {
    const user = await prisma.user.findUnique({
      where: { id: userId },
    });

    if (!user) {
      return null;
    }

    const { passwordHash: _, ...userWithoutPassword } = user;
    return userWithoutPassword;
  }
}

export const authService = new AuthService();

