import { UserRole } from '../../domain/entities/User';

// Register DTOs
export interface RegisterClientDTO {
  fullName: string;
  email: string;
  phone: string;
  password: string;
}

export interface RegisterAdminDTO {
  fullName: string;
  email: string;
  phone: string;
  password: string;
  businessId?: string;
}

// Login DTOs
export interface LoginDTO {
  email: string;
  password: string;
}

// Response DTOs
export interface AuthResponseDTO {
  user: {
    id: string;
    fullName: string;
    email: string;
    phone?: string;
    avatar?: string;
    role: UserRole;
  };
  tokens: {
    accessToken: string;
    refreshToken: string;
    expiresIn: number;
  };
}

export interface TokenPayloadDTO {
  userId: string;
  email: string;
  role: UserRole;
}
