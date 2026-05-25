import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, ShieldCheck, Printer, Check, X, 
  Sparkles, DollarSign, BarChart3, Users, Clock 
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';

export default function AdminReports() {
  const { state } = useApp();
  const { users } = useAuth();
  const { userPolicies, claims, payments, products } = state;

  const [activePrintReport, setActivePrintReport] = useState(null); // report structure for window.print modal

  const totalCollected = payments.reduce((acc, p) => p.status === 'Success' ? acc + p.amount : acc, 0);
  const customers = users.filter(u => u.role === 'customer');

  const handlePrint = () => {
    window.print();
  };

  const systemReports = [
    {
      id: "fin-perf",
      title: "Consolidated Fiscal Performance Report",
      description: "Comprehensive analytical audit representing premium gross collections, cash flow streams, and escrow margins.",
      icon: DollarSign,
      metrics: [
        { label: "Consolidated Gross Collections", value: formatCurrency(totalCollected) },
        { label: "Quarterly Collections Estimate", value: formatCurrency(Math.round(totalCollected * 0.75)) },
        { label: "Net Active Coverage commitments", value: formatCurrency(userPolicies.reduce((acc, p) => p.status === 'Active' ? acc + p.customizedCoverage : acc, 0)) },
        { label: "Average Policy Outlay", value: formatCurrency(userPolicies.length > 0 ? Math.round(totalCollected / userPolicies.length) : 0) }
      ],
      comment: "AuraTrust liquidity coefficients remain extremely sound. Escrow parameters are fully hedged against secondary claims triggers."
    },
    {
      id: "claim-audit",
      title: "Claims Assessment & Ratios Report",
      description: "Chronological operational audit outlining claims success rates, pending queue volumes, and payout velocities.",
      icon: BarChart3,
      metrics: [
        { label: "Total Assertions Filed", value: `${claims.length} Claims` },
        { label: "Authorized Approved Payouts", value: `${claims.filter(c => c.status === 'Approved').length} Claims` },
        { label: "Pending Assessment Queue", value: `${claims.filter(c => c.status === 'Submitted' || c.status === 'Under Review').length} Claims` },
        { label: "Average Approved Payout", value: formatCurrency(claims.filter(c => c.status === 'Approved').length > 0 ? Math.round(claims.filter(c => c.status === 'Approved').reduce((acc, c) => acc + c.amount, 0) / claims.filter(c => c.status === 'Approved').length) : 0) }
      ],
      comment: "Filing assertion volumes are in line with forecast parameters. Operational review velocity averages <2 hours per file."
    },
    {
      id: "client-doss",
      title: "Client Demographics & Trust Report",
      description: "Dossier auditing customer registry listings, KYC validations, active account indexes, and active session ratios.",
      icon: Users,
      metrics: [
        { label: "Active Member Registry", value: `${customers.length} Clients` },
        { label: "KYC Verified accounts", value: `${customers.filter(u => u.kycStatus === 'Approved').length} Clients` },
        { label: "Active Protection Contracts", value: `${userPolicies.filter(p => p.status === 'Active').length} Policies` },
        { label: "Registry Deactivation ratio", value: `${Math.round((customers.filter(u => !u.active).length / (customers.length || 1)) * 100)}%` }
      ],
      comment: "All customer accounts are validated under our strict KYC trust policies. Database files are fully synchronized."
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold font-serif text-white tracking-wide">Audit & System Reports</h3>
        <p className="text-slate-400 text-xs sm:text-sm">Access authenticated, double-border printable reports representing fiscal operations, claims indexes, and member metrics.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {systemReports.map((report) => {
          const Icon = report.icon;
          return (
            <div key={report.id} className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-between h-full hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(245,166,35,0.03)] transition-all duration-300">
              <div>
                <div className="p-3 bg-navy border border-slate-800 rounded-xl text-gold shrink-0 inline-block mb-4">
                  <Icon className="w-6 h-6" />
                </div>
                <h4 className="text-lg font-bold font-serif text-white leading-snug mb-2">{report.title}</h4>
                <p className="text-xs text-slate-400 leading-relaxed font-sans mb-6">{report.description}</p>
              </div>

              <button
                onClick={() => setActivePrintReport(report)}
                className="w-full py-2.5 bg-navy hover:bg-[#1B315B] border border-slate-700 hover:border-gold text-slate-300 hover:text-gold text-xs font-semibold uppercase tracking-wider rounded-xl transition-all flex items-center justify-center gap-2 focus:outline-none cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Audit Document
              </button>
            </div>
          );
        })}
      </div>

      {/* Printable Report Modal Layout */}
      {activePrintReport && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050D1C]/85 backdrop-blur-md" onClick={() => setActivePrintReport(null)}></div>
          
          <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700 rounded-2xl max-w-2xl w-full p-6 sm:p-10 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
            <button 
              onClick={() => setActivePrintReport(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-all no-print focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Printable Report Section */}
            <div id="print-section" className="flex-1 overflow-y-auto pr-1 py-4 font-sans text-slate-200">
              <div className="border-4 border-double border-gold/40 p-6 sm:p-8 rounded-xl space-y-6 bg-[#050D1C]/40 print-card">
                
                {/* Letterhead Logo Header */}
                <div className="flex flex-col items-center select-none text-center border-b border-slate-800/80 pb-4">
                  <div className="p-3 bg-gold/10 border border-gold/40 text-gold rounded-full mb-3 shrink-0 inline-block">
                    <ShieldCheck className="w-8 h-8" />
                  </div>
                  <h2 className="text-xl font-serif text-white tracking-widest uppercase">AuraTrust Safeguards Board</h2>
                  <span className="text-[10px] uppercase tracking-widest text-slate-500 font-bold block mt-1">Official Authenticated Audit Registry</span>
                </div>

                <div className="space-y-2">
                  <h3 className="text-lg font-serif font-bold text-white border-l-2 border-gold pl-2.5">{activePrintReport.title}</h3>
                  <p className="text-xs text-slate-400 font-sans leading-normal pl-3">
                    Document Registry Number: <span className="font-mono text-white font-bold uppercase">REP-{activePrintReport.id.toUpperCase()}-{Date.now().toString().slice(-6)}</span>
                  </p>
                </div>

                {/* Audit table metrics */}
                <div className="space-y-3 max-w-lg mx-auto bg-navy/60 p-4 border border-slate-800 rounded-xl">
                  {activePrintReport.metrics.map((m, idx) => (
                    <div key={idx} className="flex justify-between items-center text-xs sm:text-sm py-2 border-b border-slate-800/80 last:border-b-0">
                      <span className="text-slate-500 font-bold uppercase tracking-wider text-[10px]">{m.label}:</span>
                      <span className="text-white font-bold">{m.value}</span>
                    </div>
                  ))}
                </div>

                {/* Directive Note */}
                <div className="border-t border-slate-800/80 pt-4 text-left max-w-lg mx-auto">
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider block mb-1">Board Assessment Narrative:</span>
                  <p className="text-xs text-slate-300 leading-normal italic font-serif">
                    "{activePrintReport.comment}"
                  </p>
                </div>

                <div className="flex justify-between items-end pt-8 max-w-lg mx-auto text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <div>
                    <span className="block border-t border-slate-800/80 pt-1 text-center w-28">Auditor Seal</span>
                  </div>
                  <div>
                    <span>Registry Sync: {formatDate(new Date().toISOString().split('T')[0])}</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Print trigger footer */}
            <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end gap-3 no-print">
              <button
                onClick={() => setActivePrintReport(null)}
                className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
              >
                Close
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Audit Document
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
