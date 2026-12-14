import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ChevronLeft,
  ChevronRight,
  Star,
  Quote,
  CheckCircle2,
  Heart,
} from 'lucide-react';

interface Testimonial {
  id: string;
  name: string;
  role: string;
  avatar: string;
  badge: 'Orang Tua' | 'Alumni';
  quote: string;
  rating: number;
  highlight: string;
}

const TESTIMONIALS: Testimonial[] = [
  {
    id: 't-1',
    name: 'Dr. Ir. Johanes Kusuma, M.Eng.',
    role: 'Orang Tua Siswa (Kelas XI MIPA 2)',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&auto=format&fit=crop&q=80',
    badge: 'Orang Tua',
    rating: 5,
    highlight: 'Transparansi Real-Time Luar Biasa',
    quote:
      'Sebagai orang tua dengan mobilitas dinas tinggi, sistem notifikasi gerbang dan buku penghubung digital sangat menenangkan hati. Saya bisa memantau perkembangan nilai dan presensi putri saya secara real-time tanpa perlu repot menanyakan manual setiap hari.',
  },
  {
    id: 't-2',
    name: 'Annisa Maharani, B.Sc. (Hons)',
    role: 'Alumni 2023 • Penerima Beasiswa NUS Singapura',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=200&auto=format&fit=crop&q=80',
    badge: 'Alumni',
    rating: 5,
    highlight: 'Kesiapan Riset & Daya Saing Global',
    quote:
      'Kurikulum riset sains dan pembimbingan olimpiade di SMA Nusantara Unggul membentuk pola pikir analitis saya sejak dini. Ketika melangkah ke jenjang universitas di Singapura, saya merasa sangat siap berkompetisi dengan mahasiswa internasional.',
  },
  {
    id: 't-3',
    name: 'Hj. Ratna Wulandari, S.E.',
    role: 'Orang Tua Siswa (Kelas X MIPA 1)',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&auto=format&fit=crop&q=80',
    badge: 'Orang Tua',
    rating: 5,
    highlight: 'Smart Canteen & Kontrol Finansial Ramah',
    quote:
      'Fitur limit harian di kantin pintar dan pembayaran SPP online sangat praktis. Anak saya belajar mengelola uang sakunya dengan bijak, dan makanannya terjamin higienis serta bernutrisi tinggi sesuai standar sekolah sehat.',
  },
  {
    id: 't-4',
    name: 'Fakhri Pratama, S.Kom.',
    role: 'Alumni 2021 • AI Engineer di Startup Unicorn',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=200&auto=format&fit=crop&q=80',
    badge: 'Alumni',
    rating: 5,
    highlight: 'Fasilitas Lab Robotika Terlengkap',
    quote:
      'Lab robotika dan klub komputasi sekolah adalah tempat pertama saya jatuh cinta dengan dunia teknologi. Guru-guru di sini tidak hanya mengajar rumus, tetapi membimbing kami menciptakan solusi nyata untuk masalah sosial.',
  },
];

export const TestimonialsSection: React.FC = () => {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  // Auto-play timer
  useEffect(() => {
    if (isPaused) return;
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [isPaused]);

  const prevTestimonial = () => {
    setCurrentIndex((prev) => (prev - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);
  };

  const nextTestimonial = () => {
    setCurrentIndex((prev) => (prev + 1) % TESTIMONIALS.length);
  };

  const current = TESTIMONIALS[currentIndex];

  return (
    <section
      id="testimoni"
      className="py-24 bg-slate-100/60 dark:bg-slate-900/40 border-y border-slate-200 dark:border-slate-800 relative overflow-hidden"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
            <Heart className="w-3.5 h-3.5" />
            <span>Kisah Sukses & Kepercayaan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Apa Kata Orang Tua & Alumni Kami
          </h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base">
            Refleksi nyata pengalaman belajar dan pendampingan karakter di SMA Nusantara Unggul.
          </p>
        </div>

        {/* Carousel Card Container */}
        <div
          className="max-w-4xl mx-auto relative"
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Card Frame with 3D tilt hover feeling */}
          <div className="p-8 sm:p-12 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl relative min-h-[340px] flex flex-col justify-between transition-transform duration-300 hover:-translate-y-1">
            <Quote className="absolute top-8 right-8 w-16 h-16 text-slate-200 dark:text-slate-800 pointer-events-none" />

            <AnimatePresence mode="wait">
              <motion.div
                key={current.id}
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.4 }}
                className="space-y-6 relative z-10"
              >
                {/* Rating & Highlight */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-1 text-amber-400">
                    {Array.from({ length: current.rating }).map((_, i) => (
                      <Star key={i} className="w-5 h-5 fill-amber-400" />
                    ))}
                  </div>
                  <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300">
                    "{current.highlight}"
                  </span>
                </div>

                {/* Quote Body */}
                <p className="text-slate-800 dark:text-slate-200 text-base sm:text-lg italic leading-relaxed">
                  "{current.quote}"
                </p>

                {/* Author Info */}
                <div className="flex items-center gap-4 pt-4 border-t border-slate-100 dark:border-slate-800">
                  <img
                    src={current.avatar}
                    alt={current.name}
                    className="w-14 h-14 rounded-full object-cover border-2 border-amber-400 shadow-sm"
                  />
                  <div>
                    <h4 className="text-base font-bold text-slate-900 dark:text-white flex items-center gap-2">
                      {current.name}
                      <CheckCircle2 className="w-4 h-4 text-blue-500 shrink-0" />
                    </h4>
                    <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                      {current.role}
                    </p>
                  </div>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Navigation Controls: Arrows & Dots */}
          <div className="flex items-center justify-between mt-8 px-4">
            <button
              onClick={prevTestimonial}
              className="p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md text-slate-700 dark:text-slate-300 hover:text-amber-500 hover:border-amber-400 transition-all cursor-pointer active:scale-95"
              aria-label="Previous Testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dot Indicators */}
            <div className="flex items-center gap-2">
              {TESTIMONIALS.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => setCurrentIndex(idx)}
                  className={`h-2.5 rounded-full transition-all duration-300 cursor-pointer ${
                    currentIndex === idx
                      ? 'w-8 bg-amber-500'
                      : 'w-2.5 bg-slate-300 dark:bg-slate-700'
                  }`}
                  aria-label={`Go to slide ${idx + 1}`}
                />
              ))}
            </div>

            <button
              onClick={nextTestimonial}
              className="p-3 rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-md text-slate-700 dark:text-slate-300 hover:text-amber-500 hover:border-amber-400 transition-all cursor-pointer active:scale-95"
              aria-label="Next Testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
