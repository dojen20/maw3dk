import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Search, Filter, Clock, ArrowLeft, Star } from 'lucide-react';
import Card from '../../components/ui/Card';
import Badge from '../../components/ui/Badge';

// Services data with Unsplash images
const SERVICES = [
  {
    id: '1',
    name: 'صالون مياس - بيشة',
    description: 'أرقى خدمات العناية بالشعر والتجميل في قلب بيشة، نستخدم أفضل المنتجات العالمية.',
    price: 100,
    duration: 45,
    category: 'شعر',
    image: 'https://images.unsplash.com/photo-1560066984-138dadb4c035?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 156,
  },
  {
    id: '2',
    name: 'صالون فخامة بيشة للحلاقة',
    description: 'حلاقة رجالية احترافية، تنظيف بشرة، وحمام مغربي بأيدي خبراء.',
    price: 50,
    duration: 30,
    category: 'شعر',
    image: 'https://images.unsplash.com/photo-1503951914875-452162b0f3f1?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 210,
  },
  {
    id: '3',
    name: 'صالون سول - بيشة',
    description: 'خدمات VIP ومنتجات عالمية أصلية للعناية بالأظافر والبشرة.',
    price: 120,
    duration: 60,
    category: 'أظافر',
    image: 'https://images.unsplash.com/photo-1604654894610-df63bc536371?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 89,
  },
  {
    id: '4',
    name: 'مشغل عبية النسائي - بيشة',
    description: 'مركز متكامل للتزيين النسائي، صبغات، معالجات شعر، ومكياج سينمائي.',
    price: 250,
    duration: 120,
    category: 'مكياج',
    image: 'https://images.unsplash.com/photo-1522337660859-02fbefca4702?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 134,
  },
  {
    id: '5',
    name: 'صالون قمة التوازن - بيشة',
    description: 'متخصصون في الحلاقة الحديثة والعناية الرجالية المتكاملة.',
    price: 70,
    duration: 40,
    category: 'شعر',
    image: 'https://images.unsplash.com/photo-1599351431202-1e0f0137899a?w=400&h=300&fit=crop',
    rating: 4.6,
    reviews: 178,
  },
  {
    id: '6',
    name: 'صالون المناهل - الرياض',
    description: 'مركز تجميل فاخر يقدم خدمات تصفيف الشعر ومنتجع صحي متكامل.',
    price: 300,
    duration: 90,
    category: 'سبا',
    image: 'https://images.unsplash.com/photo-1544161515-4ab6ce6db874?w=400&h=300&fit=crop',
    rating: 5.0,
    reviews: 420,
  },
  {
    id: '7',
    name: 'صالون بيج (BEIGE) - جدة',
    description: 'تجربة حلاقة عصرية تجمع بين الأناقة والراحة في مدينة جدة.',
    price: 150,
    duration: 45,
    category: 'شعر',
    image: 'https://images.unsplash.com/photo-1512690196252-741ef294f26d?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 315,
  },
  {
    id: '8',
    name: 'صالون لمسات - جدة',
    description: 'من أشهر مراكز التجميل في جدة، خبرة طويلة في العناية بالعرائس.',
    price: 500,
    duration: 180,
    category: 'مكياج',
    image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=300&fit=crop',
    rating: 4.8,
    reviews: 560,
  },
  {
    id: '9',
    name: 'صالون أوريانا - جدة',
    description: 'فخامة وخصوصية تامة مع أفضل خبيرات التجميل في المنطقة.',
    price: 200,
    duration: 60,
    category: 'بشرة',
    image: 'https://images.unsplash.com/photo-1570172619644-dfd03ed5d881?w=400&h=300&fit=crop',
    rating: 4.7,
    reviews: 245,
  },
  {
    id: '10',
    name: 'صالون جولد سكوير - الدمام',
    description: 'خدمات تجميلية متميزة في المنطقة الشرقية، دقة واحترافية في العمل.',
    price: 180,
    duration: 50,
    category: 'أظافر',
    image: 'https://images.unsplash.com/photo-1519014816548-bf5fe059798b?w=400&h=300&fit=crop',
    rating: 4.9,
    reviews: 192,
  },
];

const CATEGORIES = ['الكل', 'شعر', 'أظافر', 'سبا', 'بشرة', 'مكياج'];

const ServicesPage: React.FC = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('الكل');

  const filteredServices = SERVICES.filter((service) => {
    const matchesSearch = service.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         service.description.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCategory = selectedCategory === 'الكل' || service.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-12"
        >
          <h1 className="text-3xl md:text-4xl font-bold text-primary-950 mb-4">
            خدماتنا
          </h1>
          <p className="text-lg text-neutral-600 max-w-2xl mx-auto">
            اكتشف مجموعة واسعة من الخدمات المتميزة واحجز موعدك بسهولة
          </p>
        </motion.div>

        {/* Search and Filter */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
          className="mb-8"
        >
          <div className="flex flex-col md:flex-row gap-4">
            {/* Search */}
            <div className="relative flex-1">
              <Search className="absolute right-4 top-1/2 -translate-y-1/2 w-5 h-5 text-neutral-400" />
              <input
                type="text"
                placeholder="البحث في الخدمات..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pr-12 pl-4 py-3 bg-white border-2 border-neutral-200 rounded-xl focus:border-primary-500 focus:ring-2 focus:ring-primary-500/20 transition-all"
              />
            </div>

            {/* Category Filter */}
            <div className="flex items-center gap-2 overflow-x-auto pb-2 md:pb-0">
              <Filter className="w-5 h-5 text-neutral-400 flex-shrink-0" />
              {CATEGORIES.map((category) => (
                <button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  className={`px-4 py-2 rounded-xl text-sm font-medium whitespace-nowrap transition-all ${
                    selectedCategory === category
                      ? 'bg-primary-900 text-white'
                      : 'bg-white text-neutral-600 hover:bg-neutral-100 border border-neutral-200'
                  }`}
                >
                  {category}
                </button>
              ))}
            </div>
          </div>
        </motion.div>

        {/* Services Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredServices.map((service, index) => (
            <motion.div
              key={service.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card hover className="h-full flex flex-col">
                {/* Image */}
                <div className="relative h-48 overflow-hidden">
                  <img
                    src={service.image}
                    alt={service.name}
                    className="w-full h-full object-cover transition-transform duration-500 hover:scale-110"
                  />
                  <div className="absolute top-4 right-4">
                    <Badge variant="info">{service.category}</Badge>
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-start justify-between mb-2">
                    <h3 className="text-xl font-bold text-primary-950">{service.name}</h3>
                    <div className="flex items-center gap-1">
                      <Star className="w-4 h-4 fill-accent-400 text-accent-400" />
                      <span className="text-sm font-medium">{service.rating}</span>
                    </div>
                  </div>

                  <p className="text-neutral-600 text-sm mb-4 flex-1">
                    {service.description}
                  </p>

                  <div className="flex items-center gap-4 text-sm text-neutral-500 mb-4">
                    <div className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      <span>{service.duration} دقيقة</span>
                    </div>
                    <span>{service.reviews} تقييم</span>
                  </div>

                  <div className="flex items-center justify-between pt-4 border-t border-neutral-100">
                    <div>
                      <span className="text-2xl font-bold text-primary-900">{service.price}</span>
                      <span className="text-neutral-500 mr-1">ر.س</span>
                    </div>
                    <Link
                      to={`/booking?service=${service.id}`}
                      className="btn-primary text-sm"
                    >
                      احجز الآن
                      <ArrowLeft className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Empty State */}
        {filteredServices.length === 0 && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-16"
          >
            <div className="w-20 h-20 bg-neutral-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Search className="w-10 h-10 text-neutral-400" />
            </div>
            <h3 className="text-xl font-bold text-neutral-700 mb-2">لا توجد نتائج</h3>
            <p className="text-neutral-500">جرب البحث بكلمات مختلفة أو تصفح جميع الخدمات</p>
          </motion.div>
        )}
      </div>
    </div>
  );
};

export default ServicesPage;
