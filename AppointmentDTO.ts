// User Types
export interface User {
  id: string;
  email: string;
  phone: string;
  fullName: string;
  role: 'client' | 'admin' | 'staff';
  avatar?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface Client extends User {
  role: 'client';
  appointmentsCount: number;
  lastVisit?: Date;
}

export interface Admin extends User {
  role: 'admin';
  businessId: string;
  permissions: string[];
}

// Service Types
export interface Service {
  id: string;
  name: string;
  description: string;
  price: number;
  duration: number; // in minutes
  image?: string;
  category: string;
  isActive: boolean;
  staffIds: string[];
  createdAt: Date;
  updatedAt: Date;
}

// Staff Types
export interface Staff {
  id: string;
  userId: string;
  fullName: string;
  avatar?: string;
  specialty: string;
  bio?: string;
  services: string[];
  workingHours: WorkingHours[];
  isActive: boolean;
  rating: number;
  appointmentsCount: number;
}

export interface WorkingHours {
  day: 0 | 1 | 2 | 3 | 4 | 5 | 6; // 0 = Sunday
  startTime: string; // HH:mm format
  endTime: string;
  isWorking: boolean;
}

// Appointment Types
export type AppointmentStatus = 
  | 'pending' 
  | 'confirmed' 
  | 'in-progress' 
  | 'completed' 
  | 'cancelled' 
  | 'no-show';

export interface Appointment {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  staffId: string;
  staffName: string;
  serviceId: string;
  serviceName: string;
  date: Date;
  startTime: string;
  endTime: string;
  duration: number;
  price: number;
  status: AppointmentStatus;
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

// Booking Form Data
export interface BookingFormData {
  serviceId: string;
  staffId: string;
  date: Date;
  time: string;
  notes?: string;
}

// Dashboard Stats
export interface DashboardStats {
  totalAppointments: number;
  todayAppointments: number;
  weekAppointments: number;
  totalRevenue: number;
  expectedRevenue: number;
  attendanceRate: number;
  noShowRate: number;
  topServices: TopService[];
  dailyAppointments: DailyAppointment[];
}

export interface TopService {
  serviceId: string;
  serviceName: string;
  count: number;
  revenue: number;
}

export interface DailyAppointment {
  date: string;
  count: number;
  revenue: number;
}

// Notification Types
export interface Notification {
  id: string;
  userId: string;
  title: string;
  message: string;
  type: 'booking' | 'reminder' | 'cancellation' | 'system';
  isRead: boolean;
  createdAt: Date;
}

// API Response Types
export interface ApiResponse<T> {
  success: boolean;
  data: T;
  message?: string;
  errors?: Record<string, string[]>;
}

export interface PaginatedResponse<T> {
  data: T[];
  total: number;
  page: number;
  limit: number;
  totalPages: number;
}

// Auth Types
export interface LoginCredentials {
  email: string;
  password: string;
}

export interface RegisterData {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface AuthTokens {
  accessToken: string;
  refreshToken: string;
  expiresIn: number;
}

// Filter Types
export interface AppointmentFilters {
  startDate?: Date;
  endDate?: Date;
  status?: AppointmentStatus;
  staffId?: string;
  serviceId?: string;
  clientId?: string;
}

// Business Settings
export interface BusinessSettings {
  id: string;
  name: string;
  logo?: string;
  address?: string;
  phone?: string;
  email?: string;
  workingHours: WorkingHours[];
  timezone: string;
  currency: string;
  language: string;
}
