import React from 'react';
import {
  Award,
  ShieldCheck,
  CheckCircle2,
  Globe,
  Star,
  BookOpen,
  Cpu,
  Trophy,
} from 'lucide-react';

interface MarqueeItem {
  icon: React.ReactNode;
  title: string;
  subtitle: string;
}

const ROW_1: MarqueeItem[] = [
  {
    icon: <Award className="w-5 h-5 text-amber-500" />,
    title: 'Akreditasi A Unggul',
    subtitle: 'BAN-S/M Kemendikbudristek RI',
  },
  {
    icon: <Globe className="w-5 h-5 text-blue-500" />,
    title: 'Cambridge International School',
    subtitle: 'ID345 Global Curriculum Assessment',
  },
  {
    icon: <Trophy className="w-5 h-5 text-amber-400" />,
    title: 'Juara Umum OSN 2024 & 2025',
    subtitle: 'Bidang Matematika, Fisika, Informatika',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-emerald-500" />,
    title: 'ISO 21001:2018 Certified',
    subtitle: 'Sistem Manajemen Organisasi Pendidikan',
  },
  {
    icon: <Cpu className="w-5 h-5 text-indigo-500" />,
    title: 'Microsoft Showcase School',
    subtitle: 'Transformasi Digital Kelas Dunia',
  },
  {
    icon: <Star className="w-5 h-5 text-amber-500" />,
    title: 'Sekolah Adiwiyata Mandiri',
    subtitle: 'Kementerian Lingkungan Hidup & Kehutanan',
  },
];

const ROW_2: MarqueeItem[] = [
  {
    icon: <BookOpen className="w-5 h-5 text-emerald-500" />,
    title: 'Pusat Riset STEM Remaja',
    subtitle: 'Kemitraan LIPI / BRIN Terakreditasi',
  },
  {
    icon: <Globe className="w-5 h-5 text-blue-600" />,
    title: 'Google for Education Partner',
    subtitle: 'Workspace Certified Campus',
  },
  {
    icon: <Award className="w-5 h-5 text-amber-500" />,
    title: 'Top 10 SMA Terbaik Nasional',
    subtitle: 'Berdasarkan Rerata Nilai UTBK SNBT',
  },
  {
    icon: <ShieldCheck className="w-5 h-5 text-indigo-500" />,
    title: 'Smart Gate IoT Security',
    subtitle: 'RFID & AI Face Recognition Terpadu',
  },
  {
    icon: <Trophy className="w-5 h-5 text-amber-400" />,
    title: 'Gold Medal IYSA 2025',
    subtitle: 'International Youth Scientist Association',
  },
  {
    icon: <CheckCircle2 className="w-5 h-5 text-emerald-500" />,
    title: '100% Bebas Asap & Bullying',
    subtitle: 'Sertifikasi Lingkungan Ramah Anak (SRA)',
  },
];

export const InfiniteMarquee: React.FC = () => {
  return (
    <section className="py-12 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 overflow-hidden relative">
      {/* Edge gradient mask for smooth fade-in and fade-out */}
      <div className="absolute left-0 top-0 bottom-0 w-24 bg-gradient-to-r from-slate-100 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>
      <div className="absolute right-0 top-0 bottom-0 w-24 bg-gradient-to-l from-slate-100 dark:from-slate-900 to-transparent z-10 pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 mb-6 text-center">
        <span className="text-xs font-bold tracking-widest text-slate-700 dark:text-slate-300 uppercase">
          AKREDITASI, PENGHARGAAN & KEMITRAAN RESMI
        </span>
      </div>

      {/* Row 1: Forward Marquee */}
      <div className="flex overflow-hidden py-2 select-none">
        <div className="animate-marquee-forward flex gap-5">
          {[...ROW_1, ...ROW_1].map((item, idx) => (
            <div
              key={`r1-${idx}`}
              className="flex items-center gap-3.5 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm shrink-0 hover:shadow-md hover:border-amber-400/50 transition-all duration-200 cursor-default"
            >
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-700/60">{item.icon}</div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Row 2: Reverse Marquee */}
      <div className="flex overflow-hidden py-2 select-none mt-3">
        <div className="animate-marquee-reverse flex gap-5">
          {[...ROW_2, ...ROW_2].map((item, idx) => (
            <div
              key={`r2-${idx}`}
              className="flex items-center gap-3.5 px-5 py-3 rounded-xl bg-white dark:bg-slate-800 border border-slate-200/80 dark:border-slate-700/80 shadow-sm shrink-0 hover:shadow-md hover:border-blue-400/50 transition-all duration-200 cursor-default"
            >
              <div className="p-2 rounded-lg bg-slate-50 dark:bg-slate-700/60">{item.icon}</div>
              <div>
                <h4 className="text-sm font-bold text-slate-900 dark:text-white whitespace-nowrap">
                  {item.title}
                </h4>
                <p className="text-xs text-slate-700 dark:text-slate-300 whitespace-nowrap">
                  {item.subtitle}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
