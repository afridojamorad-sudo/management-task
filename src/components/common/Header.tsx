import React from 'react';
import { useTask } from '../../context/TaskContext';
import { Search, Bell, Plus, Calendar, Shield } from 'lucide-react';

export const Header: React.FC = () => {
  const { 
    searchTerm, 
    setSearchTerm, 
    openTaskModal, 
    currentUser, 
    activeTab,
    reminders
  } = useTask();

  const today = new Intl.DateTimeFormat('id-ID', {
    weekday: 'long',
    day: 'numeric',
    month: 'short',
    year: 'numeric'
  }).format(new Date());

  const getPageTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Dashboard Utama';
      case 'tasks': return 'Daftar Tugas & Kanban';
      case 'reminders': return 'Pengingat & Batas Waktu';
      case 'reports': return 'Rekapitulasi Laporan';
      case 'users': return 'Manajemen Pengguna';
      case 'settings': return 'Pengaturan Sistem';
      default: return 'Workspace';
    }
  };

  const pendingCount = reminders.filter(r => !r.isDone).length;

  return (
    <header className="sticky top-0 z-20 flex h-16 w-full items-center justify-between border-b border-stone-200 dark:border-stone-800 bg-[#fafaf9]/85 dark:bg-[#1c1917]/85 px-6 backdrop-blur-md transition-colors">
      
      {/* Title & Date */}
      <div className="flex items-center gap-3">
        <div>
          <h2 className="font-display text-lg font-bold text-stone-900 dark:text-stone-100">
            {getPageTitle()}
          </h2>
          <div className="flex items-center gap-2 text-xs text-stone-500">
            <span className="flex items-center gap-1">
              <Calendar className="size-3 text-orange-500" />
              {today}
            </span>
          </div>
        </div>
      </div>

      {/* Search & Actions */}
      <div className="flex items-center gap-3">
        {/* Search Bar */}
        <div className="relative hidden sm:block w-64">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="size-4 text-stone-400" />
          </div>
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Cari tugas atau kategori..."
            className="w-full rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] py-1.5 pl-9 pr-4 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none focus:ring-1 focus:ring-orange-500 transition-all"
          />
        </div>

        {/* Notif Bell with count */}
        <div className="relative">
          <div className="grid size-9 place-items-center rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] text-stone-600 dark:text-stone-300">
            <Bell className="size-4" />
          </div>
          {pendingCount > 0 && (
            <span className="absolute -top-1 -right-1 grid size-4 place-items-center rounded-full bg-orange-600 text-[10px] font-bold text-white shadow-sm">
              {pendingCount}
            </span>
          )}
        </div>

        {/* Quick Add Task Button */}
        <button
          onClick={() => openTaskModal()}
          className="flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-1.5 px-3 text-xs shadow-sm shadow-orange-600/30 transition-all hover:shadow"
        >
          <Plus className="size-3.5" />
          <span className="hidden md:inline">Tambah Tugas</span>
        </button>
      </div>

    </header>
  );
};
