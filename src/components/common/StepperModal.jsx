import React from 'react';
import { X } from 'lucide-react';

export default function StepperModal({ 
  isOpen, 
  onClose, 
  title, 
  steps = [], 
  currentStep = 0, 
  children,
  footer
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop overlay */}
      <div className="absolute inset-0 bg-[#050D1C]/80 backdrop-blur-md" onClick={onClose}></div>

      {/* Main Stepper Container */}
      <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white transition-colors duration-150"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Title */}
        <h2 className="text-2xl font-bold font-serif text-white mb-6 pr-8">{title}</h2>

        {/* Stepper Progress Bar */}
        {steps.length > 0 && (
          <div className="mb-8 select-none">
            <div className="flex justify-between items-center relative">
              {/* Background connectors */}
              <div className="absolute top-1/2 left-0 right-0 h-0.5 bg-slate-700/60 -translate-y-1/2 z-0"></div>
              {/* Highlight active connector */}
              <div 
                className="absolute top-1/2 left-0 h-0.5 bg-gold -translate-y-1/2 z-0 transition-all duration-300"
                style={{ width: `${(currentStep / (steps.length - 1)) * 100}%` }}
              ></div>

              {/* Progress circles */}
              {steps.map((step, idx) => {
                const isCompleted = idx < currentStep;
                const isActive = idx === currentStep;

                return (
                  <div key={idx} className="flex flex-col items-center z-10 relative">
                    <div 
                      className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold font-sans border-2 transition-all duration-300 ${
                        isCompleted 
                          ? 'bg-gold border-gold text-navy'
                          : isActive 
                            ? 'bg-navy border-gold text-gold shadow-[0_0_15px_rgba(245,166,35,0.4)]'
                            : 'bg-navy-dark border-slate-700 text-slate-500'
                      }`}
                    >
                      {isCompleted ? '✓' : idx + 1}
                    </div>
                    <span 
                      className={`text-[10px] font-sans font-semibold tracking-wide uppercase mt-2 hidden sm:block ${
                        isActive ? 'text-gold' : isCompleted ? 'text-slate-200' : 'text-slate-500'
                      }`}
                    >
                      {step}
                    </span>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Step Body Content */}
        <div className="flex-1 overflow-y-auto pr-1 py-1 font-sans text-slate-200">
          {children}
        </div>

        {/* Footer Actions */}
        {footer && (
          <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end gap-3 font-sans">
            {footer}
          </div>
        )}
      </div>
    </div>
  );
}
