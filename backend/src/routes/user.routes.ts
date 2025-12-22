import { Router } from 'express';
import { userController } from '../controllers/user.controller';
import { authenticate } from '../middleware/auth.middleware';
import { validateBody } from '../middleware/validation.middleware';
import { updateProfileSchema } from '../utils/validation';
import { asyncHandler } from '../utils/asyncHandler';

const router = Router();

// All user routes require authentication
router.use(authenticate);

router.get('/me', asyncHandler(userController.getProfile.bind(userController)));

router.patch(
  '/me',
  validateBody(updateProfileSchema),
  asyncHandler(userController.updateProfile.bind(userController))
);

router.get('/me/usage', asyncHandler(userController.getUsage.bind(userController)));

router.delete('/me', asyncHandler(userController.deleteAccount.bind(userController)));

export default router;

