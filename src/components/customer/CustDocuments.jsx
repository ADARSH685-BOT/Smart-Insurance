import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { 
  FileText, ShieldCheck, FileCheck, FileSpreadsheet, 
  Download, Sparkles, FolderArchive, Printer 
} from 'lucide-react';
import { formatDate } from '../../utils/helpers';

export default function CustDocuments() {
  const { currentUser } = useAuth();
  const { state, showToast } = useApp();
  const { userPolicies, products } = state;

  const myPolicies = userPolicies.filter(p => p.userId === currentUser.id);

  // Auto-generate doc list based on user's active/expired policies
  const documents = myPolicies.flatMap(p => {
    const prod = products.find(prod => prod.id === p.productId) || { name: 'Safeguard' };
    const dateStr = p.startDate;

    return [
      {
        id: `doc-p-${p.policyNo}`,
        name: `Policy Contract Certificate: ${prod.name}`,
        policyNo: p.policyNo,
        type: "Policy Document",
        icon: FileCheck,
        date: dateStr
      },
      {
        id: `doc-r-${p.policyNo}`,
        name: `Escrow Premium Invoice: ${prod.name}`,
        policyNo: p.policyNo,
        type: "Premium Receipt",
        icon: FileSpreadsheet,
        date: dateStr
      },
      {
        id: `doc-c-${p.policyNo}`,
        name: `Accredited Claim Filing Form`,
        policyNo: p.policyNo,
        type: "Claim Forms",
        icon: FileText,
        date: dateStr
      }
    ];
  });

  // Always append standard KYC Document
  const kycDoc = {
    id: `doc-k-${currentUser.id}`,
    name: `AuraTrust KYC Verified Profile Dossier`,
    policyNo: "Personal Vault",
    type: "KYC Documents",
    icon: ShieldCheck,
    date: currentUser.dob
  };

  const allDocuments = [kycDoc, ...documents];

  const handleDownload = (doc) => {
    showToast(`Downloading secure vault log: ${doc.name}.pdf...`, "success");
  };

  const handlePrint = (doc) => {
    showToast(`Initializing secure printable buffer for: ${doc.name}`, "info");
    // Can trigger window.print directly targeting certificate or mock layout print
    setTimeout(() => {
      window.print();
    }, 500);
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold font-serif text-white tracking-wide">Secure Document Vault</h3>
        <p className="text-slate-400 text-xs sm:text-sm max-w-lg leading-relaxed mt-1">
          Access premium digital vaults housing verified protection contracts, escrow receipts, and verified KYC folders.
        </p>
      </div>

      {allDocuments.length > 0 ? (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {allDocuments.map((doc) => {
            const Icon = doc.icon;

            return (
              <div key={doc.id} className="glass p-5 rounded-2xl border border-slate-700/50 flex flex-col justify-between h-full hover:border-gold/30 hover:shadow-[0_8px_30px_rgba(245,166,35,0.03)] transition-all duration-300">
                <div>
                  <div className="flex justify-between items-center mb-4">
                    <span className="text-[9px] uppercase font-bold text-gold px-2.5 py-1 bg-gold/10 border border-gold/20 rounded-md">
                      {doc.type}
                    </span>
                    <span className="text-[10px] text-slate-500 font-mono">ID: {doc.policyNo.split('-').pop()}</span>
                  </div>

                  <div className="flex gap-3 items-start mb-6">
                    <div className="p-3 bg-navy border border-slate-800 rounded-xl text-gold">
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-white font-serif leading-snug">{doc.name}</h4>
                      <span className="text-[10px] text-slate-500 mt-1 block">Vault sync: {formatDate(doc.date)}</span>
                    </div>
                  </div>
                </div>

                <div className="border-t border-slate-800 pt-4 flex gap-2 justify-end">
                  <button
                    onClick={() => handlePrint(doc)}
                    className="p-2 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 rounded-lg transition-all focus:outline-none cursor-pointer"
                  >
                    <Printer className="w-4 h-4" />
                  </button>
                  <button
                    onClick={() => handleDownload(doc)}
                    className="px-4 py-2 bg-navy hover:bg-[#1B315B] border border-slate-700 hover:border-gold text-slate-300 hover:text-gold text-xs font-semibold uppercase tracking-wider rounded-lg transition-all flex items-center gap-1.5 focus:outline-none cursor-pointer"
                  >
                    <Download className="w-3.5 h-3.5" />
                    Download PDF
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="glass p-12 text-center text-slate-500 rounded-2xl border border-slate-800">
          No records currently synchronized. Purchase a policy plan to generate secure documentation certificates.
        </div>
      )}
    </div>
  );
}
