import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  MapPin, 
  User, 
  CheckCircle2, 
  XCircle, 
  AlertCircle,
  ChevronLeft,
  Filter
} from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';
import toast from 'react-hot-toast';

// Mock appointments data
const APPOINTMENTS: any[] = [];

const getStatusConfig = (status: string) => {
  const configs: Record<string, { label: string; variant: 'success' | 'warning' | 'danger' | 'info'; icon: any }> = {
    confirmed: { label: 'مؤكد', variant: 'success', icon: CheckCircle2 },
    completed: { label: 'مكتمل', variant: 'info', icon: CheckCircle2 },
    cancelled: { label: 'ملغي', variant: 'danger', icon: XCircle },
    pending: { label: 'معلق', variant: 'warning', icon: AlertCircle },
  };
  return configs[status] || configs.pending;
};

const MyAppointments: React.FC = () => {
  const [filter, setFilter] = useState('all');
  const [appointments, setAppointments] = useState<any[]>([]);

  useEffect(() => {
    // Load appointments from localStorage
    const savedAppointments = JSON.parse(localStorage.getItem('user_appointments') || '[]');
    setAppointments(savedAppointments);
  }, []);

  const filteredAppointments = appointments.filter(apt => {
    if (filter === 'all') return true;
    if (filter === 'upcoming') return ['confirmed', 'pending'].includes(apt.status);
    if (filter === 'past') return ['completed', 'cancelled'].includes(apt.status);
    return apt.status === filter;
  });

  const handleCancel = (id: string) => {
    if (confirm('هل أنت متأكد من إلغاء هذا الموعد؟')) {
      const updatedAppointments = appointments.map(apt => 
        apt.id === id ? { ...apt, status: 'cancelled' } : apt
      );
      setAppointments(updatedAppointments);
      localStorage.setItem('user_appointments', JSON.stringify(updatedAppointments));
      toast.success('تم إلغاء الموعد بنجاح');
    }
  };

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-primary-950 mb-2">مواعيدي</h1>
          <p className="text-neutral-600">إدارة حجوزاتك ومتابعة مواعيدك</p>
        </motion.div>

        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-6"
        >
          <div className="flex items-center gap-2 overflow-x-auto pb-2">
            <Filter className="w-5 h-5 text-neutral-400 flex-shrink-0" />
            {[
              { key: 'all', label: 'الكل' },
              { key: 'upcoming', label: 'القادمة' },
              { key: 'confirmed', label: 'المؤكدة' },
              { key: 'completed', label: 'المكتملة' },
              { key: 'cancelled', label: 'الملغاة' },
            ].map((f) => (
              <button
                key={f.key}
                onClick={() => setFilter(f.key)}
                className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                  filter === f.key
                    ? 'bg-primary-900 text-white'
                    : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Appointments List */}
        <div className="space-y-4">
          {filteredAppointments.map((appointment, index) => {
            const statusConfig = getStatusConfig(appointment.status);
            const StatusIcon = statusConfig.icon;
            const isUpcoming = ['confirmed', 'pending'].includes(appointment.status);

            return (
              <motion.div
                key={appointment.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="p-6">
                  <div className="flex flex-col md:flex-row gap-6">
                    {/* Image */}
                    <img
                      src={appointment.image}
                      alt={appointment.serviceName}
                      className="w-full md:w-32 h-32 md:h-24 rounded-xl object-cover"
                    />

                    {/* Content */}
                    <div className="flex-1">
                      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-4">
                        <div>
                          <div className="flex items-center gap-2 mb-2">
                            <h3 className="text-xl font-bold text-primary-950">{appointment.serviceName}</h3>
                            <Badge variant={statusConfig.variant}>
                              <StatusIcon className="w-3 h-3" />
                              {statusConfig.label}
                            </Badge>
                          </div>

                          <div className="space-y-2 text-sm text-neutral-600">
                            <div className="flex items-center gap-2">
                              <User className="w-4 h-4" />
                              <span>{appointment.staffName}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Calendar className="w-4 h-4" />
                              <span>{appointment.date}</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <Clock className="w-4 h-4" />
                              <span>{appointment.time} ({appointment.duration} دقيقة)</span>
                            </div>
                            <div className="flex items-center gap-2">
                              <MapPin className="w-4 h-4" />
                              <span>{appointment.location}</span>
                            </div>
                          </div>
                        </div>

                        <div className="text-left">
                          <p className="text-2xl font-bold text-primary-900">{appointment.price} ر.س</p>
                        </div>
                      </div>

                      {/* Actions */}
                      {isUpcoming && (
                        <div className="flex gap-2 mt-4 pt-4 border-t border-neutral-100">
                          <button className="flex-1 btn-primary text-sm py-2">
                            تعديل
                          </button>
                          <button 
                            onClick={() => handleCancel(appointment.id)}
                            className="flex-1 btn-outline border-red-300 text-red-600 hover:bg-red-50 hover:text-red-700 text-sm py-2"
                          >
                            إلغاء
                          </button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              </motion.div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredAppointments.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Calendar className="w-10 h-10 text-neutral-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-700 mb-2">لا توجد مواعيد</h3>
            <p className="text-neutral-500 mb-6">لم تجد أي مواعيد في هذا التصنيف</p>
            <a href="/booking" className="btn-primary">
              احجز موعد جديد
              <ChevronLeft className="w-5 h-5" />
            </a>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default MyAppointments;
