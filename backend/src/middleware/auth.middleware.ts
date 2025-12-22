import { Response, NextFunction } from 'express';
import { AuthenticatedRequest } from '../types';
import { verifyAccessToken } from '../utils/jwt';
import { authService } from '../services/auth.service';
import { unauthorized } from '../utils/response';

export const authenticate = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      unauthorized(res, 'No token provided');
      return;
    }

    const token = authHeader.substring(7);

    // Verify token
    const payload = verifyAccessToken(token);

    // Get user from database
    const user = await authService.getUserById(payload.userId);

    if (!user) {
      unauthorized(res, 'User not found');
      return;
    }

    // Check if user account is deleted
    if (user.deletedAt) {
      unauthorized(res, 'Account has been deleted');
      return;
    }

    // Attach user to request
    req.user = user as any;

    next();
  } catch (error: any) {
    if (error.message === 'Token expired') {
      unauthorized(res, 'Token expired');
      return;
    }
    unauthorized(res, 'Invalid token');
  }
};

// Optional authentication (doesn't fail if no token)
export const optionalAuth = async (
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): Promise<void> => {
  try {
    const authHeader = req.headers.authorization;

    if (authHeader && authHeader.startsWith('Bearer ')) {
      const token = authHeader.substring(7);
      const payload = verifyAccessToken(token);
      const user = await authService.getUserById(payload.userId);

      if (user && !user.deletedAt) {
        req.user = user as any;
      }
    }

    next();
  } catch (error) {
    // Ignore errors for optional auth
    next();
  }
};

