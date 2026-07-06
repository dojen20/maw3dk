import { AppointmentStatus } from '../../domain/entities/Appointment';

export interface CreateAppointmentDTO {
  serviceId: string;
  staffId: string;
  date: string;
  time: string;
  notes?: string;
}

export interface UpdateAppointmentDTO {
  date?: string;
  time?: string;
  status?: AppointmentStatus;
  notes?: string;
}

export interface AppointmentResponseDTO {
  id: string;
  clientId: string;
  clientName: string;
  clientPhone: string;
  staffId: string;
  staffName: string;
  serviceId: string;
  serviceName: string;
  date: string;
  startTime: string;
  endTime: string;
  duration: number;
  price: number;
  status: AppointmentStatus;
  notes?: string;
  createdAt: string;
}

export interface AppointmentFilterDTO {
  startDate?: string;
  endDate?: string;
  status?: AppointmentStatus;
  staffId?: string;
  serviceId?: string;
  clientId?: string;
}
