import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  CheckSquare, 
  Lock, 
  Mail, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  ShieldCheck, 
  Sparkles,
  Layers,
  Clock,
  BarChart2,
  Users2
} from 'lucide-react';
import { APP_CONFIG } from '../../types';

export const LoginPage: React.FC = () => {
  const { login } = useTask();
  const [emailOrUser, setEmailOrUser] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrUser.trim()) {
      setErrorMsg('Masukkan username atau email Anda.');
      return;
    }
    if (!password) {
      setErrorMsg('Masukkan kata sandi akun Anda.');
      return;
    }

    setIsLoading(true);
    setErrorMsg(null);
    try {
      const res = await login(emailOrUser, password);
      if (!res.success) {
        setErrorMsg(res.message || 'Kredensial tidak valid.');
      }
    } finally {
      setIsLoading(false);
    }
  };

  const handleQuickLogin = async (identifier: string) => {
    setEmailOrUser(identifier);
    setPassword('password123');
    setIsLoading(true);
    setErrorMsg(null);
    try {
      await login(identifier, 'password123');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="grid min-h-screen lg:grid-cols-[1.1fr_1fr] bg-[#fafaf9] dark:bg-[#1c1917] text-[#1c1917] dark:text-[#fafaf9] transition-colors">
      
      {/* Kolom Kiri: Visual Mewah Standar Ustadz (Gradient Oranye Gelap & Ambient Light) */}
      <div className="relative hidden flex-col justify-between overflow-hidden bg-gradient-to-br from-[#1c1917] via-[#292524] to-[#7c2d12] p-10 text-white lg:flex xl:p-14">
        {/* Radial Dot Pattern Backdrop */}
        <div className="absolute inset-0 bg-[radial-gradient(rgba(234,88,12,0.15)_1px,transparent_1px)] [background-size:24px_24px] pointer-events-none"></div>
        {/* Glowing Orb */}
        <div className="absolute -top-32 -right-32 size-[420px] rounded-full bg-orange-600/20 blur-3xl pointer-events-none"></div>
        <div className="absolute -bottom-32 -left-32 size-[380px] rounded-full bg-amber-500/10 blur-3xl pointer-events-none"></div>

        {/* Brand Header */}
        <div className="relative z-10 flex items-center gap-3">
          <div className="grid size-11 place-items-center rounded-xl bg-gradient-to-br from-orange-500 to-orange-700 text-white shadow-xl shadow-orange-900/40 border border-orange-400/30">
            <CheckSquare className="size-6 text-white" />
          </div>
          <div>
            <h1 className="font-display text-2xl font-bold tracking-tight text-white">{APP_CONFIG.name}</h1>
            <p className="text-xs text-stone-300 font-medium tracking-wide">Task Management System</p>
          </div>
        </div>

        {/* Hero Copy */}
        <div className="relative z-10 my-auto max-w-lg space-y-6">
          <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/15 px-3.5 py-1 text-xs font-semibold text-orange-300 backdrop-blur-md">
            <span className="size-1.5 rounded-full bg-orange-400 animate-pulse"></span>
            Workspace Terpadu Tim
          </div>

          <h2 className="font-display text-4xl font-extrabold tracking-tight text-white leading-tight">
            Kelola Tugas Tim <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 via-amber-300 to-yellow-200">
              Tanpa Ribet.
            </span>
          </h2>

          <p className="text-sm leading-relaxed text-stone-300">
            Sentralisasi alur kerja, papan Kanban interaktif, alarm pengingat cerdas, serta otomatisasi laporan harian dan bulanan langsung dalam satu platform.
          </p>

          {/* Fitur Highlights */}
          <div className="grid grid-cols-2 gap-3 pt-2">
            <div className="flex items-center gap-2.5 rounded-lg border border-stone-700/60 bg-stone-900/50 p-3 backdrop-blur-sm">
              <Layers className="size-4 text-orange-400 shrink-0" />
              <span className="text-xs font-semibold text-stone-200">Kanban Board</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-stone-700/60 bg-stone-900/50 p-3 backdrop-blur-sm">
              <Clock className="size-4 text-amber-400 shrink-0" />
              <span className="text-xs font-semibold text-stone-200">Alarm Reminder</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-stone-700/60 bg-stone-900/50 p-3 backdrop-blur-sm">
              <BarChart2 className="size-4 text-emerald-400 shrink-0" />
              <span className="text-xs font-semibold text-stone-200">Laporan PDF / CSV</span>
            </div>
            <div className="flex items-center gap-2.5 rounded-lg border border-stone-700/60 bg-stone-900/50 p-3 backdrop-blur-sm">
              <Users2 className="size-4 text-blue-400 shrink-0" />
              <span className="text-xs font-semibold text-stone-200">Multi-Role RBAC</span>
            </div>
          </div>
        </div>

        {/* Footer Kolom Kiri */}
        <div className="relative z-10 flex items-center justify-between text-xs text-stone-400 border-t border-stone-800/80 pt-4">
          <span>{APP_CONFIG.name} v{APP_CONFIG.version}</span>
          <span className="flex items-center gap-1.5 text-stone-300">
            <ShieldCheck className="size-3.5 text-emerald-400" />
            Aman & Terenkripsi
          </span>
        </div>
      </div>

      {/* Kolom Kanan: Form Login */}
      <div className="flex flex-col justify-center px-6 py-12 lg:px-16 xl:px-20">
        <div className="mx-auto w-full max-w-sm space-y-6">
          
          {/* Header Mobile / Brand Logo */}
          <div className="flex items-center gap-3 lg:hidden">
            <div className="grid size-10 place-items-center rounded-xl bg-orange-600 text-white shadow-md shadow-orange-600/30">
              <CheckSquare className="size-5 text-white" />
            </div>
            <div>
              <span className="font-display text-xl font-bold text-stone-900 dark:text-white">{APP_CONFIG.name}</span>
            </div>
          </div>

          <div>
            <h2 className="font-display text-2xl font-bold tracking-tight text-stone-900 dark:text-stone-100">
              Masuk ke Akun
            </h2>
            <p className="mt-1 text-sm text-stone-600 dark:text-stone-400">
              Akses workspace tugas dan laporan {APP_CONFIG.name} Anda.
            </p>
          </div>

          {/* Pesan Error */}
          {errorMsg && (
            <div className="rounded-lg border border-red-500/30 bg-red-50 dark:bg-red-950/40 p-3 text-xs font-medium text-red-700 dark:text-red-400 animate-fadeIn">
              {errorMsg}
            </div>
          )}

          {/* Form Login */}
          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Username atau Email
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Mail className="size-4 text-stone-400" />
                </div>
                <input
                  type="text"
                  value={emailOrUser}
                  onChange={(e) => setEmailOrUser(e.target.value)}
                  placeholder="admin atau email@sekolah.sch.id"
                  className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#292524] py-2.5 pl-10 pr-4 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1.5">
                Kata Sandi
              </label>
              <div className="relative">
                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                  <Lock className="size-4 text-stone-400" />
                </div>
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-stone-300 dark:border-stone-700 bg-white dark:bg-[#292524] py-2.5 pl-10 pr-10 text-sm text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-500/20 transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute inset-y-0 right-0 flex items-center pr-3 text-stone-400 hover:text-stone-600 dark:hover:text-stone-200"
                >
                  {showPassword ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                </button>
              </div>
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2.5 px-4 text-sm shadow-md shadow-orange-600/20 transition-all hover:shadow-lg disabled:opacity-50"
            >
              {isLoading ? (
                <span className="flex items-center gap-2">
                  <span className="size-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></span>
                  Memverifikasi...
                </span>
              ) : (
                <>
                  <span>Masuk ke Dashboard</span>
                  <ArrowRight className="size-4" />
                </>
              )}
            </button>
          </form>

          {/* Akun Cepat Sekali Klik (Demo Mode) */}
          <div className="pt-2">
            <div className="relative flex items-center justify-center mb-3">
              <div className="w-full border-t border-stone-300 dark:border-stone-800"></div>
              <span className="bg-[#fafaf9] dark:bg-[#1c1917] px-3 text-[11px] font-semibold uppercase tracking-wider text-stone-500">
                Pilih Akun Demo Cepat
              </span>
            </div>

            <div className="grid grid-cols-3 gap-2">
              <button
                type="button"
                onClick={() => handleQuickLogin('owner@mngtask.id')}
                className="flex flex-col items-center justify-center gap-1 rounded-lg border border-orange-500/30 bg-orange-50/50 dark:bg-orange-950/20 p-2.5 text-center hover:bg-orange-100/70 dark:hover:bg-orange-900/30 transition-colors"
              >
                <span className="text-xs font-bold text-orange-600 dark:text-orange-400">Owner</span>
                <span className="text-[10px] text-stone-500">Duta Afrido</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('budi.santoso@sekolah.sch.id')}
                className="flex flex-col items-center justify-center gap-1 rounded-lg border border-amber-500/30 bg-amber-50/50 dark:bg-amber-950/20 p-2.5 text-center hover:bg-amber-100/70 dark:hover:bg-amber-900/30 transition-colors"
              >
                <span className="text-xs font-bold text-amber-600 dark:text-amber-400">Admin</span>
                <span className="text-[10px] text-stone-500">Budi Santoso</span>
              </button>

              <button
                type="button"
                onClick={() => handleQuickLogin('ahmad.fadhil@siswa.sch.id')}
                className="flex flex-col items-center justify-center gap-1 rounded-lg border border-blue-500/30 bg-blue-50/50 dark:bg-blue-950/20 p-2.5 text-center hover:bg-blue-100/70 dark:hover:bg-blue-900/30 transition-colors"
              >
                <span className="text-xs font-bold text-blue-600 dark:text-blue-400">Worker</span>
                <span className="text-[10px] text-stone-500">Ahmad Fadhil</span>
              </button>
            </div>
          </div>

          {/* Info Footer */}
          <div className="text-center text-xs text-stone-500 dark:text-stone-400 pt-2">
            Default password demo: <code className="bg-stone-200 dark:bg-stone-800 px-1.5 py-0.5 rounded text-orange-600 dark:text-orange-400 font-mono">password123</code>
          </div>

        </div>
      </div>

    </div>
  );
};
