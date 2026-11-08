import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  Clock, 
  Plus, 
  CheckCircle2, 
  Trash2, 
  AlertCircle, 
  Calendar,
  Bell,
  Check,
  CheckSquare
} from 'lucide-react';

export const ReminderTab: React.FC = () => {
  const { 
    reminders, 
    addReminder, 
    deleteReminder, 
    toggleReminderDone,
    tasks 
  } = useTask();

  const [title, setTitle] = useState('');
  const [reminderTime, setReminderTime] = useState(
    new Date(Date.now() + 86400000).toISOString().split('T')[0]
  );
  const [selectedTask, setSelectedTask] = useState('');
  const [isAdding, setIsAdding] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;

    await addReminder(title.trim(), reminderTime, selectedTask || undefined);
    setTitle('');
    setSelectedTask('');
    setIsAdding(false);
  };

  const getReminderStatus = (time: string, isDone: boolean) => {
    if (isDone) return { label: 'Selesai', color: 'text-stone-400 bg-stone-100 dark:bg-stone-800' };

    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const d = new Date(time);
    d.setHours(0, 0, 0, 0);

    const diff = Math.ceil((d.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diff < 0) {
      return { label: `Terlambat ${Math.abs(diff)} hari`, color: 'text-red-600 bg-red-100 dark:bg-red-950/60 font-bold' };
    }
    if (diff === 0) {
      return { label: 'Hari Ini!', color: 'text-orange-600 bg-orange-100 dark:bg-orange-950/60 font-bold' };
    }
    if (diff === 1) {
      return { label: 'Besok', color: 'text-amber-600 bg-amber-100 dark:bg-amber-950/60 font-semibold' };
    }
    return { label: `${diff} hari lagi`, color: 'text-stone-600 dark:text-stone-300 bg-stone-100 dark:bg-stone-800' };
  };

  return (
    <div className="space-y-6 animate-fadeIn max-w-4xl">
      
      {/* Header Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Clock className="size-5 text-orange-500" />
            <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">
              Alarm & Pengingat Tenggat Waktu
            </h3>
          </div>
          <p className="mt-1 text-xs text-stone-500">
            Daftar pengingat untuk tugas prioritas agar tidak terlewat batas waktu.
          </p>
        </div>

        <button
          onClick={() => setIsAdding(!isAdding)}
          className="flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-3 text-xs shadow-sm transition-all"
        >
          <Plus className="size-3.5" />
          <span>{isAdding ? 'Tutup Form' : 'Tambah Pengingat'}</span>
        </button>
      </div>

      {/* Add Reminder Form */}
      {isAdding && (
        <form onSubmit={handleSubmit} className="rounded-xl border border-orange-500/30 bg-orange-50/30 dark:bg-orange-950/20 p-5 shadow-sm space-y-4 animate-scaleUp">
          <h4 className="text-xs font-bold text-orange-600 dark:text-orange-400 uppercase tracking-wider">
            Setel Pengingat Baru
          </h4>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="sm:col-span-2">
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Catatan Pengingat
              </label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="Contoh: Periksa laporan pengerjaan tugas observasi sebelum jam 17:00"
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Hubungkan dengan Tugas (Opsional)
              </label>
              <select
                value={selectedTask}
                onChange={(e) => setSelectedTask(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              >
                <option value="">-- Tidak Terhubung ke Tugas --</option>
                {tasks.map((t) => (
                  <option key={t.id} value={t.id}>
                    {t.title}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tanggal Pengingat
              </label>
              <input
                type="date"
                value={reminderTime}
                onChange={(e) => setReminderTime(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-white dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          <div className="flex justify-end gap-2 pt-2">
            <button
              type="button"
              onClick={() => setIsAdding(false)}
              className="rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 py-1.5 text-xs shadow-sm"
            >
              Simpan Pengingat
            </button>
          </div>
        </form>
      )}

      {/* Reminders List */}
      <div className="space-y-3">
        {reminders.length === 0 ? (
          <div className="rounded-xl border border-dashed border-stone-300 dark:border-stone-800 p-12 text-center text-xs text-stone-400">
            Belum ada alarm pengingat. Buat pengingat baru untuk memantau tugas penting Anda.
          </div>
        ) : (
          reminders.map((r) => {
            const status = getReminderStatus(r.reminderTime, r.isDone);
            const linkedTask = tasks.find(t => t.id === r.taskId);

            return (
              <div
                key={r.id}
                className={`flex items-center justify-between gap-4 rounded-xl border p-4 transition-all shadow-sm ${
                  r.isDone
                    ? 'border-stone-200/60 dark:border-stone-800/60 bg-stone-50/50 dark:bg-stone-900/30 opacity-60'
                    : 'border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] hover:border-orange-500/40'
                }`}
              >
                <div className="flex items-start gap-3 min-w-0 flex-1">
                  <button
                    onClick={() => toggleReminderDone(r.id)}
                    className={`grid size-5 shrink-0 place-items-center rounded border transition-colors mt-0.5 ${
                      r.isDone
                        ? 'border-emerald-500 bg-emerald-500 text-white'
                        : 'border-stone-300 dark:border-stone-700 hover:border-orange-500'
                    }`}
                  >
                    {r.isDone && <Check className="size-3.5 stroke-[3]" />}
                  </button>

                  <div className="min-w-0 flex-1">
                    <p className={`text-xs font-bold ${r.isDone ? 'line-through text-stone-400' : 'text-stone-900 dark:text-stone-100'}`}>
                      {r.title}
                    </p>
                    {linkedTask && (
                      <p className="mt-0.5 text-[11px] text-stone-500 flex items-center gap-1 truncate">
                        <CheckSquare className="size-3 text-orange-500 shrink-0" />
                        <span className="truncate">Tugas: {linkedTask.title}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="flex items-center gap-3 shrink-0">
                  <span className={`rounded-full px-2.5 py-0.5 text-[10px] ${status.color}`}>
                    {status.label}
                  </span>

                  <button
                    onClick={() => deleteReminder(r.id)}
                    title="Hapus"
                    className="grid size-7 place-items-center rounded text-stone-400 hover:text-red-600 hover:bg-red-50 dark:hover:bg-red-950/40"
                  >
                    <Trash2 className="size-3.5" />
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
};
