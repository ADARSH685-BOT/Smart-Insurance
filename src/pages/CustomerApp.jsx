import React, { useState } from 'react';
import Sidebar from '../components/common/Sidebar';
import TopNavbar from '../components/common/TopNavbar';
import ChatWidget from '../components/common/ChatWidget';
import ToastContainer from '../components/common/Toast';

// Sub pages
import CustDashboard from '../components/customer/CustDashboard';
import CustBuyCompare from '../components/customer/CustBuyCompare';
import CustPolicies from '../components/customer/CustPolicies';
import CustPayPremium from '../components/customer/CustPayPremium';
import CustClaims from '../components/customer/CustClaims';
import CustDocuments from '../components/customer/CustDocuments';
import CustProfile from '../components/customer/CustProfile';

export default function CustomerApp() {
  const [currentTab, setCurrentTab] = useState('dashboard');

  const renderContent = () => {
    switch (currentTab) {
      case 'dashboard':
        return <CustDashboard setCurrentTab={setCurrentTab} />;
      case 'buy-compare':
        return <CustBuyCompare />;
      case 'my-policies':
        return <CustPolicies />;
      case 'pay-premium':
        return <CustPayPremium />;
      case 'claims':
        return <CustClaims />;
      case 'documents':
        return <CustDocuments />;
      case 'profile':
        return <CustProfile />;
      default:
        return <CustDashboard setCurrentTab={setCurrentTab} />;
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

      {/* Floating Concierge desk chat widget */}
      <ChatWidget />
    </div>
  );
}
