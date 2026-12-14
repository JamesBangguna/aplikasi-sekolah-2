import React, { useState } from 'react';
import { useSchool } from '../../context/SchoolContext';
import {
  Send,
  MessageSquare,
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

export const ContactSection: React.FC = () => {
  const { showToast } = useSchool();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  const validate = () => {
    const errs: Record<string, string> = {};
    if (!formData.name.trim() || formData.name.trim().length < 3) {
      errs.name = 'Nama lengkap minimal 3 karakter';
    }
    if (!formData.email.trim() || !/^\S+@\S+\.\S+$/.test(formData.email)) {
      errs.email = 'Format email tidak valid (contoh: nama@domain.com)';
    }
    if (!formData.phone.trim() || formData.phone.length < 9) {
      errs.phone = 'Nomor WhatsApp minimal 9 digit (contoh: 081234567890)';
    }
    if (!formData.message.trim() || formData.message.trim().length < 10) {
      errs.message = 'Pesan pertanyaan minimal 10 karakter';
    }
    setErrors(errs);
    return Object.keys(errs).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) {
      showToast('Form Belum Lengkap', 'Mohon periksa kolom yang ditandai merah.', 'warning');
      return;
    }

    setIsSubmitting(true);

    const messageText = `Halo Admin SMA Nusantara Unggul,%0A%0A*Nama:* ${encodeURIComponent(
      formData.name
    )}%0A*Email:* ${encodeURIComponent(formData.email)}%0A*No. WhatsApp:* ${encodeURIComponent(
      formData.phone
    )}%0A*Pesan / Pertanyaan:*%0A${encodeURIComponent(formData.message)}%0A%0AMohon informasi lebih lanjut. Terima kasih.`;

    const targetUrl = `https://wa.me/6281234567890?text=${messageText}`;

    setTimeout(() => {
      setIsSubmitting(false);
      showToast(
        'Pesan Terkirim',
        'Membuka WhatsApp untuk terhubung dengan staf admisi sekolah...',
        'success'
      );
      window.open(targetUrl, '_blank');
      setFormData({ name: '', email: '', phone: '', message: '' });
      setErrors({});
    }, 600);
  };

  return (
    <section id="kontak" className="py-24 bg-slate-100/60 dark:bg-slate-900/40 border-t border-slate-200 dark:border-slate-800 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-8">
            <div>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 dark:bg-emerald-950/60 border border-emerald-200 dark:border-emerald-800 text-emerald-900 dark:text-emerald-300 text-xs font-bold uppercase tracking-wider mb-4">
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Konsultasi & Kunjungan</span>
              </div>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 dark:text-white tracking-tight">
                Hubungi Tim Admisi & Kemitraan Kami
              </h2>
              <p className="mt-4 text-slate-700 dark:text-slate-300 text-sm sm:text-base leading-relaxed">
                Kami dengan senang hati menyambut Anda dan calon peserta didik untuk berkonsultasi mengenai program studi, beasiswa, maupun tur kampus sekolah.
              </p>
            </div>

            <div className="space-y-5">
              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-blue-100 dark:bg-blue-950 text-blue-800 dark:text-blue-300 shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Alamat Kampus</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                    Jl. Pendidikan Luhur No. 45, Cilandak, Jakarta Selatan 12430
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-emerald-100 dark:bg-emerald-950 text-emerald-800 dark:text-emerald-300 shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Hotline & WhatsApp</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                    +62 812-3456-7890 (Admisi PPDB) / (021) 7890-1234
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-amber-100 dark:bg-amber-950 text-amber-800 dark:text-amber-300 shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Email Resmi</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                    admisi@smanusantaraunggul.sch.id
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="p-3 rounded-xl bg-indigo-100 dark:bg-indigo-950 text-indigo-800 dark:text-indigo-300 shrink-0">
                  <Clock className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="text-sm font-bold text-slate-900 dark:text-white">Jam Operasional Layanan</h4>
                  <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mt-0.5">
                    Senin – Jumat: 07:00 – 16:00 WIB | Sabtu: 08:00 – 13:00 WIB
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="lg:col-span-7">
            <div className="p-8 sm:p-10 rounded-3xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 shadow-xl">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">
                Kirim Pesan & Buka WhatsApp Otomatis
              </h3>
              <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 mb-6">
                Isi formulir singkat di bawah ini. Pesan Anda akan langsung diformat rapi dan terhubung ke nomor staf konselor kami.
              </p>

              <form onSubmit={handleSubmit} className="space-y-5">
                {/* Field Nama */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Nama Lengkap Calon Siswa / Orang Tua *
                  </label>
                  <input
                    type="text"
                    placeholder="Contoh: Hendra Pratama"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm outline-none transition-all ${
                      errors.name
                        ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                        : 'border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.name}
                    </p>
                  )}
                </div>

                {/* Field Email & Phone (2 cols) */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      Alamat Email *
                    </label>
                    <input
                      type="email"
                      placeholder="nama@email.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm outline-none transition-all ${
                        errors.email
                          ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                          : 'border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20'
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.email}
                      </p>
                    )}
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                      No. WhatsApp Aktif *
                    </label>
                    <input
                      type="tel"
                      placeholder="081234567890"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm outline-none transition-all ${
                        errors.phone
                          ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                          : 'border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20'
                      }`}
                    />
                    {errors.phone && (
                      <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                        <AlertCircle className="w-3.5 h-3.5" />
                        {errors.phone}
                      </p>
                    )}
                  </div>
                </div>

                {/* Field Pesan */}
                <div>
                  <label className="block text-xs font-bold text-slate-700 dark:text-slate-300 uppercase tracking-wider mb-1.5">
                    Pesan / Pertanyaan Anda *
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tuliskan pertanyaan seputar biaya masuk, jadwal tes, program peminatan, atau agenda tur sekolah..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className={`w-full px-4 py-3 rounded-xl bg-slate-50 dark:bg-slate-800/80 border text-slate-900 dark:text-white text-sm outline-none transition-all resize-none ${
                      errors.message
                        ? 'border-red-500 focus:ring-2 focus:ring-red-400'
                        : 'border-slate-200 dark:border-slate-700 focus:border-amber-500 focus:ring-2 focus:ring-amber-400/20'
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-red-500 mt-1 flex items-center gap-1">
                      <AlertCircle className="w-3.5 h-3.5" />
                      {errors.message}
                    </p>
                  )}
                </div>

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-4 px-6 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 hover:from-emerald-700 hover:to-teal-700 shadow-lg shadow-emerald-600/25 transition-all duration-200 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-70 active:scale-98"
                >
                  <Send className="w-4 h-4 text-emerald-100" />
                  <span>{isSubmitting ? 'Menyiapkan WhatsApp...' : 'Kirim Sekarang via WhatsApp'}</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
