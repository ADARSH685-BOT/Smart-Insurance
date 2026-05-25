import React from 'react';
import { useAuth } from '../../context/AuthContext';
import { 
  LayoutDashboard, ShoppingBag, FolderCheck, CreditCard, 
  FileText, FileArchive, Settings, TrendingUp, Users, Grid, 
  DollarSign, BookOpen, LogOut, ShieldCheck 
} from 'lucide-react';

export default function Sidebar({ currentTab, setCurrentTab }) {
  const { currentUser, logout } = useAuth();
  const isAdmin = currentUser?.role === 'admin';

  // Navigation Items
  const customerNav = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'buy-compare', label: 'Buy/Compare', icon: ShoppingBag },
    { id: 'my-policies', label: 'My Policies', icon: FolderCheck },
    { id: 'pay-premium', label: 'Pay Premium', icon: CreditCard },
    { id: 'claims', label: 'Claims Center', icon: FileText },
    { id: 'documents', label: 'Documents', icon: FileArchive },
    { id: 'profile', label: 'Profile Settings', icon: Settings }
  ];

  const adminNav = [
    { id: 'overview', label: 'Overview', icon: TrendingUp },
    { id: 'user-mgmt', label: 'Users', icon: Users },
    { id: 'policy-mgmt', label: 'Products', icon: Grid },
    { id: 'claims-mgmt', label: 'Claims', icon: FileText },
    { id: 'payments-mgmt', label: 'Ledger', icon: DollarSign },
    { id: 'reports', label: 'Reports', icon: BookOpen }
  ];

  const navItems = isAdmin ? adminNav : customerNav;

  return (
    <>
      {/* Desktop Sidebar (md and above) */}
      <aside className="hidden md:flex flex-col justify-between w-64 bg-navy-dark border-r border-slate-700/60 min-h-screen text-slate-300 font-sans p-6 shrink-0 relative z-30">
        <div>
          {/* Logo Section */}
          <div className="flex items-center gap-3 mb-10 select-none">
            <div className="p-2.5 bg-gradient-to-r from-gold-dark to-gold rounded-xl border border-gold-light shadow-[0_0_15px_rgba(245,166,35,0.25)] flex items-center justify-center">
              <ShieldCheck className="w-6 h-6 text-navy" />
            </div>
            <div>
              <h2 className="text-xl font-bold font-serif text-white tracking-wide">AURA<span className="text-gold">TRUST</span></h2>
              <span className="text-[9px] uppercase tracking-widest text-slate-500 font-bold block -mt-1">wealth protect</span>
            </div>
          </div>

          {/* Links list */}
          <nav className="space-y-1.5">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = currentTab === item.id;

              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentTab(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all duration-200 focus:outline-none ${
                    isActive 
                      ? 'bg-gold text-navy shadow-[0_4px_20px_rgba(245,166,35,0.25)] border border-gold-light'
                      : 'hover:bg-slate-800/40 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  <Icon className="w-5 h-5 shrink-0" />
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>

        {/* Footer info & Logout */}
        <div className="border-t border-slate-800/80 pt-6">
          <div className="flex items-center gap-3 mb-5 px-2">
            <div className="w-10 h-10 rounded-full bg-navy border border-slate-700 flex items-center justify-center font-bold text-gold shrink-0">
              {currentUser?.name ? currentUser.name.charAt(0).toUpperCase() : 'U'}
            </div>
            <div className="overflow-hidden">
              <h4 className="text-white text-xs font-bold truncate">{currentUser?.name}</h4>
              <span className="text-[10px] text-slate-500 uppercase font-semibold tracking-wider block">
                {currentUser?.role === 'admin' ? 'Elite Admin' : 'Premium Member'}
              </span>
            </div>
          </div>

          <button
            onClick={logout}
            className="w-full flex items-center gap-3.5 px-4 py-3 border border-slate-700/60 hover:bg-rose-950/20 hover:border-rose-900/60 text-slate-400 hover:text-rose-400 rounded-xl text-sm font-semibold uppercase tracking-wider transition-all focus:outline-none cursor-pointer"
          >
            <LogOut className="w-5 h-5 shrink-0" />
            Logout Securely
          </button>
        </div>
      </aside>

      {/* Mobile Bottom Navigation (Mobile widths < md) */}
      <nav className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-[#0B1E3D] border-t border-slate-700/80 flex items-center justify-around py-2.5 px-4 no-print shadow-[0_-5px_20px_rgba(0,0,0,0.4)]">
        {navItems.slice(0, 5).map((item) => {
          const Icon = item.icon;
          const isActive = currentTab === item.id;

          return (
            <button
              key={item.id}
              onClick={() => setCurrentTab(item.id)}
              className={`flex flex-col items-center gap-1 focus:outline-none transition-colors duration-150 ${
                isActive ? 'text-gold' : 'text-slate-400'
              }`}
            >
              <Icon className="w-5 h-5" />
              <span className="text-[9px] font-bold tracking-wider uppercase font-sans">{item.label.split(' ')[0]}</span>
            </button>
          );
        })}
        
        {/* Settings button as last */}
        <button
          onClick={() => setCurrentTab(isAdmin ? 'reports' : 'profile')}
          className={`flex flex-col items-center gap-1 focus:outline-none transition-colors duration-150 ${
            currentTab === (isAdmin ? 'reports' : 'profile') ? 'text-gold' : 'text-slate-400'
          }`}
        >
          <Settings className="w-5 h-5" />
          <span className="text-[9px] font-bold tracking-wider uppercase font-sans">More</span>
        </button>

        {/* Floating small Logout button for mobile */}
        <button
          onClick={logout}
          className="flex flex-col items-center gap-1 text-slate-400 focus:outline-none"
        >
          <LogOut className="w-5 h-5" />
          <span className="text-[9px] font-bold tracking-wider uppercase font-sans">Exit</span>
        </button>
      </nav>
    </>
  );
}
