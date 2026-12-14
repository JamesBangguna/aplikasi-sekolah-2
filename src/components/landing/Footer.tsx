import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import {
  GraduationCap,
  MapPin,
  Phone,
  Mail,
  Clock,
  Instagram,
  Youtube,
  Facebook,
  Linkedin,
  ShieldCheck,
  Heart,
  Database,
} from 'lucide-react';

export const Footer: React.FC = () => {
  const { setCurrentView } = useSchool();

  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800 pt-16 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b border-slate-800">
          {/* Brand Info (5 cols) */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-700 to-amber-500 p-0.5 shadow-md flex items-center justify-center">
                <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
                  <GraduationCap className="w-5 h-5 text-amber-400" />
                </div>
              </div>
              <span className="font-extrabold text-xl tracking-tight text-white">
                SMA Nusantara <span className="text-amber-500">Unggul</span>
              </span>
            </div>

            <p className="text-xs sm:text-sm text-slate-300 leading-relaxed max-w-sm">
              Sekolah Terpadu Unggulan Berwawasan Global dan Berkarakter Luhur. Memadukan kurikulum nasional merdeka dan asesmen internasional dengan ekosistem manajemen real-time.
            </p>

            <div className="pt-2 flex items-center gap-3">
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors flex items-center justify-center text-slate-300"
                aria-label="Instagram"
              >
                <Instagram className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors flex items-center justify-center text-slate-300"
                aria-label="YouTube"
              >
                <Youtube className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors flex items-center justify-center text-slate-300"
                aria-label="Facebook"
              >
                <Facebook className="w-4 h-4" />
              </a>
              <a
                href="#"
                className="w-9 h-9 rounded-lg bg-slate-800 hover:bg-amber-500 hover:text-slate-950 transition-colors flex items-center justify-center text-slate-300"
                aria-label="LinkedIn"
              >
                <Linkedin className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Akses Cepat</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <a href="#beranda" className="hover:text-amber-400 transition-colors">
                  Beranda
                </a>
              </li>
              <li>
                <a href="#tentang" className="hover:text-amber-400 transition-colors">
                  Profil & Visi Misi
                </a>
              </li>
              <li>
                <a href="#testimoni" className="hover:text-amber-400 transition-colors">
                  Testimoni
                </a>
              </li>
              <li>
                <a href="#faq" className="hover:text-amber-400 transition-colors">
                  FAQ & Bantuan
                </a>
              </li>
              <li>
                <a href="#kontak" className="hover:text-amber-400 transition-colors">
                  Lokasi & Kontak
                </a>
              </li>
            </ul>
          </div>

          {/* Portal Roles (2 cols) */}
          <div className="lg:col-span-2 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Dashboard 3 Role</h4>
            <ul className="space-y-2 text-xs">
              <li>
                <button
                  onClick={() => setCurrentView('portal_select')}
                  className="hover:text-amber-400 text-left transition-colors cursor-pointer"
                >
                  🏛️ Kepala Sekolah
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('portal_select')}
                  className="hover:text-amber-400 text-left transition-colors cursor-pointer"
                >
                  👩‍🏫 Guru Pengampu
                </button>
              </li>
              <li>
                <button
                  onClick={() => setCurrentView('portal_select')}
                  className="hover:text-amber-400 text-left transition-colors cursor-pointer"
                >
                  👨‍👩‍👧 Orang Tua / Wali
                </button>
              </li>
              <li className="pt-2">
                <button
                  onClick={() => setCurrentView('schema_docs')}
                  className="inline-flex items-center gap-1.5 text-blue-400 hover:text-blue-300 font-semibold text-xs"
                >
                  <Database className="w-3.5 h-3.5" />
                  <span>Skema Prisma DB</span>
                </button>
              </li>
            </ul>
          </div>

          {/* Operational & Address (3 cols) */}
          <div className="lg:col-span-3 space-y-3">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider">Kampus Pusat</h4>
            <div className="space-y-2 text-xs text-slate-300">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-amber-500 shrink-0 mt-0.5" />
                <span>Jl. Pendidikan Luhur No. 45, Cilandak, Jakarta Selatan 12430</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-emerald-500 shrink-0" />
                <span>(021) 7890-1234 / +62 812-3456-7890</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-blue-500 shrink-0" />
                <span>info@smanusantaraunggul.sch.id</span>
              </p>
              <p className="flex items-center gap-2">
                <Clock className="w-4 h-4 text-indigo-400 shrink-0" />
                <span>Senin – Jumat 07:00 – 16:00 WIB</span>
              </p>
            </div>
          </div>
        </div>

        {/* Bottom copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <p>© {new Date().getFullYear()} SMA Nusantara Unggul. Hak Cipta Dilindungi Undang-Undang.</p>
          <div className="flex items-center gap-4">
            <span className="flex items-center gap-1 text-slate-400">
              <ShieldCheck className="w-4 h-4 text-emerald-400" />
              Sistem Keamanan Data Terenkripsi
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
};
