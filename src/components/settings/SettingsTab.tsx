import React from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  Settings, 
  Moon, 
  Sun, 
  ShieldCheck, 
  User as UserIcon, 
  Database, 
  RotateCcw,
  Sparkles,
  Info
} from 'lucide-react';
import { APP_CONFIG } from '../../types';

export const SettingsTab: React.FC = () => {
  const { theme, toggleTheme, currentUser, showToast } = useTask();

  const handleResetData = () => {
    if (window.confirm('Apakah Anda yakin ingin mengatur ulang data ke default bawaan Mng-Task? Seluruh tugas yang Anda buat akan di-reset.')) {
      localStorage.removeItem('mngtask-tasks');
      localStorage.removeItem('mngtask-users');
      localStorage.removeItem('mngtask-reminders');
      localStorage.removeItem('mngtask-logs');
      showToast('Data aplikasi berhasil di-reset. Muat ulang halaman.');
      setTimeout(() => {
        window.location.reload();
      }, 800);
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-3xl">
      
      {/* Header */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <div className="flex items-center gap-2">
          <Settings className="size-5 text-orange-500" />
          <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">
            Pengaturan Sistem & Preferensi Akun
          </h3>
        </div>
        <p className="mt-1 text-xs text-stone-500">
          Konfigurasi tampilan workspace, profil, dan informasi sistem.
        </p>
      </div>

      {/* Profil Akun Aktif */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Profil Akun Anda
        </h4>

        <div className="flex items-center gap-4">
          <div
            className="grid size-14 place-items-center rounded-2xl text-white font-bold text-xl shadow-md"
            style={{ backgroundColor: currentUser?.avatarColor || '#ea580c' }}
          >
            {currentUser?.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h5 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
              {currentUser?.name}
            </h5>
            <p className="text-xs text-stone-500">{currentUser?.email}</p>
            <div className="mt-1 flex items-center gap-2">
              <span className="rounded-full bg-orange-100 dark:bg-orange-950/70 px-2.5 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400 uppercase">
                Peran: {currentUser?.role}
              </span>
              <span className="text-xs text-stone-400">•</span>
              <span className="text-xs text-stone-500">{currentUser?.department || 'Operasional'}</span>
            </div>
          </div>
        </div>
      </div>

      {/* Tema Antarmuka */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm space-y-3">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Tema & Penampilan
        </h4>
        <p className="text-xs text-stone-500">
          Pilih tema tampilan yang nyaman untuk mata Anda saat beraktivitas.
        </p>

        <div className="grid grid-cols-2 gap-3 pt-1">
          <button
            onClick={() => theme !== 'light' && toggleTheme()}
            className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
              theme === 'light'
                ? 'border-orange-500 bg-orange-50/50 text-orange-900 shadow-sm'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="grid size-8 place-items-center rounded-lg bg-amber-100 text-amber-700">
              <Sun className="size-4" />
            </div>
            <div>
              <p className="text-xs font-bold">Mode Terang (Light)</p>
              <p className="text-[10px] text-stone-500">Canvas bersih hangat</p>
            </div>
          </button>

          <button
            onClick={() => theme !== 'dark' && toggleTheme()}
            className={`flex items-center gap-3 rounded-xl border p-3 text-left transition-all ${
              theme === 'dark'
                ? 'border-orange-500 bg-orange-950/20 text-orange-200 shadow-sm'
                : 'border-stone-200 dark:border-stone-800 hover:border-stone-300'
            }`}
          >
            <div className="grid size-8 place-items-center rounded-lg bg-stone-800 text-amber-400">
              <Moon className="size-4" />
            </div>
            <div>
              <p className="text-xs font-bold">Mode Gelap (Dark)</p>
              <p className="text-[10px] text-stone-400">Deep Stone & Amber</p>
            </div>
          </button>
        </div>
      </div>

      {/* Informasi Sistem & Reset */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm space-y-4">
        <h4 className="text-xs font-bold uppercase tracking-wider text-stone-500">
          Informasi Aplikasi
        </h4>

        <div className="rounded-lg bg-stone-50 dark:bg-stone-900/40 border border-stone-100 dark:border-stone-800/80 p-3.5 text-xs space-y-2">
          <div className="flex justify-between">
            <span className="text-stone-500">Nama Aplikasi:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">{APP_CONFIG.name}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Slogan:</span>
            <span className="font-medium text-stone-700 dark:text-stone-300">{APP_CONFIG.tagline}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Versi Rilis:</span>
            <span className="font-mono text-orange-600 dark:text-orange-400 font-bold">v{APP_CONFIG.version} (Ustadz Edition)</span>
          </div>
          <div className="flex justify-between">
            <span className="text-stone-500">Domain Referensi:</span>
            <span className="font-mono text-stone-600 dark:text-stone-400">{APP_CONFIG.domain}</span>
          </div>
        </div>

        <div className="pt-2">
          <button
            onClick={handleResetData}
            className="flex items-center gap-1.5 text-xs text-red-500 hover:text-red-700 hover:underline font-semibold"
          >
            <RotateCcw className="size-3.5" />
            <span>Reset Data Mock ke Awal</span>
          </button>
        </div>
      </div>

    </div>
  );
};
