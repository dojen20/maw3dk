import { useState } from 'react';
import { motion } from 'framer-motion';
import { User, Mail, Phone, Camera, Edit2, Save } from 'lucide-react';
import { useAuth } from '../../context/AuthContext';
import Card from '../../components/ui/Card';
import Input from '../../components/ui/Input';
import Button from '../../components/ui/Button';
import toast from 'react-hot-toast';

const ClientProfile: React.FC = () => {
  const { user, updateUser } = useAuth();
  const [isEditing, setIsEditing] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    fullName: user?.fullName || '',
    email: user?.email || '',
    phone: user?.phone || '',
  });

  const handleSave = async () => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    updateUser({
      fullName: formData.fullName,
      email: formData.email,
      phone: formData.phone,
    });
    
    toast.success('تم تحديث الملف الشخصي بنجاح');
    setIsEditing(false);
    setIsLoading(false);
  };

  const stats = [
    { label: 'إجمالي الحجوزات', value: 12 },
    { label: 'الحجوزات المكتملة', value: 8 },
    { label: 'النقاط', value: 250 },
  ];

  return (
    <div className="min-h-screen bg-neutral-50 py-12">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <h1 className="text-3xl font-bold text-primary-950 mb-2">ملفي الشخصي</h1>
          <p className="text-neutral-600">إدارة بياناتك الشخصية وإعدادات حسابك</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6">
          {/* Profile Card */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-1"
          >
            <Card className="p-6 text-center">
              <div className="relative inline-block mb-4">
                <div className="w-24 h-24 bg-gradient-to-br from-primary-900 to-primary-700 rounded-full flex items-center justify-center mx-auto">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.fullName} className="w-full h-full rounded-full object-cover" />
                  ) : (
                    <span className="text-3xl font-bold text-white">
                      {user?.fullName?.charAt(0) || 'م'}
                    </span>
                  )}
                </div>
                <button className="absolute bottom-0 left-0 w-8 h-8 bg-secondary-500 rounded-full flex items-center justify-center text-white hover:bg-secondary-600 transition-colors">
                  <Camera className="w-4 h-4" />
                </button>
              </div>

              <h2 className="text-xl font-bold text-primary-950 mb-1">{user?.fullName}</h2>
              <p className="text-neutral-500 text-sm mb-4">{user?.email}</p>

              <div className="grid grid-cols-3 gap-2 pt-4 border-t border-neutral-100">
                {stats.map((stat, index) => (
                  <div key={index} className="text-center">
                    <p className="text-xl font-bold text-primary-900">{stat.value}</p>
                    <p className="text-xs text-neutral-500">{stat.label}</p>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>

          {/* Edit Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:col-span-2"
          >
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold text-primary-950">المعلومات الشخصية</h3>
                <Button
                  variant={isEditing ? 'secondary' : 'outline'}
                  size="sm"
                  onClick={() => isEditing ? handleSave() : setIsEditing(true)}
                  isLoading={isLoading}
                  leftIcon={isEditing ? <Save className="w-4 h-4" /> : <Edit2 className="w-4 h-4" />}
                >
                  {isEditing ? 'حفظ' : 'تعديل'}
                </Button>
              </div>

              <div className="space-y-5">
                <Input
                  label="الاسم الكامل"
                  value={formData.fullName}
                  onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                  leftIcon={<User className="w-5 h-5" />}
                  disabled={!isEditing}
                />

                <Input
                  label="البريد الإلكتروني"
                  type="email"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  leftIcon={<Mail className="w-5 h-5" />}
                  disabled={!isEditing}
                />

                <Input
                  label="رقم الجوال"
                  type="tel"
                  value={formData.phone}
                  onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                  leftIcon={<Phone className="w-5 h-5" />}
                  disabled={!isEditing}
                />
              </div>

              {isEditing && (
                <div className="flex gap-3 mt-6">
                  <Button
                    variant="ghost"
                    onClick={() => {
                      setIsEditing(false);
                      setFormData({
                        fullName: user?.fullName || '',
                        email: user?.email || '',
                        phone: user?.phone || '',
                      });
                    }}
                    className="flex-1"
                  >
                    إلغاء
                  </Button>
                </div>
              )}
            </Card>

            {/* Security Section */}
            <Card className="p-6 mt-6">
              <h3 className="text-xl font-bold text-primary-950 mb-4">الأمان</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                  <div>
                    <p className="font-medium text-primary-950">تغيير كلمة المرور</p>
                    <p className="text-sm text-neutral-500">آخر تغيير: منذ 3 أشهر</p>
                  </div>
                  <Button variant="outline" size="sm">
                    تغيير
                  </Button>
                </div>

                <div className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl">
                  <div>
                    <p className="font-medium text-primary-950">المصادقة الثنائية</p>
                    <p className="text-sm text-neutral-500">غير مفعلة</p>
                  </div>
                  <Button variant="outline" size="sm">
                    تفعيل
                  </Button>
                </div>
              </div>
            </Card>

            {/* Notifications Section */}
            <Card className="p-6 mt-6">
              <h3 className="text-xl font-bold text-primary-950 mb-4">الإشعارات</h3>
              <div className="space-y-4">
                {[
                  { label: 'تذكير المواعيد', description: 'تلقي تذكير قبل 24 ساعة وساعتين', default: true },
                  { label: 'عروض وخصومات', description: 'الحصول على أحدث العروض والخصومات', default: true },
                  { label: 'النشرة البريدية', description: 'استلام آخر الأخبار والتحديثات', default: false },
                ].map((item, index) => (
                  <label key={index} className="flex items-center justify-between p-4 bg-neutral-50 rounded-xl cursor-pointer">
                    <div>
                      <p className="font-medium text-primary-950">{item.label}</p>
                      <p className="text-sm text-neutral-500">{item.description}</p>
                    </div>
                    <input
                      type="checkbox"
                      defaultChecked={item.default}
                      className="w-5 h-5 rounded border-neutral-300 text-primary-900 focus:ring-primary-500"
                    />
                  </label>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>
    </div>
  );
};

export default ClientProfile;
