import React from 'react';
import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export default function KPICard({ title, value, icon: Icon, trend, trendType, description }) {
  const isPositive = trendType === 'positive';
  const isNegative = trendType === 'negative';

  return (
    <div className="glass p-6 rounded-2xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:border-gold/30 hover:shadow-[0_8px_30px_rgb(245,166,35,0.05)] flex flex-col justify-between group">
      {/* Accent glow on hover */}
      <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-gradient-to-tr from-gold/10 to-transparent rounded-full filter blur-xl group-hover:scale-150 transition-all duration-500"></div>

      <div className="flex justify-between items-start">
        <div>
          <p className="text-slate-400 text-xs font-semibold uppercase tracking-wider mb-2 font-sans">{title}</p>
          <h3 className="text-3xl font-bold font-sans tracking-tight text-white mb-1">{value}</h3>
        </div>
        <div className="p-3 bg-navy border border-slate-700/50 rounded-xl group-hover:border-gold/40 text-gold transition-colors duration-300">
          <Icon className="w-6 h-6" />
        </div>
      </div>

      <div className="mt-4 flex items-center justify-between">
        {trend && (
          <div className="flex items-center gap-1 text-xs font-semibold">
            {isPositive && (
              <span className="flex items-center gap-0.5 text-emerald-400 bg-emerald-500/10 px-2 py-0.5 rounded-md">
                <ArrowUpRight className="w-3.5 h-3.5" />
                {trend}
              </span>
            )}
            {isNegative && (
              <span className="flex items-center gap-0.5 text-rose-400 bg-rose-500/10 px-2 py-0.5 rounded-md">
                <ArrowDownRight className="w-3.5 h-3.5" />
                {trend}
              </span>
            )}
          </div>
        )}
        <p className="text-slate-400 text-xs font-medium font-sans">{description}</p>
      </div>
    </div>
  );
}
