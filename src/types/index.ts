export type TaskStatus = 'todo' | 'in_progress' | 'blocked' | 'done';

export type TaskPriority = 'low' | 'medium' | 'high' | 'urgent';

export type UserRole = 'owner' | 'admin' | 'worker';

export type ActiveTab = 'dashboard' | 'tasks' | 'reminders' | 'reports' | 'users' | 'settings' | 'erd';

export type AppTheme = 'dark' | 'light';

export interface User {
  id: string;
  name: string;
  email: string;
  password?: string;
  role: UserRole;
  avatarColor: string;
  avatarUrl?: string;
  lastLogin?: string;
  department?: string;
  jobTitle?: string;
  phone?: string;
  isBlocked?: boolean;
}

export interface ActivityLog {
  id: string;
  userId: string;
  userName: string;
  action: 'create_task' | 'update_task' | 'delete_task' | 'status_change' | 'reminder_toggle' | 'login' | 'user_add';
  targetType: 'Task' | 'User' | 'Reminder' | 'Session';
  targetTitle: string;
  timestamp: string;
}

export interface Task {
  id: string;
  title: string;
  description: string;
  status: TaskStatus;
  priority: TaskPriority;
  dueDate: string; // YYYY-MM-DD
  category: string;
  assignedTo: string; // User ID
  createdAt: string;
  updatedAt: string;
  completedAt?: string;
}

export interface Reminder {
  id: string;
  taskId?: string;
  userId: string;
  title: string;
  reminderTime: string; // YYYY-MM-DD or datetime
  isDone: boolean;
  createdAt: string;
}

export interface ReportSummary {
  totalTasks: number;
  completedTasks: number;
  inProgressTasks: number;
  blockedTasks: number;
  todoTasks: number;
  overdueTasks: number;
  completionRate: number;
  priorityBreakdown: {
    urgent: number;
    high: number;
    medium: number;
    low: number;
  };
  categoryBreakdown: { [category: string]: number };
}

export const APP_CONFIG = {
  name: 'Mng-Task',
  tagline: 'Kelola tugas tim tanpa ribet',
  version: '2.1.0',
  author: 'Duta Afrido Jamora & Tim',
  domain: 'task.ve-lora.my.id',
};
