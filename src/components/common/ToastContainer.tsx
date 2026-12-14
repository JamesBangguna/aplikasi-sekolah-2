import React from 'react';
import { useSchool } from '../../context/SchoolContext';
import { CheckCircle2, AlertTriangle, Info, AlertCircle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts, dismissToast } = useSchool();

  if (toasts.length === 0) return null;

  return (
    <div className="fixed bottom-6 left-6 z-50 flex flex-col gap-2.5 max-w-sm w-full pointer-events-none">
      {toasts.map((toast) => {
        const isSuccess = toast.type === 'success';
        const isWarning = toast.type === 'warning';
        const isError = toast.type === 'error';

        return (
          <div
            key={toast.id}
            className={`pointer-events-auto p-4 rounded-2xl border shadow-xl flex items-start gap-3 backdrop-blur-md transition-all animate-in slide-in-from-bottom-3 duration-300 ${
              isSuccess
                ? 'bg-emerald-950/90 text-emerald-100 border-emerald-700/80 shadow-emerald-950/30'
                : isWarning
                ? 'bg-amber-950/90 text-amber-100 border-amber-700/80 shadow-amber-950/30'
                : isError
                ? 'bg-red-950/90 text-red-100 border-red-700/80 shadow-red-950/30'
                : 'bg-slate-900/90 text-slate-100 border-slate-700/80 shadow-slate-950/30'
            }`}
          >
            <div className="mt-0.5 shrink-0">
              {isSuccess && <CheckCircle2 className="w-5 h-5 text-emerald-400" />}
              {isWarning && <AlertTriangle className="w-5 h-5 text-amber-400" />}
              {isError && <AlertCircle className="w-5 h-5 text-red-400" />}
              {!isSuccess && !isWarning && !isError && <Info className="w-5 h-5 text-blue-400" />}
            </div>

            <div className="flex-1 space-y-0.5 pr-2">
              <div className="flex items-center justify-between">
                <h4 className="text-xs font-bold">{toast.title}</h4>
                <span className="text-[10px] opacity-75">{toast.timestamp}</span>
              </div>
              <p className="text-[11px] leading-relaxed opacity-90">{toast.description}</p>
            </div>

            <button
              onClick={() => dismissToast(toast.id)}
              className="p-1 opacity-70 hover:opacity-100 cursor-pointer"
              aria-label="Tutup notifikasi"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>
        );
      })}
    </div>
  );
};
