import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  Plus, 
  Search, 
  Filter, 
  Calendar, 
  MoreVertical, 
  CheckCircle2, 
  Clock, 
  AlertCircle, 
  AlertTriangle,
  LayoutGrid, 
  List, 
  ArrowRight,
  Trash2,
  Edit2
} from 'lucide-react';
import { Task, TaskStatus } from '../../types';

export const KanbanBoard: React.FC = () => {
  const { 
    tasks, 
    updateTaskStatus, 
    deleteTask, 
    openTaskModal, 
    users,
    searchTerm,
    setSearchTerm,
    statusFilter,
    setStatusFilter,
    priorityFilter,
    setPriorityFilter,
    categoryFilter,
    setCategoryFilter,
    categories
  } = useTask();

  const [viewMode, setViewMode] = useState<'kanban' | 'list'>('kanban');

  // Filter tasks
  const filteredTasks = tasks.filter((t) => {
    if (searchTerm) {
      const matchTitle = t.title.toLowerCase().includes(searchTerm.toLowerCase());
      const matchCat = t.category.toLowerCase().includes(searchTerm.toLowerCase());
      if (!matchTitle && !matchCat) return false;
    }
    if (statusFilter !== 'all' && t.status !== statusFilter) return false;
    if (priorityFilter !== 'all' && t.priority !== priorityFilter) return false;
    if (categoryFilter !== 'all' && t.category !== categoryFilter) return false;
    return true;
  });

  const columns: { id: TaskStatus; title: string; color: string; bg: string; dot: string }[] = [
    { id: 'todo', title: 'Belum Dikerjakan', color: 'text-stone-700 dark:text-stone-300', bg: 'bg-stone-100 dark:bg-stone-800/60', dot: 'bg-stone-400' },
    { id: 'in_progress', title: 'Sedang Berjalan', color: 'text-orange-700 dark:text-orange-400', bg: 'bg-orange-50 dark:bg-orange-950/30', dot: 'bg-orange-500' },
    { id: 'blocked', title: 'Terhambat (Blocked)', color: 'text-red-700 dark:text-red-400', bg: 'bg-red-50 dark:bg-red-950/30', dot: 'bg-red-500' },
    { id: 'done', title: 'Selesai Sempurna', color: 'text-emerald-700 dark:text-emerald-400', bg: 'bg-emerald-50 dark:bg-emerald-950/30', dot: 'bg-emerald-500' },
  ];

  const getPriorityBadge = (p: Task['priority']) => {
    switch (p) {
      case 'urgent':
        return <span className="rounded bg-red-100 dark:bg-red-950/70 px-2 py-0.5 text-[10px] font-bold text-red-600 dark:text-red-400">Urgent</span>;
      case 'high':
        return <span className="rounded bg-orange-100 dark:bg-orange-950/70 px-2 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">Tinggi</span>;
      case 'medium':
        return <span className="rounded bg-amber-100 dark:bg-amber-950/70 px-2 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">Sedang</span>;
      default:
        return <span className="rounded bg-stone-100 dark:bg-stone-800 px-2 py-0.5 text-[10px] font-bold text-stone-600 dark:text-stone-400">Rendah</span>;
    }
  };

  const getDueStatus = (dueDate: string, isDone: boolean) => {
    if (isDone) return { text: dueDate, color: 'text-stone-400' };
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const due = new Date(dueDate);
    due.setHours(0, 0, 0, 0);

    const diffDays = Math.ceil((due.getTime() - today.getTime()) / (1000 * 60 * 60 * 24));

    if (diffDays < 0) {
      return { text: `Overdue (${Math.abs(diffDays)}h lalu)`, color: 'text-red-600 dark:text-red-400 font-bold' };
    }
    if (diffDays === 0) {
      return { text: 'Hari ini!', color: 'text-orange-600 dark:text-orange-400 font-bold' };
    }
    if (diffDays <= 2) {
      return { text: `${diffDays} hari lagi`, color: 'text-amber-600 dark:text-amber-400 font-semibold' };
    }
    return { text: dueDate, color: 'text-stone-500' };
  };

  const getUserName = (id: string) => {
    const u = users.find(x => x.id === id);
    return u?.name || 'Belum ditugaskan';
  };

  const getUserInitials = (id: string) => {
    const u = users.find(x => x.id === id);
    return u?.name ? u.name.charAt(0).toUpperCase() : '?';
  };

  return (
    <div className="space-y-4 animate-fadeIn">
      
      {/* Top Filter Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-3 shadow-sm">
        
        {/* Filters */}
        <div className="flex flex-wrap items-center gap-2">
          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-2.5 py-1.5 text-xs text-stone-800 dark:text-stone-200 focus:border-orange-500 focus:outline-none"
          >
            <option value="all">Semua Status</option>
            <option value="todo">Belum Dikerjakan</option>
            <option value="in_progress">Sedang Berjalan</option>
            <option value="blocked">Terhambat (Blocked)</option>
            <option value="done">Selesai</option>
          </select>

          {/* Priority Filter */}
          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-2.5 py-1.5 text-xs text-stone-800 dark:text-stone-200 focus:border-orange-500 focus:outline-none"
          >
            <option value="all">Semua Prioritas</option>
            <option value="urgent">Urgent</option>
            <option value="high">Tinggi</option>
            <option value="medium">Sedang</option>
            <option value="low">Rendah</option>
          </select>

          {/* Category Filter */}
          <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-2.5 py-1.5 text-xs text-stone-800 dark:text-stone-200 focus:border-orange-500 focus:outline-none"
          >
            <option value="all">Semua Kategori</option>
            {categories.map((c) => (
              <option key={c} value={c}>{c}</option>
            ))}
          </select>

          {(statusFilter !== 'all' || priorityFilter !== 'all' || categoryFilter !== 'all' || searchTerm) && (
            <button
              onClick={() => {
                setStatusFilter('all');
                setPriorityFilter('all');
                setCategoryFilter('all');
                setSearchTerm('');
              }}
              className="text-xs text-orange-600 dark:text-orange-400 hover:underline px-1 font-semibold"
            >
              Reset Filter
            </button>
          )}
        </div>

        {/* View Switcher & Action */}
        <div className="flex items-center gap-2">
          <div className="flex items-center rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] p-0.5">
            <button
              onClick={() => setViewMode('kanban')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                viewMode === 'kanban'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              <LayoutGrid className="size-3.5" />
              <span>Kanban</span>
            </button>
            <button
              onClick={() => setViewMode('list')}
              className={`flex items-center gap-1 rounded-md px-2.5 py-1 text-xs font-semibold transition-colors ${
                viewMode === 'list'
                  ? 'bg-orange-600 text-white shadow-sm'
                  : 'text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100'
              }`}
            >
              <List className="size-3.5" />
              <span>Tabel</span>
            </button>
          </div>

          <button
            onClick={() => openTaskModal()}
            className="flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-1.5 px-3 text-xs shadow-sm transition-all"
          >
            <Plus className="size-3.5" />
            <span>Tambah</span>
          </button>
        </div>

      </div>

      {/* Main View Area */}
      {viewMode === 'kanban' ? (
        /* Kanban Board 4 Kolom */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-4 items-start">
          {columns.map((col) => {
            const colTasks = filteredTasks.filter(t => t.status === col.id);

            return (
              <div 
                key={col.id}
                className="flex flex-col rounded-xl border border-stone-200 dark:border-stone-800 bg-[#f5f5f4] dark:bg-[#292524] p-3 shadow-sm min-h-[480px]"
              >
                {/* Column Header */}
                <div className="flex items-center justify-between pb-3 border-b border-stone-200/80 dark:border-stone-800">
                  <div className="flex items-center gap-2">
                    <span className={`size-2.5 rounded-full ${col.dot}`}></span>
                    <h4 className={`font-display text-xs font-bold ${col.color}`}>{col.title}</h4>
                  </div>
                  <span className="rounded-full bg-stone-200 dark:bg-stone-800 px-2 py-0.5 text-[10px] font-bold text-stone-600 dark:text-stone-300">
                    {colTasks.length}
                  </span>
                </div>

                {/* Cards Container */}
                <div className="mt-3 space-y-3 flex-1">
                  {colTasks.length === 0 ? (
                    <div className="grid place-items-center rounded-lg border border-dashed border-stone-300 dark:border-stone-700/60 py-8 text-center text-xs text-stone-400">
                      Tidak ada tugas
                    </div>
                  ) : (
                    colTasks.map((task) => {
                      const due = getDueStatus(task.dueDate, task.status === 'done');

                      return (
                        <div
                          key={task.id}
                          className="group relative rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#1c1917] p-3.5 shadow-sm hover:border-orange-500/50 hover:shadow-md transition-all"
                        >
                          {/* Tags & Priority */}
                          <div className="flex items-center justify-between gap-2 mb-2">
                            <span className="truncate rounded bg-stone-100 dark:bg-stone-800/80 px-2 py-0.5 text-[10px] font-semibold text-stone-600 dark:text-stone-300">
                              {task.category}
                            </span>
                            {getPriorityBadge(task.priority)}
                          </div>

                          {/* Title */}
                          <h5 className="font-display text-xs font-bold text-stone-900 dark:text-stone-100 leading-snug group-hover:text-orange-600 dark:group-hover:text-orange-400 transition-colors">
                            {task.title}
                          </h5>

                          {/* Description */}
                          <p className="mt-1 line-clamp-2 text-[11px] text-stone-500 leading-relaxed">
                            {task.description}
                          </p>

                          {/* Footer Info & Actions */}
                          <div className="mt-3.5 pt-2.5 border-t border-stone-100 dark:border-stone-800/80 flex items-center justify-between text-xs">
                            <div className="flex items-center gap-1.5">
                              <div 
                                className="grid size-5 place-items-center rounded-full bg-orange-600 text-white text-[9px] font-bold"
                                title={getUserName(task.assignedTo)}
                              >
                                {getUserInitials(task.assignedTo)}
                              </div>
                              <span className={`text-[10px] flex items-center gap-1 ${due.color}`}>
                                <Clock className="size-2.5" />
                                {due.text}
                              </span>
                            </div>

                            {/* Action Buttons */}
                            <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100 transition-opacity">
                              <button
                                onClick={() => openTaskModal(task)}
                                title="Edit Tugas"
                                className="grid size-6 place-items-center rounded hover:bg-stone-100 dark:hover:bg-stone-800 text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
                              >
                                <Edit2 className="size-3" />
                              </button>
                              <button
                                onClick={() => deleteTask(task.id)}
                                title="Hapus Tugas"
                                className="grid size-6 place-items-center rounded hover:bg-red-50 dark:hover:bg-red-950/40 text-stone-400 hover:text-red-600"
                              >
                                <Trash2 className="size-3" />
                              </button>
                            </div>
                          </div>

                          {/* Quick Move Status Pills */}
                          <div className="mt-2.5 flex items-center gap-1 border-t border-stone-100 dark:border-stone-800/50 pt-2">
                            {task.status !== 'todo' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'todo')}
                                className="text-[9px] font-semibold text-stone-500 hover:text-stone-900 dark:hover:text-stone-200 px-1.5 py-0.5 rounded bg-stone-100 dark:bg-stone-800"
                              >
                                ← Todo
                              </button>
                            )}
                            {task.status !== 'in_progress' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'in_progress')}
                                className="text-[9px] font-semibold text-orange-600 hover:text-orange-700 px-1.5 py-0.5 rounded bg-orange-50 dark:bg-orange-950/40"
                              >
                                Progress
                              </button>
                            )}
                            {task.status !== 'blocked' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'blocked')}
                                className="text-[9px] font-semibold text-red-600 hover:text-red-700 px-1.5 py-0.5 rounded bg-red-50 dark:bg-red-950/40"
                              >
                                Blocked
                              </button>
                            )}
                            {task.status !== 'done' && (
                              <button
                                onClick={() => updateTaskStatus(task.id, 'done')}
                                className="text-[9px] font-semibold text-emerald-600 hover:text-emerald-700 px-1.5 py-0.5 rounded bg-emerald-50 dark:bg-emerald-950/40"
                              >
                                Selesai ✓
                              </button>
                            )}
                          </div>

                        </div>
                      );
                    })
                  )}
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* Tabel List View */
        <div className="overflow-x-auto rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] shadow-sm">
          <table className="w-full text-left text-xs">
            <thead className="border-b border-stone-200 dark:border-stone-800 bg-[#fafaf9] dark:bg-[#1c1917] text-stone-500 font-semibold uppercase text-[10px]">
              <tr>
                <th className="py-3 px-4">Tugas</th>
                <th className="py-3 px-4">Kategori</th>
                <th className="py-3 px-4">Prioritas</th>
                <th className="py-3 px-4">Status</th>
                <th className="py-3 px-4">Penanggung Jawab</th>
                <th className="py-3 px-4">Tenggat</th>
                <th className="py-3 px-4 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 dark:divide-stone-800">
              {filteredTasks.length === 0 ? (
                <tr>
                  <td colSpan={7} className="py-8 text-center text-stone-400">
                    Tidak ada tugas yang sesuai filter.
                  </td>
                </tr>
              ) : (
                filteredTasks.map((task) => {
                  const due = getDueStatus(task.dueDate, task.status === 'done');

                  return (
                    <tr key={task.id} className="hover:bg-stone-50 dark:hover:bg-stone-800/40 transition-colors">
                      <td className="py-3 px-4 min-w-[240px]">
                        <p className="font-bold text-stone-900 dark:text-stone-100">{task.title}</p>
                        <p className="line-clamp-1 text-[11px] text-stone-500">{task.description}</p>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-stone-600 dark:text-stone-300">
                        {task.category}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        {getPriorityBadge(task.priority)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <select
                          value={task.status}
                          onChange={(e) => updateTaskStatus(task.id, e.target.value as TaskStatus)}
                          className="rounded border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] py-1 px-2 text-xs font-semibold focus:outline-none"
                        >
                          <option value="todo">Todo</option>
                          <option value="in_progress">In Progress</option>
                          <option value="blocked">Blocked</option>
                          <option value="done">Done</option>
                        </select>
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap text-stone-600 dark:text-stone-300">
                        {getUserName(task.assignedTo)}
                      </td>
                      <td className="py-3 px-4 whitespace-nowrap">
                        <span className={`text-[11px] font-semibold ${due.color}`}>{due.text}</span>
                      </td>
                      <td className="py-3 px-4 text-right whitespace-nowrap">
                        <div className="flex items-center justify-end gap-1">
                          <button
                            onClick={() => openTaskModal(task)}
                            className="p-1 rounded text-stone-500 hover:text-stone-900 dark:hover:text-stone-100"
                            title="Edit"
                          >
                            <Edit2 className="size-3.5" />
                          </button>
                          <button
                            onClick={() => deleteTask(task.id)}
                            className="p-1 rounded text-stone-400 hover:text-red-600"
                            title="Hapus"
                          >
                            <Trash2 className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      )}

    </div>
  );
};
