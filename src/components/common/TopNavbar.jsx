import React, { useState, useRef, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Bell, Search, ShieldCheck, ChevronDown, Check, LogOut, Settings } from 'lucide-react';
import { formatDate } from '../../utils/helpers';

export default function TopNavbar({ currentTab, setCurrentTab }) {
  const { currentUser, logout } = useAuth();
  const { state, dispatch } = useApp();
  const { notifications } = state;

  const [isNotifOpen, setIsNotifOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);

  const notifRef = useRef(null);
  const profileRef = useRef(null);

  // Filter notifications for current customer (Admins see system alerts or all)
  const myNotifications = notifications.filter(n => n.userId === currentUser?.id);
  const unreadCount = myNotifications.filter(n => !n.read).length;

  // Handle outside clicks to close dropdowns
  useEffect(() => {
    function handleClickOutside(event) {
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setIsNotifOpen(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target)) {
        setIsProfileOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const handleMarkAllRead = () => {
    dispatch({ type: 'MARK_NOTIFICATIONS_READ', payload: { userId: currentUser.id } });
  };

  return (
    <header className="bg-navy/85 border-b border-slate-700/60 h-20 px-6 sm:px-8 flex items-center justify-between sticky top-0 z-30 backdrop-blur-md no-print font-sans">
      {/* Brand Header for Mobile */}
      <div className="flex items-center gap-2 md:hidden">
        <div className="p-1.5 bg-gradient-to-r from-gold-dark to-gold rounded-lg border border-gold-light">
          <ShieldCheck className="w-5 h-5 text-navy" />
        </div>
        <h1 className="text-md font-bold font-serif text-white tracking-wide">AURA<span className="text-gold">TRUST</span></h1>
      </div>

      {/* Desktop Search */}
      <div className="hidden md:block relative w-80">
        <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-slate-400">
          <Search className="w-4 h-4" />
        </span>
        <input
          type="text"
          placeholder="Vault search details..."
          className="w-full pl-10 pr-4 py-2.5 bg-[#050D1C]/40 border border-slate-700/50 rounded-xl text-xs sm:text-sm text-slate-100 placeholder:text-slate-500 focus:outline-none focus:border-gold/40"
        />
      </div>

      {/* Right controls */}
      <div className="flex items-center gap-4">
        {/* Notifications Bell */}
        <div ref={notifRef} className="relative">
          <button
            onClick={() => setIsNotifOpen(!isNotifOpen)}
            className="p-2.5 rounded-xl bg-navy border border-slate-700 hover:border-slate-500 text-slate-300 hover:text-white transition-all relative focus:outline-none"
          >
            <Bell className="w-5 h-5" />
            {unreadCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 w-5 h-5 bg-rose-600 rounded-full border-2 border-navy text-[10px] font-bold text-white flex items-center justify-center animate-bounce">
                {unreadCount}
              </span>
            )}
          </button>

          {/* Notifications Dropdown */}
          {isNotifOpen && (
            <div className="absolute right-0 mt-3 w-80 sm:w-96 glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl shadow-2xl p-4 overflow-hidden animate-scale-up z-50">
              <div className="flex justify-between items-center mb-3 border-b border-slate-800/80 pb-2">
                <h4 className="text-white text-xs sm:text-sm font-bold uppercase tracking-wider font-sans">Notifications</h4>
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllRead}
                    className="text-[10px] font-bold text-gold hover:text-gold-light uppercase tracking-wider flex items-center gap-1 focus:outline-none"
                  >
                    <Check className="w-3.5 h-3.5" />
                    Mark all read
                  </button>
                )}
              </div>

              {/* Message List */}
              <div className="max-h-72 overflow-y-auto space-y-3 pr-1">
                {myNotifications.length > 0 ? (
                  myNotifications.map((notif) => (
                    <div 
                      key={notif.id} 
                      className={`p-3 rounded-xl border transition-all duration-150 ${
                        notif.read 
                          ? 'bg-[#050D1C]/20 border-slate-800 text-slate-400' 
                          : 'bg-gold/5 border-gold/25 text-slate-200 shadow-[0_0_10px_rgba(245,166,35,0.03)]'
                      }`}
                    >
                      <div className="flex justify-between items-center mb-1">
                        <span className={`text-[10px] font-bold uppercase tracking-wider ${
                          notif.type === 'payment' ? 'text-amber-400' : notif.type === 'claim' ? 'text-indigo-400' : 'text-slate-400'
                        }`}>
                          {notif.type}
                        </span>
                        <span className="text-[10px] text-slate-500">{formatDate(notif.date)}</span>
                      </div>
                      <h5 className="font-semibold text-xs mb-0.5 text-white">{notif.title}</h5>
                      <p className="text-xs leading-relaxed">{notif.message}</p>
                    </div>
                  ))
                ) : (
                  <div className="py-8 text-center text-slate-500 text-xs sm:text-sm font-sans">
                    No active notifications.
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

        {/* User avatar dropdown */}
        <div ref={profileRef} className="relative">
          <button
            onClick={() => setIsProfileOpen(!isProfileOpen)}
            className="flex items-center gap-2 p-1.5 pr-3 bg-navy border border-slate-700 hover:border-slate-500 rounded-xl transition-all focus:outline-none"
          >
            <div className="w-8 h-8 rounded-lg bg-gold/15 border border-gold/30 flex items-center justify-center font-bold text-gold text-sm uppercase">
              {currentUser?.name ? currentUser.name.charAt(0) : 'U'}
            </div>
            <span className="hidden sm:block text-slate-300 text-xs font-semibold uppercase tracking-wider">
              {currentUser?.name?.split(' ')[0]}
            </span>
            <ChevronDown className="w-4 h-4 text-slate-400" />
          </button>

          {/* Profile Dropdown list */}
          {isProfileOpen && (
            <div className="absolute right-0 mt-3 w-56 glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl shadow-2xl p-2 animate-scale-up z-50">
              <div className="px-3.5 py-2.5 border-b border-slate-800/80 mb-1.5 select-none">
                <p className="text-white text-xs font-bold truncate">{currentUser?.name}</p>
                <p className="text-[10px] text-slate-400 truncate leading-tight mt-0.5">{currentUser?.email}</p>
              </div>

              <button
                onClick={() => { setCurrentTab(currentUser?.role === 'admin' ? 'reports' : 'profile'); setIsProfileOpen(false); }}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-slate-300 hover:text-white hover:bg-slate-800/40 rounded-xl transition-all focus:outline-none"
              >
                <Settings className="w-4 h-4" />
                Profile Settings
              </button>
              
              <button
                onClick={logout}
                className="w-full flex items-center gap-2.5 px-3 py-2 text-xs sm:text-sm font-semibold uppercase tracking-wider text-rose-400 hover:text-rose-300 hover:bg-rose-950/20 rounded-xl transition-all focus:outline-none cursor-pointer"
              >
                <LogOut className="w-4 h-4" />
                Secure Logout
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
