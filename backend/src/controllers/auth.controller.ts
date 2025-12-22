import { Request, Response } from 'express';
import { authService } from '../services/auth.service';
import { successResponse } from '../utils/response';
import { AuthenticatedRequest } from '../types';

export class AuthController {
  async register(req: Request, res: Response): Promise<void> {
    const { email, password, firstName, lastName, timezone } = req.body;

    const result = await authService.register(email, password, firstName, lastName, timezone);

    successResponse(res, result, 201);
  }

  async login(req: Request, res: Response): Promise<void> {
    const { email, password } = req.body;
    const deviceInfo = {
      userAgent: req.headers['user-agent'],
      ip: req.ip,
    };

    const result = await authService.login(email, password, deviceInfo);

    successResponse(res, result);
  }

  async refresh(req: Request, res: Response): Promise<void> {
    const { refreshToken } = req.body;

    const tokens = await authService.refreshTokens(refreshToken);

    successResponse(res, { tokens });
  }

  async logout(req: Request, res: Response): Promise<void> {
    const { refreshToken } = req.body;

    await authService.logout(refreshToken);

    successResponse(res, { message: 'Logged out successfully' });
  }

  async me(req: AuthenticatedRequest, res: Response): Promise<void> {
    successResponse(res, { user: req.user });
  }

  async forgotPassword(req: Request, res: Response): Promise<void> {
    const { email } = req.body;

    await authService.forgotPassword(email);

    successResponse(res, {
      message: 'If an account exists with this email, a password reset link has been sent',
    });
  }

  async resetPassword(req: Request, res: Response): Promise<void> {
    const { token, newPassword } = req.body;

    await authService.resetPassword(token, newPassword);

    successResponse(res, { message: 'Password reset successfully' });
  }
}

export const authController = new AuthController();

