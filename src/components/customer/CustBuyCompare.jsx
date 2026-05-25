import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { ShieldCheck, ShoppingBag, Sparkles, Scale, CheckCircle2, ChevronRight, X } from 'lucide-react';
import { formatCurrency, generatePolicyNumber, generateTransactionNumber } from '../../utils/helpers';
import PolicyCard from '../common/PolicyCard';
import StepperModal from '../common/StepperModal';
import PaymentModal from '../common/PaymentModal';

export default function CustBuyCompare() {
  const { currentUser } = useAuth();
  const { state, dispatch, showToast } = useApp();
  const { products } = state;

  const [activeCategory, setActiveCategory] = useState('All');
  
  // Compare state
  const [compareMode, setCompareMode] = useState(false);
  const [selectedToCompare, setSelectedToCompare] = useState([]);

  // Buy Flow Modal state
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [buyStep, setBuyStep] = useState(0); // 0: Personal, 1: Customize, 2: Review, 3: Payment, 4: Success
  const [policyNoGenerated, setPolicyNoGenerated] = useState('');

  // Customized Coverage States
  const [coverageMultiplier, setCoverageMultiplier] = useState(1); // slider between 0.5 and 1.5
  const [addOns, setAddOns] = useState({
    zeroDep: false,
    globalCover: false,
    criticalIllness: false
  });

  // Filtered products list
  const filteredProducts = products.filter(p => {
    if (!p.isActive) return false;
    return activeCategory === 'All' || p.category.toLowerCase() === activeCategory.toLowerCase();
  });

  const categories = ['All', 'Health', 'Life', 'Vehicle', 'Home'];

  // Handle Compare Checked Toggle
  const handleCompareToggle = (product) => {
    const exists = selectedToCompare.find(p => p.id === product.id);
    if (exists) {
      setSelectedToCompare(prev => prev.filter(p => p.id !== product.id));
    } else {
      if (selectedToCompare.length >= 3) {
        showToast("You can only compare up to 3 protection policies side-by-side.", "warning");
        return;
      }
      setSelectedToCompare(prev => [...prev, product]);
    }
  };

  // Open Buy Wizard Modal
  const startBuyFlow = (product) => {
    setSelectedProduct(product);
    setBuyStep(0);
    setCoverageMultiplier(1);
    setAddOns({ zeroDep: false, globalCover: false, criticalIllness: false });
  };

  // Calculate Premium details reactively
  const getCustomizedCoverage = () => {
    if (!selectedProduct) return 0;
    return Math.round(selectedProduct.coverage * coverageMultiplier);
  };

  const getCustomizedPremium = () => {
    if (!selectedProduct) return 0;
    // Core premium scales proportionally to coverage adjustment
    let premium = Math.round(selectedProduct.premium * coverageMultiplier);
    
    // Add-on cost allocations
    if (addOns.zeroDep) premium += 50;
    if (addOns.globalCover) premium += 150;
    if (addOns.criticalIllness) premium += 100;
    
    return premium;
  };

  // Handle payment submission
  const handlePaymentSuccess = (paymentMode) => {
    const policyNo = generatePolicyNumber(selectedProduct.category);
    setPolicyNoGenerated(policyNo);

    const customizedCoverage = getCustomizedCoverage();
    const premiumAmount = getCustomizedPremium();
    const txnId = generateTransactionNumber();

    // 1. Create Policy payload
    const today = new Date().toISOString().split('T')[0];
    const expiry = new Date();
    expiry.setFullYear(expiry.getFullYear() + 1);
    const expiryStr = expiry.toISOString().split('T')[0];

    const newPolicy = {
      policyNo,
      userId: currentUser.id,
      productId: selectedProduct.id,
      coverageAmount: selectedProduct.coverage,
      customizedCoverage: customizedCoverage,
      premiumAmount: premiumAmount,
      startDate: today,
      endDate: expiryStr,
      status: 'Active'
    };

    // 2. Create Payment Transaction payload
    const newTxn = {
      transactionId: txnId,
      userId: currentUser.id,
      policyNo,
      policyName: selectedProduct.name,
      amount: premiumAmount,
      date: today,
      mode: paymentMode === 'card' ? 'Card' : paymentMode === 'upi' ? 'UPI' : 'Netbanking',
      status: 'Success'
    };

    // 3. Create Notification payload
    const newNotif = {
      id: `notif-${Date.now()}`,
      userId: currentUser.id,
      title: "Wealth Guard Activated",
      message: `Your premium coverage ${selectedProduct.name} is now active under Policy Number: ${policyNo}. Thank you for your trust.`,
      date: today,
      read: false,
      type: "alert"
    };

    // Dispatch Buy action to redux-like app reducer
    dispatch({
      type: 'BUY_POLICY',
      payload: {
        policy: newPolicy,
        payment: newTxn,
        notification: newNotif
      }
    });

    // Move to Success step
    setBuyStep(4);
  };

  return (
    <div className="space-y-6 font-sans">
      {/* Category selector + Compare Toggle */}
      <div className="flex flex-col sm:flex-row gap-4 items-center justify-between">
        {/* Navigation Categories */}
        <div className="flex flex-wrap gap-2">
          {categories.map((cat, idx) => (
            <button
              key={idx}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider rounded-xl transition-all focus:outline-none ${
                activeCategory === cat
                  ? 'bg-gold text-navy font-bold shadow-[0_4px_15px_rgba(245,166,35,0.25)] border border-gold-light'
                  : 'bg-navy border border-slate-700/60 text-slate-400 hover:text-slate-200'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Compare Toggle */}
        <button
          onClick={() => {
            setCompareMode(!compareMode);
            setSelectedToCompare([]);
          }}
          className={`flex items-center gap-2 px-5 py-2.5 rounded-xl border text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all focus:outline-none ${
            compareMode 
              ? 'bg-gold-light/10 border-gold text-gold shadow-[0_0_15px_rgba(245,166,35,0.1)]' 
              : 'bg-navy border-slate-700/60 text-slate-300 hover:text-slate-200 hover:border-slate-500'
          }`}
        >
          <Scale className="w-4 h-4" />
          {compareMode ? "Exit Compare Desk" : "Enter Compare Desk"}
        </button>
      </div>

      {/* Compare Table Area */}
      {compareMode && selectedToCompare.length > 0 && (
        <div className="glass p-6 rounded-2xl border border-gold/25 relative shadow-2xl animate-fade-in">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold font-serif text-white tracking-wide flex items-center gap-2">
              <Scale className="w-5 h-5 text-gold" />
              Side-by-Side Protection Comparison
            </h3>
            <span className="text-xs font-semibold text-slate-400">
              Selected ({selectedToCompare.length} of 3)
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {selectedToCompare.map((item, idx) => (
              <div key={idx} className="bg-navy/60 border border-slate-700/50 p-5 rounded-xl relative">
                <button
                  onClick={() => setSelectedToCompare(prev => prev.filter(p => p.id !== item.id))}
                  className="absolute top-3 right-3 text-slate-500 hover:text-slate-200"
                >
                  <X className="w-4 h-4" />
                </button>
                <span className="text-[9px] uppercase font-bold text-gold bg-gold/10 px-2 py-0.5 border border-gold/20 rounded mb-2 inline-block">
                  {item.category}
                </span>
                <h4 className="text-lg font-bold text-white font-serif mb-2">{item.name}</h4>
                <p className="text-slate-400 text-xs line-clamp-2 mb-4 leading-relaxed">{item.description}</p>
                
                <div className="space-y-2 text-xs border-t border-slate-800/80 pt-4 mb-4">
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">Total Coverage:</span>
                    <span className="text-white font-bold">{formatCurrency(item.coverage)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-500 font-semibold">Annual Premium:</span>
                    <span className="text-gold font-bold">{formatCurrency(item.premium)}/yr</span>
                  </div>
                </div>

                <ul className="space-y-1.5 mb-6 text-xs text-slate-300">
                  {item.features.map((feat, fIdx) => (
                    <li key={fIdx} className="flex gap-1.5 items-start">
                      <CheckCircle2 className="w-3.5 h-3.5 text-gold shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <button
                  onClick={() => { setCompareMode(false); startBuyFlow(item); }}
                  className="w-full py-2 bg-gold hover:bg-gold-light text-navy font-bold rounded-lg text-xs transition-all"
                >
                  Select & Buy Plan
                </button>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Grid of Policies */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {filteredProducts.map((prod) => (
          <PolicyCard
            key={prod.id}
            product={prod}
            onBuyClick={startBuyFlow}
            compareMode={compareMode}
            compareChecked={!!selectedToCompare.find(p => p.id === prod.id)}
            onCompareToggle={() => handleCompareToggle(prod)}
          />
        ))}
      </div>

      {/* Buy Multi-step Stepper Modal */}
      {selectedProduct && (
        <StepperModal
          isOpen={!!selectedProduct}
          onClose={() => setSelectedProduct(null)}
          title={`Secure Protection checkout: ${selectedProduct.name}`}
          steps={['Personal Registry', 'Configure Cover', 'Review Agreement', 'Settle Premium', 'Receipt']}
          currentStep={buyStep}
          footer={
            buyStep < 3 ? (
              <>
                {buyStep > 0 && (
                  <button
                    onClick={() => setBuyStep(prev => prev - 1)}
                    className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={() => setBuyStep(prev => prev + 1)}
                  className="px-5 py-2 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            ) : null
          }
        >
          {/* Step 1: Personal Registry pre-filled */}
          {buyStep === 0 && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Confirm your policy registration details below. Information is securely sourced from your premium profile.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser.name}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-400 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Secure Email Address</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser.email}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-400 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Registered Phone</label>
                  <input
                    type="text"
                    disabled
                    value={currentUser.phone}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-400 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">KYC Trust Level</label>
                  <div className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-emerald-400 font-bold text-sm">
                    {currentUser.kycStatus}
                  </div>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Registered Secure Residence Address</label>
                <textarea
                  disabled
                  rows="2"
                  value={currentUser.address}
                  className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2 text-slate-400 text-sm focus:outline-none resize-none"
                ></textarea>
              </div>
            </div>
          )}

          {/* Step 2: Configure Cover with slider */}
          {buyStep === 1 && (
            <div className="space-y-6">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-2">
                Customize your protection plan parameters. Altering sum coverage limits recalculates premium dues proportionally.
              </p>
              
              {/* Coverage Multiplier Slider */}
              <div className="bg-navy/50 border border-slate-800 p-5 rounded-2xl space-y-4">
                <div className="flex justify-between items-baseline mb-2">
                  <span className="text-slate-400 text-xs uppercase font-semibold">Adjust Protection Coverage Limit</span>
                  <span className="text-lg font-bold text-white tracking-tight">{formatCurrency(getCustomizedCoverage())}</span>
                </div>
                <input
                  type="range"
                  min="0.5"
                  max="1.5"
                  step="0.1"
                  value={coverageMultiplier}
                  onChange={(e) => setCoverageMultiplier(parseFloat(e.target.value))}
                  className="w-full accent-gold bg-navy-dark h-2 rounded-lg cursor-pointer"
                />
                <div className="flex justify-between text-[10px] text-slate-500 font-bold uppercase tracking-wider">
                  <span>Basic Protect (50%)</span>
                  <span>Standard Protect (100%)</span>
                  <span>Fortress Protect (150%)</span>
                </div>
              </div>

              {/* Add-ons Checkboxes */}
              <div>
                <h4 className="text-xs font-bold text-gold uppercase tracking-wider mb-3">Premium Security Add-ons</h4>
                <div className="space-y-3">
                  <label className="flex items-center gap-3 p-3 bg-navy/35 border border-slate-800/80 rounded-xl cursor-pointer hover:border-gold/30 transition-all select-none">
                    <input
                      type="checkbox"
                      checked={addOns.zeroDep}
                      onChange={(e) => setAddOns(prev => ({ ...prev, zeroDep: e.target.checked }))}
                      className="rounded border-slate-800 text-gold bg-navy w-4 h-4 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block">Zero-Depreciation Parts Cover (+$50/yr)</span>
                      <p className="text-[10px] text-slate-400 leading-normal">Ensures 100% full replacement value reimbursement for premium assets parts.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-navy/35 border border-slate-800/80 rounded-xl cursor-pointer hover:border-gold/30 transition-all select-none">
                    <input
                      type="checkbox"
                      checked={addOns.globalCover}
                      onChange={(e) => setAddOns(prev => ({ ...prev, globalCover: e.target.checked }))}
                      className="rounded border-slate-800 text-gold bg-navy w-4 h-4 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block">Global Worldwide Protection (+$150/yr)</span>
                      <p className="text-[10px] text-slate-400 leading-normal">Extends protection cover parameters worldwide, transcending local territories.</p>
                    </div>
                  </label>

                  <label className="flex items-center gap-3 p-3 bg-navy/35 border border-slate-800/80 rounded-xl cursor-pointer hover:border-gold/30 transition-all select-none">
                    <input
                      type="checkbox"
                      checked={addOns.criticalIllness}
                      onChange={(e) => setAddOns(prev => ({ ...prev, criticalIllness: e.target.checked }))}
                      className="rounded border-slate-800 text-gold bg-navy w-4 h-4 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                    />
                    <div>
                      <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider block">Critical Illness Accelerator (+$100/yr)</span>
                      <p className="text-[10px] text-slate-400 leading-normal">Unlocks immediate liquidity payouts in the event of secondary life diagnoses.</p>
                    </div>
                  </label>
                </div>
              </div>
            </div>
          )}

          {/* Step 3: Review & Confirm */}
          {buyStep === 2 && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Verify the finalized policy terms and security parameters below. Authorizing proceed routes you to our secure payment gateway.
              </p>
              
              <div className="bg-navy p-5 rounded-2xl border border-slate-800/80 divide-y divide-slate-800/60 text-xs sm:text-sm space-y-4">
                <div className="flex justify-between items-center pb-3">
                  <span className="text-slate-500 font-bold uppercase tracking-wider">Plan Name:</span>
                  <span className="text-white font-bold">{selectedProduct.name}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-slate-500 font-bold uppercase tracking-wider">Custom Coverage Limit:</span>
                  <span className="text-white font-bold">{formatCurrency(getCustomizedCoverage())}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-slate-500 font-bold uppercase tracking-wider">Activated Add-ons:</span>
                  <span className="text-slate-200 font-medium">
                    {Object.keys(addOns).filter(k => addOns[k]).length > 0 
                      ? Object.keys(addOns).filter(k => addOns[k]).map(k => k === 'zeroDep' ? 'Zero-Dep' : k === 'globalCover' ? 'Global' : 'Critical').join(', ')
                      : 'None'
                    }
                  </span>
                </div>
                <div className="flex justify-between items-center pt-3 text-base">
                  <span className="text-slate-400 font-serif font-bold uppercase tracking-wider">Finalized Annual Premium:</span>
                  <span className="text-gold font-bold font-sans">{formatCurrency(getCustomizedPremium())}/yr</span>
                </div>
              </div>
              
              <div className="p-3 bg-gold/5 border border-gold/25 rounded-xl flex gap-2 text-xs text-slate-400 mt-4 leading-relaxed">
                <Sparkles className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                <span>You are purchasing a premier protection plan. Your terms are fully locked in and guaranteed for the next 12 calendar months.</span>
              </div>
            </div>
          )}

          {/* Step 4: Mock Payment Modal */}
          {buyStep === 3 && (
            <PaymentModal
              amount={getCustomizedPremium()}
              policyName={selectedProduct.name}
              onSuccess={handlePaymentSuccess}
              onCancel={() => setBuyStep(2)}
            />
          )}

          {/* Step 5: Success screen */}
          {buyStep === 4 && (
            <div className="flex flex-col items-center justify-center text-center py-10">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6 animate-scale-up">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Safeguard Formally Secured</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6 font-sans">
                Congratulations, your wealth protection contract is active. Secure transaction tokens have been generated in your ledger.
              </p>

              <div className="bg-navy p-5 rounded-2xl border border-slate-800/80 w-full text-xs space-y-3 font-sans">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Contract ID:</span>
                  <span className="text-white font-mono font-bold tracking-wider">{policyNoGenerated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Asset Cover:</span>
                  <span className="text-white font-bold">{formatCurrency(getCustomizedCoverage())}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Annual Premium:</span>
                  <span className="text-gold font-bold">{formatCurrency(getCustomizedPremium())}/yr</span>
                </div>
              </div>

              <button
                onClick={() => setSelectedProduct(null)}
                className="mt-8 px-6 py-2.5 bg-gold text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)] font-sans uppercase tracking-wider"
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
