import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { 
  ShieldCheck, FileText, Printer, CheckCircle, 
  HelpCircle, Calendar, RefreshCw, X, Download 
} from 'lucide-react';
import { formatCurrency, formatDate, generateTransactionNumber } from '../../utils/helpers';
import PolicyCard from '../common/PolicyCard';
import StepperModal from '../common/StepperModal';

export default function CustPolicies() {
  const { currentUser } = useAuth();
  const { state, dispatch, showToast } = useApp();
  const { userPolicies, products } = state;

  const [activeFilter, setActiveFilter] = useState('All');
  
  // Printable certificate modal
  const [printPolicy, setPrintPolicy] = useState(null);

  // Renew state
  const [renewPolicy, setRenewPolicy] = useState(null);
  const [renewStep, setRenewStep] = useState(0); // 0: Review & Pay, 1: Success

  // Retrieve user's policies
  const myPolicies = userPolicies.filter(p => p.userId === currentUser.id);

  // Filter policies based on tag
  const filteredPolicies = myPolicies.filter(p => {
    if (activeFilter === 'All') return true;
    return p.status?.toLowerCase() === activeFilter.toLowerCase();
  });

  const filters = ['All', 'Active', 'Expired', 'Pending'];

  // Handle PDF Certificate print
  const handlePrint = () => {
    window.print();
  };

  // Handle Renew submit
  const handleRenewSubmit = () => {
    const today = new Date().toISOString().split('T')[0];
    const newExpiry = new Date();
    newExpiry.setFullYear(newExpiry.getFullYear() + 1);
    const newExpiryStr = newExpiry.toISOString().split('T')[0];

    const prod = products.find(p => p.id === renewPolicy.productId);
    const txnId = generateTransactionNumber();

    // 1. Dispatch Renew Action
    dispatch({
      type: 'RENEW_POLICY',
      payload: {
        policyNo: renewPolicy.policyNo,
        startDate: today,
        endDate: newExpiryStr,
        notification: {
          id: `notif-${Date.now()}`,
          userId: currentUser.id,
          title: "Safeguard Renewed Successfully",
          message: `Your premium protection contract ${prod?.name || ''} (ID: ${renewPolicy.policyNo}) is fully extended for another 12 months.`,
          date: today,
          read: false,
          type: "payment"
        }
      }
    });

    // 2. Dispatch Payment Transaction Action
    dispatch({
      type: 'PAY_PREMIUM',
      payload: {
        policyNo: renewPolicy.policyNo,
        payment: {
          transactionId: txnId,
          userId: currentUser.id,
          policyNo: renewPolicy.policyNo,
          policyName: prod?.name || "Renewed Safeguard",
          amount: renewPolicy.premiumAmount,
          date: today,
          mode: 'Card',
          status: 'Success'
        },
        notification: {
          id: `notif-txn-${Date.now()}`,
          userId: currentUser.id,
          title: "Premium Transaction Success",
          message: `Payment of ${formatCurrency(renewPolicy.premiumAmount)} for policy renewal processed. Ledger ID: ${txnId}`,
          date: today,
          read: false,
          type: "payment"
        }
      }
    });

    showToast("Policy Protection successfully renewed!", "success");
    setRenewStep(1);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Filters & Actions */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div className="flex gap-2">
          {filters.map((f, idx) => (
            <button
              key={idx}
              onClick={() => setActiveFilter(f)}
              className={`px-4 py-1.5 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
                activeFilter === f
                  ? 'bg-gold text-navy font-bold border border-gold-light'
                  : 'bg-navy border border-slate-700/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {f}
            </button>
          ))}
        </div>
      </div>

      {/* Grid List of policies */}
      {filteredPolicies.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredPolicies.map((up) => {
            const prod = products.find(p => p.id === up.productId);
            
            return (
              <div key={up.policyNo} className="relative flex flex-col justify-between h-full group">
                <PolicyCard
                  product={prod || { name: 'AuraTrust policy', category: 'health', description: 'Wealth cover' }}
                  userPolicy={up}
                  onRenewClick={(policy) => {
                    setRenewPolicy(policy);
                    setRenewStep(0);
                  }}
                />
                
                {/* PDF printable certificate anchor */}
                <button
                  onClick={() => setPrintPolicy({ up, prod })}
                  className="absolute top-4 right-4 z-20 flex items-center gap-1 bg-navy/85 border border-slate-700 hover:border-gold px-2.5 py-1.5 rounded-lg text-[10px] uppercase font-bold tracking-wider hover:text-gold transition-all text-slate-300 cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  Certificate
                </button>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass p-12 text-center text-slate-500 rounded-2xl border border-slate-800">
          No policies match the selected status filter.
        </div>
      )}

      {/* Printable Certificate Modal */}
      {printPolicy && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050D1C]/85 backdrop-blur-md" onClick={() => setPrintPolicy(null)}></div>
          
          <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700 rounded-2xl max-w-xl w-full p-6 sm:p-10 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
            <button 
              onClick={() => setPrintPolicy(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-all no-print"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Printable Certificate Container */}
            <div id="print-section" className="flex-1 overflow-y-auto pr-1 py-4 font-sans text-slate-200">
              <div className="border-4 border-double border-gold/40 p-6 sm:p-8 rounded-xl text-center space-y-6 bg-[#050D1C]/40 print-card">
                {/* Seal Header */}
                <div className="flex flex-col items-center select-none">
                  <div className="p-3 bg-gold/10 border border-gold/40 text-gold rounded-full mb-3 shrink-0 inline-block">
                    <ShieldCheck className="w-10 h-10" />
                  </div>
                  <h2 className="text-2xl font-serif text-white tracking-widest uppercase">Certificate of Protection</h2>
                  <span className="text-[10px] uppercase tracking-widest text-gold font-bold block mt-1">AuraTrust wealth trust vault</span>
                </div>

                <p className="text-slate-300 text-xs sm:text-sm leading-relaxed max-w-md mx-auto italic font-serif">
                  "This serves to formally certify that premium safeguards and asset coverage parameters have been officially established and locked under our escrow guarantees."
                </p>

                {/* Grid details */}
                <div className="grid grid-cols-2 gap-4 border-t border-b border-slate-800/80 py-6 text-left text-xs sm:text-sm font-sans max-w-md mx-auto">
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Contract ID</span>
                    <span className="text-white font-mono font-bold tracking-wider">{printPolicy.up.policyNo}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Safeguard Plan</span>
                    <span className="text-white font-bold truncate block">{printPolicy.prod?.name}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Coverage Lock</span>
                    <span className="text-white font-bold">{formatCurrency(printPolicy.up.customizedCoverage || printPolicy.up.coverageAmount)}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Premium Outlay</span>
                    <span className="text-gold font-bold">{formatCurrency(printPolicy.up.premiumAmount)}/yr</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Start Date</span>
                    <span className="text-white font-medium">{formatDate(printPolicy.up.startDate)}</span>
                  </div>
                  <div>
                    <span className="text-slate-500 font-semibold uppercase block text-[9px] tracking-wider">Expiry Date</span>
                    <span className="text-white font-medium">{formatDate(printPolicy.up.endDate)}</span>
                  </div>
                </div>

                <div className="flex flex-col items-center">
                  <div className="w-32 h-0.5 bg-slate-800/60 my-2"></div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wider">Authenticated Digital Seal</span>
                </div>
              </div>
            </div>

            {/* Print trigger footer */}
            <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end gap-3 no-print">
              <button
                onClick={() => setPrintPolicy(null)}
                className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
              >
                Close
              </button>
              <button
                onClick={handlePrint}
                className="px-5 py-2 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-2 cursor-pointer"
              >
                <Printer className="w-4 h-4" />
                Print Certificate
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Renew Stepper Modal */}
      {renewPolicy && (
        <StepperModal
          isOpen={!!renewPolicy}
          onClose={() => setRenewPolicy(null)}
          title={`Renew Asset Protection Contract: ${renewPolicy.policyNo}`}
          steps={['Settle Premium', 'Contract Active']}
          currentStep={renewStep}
        >
          {renewStep === 0 && (
            <div className="space-y-6 font-sans">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Confirm premium renewal details. Extending your coverage restarts protection terms immediately.
              </p>

              <div className="bg-navy p-5 rounded-2xl border border-slate-800 text-xs sm:text-sm space-y-4">
                <div className="flex justify-between items-center pb-3 border-b border-slate-800/60">
                  <span className="text-slate-500 font-bold uppercase tracking-wider">Contract ID:</span>
                  <span className="text-white font-mono font-bold tracking-wider">{renewPolicy.policyNo}</span>
                </div>
                <div className="flex justify-between items-center py-1">
                  <span className="text-slate-500 font-bold uppercase tracking-wider">Extended Coverage:</span>
                  <span className="text-white font-bold">{formatCurrency(renewPolicy.customizedCoverage || renewPolicy.coverageAmount)}</span>
                </div>
                <div className="flex justify-between items-center pt-3 border-t border-slate-800/60 text-base">
                  <span className="text-slate-400 font-serif font-bold uppercase tracking-wider">Annual Renewal Premium:</span>
                  <span className="text-gold font-bold font-sans">{formatCurrency(renewPolicy.premiumAmount)}/yr</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6">
                <button
                  onClick={() => setRenewPolicy(null)}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
                >
                  Cancel
                </button>
                <button
                  onClick={handleRenewSubmit}
                  className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.4)]"
                >
                  Settle & Re-activate
                </button>
              </div>
            </div>
          )}

          {renewStep === 1 && (
            <div className="flex flex-col items-center justify-center text-center py-10 font-sans">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Protection Re-activated</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6">
                Your contract is active and fully guaranteed. Safeguard parameters have been successfully synchronized.
              </p>

              <button
                onClick={() => setRenewPolicy(null)}
                className="px-6 py-2.5 bg-gold text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)] uppercase tracking-wider"
              >
                Return to Portal
              </button>
            </div>
          )}
        </StepperModal>
      )}
    </div>
  );
}
