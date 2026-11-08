import React, { useState } from 'react';
import { useTask } from './context/TaskContext';
import { LoginPage } from './components/auth/LoginPage';
import { Sidebar } from './components/common/Sidebar';
import { Header } from './components/common/Header';
import { DashboardTab } from './components/dashboard/DashboardTab';
import { KanbanBoard } from './components/kanban/KanbanBoard';
import { ReminderTab } from './components/reminders/ReminderTab';
import { ReportsTab } from './components/reports/ReportsTab';
import { UsersTab } from './components/users/UsersTab';
import { SettingsTab } from './components/settings/SettingsTab';
import { TaskModal } from './components/tasks/TaskModal';
import { CheckCircle2, Menu, X } from 'lucide-react';

export const App: React.FC = () => {
  const { 
    activeTab, 
    toastMessage, 
    isAuthenticated, 
    currentUser, 
    theme 
  } = useTask();

  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  // Auth Gate: Wajib Login Terlebih Dahulu
  if (!isAuthenticated || !currentUser) {
    return (
      <div className={theme === 'dark' ? 'dark' : ''}>
        <LoginPage />
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-stone-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-scaleUp border border-stone-700">
            <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}
      </div>
    );
  }

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardTab />;
      case 'tasks':
        return <KanbanBoard />;
      case 'reminders':
        return <ReminderTab />;
      case 'reports':
        return <ReportsTab />;
      case 'users':
        return <UsersTab />;
      case 'settings':
        return <SettingsTab />;
      default:
        return <DashboardTab />;
    }
  };

  return (
    <div className={theme === 'dark' ? 'dark' : ''}>
      <div className="min-h-screen bg-[#fafaf9] dark:bg-[#1c1917] text-[#1c1917] dark:text-[#fafaf9] transition-colors flex">
        
        {/* Desktop Sidebar (Fixed 256px / 64) */}
        <div className="hidden lg:block w-64 shrink-0">
          <Sidebar />
        </div>

        {/* Mobile Sidebar Overlay */}
        {mobileMenuOpen && (
          <div className="fixed inset-0 z-40 lg:hidden flex">
            <div 
              className="fixed inset-0 bg-black/60 backdrop-blur-sm"
              onClick={() => setMobileMenuOpen(false)}
            />
            <div className="relative z-50 w-64 max-w-full">
              <Sidebar />
              <button
                onClick={() => setMobileMenuOpen(false)}
                className="absolute top-4 -right-10 grid size-8 place-items-center rounded-lg bg-stone-900 text-white shadow"
              >
                <X className="size-5" />
              </button>
            </div>
          </div>
        )}

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col min-w-0">
          
          {/* Mobile Top Navbar Trigger */}
          <div className="lg:hidden flex h-14 items-center justify-between border-b border-stone-200 dark:border-stone-800 bg-[#f5f5f4] dark:bg-[#292524] px-4">
            <button
              onClick={() => setMobileMenuOpen(true)}
              className="grid size-9 place-items-center rounded-lg border border-stone-300 dark:border-stone-700 text-stone-700 dark:text-stone-200"
            >
              <Menu className="size-5" />
            </button>
            <span className="font-display font-bold text-sm text-stone-900 dark:text-stone-100">
              Mng-Task
            </span>
            <div className="size-8 rounded-full bg-orange-600 text-white grid place-items-center text-xs font-bold">
              {currentUser.name.charAt(0)}
            </div>
          </div>

          {/* Sticky Header */}
          <Header />

          {/* Page Body */}
          <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
            {renderContent()}
          </main>
        </div>

        {/* Modals */}
        <TaskModal />

        {/* Toast Notification */}
        {toastMessage && (
          <div className="fixed bottom-5 right-5 z-50 bg-stone-900 text-white px-4 py-3 rounded-xl shadow-2xl flex items-center gap-2.5 text-xs font-semibold animate-scaleUp border border-stone-700">
            <CheckCircle2 size={16} className="text-emerald-400 flex-shrink-0" />
            <span>{toastMessage}</span>
          </div>
        )}

      </div>
    </div>
  );
};

export default App;
