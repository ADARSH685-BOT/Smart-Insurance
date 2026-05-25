import React from 'react';
import { useApp } from '../../context/AppContext';
import { X, CheckCircle, AlertTriangle, AlertOctagon, Info } from 'lucide-react';

export default function ToastContainer() {
  const { state, dispatch } = useApp();
  const { toasts } = state;

  if (!toasts || toasts.length === 0) return null;

  return (
    <div className="fixed top-6 right-6 z-[9999] flex flex-col gap-3 w-full max-w-sm pointer-events-none">
      {toasts.map((toast) => {
        let bgColor = "bg-navy-light/95 border-slate-700/60 text-slate-100";
        let icon = <Info className="w-5 h-5 text-sky-400" />;
        
        if (toast.type === 'success') {
          bgColor = "bg-emerald-950/95 border-emerald-500/30 text-emerald-200";
          icon = <CheckCircle className="w-5 h-5 text-emerald-400" />;
        } else if (toast.type === 'error') {
          bgColor = "bg-rose-950/95 border-rose-500/30 text-rose-200";
          icon = <AlertOctagon className="w-5 h-5 text-rose-400" />;
        } else if (toast.type === 'warning') {
          bgColor = "bg-amber-950/95 border-amber-500/30 text-amber-200";
          icon = <AlertTriangle className="w-5 h-5 text-amber-400" />;
        }

        return (
          <div
            key={toast.id}
            className={`flex items-center justify-between p-4 rounded-xl border glass shadow-2xl transition-all duration-300 pointer-events-auto transform translate-y-0 animate-fade-in-up`}
            role="alert"
          >
            <div className="flex items-center gap-3">
              {icon}
              <p className="text-sm font-sans font-medium leading-5">{toast.message}</p>
            </div>
            <button
              onClick={() => dispatch({ type: 'REMOVE_TOAST', payload: toast.id })}
              className="ml-4 text-slate-400 hover:text-white transition-colors duration-150 focus:outline-none"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        );
      })}
    </div>
  );
}
