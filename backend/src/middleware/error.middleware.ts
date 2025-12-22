import { Request, Response, NextFunction } from 'express';
import { AppError, errorResponse, internalError } from '../utils/response';
import { ErrorCode } from '../types';
import { logger } from '../utils/logger';
import { Prisma } from '@prisma/client';

export const errorHandler = (
  error: Error,
  req: Request,
  res: Response,
  // eslint-disable-next-line @typescript-eslint/no-unused-vars
  next: NextFunction
): void => {
  logger.error('Error occurred:', {
    error: error.message,
    stack: error.stack,
    path: req.path,
    method: req.method,
  });

  // Handle AppError (custom errors)
  if (error instanceof AppError) {
    errorResponse(res, error.code, error.message, error.statusCode, error.details);
    return;
  }

  // Handle Prisma errors
  if (error instanceof Prisma.PrismaClientKnownRequestError) {
    if (error.code === 'P2002') {
      errorResponse(
        res,
        ErrorCode.CONFLICT,
        'A record with this unique field already exists',
        409
      );
      return;
    }

    if (error.code === 'P2025') {
      errorResponse(res, ErrorCode.NOT_FOUND, 'Record not found', 404);
      return;
    }
  }

  // Handle Prisma validation errors
  if (error instanceof Prisma.PrismaClientValidationError) {
    errorResponse(res, ErrorCode.VALIDATION_ERROR, 'Invalid data provided', 400);
    return;
  }

  // Handle JWT errors
  if (error.name === 'JsonWebTokenError') {
    errorResponse(res, ErrorCode.UNAUTHORIZED, 'Invalid token', 401);
    return;
  }

  if (error.name === 'TokenExpiredError') {
    errorResponse(res, ErrorCode.TOKEN_EXPIRED, 'Token has expired', 401);
    return;
  }

  // Default to internal server error
  internalError(res, 'An unexpected error occurred');
};

// 404 handler for undefined routes
export const notFoundHandler = (req: Request, res: Response): void => {
  errorResponse(res, ErrorCode.NOT_FOUND, `Route ${req.originalUrl} not found`, 404);
};

