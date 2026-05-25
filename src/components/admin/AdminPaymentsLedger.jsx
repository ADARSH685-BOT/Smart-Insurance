import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { DollarSign, Download, Sparkles, TrendingUp, Calendar, AlertCircle } from 'lucide-react';
import { formatCurrency, formatDate } from '../../utils/helpers';
import DataTable from '../common/DataTable';
import KPICard from '../common/KPICard';

export default function AdminPaymentsLedger() {
  const { state, showToast } = useApp();
  const { users } = useAuth();
  const { payments } = state;

  const totalCollected = payments.reduce((acc, p) => p.status === 'Success' ? acc + p.amount : acc, 0);
  const successCount = payments.filter(p => p.status === 'Success').length;
  
  // Calculate quarterly estimate
  const quarterlyCollections = Math.round(totalCollected * 0.75);

  const getClientName = (userId) => {
    const user = users.find(u => u.id === userId);
    return user?.name || "Premium Member";
  };

  const handleExportCSV = () => {
    showToast("Generating secure spreadsheet ledger: payments_ledger_report.csv...", "success");
  };

  // Columns for Payments DataTable
  const columns = [
    { header: "Transaction ID", key: "transactionId", sortable: true, render: (row) => <span className="font-mono text-slate-300 font-bold tracking-wider">{row.transactionId}</span> },
    { header: "Client User", key: "userId", sortable: true, render: (row) => <span>{getClientName(row.userId)}</span> },
    { header: "Contract ID", key: "policyNo", sortable: true, render: (row) => <span className="font-mono text-[10px] text-slate-500">{row.policyNo}</span> },
    { header: "Amount Settled", key: "amount", sortable: true, render: (row) => <span className="text-white font-bold">{formatCurrency(row.amount)}</span> },
    { header: "Payment Mode", key: "mode", sortable: true },
    { header: "Timestamp", key: "date", sortable: true, render: (row) => formatDate(row.date) },
    { 
      header: "Status", 
      key: "status", 
      sortable: true, 
      render: (row) => (
        <span className="text-emerald-400 font-bold uppercase text-[10px] tracking-wider bg-emerald-500/10 px-2 py-0.5 border border-emerald-500/20 rounded-md">
          {row.status}
        </span>
      ) 
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-white tracking-wide">Premium Collections Ledger</h3>
          <p className="text-slate-400 text-xs sm:text-sm">Audit invoice transactions ledger logs, inspect payment modes, and export financial balance statements.</p>
        </div>
        <button
          onClick={handleExportCSV}
          className="px-5 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1.5 cursor-pointer"
        >
          <Download className="w-4 h-4" />
          Export CSV Ledger
        </button>
      </div>

      {/* Stats summary banner */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <KPICard
          title="Consolidated collections"
          value={formatCurrency(totalCollected)}
          icon={DollarSign}
          description="lifetime net premium outlay"
        />
        <KPICard
          title="Estimated quarterly collections"
          value={formatCurrency(quarterlyCollections)}
          icon={TrendingUp}
          description="q3 net projection yield"
        />
        <KPICard
          title="Settled Invoices"
          value={successCount}
          icon={Calendar}
          description="verified invoice files"
        />
      </div>

      {/* Grid of payments ledger */}
      <div className="animate-fade-in">
        <DataTable
          columns={columns}
          data={payments}
          searchField="transactionId"
          searchPlaceholder="Search ledger by transaction ID..."
          pageSize={6}
        />
      </div>
    </div>
  );
}
