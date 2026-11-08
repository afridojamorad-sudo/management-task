import React from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  LayoutDashboard, 
  CheckSquare, 
  Clock, 
  BarChart3, 
  Users, 
  Settings, 
  LogOut, 
  Moon, 
  Sun,
  ShieldCheck,
  Plus
} from 'lucide-react';
import { ActiveTab, APP_CONFIG } from '../../types';

export const Sidebar: React.FC = () => {
  const { 
    activeTab, 
    setActiveTab, 
    currentUser, 
    logout, 
    theme, 
    toggleTheme, 
    tasks, 
    reminders,
    openTaskModal
  } = useTask();

  const activeTasksCount = tasks.filter(t => t.status !== 'done').length;
  const pendingRemindersCount = reminders.filter(r => !r.isDone).length;

  const navItems: { id: ActiveTab; label: string; icon: React.FC<{ className?: string }>; badge?: number }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'tasks', label: 'Tugas Tim', icon: CheckSquare, badge: activeTasksCount },
    { id: 'reminders', label: 'Pengingat', icon: Clock, badge: pendingRemindersCount },
    { id: 'reports', label: 'Laporan Kinerja', icon: BarChart3 },
    { id: 'users', label: 'Manajemen Pengguna', icon: Users },
    { id: 'settings', label: 'Pengaturan', icon: Settings },
  ];

  return (
    <aside className="fixed inset-y-0 left-0 z-30 flex w-64 flex-col border-r border-stone-200 dark:border-stone-800 bg-[#f5f5f4] dark:bg-[#292524] transition-colors">
      
      {/* Brand Header */}
      <div className="flex h-16 items-center justify-between px-5 border-b border-stone-200 dark:border-stone-800">
        <div className="flex items-center gap-2.5">
          <div className="grid size-9 place-items-center rounded-xl bg-orange-600 text-white shadow-md shadow-orange-600/30">
            <CheckSquare className="size-5 text-white" />
          </div>
          <div>
            <h1 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">{APP_CONFIG.name}</h1>
            <p className="text-[10px] text-stone-500 font-medium">Task Management OS</p>
          </div>
        </div>

        {/* Theme Toggle Button */}
        <button
          onClick={toggleTheme}
          title={theme === 'dark' ? 'Ganti ke Mode Terang' : 'Ganti ke Mode Gelap'}
          className="grid size-8 place-items-center rounded-lg text-stone-500 hover:bg-stone-200 dark:hover:bg-stone-700/60 transition-colors"
        >
          {theme === 'dark' ? (
            <Sun className="size-4 text-amber-400" />
          ) : (
            <Moon className="size-4 text-stone-600" />
          )}
        </button>
      </div>

      {/* Quick Action Button */}
      <div className="p-3">
        <button
          onClick={() => openTaskModal()}
          className="flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-3 text-xs shadow-sm shadow-orange-600/30 transition-all hover:shadow"
        >
          <Plus className="size-4" />
          <span>Buat Tugas Baru</span>
        </button>
      </div>

      {/* Navigation List */}
      <nav className="flex-1 space-y-1 px-3 py-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id)}
              className={`flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-xs font-semibold transition-all ${
                isActive
                  ? 'bg-orange-600 text-white shadow-sm shadow-orange-600/20'
                  : 'text-stone-700 dark:text-stone-300 hover:bg-stone-200/70 dark:hover:bg-stone-800/60'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <Icon className={`size-4 ${isActive ? 'text-white' : 'text-stone-500 dark:text-stone-400'}`} />
                <span>{item.label}</span>
              </div>
              {item.badge !== undefined && item.badge > 0 && (
                <span
                  className={`rounded-full px-1.5 py-0.5 text-[10px] font-bold ${
                    isActive
                      ? 'bg-white/20 text-white'
                      : 'bg-stone-200 dark:bg-stone-700 text-stone-700 dark:text-stone-300'
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      {/* User Profile Footer */}
      <div className="border-t border-stone-200 dark:border-stone-800 p-3">
        <div className="flex items-center justify-between rounded-lg bg-stone-200/50 dark:bg-stone-800/40 p-2.5">
          <div className="flex items-center gap-2.5 min-w-0">
            <div
              className="grid size-8 shrink-0 place-items-center rounded-lg text-white text-xs font-bold shadow-sm"
              style={{ backgroundColor: currentUser?.avatarColor || '#ea580c' }}
            >
              {currentUser?.name.charAt(0).toUpperCase() || 'U'}
            </div>
            <div className="min-w-0 truncate">
              <p className="truncate text-xs font-bold text-stone-900 dark:text-stone-100">{currentUser?.name}</p>
              <div className="flex items-center gap-1 text-[10px] text-stone-500">
                <span className="uppercase font-semibold text-orange-600 dark:text-orange-400">
                  {currentUser?.role}
                </span>
              </div>
            </div>
          </div>

          <button
            onClick={logout}
            title="Keluar Akun"
            className="grid size-7 place-items-center rounded-md text-stone-400 hover:bg-red-50 hover:text-red-600 dark:hover:bg-red-950/40 dark:hover:text-red-400 transition-colors"
          >
            <LogOut className="size-3.5" />
          </button>
        </div>
      </div>

    </aside>
  );
};
