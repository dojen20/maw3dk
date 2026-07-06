export enum UserRole {
  CLIENT = 'CLIENT',
  ADMIN = 'ADMIN',
  STAFF = 'STAFF',
}

export interface User {
  id: string;
  email: string;
  phone?: string;
  password: string;
  fullName: string;
  avatar?: string;
  role: UserRole;
  isActive: boolean;
  createdAt: Date;
  updatedAt: Date;
}

export interface CreateUserDTO {
  email: string;
  phone?: string;
  password: string;
  fullName: string;
  avatar?: string;
  role?: UserRole;
}

export interface UpdateUserDTO {
  email?: string;
  phone?: string;
  fullName?: string;
  avatar?: string;
  isActive?: boolean;
}
