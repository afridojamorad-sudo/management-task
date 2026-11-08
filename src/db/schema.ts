import {
  pgTable,
  text,
  timestamp,
  boolean,
  integer,
  varchar,
  date,
  index
} from 'drizzle-orm/pg-core';

// ============================================================================
// 1. TABEL USERS (Karyawan & Profil Korporat Berstandar Fullstack)
// ============================================================================
export const users = pgTable('users', {
  id: varchar('id', { length: 50 }).primaryKey(),
  name: varchar('name', { length: 100 }).notNull(),
  email: varchar('email', { length: 100 }).notNull().unique(),
  passwordHash: varchar('password_hash', { length: 255 }).notNull().default('123456'),
  role: varchar('role', { length: 20 }).notNull().default('worker'), // 'owner' | 'admin' | 'worker'
  avatarColor: varchar('avatar_color', { length: 30 }).default('bg-indigo-600'),
  
  // Atribut Korporat
  nik: varchar('nik', { length: 50 }),
  department: varchar('department', { length: 100 }),
  jobTitle: varchar('job_title', { length: 100 }),
  clearanceLevel: varchar('clearance_level', { length: 50 }),

  // Standar Wilayah Indonesia & Status Akun
  province: varchar('province', { length: 100 }).default('DKI Jakarta'),
  regency: varchar('regency', { length: 100 }).default('Kota Jakarta Selatan'),
  phone: varchar('phone', { length: 30 }),
  isBlocked: boolean('is_blocked').notNull().default(false),

  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  lastLogin: timestamp('last_login', { withTimezone: true })
}, (table) => ({
  emailIdx: index('idx_users_email').on(table.email),
  nikIdx: index('idx_users_nik').on(table.nik)
}));

// ============================================================================
// 2. TABEL TASKS (Manajemen Tugas Kanban)
// ============================================================================
export const tasks = pgTable('tasks', {
  id: varchar('id', { length: 50 }).primaryKey(),
  title: varchar('title', { length: 255 }).notNull(),
  description: text('description'),
  status: varchar('status', { length: 20 }).notNull().default('todo'), // 'todo' | 'in_progress' | 'review' | 'done'
  priority: varchar('priority', { length: 20 }).notNull().default('medium'), // 'low' | 'medium' | 'high'
  dueDate: date('due_date', { mode: 'string' }).notNull(),
  category: varchar('category', { length: 50 }).default('Umum'),
  assignedTo: varchar('assigned_to', { length: 50 }).references(() => users.id, { onDelete: 'set null' }),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow(),
  updatedAt: timestamp('updated_at', { withTimezone: true }).defaultNow()
}, (table) => ({
  assignedToIdx: index('idx_tasks_assigned_to').on(table.assignedTo),
  statusIdx: index('idx_tasks_status').on(table.status),
  dueDateIdx: index('idx_tasks_due_date').on(table.dueDate)
}));

// ============================================================================
// 3. TABEL REMINDERS (Pengingat Deadline Otomatis)
// ============================================================================
export const reminders = pgTable('reminders', {
  id: varchar('id', { length: 50 }).primaryKey(),
  taskId: varchar('task_id', { length: 50 }).references(() => tasks.id, { onDelete: 'cascade' }),
  userId: varchar('user_id', { length: 50 }).references(() => users.id, { onDelete: 'cascade' }),
  title: varchar('title', { length: 255 }).notNull(),
  reminderTime: timestamp('reminder_time', { withTimezone: true }).notNull(),
  isSent: boolean('is_sent').default(false),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
}, (table) => ({
  taskIdIdx: index('idx_reminders_task_id').on(table.taskId),
  userIdIdx: index('idx_reminders_user_id').on(table.userId)
}));

// ============================================================================
// 4. TABEL REPORTS (Rekapitulasi Kinerja & Ekspor)
// ============================================================================
export const reports = pgTable('reports', {
  id: varchar('id', { length: 50 }).primaryKey(),
  generatedBy: varchar('generated_by', { length: 50 }).references(() => users.id, { onDelete: 'set null' }),
  periodType: varchar('period_type', { length: 20 }).notNull(), // 'daily' | 'monthly' | 'all'
  totalTasks: integer('total_tasks').default(0),
  completedTasks: integer('completed_tasks').default(0),
  overdueTasks: integer('overdue_tasks').default(0),
  generatedAt: timestamp('generated_at', { withTimezone: true }).defaultNow(),
  summaryText: text('summary_text')
}, (table) => ({
  generatedByIdx: index('idx_reports_generated_by').on(table.generatedBy)
}));

// ============================================================================
// 5. TABEL AUDIT_LOGS (Log Akses & Keamanan Jaringan Korporat)
// ============================================================================
export const auditLogs = pgTable('audit_logs', {
  id: varchar('id', { length: 50 }).primaryKey(),
  userId: varchar('user_id', { length: 50 }).references(() => users.id, { onDelete: 'set null' }),
  employeeName: varchar('employee_name', { length: 100 }).notNull(),
  nik: varchar('nik', { length: 50 }),
  department: varchar('department', { length: 100 }),
  ipAddress: varchar('ip_address', { length: 50 }).notNull(),
  action: text('action').notNull(),
  status: varchar('status', { length: 20 }).notNull(), // 'GRANTED' | 'BLOCKED'
  reason: text('reason'),
  deviceInfo: text('device_info'),
  createdAt: timestamp('created_at', { withTimezone: true }).defaultNow()
}, (table) => ({
  userIdIdx: index('idx_audit_logs_user_id').on(table.userId),
  statusIdx: index('idx_audit_logs_status').on(table.status)
}));
