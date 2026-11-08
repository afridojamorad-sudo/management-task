import React, { createContext, useContext, useState, useEffect, useCallback } from 'react';
import { 
  Task, 
  User, 
  TaskStatus, 
  TaskPriority, 
  ReportSummary, 
  Reminder, 
  ActiveTab, 
  UserRole, 
  ActivityLog, 
  AppTheme,
  APP_CONFIG
} from '../types';

export interface LoginResult {
  success: boolean;
  message?: string;
}

interface TaskContextType {
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  tasks: Task[];
  users: User[];
  currentUser: User | null;
  setCurrentUser: (user: User | null) => void;
  isAuthenticated: boolean;
  login: (emailOrUser: string, pass: string) => Promise<LoginResult>;
  logout: () => Promise<void>;
  addUser: (name: string, email: string, role: UserRole, password?: string, department?: string, jobTitle?: string, phone?: string) => Promise<void>;
  deleteUser: (id: string) => Promise<void>;
  addTask: (task: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => Promise<void>;
  updateTask: (id: string, task: Partial<Task>) => Promise<void>;
  deleteTask: (id: string) => Promise<void>;
  updateTaskStatus: (id: string, status: TaskStatus) => Promise<void>;
  reminders: Reminder[];
  addReminder: (title: string, reminderTime: string, taskId?: string) => Promise<void>;
  deleteReminder: (id: string) => Promise<void>;
  toggleReminderDone: (id: string) => Promise<void>;
  activityLogs: ActivityLog[];
  searchTerm: string;
  setSearchTerm: (term: string) => void;
  statusFilter: string;
  setStatusFilter: (s: string) => void;
  priorityFilter: string;
  setPriorityFilter: (p: string) => void;
  categoryFilter: string;
  setCategoryFilter: (c: string) => void;
  categories: string[];
  openTaskModal: (task?: Task) => void;
  closeTaskModal: () => void;
  isTaskModalOpen: boolean;
  editingTask: Task | null;
  theme: AppTheme;
  toggleTheme: () => void;
  toastMessage: string | null;
  showToast: (msg: string) => void;
  getReportSummary: () => ReportSummary;
}

const TaskContext = createContext<TaskContextType | undefined>(undefined);

// Initial Seed Users
const SEED_USERS: User[] = [
  {
    id: 'user-1',
    name: 'Duta Afrido Jamora',
    email: 'owner@mngtask.id',
    password: 'password123',
    role: 'owner',
    avatarColor: '#ea580c',
    jobTitle: 'Super Administrator & Lead',
    department: 'Manajemen Eksekutif',
    phone: '0812-3456-7890',
    lastLogin: new Date().toISOString(),
  },
  {
    id: 'user-2',
    name: 'Budi Santoso, M.Pd.',
    email: 'budi.santoso@sekolah.sch.id',
    password: 'password123',
    role: 'admin',
    avatarColor: '#f59e0b',
    jobTitle: 'Supervisor Proyek & Guru Matematika',
    department: 'Kurikulum & Pengajaran',
    phone: '0813-9876-5432',
    lastLogin: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'user-3',
    name: 'Siti Rahmawati, S.Pd.',
    email: 'siti.rahmawati@sekolah.sch.id',
    password: 'password123',
    role: 'worker',
    avatarColor: '#10b981',
    jobTitle: 'Staf Bahasa & Observasi',
    department: 'Pendidikan Bahasa',
    phone: '0815-1122-3344',
    lastLogin: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'user-4',
    name: 'Ahmad Fadhil',
    email: 'ahmad.fadhil@siswa.sch.id',
    password: 'password123',
    role: 'worker',
    avatarColor: '#3b82f6',
    jobTitle: 'Anggota Tim & Siswa X-IPA-1',
    department: 'Siswa / Pelaksana Lapangan',
    phone: '0857-4433-2211',
    lastLogin: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'user-5',
    name: 'Nadia Putri',
    email: 'nadia.putri@siswa.sch.id',
    password: 'password123',
    role: 'worker',
    avatarColor: '#ec4899',
    jobTitle: 'Anggota Tim & Siswa X-IPA-1',
    department: 'Siswa / Pelaksana Lapangan',
    phone: '0858-9988-7766',
    lastLogin: new Date(Date.now() - 86400000 * 2).toISOString(),
  }
];

const SEED_CATEGORIES = [
  'Akademik / Matematika',
  'Bahasa & Sastra',
  'Fisika & Sains',
  'Teknologi & IT',
  'Administrasi & Operasional'
];

const now = new Date();
const todayStr = now.toISOString().split('T')[0];
const tomorrowStr = new Date(Date.now() + 86400000).toISOString().split('T')[0];
const nextWeekStr = new Date(Date.now() + 86400000 * 7).toISOString().split('T')[0];
const yesterdayStr = new Date(Date.now() - 86400000).toISOString().split('T')[0];

const SEED_TASKS: Task[] = [
  {
    id: 'task-1',
    title: 'Analisis Struktur Teks Laporan Hasil Observasi',
    description: 'Menganalisis definisi umum, deskripsi bagian, dan deskripsi manfaat dari objek observasi lingkungan sekitar. Tuliskan dalam laporan terstruktur.',
    status: 'in_progress',
    priority: 'urgent',
    dueDate: todayStr,
    category: 'Bahasa & Sastra',
    assignedTo: 'user-3',
    createdAt: new Date(Date.now() - 86400000 * 3).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task-2',
    title: 'Latihan 1: Persamaan Kuadrat dan Akar Real',
    description: 'Menyelesaikan 5 studi kasus rumus ABC dan diskriminan. Pastikan langkah eliminasi dan verifikasi akar ditulis lengkap.',
    status: 'todo',
    priority: 'high',
    dueDate: tomorrowStr,
    category: 'Akademik / Matematika',
    assignedTo: 'user-4',
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task-3',
    title: 'Sistem Persamaan Linear Tiga Variabel (SPLTV)',
    description: 'Menyusun model matematika dari permodalan unit usaha koperasi sekolah menggunakan metode eliminasi substitusi gabungan.',
    status: 'blocked',
    priority: 'urgent',
    dueDate: yesterdayStr,
    category: 'Akademik / Matematika',
    assignedTo: 'user-2',
    createdAt: new Date(Date.now() - 86400000 * 5).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task-4',
    title: 'Setup Integrasi Database Neon PostgreSQL Cloud',
    description: 'Menghubungkan aplikasi ke serverless database Neon, memastikan SSL mode require aktif, dan menjalankan skema DDL relasional.',
    status: 'done',
    priority: 'high',
    dueDate: yesterdayStr,
    category: 'Teknologi & IT',
    assignedTo: 'user-1',
    createdAt: new Date(Date.now() - 86400000 * 6).toISOString(),
    updatedAt: new Date().toISOString(),
    completedAt: new Date(Date.now() - 86400000).toISOString(),
  },
  {
    id: 'task-5',
    title: 'Penyusunan Format Laporan Bulanan & Evaluasi Kinerja',
    description: 'Menyusun ringkasan tugas selesai vs tertunda untuk evaluasi bulanan tim manajemen dan menyiapkan template ekspor dokumen.',
    status: 'in_progress',
    priority: 'medium',
    dueDate: nextWeekStr,
    category: 'Administrasi & Operasional',
    assignedTo: 'user-2',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: 'task-6',
    title: 'Praktikum Mandiri Hukum Newton dan Dinamika Gerak',
    description: 'Mencatat data waktu dan percepatan benda jatuh bebas menggunakan alat stopwatch dan menghitung gaya gesek permukaan bidang.',
    status: 'todo',
    priority: 'low',
    dueDate: nextWeekStr,
    category: 'Fisika & Sains',
    assignedTo: 'user-5',
    createdAt: new Date(Date.now() - 86400000 * 1).toISOString(),
    updatedAt: new Date().toISOString(),
  }
];

const SEED_REMINDERS: Reminder[] = [
  {
    id: 'rem-1',
    taskId: 'task-1',
    userId: 'user-1',
    title: 'Review deadline Analisis Observasi hari ini pukul 16:00',
    reminderTime: todayStr,
    isDone: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rem-2',
    taskId: 'task-2',
    userId: 'user-1',
    title: 'Koreksi tugas Persamaan Kuadrat kelas X-IPA-1',
    reminderTime: tomorrowStr,
    isDone: false,
    createdAt: new Date().toISOString(),
  },
  {
    id: 'rem-3',
    taskId: 'task-4',
    userId: 'user-1',
    title: 'Verifikasi migration database cloud selesai',
    reminderTime: yesterdayStr,
    isDone: true,
    createdAt: new Date(Date.now() - 86400000 * 2).toISOString(),
  }
];

const SEED_LOGS: ActivityLog[] = [
  {
    id: 'log-1',
    userId: 'user-1',
    userName: 'Duta Afrido Jamora',
    action: 'status_change',
    targetType: 'Task',
    targetTitle: 'Setup Integrasi Database Neon PostgreSQL Cloud (Selesai)',
    timestamp: new Date(Date.now() - 3600000 * 2).toISOString(),
  },
  {
    id: 'log-2',
    userId: 'user-2',
    userName: 'Budi Santoso, M.Pd.',
    action: 'create_task',
    targetType: 'Task',
    targetTitle: 'Latihan 1: Persamaan Kuadrat dan Akar Real',
    timestamp: new Date(Date.now() - 3600000 * 8).toISOString(),
  },
  {
    id: 'log-3',
    userId: 'user-3',
    userName: 'Siti Rahmawati, S.Pd.',
    action: 'update_task',
    targetType: 'Task',
    targetTitle: 'Analisis Struktur Teks Laporan Hasil Observasi',
    timestamp: new Date(Date.now() - 3600000 * 14).toISOString(),
  }
];

export const TaskProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  // Theme State
  const [theme, setTheme] = useState<AppTheme>(() => {
    try {
      const saved = localStorage.getItem('mngtask-theme');
      return (saved === 'light' || saved === 'dark') ? saved : 'dark';
    } catch {
      return 'dark';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mngtask-theme', theme);
    } catch {}
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
      document.documentElement.dataset.theme = 'dark';
    } else {
      document.documentElement.classList.remove('dark');
      document.documentElement.dataset.theme = 'light';
    }
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => prev === 'dark' ? 'light' : 'dark');
  };

  // State Data
  const [activeTab, setActiveTab] = useState<ActiveTab>('dashboard');
  const [currentUser, setCurrentUser] = useState<User | null>(() => {
    try {
      const saved = localStorage.getItem('mngtask-current-user');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_USERS[0]; // Default logged in as Duta Afrido (Owner)
  });

  const [users, setUsers] = useState<User[]>(() => {
    try {
      const saved = localStorage.getItem('mngtask-users');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_USERS;
  });

  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem('mngtask-tasks');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_TASKS;
  });

  const [reminders, setReminders] = useState<Reminder[]>(() => {
    try {
      const saved = localStorage.getItem('mngtask-reminders');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_REMINDERS;
  });

  const [activityLogs, setActivityLogs] = useState<ActivityLog[]>(() => {
    try {
      const saved = localStorage.getItem('mngtask-logs');
      if (saved) return JSON.parse(saved);
    } catch {}
    return SEED_LOGS;
  });

  const [categories, setCategories] = useState<string[]>(SEED_CATEGORIES);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  // Modal State
  const [isTaskModalOpen, setIsTaskModalOpen] = useState(false);
  const [editingTask, setEditingTask] = useState<Task | null>(null);

  // Persist State
  useEffect(() => {
    try {
      localStorage.setItem('mngtask-users', JSON.stringify(users));
      localStorage.setItem('mngtask-tasks', JSON.stringify(tasks));
      localStorage.setItem('mngtask-reminders', JSON.stringify(reminders));
      localStorage.setItem('mngtask-logs', JSON.stringify(activityLogs));
      if (currentUser) {
        localStorage.setItem('mngtask-current-user', JSON.stringify(currentUser));
      } else {
        localStorage.removeItem('mngtask-current-user');
      }
    } catch {}
  }, [users, tasks, reminders, activityLogs, currentUser]);

  const showToast = useCallback((msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage(null);
    }, 3500);
  }, []);

  const addLog = useCallback((action: ActivityLog['action'], targetType: ActivityLog['targetType'], targetTitle: string) => {
    const newLog: ActivityLog = {
      id: `log-${Date.now()}`,
      userId: currentUser?.id || 'sys',
      userName: currentUser?.name || 'Administrator',
      action,
      targetType,
      targetTitle,
      timestamp: new Date().toISOString(),
    };
    setActivityLogs(prev => [newLog, ...prev.slice(0, 30)]);
  }, [currentUser]);

  // Auth Functions
  const login = async (emailOrUser: string, pass: string): Promise<LoginResult> => {
    const cleanInput = emailOrUser.trim().toLowerCase();
    const found = users.find(u => 
      u.email.toLowerCase() === cleanInput || 
      u.name.toLowerCase() === cleanInput ||
      cleanInput === 'admin' && u.role === 'owner' ||
      cleanInput === 'owner' && u.role === 'owner' ||
      cleanInput === 'guru' && u.role === 'admin' ||
      cleanInput === 'murid' && u.role === 'worker'
    );

    if (!found) {
      return { success: false, message: 'Akun tidak ditemukan. Gunakan email/username terdaftar.' };
    }

    if (found.isBlocked) {
      return { success: false, message: 'Akun Anda dinonaktifkan sementara oleh administrator.' };
    }

    // Update last login
    const updatedUser = { ...found, lastLogin: new Date().toISOString() };
    setUsers(prev => prev.map(u => u.id === found.id ? updatedUser : u));
    setCurrentUser(updatedUser);
    addLog('login', 'Session', `Pengguna ${found.name} (${found.role.toUpperCase()}) berhasil masuk`);
    showToast(`Selamat datang kembali, ${found.name}!`);
    return { success: true };
  };

  const logout = async () => {
    setCurrentUser(null);
    showToast('Anda telah keluar dari workspace Mng-Task.');
  };

  // User Actions
  const addUser = async (
    name: string, 
    email: string, 
    role: UserRole, 
    password = 'password123',
    department?: string,
    jobTitle?: string,
    phone?: string
  ) => {
    const newUser: User = {
      id: `user-${Date.now()}`,
      name: name.trim(),
      email: email.trim().toLowerCase(),
      password,
      role,
      avatarColor: role === 'owner' ? '#ea580c' : role === 'admin' ? '#f59e0b' : '#3b82f6',
      department: department || 'Operasional',
      jobTitle: jobTitle || (role === 'owner' ? 'Lead' : role === 'admin' ? 'Supervisor' : 'Staf Tim'),
      phone: phone || '0812-0000-0000',
      lastLogin: undefined,
    };
    setUsers(prev => [...prev, newUser]);
    addLog('user_add', 'User', `Menambahkan anggota tim baru: ${newUser.name}`);
    showToast(`Pengguna ${newUser.name} berhasil ditambahkan.`);
  };

  const deleteUser = async (id: string) => {
    const target = users.find(u => u.id === id);
    if (!target) return;
    if (target.role === 'owner') {
      showToast('Role Owner tidak dapat dihapus.');
      return;
    }
    setUsers(prev => prev.filter(u => u.id !== id));
    addLog('user_add', 'User', `Menghapus akun: ${target.name}`);
    showToast(`Pengguna ${target.name} telah dihapus.`);
  };

  // Task Actions
  const addTask = async (taskData: Omit<Task, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newTask: Task = {
      ...taskData,
      id: `task-${Date.now()}`,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      completedAt: taskData.status === 'done' ? new Date().toISOString() : undefined,
    };
    setTasks(prev => [newTask, ...prev]);
    if (!categories.includes(newTask.category)) {
      setCategories(prev => [...prev, newTask.category]);
    }
    addLog('create_task', 'Task', `Membuat tugas baru: "${newTask.title}"`);
    showToast(`Tugas "${newTask.title}" berhasil dibuat.`);
  };

  const updateTask = async (id: string, updates: Partial<Task>) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        const isNowDone = updates.status === 'done' && t.status !== 'done';
        const isNotDone = updates.status && updates.status !== 'done';
        return {
          ...t,
          ...updates,
          updatedAt: new Date().toISOString(),
          completedAt: isNowDone ? new Date().toISOString() : isNotDone ? undefined : t.completedAt,
        };
      }
      return t;
    }));
    addLog('update_task', 'Task', `Memperbarui tugas ID: ${id}`);
    showToast('Tugas berhasil diperbarui.');
  };

  const deleteTask = async (id: string) => {
    const target = tasks.find(t => t.id === id);
    setTasks(prev => prev.filter(t => t.id !== id));
    if (target) {
      addLog('delete_task', 'Task', `Menghapus tugas: "${target.title}"`);
      showToast(`Tugas "${target.title}" telah dihapus.`);
    }
  };

  const updateTaskStatus = async (id: string, status: TaskStatus) => {
    setTasks(prev => prev.map(t => {
      if (t.id === id) {
        return {
          ...t,
          status,
          updatedAt: new Date().toISOString(),
          completedAt: status === 'done' ? new Date().toISOString() : undefined,
        };
      }
      return t;
    }));
    addLog('status_change', 'Task', `Mengubah status tugas menjadi ${status.toUpperCase()}`);
    showToast(`Status tugas diubah ke ${status.replace('_', ' ').toUpperCase()}`);
  };

  // Reminder Actions
  const addReminder = async (title: string, reminderTime: string, taskId?: string) => {
    const newRem: Reminder = {
      id: `rem-${Date.now()}`,
      userId: currentUser?.id || 'user-1',
      taskId,
      title: title.trim(),
      reminderTime,
      isDone: false,
      createdAt: new Date().toISOString(),
    };
    setReminders(prev => [newRem, ...prev]);
    addLog('reminder_toggle', 'Reminder', `Menyetel pengingat baru: "${newRem.title}"`);
    showToast('Pengingat berhasil dijadwalkan.');
  };

  const deleteReminder = async (id: string) => {
    setReminders(prev => prev.filter(r => r.id !== id));
    showToast('Pengingat telah dihapus.');
  };

  const toggleReminderDone = async (id: string) => {
    setReminders(prev => prev.map(r => r.id === id ? { ...r, isDone: !r.isDone } : r));
    showToast('Status pengingat diperbarui.');
  };

  const openTaskModal = (task?: Task) => {
    setEditingTask(task || null);
    setIsTaskModalOpen(true);
  };

  const closeTaskModal = () => {
    setEditingTask(null);
    setIsTaskModalOpen(false);
  };

  // Report Calculator
  const getReportSummary = (): ReportSummary => {
    const total = tasks.length;
    const completed = tasks.filter(t => t.status === 'done').length;
    const inProgress = tasks.filter(t => t.status === 'in_progress').length;
    const blocked = tasks.filter(t => t.status === 'blocked').length;
    const todo = tasks.filter(t => t.status === 'todo').length;

    const todayDate = new Date();
    todayDate.setHours(0, 0, 0, 0);

    const overdue = tasks.filter(t => {
      if (t.status === 'done') return false;
      const d = new Date(t.dueDate);
      d.setHours(0, 0, 0, 0);
      return d < todayDate;
    }).length;

    const rate = total > 0 ? Math.round((completed / total) * 100) : 0;

    const priorityBreakdown = {
      urgent: tasks.filter(t => t.priority === 'urgent').length,
      high: tasks.filter(t => t.priority === 'high').length,
      medium: tasks.filter(t => t.priority === 'medium').length,
      low: tasks.filter(t => t.priority === 'low').length,
    };

    const categoryBreakdown: { [c: string]: number } = {};
    tasks.forEach(t => {
      categoryBreakdown[t.category] = (categoryBreakdown[t.category] || 0) + 1;
    });

    return {
      totalTasks: total,
      completedTasks: completed,
      inProgressTasks: inProgress,
      blockedTasks: blocked,
      todoTasks: todo,
      overdueTasks: overdue,
      completionRate: rate,
      priorityBreakdown,
      categoryBreakdown,
    };
  };

  return (
    <TaskContext.Provider
      value={{
        activeTab,
        setActiveTab,
        tasks,
        users,
        currentUser,
        setCurrentUser,
        isAuthenticated: !!currentUser,
        login,
        logout,
        addUser,
        deleteUser,
        addTask,
        updateTask,
        deleteTask,
        updateTaskStatus,
        reminders,
        addReminder,
        deleteReminder,
        toggleReminderDone,
        activityLogs,
        searchTerm,
        setSearchTerm,
        statusFilter,
        setStatusFilter,
        priorityFilter,
        setPriorityFilter,
        categoryFilter,
        setCategoryFilter,
        categories,
        openTaskModal,
        closeTaskModal,
        isTaskModalOpen,
        editingTask,
        theme,
        toggleTheme,
        toastMessage,
        showToast,
        getReportSummary,
      }}
    >
      {children}
    </TaskContext.Provider>
  );
};

export const useTask = () => {
  const context = useContext(TaskContext);
  if (!context) {
    throw new Error('useTask must be used within a TaskProvider');
  }
  return context;
};
