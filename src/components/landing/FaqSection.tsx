import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ChevronDown, HelpCircle, BookOpen, GraduationCap, Shield } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  category: string;
  answer: string;
}

const FAQS: FaqItem[] = [
  {
    id: 'faq-1',
    category: 'PPDB & Seleksi',
    question: 'Kapan gelombang pendaftaran peserta didik baru (PPDB) 2026/2027 dibuka?',
    answer:
      'PPDB SMA Nusantara Unggul dibuka dalam 3 gelombang: Gelombang 1 (Jalur Prestasi Akademik & Tahfidz/Seni: Oktober – Desember 2025), Gelombang 2 (Jalur Reguler & Cambridge International: Januari – Maret 2026), dan Gelombang 3 (Jalur Kuota Mandiri: April – Mei 2026 selama kuota masih tersedia). Tes seleksi meliputi Tes Potensi Skolastik (TPS), wawancara karakter, dan asesmen psikologi.',
  },
  {
    id: 'faq-2',
    category: 'Kurikulum',
    question: 'Bagaimana perpaduan Kurikulum Merdeka dan Cambridge International dijalankan?',
    answer:
      'SMA Nusantara Unggul memadukan Kurikulum Merdeka Nasional dengan Cambridge Assessment International Education (IGCSE & A-Level). Siswa mendapatkan pendalaman materi sains, teknologi, matematika, dan literasi global dengan bahasa pengantar bilingual (Inggris-Indonesia) serta proyek penguatan profil pelajar Pancasila (P5) berbasis riset aplikatif.',
  },
  {
    id: 'faq-3',
    category: 'Biaya & Beasiswa',
    question: 'Apakah tersedia program beasiswa pendidikan penuh bagi siswa berprestasi?',
    answer:
      'Ya! Yayasan Bhakti Nusantara menyediakan Beasiswa Prestasi Penuh (100% bebas uang pangkal dan SPP) bagi peraih medali OSN/O2SN/FLS2N tingkat Nasional, serta Beasiswa Afirmasi untuk siswa berprestasi dengan keterbatasan ekonomi. Terdapat juga skema potongan SPP berkala berdasarkan capaian IPK rapor semester.',
  },
  {
    id: 'faq-4',
    category: 'Teknologi & Keamanan',
    question: 'Bagaimana cara kerja Smart Gate IoT dan notifikasi kehadiran untuk Orang Tua?',
    answer:
      'Setiap siswa dibekali Smart Student ID Card (RFID) dan terdaftar pada sistem AI Face Recognition di gerbang sekolah. Saat siswa tiba dan pulang, sensor mencatat waktu presisi dan otomatis mengirimkan notifikasi ke Dashboard Orang Tua serta simulasi WhatsApp secara instan. Wali murid dapat mengetahui apakah anak sudah tiba di sekolah dengan rasa aman.',
  },
  {
    id: 'faq-5',
    category: 'Fasilitas & Kantin',
    question: 'Apa itu fitur Smart Canteen dan bagaimana orang tua mengontrol jajan anak?',
    answer:
      'Smart Canteen adalah sistem pembayaran non-tunai di seluruh kantin sekolah. Orang tua dapat memantau menu higienis yang dibeli anak, mengatur batas maksimal belanja harian (daily spending limit), serta melakukan isi ulang saldo dompet digital kantin secara langsung melalui Dashboard Orang Tua.',
  },
  {
    id: 'faq-6',
    category: 'Kesiswaan & BK',
    question: 'Bagaimana penanganan bimbingan konseling dan pencegahan kasus siswa (Segitiga Kasus)?',
    answer:
      'Kami menerapkan sistem Segitiga Konseling Terpadu. Guru pengampu dapat mencatat catatan anekdot perilaku (positif maupun bimbingan). Bila terdeteksi penurunan nilai atau absensi, sistem Early Warning secara otomatis memberi tanda kepada Guru BK dan Kepala Sekolah, lalu menerbitkan surat konsultasi resmi transparan kepada Orang Tua.',
  },
  {
    id: 'faq-7',
    category: 'Fasilitas Kampus',
    question: 'Apa saja fasilitas unggulan yang dapat diakses oleh seluruh siswa?',
    answer:
      'Kampus dilengkapi dengan Laboratorium STEM & Robotika, Lab Bahasa Multimedia, Observatorium Mini Astronomi, Smart Classroom ber-AC dengan Interactive Display, Perpustakaan Digital 20.000+ e-books, Gelanggang Olahraga Indoor, Kolam Renang semi-Olympic, dan Asrama Putra/Putri dengan pengasuhan berkarakter.',
  },
];

export const FaqSection: React.FC = () => {
  const [openId, setOpenId] = useState<string | null>('faq-1');

  const toggleAccordion = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section id="faq" className="py-24 relative overflow-hidden">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-950/60 border border-blue-200 dark:border-blue-800 text-blue-900 dark:text-blue-300 text-xs font-bold uppercase tracking-wider mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            <span>Pusat Informasi & Bantuan</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
            Pertanyaan yang Sering Diajukan
          </h2>
          <p className="mt-3 text-slate-700 dark:text-slate-300 text-sm sm:text-base">
            Temukan jawaban lengkap seputar kurikulum, pendaftaran, sistem transparansi, dan kehidupan sekolah.
          </p>
        </div>

        {/* Accordion Container */}
        <div className="space-y-4">
          {FAQS.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`rounded-2xl border transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? 'bg-white dark:bg-slate-900 border-amber-400/80 dark:border-amber-500/60 shadow-lg shadow-amber-500/5'
                    : 'bg-white dark:bg-slate-900/60 border-slate-200 dark:border-slate-800 hover:border-slate-300 dark:hover:border-slate-700'
                }`}
              >
                <button
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full px-6 py-5 flex items-center justify-between text-left gap-4 cursor-pointer focus:outline-none"
                  aria-expanded={isOpen}
                >
                  <div className="space-y-1">
                    <span className="text-[11px] font-bold text-amber-800 dark:text-amber-300 uppercase tracking-wider">
                      {item.category}
                    </span>
                    <h3 className="text-base sm:text-lg font-bold text-slate-900 dark:text-white">
                      {item.question}
                    </h3>
                  </div>
                  <div
                    className={`p-2 rounded-full shrink-0 transition-transform duration-300 ${
                      isOpen
                        ? 'rotate-180 bg-amber-100 dark:bg-amber-950 text-amber-600 dark:text-amber-400'
                        : 'bg-slate-100 dark:bg-slate-800 text-slate-500'
                    }`}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3 }}
                      className="overflow-hidden"
                    >
                      <div className="px-6 pb-6 pt-1 text-sm sm:text-base text-slate-700 dark:text-slate-300 leading-relaxed border-t border-slate-100 dark:border-slate-800/80">
                        {item.answer}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};
