import { useState, useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  User, 
  Scissors, 
  ChevronLeft, 
  ChevronRight,
  CheckCircle2,
  ArrowLeft,
  Loader2,
  MapPin
} from 'lucide-react';
import { format, addDays, isSameDay } from 'date-fns';
import { ar } from 'date-fns/locale';
import Card from '../../components/ui/Card';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

// Mock data for all 10 businesses
const BUSINESS_DATA: Record<string, { services: any[], staff: any[], name: string }> = {
  '1': {
    name: 'صالون مياس - بيشة',
    services: [
      { id: 's1-1', name: 'قص شعر احترافي', price: 100, duration: 45, image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=100&h=100&fit=crop' },
      { id: 's1-2', name: 'صبغة شعر عالمية', price: 250, duration: 90, image: 'https://images.unsplash.com/photo-1562322140-8baeececf3df?w=100&h=100&fit=crop' },
      { id: 's1-3', name: 'بروتين معالج', price: 400, duration: 120, image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st1-1', name: 'نورة الشهري', specialty: 'خبيرة صبغات', image: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop&crop=face' },
      { id: 'st1-2', name: 'أمل الغامدي', specialty: 'أخصائية معالجات', image: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '2': {
    name: 'صالون فخامة بيشة للحلاقة',
    services: [
      { id: 's2-1', name: 'حلاقة شعر ملكية', price: 50, duration: 30, image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=100&h=100&fit=crop' },
      { id: 's2-2', name: 'تحديد ذقن بالخيط', price: 30, duration: 20, image: 'https://images.unsplash.com/photo-1621605815971-fbc98d665033?w=100&h=100&fit=crop' },
      { id: 's2-3', name: 'تنظيف بشرة عميق', price: 80, duration: 45, image: 'https://images.unsplash.com/photo-1512290923902-8a9f81dc236c?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st2-1', name: 'أحمد التركي', specialty: 'حلاق محترف', image: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face' },
      { id: 'st2-2', name: 'ياسين المغربي', specialty: 'خبير بشرة', image: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '3': {
    name: 'صالون سول - بيشة',
    services: [
      { id: 's3-1', name: 'مانيكير وباديكير', price: 120, duration: 60, image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=100&h=100&fit=crop' },
      { id: 's3-2', name: 'تركيب أظافر جيل', price: 200, duration: 90, image: 'https://images.unsplash.com/photo-1632345031435-8727f6897d53?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st3-1', name: 'ليلى علي', specialty: 'فنية أظافر', image: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '4': {
    name: 'مشغل عبية النسائي - بيشة',
    services: [
      { id: 's4-1', name: 'مكياج سهرة', price: 350, duration: 90, image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop' },
      { id: 's4-2', name: 'تسريحة عروس', price: 800, duration: 180, image: 'https://images.unsplash.com/photo-1519699047748-de8e457a634e?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st4-1', name: 'مريم القحطاني', specialty: 'خبيرة مكياج', image: 'https://images.unsplash.com/photo-1554151228-14d9def656e4?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '5': {
    name: 'صالون قمة التوازن - بيشة',
    services: [
      { id: 's5-1', name: 'حلاقة عصرية', price: 70, duration: 40, image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st5-1', name: 'عمر خالد', specialty: 'حلاق', image: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '6': {
    name: 'صالون المناهل - الرياض',
    services: [
      { id: 's6-1', name: 'مساج سويدي', price: 300, duration: 60, image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=100&h=100&fit=crop' },
      { id: 's6-2', name: 'حمام مغربي ملكي', price: 450, duration: 90, image: 'https://images.unsplash.com/photo-1515377905703-c4788e51af15?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st6-1', name: 'سارة محمد', specialty: 'أخصائية مساج', image: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '7': {
    name: 'صالون بيج (BEIGE) - جدة',
    services: [
      { id: 's7-1', name: 'قص وتصفيف مودرن', price: 150, duration: 45, image: 'https://images.unsplash.com/photo-1512690196252-741ef294f26d?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st7-1', name: 'فهد العتيبي', specialty: 'ستايلست', image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '8': {
    name: 'صالون لمسات - جدة',
    services: [
      { id: 's8-1', name: 'مكياج سينمائي', price: 500, duration: 120, image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st8-1', name: 'هند الفاسي', specialty: 'ماكيرة محترفة', image: 'https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '9': {
    name: 'صالون أوريانا - جدة',
    services: [
      { id: 's9-1', name: 'تنظيف بشرة هيدرافيشل', price: 600, duration: 60, image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st9-1', name: 'جواهر علي', specialty: 'أخصائية بشرة', image: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=100&h=100&fit=crop&crop=face' },
    ]
  },
  '10': {
    name: 'صالون جولد سكوير - الدمام',
    services: [
      { id: 's10-1', name: 'طلاء أظافر فرنسي', price: 180, duration: 50, image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=100&h=100&fit=crop' },
    ],
    staff: [
      { id: 'st10-1', name: 'ريم الدوسري', specialty: 'فنية أظافر', image: 'https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=100&h=100&fit=crop&crop=face' },
    ]
  }
};

const TIME_SLOTS = [
  '09:00', '09:30', '10:00', '10:30', '11:00', '11:30',
  '12:00', '12:30', '14:00', '14:30', '15:00', '15:30',
  '16:00', '16:30', '17:00', '17:30', '18:00', '18:30',
];

const BookingPage: React.FC = () => {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const businessId = searchParams.get('service') || '1'; // Default to first business if not specified

  const currentBusiness = BUSINESS_DATA[businessId] || BUSINESS_DATA['1'];
  const SERVICES = currentBusiness.services;
  const STAFF = currentBusiness.staff;

  const [step, setStep] = useState(1);
  const [isLoading, setIsLoading] = useState(false);
  const [bookingData, setBookingData] = useState({
    serviceId: '',
    staffId: '',
    date: new Date(),
    time: '',
    notes: '',
  });

  const selectedService = SERVICES.find(s => s.id === bookingData.serviceId);
  const selectedStaff = STAFF.find(s => s.id === bookingData.staffId);

  const handleNext = () => {
    if (step < 4) setStep(step + 1);
  };

  const handleBack = () => {
    if (step > 1) setStep(step - 1);
  };

  const handleSubmit = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Create new appointment object
    const newAppointment = {
      id: Math.random().toString(36).substr(2, 9),
      serviceName: selectedService?.name,
      staffName: selectedStaff?.name,
      date: format(bookingData.date, 'yyyy-MM-dd'),
      time: bookingData.time,
      duration: selectedService?.duration,
      price: selectedService?.price,
      status: 'confirmed',
      location: currentBusiness.name,
      image: selectedService?.image,
      createdAt: new Date().toISOString()
    };

    // Save to localStorage
    try {
      const existingAppointments = JSON.parse(localStorage.getItem('user_appointments') || '[]');
      localStorage.setItem('user_appointments', JSON.stringify([newAppointment, ...existingAppointments]));
      
      toast.success('تم تأكيد حجزك بنجاح في ' + currentBusiness.name);
      navigate('/my-appointments');
    } catch (error) {
      console.error('Error saving appointment:', error);
      toast.error('حدث خطأ أثناء حفظ الحجز، يرجى المحاولة مرة أخرى');
    } finally {
      setIsLoading(false);
    }
  };

  const steps = [
    { number: 1, title: 'الخدمة', icon: Scissors },
    { number: 2, title: 'الموظف', icon: User },
    { number: 3, title: 'التاريخ', icon: Calendar },
    { number: 4, title: 'التأكيد', icon: CheckCircle2 },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <h1 className="text-3xl font-bold text-primary-950 mb-2">حجز موعد جديد</h1>
          <p className="text-neutral-600 flex items-center justify-center gap-2">
            <MapPin className="w-4 h-4" />
            {currentBusiness.name}
          </p>
        </motion.div>

        {/* Progress Steps */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex items-center justify-center">
            {steps.map((s, index) => (
              <div key={s.number} className="flex items-center">
                <div className={`flex flex-col items-center ${
                  step >= s.number ? 'text-primary-900' : 'text-neutral-400'
                }`}>
                  <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-2 transition-all ${
                    step >= s.number 
                      ? 'bg-primary-900 text-white' 
                      : 'bg-neutral-200'
                  }`}>
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-medium">{s.title}</span>
                </div>
                {index < steps.length - 1 && (
                  <div className={`w-16 h-0.5 mx-2 transition-all ${
                    step > s.number ? 'bg-primary-900' : 'bg-neutral-200'
                  }`} />
                )}
              </div>
            ))}
          </div>
        </motion.div>

        {/* Content */}
        <AnimatePresence mode="wait">
          {step === 1 && (
            <motion.div key="step1" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="p-6">
                <h2 className="text-xl font-bold text-primary-950 mb-6">اختر الخدمة</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {SERVICES.map((service) => (
                    <button
                      key={service.id}
                      onClick={() => setBookingData({ ...bookingData, serviceId: service.id })}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-right ${
                        bookingData.serviceId === service.id ? 'border-primary-900 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'
                      }`}
                    >
                      <img src={service.image} alt={service.name} className="w-16 h-16 rounded-lg object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-primary-950">{service.name}</h3>
                        <p className="text-sm text-neutral-500">{service.duration} دقيقة</p>
                        <p className="text-primary-900 font-bold">{service.price} ر.س</p>
                      </div>
                      {bookingData.serviceId === service.id && <CheckCircle2 className="w-6 h-6 text-primary-900" />}
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex justify-end">
                  <Button onClick={handleNext} disabled={!bookingData.serviceId} rightIcon={<ChevronLeft className="w-5 h-5" />}>التالي</Button>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 2 && (
            <motion.div key="step2" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="p-6">
                <h2 className="text-xl font-bold text-primary-950 mb-6">اختر الموظف</h2>
                <div className="grid md:grid-cols-2 gap-4">
                  {STAFF.map((staff) => (
                    <button
                      key={staff.id}
                      onClick={() => setBookingData({ ...bookingData, staffId: staff.id })}
                      className={`flex items-center gap-4 p-4 rounded-xl border-2 transition-all text-right ${
                        bookingData.staffId === staff.id ? 'border-primary-900 bg-primary-50' : 'border-neutral-200 hover:border-primary-300'
                      }`}
                    >
                      <img src={staff.image} alt={staff.name} className="w-16 h-16 rounded-full object-cover" />
                      <div className="flex-1">
                        <h3 className="font-bold text-primary-950">{staff.name}</h3>
                        <p className="text-sm text-neutral-500">{staff.specialty}</p>
                      </div>
                      {bookingData.staffId === staff.id && <CheckCircle2 className="w-6 h-6 text-primary-900" />}
                    </button>
                  ))}
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={handleBack} rightIcon={<ArrowLeft className="w-5 h-5" />}>السابق</Button>
                  <Button onClick={handleNext} disabled={!bookingData.staffId} rightIcon={<ChevronLeft className="w-5 h-5" />}>التالي</Button>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 3 && (
            <motion.div key="step3" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="p-6">
                <h2 className="text-xl font-bold text-primary-950 mb-6">اختر التاريخ والوقت</h2>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-neutral-700 mb-3">التاريخ</label>
                  <div className="flex gap-2 overflow-x-auto pb-2">
                    {[...Array(7)].map((_, i) => {
                      const date = addDays(new Date(), i);
                      const isSelected = isSameDay(date, bookingData.date);
                      return (
                        <button key={i} onClick={() => setBookingData({ ...bookingData, date })} className={`flex-shrink-0 w-20 p-3 rounded-xl border-2 transition-all ${isSelected ? 'border-primary-900 bg-primary-900 text-white' : 'border-neutral-200 hover:border-primary-300'}`}>
                          <div className="text-xs opacity-80">{format(date, 'EEEE', { locale: ar })}</div>
                          <div className="text-lg font-bold">{format(date, 'd')}</div>
                        </button>
                      );
                    })}
                  </div>
                </div>
                <div className="mb-6">
                  <label className="block text-sm font-medium text-neutral-700 mb-3">الوقت</label>
                  <div className="grid grid-cols-4 md:grid-cols-6 gap-2">
                    {TIME_SLOTS.map((time) => (
                      <button key={time} onClick={() => setBookingData({ ...bookingData, time })} className={`p-3 rounded-xl border-2 transition-all text-sm ${bookingData.time === time ? 'border-primary-900 bg-primary-900 text-white' : 'border-neutral-200 hover:border-primary-300'}`}>
                        {time}
                      </button>
                    ))}
                  </div>
                </div>
                <div className="mt-6 flex justify-between">
                  <Button variant="ghost" onClick={handleBack} rightIcon={<ArrowLeft className="w-5 h-5" />}>السابق</Button>
                  <Button onClick={handleNext} disabled={!bookingData.time} rightIcon={<ChevronLeft className="w-5 h-5" />}>التالي</Button>
                </div>
              </Card>
            </motion.div>
          )}

          {step === 4 && (
            <motion.div key="step4" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }}>
              <Card className="p-6">
                <h2 className="text-xl font-bold text-primary-950 mb-6">تأكيد الحجز</h2>
                <div className="space-y-4 bg-neutral-50 p-6 rounded-xl mb-6">
                  <div className="flex justify-between border-b border-neutral-200 pb-3">
                    <span className="text-neutral-500">المنشأة</span>
                    <span className="font-bold text-primary-950">{currentBusiness.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-3">
                    <span className="text-neutral-500">الخدمة</span>
                    <span className="font-bold text-primary-950">{selectedService?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-3">
                    <span className="text-neutral-500">الموظف</span>
                    <span className="font-bold text-primary-950">{selectedStaff?.name}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-3">
                    <span className="text-neutral-500">التاريخ</span>
                    <span className="font-bold text-primary-950">{format(bookingData.date, 'PPP', { locale: ar })}</span>
                  </div>
                  <div className="flex justify-between border-b border-neutral-200 pb-3">
                    <span className="text-neutral-500">الوقت</span>
                    <span className="font-bold text-primary-950">{bookingData.time}</span>
                  </div>
                  <div className="flex justify-between pt-2">
                    <span className="text-lg font-bold text-primary-950">الإجمالي</span>
                    <span className="text-2xl font-bold text-primary-900">{selectedService?.price} ر.س</span>
                  </div>
                </div>
                <div className="flex justify-between">
                  <Button variant="ghost" onClick={handleBack} rightIcon={<ArrowLeft className="w-5 h-5" />}>السابق</Button>
                  <Button onClick={handleSubmit} isLoading={isLoading} rightIcon={<CheckCircle2 className="w-5 h-5" />}>تأكيد الحجز النهائي</Button>
                </div>
              </Card>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
};

export default BookingPage;
