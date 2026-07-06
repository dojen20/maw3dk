import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import type { User, LoginCredentials, RegisterData, AuthTokens } from '../types';

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (credentials: LoginCredentials) => Promise<void>;
  register: (data: RegisterData) => Promise<void>;
  logout: () => void;
  updateUser: (user: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

// Mock user data for demonstration
const MOCK_USERS: Record<string, User & { password: string }> = {
  'admin@maw3dk.com': {
    id: '1',
    email: 'admin@maw3dk.com',
    phone: '+966500000000',
    fullName: 'مدير النظام',
    role: 'admin',
    avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=150&h=150&fit=crop&crop=face',
    createdAt: new Date(),
    updatedAt: new Date(),
    password: 'admin123',
  },
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // Check for stored auth on mount
  useEffect(() => {
    const storedUser = localStorage.getItem('maw3dk_user');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch {
        localStorage.removeItem('maw3dk_user');
      }
    }
    setIsLoading(false);
  }, []);

  const login = useCallback(async (credentials: LoginCredentials): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    const mockUser = MOCK_USERS[credentials.email];
    
    if (!mockUser || mockUser.password !== credentials.password) {
      setIsLoading(false);
      throw new Error('البريد الإلكتروني أو كلمة المرور غير صحيحة');
    }
    
    const { password, ...userWithoutPassword } = mockUser;
    setUser(userWithoutPassword);
    localStorage.setItem('maw3dk_user', JSON.stringify(userWithoutPassword));
    setIsLoading(false);
  }, []);

  const register = useCallback(async (data: RegisterData): Promise<void> => {
    setIsLoading(true);
    
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1000));
    
    // Check if email already exists
    if (MOCK_USERS[data.email]) {
      setIsLoading(false);
      throw new Error('البريد الإلكتروني مستخدم بالفعل');
    }
    
    const newUser: User = {
      id: Math.random().toString(36).substr(2, 9),
      email: data.email,
      phone: data.phone,
      fullName: data.fullName,
      role: 'client',
      createdAt: new Date(),
      updatedAt: new Date(),
    };
    
    setUser(newUser);
    localStorage.setItem('maw3dk_user', JSON.stringify(newUser));
    setIsLoading(false);
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    localStorage.removeItem('maw3dk_user');
  }, []);

  const updateUser = useCallback((updates: Partial<User>) => {
    if (user) {
      const updatedUser = { ...user, ...updates, updatedAt: new Date() };
      setUser(updatedUser);
      localStorage.setItem('maw3dk_user', JSON.stringify(updatedUser));
    }
  }, [user]);

  const value: AuthContextType = {
    user,
    isAuthenticated: !!user,
    isLoading,
    login,
    register,
    logout,
    updateUser,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};

export const useAuth = (): AuthContextType => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
