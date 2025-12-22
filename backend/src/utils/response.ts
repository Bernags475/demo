import { Response } from 'express';
import { ApiResponse, ApiError, ErrorCode } from '../types';
import { logger } from './logger';

export const successResponse = <T>(
  res: Response,
  data: T,
  statusCode: number = 200,
  meta?: any
): Response => {
  const response: ApiResponse<T> = {
    success: true,
    data,
    ...(meta && { meta }),
  };
  return res.status(statusCode).json(response);
};

export const errorResponse = (
  res: Response,
  code: ErrorCode | string,
  message: string,
  statusCode: number = 400,
  details?: any
): Response => {
  const error: ApiError = {
    code,
    message,
    ...(details && { details }),
  };

  const response: ApiResponse = {
    success: false,
    error,
  };

  // Log errors (except validation errors)
  if (statusCode >= 500) {
    logger.error(`Error ${code}: ${message}`, { details });
  }

  return res.status(statusCode).json(response);
};

export class AppError extends Error {
  constructor(
    public code: ErrorCode | string,
    public message: string,
    public statusCode: number = 400,
    public details?: any
  ) {
    super(message);
    this.name = 'AppError';
    Error.captureStackTrace(this, this.constructor);
  }
}

// Predefined error responses
export const unauthorized = (res: Response, message: string = 'Unauthorized') =>
  errorResponse(res, ErrorCode.UNAUTHORIZED, message, 401);

export const forbidden = (res: Response, message: string = 'Forbidden') =>
  errorResponse(res, ErrorCode.FORBIDDEN, message, 403);

export const notFound = (res: Response, message: string = 'Resource not found') =>
  errorResponse(res, ErrorCode.NOT_FOUND, message, 404);

export const conflict = (res: Response, message: string, details?: any) =>
  errorResponse(res, ErrorCode.CONFLICT, message, 409, details);

export const validationError = (res: Response, details: any) =>
  errorResponse(res, ErrorCode.VALIDATION_ERROR, 'Validation error', 400, details);

export const rateLimitExceeded = (res: Response, retryAfter?: number) =>
  errorResponse(
    res,
    ErrorCode.RATE_LIMIT_EXCEEDED,
    'Too many requests. Please try again later.',
    429,
    { retryAfter }
  );

export const internalError = (res: Response, message: string = 'Internal server error') =>
  errorResponse(res, ErrorCode.INTERNAL_ERROR, message, 500);

