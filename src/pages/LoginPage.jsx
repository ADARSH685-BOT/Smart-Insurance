import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useApp } from '../context/AppContext';
import { ShieldCheck, User, Mail, Lock, Phone, Sparkles } from 'lucide-react';

export default function LoginPage() {
  const { currentUser, isLoggedIn, login, register } = useAuth();
  const { showToast } = useApp();

  const [isSignUp, setIsSignUp] = useState(false);
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('customer'); // 'customer' or 'admin'
  const [isLoading, setIsLoading] = useState(false);

  // Form error states
  const [errors, setErrors] = useState({});

  const handleSubmit = (e) => {
    e.preventDefault();
    setErrors({});
    
    // Basic Form Validations
    const newErrors = {};
    if (!email) newErrors.email = "Email is required";
    if (!password) newErrors.password = "Password is required";
    
    if (isSignUp) {
      if (!name) newErrors.name = "Full name is required";
      if (!phone) newErrors.phone = "Phone number is required";
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast("Please fix the validation errors", "error");
      return;
    }

    setIsLoading(true);

    setTimeout(() => {
      if (isSignUp) {
        // Sign Up Flow
        const res = register(name, email, password, phone, role);
        setIsLoading(false);
        if (res.success) {
          showToast(`Welcome ${name}! AuraTrust Safeguard active.`, "success");
        } else {
          showToast(res.message, "error");
        }
      } else {
        // Login Flow
        const res = login(email, password, role);
        setIsLoading(false);
        if (res.success) {
          showToast(`Welcome back to AuraTrust secure vault!`, "success");
        } else {
          showToast(res.message, "error");
        }
      }
    }, 1200);
  };

  const handleDemoCredentials = (demoRole) => {
    if (demoRole === 'admin') {
      setEmail('admin@auratrust.com');
      setPassword('admin123');
      setRole('admin');
    } else {
      setEmail('customer@auratrust.com');
      setPassword('password123');
      setRole('customer');
    }
    setIsSignUp(false);
  };

  return (
    <div className="min-h-screen bg-[#050D1C] flex items-center justify-center p-4 relative overflow-hidden font-sans">
      {/* Decorative luxury abstract glowing background spheres */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-gold/5 rounded-full filter blur-3xl animate-pulse-slow"></div>
      <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-navy-light/10 rounded-full filter blur-3xl"></div>

      {/* Main card */}
      <div className="w-full max-w-lg glass bg-[#0B1E3D]/80 border border-slate-700/60 rounded-3xl p-6 sm:p-10 shadow-2xl relative z-10 animate-scale-up">
        {/* Brand Logo and Slogan */}
        <div className="flex flex-col items-center mb-8 select-none">
          <div className="p-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light rounded-2xl border border-gold-light shadow-[0_0_20px_rgba(245,166,35,0.25)] flex items-center justify-center mb-4">
            <ShieldCheck className="w-8 h-8 text-navy" />
          </div>
          <h2 className="text-3xl font-bold font-serif text-white tracking-wide">AURA<span className="text-gold">TRUST</span></h2>
          <span className="text-[10px] uppercase tracking-widest text-slate-400 font-bold mt-1">premium wealth & policy protection</span>
        </div>

        {/* Tab Headers */}
        <div className="flex border border-slate-700/60 rounded-xl overflow-hidden mb-6">
          <button
            onClick={() => { setIsSignUp(false); setErrors({}); }}
            className={`flex-1 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all focus:outline-none ${
              !isSignUp ? 'bg-gold text-navy font-bold' : 'bg-navy/30 text-slate-400 hover:text-slate-200'
            }`}
          >
            Vault Entrance
          </button>
          <button
            onClick={() => { setIsSignUp(true); setErrors({}); }}
            className={`flex-1 py-3 text-xs sm:text-sm font-semibold uppercase tracking-wider transition-all focus:outline-none ${
              isSignUp ? 'bg-gold text-navy font-bold' : 'bg-navy/30 text-slate-400 hover:text-slate-200'
            }`}
          >
            Establish Trust
          </button>
        </div>

        {/* Form Container */}
        <form onSubmit={handleSubmit} className="space-y-4">
          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Full Legal Name</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <User className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="e.g. Adarsh Kumar"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-navy-light/30 border border-slate-700/60 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-gold/50"
                />
              </div>
              {errors.name && <span className="text-xs text-rose-400 mt-1 block">{errors.name}</span>}
            </div>
          )}

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5 font-sans">Secure Email Address</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                <Mail className="w-4 h-4" />
              </span>
              <input
                type="email"
                placeholder="e.g. customer@auratrust.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-navy-light/30 border border-slate-700/60 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-gold/50"
              />
            </div>
            {errors.email && <span className="text-xs text-rose-400 mt-1 block">{errors.email}</span>}
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Alpha Vault Password</label>
            <div className="relative">
              <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                <Lock className="w-4 h-4" />
              </span>
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 bg-navy-light/30 border border-slate-700/60 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-gold/50"
              />
            </div>
            {errors.password && <span className="text-xs text-rose-400 mt-1 block">{errors.password}</span>}
          </div>

          {isSignUp && (
            <div>
              <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Mobile Registry Phone</label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-slate-500">
                  <Phone className="w-4 h-4" />
                </span>
                <input
                  type="text"
                  placeholder="+91 98765 43210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="w-full pl-10 pr-4 py-2.5 bg-navy-light/30 border border-slate-700/60 rounded-xl text-sm text-slate-100 focus:outline-none focus:border-gold/50"
                />
              </div>
              {errors.phone && <span className="text-xs text-rose-400 mt-1 block">{errors.phone}</span>}
            </div>
          )}

          {/* Role selector dropdown */}
          <div>
            <label className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-1.5">Escrow Role Designation</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full bg-navy-light/30 border border-slate-700/60 text-slate-300 text-sm py-2.5 px-4 rounded-xl focus:outline-none focus:border-gold/50 cursor-pointer"
            >
              <option value="customer">Premium Customer Portal</option>
              <option value="admin">System Operations Dashboard</option>
            </select>
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isLoading}
            className="w-full flex items-center justify-center py-3 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light disabled:opacity-50 text-navy font-bold rounded-xl text-sm uppercase tracking-wider transition-all duration-200 mt-6 shadow-[0_4px_25px_rgba(245,166,35,0.3)] cursor-pointer"
          >
            {isLoading ? (
              <span className="w-5 h-5 rounded-full border-2 border-navy border-t-transparent animate-spin mr-2"></span>
            ) : null}
            {isSignUp ? "Establish Trust Safeguard" : "Unlock Secure Vault"}
          </button>
        </form>

        {/* Demo Fast Logins */}
        <div className="mt-8 pt-6 border-t border-slate-800/80 text-center">
          <p className="text-xs text-slate-500 font-semibold mb-3 uppercase tracking-wider flex items-center justify-center gap-1">
            <Sparkles className="w-3.5 h-3.5 text-gold" /> Quick Credentials
          </p>
          <div className="flex gap-3 justify-center">
            <button
              onClick={() => handleDemoCredentials('customer')}
              className="px-4 py-1.5 text-xs bg-navy hover:bg-slate-800 text-slate-300 border border-slate-700/60 rounded-lg transition-all"
            >
              👤 Cust Demo
            </button>
            <button
              onClick={() => handleDemoCredentials('admin')}
              className="px-4 py-1.5 text-xs bg-navy hover:bg-slate-800 text-slate-300 border border-slate-700/60 rounded-lg transition-all"
            >
              ⚙️ Admin Demo
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
