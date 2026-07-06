import { Outlet, Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Calendar, 
  User, 
  LogOut, 
  Menu, 
  X, 
  Scissors,
  Clock,
  Phone
} from 'lucide-react';
import { useState } from 'react';
import { useAuth } from '../../context/AuthContext';

const MainLayout: React.FC = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const { isAuthenticated, user, logout } = useAuth();
  const location = useLocation();

  const navLinks = [
    { path: '/', label: 'الرئيسية', icon: null },
    { path: '/services', label: 'الخدمات', icon: null },
  ];

  const authLinks = isAuthenticated ? [
    { path: '/booking', label: 'حجز موعد', icon: Calendar },
    { path: '/my-appointments', label: 'مواعيدي', icon: Clock },
    { path: '/profile', label: 'ملفي', icon: User },
  ] : [];

  const isActive = (path: string) => location.pathname === path;

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/80 backdrop-blur-xl border-b border-neutral-200/50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo */}
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-gradient-to-br from-primary-900 to-primary-700 rounded-xl flex items-center justify-center">
                <Calendar className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold text-primary-950">موعدك</span>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center gap-1">
              {[...navLinks, ...authLinks].map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-300 ${
                    isActive(link.path)
                      ? 'bg-primary-900 text-white'
                      : 'text-neutral-600 hover:bg-neutral-100 hover:text-primary-900'
                  }`}
                >
                  <span className="flex items-center gap-2">
                    {link.icon && <link.icon className="w-4 h-4" />}
                    {link.label}
                  </span>
                </Link>
              ))}
            </nav>

            {/* Auth Buttons */}
            <div className="hidden md:flex items-center gap-3">
              {isAuthenticated ? (
                <div className="flex items-center gap-3">
                  <span className="text-sm text-neutral-600">{user?.fullName}</span>
                  <button
                    onClick={logout}
                    className="p-2 text-neutral-500 hover:text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
                  >
                    <LogOut className="w-5 h-5" />
                  </button>
                </div>
              ) : (
                <>
                  <Link to="/login" className="btn-ghost">
                    تسجيل الدخول
                  </Link>
                  <Link to="/register" className="btn-primary">
                    إنشاء حساب
                  </Link>
                </>
              )}
            </div>

            {/* Mobile Menu Button */}
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className="md:hidden p-2 text-neutral-600 hover:bg-neutral-100 rounded-xl transition-all duration-300"
            >
              {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Menu */}
        <AnimatePresence>
          {isMobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden bg-white border-t border-neutral-200"
            >
              <div className="px-4 py-4 space-y-2">
                {[...navLinks, ...authLinks].map((link) => (
                  <Link
                    key={link.path}
                    to={link.path}
                    onClick={() => setIsMobileMenuOpen(false)}
                    className={`flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all duration-300 ${
                      isActive(link.path)
                        ? 'bg-primary-900 text-white'
                        : 'text-neutral-600 hover:bg-neutral-100'
                    }`}
                  >
                    {link.icon && <link.icon className="w-5 h-5" />}
                    {link.label}
                  </Link>
                ))}
                
                {isAuthenticated ? (
                  <button
                    onClick={() => {
                      logout();
                      setIsMobileMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-600 hover:bg-red-50 rounded-xl transition-all duration-300"
                  >
                    <LogOut className="w-5 h-5" />
                    تسجيل الخروج
                  </button>
                ) : (
                  <div className="pt-2 space-y-2">
                    <Link
                      to="/login"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center px-4 py-3 border-2 border-primary-900 text-primary-900 rounded-xl font-medium"
                    >
                      تسجيل الدخول
                    </Link>
                    <Link
                      to="/register"
                      onClick={() => setIsMobileMenuOpen(false)}
                      className="block w-full text-center px-4 py-3 bg-primary-900 text-white rounded-xl font-medium"
                    >
                      إنشاء حساب
                    </Link>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary-950 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Brand */}
            <div className="col-span-1 md:col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 bg-white/10 rounded-xl flex items-center justify-center">
                  <Calendar className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold">موعدك</span>
              </div>
              <p className="text-neutral-400 mb-6 max-w-md">
                نظام إدارة المواعيد والخدمات المتكامل للمنشآت الصغيرة والمتوسطة في المملكة العربية السعودية
              </p>
              <div className="flex items-center gap-4">
                <a href="tel:+966501234567" className="flex items-center gap-2 text-neutral-400 hover:text-white transition-colors">
                  <Phone className="w-4 h-4" />
                  <span>+966 50 123 4567</span>
                </a>
              </div>
            </div>

            {/* Quick Links */}
            <div>
              <h3 className="text-lg font-semibold mb-4">روابط سريعة</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/" className="text-neutral-400 hover:text-white transition-colors">الرئيسية</Link>
                </li>
                <li>
                  <Link to="/services" className="text-neutral-400 hover:text-white transition-colors">الخدمات</Link>
                </li>
                <li>
                  <Link to="/booking" className="text-neutral-400 hover:text-white transition-colors">حجز موعد</Link>
                </li>
              </ul>
            </div>

            {/* For Businesses */}
            <div>
              <h3 className="text-lg font-semibold mb-4">لأصحاب الأعمال</h3>
              <ul className="space-y-2">
                <li>
                  <Link to="/admin/login" className="text-neutral-400 hover:text-white transition-colors">لوحة التحكم</Link>
                </li>
                <li>
                  <span className="text-neutral-400">الأسعار</span>
                </li>
                <li>
                  <span className="text-neutral-400">الدعم الفني</span>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-white/10 mt-8 pt-8 text-center text-neutral-400 text-sm">
            <p>© 2026 موعدك. جميع الحقوق محفوظة.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default MainLayout;
