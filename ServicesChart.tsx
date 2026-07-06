import { Router } from 'express';
import { z } from 'zod';
import { validate } from '../middlewares/validate.middleware';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Validation schemas
const createServiceSchema = z.object({
  body: z.object({
    name: z.string().min(2, 'اسم الخدمة مطلوب'),
    description: z.string().min(10, 'الوصف يجب أن يكون 10 أحرف على الأقل'),
    price: z.number().positive('السعر يجب أن يكون موجباً'),
    duration: z.number().int().positive('المدة يجب أن تكون موجبة'),
    category: z.string().min(1, 'التصنيف مطلوب'),
  }),
});

const updateServiceSchema = z.object({
  params: z.object({
    id: z.string().uuid('معرف الخدمة غير صالح'),
  }),
  body: z.object({
    name: z.string().min(2).optional(),
    description: z.string().min(10).optional(),
    price: z.number().positive().optional(),
    duration: z.number().int().positive().optional(),
    category: z.string().min(1).optional(),
    isActive: z.boolean().optional(),
  }),
});

// Mock controller
const serviceController = {
  getAll: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      data: [
        {
          id: '1',
          name: 'قص الشعر',
          description: 'قص شعر احترافي',
          price: 50,
          duration: 30,
          category: 'شعر',
          isActive: true,
        },
        {
          id: '2',
          name: 'صبغة شعر',
          description: 'صبغة عالية الجودة',
          price: 150,
          duration: 90,
          category: 'شعر',
          isActive: true,
        },
      ],
    });
  },
  getById: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      data: {
        id: req.params.id,
        name: 'قص الشعر',
        description: 'قص شعر احترافي',
        price: 50,
        duration: 30,
        category: 'شعر',
        isActive: true,
      },
    });
  },
  create: (req: any, res: any) => {
    res.status(201).json({
      success: true,
      message: 'تم إنشاء الخدمة بنجاح',
      data: {
        id: 'new-service-id',
        ...req.body,
        isActive: true,
      },
    });
  },
  update: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'تم تحديث الخدمة بنجاح',
      data: {
        id: req.params.id,
        ...req.body,
      },
    });
  },
  delete: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'تم حذف الخدمة بنجاح',
    });
  },
};

// Routes
router.get('/', serviceController.getAll);
router.get('/:id', serviceController.getById);
router.post('/', authenticate, authorize('ADMIN'), validate(createServiceSchema), serviceController.create);
router.patch('/:id', authenticate, authorize('ADMIN'), validate(updateServiceSchema), serviceController.update);
router.delete('/:id', authenticate, authorize('ADMIN'), serviceController.delete);

export default router;
