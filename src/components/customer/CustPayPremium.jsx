import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { CreditCard, Calendar, Download, ShieldCheck, CheckCircle2, DollarSign } from 'lucide-react';
import { formatCurrency, formatDate, generateTransactionNumber } from '../../utils/helpers';
import DataTable from '../common/DataTable';
import StepperModal from '../common/StepperModal';
import PaymentModal from '../common/PaymentModal';

export default function CustPayPremium() {
  const { currentUser } = useAuth();
  const { state, dispatch, showToast } = useApp();
  const { userPolicies, payments, products } = state;

  const [activeTab, setActiveTab] = useState('due'); // 'due' or 'history'
  
  // Pay state
  const [selectedPayBill, setSelectedPayBill] = useState(null);
  const [payStep, setPayStep] = useState(0); // 0: billing checkout, 1: success

  const myPolicies = userPolicies.filter(p => p.userId === currentUser.id && p.status === 'Active');
  const myPayments = payments.filter(p => p.userId === currentUser.id);

  // Generate simulated due items from active policies
  // To keep it fully functional, we treat all user's active policies as having simulated monthly or annual premium installments due if not already paid
  const myDuePremiums = myPolicies.map(p => {
    const prod = products.find(prod => prod.id === p.productId);
    
    // Check if this policy has any recent premium payment this month
    const hasPaid = myPayments.some(pay => pay.policyNo === p.policyNo && new Date(pay.date).getMonth() === new Date().getMonth());
    
    if (hasPaid) return null;

    return {
      policyNo: p.policyNo,
      policyName: prod?.name || "Premium Protection Plan",
      amount: Math.round(p.premiumAmount / 4), // Quarterly premium installment
      dueDate: p.endDate, // Due date mapped to contract lifecycle
      status: 'Outstanding'
    };
  }).filter(Boolean);

  const handlePaymentSuccess = (paymentMode) => {
    const txnId = generateTransactionNumber();
    const today = new Date().toISOString().split('T')[0];

    // 1. Dispatch Payment Transaction
    dispatch({
      type: 'PAY_PREMIUM',
      payload: {
        policyNo: selectedPayBill.policyNo,
        payment: {
          transactionId: txnId,
          userId: currentUser.id,
          policyNo: selectedPayBill.policyNo,
          policyName: selectedPayBill.policyName,
          amount: selectedPayBill.amount,
          date: today,
          mode: paymentMode === 'card' ? 'Card' : paymentMode === 'upi' ? 'UPI' : 'Netbanking',
          status: 'Success'
        },
        notification: {
          id: `notif-txn-${Date.now()}`,
          userId: currentUser.id,
          title: "Installment Processed",
          message: `Premium installment of ${formatCurrency(selectedPayBill.amount)} for policy ${selectedPayBill.policyName} settled. Transaction ID: ${txnId}`,
          date: today,
          read: false,
          type: "payment"
        }
      }
    });

    showToast("Premium installment paid successfully!", "success");
    setPayStep(1);
  };

  // Columns for History DataTable
  const columns = [
    { header: "Transaction ID", key: "transactionId", sortable: true, render: (row) => <span className="font-mono text-slate-300 font-bold tracking-wider">{row.transactionId}</span> },
    { header: "Safeguard Plan", key: "policyName", sortable: true },
    { header: "Premium Settled", key: "amount", sortable: true, render: (row) => <span className="text-white font-bold">{formatCurrency(row.amount)}</span> },
    { header: "Payment Mode", key: "mode", sortable: true },
    { header: "Date Settled", key: "date", sortable: true, render: (row) => formatDate(row.date) },
    { 
      header: "Receipt", 
      key: "actions", 
      render: (row) => (
        <button
          onClick={() => showToast(`Receipt downloaded: ${row.transactionId}.pdf`, "success")}
          className="p-2 border border-slate-700 hover:border-gold text-slate-300 hover:text-gold rounded-lg transition-all flex items-center gap-1.5 focus:outline-none"
        >
          <Download className="w-3.5 h-3.5" />
          Receipt
        </button>
      ) 
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Sub tabs */}
      <div className="flex border-b border-slate-800 pb-4 justify-between items-center">
        <div className="flex gap-2">
          <button
            onClick={() => setActiveTab('due')}
            className={`px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
              activeTab === 'due'
                ? 'bg-gold text-navy font-bold shadow-[0_4px_15px_rgba(245,166,35,0.25)] border border-gold-light'
                : 'bg-navy border border-slate-700/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            Outstanding Premiums
          </button>
          <button
            onClick={() => setActiveTab('history')}
            className={`px-5 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
              activeTab === 'history'
                ? 'bg-gold text-navy font-bold shadow-[0_4px_15px_rgba(245,166,35,0.25)] border border-gold-light'
                : 'bg-navy border border-slate-700/60 text-slate-400 hover:text-slate-200'
            }`}
          >
            Premium Ledger History
          </button>
        </div>
      </div>

      {activeTab === 'due' && (
        myDuePremiums.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-fade-in">
            {myDuePremiums.map((bill, idx) => (
              <div key={idx} className="glass p-6 rounded-2xl border border-slate-700/50 flex flex-col justify-between h-full hover:border-gold/30 transition-all duration-300">
                <div>
                  <div className="flex justify-between items-start mb-4">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-amber-400 px-2 py-0.5 border border-amber-500/20 bg-amber-500/10 rounded-md">
                      {bill.status}
                    </span>
                    <span className="text-[10px] font-mono text-slate-500">Contract ID: {bill.policyNo}</span>
                  </div>

                  <h3 className="text-xl font-bold font-serif text-white mb-2">{bill.policyName}</h3>
                  <p className="text-slate-400 text-xs sm:text-sm font-sans mb-4">
                    Secured Protection installment billing. Pay before termination deadline to secure coverage benefits.
                  </p>
                </div>

                <div className="border-t border-slate-800/80 pt-4 flex justify-between items-end">
                  <div>
                    <span className="text-slate-500 text-xs block mb-0.5 uppercase tracking-wider font-semibold">Installment Balance</span>
                    <span className="text-2xl font-bold text-white tracking-tight">{formatCurrency(bill.amount)}</span>
                  </div>
                  
                  <button
                    onClick={() => {
                      setSelectedPayBill(bill);
                      setPayStep(0);
                    }}
                    className="px-5 py-2.5 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1 cursor-pointer"
                  >
                    <CreditCard className="w-4 h-4" />
                    Pay Installment
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="glass p-12 text-center text-slate-500 rounded-2xl border border-slate-800">
            🎉 Brilliant! All your active protection plan premiums are settled up to date.
          </div>
        )
      )}

      {activeTab === 'history' && (
        <div className="animate-fade-in">
          <DataTable
            columns={columns}
            data={myPayments}
            searchField="policyName"
            searchPlaceholder="Search by safeguard name..."
            pageSize={6}
          />
        </div>
      )}

      {/* Pay Premium Stepper Modal */}
      {selectedPayBill && (
        <StepperModal
          isOpen={!!selectedPayBill}
          onClose={() => setSelectedPayBill(null)}
          title={`Pay Installment for Policy ${selectedPayBill.policyNo}`}
          steps={['Billing Portal', 'Receipt Invoice']}
          currentStep={payStep}
        >
          {payStep === 0 && (
            <PaymentModal
              amount={selectedPayBill.amount}
              policyName={selectedPayBill.policyName}
              onSuccess={handlePaymentSuccess}
              onCancel={() => setSelectedPayBill(null)}
            />
          )}

          {payStep === 1 && (
            <div className="flex flex-col items-center justify-center text-center py-10 font-sans">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                <CheckCircle2 className="w-12 h-12 animate-pulse" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Installment Settled</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6">
                Your premium payment has been successfully recorded under our secure blockchain ledger escrow system.
              </p>

              <button
                onClick={() => setSelectedPayBill(null)}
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
