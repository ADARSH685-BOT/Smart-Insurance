import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  FileText, ShieldCheck, Clock, Check, X, 
  HelpCircle, Eye, AlertCircle, Sparkles 
} from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import DataTable from '../common/DataTable';
import StatusBadge from '../common/StatusBadge';
import ClaimTimeline from '../common/ClaimTimeline';

export default function AdminClaimsMgmt() {
  const { state, dispatch, showToast } = useApp();
  const { users } = useAuth();
  const { claims } = state;

  const [selectedClaim, setSelectedClaim] = useState(null); // claim detail decision overlay

  // Admin decision update handler
  const handleClaimDecision = (claim, decision) => {
    let newStatus = '';
    let comment = '';

    if (decision === 'approve') {
      newStatus = 'Approved';
      comment = "Claim parameters reviewed. Payout approved and dispatched to registered banking credentials.";
    } else if (decision === 'reject') {
      newStatus = 'Rejected';
      comment = "Claim rejected. Documentation validation failed to meet strict policy guidelines.";
    } else if (decision === 'request') {
      newStatus = 'Under Review';
      comment = "Operation Desk requested more information. Please upload additional certified invoices.";
    }

    const today = new Date().toISOString().split('T')[0];

    // 1. Dispatch Update claim status
    dispatch({
      type: 'UPDATE_CLAIM_STATUS',
      payload: {
        claimId: claim.claimId,
        status: newStatus,
        timelineEvent: {
          status: newStatus,
          date: today,
          comment: comment
        },
        notification: {
          id: `notif-dec-${Date.now()}`,
          userId: claim.userId,
          title: `Claim update: ${newStatus}`,
          message: `Your claim ${claim.claimId} (${claim.incidentType}) status has been updated to '${newStatus}'.`,
          date: today,
          read: false,
          type: "claim"
        }
      }
    });

    showToast(`Claim status updated to: ${newStatus}`, "success");
    setSelectedClaim(null);
  };

  const getClientName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user?.name || "Premium Member";
  };

  const getClientEmail = (userId) => {
    const user = users.find(u => u.id === userId);
    return user?.email || "unknown@auratrust.com";
  };

  const filterOptions = [
    { label: "Pending Review", value: "Submitted" },
    { label: "Under Review", value: "Under Review" },
    { label: "Approved Payouts", value: "Approved" },
    { label: "Rejected Claims", value: "Rejected" }
  ];

  // Columns for Claims Management DataTable
  const columns = [
    { header: "Claim ID", key: "claimId", sortable: true, render: (row) => <span className="font-mono text-xs font-bold text-slate-300 tracking-wider">{row.claimId}</span> },
    { header: "Filing Client", key: "userId", sortable: true, render: (row) => <span>{getClientName(row.userId)}</span> },
    { header: "Incident Type", key: "incidentType", sortable: true },
    { header: "Filing Payout", key: "amount", sortable: true, render: (row) => <span className="text-white font-bold">{formatCurrency(row.amount)}</span> },
    { header: "Date Occurred", key: "incidentDate", sortable: true, render: (row) => formatDate(row.incidentDate) },
    { header: "Status Badge", key: "status", sortable: true, render: (row) => <StatusBadge status={row.status} /> },
    {
      header: "Action Decision",
      key: "actions",
      render: (row) => (
        <button
          onClick={() => setSelectedClaim(row)}
          className="p-2 border border-slate-700 hover:border-gold text-slate-300 hover:text-gold rounded-lg transition-all flex items-center gap-1.5 focus:outline-none cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          Review Claim
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold font-serif text-white tracking-wide">Claims Assessment Desk</h3>
        <p className="text-slate-400 text-xs sm:text-sm">Audit user claims assertions, evaluate chronological timelines, and dispatch payout clearances.</p>
      </div>

      {/* Claims grid list table */}
      <div className="animate-fade-in">
        <DataTable
          columns={columns}
          data={claims}
          searchField="claimId"
          searchPlaceholder="Search claims by ID..."
          filterField="status"
          filterOptions={filterOptions}
          pageSize={6}
        />
      </div>

      {/* Detailed assessment modal panel */}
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

            <h3 className="text-xl font-bold font-serif text-white mb-2 pr-8 uppercase tracking-wide">
              Claims Settlement Audit: {selectedClaim.claimId}
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mb-6">
              Registered Client: <span className="text-white font-bold">{getClientName(selectedClaim.userId)} ({getClientEmail(selectedClaim.userId)})</span>
            </p>

            <div className="flex-1 overflow-y-auto pr-1 space-y-6">
              {/* Timeline tracker */}
              <ClaimTimeline timeline={selectedClaim.timeline} currentStatus={selectedClaim.status} />

              <div className="bg-navy p-4 rounded-xl border border-slate-800 text-xs sm:text-sm space-y-3 font-sans">
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Contract ID:</span>
                  <span className="text-white font-mono font-bold">{selectedClaim.policyNo}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500 font-semibold uppercase">Payout Demand Value:</span>
                  <span className="text-gold font-bold">{formatCurrency(selectedClaim.amount)}</span>
                </div>
                <div className="flex flex-col gap-1 text-left border-t border-slate-800/80 pt-3">
                  <span className="text-slate-500 font-semibold uppercase">Direct Narrative Statement:</span>
                  <span className="text-slate-300 leading-normal italic">"{selectedClaim.description}"</span>
                </div>
              </div>
            </div>

            {/* Action buttons footer */}
            <div className="mt-6 pt-4 border-t border-slate-800/60 flex flex-wrap gap-2.5 justify-end font-sans">
              <button
                onClick={() => handleClaimDecision(selectedClaim, 'request')}
                className="px-4 py-2 border border-amber-500/50 hover:bg-amber-500/10 text-amber-400 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Request Info
              </button>
              <button
                onClick={() => handleClaimDecision(selectedClaim, 'reject')}
                className="px-4 py-2 border border-rose-500/50 hover:bg-rose-500/10 text-rose-400 rounded-xl text-xs font-bold uppercase tracking-wider transition-all"
              >
                Reject Claim
              </button>
              <button
                onClick={() => handleClaimDecision(selectedClaim, 'approve')}
                className="px-5 py-2 bg-emerald-600 hover:bg-emerald-500 text-white rounded-xl text-xs font-bold uppercase tracking-wider transition-all shadow-[0_0_15px_-3px_rgba(16,185,129,0.4)]"
              >
                Authorize Payout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
