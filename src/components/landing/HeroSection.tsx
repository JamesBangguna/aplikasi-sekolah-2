import React from 'react';
import { motion } from 'motion/react';
import { useSchool } from '../../context/SchoolContext';
import {
  Sparkles,
  ArrowRight,
  MessageCircle,
  ShieldCheck,
  Award,
  Users,
  Building,
  CheckCircle2,
  TrendingUp,
  Laptop,
} from 'lucide-react';

export const HeroSection: React.FC = () => {
  const { setCurrentView } = useSchool();

  const handleWhatsAppClick = () => {
    const text = encodeURIComponent(
      'Halo Admin SMA Nusantara Unggul, saya ingin berkonsultasi mengenai Informasi Pendaftaran Siswa Baru (PPDB 2026/2027) dan Program Unggulan Sekolah.'
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  return (
    <section
      id="beranda"
      className="relative min-h-screen pt-28 pb-20 flex items-center justify-center overflow-hidden"
    >
      {/* Dynamic Animated Gradient Blobs in Background */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-40 -left-40 w-96 h-96 bg-blue-600/15 dark:bg-blue-600/20 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute top-1/3 -right-40 w-96 h-96 bg-amber-500/15 dark:bg-amber-500/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        <div className="absolute -bottom-20 left-1/3 w-80 h-80 bg-indigo-600/15 dark:bg-indigo-600/25 rounded-full blur-3xl"></div>
        {/* Subtle grid mesh */}
        <div className="absolute inset-0 bg-[linear-gradient(to_right,#0f172a08_1px,transparent_1px),linear-gradient(to_bottom,#0f172a08_1px,transparent_1px)] dark:bg-[linear-gradient(to_right,#ffffff05_1px,transparent_1px),linear-gradient(to_bottom,#ffffff05_1px,transparent_1px)] bg-[size:40px_40px]"></div>
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 z-10 w-full">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          {/* Left Column: Staggered Copy & CTAs */}
          <div className="lg:col-span-7 text-center lg:text-left space-y-6">
            {/* Accreditation Badge */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-300 text-xs font-semibold shadow-sm"
            >
              <Award className="w-4 h-4 text-amber-500" />
              <span>Penerimaan Peserta Didik Baru (PPDB) 2026/2027 Telah Dibuka</span>
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-ping"></span>
            </motion.div>

            {/* Main Headline */}
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-slate-900 dark:text-white leading-[1.15]"
            >
              Membentuk Generasi{' '}
              <span className="bg-gradient-to-r from-blue-700 via-indigo-600 to-amber-500 bg-clip-text text-transparent">
                Cerdas, Berkarakter,
              </span>{' '}
              dan Berdaya Saing Global
            </motion.h1>

            {/* Sub-headline */}
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className="text-base sm:text-lg text-slate-700 dark:text-slate-300 max-w-2xl mx-auto lg:mx-0 leading-relaxed font-normal"
            >
              Ekosistem pendidikan terpadu yang memadukan{' '}
              <strong className="text-slate-900 dark:text-white font-semibold">Kurikulum Merdeka Unggulan</strong>,
              fasilitas riset berstandar internasional, serta{' '}
              <span className="text-blue-700 dark:text-blue-400 font-medium">
                Smart Management Triangulasi 3 Arah
              </span>{' '}
              yang menghubungkan Kepala Sekolah, Guru, dan Orang Tua secara real-time.
            </motion.p>

            {/* Dual CTAs */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-4 pt-2"
            >
              <button
                onClick={() => setCurrentView('portal_select')}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-7 py-3.5 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-900 via-blue-800 to-indigo-900 hover:from-blue-800 hover:to-indigo-800 shadow-lg shadow-blue-900/25 hover:shadow-blue-900/40 transition-all duration-200 cursor-pointer active:scale-95 group"
              >
                <span>Buka Dashboard & Portal Terpadu</span>
                <ArrowRight className="w-4 h-4 text-amber-400 transition-transform group-hover:translate-x-1" />
              </button>

              <button
                onClick={handleWhatsAppClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl font-semibold text-sm text-emerald-800 dark:text-emerald-300 bg-emerald-50 dark:bg-emerald-950/60 hover:bg-emerald-100 dark:hover:bg-emerald-900/60 border border-emerald-300 dark:border-emerald-800 transition-all duration-200 cursor-pointer"
              >
                <MessageCircle className="w-4 h-4 text-emerald-700 dark:text-emerald-400" />
                <span>Konsultasi via WhatsApp</span>
              </button>
            </motion.div>

            {/* Quick Metrics / Key Highlights */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ duration: 0.6, delay: 0.4 }}
              className="grid grid-cols-3 gap-3 pt-6 border-t border-slate-200 dark:border-slate-800 max-w-lg mx-auto lg:mx-0"
            >
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  98.4<span className="text-amber-500">%</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">Lulusan di PTN & Luar Negeri</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  Akreditasi <span className="text-blue-600 dark:text-blue-400">A</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">Unggul BAN-S/M 2024</div>
              </div>
              <div>
                <div className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white">
                  3-Way <span className="text-emerald-600 dark:text-emerald-400">Sync</span>
                </div>
                <div className="text-xs text-slate-700 dark:text-slate-300 font-medium">Sistem Terintegrasi Penuh</div>
              </div>
            </motion.div>
          </div>

          {/* Right Column: Visual Showcase Preview Card with Parallax feel */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative"
          >
            {/* Glow backdrop */}
            <div className="absolute -inset-1 bg-gradient-to-r from-blue-600 to-amber-500 rounded-3xl blur-xl opacity-30 group-hover:opacity-100 transition duration-1000 group-hover:duration-200"></div>

            <div className="relative rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-2xl p-5 sm:p-6 overflow-hidden">
              {/* Header Preview Banner */}
              <div className="flex items-center justify-between pb-4 border-b border-slate-100 dark:border-slate-800">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <div className="w-3 h-3 rounded-full bg-amber-400"></div>
                  <div className="w-3 h-3 rounded-full bg-emerald-400"></div>
                  <span className="ml-2 text-xs font-bold text-slate-700 dark:text-slate-300">
                    Live Portal Console
                  </span>
                </div>
                <span className="text-[10px] font-semibold px-2 py-0.5 rounded bg-emerald-100 dark:bg-emerald-950 text-emerald-700 dark:text-emerald-400 flex items-center gap-1">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse"></span>
                  Real-time Online
                </span>
              </div>

              {/* School Photo Showcase */}
              <div className="relative mt-4 h-48 rounded-xl overflow-hidden group">
                <img
                  src="https://images.unsplash.com/photo-1541829070764-84a7d30dd3f3?w=800&auto=format&fit=crop&q=80"
                  alt="Gedung Kampus SMA Nusantara Unggul"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-white">
                  <span className="text-[11px] font-bold tracking-wider uppercase text-amber-400 block">
                    Modern Green Campus
                  </span>
                  <span className="text-sm font-bold">Laboratorium Sains & Smart Learning Hall</span>
                </div>
              </div>

              {/* 3 Role Quick Access Preview Cards */}
              <div className="mt-4 space-y-2.5">
                <div
                  onClick={() => setCurrentView('portal_select')}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between cursor-pointer hover:border-blue-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-blue-100 dark:bg-blue-900/60 text-blue-700 dark:text-blue-300 flex items-center justify-center font-bold">
                      🏛️
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        Dashboard Kepala Sekolah
                      </div>
                      <div className="text-[11px] text-slate-700 dark:text-slate-300">
                        E-Kinerja Guru, Analisis Kerawanan, Arus Kas & Approval
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </div>

                <div
                  onClick={() => setCurrentView('portal_select')}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between cursor-pointer hover:border-amber-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-amber-100 dark:bg-amber-900/60 text-amber-700 dark:text-amber-300 flex items-center justify-center font-bold">
                      👩‍🏫
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        Dashboard Guru Pengampu
                      </div>
                      <div className="text-[11px] text-slate-700 dark:text-slate-300">
                        Presensi Kilat, E-Rapor Otomatis, LMS Mini & Catatan BK
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </div>

                <div
                  onClick={() => setCurrentView('portal_select')}
                  className="p-3 rounded-xl bg-slate-50 dark:bg-slate-800/60 border border-slate-200/80 dark:border-slate-700/60 flex items-center justify-between cursor-pointer hover:border-emerald-500 transition-colors"
                >
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-lg bg-emerald-100 dark:bg-emerald-900/60 text-emerald-700 dark:text-emerald-300 flex items-center justify-center font-bold">
                      👨‍👩‍👧
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-800 dark:text-slate-100">
                        Dashboard Orang Tua & Wali
                      </div>
                      <div className="text-[11px] text-slate-700 dark:text-slate-300">
                        Notif Gerbang Masuk, Smart Canteen, Bayar SPP & Multi-Anak
                      </div>
                    </div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-slate-600 dark:text-slate-300" />
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
