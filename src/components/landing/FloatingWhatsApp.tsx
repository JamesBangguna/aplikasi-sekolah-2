import React, { useState } from 'react';
import { MessageCircle, X } from 'lucide-react';

export const FloatingWhatsApp: React.FC = () => {
  const [showTooltip, setShowTooltip] = useState(true);

  const handleClick = () => {
    const text = encodeURIComponent(
      'Halo Humas & Admisi SMA Nusantara Unggul, saya ingin berkonsultasi mengenai pendaftaran dan program sekolah.'
    );
    window.open(`https://wa.me/6281234567890?text=${text}`, '_blank');
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 flex items-end gap-3">
      {/* Tooltip bubble */}
      {showTooltip && (
        <div className="relative bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 rounded-2xl p-3 shadow-2xl max-w-xs animate-in fade-in slide-in-from-bottom-2 duration-300 hidden sm:block">
          <button
            onClick={() => setShowTooltip(false)}
            className="absolute top-1.5 right-1.5 p-1 text-slate-600 dark:text-slate-300 hover:text-slate-800"
            aria-label="Tutup"
          >
            <X className="w-3.5 h-3.5" />
          </button>
          <div className="flex items-center gap-2 mb-1">
            <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
            <span className="text-[11px] font-bold text-slate-800 dark:text-slate-200">
              Admisi Online Siaga
            </span>
          </div>
          <p className="text-xs text-slate-700 dark:text-slate-300 pr-3">
            Ada pertanyaan tentang biaya atau PPDB 2026? Chat kami langsung di WhatsApp!
          </p>
        </div>
      )}

      {/* Main WhatsApp Button */}
      <button
        onClick={handleClick}
        className="w-14 h-14 rounded-full bg-emerald-500 hover:bg-emerald-600 text-white shadow-xl shadow-emerald-500/35 flex items-center justify-center transition-all duration-300 hover:scale-110 active:scale-95 cursor-pointer relative group"
        aria-label="Chat WhatsApp Admisi"
      >
        <span className="absolute -top-1 -right-1 flex h-4 w-4">
          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
          <span className="relative inline-flex rounded-full h-4 w-4 bg-amber-500 text-[9px] font-bold text-slate-950 items-center justify-center">
            1
          </span>
        </span>
        <MessageCircle className="w-7 h-7" />
      </button>
    </div>
  );
};
