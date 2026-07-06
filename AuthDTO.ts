// This is your Prisma schema file,
// learn more about it in the docs: https://pris.ly/d/prisma-schema

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "mysql"
  url      = env("DATABASE_URL")
}

// User Model - Base for all users
model User {
  id        String   @id @default(uuid())
  email     String   @unique
  phone     String?  @unique
  password  String
  fullName  String
  avatar    String?
  role      UserRole @default(CLIENT)
  isActive  Boolean  @default(true)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  // Relations
  client    Client?
  admin     Admin?
  staff     Staff?
  
  @@map("users")
}

enum UserRole {
  CLIENT
  ADMIN
  STAFF
}

// Client Model
model Client {
  id               String   @id @default(uuid())
  userId           String   @unique
  user             User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  appointments     Appointment[]
  notifications    Notification[]
  deviceTokens     DeviceToken[]
  
  createdAt        DateTime @default(now())
  updatedAt        DateTime @updatedAt

  @@map("clients")
}

// Admin Model
model Admin {
  id          String   @id @default(uuid())
  userId      String   @unique
  user        User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  businessId  String?
  permissions Json?    // Store permissions as JSON array
  
  createdAt   DateTime @default(now())
  updatedAt   DateTime @updatedAt

  @@map("admins")
}

// Staff Model
model Staff {
  id                String   @id @default(uuid())
  userId            String   @unique
  user              User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  
  specialty         String
  bio               String?
  rating            Float    @default(0)
  appointmentsCount Int      @default(0)
  
  services          StaffService[]
  workingHours      WorkingHour[]
  appointments      Appointment[]
  
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("staff")
}

// Service Model
model Service {
  id                String   @id @default(uuid())
  name              String
  description       String
  price             Decimal  @db.Decimal(10, 2)
  duration          Int      // in minutes
  image             String?
  category          String
  isActive          Boolean  @default(true)
  
  staff             StaffService[]
  appointments      Appointment[]
  
  createdAt         DateTime @default(now())
  updatedAt         DateTime @updatedAt

  @@map("services")
}

// Many-to-Many relation between Staff and Service
model StaffService {
  id        String  @id @default(uuid())
  staffId   String
  staff     Staff   @relation(fields: [staffId], references: [id], onDelete: Cascade)
  serviceId String
  service   Service @relation(fields: [serviceId], references: [id], onDelete: Cascade)

  @@unique([staffId, serviceId])
  @@map("staff_services")
}

// Working Hours Model
model WorkingHour {
  id         String  @id @default(uuid())
  staffId    String
  staff      Staff   @relation(fields: [staffId], references: [id], onDelete: Cascade)
  
  day        Int     // 0 = Sunday, 6 = Saturday
  startTime  String  // HH:mm format
  endTime    String  // HH:mm format
  isWorking  Boolean @default(true)

  @@map("working_hours")
}

// Appointment Model
model Appointment {
  id          String            @id @default(uuid())
  
  clientId    String
  client      Client            @relation(fields: [clientId], references: [id], onDelete: Cascade)
  
  staffId     String
  staff       Staff             @relation(fields: [staffId], references: [id], onDelete: Cascade)
  
  serviceId   String
  service     Service           @relation(fields: [serviceId], references: [id], onDelete: Cascade)
  
  date        DateTime
  startTime   String            // HH:mm format
  endTime     String            // HH:mm format
  duration    Int               // in minutes
  price       Decimal           @db.Decimal(10, 2)
  status      AppointmentStatus @default(PENDING)
  notes       String?
  
  notifications Notification[]
  
  createdAt   DateTime          @default(now())
  updatedAt   DateTime          @updatedAt

  @@map("appointments")
}

enum AppointmentStatus {
  PENDING
  CONFIRMED
  IN_PROGRESS
  COMPLETED
  CANCELLED
  NO_SHOW
}

// Notification Model
model Notification {
  id            String            @id @default(uuid())
  
  clientId      String
  client        Client            @relation(fields: [clientId], references: [id], onDelete: Cascade)
  
  appointmentId String?
  appointment   Appointment?      @relation(fields: [appointmentId], references: [id], onDelete: SetNull)
  
  title         String
  message       String
  type          NotificationType
  isRead        Boolean           @default(false)
  sentAt        DateTime?
  
  createdAt     DateTime          @default(now())

  @@map("notifications")
}

enum NotificationType {
  BOOKING
  REMINDER
  CANCELLATION
  SYSTEM
}

// Device Token Model (for Push Notifications)
model DeviceToken {
  id        String   @id @default(uuid())
  
  clientId  String
  client    Client   @relation(fields: [clientId], references: [id], onDelete: Cascade)
  
  token     String
  platform  String   // ios, android, web
  
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt

  @@map("device_tokens")
}

// Business Settings Model
model BusinessSetting {
  id           String   @id @default(uuid())
  
  name         String
  logo         String?
  address      String?
  phone        String?
  email        String?
  
  timezone     String   @default("Asia/Riyadh")
  currency     String   @default("SAR")
  language     String   @default("ar")
  
  createdAt    DateTime @default(now())
  updatedAt    DateTime @updatedAt

  @@map("business_settings")
}

// Audit Log Model
model AuditLog {
  id          String   @id @default(uuid())
  
  userId      String?
  action      String
  entity      String
  entityId    String?
  oldValue    Json?
  newValue    Json?
  ipAddress   String?
  userAgent   String?
  
  createdAt   DateTime @default(now())

  @@map("audit_logs")
}
