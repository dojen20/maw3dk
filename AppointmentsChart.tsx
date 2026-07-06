import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middlewares/validate.middleware';

const router = Router();

// Validation schemas
const registerSchema = z.object({
  body: z.object({
    fullName: z.string().min(2, 'الاسم يجب أن يكون حرفين على الأقل'),
    email: z.string().email('البريد الإلكتروني غير صالح'),
    phone: z.string().regex(/^05\d{8}$/, 'رقم الجوال غير صالح'),
    password: z.string().min(6, 'كلمة المرور يجب أن تكون 6 أحرف على الأقل'),
  }),
});

const loginSchema = z.object({
  body: z.object({
    email: z.string().email('البريد الإلكتروني غير صالح'),
    password: z.string().min(1, 'كلمة المرور مطلوبة'),
  }),
});

// Mock controller (in production, import from actual controller)
const authController = {
  register: (req: any, res: any) => {
    res.status(201).json({
      success: true,
      message: 'تم إنشاء الحساب بنجاح',
      data: {
        id: 'mock-user-id',
        fullName: req.body.fullName,
        email: req.body.email,
        role: 'CLIENT',
      },
    });
  },
  login: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'تم تسجيل الدخول بنجاح',
      data: {
        user: {
          id: 'mock-user-id',
          fullName: 'مستخدم تجريبي',
          email: req.body.email,
          role: 'CLIENT',
        },
        tokens: {
          accessToken: 'mock-access-token',
          refreshToken: 'mock-refresh-token',
          expiresIn: 86400,
        },
      },
    });
  },
  refreshToken: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'تم تحديث الرمز بنجاح',
      data: {
        accessToken: 'mock-new-access-token',
        expiresIn: 86400,
      },
    });
  },
  logout: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'تم تسجيل الخروج بنجاح',
    });
  },
};

// Routes
router.post('/client/register', validate(registerSchema), authController.register);
router.post('/client/login', validate(loginSchema), authController.login);
router.post('/admin/login', validate(loginSchema), authController.login);
router.post('/refresh-token', authController.refreshToken);
router.post('/logout', authController.logout);

export default router;
