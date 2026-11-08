import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  BarChart3, 
  Download, 
  Printer, 
  FileSpreadsheet, 
  CheckCircle2, 
  Calendar,
  Layers,
  Clock,
  TrendingUp,
  FileText
} from 'lucide-react';
import { APP_CONFIG } from '../../types';

export const ReportsTab: React.FC = () => {
  const { tasks, getReportSummary, users, showToast } = useTask();
  const [selectedPeriod, setSelectedPeriod] = useState<'all' | 'this_month' | 'today'>('all');

  const summary = getReportSummary();

  const handleExportCSV = () => {
    const headers = ['ID', 'Judul Tugas', 'Kategori', 'Prioritas', 'Status', 'Tenggat Waktu', 'Penanggung Jawab'];
    const rows = tasks.map(t => {
      const assigned = users.find(u => u.id === t.assignedTo)?.name || 'Belum ditugaskan';
      return [
        `"${t.id}"`,
        `"${t.title.replace(/"/g, '""')}"`,
        `"${t.category}"`,
        `"${t.priority}"`,
        `"${t.status}"`,
        `"${t.dueDate}"`,
        `"${assigned}"`
      ].join(',');
    });

    const csvContent = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.setAttribute('download', `Laporan-MngTask-${new Date().toISOString().split('T')[0]}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Berkas CSV Laporan berhasil diunduh.');
  };

  const handlePrintPDF = () => {
    window.print();
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Header & Export Actions */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm print:hidden">
        <div>
          <div className="flex items-center gap-2">
            <BarChart3 className="size-5 text-orange-500" />
            <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">
              Laporan Produktivitas & Kinerja Tim
            </h3>
          </div>
          <p className="mt-1 text-xs text-stone-500">
            Kompilasi rekapitulasi tugas selesai, tepat waktu, dan hambatan tim.
          </p>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={handleExportCSV}
            className="flex items-center gap-1.5 rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-700 dark:text-stone-200 font-semibold py-2 px-3 text-xs shadow-sm transition-all"
          >
            <FileSpreadsheet className="size-3.5 text-emerald-600" />
            <span>Ekspor CSV</span>
          </button>

          <button
            onClick={handlePrintPDF}
            className="flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-3 text-xs shadow-sm transition-all"
          >
            <Printer className="size-3.5" />
            <span>Cetak PDF</span>
          </button>
        </div>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm">
          <span className="text-xs text-stone-500 font-semibold">Tingkat Keberhasilan</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-orange-600 dark:text-orange-400">
              {summary.completionRate}%
            </span>
          </div>
          <div className="mt-2 h-1.5 w-full rounded-full bg-stone-100 dark:bg-stone-800 overflow-hidden">
            <div style={{ width: `${summary.completionRate}%` }} className="h-full bg-orange-500"></div>
          </div>
        </div>

        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm">
          <span className="text-xs text-stone-500 font-semibold">Tugas Selesai</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-emerald-600 dark:text-emerald-400">
              {summary.completedTasks}
            </span>
            <span className="text-xs text-stone-400">/ {summary.totalTasks}</span>
          </div>
          <span className="mt-2 block text-[10px] text-stone-400">Telah diverifikasi rampung</span>
        </div>

        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm">
          <span className="text-xs text-stone-500 font-semibold">Sedang Diproses</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-orange-600 dark:text-orange-400">
              {summary.inProgressTasks}
            </span>
            <span className="text-xs text-stone-400">tugas</span>
          </div>
          <span className="mt-2 block text-[10px] text-stone-400">Aktif dikerjakan</span>
        </div>

        <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-4 shadow-sm">
          <span className="text-xs text-stone-500 font-semibold">Terlambat (Overdue)</span>
          <div className="mt-2 flex items-baseline gap-2">
            <span className="font-display text-2xl font-extrabold text-red-600 dark:text-red-400">
              {summary.overdueTasks}
            </span>
            <span className="text-xs text-stone-400">tugas</span>
          </div>
          <span className="mt-2 block text-[10px] text-red-500">Lewat batas waktu</span>
        </div>
      </div>

      {/* Breakdown per Kategori */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <h4 className="font-display text-xs font-bold uppercase tracking-wider text-stone-500 mb-4">
          Distribusi Tugas per Kategori
        </h4>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {Object.entries(summary.categoryBreakdown).map(([cat, count]) => {
            const pct = Math.round((count / (summary.totalTasks || 1)) * 100);

            return (
              <div key={cat} className="rounded-lg border border-stone-100 dark:border-stone-800 p-3 bg-stone-50/50 dark:bg-stone-900/30">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-bold text-stone-800 dark:text-stone-200 truncate">{cat}</span>
                  <span className="font-bold text-orange-600 dark:text-orange-400">{count} tugas</span>
                </div>
                <div className="mt-2 h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-800 overflow-hidden">
                  <div style={{ width: `${pct}%` }} className="h-full bg-orange-500"></div>
                </div>
                <span className="mt-1 block text-[10px] text-stone-400 text-right">{pct}% dari total</span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Tabel Rincian Tugas */}
      <div className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h4 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
            Daftar Rekapitulasi Tugas Lengkap
          </h4>
          <span className="text-xs text-stone-500">{tasks.length} Entri</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-stone-200 dark:border-stone-800 text-stone-500 font-semibold uppercase text-[10px]">
              <tr>
                <th className="py-2.5 px-3">Judul Tugas</th>
                <th className="py-2.5 px-3">Kategori</th>
                <th className="py-2.5 px-3">Prioritas</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Due Date</th>
                <th className="py-2.5 px-3">Penanggung Jawab</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {tasks.map((t) => {
                const assigned = users.find(u => u.id === t.assignedTo)?.name || '-';

                return (
                  <tr key={t.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/30">
                    <td className="py-2.5 px-3 font-semibold text-stone-900 dark:text-stone-100">{t.title}</td>
                    <td className="py-2.5 px-3 text-stone-600 dark:text-stone-300">{t.category}</td>
                    <td className="py-2.5 px-3 uppercase text-[10px] font-bold text-orange-600 dark:text-orange-400">{t.priority}</td>
                    <td className="py-2.5 px-3">
                      <span className={`px-2 py-0.5 rounded-full text-[10px] font-bold ${
                        t.status === 'done' ? 'bg-emerald-100 dark:bg-emerald-950/60 text-emerald-600' :
                        t.status === 'in_progress' ? 'bg-orange-100 dark:bg-orange-950/60 text-orange-600' :
                        t.status === 'blocked' ? 'bg-red-100 dark:bg-red-950/60 text-red-600' :
                        'bg-stone-100 dark:bg-stone-800 text-stone-600'
                      }`}>
                        {t.status.toUpperCase()}
                      </span>
                    </td>
                    <td className="py-2.5 px-3 text-stone-500">{t.dueDate}</td>
                    <td className="py-2.5 px-3 text-stone-600 dark:text-stone-300">{assigned}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>

    </div>
  );
};
