import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { UserRole } from '../../types';
import {
  GraduationCap,
  Moon,
  Sun,
  LogOut,
  Home,
  Database,
  Bell,
  Sparkles,
  AlertTriangle,
  CheckCircle,
} from 'lucide-react';

export const DashboardTopBar: React.FC = () => {
  const {
    activeRole,
    loginAs,
    logout,
    currentUser,
    isDarkMode,
    toggleDarkMode,
    setCurrentView,
    emergencyBroadcast,
    markEmergencyAsRead,
  } = useSchool();

  const isEmergencyUnread =
    emergencyBroadcast &&
    currentUser &&
    !emergencyBroadcast.readByUsers.includes(currentUser.id) &&
    emergencyBroadcast.targetAudience.includes(activeRole as any);

  return (
    <>
      {/* Emergency Broadcast Top Alert Banner if unread */}
      {isEmergencyUnread && emergencyBroadcast && (
        <div className="bg-red-600 text-white px-4 py-3 shadow-md animate-pulse">
          <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <AlertTriangle className="w-5 h-5 text-amber-300 shrink-0" />
              <div className="text-xs sm:text-sm">
                <span className="font-extrabold uppercase tracking-wide mr-2 bg-red-800 px-2 py-0.5 rounded text-[10px]">
                  {emergencyBroadcast.priority}
                </span>
                <strong>{emergencyBroadcast.title}</strong> — {emergencyBroadcast.content}
              </div>
            </div>
            <button
              onClick={() => markEmergencyAsRead(currentUser.id)}
              className="px-3.5 py-1.5 rounded-lg bg-white text-red-700 font-bold text-xs hover:bg-red-50 transition-colors shrink-0 cursor-pointer shadow"
            >
              ✓ Tandai Sudah Dibaca
            </button>
          </div>
        </div>
      )}

      {/* Main Top Header */}
      <header className="sticky top-0 z-40 bg-white/90 dark:bg-slate-900/90 backdrop-blur-md border-b border-slate-200 dark:border-slate-800 px-4 sm:px-6 py-3">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          {/* Left: School brand & return to landing */}
          <div className="flex items-center gap-3">
            <button
              onClick={() => setCurrentView('landing')}
              className="flex items-center gap-2 group focus:outline-none"
              title="Kembali ke Landing Page"
            >
              <div className="w-9 h-9 rounded-xl bg-gradient-to-tr from-blue-900 to-amber-500 p-0.5 shadow flex items-center justify-center">
                <div className="w-full h-full bg-slate-900 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-4 h-4 text-amber-400" />
                </div>
              </div>
              <div className="text-left hidden sm:block">
                <span className="font-extrabold text-sm text-slate-900 dark:text-white block leading-none">
                  SMA Nusantara <span className="text-amber-500">Unggul</span>
                </span>
                <span className="text-[10px] text-slate-700 dark:text-slate-300">
                  Kembali ke Landing Page
                </span>
              </div>
            </button>
          </div>

          {/* Center: Live Role Switcher (Triangulasi Bridge Testing Bar) */}
          <div className="flex items-center bg-slate-100 dark:bg-slate-800 p-1 rounded-xl border border-slate-200 dark:border-slate-700">
            <span className="text-[10px] font-bold text-slate-600 dark:text-slate-300 px-2 hidden lg:inline">
              Role Switcher:
            </span>
            <button
              onClick={() => loginAs('KEPALA_SEKOLAH')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeRole === 'KEPALA_SEKOLAH'
                  ? 'bg-blue-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>🏛️</span>
              <span className="hidden sm:inline">Kepsek</span>
            </button>
            <button
              onClick={() => loginAs('GURU')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeRole === 'GURU'
                  ? 'bg-amber-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>👩‍🏫</span>
              <span className="hidden sm:inline">Guru</span>
            </button>
            <button
              onClick={() => loginAs('ORANG_TUA')}
              className={`px-3 py-1.5 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                activeRole === 'ORANG_TUA'
                  ? 'bg-emerald-600 text-white shadow'
                  : 'text-slate-600 dark:text-slate-400 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span>👨‍👩‍👧</span>
              <span className="hidden sm:inline">Orang Tua</span>
            </button>
          </div>

          {/* Right: User Profile, Theme & Actions */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* View Prisma Schema Button */}
            <button
              onClick={() => setCurrentView('schema_docs')}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors hidden md:flex items-center gap-1 text-xs font-semibold"
              title="Lihat Skema Prisma Database"
            >
              <Database className="w-4 h-4 text-blue-500" />
              <span>Prisma DB</span>
            </button>

            {/* Dark mode */}
            <button
              onClick={toggleDarkMode}
              className="p-2 rounded-lg text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 transition-colors cursor-pointer"
              aria-label="Toggle Theme"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4" />}
            </button>

            {/* User Mini Avatar & Logout */}
            <div className="flex items-center gap-2 pl-2 border-l border-slate-200 dark:border-slate-800">
              <img
                src={currentUser?.avatar}
                alt={currentUser?.name}
                className="w-8 h-8 rounded-full object-cover border border-slate-300 dark:border-slate-700"
              />
              <div className="text-left hidden xl:block">
                <span className="text-xs font-bold text-slate-900 dark:text-white block leading-tight">
                  {currentUser?.name.split(',')[0]}
                </span>
                <span className="text-[10px] text-slate-600 dark:text-slate-300">
                  {activeRole === 'KEPALA_SEKOLAH'
                    ? 'Kepala Sekolah'
                    : activeRole === 'GURU'
                    ? 'Guru Pengampu'
                    : 'Orang Tua / Wali'}
                </span>
              </div>
              <button
                onClick={logout}
                className="p-2 text-slate-600 dark:text-slate-300 hover:text-red-600 transition-colors cursor-pointer"
                title="Keluar / Logout"
              >
                <LogOut className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </header>
    </>
  );
};
