import React from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  ListTodo, 
  ArrowUpRight, 
  TrendingUp, 
  Calendar,
  AlertTriangle,
  ArrowRight,
  Flame,
  CheckSquare
} from 'lucide-react';
import { Task } from '../../types';

export const DashboardTab: React.FC = () => {
  const { 
    tasks, 
    activityLogs, 
    setActiveTab, 
    openTaskModal, 
    updateTaskStatus,
    getReportSummary,
    currentUser
  } = useTask();

  const summary = getReportSummary();

  // Upcoming Tasks (due today or future, not done)
  const upcomingTasks = tasks
    .filter(t => t.status !== 'done')
    .sort((a, b) => new Date(a.dueDate).getTime() - new Date(b.dueDate).getTime())
    .slice(0, 5);

  const getPriorityBadge = (p: Task['priority']) => {
    switch (p) {
      case 'urgent':
        return <span className="rounded-full bg-red-100 dark:bg-red-950/60 px-2 py-0.5 text-[10px] font-bold text-red-600 dark:text-red-400">Urgent</span>;
      case 'high':
        return <span className="rounded-full bg-orange-100 dark:bg-orange-950/60 px-2 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">Tinggi</span>;
      case 'medium':
        return <span className="rounded-full bg-amber-100 dark:bg-amber-950/60 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">Sedang</span>;
      default:
        return <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2 py-0.5 text-[10px] font-bold text-stone-600 dark:text-stone-400">Rendah</span>;
    }
  };

  const getStatusBadge = (s: Task['status']) => {
    switch (s) {
      case 'done':
        return <span className="rounded-full bg-emerald-100 dark:bg-emerald-950/60 px-2 py-0.5 text-[10px] font-bold text-emerald-600 dark:text-emerald-400">Selesai</span>;
      case 'in_progress':
        return <span className="rounded-full bg-orange-100 dark:bg-orange-950/60 px-2 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">Berjalan</span>;
      case 'blocked':
        return <span className="rounded-full bg-red-100 dark:bg-red-950/60 px-2 py-0.5 text-[10px] font-bold text-red-600 dark:text-red-400">Terhambat</span>;
      default:
        return <span className="rounded-full bg-stone-100 dark:bg-stone-800 px-2 py-0.5 text-[10px] font-bold text-stone-600 dark:text-stone-400">Todo</span>;
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Welcome Banner */}
      <div className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-orange-600 via-orange-700 to-amber-700 p-6 text-white shadow-lg shadow-orange-950/20">
        <div className="absolute inset-0 bg-[radial-gradient(rgba(255,255,255,0.15)_1px,transparent_1px)] [background-size:16px_16px] pointer-events-none"></div>
        <div className="relative z-10 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <div>
            <div className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-3 py-0.5 text-xs font-semibold backdrop-blur-sm mb-2">
              <Flame className="size-3 text-amber-300" />
              <span>Workspace Produktivitas Aktif</span>
            </div>
            <h1 className="font-display text-2xl font-extrabold tracking-tight">
              Hai, {currentUser?.name || 'Rekan Tim'}!
            </h1>
            <p className="mt-1 text-xs text-orange-100 max-w-xl">
              Pantau progres pekerjaan Anda dan tim hari ini. Ada <span className="font-bold underline">{summary.inProgressTasks} tugas aktif</span> yang sedang berjalan.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => openTaskModal()}
              className="rounded-lg bg-white text-orange-700 hover:bg-orange-50 font-bold px-4 py-2 text-xs shadow-md transition-all hover:scale-105"
            >
              + Tambah Tugas
            </button>
            <button
              onClick={() => setActiveTab('tasks')}
              className="rounded-lg bg-orange-800/60 hover:bg-orange-800 text-white font-semibold px-4 py-2 text-xs border border-white/20 transition-all"
            >
              Buka Papan Tugas
            </button>
          </div>
        </div>
      </div>

      {/* 4 Kolom Kartu Metrik */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        
        {/* Total Tugas */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm hover:border-orange-500/40 transition-colors">
          <div className="flex items-center justify-between text-stone-500">
            <span className="text-xs font-semibold">Total Tugas</span>
            <div className="grid size-8 place-items-center rounded-lg bg-stone-100 dark:bg-stone-800 text-stone-700 dark:text-stone-300">
              <ListTodo className="size-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-stone-900 dark:text-stone-100">
              {summary.totalTasks}
            </span>
            <span className="text-xs font-bold text-stone-500">Item</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
            <span>Tingkat Selesai:</span>
            <span className="font-bold text-orange-600 dark:text-orange-400">{summary.completionRate}%</span>
          </div>
        </div>

        {/* Sedang Berjalan */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm hover:border-orange-500/40 transition-colors">
          <div className="flex items-center justify-between text-orange-600 dark:text-orange-400">
            <span className="text-xs font-semibold">Sedang Berjalan</span>
            <div className="grid size-8 place-items-center rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
              <Clock className="size-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-stone-900 dark:text-stone-100">
              {summary.inProgressTasks}
            </span>
            <span className="text-xs font-bold text-orange-600 dark:text-orange-400">Tugas Aktif</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
            <span>Dalam Pengerjaan</span>
            <span className="font-semibold text-stone-600 dark:text-stone-300">{summary.todoTasks} antre</span>
          </div>
        </div>

        {/* Terhambat / Overdue */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm hover:border-red-500/40 transition-colors">
          <div className="flex items-center justify-between text-red-600 dark:text-red-400">
            <span className="text-xs font-semibold">Terhambat / Overdue</span>
            <div className="grid size-8 place-items-center rounded-lg bg-red-100 dark:bg-red-950/60 text-red-600 dark:text-red-400">
              <AlertTriangle className="size-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-stone-900 dark:text-stone-100">
              {summary.blockedTasks + summary.overdueTasks}
            </span>
            <span className="text-xs font-bold text-red-600 dark:text-red-400">Perlu Perhatian</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
            <span>Lewat Batas Waktu</span>
            <span className="font-bold text-red-600 dark:text-red-400">{summary.overdueTasks} item</span>
          </div>
        </div>

        {/* Selesai */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm hover:border-emerald-500/40 transition-colors">
          <div className="flex items-center justify-between text-emerald-600 dark:text-emerald-400">
            <span className="text-xs font-semibold">Tugas Selesai</span>
            <div className="grid size-8 place-items-center rounded-lg bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="size-4" />
            </div>
          </div>
          <div className="mt-3 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-stone-900 dark:text-stone-100">
              {summary.completedTasks}
            </span>
            <span className="text-xs font-bold text-emerald-600 dark:text-emerald-400">Berhasil</span>
          </div>
          <div className="mt-2 flex items-center justify-between text-[11px] text-stone-500">
            <span>Rasio Penyelesaian</span>
            <span className="font-bold text-emerald-600 dark:text-emerald-400">{summary.completionRate}%</span>
          </div>
        </div>

      </div>

      {/* Progress & Priority Breakdown */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <div className="flex items-center justify-between mb-3">
          <h3 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
            Sebaran Prioritas Tugas
          </h3>
          <span className="text-xs text-stone-500">Total {summary.totalTasks} tugas</span>
        </div>

        <div className="flex h-3 w-full overflow-hidden rounded-full bg-stone-100 dark:bg-stone-800">
          <div 
            style={{ width: `${(summary.priorityBreakdown.urgent / (summary.totalTasks || 1)) * 100}%` }}
            className="bg-red-500 transition-all"
            title={`Urgent: ${summary.priorityBreakdown.urgent}`}
          />
          <div 
            style={{ width: `${(summary.priorityBreakdown.high / (summary.totalTasks || 1)) * 100}%` }}
            className="bg-orange-500 transition-all"
            title={`Tinggi: ${summary.priorityBreakdown.high}`}
          />
          <div 
            style={{ width: `${(summary.priorityBreakdown.medium / (summary.totalTasks || 1)) * 100}%` }}
            className="bg-amber-500 transition-all"
            title={`Sedang: ${summary.priorityBreakdown.medium}`}
          />
          <div 
            style={{ width: `${(summary.priorityBreakdown.low / (summary.totalTasks || 1)) * 100}%` }}
            className="bg-stone-400 transition-all"
            title={`Rendah: ${summary.priorityBreakdown.low}`}
          />
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs">
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-red-500"></span>
            <span className="text-stone-600 dark:text-stone-400">Urgent:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">{summary.priorityBreakdown.urgent}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-orange-500"></span>
            <span className="text-stone-600 dark:text-stone-400">Tinggi:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">{summary.priorityBreakdown.high}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-amber-500"></span>
            <span className="text-stone-600 dark:text-stone-400">Sedang:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">{summary.priorityBreakdown.medium}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="size-2.5 rounded-full bg-stone-400"></span>
            <span className="text-stone-600 dark:text-stone-400">Rendah:</span>
            <span className="font-bold text-stone-900 dark:text-stone-100">{summary.priorityBreakdown.low}</span>
          </div>
        </div>
      </div>

      {/* Grid: 2 Kolom (Upcoming Tasks vs Activity Feed) */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        
        {/* Kolom Kiri: Tugas Mendekati Tenggat */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Calendar className="size-4 text-orange-500" />
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                Tugas Mendekati Tenggat
              </h3>
            </div>
            <button
              onClick={() => setActiveTab('tasks')}
              className="text-xs font-semibold text-orange-600 dark:text-orange-400 hover:underline flex items-center gap-1"
            >
              Lihat Semua
              <ArrowRight className="size-3" />
            </button>
          </div>

          <div className="space-y-3">
            {upcomingTasks.length === 0 ? (
              <div className="text-center py-8 text-xs text-stone-500">
                Tidak ada tugas mendekati batas waktu. Semua aman!
              </div>
            ) : (
              upcomingTasks.map((t) => (
                <div
                  key={t.id}
                  className="flex items-center justify-between gap-3 rounded-lg border border-stone-100 dark:border-stone-800 p-3 hover:bg-stone-50 dark:hover:bg-stone-800/50 transition-colors"
                >
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-stone-900 dark:text-stone-100">{t.title}</p>
                    <div className="flex items-center gap-2 mt-1">
                      <span className="text-[10px] text-stone-500">{t.category}</span>
                      <span className="text-[10px] text-stone-400">•</span>
                      <span className="text-[10px] font-semibold text-orange-600 dark:text-orange-400">
                        Due: {t.dueDate}
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {getPriorityBadge(t.priority)}
                    {getStatusBadge(t.status)}
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Kolom Kanan: Log Aktivitas Terbaru */}
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <TrendingUp className="size-4 text-amber-500" />
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                Riwayat Aktivitas Tim
              </h3>
            </div>
            <span className="text-[11px] text-stone-500">Live Audit Trail</span>
          </div>

          <div className="space-y-3">
            {activityLogs.slice(0, 5).map((log) => (
              <div key={log.id} className="flex items-start gap-3 text-xs">
                <div className="grid size-7 shrink-0 place-items-center rounded-full bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400 font-bold text-[10px] mt-0.5">
                  {log.userName.charAt(0)}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-stone-800 dark:text-stone-200">
                    <span className="font-bold text-stone-900 dark:text-stone-100">{log.userName}</span>{' '}
                    <span className="text-stone-500">{log.action.replace('_', ' ')}</span>
                  </p>
                  <p className="truncate text-[11px] text-stone-600 dark:text-stone-400">{log.targetTitle}</p>
                  <span className="text-[10px] text-stone-400">
                    {new Intl.DateTimeFormat('id-ID', { hour: '2-digit', minute: '2-digit', day: 'numeric', month: 'short' }).format(new Date(log.timestamp))}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

    </div>
  );
};
