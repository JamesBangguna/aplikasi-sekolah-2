import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import { UserRole } from '../../types';
import {
  GraduationCap,
  ShieldCheck,
  Users,
  BookOpen,
  ArrowRight,
  ArrowLeft,
  KeyRound,
  CheckCircle2,
  Lock,
  Mail,
  Eye,
  EyeOff,
  AlertCircle,
  Sparkles,
} from 'lucide-react';

export const PortalSelectView: React.FC = () => {
  const { loginAs, setCurrentView, showToast } = useSchool();
  const [selectedRole, setSelectedRole] = useState<UserRole>('GURU');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('demo12345');
  const [showPassword, setShowPassword] = useState(false);
  const [showForgotPassword, setShowForgotPassword] = useState(false);
  const [forgotEmail, setForgotEmail] = useState('');

  const handleManualLogin = (e: React.FormEvent) => {
    e.preventDefault();
    loginAs(selectedRole);
  };

  const handleForgotPasswordSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!forgotEmail) {
      showToast('Masukkan Email', 'Ketik alamat email terdaftar Anda.', 'warning');
      return;
    }
    showToast(
      'Tautan Reset Terkirim',
      `Tautan pemulihan password telah dikirim ke ${forgotEmail}. Silakan cek inbox Anda.`,
      'success'
    );
    setShowForgotPassword(false);
    setForgotEmail('');
  };

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-950 flex flex-col justify-center py-12 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
      {/* Background Accent Mesh */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-10 left-1/4 w-96 h-96 bg-blue-600/10 dark:bg-blue-600/20 rounded-full blur-3xl"></div>
        <div className="absolute bottom-10 right-1/4 w-96 h-96 bg-amber-500/10 dark:bg-amber-500/20 rounded-full blur-3xl"></div>
      </div>

      {/* Top Back to Landing button */}
      <div className="max-w-4xl mx-auto w-full mb-6 flex items-center justify-between z-10">
        <button
          onClick={() => setCurrentView('landing')}
          className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-slate-700 dark:text-slate-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Kembali ke Halaman Utama</span>
        </button>

        <span className="text-xs font-bold text-amber-800 dark:text-amber-300 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/80 border border-amber-200 dark:border-amber-800">
          Sistem Autentikasi Multi-Role
        </span>
      </div>

      <div className="max-w-4xl mx-auto w-full z-10">
        <div className="text-center mb-8">
          <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-blue-900 to-amber-500 p-0.5 shadow-lg mx-auto mb-4 flex items-center justify-center">
            <div className="w-full h-full bg-slate-900 rounded-[14px] flex items-center justify-center">
              <GraduationCap className="w-6 h-6 text-amber-400" />
            </div>
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Pilih Portal Masuk Sekolah
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
            Akses dashboard terintegrasi sesuai peran dan wewenang Anda di SMA Nusantara Unggul
          </p>
        </div>

        {/* 3 Role Selection Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {/* 1. Kepala Sekolah */}
          <div
            onClick={() => {
              setSelectedRole('KEPALA_SEKOLAH');
              setEmail('kepsek@smanusantaraunggul.sch.id');
            }}
            className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedRole === 'KEPALA_SEKOLAH'
                ? 'bg-blue-50/80 dark:bg-blue-950/40 border-blue-600 shadow-md scale-[1.02]'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center mb-4 text-2xl">
                🏛️
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Kepala Sekolah
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Pusat kontrol makro: E-Kinerja guru, mitigasi siswa rawan drop-out, arus kas & approval dana.
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loginAs('KEPALA_SEKOLAH');
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white bg-blue-700 hover:bg-blue-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Masuk Langsung (Demo)</span>
            </button>
          </div>

          {/* 2. Guru */}
          <div
            onClick={() => {
              setSelectedRole('GURU');
              setEmail('budi.santoso@smanusantaraunggul.sch.id');
            }}
            className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedRole === 'GURU'
                ? 'bg-amber-50/80 dark:bg-amber-950/40 border-amber-500 shadow-md scale-[1.02]'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center mb-4 text-2xl">
                👩‍🏫
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Guru Pengampu
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Presensi kilat siswa, input e-rapor otomatis, LMS tugas belajar & catatan anekdot konseling BK.
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loginAs('GURU');
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white bg-amber-600 hover:bg-amber-700 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-white" />
              <span>Masuk Langsung (Demo)</span>
            </button>
          </div>

          {/* 3. Orang Tua */}
          <div
            onClick={() => {
              setSelectedRole('ORANG_TUA');
              setEmail('hendra.pratama@gmail.com');
            }}
            className={`p-6 rounded-2xl border-2 transition-all cursor-pointer relative flex flex-col justify-between ${
              selectedRole === 'ORANG_TUA'
                ? 'bg-emerald-50/80 dark:bg-emerald-950/40 border-emerald-600 shadow-md scale-[1.02]'
                : 'bg-white dark:bg-slate-900 border-slate-200 dark:border-slate-800 hover:border-slate-300'
            }`}
          >
            <div>
              <div className="w-12 h-12 rounded-xl bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center mb-4 text-2xl">
                👨‍👩‍👧
              </div>
              <h3 className="text-base font-bold text-slate-900 dark:text-white mb-1">
                Orang Tua / Wali
              </h3>
              <p className="text-xs text-slate-700 dark:text-slate-300 leading-relaxed mb-4">
                Notif gerbang real-time, pantau nilai & buku penghubung, smart canteen & bayar SPP online.
              </p>
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                loginAs('ORANG_TUA');
              }}
              className="w-full py-2 px-3 rounded-lg text-xs font-bold text-white bg-emerald-700 hover:bg-emerald-800 transition-colors flex items-center justify-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-amber-300" />
              <span>Masuk Langsung (Demo)</span>
            </button>
          </div>
        </div>

        {/* Detailed Manual Credentials Card */}
        <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 shadow-xl p-6 sm:p-8 max-w-xl mx-auto">
          <div className="flex items-center justify-between pb-4 mb-5 border-b border-slate-100 dark:border-slate-800">
            <div>
              <h4 className="text-sm font-bold text-slate-900 dark:text-white">
                Formulir Masuk Portal
              </h4>
              <p className="text-xs text-slate-700 dark:text-slate-300">
                Masuk sebagai{' '}
                <span className="font-semibold text-blue-600 dark:text-blue-400">
                  {selectedRole === 'KEPALA_SEKOLAH'
                    ? 'Kepala Sekolah'
                    : selectedRole === 'GURU'
                    ? 'Guru Pengampu'
                    : 'Orang Tua / Wali'}
                </span>
              </p>
            </div>
            <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300">
              Role: {selectedRole}
            </span>
          </div>

          <form onSubmit={handleManualLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                Email / NIP / No. WhatsApp
              </label>
              <div className="relative">
                <input
                  type="text"
                  value={
                    email ||
                    (selectedRole === 'KEPALA_SEKOLAH'
                      ? 'kepsek@smanusantaraunggul.sch.id'
                      : selectedRole === 'GURU'
                      ? 'budi.santoso@smanusantaraunggul.sch.id'
                      : 'hendra.pratama@gmail.com')
                  }
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs outline-none focus:border-blue-500"
                />
                <Mail className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-1">
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider">
                  Kata Sandi
                </label>
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(true)}
                  className="text-xs text-blue-600 dark:text-blue-400 hover:underline cursor-pointer"
                >
                  Lupa Password?
                </button>
              </div>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  className="w-full pl-10 pr-10 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-slate-900 dark:text-white text-xs outline-none focus:border-blue-500"
                />
                <Lock className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-3 text-slate-400 hover:text-slate-600 cursor-pointer"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-xs pt-1">
              <label className="flex items-center gap-2 cursor-pointer text-slate-600 dark:text-slate-400">
                <input type="checkbox" defaultChecked className="rounded border-slate-300 text-blue-600" />
                <span>Ingat sesi saya selama 30 hari</span>
              </label>
              <span className="text-[11px] text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                <ShieldCheck className="w-3.5 h-3.5" />
                Bcrypt + JWT Session
              </span>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 px-4 rounded-xl font-bold text-xs tracking-wide text-white bg-gradient-to-r from-blue-900 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 shadow-md transition-all flex items-center justify-center gap-2 cursor-pointer active:scale-98"
            >
              <span>Masuk ke Dashboard</span>
              <ArrowRight className="w-4 h-4" />
            </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal */}
      {showForgotPassword && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 backdrop-blur-sm p-4">
          <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-800 p-6 max-w-md w-full shadow-2xl animate-in zoom-in-95 duration-200">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">
              Pemulihan Kata Sandi
            </h3>
            <p className="text-xs text-slate-600 dark:text-slate-400 mb-4 leading-relaxed">
              Masukkan email sekolah atau nomor terdaftar. Sistem akan mengirimkan instruksi token verifikasi aman untuk mengatur ulang kata sandi Anda.
            </p>

            <form onSubmit={handleForgotPasswordSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1">
                  Alamat Email Terdaftar
                </label>
                <input
                  type="email"
                  placeholder="nama@domain.com"
                  value={forgotEmail}
                  onChange={(e) => setForgotEmail(e.target.value)}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-xs text-slate-900 dark:text-white outline-none focus:border-blue-500"
                />
              </div>

              <div className="flex items-center justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowForgotPassword(false)}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 dark:text-slate-400 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-blue-600 hover:bg-blue-700 shadow cursor-pointer"
                >
                  Kirim Tautan Reset
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
