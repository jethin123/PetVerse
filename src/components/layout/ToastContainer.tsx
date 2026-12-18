import React from 'react';
import { useApp } from '../../context/AppContext';
import { CheckCircle2, AlertCircle, Info, AlertTriangle, X } from 'lucide-react';

export const ToastContainer: React.FC = () => {
  const { toasts = [], removeToast } = useApp();
  const toastList = toasts || [];

  if (toastList.length === 0) return null;

  return (
    <div className="fixed bottom-20 sm:bottom-6 right-4 z-50 flex flex-col space-y-2 max-w-sm w-full pointer-events-none">
      {toastList.map((toast) => (
        <div
          key={toast.id}
          className={`pointer-events-auto flex items-start p-3.5 rounded-xl shadow-xl border backdrop-blur-md transition-all animate-in slide-in-from-right-5 duration-300 ${
            toast.type === 'success'
              ? 'bg-white/95 border-emerald-500/30 text-slate-900'
              : toast.type === 'error'
              ? 'bg-white/95 border-rose-500/30 text-slate-900'
              : toast.type === 'warning'
              ? 'bg-white/95 border-amber-500/30 text-slate-900'
              : 'bg-white/95 border-sky-500/30 text-slate-900'
          }`}
        >
          <div className="shrink-0 mt-0.5 mr-3">
            {toast.type === 'success' && <CheckCircle2 className="w-5 h-5 text-emerald-600" />}
            {toast.type === 'error' && <AlertCircle className="w-5 h-5 text-rose-600" />}
            {toast.type === 'warning' && <AlertTriangle className="w-5 h-5 text-amber-600" />}
            {toast.type === 'info' && <Info className="w-5 h-5 text-sky-600" />}
          </div>
          <div className="flex-1 min-w-0 mr-2">
            <h5 className="text-xs font-bold text-slate-900">{toast.title}</h5>
            <p className="text-xs text-slate-600 mt-0.5 leading-snug">{toast.message}</p>
          </div>
          <button
            onClick={() => removeToast(toast.id)}
            className="shrink-0 text-slate-400 hover:text-slate-700 p-1"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      ))}
    </div>
  );
};
