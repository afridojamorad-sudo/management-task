import React, { useState, useEffect } from 'react';
import { useTask } from '../../context/TaskContext';
import { X, Calendar, Tag, AlertTriangle, User as UserIcon, CheckSquare } from 'lucide-react';
import { TaskPriority, TaskStatus } from '../../types';

export const TaskModal: React.FC = () => {
  const { 
    isTaskModalOpen, 
    closeTaskModal, 
    editingTask, 
    addTask, 
    updateTask, 
    users, 
    categories,
    currentUser 
  } = useTask();

  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [status, setStatus] = useState<TaskStatus>('todo');
  const [priority, setPriority] = useState<TaskPriority>('medium');
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [assignedTo, setAssignedTo] = useState('');
  const [dueDate, setDueDate] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    if (editingTask) {
      setTitle(editingTask.title);
      setDescription(editingTask.description);
      setStatus(editingTask.status);
      setPriority(editingTask.priority);
      setCategory(editingTask.category);
      setAssignedTo(editingTask.assignedTo);
      setDueDate(editingTask.dueDate);
      setCustomCategory('');
    } else {
      setTitle('');
      setDescription('');
      setStatus('todo');
      setPriority('medium');
      setCategory(categories[0] || 'Operasional');
      setAssignedTo(currentUser?.id || users[0]?.id || '');
      setDueDate(new Date(Date.now() + 86400000 * 3).toISOString().split('T')[0]);
      setCustomCategory('');
    }
    setErrorMsg(null);
  }, [editingTask, isTaskModalOpen, categories, currentUser, users]);

  if (!isTaskModalOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) {
      setErrorMsg('Judul tugas wajib diisi.');
      return;
    }
    if (title.length > 150) {
      setErrorMsg('Judul tugas maksimal 150 karakter.');
      return;
    }
    if (!dueDate) {
      setErrorMsg('Tenggat waktu wajib dipilih.');
      return;
    }

    const finalCategory = category === '__custom__' ? customCategory.trim() : category;
    if (!finalCategory) {
      setErrorMsg('Kategori wajib diisi.');
      return;
    }

    if (editingTask) {
      await updateTask(editingTask.id, {
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        category: finalCategory,
        assignedTo,
        dueDate,
      });
    } else {
      await addTask({
        title: title.trim(),
        description: description.trim(),
        status,
        priority,
        category: finalCategory,
        assignedTo,
        dueDate,
      });
    }

    closeTaskModal();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
      <div className="relative w-full max-w-lg rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-6 shadow-2xl animate-scaleUp">
        
        {/* Header */}
        <div className="flex items-center justify-between pb-4 border-b border-stone-100 dark:border-stone-800">
          <div className="flex items-center gap-2">
            <div className="grid size-8 place-items-center rounded-lg bg-orange-100 dark:bg-orange-950/60 text-orange-600 dark:text-orange-400">
              <CheckSquare className="size-4" />
            </div>
            <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">
              {editingTask ? 'Perbarui Tugas' : 'Buat Tugas Baru'}
            </h3>
          </div>
          <button
            onClick={closeTaskModal}
            className="grid size-8 place-items-center rounded-lg text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800 hover:text-stone-600"
          >
            <X className="size-4" />
          </button>
        </div>

        {/* Error message */}
        {errorMsg && (
          <div className="mt-4 rounded-lg bg-red-50 dark:bg-red-950/40 border border-red-500/30 p-2.5 text-xs text-red-600 dark:text-red-400">
            {errorMsg}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="mt-4 space-y-4">
          
          {/* Judul Tugas */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Judul Tugas <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="Contoh: Analisis Struktur Laporan Observasi"
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none"
            />
          </div>

          {/* Deskripsi */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Deskripsi & Instruksi Pengerjaan
            </label>
            <textarea
              rows={3}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              placeholder="Rincian arahan, kriteria keberhasilan, atau catatan tugas..."
              className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none resize-none"
            />
          </div>

          {/* Grid: Status & Prioritas */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Status Pengerjaan
              </label>
              <select
                value={status}
                onChange={(e) => setStatus(e.target.value as TaskStatus)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              >
                <option value="todo">Belum Dikerjakan (Todo)</option>
                <option value="in_progress">Sedang Berjalan (Progress)</option>
                <option value="blocked">Terhambat (Blocked)</option>
                <option value="done">Selesai (Done)</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Tingkat Prioritas
              </label>
              <select
                value={priority}
                onChange={(e) => setPriority(e.target.value as TaskPriority)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              >
                <option value="urgent">🔴 Mendesak (Urgent)</option>
                <option value="high">🟠 Tinggi (High)</option>
                <option value="medium">🟡 Sedang (Medium)</option>
                <option value="low">⚪ Rendah (Low)</option>
              </select>
            </div>
          </div>

          {/* Grid: Kategori & Penanggung Jawab */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Kategori Divisi / Mapel
              </label>
              <select
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              >
                {categories.map((c) => (
                  <option key={c} value={c}>{c}</option>
                ))}
                <option value="__custom__">+ Tambah Kategori Baru</option>
              </select>
              {category === '__custom__' && (
                <input
                  type="text"
                  value={customCategory}
                  onChange={(e) => setCustomCategory(e.target.value)}
                  placeholder="Ketik kategori baru..."
                  className="mt-1.5 w-full rounded border border-orange-500 bg-[#fafaf9] dark:bg-[#1c1917] px-2.5 py-1 text-xs focus:outline-none"
                />
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                Penanggung Jawab
              </label>
              <select
                value={assignedTo}
                onChange={(e) => setAssignedTo(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              >
                {users.map((u) => (
                  <option key={u.id} value={u.id}>
                    {u.name} ({u.role.toUpperCase()})
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Tenggat Waktu */}
          <div>
            <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
              Batas Waktu (Due Date) <span className="text-red-500">*</span>
            </label>
            <div className="relative">
              <input
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-2 pt-3 border-t border-stone-100 dark:border-stone-800">
            <button
              type="button"
              onClick={closeTaskModal}
              className="rounded-lg border border-stone-200 dark:border-stone-700 px-4 py-2 text-xs font-semibold text-stone-600 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors"
            >
              Batal
            </button>
            <button
              type="submit"
              className="rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 py-2 text-xs shadow-md shadow-orange-600/30 transition-all"
            >
              {editingTask ? 'Simpan Perubahan' : 'Buat Tugas'}
            </button>
          </div>

        </form>

      </div>
    </div>
  );
};
