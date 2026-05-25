import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, AlertTriangle, CreditCard, FileText, 
  ShoppingBag, Sparkles, TrendingUp, Calendar, Heart 
} from 'lucide-react';
import { formatCurrency, getDaysRemaining } from '../../utils/helpers';
import StatusBadge from '../common/StatusBadge';

export default function CustDashboard({ setCurrentTab }) {
  const { currentUser } = useAuth();
  const { state } = useApp();
  const { userPolicies, claims, payments } = state;

  // Filter items matching current user
  const myPolicies = userPolicies.filter(p => p.userId === currentUser.id);
  const myClaims = claims.filter(c => c.userId === currentUser.id);
  const myActivePolicies = myPolicies.filter(p => p.status === 'Active');

  // Metrics
  const activeCount = myActivePolicies.length;
  const totalPremium = myPolicies.reduce((acc, p) => acc + p.premiumAmount, 0);

  // Find next due date from active policies
  const upcomingPremiums = myActivePolicies.map(p => {
    // Premium is typically due at the end of the year or standard due date
    const daysRemaining = getDaysRemaining(p.endDate);
    return {
      policyNo: p.policyNo,
      name: p.productId,
      endDate: p.endDate,
      premium: p.premiumAmount,
      daysRemaining
    };
  }).filter(p => p.daysRemaining <= 30).sort((a, b) => a.daysRemaining - b.daysRemaining);

  // Next due date text helper
  const nextDueDate = myActivePolicies.length > 0
    ? myActivePolicies.sort((a, b) => new Date(a.endDate) - new Date(b.endDate))[0].endDate
    : 'No outstanding bills';

  return (
    <div className="space-y-8 font-sans">
      {/* 1. Welcome banner */}
      <div className="relative glass bg-gradient-to-r from-navy via-[#0c244d] to-navy border border-slate-700/60 p-6 sm:p-8 rounded-3xl overflow-hidden flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        {/* Glow effect */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-gold/5 rounded-full filter blur-3xl animate-pulse-slow"></div>

        <div>
          <div className="flex items-center gap-2 mb-2 text-gold">
            <Sparkles className="w-5 h-5" />
            <span className="text-[10px] uppercase font-bold tracking-widest font-sans">AuraTrust Elite Access</span>
          </div>
          <h2 className="text-3xl font-bold font-serif text-white tracking-wide">
            Welcome back, <span className="bg-gradient-to-r from-gold via-gold-light to-gold text-transparent bg-clip-text font-serif">{currentUser.name}</span>
          </h2>
          <p className="text-slate-300 text-xs sm:text-sm max-w-md mt-1 leading-relaxed">
            Your private safeguard and assets vault remains secure. Check your coverage updates below.
          </p>
        </div>

        <div className="flex gap-2 bg-navy-dark/45 border border-slate-800/80 px-4 py-3 rounded-2xl shrink-0">
          <div className="text-center">
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">KYC Trust Tier</span>
            <span className={`text-xs font-bold ${currentUser.kycStatus === 'Approved' ? 'text-emerald-400' : 'text-amber-400'}`}>
              {currentUser.kycStatus}
            </span>
          </div>
        </div>
      </div>

      {/* 2. Policy Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {/* Total Active Safeguards */}
        <div className="glass p-6 rounded-2xl flex items-center justify-between group border border-slate-700/40">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Active Safeguards</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{activeCount} Policies</h3>
          </div>
          <div className="p-3.5 bg-navy border border-slate-800 rounded-xl text-gold group-hover:scale-115 transition-all">
            <ShieldCheck className="w-6 h-6 animate-pulse" />
          </div>
        </div>

        {/* Annual Premium Outlay */}
        <div className="glass p-6 rounded-2xl flex items-center justify-between group border border-slate-700/40">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Annual Premium Commitment</p>
            <h3 className="text-3xl font-bold text-white tracking-tight">{formatCurrency(totalPremium)}</h3>
          </div>
          <div className="p-3.5 bg-navy border border-slate-800 rounded-xl text-gold group-hover:scale-115 transition-all">
            <TrendingUp className="w-6 h-6" />
          </div>
        </div>

        {/* Next Due Milestone */}
        <div className="glass p-6 rounded-2xl flex items-center justify-between group border border-slate-700/40">
          <div>
            <p className="text-slate-400 text-xs font-bold uppercase tracking-wider mb-1">Next Expiry Milestone</p>
            <h3 className="text-2xl font-bold text-white tracking-tight">{nextDueDate !== 'No outstanding bills' ? new Date(nextDueDate).toLocaleDateString([], {month:'short', day:'numeric', year:'numeric'}) : nextDueDate}</h3>
          </div>
          <div className="p-3.5 bg-navy border border-slate-800 rounded-xl text-gold group-hover:scale-115 transition-all">
            <Calendar className="w-6 h-6" />
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Side: Reminders + Recent Claims */}
        <div className="lg:col-span-2 space-y-6">
          {/* Reminders section */}
          <div className="glass p-6 rounded-2xl border border-slate-700/40">
            <h3 className="text-lg font-bold font-serif text-white mb-4 border-b border-slate-800 pb-2">Upcoming Premium Reminders</h3>
            {upcomingPremiums.length > 0 ? (
              <div className="space-y-4">
                {upcomingPremiums.map((p, idx) => (
                  <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-4 bg-amber-500/5 border border-amber-500/20 rounded-xl gap-3">
                    <div className="flex gap-3 items-center">
                      <div className="p-2 bg-amber-500/10 border border-amber-500/30 text-amber-500 rounded-lg shrink-0">
                        <AlertTriangle className="w-5 h-5" />
                      </div>
                      <div>
                        <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Premium Installment Due</h4>
                        <p className="text-xs text-slate-400 mt-0.5">Policy ID: {p.policyNo}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-4 w-full sm:w-auto justify-between">
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">Premium Due</span>
                        <span className="text-sm font-bold text-amber-400">{formatCurrency(p.premium)}</span>
                      </div>
                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 uppercase font-semibold block">Days Remaining</span>
                        <span className="text-xs font-bold bg-amber-500 text-navy px-2 py-0.5 rounded-md">
                          {p.daysRemaining} days left
                        </span>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-slate-500 text-xs sm:text-sm">
                🎉 Excellent! No premium payments due within the next 30 days.
              </div>
            )}
          </div>

          {/* Recent Claims section */}
          <div className="glass p-6 rounded-2xl border border-slate-700/40">
            <h3 className="text-lg font-bold font-serif text-white mb-4 border-b border-slate-800 pb-2">Recent Claims Registry</h3>
            {myClaims.length > 0 ? (
              <div className="space-y-3.5">
                {myClaims.slice(0, 3).map((claim, idx) => (
                  <div key={idx} className="flex justify-between items-center p-3.5 bg-[#050D1C]/20 border border-slate-800 rounded-xl hover:border-slate-700 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <h4 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">{claim.incidentType}</h4>
                        <StatusBadge status={claim.status} />
                      </div>
                      <p className="text-[10px] text-slate-500 mt-1 font-mono">Claim ID: {claim.claimId} | Policy: {claim.policyNo}</p>
                    </div>
                    <div className="text-right">
                      <span className="text-xs text-slate-400 font-sans block uppercase tracking-wider">Asserted Payout</span>
                      <span className="text-sm font-bold text-white">{formatCurrency(claim.amount)}</span>
                    </div>
                  </div>
                ))}
              </div>
            ) : (
              <div className="py-8 text-center text-slate-500 text-xs sm:text-sm">
                No active claims filed under this account profile.
              </div>
            )}
          </div>
        </div>

        {/* Right Side: Quick Action Panel */}
        <div className="space-y-6">
          <div className="glass p-6 rounded-2xl border border-slate-700/40 flex flex-col justify-between h-full">
            <div>
              <h3 className="text-lg font-bold font-serif text-white mb-4 border-b border-slate-800 pb-2">Quick Escrow Actions</h3>
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-6 font-sans">
                Trigger secure asset operations instantly with our unified premium desk.
              </p>
            </div>
            
            <div className="space-y-3">
              <button
                onClick={() => setCurrentTab('buy-compare')}
                className="w-full flex items-center justify-between p-4 bg-navy hover:bg-[#1B315B] text-slate-200 hover:text-white rounded-xl border border-slate-700/60 hover:border-gold/50 transition-all font-sans group"
              >
                <div className="flex items-center gap-3">
                  <ShoppingBag className="w-5 h-5 text-gold" />
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Buy New Protection</span>
                </div>
                <span className="text-xs text-gold font-bold group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => setCurrentTab('claims')}
                className="w-full flex items-center justify-between p-4 bg-navy hover:bg-[#1B315B] text-slate-200 hover:text-white rounded-xl border border-slate-700/60 hover:border-gold/50 transition-all font-sans group"
              >
                <div className="flex items-center gap-3">
                  <FileText className="w-5 h-5 text-gold" />
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Assert New Claim</span>
                </div>
                <span className="text-xs text-gold font-bold group-hover:translate-x-1 transition-transform">→</span>
              </button>

              <button
                onClick={() => setCurrentTab('pay-premium')}
                className="w-full flex items-center justify-between p-4 bg-navy hover:bg-[#1B315B] text-slate-200 hover:text-white rounded-xl border border-slate-700/60 hover:border-gold/50 transition-all font-sans group"
              >
                <div className="flex items-center gap-3">
                  <CreditCard className="w-5 h-5 text-gold" />
                  <span className="text-xs sm:text-sm font-semibold uppercase tracking-wider">Settle Premium due</span>
                </div>
                <span className="text-xs text-gold font-bold group-hover:translate-x-1 transition-transform">→</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
