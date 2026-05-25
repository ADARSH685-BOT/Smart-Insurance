import React from 'react';
import { CheckCircle2, Search, FileText, XCircle, Clock } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

export default function ClaimTimeline({ timeline = [], currentStatus = '' }) {
  
  // Custom status configuration
  const getStatusIcon = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return <FileText className="w-5 h-5 text-indigo-400" />;
      case 'under review':
        return <Search className="w-5 h-5 text-amber-400" />;
      case 'approved':
      case 'settled':
        return <CheckCircle2 className="w-5 h-5 text-emerald-400" />;
      case 'rejected':
        return <XCircle className="w-5 h-5 text-rose-400" />;
      default:
        return <Clock className="w-5 h-5 text-slate-400" />;
    }
  };

  const getStatusBg = (status) => {
    switch (status.toLowerCase()) {
      case 'submitted':
        return 'bg-indigo-500/10 border-indigo-500/30';
      case 'under review':
        return 'bg-amber-500/10 border-amber-500/30';
      case 'approved':
      case 'settled':
        return 'bg-emerald-500/10 border-emerald-500/30';
      case 'rejected':
        return 'bg-rose-500/10 border-rose-500/30';
      default:
        return 'bg-slate-700/10 border-slate-700/30';
    }
  };

  return (
    <div className="w-full font-sans text-slate-200 py-4">
      <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-6 border-b border-slate-800 pb-2">Claim Lifecycle Tracker</h4>
      
      <div className="relative border-l border-slate-700/80 ml-4 pl-8 space-y-6">
        {timeline.map((event, index) => {
          const isLast = index === timeline.length - 1;
          const statusIcon = getStatusIcon(event.status);
          const statusBg = getStatusBg(event.status);

          return (
            <div key={index} className="relative">
              {/* timeline node icon wrapper */}
              <span className={`absolute -left-[53px] top-0 p-2.5 rounded-xl border glass flex items-center justify-center ${statusBg} ${
                isLast ? 'shadow-[0_0_15px_rgba(245,166,35,0.15)] ring-1 ring-gold/20' : ''
              }`}>
                {statusIcon}
              </span>

              {/* timeline body */}
              <div className="glass p-4 rounded-xl border border-slate-700/50">
                <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-1 mb-2">
                  <h5 className="font-bold text-white text-sm font-sans tracking-wide uppercase">{event.status}</h5>
                  <span className="text-slate-400 text-xs font-semibold">{formatDate(event.date)}</span>
                </div>
                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">{event.comment}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
