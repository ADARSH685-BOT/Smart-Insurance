import React from 'react';
import { Shield, Activity, Heart, Car, Home, ArrowRight, CheckCircle2, AlertTriangle, RefreshCw } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import StatusBadge from './StatusBadge';

export default function PolicyCard({ 
  product, 
  userPolicy, 
  onBuyClick, 
  onRenewClick,
  compareMode = false,
  compareChecked = false,
  onCompareToggle
}) {
  
  // Decide which icon to show
  const getCategoryIcon = (category) => {
    switch (category.toLowerCase()) {
      case 'health':
        return <Activity className="w-6 h-6 text-emerald-400 animate-pulse" />;
      case 'life':
        return <Heart className="w-6 h-6 text-rose-400" />;
      case 'vehicle':
        return <Car className="w-6 h-6 text-sky-400" />;
      case 'home':
        return <Home className="w-6 h-6 text-gold" />;
      default:
        return <Shield className="w-6 h-6 text-slate-300" />;
    }
  };

  // Decide category gradient
  const getCategoryGradient = (category) => {
    switch (category.toLowerCase()) {
      case 'health':
        return 'from-emerald-500/10 to-transparent';
      case 'life':
        return 'from-rose-500/10 to-transparent';
      case 'vehicle':
        return 'from-sky-500/10 to-transparent';
      case 'home':
        return 'from-gold/10 to-transparent';
      default:
        return 'from-slate-700/10 to-transparent';
    }
  };

  const isPurchasedView = !!userPolicy;

  return (
    <div className="glass rounded-2xl relative overflow-hidden transition-all duration-300 hover:-translate-y-1.5 hover:border-gold/30 hover:shadow-[0_12px_40px_rgba(245,166,35,0.04)] flex flex-col justify-between group h-full">
      {/* Dynamic top gradient cover */}
      <div className={`absolute inset-x-0 top-0 h-24 bg-gradient-to-b ${getCategoryGradient(isPurchasedView ? product?.category || 'health' : product.category)} z-0`}></div>

      {/* Compare selection checkbox */}
      {!isPurchasedView && compareMode && (
        <label className="absolute top-4 right-4 z-10 flex items-center gap-1.5 bg-navy/80 px-2.5 py-1.5 rounded-lg border border-slate-700/50 cursor-pointer text-[10px] uppercase font-bold tracking-wider hover:border-gold/50 transition-all select-none">
          <input
            type="checkbox"
            checked={compareChecked}
            onChange={onCompareToggle}
            className="rounded border-slate-700 text-gold bg-navy focus:ring-0 focus:ring-offset-0 w-3.5 h-3.5 cursor-pointer accent-gold"
          />
          Compare
        </label>
      )}

      {/* Top Section */}
      <div className="p-6 relative z-10 flex-1 flex flex-col justify-between">
        <div>
          {/* Header row: Icon & Tag */}
          <div className="flex justify-between items-center mb-4">
            <div className="p-2.5 bg-navy/90 border border-slate-700/50 rounded-xl">
              {getCategoryIcon(isPurchasedView ? product?.category || 'health' : product.category)}
            </div>
            {isPurchasedView ? (
              <StatusBadge status={userPolicy.status} />
            ) : (
              <span className="text-[10px] font-bold uppercase tracking-wider text-gold px-2.5 py-1 rounded-md bg-gold/10 border border-gold/20 font-sans">
                {product.category}
              </span>
            )}
          </div>

          {/* Title */}
          <h3 className="text-xl font-bold text-white mb-2 font-serif group-hover:text-gold transition-colors duration-200">
            {isPurchasedView ? product?.name || 'AuraTrust Policy' : product.name}
          </h3>

          {/* Policy No (Purchased view only) */}
          {isPurchasedView && (
            <p className="text-xs font-mono text-slate-400 mb-4 bg-navy-light/30 border border-slate-800 px-2 py-1 rounded w-fit">
              ID: {userPolicy.policyNo}
            </p>
          )}

          {/* Description */}
          <p className="text-slate-300 text-xs sm:text-sm font-sans leading-relaxed mb-6">
            {isPurchasedView ? product?.description : product.description}
          </p>

          {/* Bullet points (Browse view only) */}
          {!isPurchasedView && product.features && (
            <ul className="space-y-2 mb-6 font-sans">
              {product.features.map((feat, idx) => (
                <li key={idx} className="flex gap-2 items-start text-xs text-slate-300">
                  <CheckCircle2 className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                  <span>{feat}</span>
                </li>
              ))}
            </ul>
          )}

          {/* Dates & Coverage (Purchased view only) */}
          {isPurchasedView && (
            <div className="grid grid-cols-2 gap-4 mb-6 border-t border-slate-800/60 pt-4 font-sans text-xs">
              <div>
                <span className="text-slate-400 block mb-0.5">Start Date</span>
                <span className="text-white font-medium">{formatDate(userPolicy.startDate)}</span>
              </div>
              <div>
                <span className="text-slate-400 block mb-0.5">Term Expiry</span>
                <span className="text-white font-medium">{formatDate(userPolicy.endDate)}</span>
              </div>
            </div>
          )}
        </div>

        {/* Pricing details */}
        <div className="border-t border-slate-800/60 pt-4 font-sans">
          <div className="flex justify-between items-end">
            <div>
              <span className="text-slate-400 text-xs block mb-0.5 uppercase tracking-wider font-semibold">Total Coverage</span>
              <span className="text-xl font-bold text-white tracking-tight">
                {formatCurrency(isPurchasedView ? userPolicy.customizedCoverage || userPolicy.coverageAmount : product.coverage)}
              </span>
            </div>
            <div className="text-right">
              <span className="text-slate-400 text-xs block mb-0.5 uppercase tracking-wider font-semibold">Annual Premium</span>
              <span className="text-sm font-bold text-gold">
                {formatCurrency(isPurchasedView ? userPolicy.premiumAmount : product.premium)}/yr
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Action Footer Button */}
      <div className="px-6 pb-6 pt-2 z-10">
        {isPurchasedView ? (
          userPolicy.status?.toLowerCase() === 'expired' ? (
            <button
              onClick={() => onRenewClick(userPolicy)}
              className="w-full flex items-center justify-center gap-2 py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_-3px_rgba(245,166,35,0.4)]"
            >
              <RefreshCw className="w-4 h-4 animate-spin" style={{ animationDuration: '6s' }} />
              Renew Protection Plan
            </button>
          ) : (
            <div className="w-full flex items-center justify-center gap-2 py-2.5 bg-navy border border-slate-700/60 text-slate-300 rounded-xl text-xs font-semibold uppercase tracking-wider">
              <CheckCircle2 className="w-4 h-4 text-emerald-400" />
              Active Safeguard
            </div>
          )
        ) : (
          <button
            onClick={() => onBuyClick(product)}
            className="w-full flex items-center justify-center gap-1.5 py-3 border border-gold hover:bg-gold hover:text-navy text-gold font-bold rounded-xl text-sm transition-all duration-300 group-hover:shadow-[0_0_15px_-3px_rgba(245,166,35,0.3)]"
          >
            Buy Protection Plan
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
          </button>
        )}
      </div>
    </div>
  );
}
