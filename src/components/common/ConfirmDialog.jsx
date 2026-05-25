import React from 'react';
import { AlertTriangle, X } from 'lucide-react';

export default function ConfirmDialog({ isOpen, title, message, confirmLabel = 'Confirm', cancelLabel = 'Cancel', onConfirm, onCancel }) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div className="absolute inset-0 bg-[#050D1C]/80 backdrop-blur-sm" onClick={onCancel}></div>

      {/* Dialog box */}
      <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl max-w-md w-full p-6 shadow-2xl animate-scale-up">
        <button 
          onClick={onCancel}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-150"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex gap-4 items-start">
          <div className="p-3 bg-amber-500/10 border border-amber-500/30 rounded-xl text-amber-500 shrink-0">
            <AlertTriangle className="w-6 h-6" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-white mb-2 font-serif">{title}</h3>
            <p className="text-slate-300 text-sm font-sans leading-relaxed">{message}</p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={onCancel}
            className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
          >
            {cancelLabel}
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-gradient-to-r from-rose-600 to-rose-700 hover:from-rose-500 hover:to-rose-600 text-white rounded-xl text-sm font-semibold transition-all duration-150 shadow-[0_0_15px_-3px_rgba(225,29,72,0.4)]"
          >
            {confirmLabel}
          </button>
        </div>
      </div>
    </div>
  );
}
