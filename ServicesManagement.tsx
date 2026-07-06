import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  Calendar, 
  Clock, 
  Bell, 
  BarChart3, 
  Shield, 
  Smartphone,
  ArrowLeft,
  Star,
  CheckCircle2
} from 'lucide-react';

// Image assets from Unsplash
const IMAGES = {
  hero: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=1200&h=800&fit=crop',
  salon: 'https://images.unsplash.com/photo-1521590832167-7bcbfaa6381f?w=600&h=400&fit=crop',
  clinic: 'https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?w=600&h=400&fit=crop',
  training: 'https://images.unsplash.com/photo-1571019614242-c5c5dee9f50b?w=600&h=400&fit=crop',
  staff1: 'https://images.unsplash.com/photo-1580618672591-eb180b1a973f?w=300&h=400&fit=crop&crop=face',
  staff2: 'https://images.unsplash.com/photo-1595152772835-219674b2a8a6?w=300&h=400&fit=crop&crop=face',
  staff3: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=400&fit=crop&crop=face',
};

const features = [
  {
    icon: Calendar,
    title: 'حجز سهل وسريع',
    description: 'احجز موعدك في أقل من 45 ثانية مع واجهة سهلة الاستخدام',
  },
  {
    icon: Bell,
    title: 'تنبيهات تلقائية',
    description: 'تذكيرات قبل 24 ساعة وساعتين من موعدك لتقليل نسبة الغياب',
  },
  {
    icon: Clock,
    title: '24/7 متاح',
    description: 'احجز في أي وقت ومن أي مكان دون انتظار أوقات العمل',
  },
  {
    icon: BarChart3,
    title: 'تقارير ذكية',
    description: 'إحصائيات وتحليلات فورية لإدارة أعمالك بكفاءة',
  },
  {
    icon: Shield,
    title: 'أمان وحماية',
    description: 'بياناتك مشفرة ومحمية وفق أعلى معايير الأمان',
  },
  {
    icon: Smartphone,
    title: 'متجاوب تماماً',
    description: 'يعمل على جميع الأجهزة من الهاتف إلى سطح المكتب',
  },
];

const businessTypes = [
  {
    title: 'الصالونات',
    image: IMAGES.salon,
    description: 'إدارة مواعيد الحلاقة والتجميل بكفاءة',
  },
  {
    title: 'العيادات',
    image: IMAGES.clinic,
    description: 'نظام حجز متكامل للعيادات الطبية',
  },
  {
    title: 'مراكز التدريب',
    image: IMAGES.training,
    description: 'تنظيم الجلسات والدورات التدريبية',
  },
];

const testimonials = [
  {
    name: 'أحمد محمد',
    role: 'صاحب صالون',
    image: IMAGES.staff1,
    content: 'موعدك غير طريقة إدارة أعمالي تماماً. وفرت 70% من وقتي وقللت الغياب بنسبة كبيرة.',
    rating: 5,
  },
  {
    name: 'سارة عبدالله',
    role: 'مديرة عيادة',
    image: IMAGES.staff2,
    content: 'نظام سهل وفعال، التقارير تساعدني في اتخاذ قرارات أفضل لعيادتي.',
    rating: 5,
  },
  {
    name: 'خالد العلي',
    role: 'مدرب معتمد',
    image: IMAGES.staff3,
    content: 'العملاء يحبون سهولة الحجز، وأنا أحب التنظيم والتذكيرات التلقائية.',
    rating: 5,
  },
];

const stats = [
  { value: '90%', label: 'تقليل الأخطاء التشغيلية' },
  { value: '70%', label: 'تقليل نسبة الغياب' },
  { value: '45 ثانية', label: 'متوسط وقت الحجز' },
  { value: '24/7', label: 'توفر النظام' },
];

const LandingPage: React.FC = () => {
  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <img 
            src={IMAGES.hero} 
            alt="صالون تجميل"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-l from-primary-950/90 via-primary-950/70 to-primary-950/50" />
        </div>

        {/* Content */}
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="text-white"
            >
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full mb-6"
              >
                <Star className="w-4 h-4 text-accent-400" />
                <span className="text-sm">نظام إدارة المواعيد الأفضل في السعودية</span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6"
              >
                نظم مواعيدك
                <span className="block text-secondary-400">بذكاء وكفاءة</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-lg md:text-xl text-neutral-300 mb-8 max-w-lg"
              >
                حل متكامل لإدارة المواعيد والخدمات للصالونات، العيادات، ومراكز التدريب. 
                وفّر الوقت، وزد إنتاجيتك، وحسّن تجربة عملائك.
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 }}
                className="flex flex-wrap gap-4"
              >
                <Link to="/register" className="btn-secondary text-lg px-8 py-4">
                  ابدأ مجاناً
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <Link to="/services" className="btn-outline border-white text-white hover:bg-white hover:text-primary-900 text-lg px-8 py-4">
                  استعرض الخدمات
                </Link>
              </motion.div>

              {/* Stats */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.6 }}
                className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12"
              >
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <div className="text-2xl md:text-3xl font-bold text-secondary-400">{stat.value}</div>
                    <div className="text-sm text-neutral-400">{stat.label}</div>
                  </div>
                ))}
              </motion.div>
            </motion.div>

            {/* Hero Card */}
            <motion.div
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="hidden lg:block"
            >
              <div className="glass-card-dark p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl font-bold text-white">حجز موعد جديد</h3>
                    <p className="text-neutral-400 text-sm">اختر الخدمة والموظف والوقت</p>
                  </div>
                  <div className="w-12 h-12 bg-secondary-500 rounded-xl flex items-center justify-center">
                    <Calendar className="w-6 h-6 text-white" />
                  </div>
                </div>

                <div className="space-y-4">
                  <div className="bg-white/5 rounded-xl p-4">
                    <label className="text-neutral-400 text-sm block mb-2">الخدمة</label>
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-primary-500/20 rounded-lg flex items-center justify-center">
                        <CheckCircle2 className="w-5 h-5 text-primary-400" />
                      </div>
                      <span className="text-white">قص الشعر</span>
                    </div>
                  </div>

                  <div className="bg-white/5 rounded-xl p-4">
                    <label className="text-neutral-400 text-sm block mb-2">الموظف</label>
                    <div className="flex items-center gap-3">
                      <img 
                        src={IMAGES.staff1} 
                        alt="موظف"
                        className="w-10 h-10 rounded-lg object-cover"
                      />
                      <span className="text-white">محمد أحمد</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div className="bg-white/5 rounded-xl p-4">
                      <label className="text-neutral-400 text-sm block mb-2">التاريخ</label>
                      <span className="text-white">الأحد، 24 مارس</span>
                    </div>
                    <div className="bg-white/5 rounded-xl p-4">
                      <label className="text-neutral-400 text-sm block mb-2">الوقت</label>
                      <span className="text-white">10:00 ص</span>
                    </div>
                  </div>

                  <button className="w-full bg-secondary-500 hover:bg-secondary-600 text-white font-medium py-4 rounded-xl transition-colors">
                    تأكيد الحجز
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
              مميزات نظام موعدك
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              كل ما تحتاجه لإدارة مواعيدك وخدماتك بكفاءة واحترافية
            </p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6 hover:shadow-lg transition-shadow"
              >
                <div className="w-14 h-14 bg-primary-100 rounded-xl flex items-center justify-center mb-4">
                  <feature.icon className="w-7 h-7 text-primary-900" />
                </div>
                <h3 className="text-xl font-bold text-primary-950 mb-2">{feature.title}</h3>
                <p className="text-neutral-600">{feature.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Business Types Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
              مناسب لجميع المنشآت
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              سواء كنت تدير صالون، عيادة، أو مركز تدريب، موعدك هو الحل المثالي لك
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {businessTypes.map((type, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-2xl"
              >
                <img 
                  src={type.image} 
                  alt={type.title}
                  className="w-full h-80 object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-primary-950/90 via-primary-950/50 to-transparent" />
                <div className="absolute bottom-0 right-0 left-0 p-6">
                  <h3 className="text-2xl font-bold text-white mb-2">{type.title}</h3>
                  <p className="text-neutral-300">{type.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-neutral-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
              ماذا يقول عملاؤنا
            </h2>
            <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
              تجارب حقيقية من أصحاب المنشآت الذين يستخدمون موعدك
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1 }}
                className="glass-card p-6"
              >
                <div className="flex items-center gap-1 mb-4">
                  {[...Array(testimonial.rating)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-accent-400 text-accent-400" />
                  ))}
                </div>
                <p className="text-neutral-700 mb-6 leading-relaxed">{testimonial.content}</p>
                <div className="flex items-center gap-4">
                  <img 
                    src={testimonial.image} 
                    alt={testimonial.name}
                    className="w-12 h-12 rounded-full object-cover"
                  />
                  <div>
                    <h4 className="font-bold text-primary-950">{testimonial.name}</h4>
                    <p className="text-sm text-neutral-500">{testimonial.role}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-900 to-primary-800 p-12 md:p-16"
          >
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-10">
              <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-3xl transform translate-x-1/2 -translate-y-1/2" />
              <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary-500 rounded-full blur-3xl transform -translate-x-1/2 translate-y-1/2" />
            </div>

            <div className="relative z-10 text-center">
              <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                ابدأ رحلتك مع موعدك اليوم
              </h2>
              <p className="text-lg text-neutral-300 mb-8 max-w-2xl mx-auto">
                انضم إلى آلاف المنشآت التي تثق بموعدك في إدارة مواعيدها. 
                ابدأ مجاناً واكتشف الفرق بنفسك.
              </p>
              <div className="flex flex-wrap justify-center gap-4">
                <Link to="/register" className="btn-secondary text-lg px-8 py-4">
                  إنشاء حساب مجاني
                  <ArrowLeft className="w-5 h-5" />
                </Link>
                <Link to="/admin/login" className="btn-outline border-white text-white hover:bg-white hover:text-primary-900 text-lg px-8 py-4">
                  دخول المنشآت
                </Link>
              </div>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default LandingPage;
