import React, { useState } from 'react';
import { useAuth } from '../../context/AuthContext';
import { useApp } from '../../context/AppContext';
import { Users, UserPlus, Eye, ShieldCheck, X, ToggleLeft, ToggleRight, Sparkles } from 'lucide-react';
import DataTable from '../common/DataTable';
import StepperModal from '../common/StepperModal';
import StatusBadge from '../common/StatusBadge';

export default function AdminUserMgmt() {
  const { users, toggleUserStatus, addUser } = useAuth();
  const { showToast } = useApp();

  const [selectedUser, setSelectedUser] = useState(null); // detail view modal
  
  // Add user modal states
  const [addModalOpen, setAddModalOpen] = useState(false);
  const [addStep, setAddStep] = useState(0); // 0: Form, 1: Success
  
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [role, setRole] = useState('customer');
  const [password, setPassword] = useState('password123');
  const [address, setAddress] = useState('');
  const [dob, setDob] = useState('');

  const [errors, setErrors] = useState({});

  // Filter out CAO/Admins if they don't want to manage admins, but listing all users is great
  // Filter search matches
  const customers = users.filter(u => u.role !== 'admin' || u.email !== 'admin@auratrust.com');

  const handleAddSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name) newErrors.name = "Full name is required";
    if (!email || !email.includes('@')) newErrors.email = "Valid email is required";
    if (!phone) newErrors.phone = "Phone number is required";
    if (!address) newErrors.address = "Registered residence coordinates required";
    if (!dob) newErrors.dob = "Birth date is required";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast("Please fill in all mandatory details", "error");
      return;
    }

    setErrors({});
    const newUser = addUser({ name, email, phone, role, password, address, dob });
    
    showToast(`User ${name} registered successfully!`, "success");
    setAddStep(1);
  };

  const startAddUser = () => {
    setName('');
    setEmail('');
    setPhone('');
    setRole('customer');
    setPassword('password123');
    setAddress('');
    setDob('');
    setErrors({});
    setAddStep(0);
    setAddModalOpen(true);
  };

  // Toggle user state helper
  const handleToggleStatus = (user) => {
    toggleUserStatus(user.id);
    showToast(`User status for ${user.name} toggled successfully!`, "success");
  };

  // Columns for User Management DataTable
  const columns = [
    { header: "User ID", key: "id", sortable: true, render: (row) => <span className="font-mono text-xs font-bold text-slate-400">{row.id}</span> },
    { header: "Legal Name", key: "name", sortable: true },
    { header: "Email Address", key: "email", sortable: true },
    { header: "Contact Number", key: "phone", sortable: true },
    { header: "KYC Tier", key: "kycStatus", sortable: true, render: (row) => <StatusBadge status={row.kycStatus} /> },
    { 
      header: "Status Toggle", 
      key: "active", 
      sortable: true,
      render: (row) => (
        <button
          onClick={() => handleToggleStatus(row)}
          className={`flex items-center gap-1 focus:outline-none transition-colors duration-150 ${row.active ? 'text-emerald-400' : 'text-slate-500'}`}
        >
          {row.active ? <ToggleRight className="w-8 h-8" /> : <ToggleLeft className="w-8 h-8" />}
          <span className="text-[10px] uppercase font-bold tracking-wider">{row.active ? 'Active' : 'Deactive'}</span>
        </button>
      )
    },
    {
      header: "Actions",
      key: "actions",
      render: (row) => (
        <button
          onClick={() => setSelectedUser(row)}
          className="p-2 border border-slate-700 hover:border-gold text-slate-300 hover:text-gold rounded-lg transition-all flex items-center gap-1.5 focus:outline-none cursor-pointer"
        >
          <Eye className="w-3.5 h-3.5" />
          View logs
        </button>
      )
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-white tracking-wide">User Registration Ledger</h3>
          <p className="text-slate-400 text-xs sm:text-sm">Inspect luxury fintech profile vaults, deactivate access keys, or establish new credentials.</p>
        </div>
        <button
          onClick={startAddUser}
          className="px-5 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1.5 cursor-pointer"
        >
          <UserPlus className="w-4 h-4" />
          Add User
        </button>
      </div>

      {/* Grid of Users table */}
      <div className="animate-fade-in">
        <DataTable
          columns={columns}
          data={customers}
          searchField="name"
          searchPlaceholder="Search customer accounts by name..."
          pageSize={6}
        />
      </div>

      {/* View User Details Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050D1C]/80 backdrop-blur-md" onClick={() => setSelectedUser(null)}></div>
          
          <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl max-w-lg w-full p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
            <button
              onClick={() => setSelectedUser(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-all focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold font-serif text-white mb-6 pr-8 uppercase tracking-wide">
              Customer Vault Dossier
            </h3>

            <div className="flex-1 overflow-y-auto pr-1 space-y-4 font-sans text-xs sm:text-sm">
              <div className="flex items-center gap-3 p-4 bg-navy rounded-xl border border-slate-800">
                <div className="w-12 h-12 rounded-full bg-gold/10 border border-gold/30 text-gold flex items-center justify-center font-bold text-lg uppercase shrink-0">
                  {selectedUser.name.charAt(0)}
                </div>
                <div>
                  <h4 className="text-sm font-bold text-white uppercase tracking-wider">{selectedUser.name}</h4>
                  <span className="text-[10px] text-slate-500 font-mono">Dossier ID: {selectedUser.id}</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 border-t border-slate-800/80 pt-4">
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[10px] tracking-wider mb-0.5">Secure Email</span>
                  <span className="text-white font-medium">{selectedUser.email}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[10px] tracking-wider mb-0.5">Contact Number</span>
                  <span className="text-white font-medium">{selectedUser.phone}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[10px] tracking-wider mb-0.5">Birth Date</span>
                  <span className="text-slate-300 font-medium">{selectedUser.dob}</span>
                </div>
                <div>
                  <span className="text-slate-500 font-bold uppercase block text-[10px] tracking-wider mb-0.5">KYC status badge</span>
                  <span className="block mt-0.5"><StatusBadge status={selectedUser.kycStatus} /></span>
                </div>
              </div>

              <div className="border-t border-slate-800/80 pt-4">
                <span className="text-slate-500 font-bold uppercase block text-[10px] tracking-wider mb-1">Registered Residency Coordinate</span>
                <span className="text-slate-300 leading-relaxed block italic">"{selectedUser.address}"</span>
              </div>
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end">
              <button
                onClick={() => setSelectedUser(null)}
                className="px-5 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all focus:outline-none"
              >
                Close Dossier
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Add User Stepper Modal */}
      {addModalOpen && (
        <StepperModal
          isOpen={addModalOpen}
          onClose={() => setAddModalOpen(false)}
          title="Add New Member Account"
          steps={['Registry Form', 'Completion']}
          currentStep={addStep}
        >
          {addStep === 0 && (
            <form onSubmit={handleAddSubmit} className="space-y-4 font-sans text-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Full Legal Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Sophia Vance"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.name && <span className="text-xs text-rose-500 mt-1 block">{errors.name}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Secure Email Address</label>
                  <input
                    type="email"
                    placeholder="e.g. sophia@auratrust.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.email && <span className="text-xs text-rose-500 mt-1 block">{errors.email}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Contact Phone</label>
                  <input
                    type="text"
                    placeholder="+91 99999 88888"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.phone && <span className="text-xs text-rose-500 mt-1 block">{errors.phone}</span>}
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Birth Date</label>
                  <input
                    type="date"
                    value={dob}
                    onChange={(e) => setDob(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50 cursor-pointer"
                  />
                  {errors.dob && <span className="text-xs text-rose-500 mt-1 block">{errors.dob}</span>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Registered Secure Residence Address</label>
                <textarea
                  rows="2"
                  placeholder="Street details, Penthouse coordinates, Capital zone..."
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2 text-slate-200 text-sm focus:outline-none focus:border-gold/50 resize-none"
                ></textarea>
                {errors.address && <span className="text-xs text-rose-500 mt-1 block">{errors.address}</span>}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6">
                <button
                  type="button"
                  onClick={() => setAddModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)]"
                >
                  Establish Member
                </button>
              </div>
            </form>
          )}

          {addStep === 1 && (
            <div className="flex flex-col items-center justify-center text-center py-10 font-sans">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                <ShieldCheck className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Member Registered</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6">
                The account has been securely synchronized in our premium registry files. Temporary entry keys have been allocated.
              </p>

              <button
                onClick={() => setAddModalOpen(false)}
                className="px-6 py-2.5 bg-gold text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)] uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          )}
        </StepperModal>
      )}
    </div>
  );
}
