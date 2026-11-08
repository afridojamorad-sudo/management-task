import React, { useState } from 'react';
import { useTask } from '../../context/TaskContext';
import { 
  Users, 
  UserPlus, 
  ShieldCheck, 
  Trash2, 
  Search, 
  Mail, 
  Phone, 
  Briefcase,
  Crown,
  HardHat,
  X
} from 'lucide-react';
import { UserRole } from '../../types';

export const UsersTab: React.FC = () => {
  const { users, addUser, deleteUser, currentUser } = useTask();
  const [search, setSearch] = useState('');
  const [isModalOpen, setIsModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [role, setRole] = useState<UserRole>('worker');
  const [department, setDepartment] = useState('');
  const [jobTitle, setJobTitle] = useState('');
  const [phone, setPhone] = useState('');
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const filteredUsers = users.filter(u => 
    u.name.toLowerCase().includes(search.toLowerCase()) ||
    u.email.toLowerCase().includes(search.toLowerCase()) ||
    (u.department && u.department.toLowerCase().includes(search.toLowerCase()))
  );

  const handleAddSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setErrorMsg('Nama lengkap pengguna wajib diisi.');
      return;
    }
    if (!email.trim() || !email.includes('@')) {
      setErrorMsg('Email pengguna tidak valid.');
      return;
    }

    await addUser(name.trim(), email.trim(), role, 'password123', department.trim(), jobTitle.trim(), phone.trim());
    setName('');
    setEmail('');
    setDepartment('');
    setJobTitle('');
    setPhone('');
    setIsModalOpen(false);
  };

  const getRoleBadge = (r: UserRole) => {
    switch (r) {
      case 'owner':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-orange-100 dark:bg-orange-950/70 px-2.5 py-0.5 text-[10px] font-bold text-orange-600 dark:text-orange-400">
            <Crown className="size-3" />
            Owner
          </span>
        );
      case 'admin':
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-amber-100 dark:bg-amber-950/70 px-2.5 py-0.5 text-[10px] font-bold text-amber-600 dark:text-amber-400">
            <ShieldCheck className="size-3" />
            Admin
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1 rounded-full bg-blue-100 dark:bg-blue-950/70 px-2.5 py-0.5 text-[10px] font-bold text-blue-600 dark:text-blue-400">
            <HardHat className="size-3" />
            Worker
          </span>
        );
    }
  };

  return (
    <div className="space-y-6 animate-fadeIn">
      
      {/* Top Banner */}
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm">
        <div>
          <div className="flex items-center gap-2">
            <Users className="size-5 text-orange-500" />
            <h3 className="font-display text-base font-bold text-stone-900 dark:text-stone-100">
              Manajemen Anggota Tim & Hak Akses
            </h3>
          </div>
          <p className="mt-1 text-xs text-stone-500">
            Kelola akun tim kerja Anda, penugasan peran, dan status akses sistem.
          </p>
        </div>

        <button
          onClick={() => setIsModalOpen(true)}
          className="flex items-center gap-1.5 rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold py-2 px-3 text-xs shadow-sm transition-all"
        >
          <UserPlus className="size-3.5" />
          <span>Tambah Anggota</span>
        </button>
      </div>

      {/* Filter / Search Bar */}
      <div className="flex items-center justify-between gap-4">
        <div className="relative w-full max-w-sm">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
            <Search className="size-4 text-stone-400" />
          </div>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Cari nama, email, atau divisi..."
            className="w-full rounded-lg border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] py-2 pl-9 pr-4 text-xs text-stone-900 dark:text-stone-100 placeholder:text-stone-400 focus:border-orange-500 focus:outline-none"
          />
        </div>
        <span className="text-xs text-stone-500 font-semibold">{filteredUsers.length} Anggota Terdaftar</span>
      </div>

      {/* Users Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filteredUsers.map((user) => (
          <div
            key={user.id}
            className="rounded-xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-5 shadow-sm hover:border-orange-500/40 transition-colors flex flex-col justify-between"
          >
            <div>
              <div className="flex items-start justify-between gap-2 mb-3">
                <div className="flex items-center gap-3">
                  <div
                    className="grid size-10 shrink-0 place-items-center rounded-xl text-white font-bold text-sm shadow-md"
                    style={{ backgroundColor: user.avatarColor }}
                  >
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <h4 className="font-display text-xs font-bold text-stone-900 dark:text-stone-100 truncate">
                      {user.name}
                    </h4>
                    <p className="text-[11px] text-stone-500 truncate">{user.jobTitle || 'Staf Tim'}</p>
                  </div>
                </div>
                {getRoleBadge(user.role)}
              </div>

              <div className="space-y-1.5 pt-2 border-t border-stone-100 dark:border-stone-800 text-[11px] text-stone-600 dark:text-stone-300">
                <div className="flex items-center gap-2 truncate">
                  <Mail className="size-3 text-stone-400 shrink-0" />
                  <span className="truncate">{user.email}</span>
                </div>
                {user.department && (
                  <div className="flex items-center gap-2 truncate">
                    <Briefcase className="size-3 text-stone-400 shrink-0" />
                    <span className="truncate">{user.department}</span>
                  </div>
                )}
                {user.phone && (
                  <div className="flex items-center gap-2 truncate">
                    <Phone className="size-3 text-stone-400 shrink-0" />
                    <span className="truncate">{user.phone}</span>
                  </div>
                )}
              </div>
            </div>

            {currentUser?.role === 'owner' && user.role !== 'owner' && (
              <div className="mt-4 pt-3 border-t border-stone-100 dark:border-stone-800 flex justify-end">
                <button
                  onClick={() => deleteUser(user.id)}
                  className="flex items-center gap-1 text-[11px] font-semibold text-red-500 hover:text-red-700 hover:underline"
                >
                  <Trash2 className="size-3" />
                  <span>Hapus Anggota</span>
                </button>
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Modal Tambah User */}
      {isModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm animate-fadeIn">
          <div className="relative w-full max-w-md rounded-2xl border border-stone-200 dark:border-stone-800 bg-white dark:bg-[#292524] p-6 shadow-2xl animate-scaleUp">
            <div className="flex items-center justify-between pb-3 border-b border-stone-100 dark:border-stone-800">
              <h3 className="font-display text-sm font-bold text-stone-900 dark:text-stone-100">
                Tambah Anggota Tim Baru
              </h3>
              <button
                onClick={() => setIsModalOpen(false)}
                className="grid size-7 place-items-center rounded text-stone-400 hover:bg-stone-100 dark:hover:bg-stone-800"
              >
                <X className="size-4" />
              </button>
            </div>

            {errorMsg && (
              <div className="mt-3 rounded bg-red-50 dark:bg-red-950/40 border border-red-500/30 p-2 text-xs text-red-600 dark:text-red-400">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleAddSubmit} className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Nama Lengkap *
                </label>
                <input
                  type="text"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  placeholder="Contoh: Muhammad Rizky"
                  className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Alamat Email *
                </label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="rizky@sekolah.sch.id"
                  className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Peran / Hak Akses (Role)
                </label>
                <select
                  value={role}
                  onChange={(e) => setRole(e.target.value as UserRole)}
                  className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                >
                  <option value="worker">Worker / Murid / Staf Pelaksana</option>
                  <option value="admin">Admin / Guru / Supervisor</option>
                  <option value="owner">Owner / Pimpinan / Super Administrator</option>
                </select>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Divisi / Kelas
                  </label>
                  <input
                    type="text"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    placeholder="Contoh: X-IPA-1 / IT"
                    className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                    Jabatan
                  </label>
                  <input
                    type="text"
                    value={jobTitle}
                    onChange={(e) => setJobTitle(e.target.value)}
                    placeholder="Contoh: Siswa / Guru"
                    className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-stone-700 dark:text-stone-300 mb-1">
                  Nomor Kontak
                </label>
                <input
                  type="text"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0812-xxxx-xxxx"
                  className="w-full rounded-lg border border-stone-200 dark:border-stone-700 bg-[#fafaf9] dark:bg-[#1c1917] px-3 py-2 text-xs text-stone-900 dark:text-stone-100 focus:border-orange-500 focus:outline-none"
                />
              </div>

              <div className="flex justify-end gap-2 pt-3 border-t border-stone-100 dark:border-stone-800">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="rounded-lg border border-stone-200 dark:border-stone-700 px-3 py-1.5 text-xs text-stone-600 dark:text-stone-300"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="rounded-lg bg-orange-600 hover:bg-orange-700 text-white font-semibold px-4 py-1.5 text-xs shadow-sm"
                >
                  Tambah Pengguna
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
