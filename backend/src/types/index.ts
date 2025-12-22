import { Request } from 'express';
import { User } from '@prisma/client';

export interface AuthenticatedRequest extends Request {
  user?: User;
}

export interface ApiResponse<T = any> {
  success: boolean;
  data?: T;
  error?: ApiError;
  meta?: PaginationMeta;
}

export interface ApiError {
  code: string;
  message: string;
  details?: any;
}

export interface PaginationMeta {
  page?: number;
  perPage?: number;
  total?: number;
  hasMore?: boolean;
  nextCursor?: string;
}

export interface JWTPayload {
  userId: string;
  type: 'access' | 'refresh';
  iat?: number;
  exp?: number;
}

export interface TokenPair {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

export interface DeviceInfo {
  userAgent?: string;
  ip?: string;
  deviceType?: string;
  os?: string;
  browser?: string;
}

// User-related types
export type UserSubscriptionTier = 'free' | 'pro' | 'premium';
export type UserSubscriptionStatus = 'active' | 'cancelled' | 'expired';

// Monitor-related types
export type MonitorStatus = 'active' | 'paused' | 'error';
export type SelectorType = 'css' | 'xpath' | 'text' | 'screenshot' | 'api';
export type ComparisonMode = 'exact' | 'contains' | 'regex' | 'visual';

// Notification types
export type NotificationType =
  | 'monitor_changed'
  | 'monitor_error'
  | 'subscription_renewal'
  | 'bill_analysis_complete'
  | 'price_alert';

export type NotificationChannel = 'push' | 'email' | 'sms';

// Error codes
export enum ErrorCode {
  VALIDATION_ERROR = 'VALIDATION_ERROR',
  UNAUTHORIZED = 'UNAUTHORIZED',
  TOKEN_EXPIRED = 'TOKEN_EXPIRED',
  FORBIDDEN = 'FORBIDDEN',
  NOT_FOUND = 'NOT_FOUND',
  CONFLICT = 'CONFLICT',
  LIMIT_EXCEEDED = 'LIMIT_EXCEEDED',
  RATE_LIMIT_EXCEEDED = 'RATE_LIMIT_EXCEEDED',
  INTERNAL_ERROR = 'INTERNAL_ERROR',
  SERVICE_UNAVAILABLE = 'SERVICE_UNAVAILABLE',
  EMAIL_NOT_VERIFIED = 'EMAIL_NOT_VERIFIED',
  INVALID_CREDENTIALS = 'INVALID_CREDENTIALS',
}

