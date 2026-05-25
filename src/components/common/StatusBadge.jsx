import React from 'react';

export default function StatusBadge({ status }) {
  let badgeStyle = "bg-slate-500/10 border-slate-500/20 text-slate-300";

  const lower = status?.toLowerCase() || '';

  if (lower === 'active' || lower === 'approved' || lower === 'success') {
    badgeStyle = "bg-emerald-500/10 border-emerald-500/20 text-emerald-400 shadow-[0_0_12px_-3px_rgba(16,185,129,0.2)]";
  } else if (lower === 'expired' || lower === 'rejected' || lower === 'failed') {
    badgeStyle = "bg-rose-500/10 border-rose-500/20 text-rose-400 shadow-[0_0_12px_-3px_rgba(244,63,94,0.2)]";
  } else if (lower === 'pending' || lower === 'under review' || lower === 'submitted') {
    badgeStyle = "bg-amber-500/10 border-amber-500/20 text-amber-400 shadow-[0_0_12px_-3px_rgba(245,158,11,0.2)]";
  } else if (lower === 'kyc pending' || lower === 'action required') {
    badgeStyle = "bg-indigo-500/10 border-indigo-500/20 text-indigo-400 shadow-[0_0_12px_-3px_rgba(99,102,241,0.2)]";
  }

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-sans font-semibold tracking-wide border ${badgeStyle}`}>
      <span className="w-1.5 h-1.5 rounded-full mr-1.5 bg-current animate-pulse"></span>
      {status}
    </span>
  );
}
