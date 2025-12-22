import { z } from 'zod';

// Auth validation schemas
export const registerSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
  firstName: z.string().max(100).optional(),
  lastName: z.string().max(100).optional(),
  timezone: z.string().optional(),
});

export const loginSchema = z.object({
  email: z.string().email('Invalid email format'),
  password: z.string().min(1, 'Password is required'),
});

export const refreshTokenSchema = z.object({
  refreshToken: z.string().min(1, 'Refresh token is required'),
});

export const emailVerificationSchema = z.object({
  token: z.string().min(1, 'Verification token is required'),
});

export const forgotPasswordSchema = z.object({
  email: z.string().email('Invalid email format'),
});

export const resetPasswordSchema = z.object({
  token: z.string().min(1, 'Reset token is required'),
  newPassword: z
    .string()
    .min(8, 'Password must be at least 8 characters')
    .regex(/[A-Z]/, 'Password must contain at least one uppercase letter')
    .regex(/[a-z]/, 'Password must contain at least one lowercase letter')
    .regex(/[0-9]/, 'Password must contain at least one number')
    .regex(/[!@#$%^&*(),.?":{}|<>]/, 'Password must contain at least one special character'),
});

// User validation schemas
export const updateProfileSchema = z.object({
  firstName: z.string().max(100).optional(),
  lastName: z.string().max(100).optional(),
  timezone: z.string().optional(),
  language: z.string().max(10).optional(),
});

// Monitor validation schemas
export const createMonitorSchema = z.object({
  name: z.string().min(1).max(255),
  url: z.string().url('Invalid URL format'),
  selectorType: z.enum(['css', 'xpath', 'text', 'screenshot', 'api']),
  selectorValue: z.string().min(1),
  checkInterval: z.number().int().positive(),
  notificationChannels: z.array(z.enum(['push', 'email', 'sms'])).default(['push', 'email']),
  options: z
    .object({
      requiresAuth: z.boolean().optional(),
      useProxy: z.boolean().optional(),
      proxyType: z.enum(['datacenter', 'residential', 'mobile']).optional(),
      waitForSelector: z.string().optional(),
      waitForTimeout: z.number().int().positive().optional(),
      javascriptEnabled: z.boolean().optional(),
      comparisonMode: z.enum(['exact', 'contains', 'regex', 'visual']).optional(),
      ignoreCase: z.boolean().optional(),
      ignoreWhitespace: z.boolean().optional(),
      customHeaders: z.record(z.string()).optional(),
    })
    .optional(),
});

export const updateMonitorSchema = z.object({
  name: z.string().min(1).max(255).optional(),
  checkInterval: z.number().int().positive().optional(),
  notificationChannels: z.array(z.enum(['push', 'email', 'sms'])).optional(),
  status: z.enum(['active', 'paused']).optional(),
});

// Helper function to validate with Zod
export const validate = <T>(schema: z.ZodSchema<T>, data: unknown): { success: boolean; data?: T; errors?: any } => {
  try {
    const validated = schema.parse(data);
    return { success: true, data: validated };
  } catch (error) {
    if (error instanceof z.ZodError) {
      const errors = error.errors.reduce((acc, err) => {
        const path = err.path.join('.');
        acc[path] = err.message;
        return acc;
      }, {} as any);
      return { success: false, errors };
    }
    return { success: false, errors: { _error: 'Validation failed' } };
  }
};

