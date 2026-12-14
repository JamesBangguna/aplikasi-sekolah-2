import React from 'react';
import { motion } from 'motion/react';
import {
  Target,
  Compass,
  CheckCircle,
  Calendar,
  Sparkles,
  Award,
  BookOpen,
  Building2,
  Users2,
  GraduationCap,
} from 'lucide-react';

interface TimelineItem {
  year: string;
  title: string;
  tag: string;
  description: string;
  icon: React.ReactNode;
}

const MILESTONES: TimelineItem[] = [
  {
    year: '2012',
    tag: 'Fondasi Sekolah',
    title: 'Pendirian SMA Nusantara Unggul',
    description:
      'Didirikan oleh Yayasan Bhakti Nusantara dengan komitmen menghadirkan pendidikan sains dan karakter terintegrasi berstandar nasional.',
    icon: <Building2 className="w-5 h-5 text-blue-500" />,
  },
  {
    year: '2016',
    tag: 'Akreditasi Paripurna',
    title: 'Raihan Akreditasi A & Sertifikasi ISO',
    description:
      'Meraih peringkat akreditasi tertinggi BAN-S/M dengan nilai 98, serta tersertifikasi ISO 9001 untuk standarisasi tata kelola sekolah profesional.',
    icon: <Award className="w-5 h-5 text-amber-500" />,
  },
  {
    year: '2020',
    tag: 'Inovasi Digital',
    title: 'Pelopor Smart Campus & E-Rapor Terpadu',
    description:
      'Mengintegrasikan teknologi smart gate IoT, absensi presisi otomatis, dan platform pembelajaran digital mini LMS untuk seluruh kelas.',
    icon: <Sparkles className="w-5 h-5 text-indigo-500" />,
  },
  {
    year: '2023',
    tag: 'Kancah Global',
    title: 'Adopsi Cambridge International & Lab Robotika',
    description:
      'Terakreditasi resmi sebagai Cambridge International School dan meresmikan pusat riset teknologi serta STEM Robotics Hall tercanggih.',
    icon: <GraduationCap className="w-5 h-5 text-emerald-500" />,
  },
  {
    year: '2026',
    tag: 'Smart Management',
    title: 'Implementasi Ekosistem Triangulasi 3 Arah',
    description:
      'Menghubungkan Kepala Sekolah, Guru, dan Orang Tua dalam satu sistem reaktif: dari presensi kilat, pemantauan drop-out, hingga smart canteen.',
    icon: <Users2 className="w-5 h-5 text-amber-400" />,
  },
];

export const AboutSection: React.FC = () => {
  return (
    <section id="tentang" className="py-24 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-amber-50 dark:bg-amber-950/60 border border-amber-200 dark:border-amber-800 text-amber-900 dark:text-amber-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Compass className="w-3.5 h-3.5" />
            <span>Mengenal Lebih Dekat</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Visi, Misi & Dedikasi Keunggulan Pendidikan
          </h2>
          <p className="mt-4 text-base text-slate-700 dark:text-slate-300">
            SMA Nusantara Unggul hadir bukan sekadar sebagai tempat belajar, melainkan laboratorium pembentukan pemimpin masa depan yang berakhlak mulia dan tanggap zaman.
          </p>
        </div>

        {/* Vision & Mission Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-24">
          {/* Visi */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative group overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-600 dark:text-blue-400 flex items-center justify-center mb-6">
              <Target className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Visi Sekolah</h3>
            <p className="text-slate-700 dark:text-slate-300 leading-relaxed text-sm sm:text-base">
              "Menjadi institusi pendidikan menengah terdepan di tingkat nasional dan regional yang mencetak lulusan berkarakter luhur, berwawasan global, unggul dalam sains-teknologi, serta berjiwa kepemimpinan berkelanjutan."
            </p>
          </motion.div>

          {/* Misi */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="p-8 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-lg relative group overflow-hidden"
          >
            <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400 flex items-center justify-center mb-6">
              <Compass className="w-6 h-6" />
            </div>
            <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-3">Misi Sekolah</h3>
            <ul className="space-y-2.5 text-sm text-slate-700 dark:text-slate-300">
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Menyelenggarakan kurikulum adaptif dengan penguatan bilingual dan literasi riset STEM.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Membina integritas akhlak melalui bimbingan konseling personal dan keteladanan moral.</span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle className="w-4 h-4 text-emerald-500 shrink-0 mt-0.5" />
                <span>Mengembangkan transparansi digital sekolah dengan pelibatan aktif orang tua murid.</span>
              </li>
            </ul>
          </motion.div>
        </div>

        {/* Milestone Journey Timeline (Desktop: Zig-Zag; Mobile: 1 Column) */}
        <div className="relative">
          <div className="text-center mb-16">
            <span className="text-xs font-bold text-blue-600 dark:text-blue-400 uppercase tracking-widest block mb-2">
              HISTORI & REKAM JEJAK
            </span>
            <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white">
              Perjalanan Transformasi Sekolah
            </h3>
          </div>

          {/* Central Vertical Connector Line (Desktop: Center; Mobile: Left side) */}
          <div className="absolute left-6 md:left-1/2 top-24 bottom-12 w-0.5 bg-gradient-to-b from-blue-600 via-amber-500 to-indigo-600 -translate-x-1/2 hidden sm:block"></div>

          <div className="space-y-12 sm:space-y-16 relative">
            {MILESTONES.map((item, index) => {
              const isEven = index % 2 === 0;
              return (
                <motion.div
                  key={item.year}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: index * 0.1 }}
                  className={`flex flex-col sm:flex-row items-center gap-6 ${
                    isEven ? 'sm:flex-row-reverse' : ''
                  }`}
                >
                  {/* Content Card */}
                  <div className="w-full sm:w-1/2 pl-12 sm:pl-0 sm:pr-0">
                    <div
                      className={`p-6 rounded-2xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-md hover:shadow-xl transition-shadow ${
                        isEven ? 'sm:ml-8' : 'sm:mr-8'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300">
                          {item.tag}
                        </span>
                        <span className="text-lg font-black text-amber-500">{item.year}</span>
                      </div>
                      <h4 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white mb-2">
                        {item.title}
                      </h4>
                      <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </div>

                  {/* Central Node Badge */}
                  <div className="absolute left-6 sm:left-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-white dark:bg-slate-900 border-4 border-amber-500 shadow-md flex items-center justify-center z-10">
                    {item.icon}
                  </div>

                  {/* Empty placeholder on the other side for balanced desktop zig-zag */}
                  <div className="hidden sm:block sm:w-1/2"></div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
};
