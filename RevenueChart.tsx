import { Router } from 'express';
import { authenticate, authorize } from '../middlewares/auth.middleware';

const router = Router();

// Mock controller
const reportController = {
  getDashboardStats: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      data: {
        totalAppointments: 467,
        todayAppointments: 24,
        weekAppointments: 156,
        totalRevenue: 78600,
        expectedRevenue: 8500,
        attendanceRate: 92,
        noShowRate: 5,
        topServices: [
          { serviceId: '1', serviceName: 'قص الشعر', count: 180, revenue: 9000 },
          { serviceId: '2', serviceName: 'صبغة شعر', count: 128, revenue: 19200 },
        ],
        dailyAppointments: [
          { date: '2026-03-18', count: 12, revenue: 1200 },
          { date: '2026-03-19', count: 18, revenue: 1800 },
          { date: '2026-03-20', count: 15, revenue: 1500 },
          { date: '2026-03-21', count: 22, revenue: 2200 },
          { date: '2026-03-22', count: 20, revenue: 2000 },
          { date: '2026-03-23', count: 25, revenue: 2500 },
          { date: '2026-03-24', count: 30, revenue: 3000 },
        ],
      },
    });
  },
  getAppointmentsReport: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      data: {
        total: 467,
        byStatus: {
          confirmed: 320,
          completed: 120,
          cancelled: 20,
          noShow: 7,
        },
        byService: [
          { service: 'قص الشعر', count: 180 },
          { service: 'صبغة شعر', count: 128 },
        ],
      },
    });
  },
  getRevenueReport: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      data: {
        total: 78600,
        byMonth: [
          { month: 'يناير', revenue: 25000 },
          { month: 'فبراير', revenue: 28000 },
          { month: 'مارس', revenue: 25600 },
        ],
        byService: [
          { service: 'قص الشعر', revenue: 9000 },
          { service: 'صبغة شعر', revenue: 19200 },
        ],
      },
    });
  },
  exportReport: (req: any, res: any) => {
    res.status(200).json({
      success: true,
      message: 'جاري إعداد التقرير للتصدير',
      data: {
        downloadUrl: '/reports/report-123.pdf',
      },
    });
  },
};

// Routes
router.get('/dashboard', authenticate, authorize('ADMIN'), reportController.getDashboardStats);
router.get('/appointments', authenticate, authorize('ADMIN'), reportController.getAppointmentsReport);
router.get('/revenue', authenticate, authorize('ADMIN'), reportController.getRevenueReport);
router.post('/export', authenticate, authorize('ADMIN'), reportController.exportReport);

export default router;
