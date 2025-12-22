import { Response } from 'express';
import { prisma } from '../config/database';
import { AuthenticatedRequest } from '../types';
import { successResponse } from '../utils/response';

export class UserController {
  async getProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    successResponse(res, { user: req.user });
  }

  async updateProfile(req: AuthenticatedRequest, res: Response): Promise<void> {
    const { firstName, lastName, timezone, language } = req.body;
    const userId = req.user!.id;

    const updatedUser = await prisma.user.update({
      where: { id: userId },
      data: {
        ...(firstName !== undefined && { firstName }),
        ...(lastName !== undefined && { lastName }),
        ...(timezone !== undefined && { timezone }),
        ...(language !== undefined && { language }),
      },
    });

    const { passwordHash: _, ...userWithoutPassword } = updatedUser;

    successResponse(res, { user: userWithoutPassword });
  }

  async getUsage(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.id;

    // Get current period (monthly)
    const now = new Date();
    const currentPeriodStart = new Date(now.getFullYear(), now.getMonth(), 1);
    const currentPeriodEnd = new Date(now.getFullYear(), now.getMonth() + 1, 0);

    // Count monitors
    const monitorCount = await prisma.monitor.count({
      where: {
        userId,
        deletedAt: null,
      },
    });

    // Count bills this month
    const billCount = await prisma.bill.count({
      where: {
        userId,
        uploadDate: {
          gte: currentPeriodStart,
          lte: currentPeriodEnd,
        },
      },
    });

    // Get tier limits
    const tier = req.user!.subscriptionTier;
    const limits = {
      free: {
        monitors: 5,
        bills: 10,
        minCheckInterval: 3600,
      },
      pro: {
        monitors: 50,
        bills: 100,
        minCheckInterval: 300,
      },
      premium: {
        monitors: 200,
        bills: 999999,
        minCheckInterval: 10,
      },
    };

    const tierLimits = limits[tier as keyof typeof limits] || limits.free;

    const usage = {
      currentPeriodStart,
      currentPeriodEnd,
      monitors: {
        count: monitorCount,
        limit: tierLimits.monitors,
        percentUsed: Math.round((monitorCount / tierLimits.monitors) * 100),
      },
      bills: {
        count: billCount,
        limit: tierLimits.bills,
        percentUsed:
          tierLimits.bills === 999999
            ? 0
            : Math.round((billCount / tierLimits.bills) * 100),
      },
    };

    successResponse(res, { usage });
  }

  async deleteAccount(req: AuthenticatedRequest, res: Response): Promise<void> {
    const userId = req.user!.id;

    // Soft delete (mark as deleted)
    await prisma.user.update({
      where: { id: userId },
      data: { deletedAt: new Date() },
    });

    successResponse(res, {
      message:
        'Account scheduled for deletion. All data will be permanently removed in 30 days.',
    });
  }
}

export const userController = new UserController();

