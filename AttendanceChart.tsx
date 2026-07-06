import { Routes, Route, Navigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { useAuth } from './context/AuthContext';

// Layouts
import MainLayout from './components/layout/MainLayout';
import AdminLayout from './components/layout/AdminLayout';

// Client Pages
import LandingPage from './pages/client/LandingPage';
import ClientLogin from './pages/client/Login';
import ClientRegister from './pages/client/Register';
import ServicesPage from './pages/client/ServicesPage';
import BookingPage from './pages/client/BookingPage';
import MyAppointments from './pages/client/MyAppointments';
import ClientProfile from './pages/client/Profile';

// Admin Pages
import AdminLogin from './pages/admin/Login';
import Dashboard from './pages/dashboard/Dashboard';
import AppointmentsManagement from './pages/dashboard/AppointmentsManagement';
import ServicesManagement from './pages/dashboard/ServicesManagement';
import StaffManagement from './pages/dashboard/StaffManagement';
import ClientsManagement from './pages/dashboard/ClientsManagement';
import ReportsPage from './pages/dashboard/ReportsPage';
import SettingsPage from './pages/dashboard/SettingsPage';

// Protected Route Component
interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles?: Array<'client' | 'admin' | 'staff'>;
}

const ProtectedRoute: React.FC<ProtectedRouteProps> = ({ 
  children, 
  allowedRoles = ['client', 'admin', 'staff'] 
}) => {
  const { isAuthenticated, user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-neutral-50">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 1, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 border-4 border-primary-200 border-t-primary-900 rounded-full"
        />
      </div>
    );
  }

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  if (user && !allowedRoles.includes(user.role)) {
    return <Navigate to="/" replace />;
  }

  return <>{children}</>;
};

// Page transition wrapper
const PageTransition: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    exit={{ opacity: 0, y: -20 }}
    transition={{ duration: 0.3, ease: 'easeOut' }}
  >
    {children}
  </motion.div>
);

function App() {
  return (
    <AnimatePresence mode="wait">
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<MainLayout />}>
          <Route index element={
            <PageTransition>
              <LandingPage />
            </PageTransition>
          } />
          <Route path="login" element={
            <PageTransition>
              <ClientLogin />
            </PageTransition>
          } />
          <Route path="register" element={
            <PageTransition>
              <ClientRegister />
            </PageTransition>
          } />
          <Route path="services" element={
            <PageTransition>
              <ServicesPage />
            </PageTransition>
          } />
        </Route>

        {/* Client Protected Routes */}
        <Route path="/" element={
          <ProtectedRoute allowedRoles={['client', 'admin']}>
            <MainLayout />
          </ProtectedRoute>
        }>
          <Route path="booking" element={
            <PageTransition>
              <BookingPage />
            </PageTransition>
          } />
          <Route path="my-appointments" element={
            <PageTransition>
              <MyAppointments />
            </PageTransition>
          } />
          <Route path="profile" element={
            <PageTransition>
              <ClientProfile />
            </PageTransition>
          } />
        </Route>

        {/* Admin Login */}
        <Route path="/admin/login" element={
          <PageTransition>
            <AdminLogin />
          </PageTransition>
        } />

        {/* Admin Dashboard Routes */}
        <Route path="/admin" element={
          <ProtectedRoute allowedRoles={['admin']}>
            <AdminLayout />
          </ProtectedRoute>
        }>
          <Route index element={
            <PageTransition>
              <Dashboard />
            </PageTransition>
          } />
          <Route path="appointments" element={
            <PageTransition>
              <AppointmentsManagement />
            </PageTransition>
          } />
          <Route path="services" element={
            <PageTransition>
              <ServicesManagement />
            </PageTransition>
          } />
          <Route path="staff" element={
            <PageTransition>
              <StaffManagement />
            </PageTransition>
          } />
          <Route path="clients" element={
            <PageTransition>
              <ClientsManagement />
            </PageTransition>
          } />
          <Route path="reports" element={
            <PageTransition>
              <ReportsPage />
            </PageTransition>
          } />
          <Route path="settings" element={
            <PageTransition>
              <SettingsPage />
            </PageTransition>
          } />
        </Route>

        {/* Catch all - 404 */}
        <Route path="*" element={
          <div className="min-h-screen flex items-center justify-center bg-neutral-50">
            <div className="text-center">
              <h1 className="text-6xl font-bold text-primary-900 mb-4">404</h1>
              <p className="text-xl text-neutral-600 mb-8">الصفحة غير موجودة</p>
              <a href="/" className="btn-primary">العودة للرئيسية</a>
            </div>
          </div>
        } />
      </Routes>
    </AnimatePresence>
  );
}

export default App;
