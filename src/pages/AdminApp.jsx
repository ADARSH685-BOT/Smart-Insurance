import React, { useState } from 'react';
import Sidebar from '../components/common/Sidebar';
import TopNavbar from '../components/common/TopNavbar';
import ToastContainer from '../components/common/Toast';

// Sub pages
import AdminOverview from '../components/admin/AdminOverview';
import AdminUserMgmt from '../components/admin/AdminUserMgmt';
import AdminPolicyMgmt from '../components/admin/AdminPolicyMgmt';
import AdminClaimsMgmt from '../components/admin/AdminClaimsMgmt';
import AdminPaymentsLedger from '../components/admin/AdminPaymentsLedger';
import AdminReports from '../components/admin/AdminReports';

export default function AdminApp() {
  const [currentTab, setCurrentTab] = useState('overview');

  const renderContent = () => {
    switch (currentTab) {
      case 'overview':
        return <AdminOverview />;
      case 'user-mgmt':
        return <AdminUserMgmt />;
      case 'policy-mgmt':
        return <AdminPolicyMgmt />;
      case 'claims-mgmt':
        return <AdminClaimsMgmt />;
      case 'payments-ledger':
        return <AdminPaymentsLedger />;
      case 'reports':
        return <AdminReports />;
      default:
        return <AdminOverview />;
    }
  };

  return (
    <div className="flex min-h-screen bg-[#050D1C] overflow-hidden">
      {/* Toast Alert Overlay */}
      <ToastContainer />

      {/* Persistent Left Sidebar */}
      <Sidebar currentTab={currentTab} setCurrentTab={setCurrentTab} />

      {/* Main Panel Content */}
      <div className="flex-1 flex flex-col min-h-screen overflow-y-auto pb-24 md:pb-6">
        {/* Top Header navbar */}
        <TopNavbar currentTab={currentTab} setCurrentTab={setCurrentTab} />

        {/* Dynamic Inner Dashboard Page */}
        <main className="flex-1 p-6 sm:p-8 max-w-7xl mx-auto w-full">
          {renderContent()}
        </main>
      </div>
    </div>
  );
}
