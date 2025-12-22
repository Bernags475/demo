import { Router } from 'express';
import { authController } from '../controllers/auth.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validation.middleware';
import { authLimiter } from '../middleware/rateLimit.middleware';
import {
  registerSchema,
  loginSchema,
  refreshTokenSchema,
  forgotPasswordSchema,
  resetPasswordSchema,
} from '../utils/validation';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// Public routes
router.post(
  '/register',
  authLimiter,
  validateBody(registerSchema),
  asyncHandler(authController.register.bind(authController))
);

router.post(
  '/login',
  authLimiter,
  validateBody(loginSchema),
  asyncHandler(authController.login.bind(authController))
);

router.post(
  '/refresh',
  validateBody(refreshTokenSchema),
  asyncHandler(authController.refresh.bind(authController))
);

router.post(
  '/logout',
  validateBody(refreshTokenSchema),
  asyncHandler(authController.logout.bind(authController))
);

router.post(
  '/forgot-password',
  authLimiter,
  validateBody(forgotPasswordSchema),
  asyncHandler(authController.forgotPassword.bind(authController))
);

router.post(
  '/reset-password',
  validateBody(resetPasswordSchema),
  asyncHandler(authController.resetPassword.bind(authController))
);

// Protected routes
router.get('/me', authenticate, asyncHandler(authController.me.bind(authController)));

export default router;

