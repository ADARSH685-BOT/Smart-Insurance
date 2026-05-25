import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { 
  FileText, ShieldAlert, Sparkles, FolderOpen, 
  Upload, CheckCircle, ChevronRight, Eye 
} from 'lucide-react';
import { formatCurrency, formatDate, generateClaimNumber } from '../../utils/helpers';
import DataTable from '../common/DataTable';
import StepperModal from '../common/StepperModal';
import ClaimTimeline from '../common/ClaimTimeline';
import StatusBadge from '../common/StatusBadge';

export default function CustClaims() {
  const { currentUser } = useAuth();
  const { state, dispatch, showToast } = useApp();
  const { claims, userPolicies, products } = state;

  const [activeTab, setActiveTab] = useState('list'); // 'list' or 'raise'
  const [selectedClaim, setSelectedClaim] = useState(null); // claim detail view

  // Raise Claim State Modal
  const [claimModalOpen, setClaimModalOpen] = useState(false);
  const [claimStep, setClaimStep] = useState(0); // 0: Policy selection, 1: Description & Mock upload, 2: Review & Submit
  const [claimIdGenerated, setClaimIdGenerated] = useState('');

  // Form states
  const [policyNo, setPolicyNo] = useState('');
  const [incidentType, setIncidentType] = useState('');
  const [incidentDate, setIncidentDate] = useState('');
  const [amount, setAmount] = useState('');
  const [description, setDescription] = useState('');
  const [fileName, setFileName] = useState('');

  const [errors, setErrors] = useState({});

  const myClaims = claims.filter(c => c.userId === currentUser.id);
  const myActivePolicies = userPolicies.filter(p => p.userId === currentUser.id && p.status === 'Active');

  const incidentTypes = [
    "Medical Surgery Reimbursement",
    "Accidental Collision Damage",
    "Natural Storm Water Damage",
    "Theft Loss Recovery",
    "Critical Health Checkup Payout"
  ];

  const handleNextStep = () => {
    const newErrors = {};
    if (claimStep === 0) {
      if (!policyNo) newErrors.policyNo = "Please select an active protection contract";
      if (!incidentType) newErrors.incidentType = "Please choose the event class";
      if (!incidentDate) newErrors.incidentDate = "Please choose the event date";
      if (!amount || parseFloat(amount) <= 0) newErrors.amount = "Please input the claimed payout request amount";
    } else if (claimStep === 1) {
      if (description.length < 15) newErrors.description = "Please describe the incident parameters in detail (min 15 characters)";
      if (!fileName) newErrors.fileName = "Please select/mock-upload support validation documentation";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast("Please fill in all mandatory details", "error");
      return;
    }

    setErrors({});
    setClaimStep(prev => prev + 1);
  };

  const handleFileChange = (e) => {
    if (e.target.files && e.target.files[0]) {
      setFileName(e.target.files[0].name);
    }
  };

  const startRaiseFlow = () => {
    if (myActivePolicies.length === 0) {
      showToast("You have no active protection policies to file claims against.", "error");
      return;
    }
    setPolicyNo(myActivePolicies[0].policyNo);
    setIncidentType(incidentTypes[0]);
    setIncidentDate('');
    setAmount('');
    setDescription('');
    setFileName('');
    setErrors({});
    setClaimStep(0);
    setClaimModalOpen(true);
  };

  const handleClaimSubmit = () => {
    const claimId = generateClaimNumber();
    setClaimIdGenerated(claimId);

    const today = new Date().toISOString().split('T')[0];

    const newClaim = {
      claimId,
      userId: currentUser.id,
      policyNo,
      incidentType,
      incidentDate,
      description,
      amount: parseFloat(amount),
      status: 'Submitted',
      timeline: [
        { status: 'Submitted', date: today, comment: `Claim formally raised by ${currentUser.name} for payment of ${formatCurrency(amount)}.` }
      ]
    };

    dispatch({
      type: 'RAISE_CLAIM',
      payload: {
        claim: newClaim,
        notification: {
          id: `notif-clm-${Date.now()}`,
          userId: currentUser.id,
          title: "Claim Submitted Formally",
          message: `Claim CLM-${claimId} for ${incidentType} registered under review. Check tracking status updates regularly.`,
          date: today,
          read: false,
          type: "claim"
        }
      }
    });

    showToast("Claim successfully filed and registered!", "success");
    setClaimStep(3); // success view
  };

  // Columns for Claims list DataTable
  const columns = [
    { header: "Claim ID", key: "claimId", sortable: true, render: (row) => <span className="font-mono text-slate-300 font-bold tracking-wider">{row.claimId}</span> },
    { header: "Contract ID", key: "policyNo", sortable: true, render: (row) => <span className="font-mono text-[10px] text-slate-500">{row.policyNo}</span> },
    { header: "Incident Type", key: "incidentType", sortable: true },
    { header: "Claimed Amount", key: "amount", sortable: true, render: (row) => <span className="text-white font-bold">{formatCurrency(row.amount)}</span> },
    { header: "Date Filed", key: "incidentDate", sortable: true, render: (row) => formatDate(row.incidentDate) },
    { header: "Status Badge", key: "status", sortable: true, render: (row) => <StatusBadge status={row.status} /> },
    {
      header: "Track",
      key: "actions",
      render: (row) => (
        <button
          onClick={() => setSelectedClaim(row)}
          className="p-2 border border-slate-700 hover:border-gold text-slate-300 hover:text-gold rounded-lg transition-all flex items-center gap-1.5 focus:outline-none cursor-pointer animate-fade-in"
        >
          <Eye className="w-3.5 h-3.5" />
          Track Life
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      {/* Header section with buttons */}
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold font-serif text-white tracking-wide">Secure Claims Desk</h3>
        <button
          onClick={startRaiseFlow}
          className="px-5 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1 cursor-pointer"
        >
          <FileText className="w-4 h-4" />
          Raise New Claim
        </button>
      </div>

      {/* Claims grid */}
      <div className="animate-fade-in">
        <DataTable
          columns={columns}
          data={myClaims}
          searchField="claimId"
          searchPlaceholder="Search by claim ID..."
          pageSize={6}
        />
      </div>

      {/* Raised Claim wizard Stepper Modal */}
      {claimModalOpen && (
        <StepperModal
          isOpen={claimModalOpen}
          onClose={() => setClaimModalOpen(false)}
          title="Raise Secure Payout Claim"
          steps={['Settle Details', 'Documentation', 'Review Statement', 'Filing complete']}
          currentStep={claimStep}
          footer={
            claimStep < 2 ? (
              <>
                {claimStep > 0 && (
                  <button
                    onClick={() => setClaimStep(prev => prev - 1)}
                    className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150 font-sans"
                  >
                    Back
                  </button>
                )}
                <button
                  onClick={handleNextStep}
                  className="px-5 py-2 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1 font-sans"
                >
                  Next Step
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            ) : null
          }
        >
          {/* Step 1: Claim details */}
          {claimStep === 0 && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Confirm which active protection policy is affected and specify payout parameters carefully.
              </p>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Select Policy Safeguard</label>
                  <select
                    value={policyNo}
                    onChange={(e) => setPolicyNo(e.target.value)}
                    className="w-full bg-navy border border-slate-800 text-slate-300 text-sm py-2.5 px-4 rounded-xl focus:outline-none focus:border-gold/50 cursor-pointer"
                  >
                    {myActivePolicies.map(p => {
                      const prod = products.find(pr => pr.id === p.productId);
                      return (
                        <option key={p.policyNo} value={p.policyNo}>{prod?.name} ({p.policyNo})</option>
                      );
                    })}
                  </select>
                  {errors.policyNo && <span className="text-xs text-rose-500 mt-1 block">{errors.policyNo}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Incident Classification</label>
                  <select
                    value={incidentType}
                    onChange={(e) => setIncidentType(e.target.value)}
                    className="w-full bg-navy border border-slate-800 text-slate-300 text-sm py-2.5 px-4 rounded-xl focus:outline-none focus:border-gold/50 cursor-pointer"
                  >
                    {incidentTypes.map((t, idx) => (
                      <option key={idx} value={t}>{t}</option>
                    ))}
                  </select>
                  {errors.incidentType && <span className="text-xs text-rose-500 mt-1 block">{errors.incidentType}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Incident Event Date</label>
                  <input
                    type="date"
                    value={incidentDate}
                    max={new Date().toISOString().split('T')[0]}
                    onChange={(e) => setIncidentDate(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-gold/50 cursor-pointer"
                  />
                  {errors.incidentDate && <span className="text-xs text-rose-500 mt-1 block">{errors.incidentDate}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Estimated Claim Value</label>
                  <input
                    type="number"
                    placeholder="e.g. 5000"
                    value={amount}
                    onChange={(e) => setAmount(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.amount && <span className="text-xs text-rose-500 mt-1 block">{errors.amount}</span>}
                </div>
              </div>
            </div>
          )}

          {/* Step 2: Description & upload */}
          {claimStep === 1 && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Describe the sequence of events and submit official certifications or invoices.
              </p>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Chronological Incident Summary</label>
                <textarea
                  rows="3"
                  placeholder="Summarize coordinates, timeline events, and direct effects fully..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-300 text-sm focus:outline-none focus:border-gold/50 resize-none placeholder:text-slate-600"
                ></textarea>
                {errors.description && <span className="text-xs text-rose-500 mt-1 block">{errors.description}</span>}
              </div>

              {/* Mock Upload container */}
              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-2">Upload Validation Invoices/Medical Certificates</label>
                <div className="border border-dashed border-slate-700/80 hover:border-gold rounded-2xl p-6 bg-navy/40 flex flex-col items-center justify-center text-center group cursor-pointer relative transition-all duration-150">
                  <input
                    type="file"
                    onChange={handleFileChange}
                    className="absolute inset-0 w-full h-full opacity-0 cursor-pointer"
                  />
                  <Upload className="w-8 h-8 text-gold mb-2 group-hover:scale-110 transition-transform" />
                  <span className="text-xs text-slate-300 font-bold block mb-1">
                    {fileName ? `File Selected: ${fileName}` : "Drag files here or Browse local logs"}
                  </span>
                  <span className="text-[10px] text-slate-500">PDF, PNG, JPG logs up to 15MB securely encrypted in vault.</span>
                </div>
                {errors.fileName && <span className="text-xs text-rose-500 mt-1 block">{errors.fileName}</span>}
              </div>
            </div>
          )}

          {/* Step 3: Review & submit */}
          {claimStep === 2 && (
            <div className="space-y-4">
              <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
                Confirm validation statement details before routing claim request to our Admin Trust board.
              </p>

              <div className="bg-navy p-5 rounded-2xl border border-slate-800/80 divide-y divide-slate-800/60 text-xs sm:text-sm space-y-4 font-sans">
                <div className="flex justify-between items-center pb-3">
                  <span className="text-slate-500 font-semibold uppercase">Protection Contract:</span>
                  <span className="text-white font-mono font-bold">{policyNo}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-slate-500 font-semibold uppercase">Claim Type:</span>
                  <span className="text-white font-bold">{incidentType}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-slate-500 font-semibold uppercase">Event Date:</span>
                  <span className="text-white font-bold">{formatDate(incidentDate)}</span>
                </div>
                <div className="flex justify-between items-center py-3">
                  <span className="text-slate-500 font-semibold uppercase">Claim Payout Request:</span>
                  <span className="text-white font-bold text-base">{formatCurrency(amount)}</span>
                </div>
                <div className="flex flex-col gap-1 py-3 text-left">
                  <span className="text-slate-500 font-semibold uppercase">Filing Statement:</span>
                  <span className="text-slate-300 italic">"{description}"</span>
                </div>
                <div className="flex justify-between items-center pt-3">
                  <span className="text-slate-500 font-semibold uppercase">Attached Proof:</span>
                  <span className="text-emerald-400 font-bold font-mono">📎 {fileName}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6 font-sans">
                <button
                  onClick={() => setClaimStep(1)}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all duration-150"
                >
                  Back
                </button>
                <button
                  onClick={handleClaimSubmit}
                  className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all duration-150 shadow-[0_0_15px_rgba(245,166,35,0.4)]"
                >
                  Sign & Submit Claim
                </button>
              </div>
            </div>
          )}

          {/* Step 4: Complete success */}
          {claimStep === 3 && (
            <div className="flex flex-col items-center justify-center text-center py-10 font-sans">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Claim Filed</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6">
                Your claim has been formally logged in the database. Operatives will review support certifications shortly.
              </p>

              <div className="bg-navy p-5 rounded-2xl border border-slate-800 w-full text-xs space-y-3">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Vault Claim ID:</span>
                  <span className="text-white font-mono font-bold tracking-wider">{claimIdGenerated}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Classification:</span>
                  <span className="text-white font-bold">{incidentType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold">Payout Value:</span>
                  <span className="text-gold font-bold">{formatCurrency(amount)}</span>
                </div>
              </div>

              <button
                onClick={() => setClaimModalOpen(false)}
                className="mt-8 px-6 py-2.5 bg-gold text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)] uppercase tracking-wider"
              >
                Return to Portal
              </button>
            </div>
          )}
        </StepperModal>
      )}

      {/* Claim Detail Tracker View Modal */}
      {selectedClaim && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050D1C]/80 backdrop-blur-md" onClick={() => setSelectedClaim(null)}></div>
          
          <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl max-w-xl w-full p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
            <button
              onClick={() => setSelectedClaim(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-all focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold font-serif text-white mb-4 pr-8 uppercase tracking-wide">
              Track Claim: {selectedClaim.claimId}
            </h3>

            <div className="flex-1 overflow-y-auto pr-1 space-y-6">
              {/* Claim timeline widget */}
              <ClaimTimeline 
                timeline={selectedClaim.timeline} 
                currentStatus={selectedClaim.status} 
              />

              <div className="bg-navy p-4 rounded-xl border border-slate-800 text-xs sm:text-sm space-y-3 font-sans">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Incident type:</span>
                  <span className="text-white font-bold">{selectedClaim.incidentType}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Date occurred:</span>
                  <span className="text-slate-300 font-medium">{formatDate(selectedClaim.incidentDate)}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Asserted Amount:</span>
                  <span className="text-gold font-bold">{formatCurrency(selectedClaim.amount)}</span>
                </div>
                <div className="flex flex-col gap-1 text-left border-t border-slate-800/80 pt-3">
                  <span className="text-slate-500 font-semibold uppercase">Summary Report:</span>
                  <span className="text-slate-300 leading-normal italic">"{selectedClaim.description}"</span>
                </div>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end">
              <button
                onClick={() => setSelectedClaim(null)}
                className="px-5 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all focus:outline-none"
              >
                Close Tracking
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
