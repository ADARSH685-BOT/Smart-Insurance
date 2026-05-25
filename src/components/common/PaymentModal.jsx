import React, { useState } from 'react';
import { CreditCard, Landmark, Check, ShieldCheck, HelpCircle } from 'lucide-react';

export default function PaymentModal({ 
  amount, 
  onSuccess, 
  onCancel,
  policyName = "AuraTrust Premium Protection"
}) {
  const [activeTab, setActiveTab] = useState('card'); // 'card', 'upi', 'netbanking'
  const [isLoading, setIsLoading] = useState(false);
  const [errors, setErrors] = useState({});

  // Form states
  const [cardNo, setCardNo] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [cardName, setCardName] = useState('');
  
  const [upiId, setUpiId] = useState('');
  const [selectedBank, setSelectedBank] = useState('');

  // Auto-format card numbers
  const handleCardNoChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    const matches = val.match(/\d{4,16}/g);
    const match = (matches && matches[0]) || '';
    const parts = [];

    for (let i = 0, len = match.length; i < len; i += 4) {
      parts.push(match.substring(i, i + 4));
    }

    if (parts.length > 0) {
      setCardNo(parts.join(' '));
    } else {
      setCardNo(val);
    }
  };

  // Auto-format expiry mm/yy
  const handleExpiryChange = (e) => {
    const val = e.target.value.replace(/\D/g, '');
    if (val.length >= 2) {
      setExpiry(val.substring(0, 2) + '/' + val.substring(2, 4));
    } else {
      setExpiry(val);
    }
  };

  const handlePay = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (activeTab === 'card') {
      if (!cardName) newErrors.cardName = "Cardholder name required";
      if (cardNo.replace(/\s/g, '').length < 16) newErrors.cardNo = "Invalid 16-digit card number";
      if (!/^\d{2}\/\d{2}$/.test(expiry)) newErrors.expiry = "Use MM/YY format";
      if (cvv.length < 3) newErrors.cvv = "Invalid CVV";
    } else if (activeTab === 'upi') {
      if (!upiId || !upiId.includes('@')) newErrors.upiId = "Enter a valid UPI ID (e.g. name@okhdfc)";
    } else if (activeTab === 'netbanking') {
      if (!selectedBank) newErrors.bank = "Please select your premium banking institute";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // Pass validations -> Trigger premium payment animation
    setErrors({});
    setIsLoading(true);

    setTimeout(() => {
      setIsLoading(false);
      onSuccess(activeTab); // triggers payout callback
    }, 2000);
  };

  return (
    <div className="w-full font-sans text-slate-200">
      {isLoading ? (
        <div className="flex flex-col items-center justify-center py-16 text-center">
          <div className="relative mb-6">
            <div className="w-16 h-16 rounded-full border-2 border-slate-700/80 border-t-gold animate-spin"></div>
            <ShieldCheck className="w-6 h-6 text-gold absolute inset-0 m-auto animate-pulse" />
          </div>
          <h3 className="text-xl font-bold font-serif text-white mb-2">Escrow Vault Connection</h3>
          <p className="text-slate-400 text-sm max-w-xs leading-relaxed">
            Encrypting payment tokens and establishing secondary verification tunnel. Please do not close or reload.
          </p>
        </div>
      ) : (
        <div className="flex flex-col md:flex-row gap-6">
          {/* Left panel: Form */}
          <div className="flex-1">
            {/* Tabs */}
            <div className="flex border border-slate-700/60 rounded-xl overflow-hidden mb-6">
              <button
                type="button"
                onClick={() => { setActiveTab('card'); setErrors({}); }}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all focus:outline-none ${
                  activeTab === 'card' ? 'bg-gold text-navy' : 'bg-navy-light/20 text-slate-400 hover:text-slate-200'
                }`}
              >
                <CreditCard className="w-4 h-4" />
                Credit/Debit
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('upi'); setErrors({}); }}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all focus:outline-none ${
                  activeTab === 'upi' ? 'bg-gold text-navy' : 'bg-navy-light/20 text-slate-400 hover:text-slate-200'
                }`}
              >
                ⚡ UPI Transfer
              </button>
              <button
                type="button"
                onClick={() => { setActiveTab('netbanking'); setErrors({}); }}
                className={`flex-1 py-3 flex items-center justify-center gap-2 text-xs font-semibold uppercase tracking-wider transition-all focus:outline-none ${
                  activeTab === 'netbanking' ? 'bg-gold text-navy' : 'bg-navy-light/20 text-slate-400 hover:text-slate-200'
                }`}
              >
                <Landmark className="w-4 h-4" />
                Netbanking
              </button>
            </div>

            {/* Methods forms */}
            <form onSubmit={handlePay} className="space-y-4">
              {activeTab === 'card' && (
                <>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Cardholder Name</label>
                    <input
                      type="text"
                      value={cardName}
                      onChange={(e) => setCardName(e.target.value)}
                      placeholder="e.g. Adarsh Kumar"
                      className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold/50"
                    />
                    {errors.cardName && <span className="text-xs text-rose-500 mt-1 block">{errors.cardName}</span>}
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Card Number</label>
                    <input
                      type="text"
                      maxLength="19"
                      value={cardNo}
                      onChange={handleCardNoChange}
                      placeholder="0000 0000 0000 0000"
                      className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-white tracking-widest focus:outline-none focus:border-gold/50"
                    />
                    {errors.cardNo && <span className="text-xs text-rose-500 mt-1 block">{errors.cardNo}</span>}
                  </div>
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Expiry Date</label>
                      <input
                        type="text"
                        maxLength="5"
                        value={expiry}
                        onChange={handleExpiryChange}
                        placeholder="MM/YY"
                        className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-white text-center focus:outline-none focus:border-gold/50"
                      />
                      {errors.expiry && <span className="text-xs text-rose-500 mt-1 block">{errors.expiry}</span>}
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">CVV</label>
                      <input
                        type="password"
                        maxLength="3"
                        value={cvv}
                        onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-white text-center tracking-widest focus:outline-none focus:border-gold/50"
                      />
                      {errors.cvv && <span className="text-xs text-rose-500 mt-1 block">{errors.cvv}</span>}
                    </div>
                  </div>
                </>
              )}

              {activeTab === 'upi' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Virtual Payment Address (VPA)</label>
                  <input
                    type="text"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    placeholder="e.g. user@okhdfcbank"
                    className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-white focus:outline-none focus:border-gold/50"
                  />
                  {errors.upiId && <span className="text-xs text-rose-500 mt-1 block">{errors.upiId}</span>}
                  <p className="text-xs text-slate-500 mt-2">
                    Enter your UPI handle. A request will be broadcasted to your premium UPI application (BHIM, Google Pay, Apple Pay).
                  </p>
                </div>
              )}

              {activeTab === 'netbanking' && (
                <div>
                  <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">Choose Premium Bank Institution</label>
                  <select
                    value={selectedBank}
                    onChange={(e) => setSelectedBank(e.target.value)}
                    className="w-full bg-navy-light/35 border border-slate-700/65 rounded-xl px-4 py-2.5 text-sm text-slate-200 focus:outline-none focus:border-gold/50 cursor-pointer"
                  >
                    <option value="">Select a Bank...</option>
                    <option value="HDFC">HDFC Bank Premium Wealth</option>
                    <option value="ICICI">ICICI Bank Private Banking</option>
                    <option value="SBI">State Bank of India Corporate</option>
                    <option value="HSBC">HSBC Premier Trust</option>
                    <option value="CITI">Citi Private Wealth</option>
                  </select>
                  {errors.bank && <span className="text-xs text-rose-500 mt-1 block">{errors.bank}</span>}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6">
                <button
                  type="button"
                  onClick={onCancel}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_-3px_rgba(245,166,35,0.4)]"
                >
                  Authorize Payment
                </button>
              </div>
            </form>
          </div>

          {/* Right panel: Summary */}
          <div className="w-full md:w-64 bg-navy-dark/45 border border-slate-700/50 p-5 rounded-2xl flex flex-col justify-between">
            <div>
              <h4 className="text-sm font-bold uppercase tracking-wider text-gold mb-4 border-b border-slate-800 pb-2">Vault Invoice</h4>
              <div className="space-y-3 text-xs">
                <div className="flex justify-between">
                  <span className="text-slate-400">Policy protection:</span>
                  <span className="text-white font-medium text-right max-w-[130px] truncate">{policyName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Tax & Fees:</span>
                  <span className="text-white font-medium">$0.00</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-400">Escrow Security:</span>
                  <span className="text-emerald-400 font-medium">Included</span>
                </div>
              </div>
            </div>

            <div className="mt-8 border-t border-slate-800 pt-4">
              <div className="flex justify-between items-baseline mb-4">
                <span className="text-slate-400 text-sm">Total Due:</span>
                <span className="text-2xl font-bold text-white tracking-tight">${amount}</span>
              </div>
              <div className="bg-navy border border-slate-700/40 p-2.5 rounded-lg flex items-center gap-2 text-[10px] text-slate-400">
                <ShieldCheck className="w-6 h-6 text-gold shrink-0" />
                <span>Verified SSL Escrow Safeguard. Your wealth data is encrypted.</span>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
