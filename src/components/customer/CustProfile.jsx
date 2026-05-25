import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { 
  User, Mail, Phone, MapPin, Calendar, 
  ShieldCheck, Lock, Bell, Sparkles 
} from 'lucide-react';

export default function CustProfile() {
  const { currentUser, updateProfile } = useAuth();
  const { showToast } = useApp();

  const [name, setName] = useState(currentUser?.name || '');
  const [phone, setPhone] = useState(currentUser?.phone || '');
  const [address, setAddress] = useState(currentUser?.address || '');
  const [dob, setDob] = useState(currentUser?.dob || '');
  
  // Password states
  const [currentPass, setCurrentPass] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');

  // Notification toggles
  const [notifs, setNotifs] = useState({
    email: true,
    sms: true,
    push: false
  });

  const [isEditing, setIsEditing] = useState(false);

  const handleProfileSave = (e) => {
    e.preventDefault();
    if (!name || !phone || !address || !dob) {
      showToast("All profile registry fields are mandatory.", "error");
      return;
    }

    updateProfile({ name, phone, address, dob });
    showToast("Profile registry parameters successfully updated!", "success");
    setIsEditing(false);
  };

  const handlePasswordChange = (e) => {
    e.preventDefault();
    if (!currentPass || !newPass || !confirmPass) {
      showToast("Please fill in all security fields.", "error");
      return;
    }
    if (newPass !== confirmPass) {
      showToast("New passwords do not match.", "error");
      return;
    }

    showToast("Security keys updated. Premium password updated!", "success");
    setCurrentPass('');
    setNewPass('');
    setConfirmPass('');
  };

  return (
    <div className="space-y-6 font-sans">
      <div className="border-b border-slate-800 pb-4 flex justify-between items-center">
        <div>
          <h3 className="text-xl font-bold font-serif text-white tracking-wide">Security & Registry Profile</h3>
          <p className="text-slate-400 text-xs sm:text-sm">Manage personal vaults details, change security passwords, and notification channels.</p>
        </div>

        {/* KYC indicator status */}
        <div className="flex items-center gap-2 bg-navy border border-slate-700/60 px-4 py-2 rounded-xl">
          <ShieldCheck className="w-5 h-5 text-gold" />
          <div>
            <span className="text-[9px] uppercase tracking-wider text-slate-500 font-bold block">KYC Status</span>
            <span className="text-xs font-bold text-white leading-none">{currentUser?.kycStatus}</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left side: Profile edit details form */}
        <div className="lg:col-span-2 space-y-6">
          <div className="glass p-6 rounded-2xl border border-slate-700/40">
            <div className="flex justify-between items-center mb-6 border-b border-slate-800/80 pb-3">
              <h4 className="text-base font-bold font-serif text-white flex items-center gap-2">
                <User className="w-5 h-5 text-gold" />
                Personal Identification Dossier
              </h4>
              
              {!isEditing ? (
                <button
                  onClick={() => setIsEditing(true)}
                  className="px-4 py-1.5 border border-gold hover:bg-gold hover:text-navy text-gold text-xs font-bold uppercase tracking-wider rounded-lg transition-all focus:outline-none cursor-pointer"
                >
                  Edit Registry
                </button>
              ) : (
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setIsEditing(false);
                      // Reset values
                      setName(currentUser?.name);
                      setPhone(currentUser?.phone);
                      setAddress(currentUser?.address);
                      setDob(currentUser?.dob);
                    }}
                    className="px-3.5 py-1.5 border border-slate-700 hover:border-slate-500 text-slate-400 hover:text-slate-200 text-xs font-bold uppercase tracking-wider rounded-lg transition-all focus:outline-none"
                  >
                    Cancel
                  </button>
                  <button
                    onClick={handleProfileSave}
                    className="px-3.5 py-1.5 bg-gold hover:bg-gold-light text-navy text-xs font-bold uppercase tracking-wider rounded-lg transition-all focus:outline-none shadow-[0_0_12px_-3px_rgba(245,166,35,0.4)]"
                  >
                    Save
                  </button>
                </div>
              )}
            </div>

            <form onSubmit={handleProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    disabled={!isEditing}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-navy border border-slate-800 disabled:opacity-45 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Secure Email Address</label>
                  <input
                    type="email"
                    disabled
                    value={currentUser?.email}
                    className="w-full bg-navy border border-slate-800 opacity-45 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Registered Phone</label>
                  <input
                    type="text"
                    disabled={!isEditing}
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-navy border border-slate-800 disabled:opacity-45 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Date of Birth</label>
                  <input
                    type="date"
                    disabled={!isEditing}
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-navy border border-slate-800 disabled:opacity-45 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Registered Residence Coordinates</label>
                <textarea
                  rows="2"
                  disabled={!isEditing}
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-navy border border-slate-800 disabled:opacity-45 rounded-xl px-4 py-2 text-slate-200 text-sm focus:outline-none focus:border-gold/50 resize-none"
                ></textarea>
              </div>
            </form>
          </div>

          {/* Password mock form */}
          <div className="glass p-6 rounded-2xl border border-slate-700/40">
            <h4 className="text-base font-bold font-serif text-white flex items-center gap-2 mb-6 border-b border-slate-800/80 pb-3">
              <Lock className="w-5 h-5 text-gold" />
              Cryptographic Password Update
            </h4>

            <form onSubmit={handlePasswordChange} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Current Password</label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={currentPass}
                    onChange={(e) => setCurrentPass(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">New Secure Password</label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Confirm New Password</label>
                  <input
                    type="password"
                    placeholder="••••••••••••"
                    value={confirmPass}
                    onChange={(e) => setConfirmPass(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                </div>
              </div>

              <div className="flex justify-end pt-4 border-t border-slate-800/80">
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-navy hover:bg-[#1B315B] border border-slate-700 hover:border-gold text-slate-300 hover:text-gold text-xs font-bold uppercase tracking-wider rounded-xl transition-all focus:outline-none cursor-pointer"
                >
                  Change Password
                </button>
              </div>
            </form>
          </div>
        </div>

        {/* Right side: Notification checkboxes */}
        <div>
          <div className="glass p-6 rounded-2xl border border-slate-700/40 space-y-6">
            <h4 className="text-base font-bold font-serif text-white flex items-center gap-2 border-b border-slate-800/80 pb-3">
              <Bell className="w-5 h-5 text-gold" />
              Alert Subscriptions
            </h4>
            
            <p className="text-slate-400 text-xs sm:text-sm leading-relaxed mb-4">
              Toggle specific communication channels to receive real-time notifications about pending claims, premium bills, and security audits.
            </p>

            <div className="space-y-4">
              <label className="flex items-center justify-between p-3.5 bg-navy/35 border border-slate-800 rounded-xl cursor-pointer hover:border-gold/20 select-none">
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Secure Email Dispatch</span>
                  <span className="text-[10px] text-slate-500">Weekly invoices & policy receipts.</span>
                </div>
                <input
                  type="checkbox"
                  checked={notifs.email}
                  onChange={(e) => setNotifs(prev => ({ ...prev, email: e.target.checked }))}
                  className="rounded border-slate-800 text-gold bg-navy w-4.5 h-4.5 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-navy/35 border border-slate-800 rounded-xl cursor-pointer hover:border-gold/20 select-none">
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">SMS Alerts Channels</span>
                  <span className="text-[10px] text-slate-500">Immediate warnings on due dates.</span>
                </div>
                <input
                  type="checkbox"
                  checked={notifs.sms}
                  onChange={(e) => setNotifs(prev => ({ ...prev, sms: e.target.checked }))}
                  className="rounded border-slate-800 text-gold bg-navy w-4.5 h-4.5 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                />
              </label>

              <label className="flex items-center justify-between p-3.5 bg-navy/35 border border-slate-800 rounded-xl cursor-pointer hover:border-gold/20 select-none">
                <div className="flex flex-col">
                  <span className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">Direct Push Feeds</span>
                  <span className="text-[10px] text-slate-500">Live chat updates & bot notes.</span>
                </div>
                <input
                  type="checkbox"
                  checked={notifs.push}
                  onChange={(e) => setNotifs(prev => ({ ...prev, push: e.target.checked }))}
                  className="rounded border-slate-800 text-gold bg-navy w-4.5 h-4.5 cursor-pointer accent-gold focus:ring-0 focus:ring-offset-0"
                />
              </label>
            </div>
            
            <button
              onClick={() => showToast("Preferences updated!", "success")}
              className="w-full py-2.5 bg-gold hover:bg-gold-light text-navy font-bold rounded-xl text-xs uppercase tracking-wider transition-all shadow-[0_0_12px_rgba(245,166,35,0.3)]"
            >
              Update Preferences
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
