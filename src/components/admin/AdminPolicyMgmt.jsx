import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Grid, Plus, Edit2, Trash2, Eye, X, 
  ShieldCheck, AlertTriangle, Sparkles, Check 
} from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import DataTable from '../common/DataTable';
import StepperModal from '../common/StepperModal';
import ConfirmDialog from '../common/ConfirmDialog';

export default function AdminPolicyMgmt() {
  const { state, dispatch, showToast } = useApp();
  const { users } = useAuth();
  const { products, userPolicies } = state;

  const [selectedProduct, setSelectedProduct] = useState(null); // detail view purchasers list
  const [deleteProductConfirm, setDeleteProductConfirm] = useState(null); // double-confirm delete

  // Add / Edit Modal states
  const [modalOpen, setModalOpen] = useState(false);
  const [modalStep, setModalStep] = useState(0); // 0: Form, 1: Success
  const [editMode, setEditMode] = useState(false);

  // Form states
  const [prodId, setProdId] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState('Health');
  const [coverage, setCoverage] = useState('');
  const [premium, setPremium] = useState('');
  const [features, setFeatures] = useState(''); // text area separated by newlines
  const [description, setDescription] = useState('');

  const [errors, setErrors] = useState({});

  const categories = ['Health', 'Life', 'Vehicle', 'Home'];

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!name) newErrors.name = "Policy plan name is required";
    if (!coverage || parseFloat(coverage) <= 0) newErrors.coverage = "Sum coverage amount is required";
    if (!premium || parseFloat(premium) <= 0) newErrors.premium = "Annual premium dues is required";
    if (!description) newErrors.description = "Operational description required";
    if (!features) newErrors.features = "Input at least 3 features (separated by newlines)";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      showToast("Please fill in all mandatory fields", "error");
      return;
    }

    const featureList = features.split('\n').map(f => f.trim()).filter(Boolean);
    if (featureList.length < 2) {
      newErrors.features = "Please input at least 2 distinct bullet features";
      setErrors(newErrors);
      showToast("Bullet features checklist length insufficient", "error");
      return;
    }

    setErrors({});

    const productPayload = {
      id: editMode ? prodId : `${category.toLowerCase()}-${Date.now()}`,
      name,
      category,
      coverage: parseFloat(coverage),
      premium: parseFloat(premium),
      features: featureList,
      description,
      isActive: true
    };

    if (editMode) {
      dispatch({ type: 'EDIT_PRODUCT', payload: productPayload });
      showToast("Policy plan updated successfully!", "success");
    } else {
      dispatch({ type: 'ADD_PRODUCT', payload: productPayload });
      showToast("New policy plan generated successfully!", "success");
    }

    setModalStep(1);
  };

  const startAddProduct = () => {
    setEditMode(false);
    setProdId('');
    setName('');
    setCategory('Health');
    setCoverage('');
    setPremium('');
    setFeatures('');
    setDescription('');
    setErrors({});
    setModalStep(0);
    setModalOpen(true);
  };

  const startEditProduct = (prod) => {
    setEditMode(true);
    setProdId(prod.id);
    setName(prod.name);
    setCategory(prod.category);
    setCoverage(prod.coverage.toString());
    setPremium(prod.premium.toString());
    setFeatures(prod.features.join('\n'));
    setDescription(prod.description);
    setErrors({});
    setModalStep(0);
    setModalOpen(true);
  };

  const handleDeleteConfirm = () => {
    dispatch({ type: 'DELETE_PRODUCT', payload: deleteProductConfirm.id });
    showToast(`Policy plan ${deleteProductConfirm.name} deleted!`, "success");
    setDeleteProductConfirm(null);
  };

  const handleToggleActive = (prodId) => {
    dispatch({ type: 'TOGGLE_PRODUCT_AVAILABILITY', payload: prodId });
    showToast("Product availability status synchronized!", "success");
  };

  // Find who bought the selected policy
  const getPolicyPurchasers = () => {
    if (!selectedProduct) return [];
    
    return userPolicies.map(up => {
      if (up.productId !== selectedProduct.id) return null;
      const user = users.find(u => u.id === up.userId);
      return {
        policyNo: up.policyNo,
        userName: user?.name || "Premium Member",
        userEmail: user?.email || "unknown@auratrust.com",
        status: up.status,
        coverageAmount: up.customizedCoverage || up.coverageAmount
      };
    }).filter(Boolean);
  };

  const purchasers = getPolicyPurchasers();

  // Columns for Policy management DataTable
  const columns = [
    { header: "Plan ID", key: "id", sortable: true, render: (row) => <span className="font-mono text-xs text-slate-500">{row.id}</span> },
    { header: "Plan Name", key: "name", sortable: true, render: (row) => <span className="font-serif font-bold text-white leading-snug">{row.name}</span> },
    { header: "Category", key: "category", sortable: true, render: (row) => <span className="text-[10px] uppercase font-bold text-gold px-2.5 py-1 bg-gold/10 border border-gold/25 rounded-md">{row.category}</span> },
    { header: "Core Coverage", key: "coverage", sortable: true, render: (row) => <span className="text-white font-bold">{formatCurrency(row.coverage)}</span> },
    { header: "Base Premium", key: "premium", sortable: true, render: (row) => <span className="text-gold font-bold">{formatCurrency(row.premium)}/yr</span> },
    { 
      header: "Registry Visibility", 
      key: "isActive", 
      sortable: true, 
      render: (row) => (
        <button
          onClick={() => handleToggleActive(row.id)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border transition-all text-xs font-bold uppercase tracking-wider focus:outline-none ${
            row.isActive 
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400' 
              : 'bg-rose-500/10 border-rose-500/30 text-rose-400'
          }`}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-current"></span>
          {row.isActive ? 'Available' : 'Restricted'}
        </button>
      ) 
    },
    {
      header: "Actions",
      key: "actions",
      render: (row) => (
        <div className="flex gap-2">
          <button
            onClick={() => setSelectedProduct(row)}
            title="View Policy Purchasers"
            className="p-2 border border-slate-700 hover:border-gold hover:text-gold text-slate-400 rounded-lg transition-all focus:outline-none cursor-pointer"
          >
            <Eye className="w-4 h-4" />
          </button>
          <button
            onClick={() => startEditProduct(row)}
            title="Edit Policy Plan"
            className="p-2 border border-slate-700 hover:border-gold hover:text-gold text-slate-400 rounded-lg transition-all focus:outline-none cursor-pointer"
          >
            <Edit2 className="w-4 h-4" />
          </button>
          <button
            onClick={() => setDeleteProductConfirm(row)}
            title="Delete Policy Plan"
            className="p-2 border border-slate-700 hover:border-rose-500 hover:text-rose-500 text-slate-400 rounded-lg transition-all focus:outline-none cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
          </button>
        </div>
      )
    }
  ];

  return (
    <div className="space-y-6 font-sans">
      <div className="flex justify-between items-center border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-xl font-bold font-serif text-white tracking-wide">Protection Plan Database</h3>
          <p className="text-slate-400 text-xs sm:text-sm">Manage the active 12-safeguard product database, adjust terms, and view live client allocations.</p>
        </div>
        <button
          onClick={startAddProduct}
          className="px-5 py-2.5 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-xs sm:text-sm uppercase tracking-wider transition-all shadow-[0_0_15px_rgba(245,166,35,0.3)] flex items-center gap-1.5 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          Add Product Plan
        </button>
      </div>

      {/* Product list DataTable */}
      <div className="animate-fade-in">
        <DataTable
          columns={columns}
          data={products}
          searchField="name"
          searchPlaceholder="Search protection plans by name..."
          pageSize={6}
        />
      </div>

      {/* View Purchasers List Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-[#050D1C]/80 backdrop-blur-md" onClick={() => setSelectedProduct(null)}></div>
          
          <div className="relative glass bg-[#0B1E3D]/95 border border-slate-700/80 rounded-2xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl flex flex-col max-h-[90vh] overflow-hidden animate-scale-up">
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 text-slate-400 hover:text-white transition-all focus:outline-none"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold font-serif text-white mb-2 pr-8 uppercase tracking-wide">
              Safeguard Purchaser Ledger
            </h3>
            <p className="text-slate-400 text-xs sm:text-sm mb-6">
              Listing premium client accounts synchronized to: <span className="text-white font-bold">{selectedProduct.name}</span>
            </p>

            <div className="flex-1 overflow-y-auto pr-1">
              {purchasers.length > 0 ? (
                <div className="space-y-3 font-sans text-xs sm:text-sm">
                  {purchasers.map((p, idx) => (
                    <div key={idx} className="flex flex-col sm:flex-row justify-between items-start sm:items-center p-3.5 bg-navy/55 border border-slate-800 rounded-xl gap-3">
                      <div>
                        <h4 className="text-sm font-bold text-white uppercase tracking-wider">{p.userName}</h4>
                        <span className="text-[10px] text-slate-500 font-mono">Contract No: {p.policyNo} | {p.userEmail}</span>
                      </div>
                      <div className="flex gap-4 items-center w-full sm:w-auto justify-between border-t border-slate-800/80 sm:border-t-0 pt-2 sm:pt-0">
                        <div className="text-right">
                          <span className="text-[9px] text-slate-500 uppercase font-semibold block">Coverage limit</span>
                          <span className="text-white font-bold">{formatCurrency(p.coverageAmount)}</span>
                        </div>
                        <span className="block shrink-0"><StatusBadge status={p.status} /></span>
                      </div>
                    </div>
                  ))}
                </div>
              ) : (
                <div className="py-12 text-center text-slate-500 text-xs sm:text-sm border border-slate-800/60 rounded-xl glass">
                  No active client holds this safeguard policy plan.
                </div>
              )}
            </div>

            <div className="mt-6 pt-4 border-t border-slate-800/60 flex justify-end">
              <button
                onClick={() => setSelectedProduct(null)}
                className="px-5 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all focus:outline-none"
              >
                Close Ledger
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Product Add/Edit Stepper Modal */}
      {modalOpen && (
        <StepperModal
          isOpen={modalOpen}
          onClose={() => setModalOpen(false)}
          title={editMode ? `Edit Product Safeguard: ${name}` : "Create New Product Safeguard"}
          steps={['Plan Parameters', 'Completion']}
          currentStep={modalStep}
        >
          {modalStep === 0 && (
            <form onSubmit={handleSubmit} className="space-y-4 font-sans text-slate-200">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Plan Template Name</label>
                  <input
                    type="text"
                    placeholder="e.g. AuraEstate Premium Shield"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.name && <span className="text-xs text-rose-500 mt-1 block">{errors.name}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Plan Category Class</label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full bg-navy border border-slate-800 text-slate-300 text-sm py-2.5 px-4 rounded-xl focus:outline-none focus:border-gold/50 cursor-pointer"
                  >
                    {categories.map((cat, idx) => (
                      <option key={idx} value={cat}>{cat}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Core Sum Coverage ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 500000"
                    value={coverage}
                    onChange={(e) => setCoverage(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.coverage && <span className="text-xs text-rose-500 mt-1 block">{errors.coverage}</span>}
                </div>

                <div>
                  <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Base Annual Premium ($)</label>
                  <input
                    type="number"
                    placeholder="e.g. 950"
                    value={premium}
                    onChange={(e) => setPremium(e.target.value)}
                    className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2.5 text-slate-200 text-sm focus:outline-none focus:border-gold/50"
                  />
                  {errors.premium && <span className="text-xs text-rose-500 mt-1 block">{errors.premium}</span>}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Bullet Features List (One feature per line)</label>
                <textarea
                  rows="3"
                  placeholder="Feature Bullet 1&#10;Feature Bullet 2&#10;Feature Bullet 3"
                  value={features}
                  onChange={(e) => setFeatures(e.target.value)}
                  className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2 text-slate-200 text-sm focus:outline-none focus:border-gold/50 resize-none placeholder:text-slate-600"
                ></textarea>
                {errors.features && <span className="text-xs text-rose-500 mt-1 block">{errors.features}</span>}
              </div>

              <div>
                <label className="block text-xs font-semibold text-slate-500 uppercase mb-1">Plan Operational Description</label>
                <textarea
                  rows="2"
                  placeholder="Describe scope, ward parameters, and primary security guarantees..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-navy border border-slate-800 rounded-xl px-4 py-2 text-slate-200 text-sm focus:outline-none focus:border-gold/50 resize-none placeholder:text-slate-600"
                ></textarea>
                {errors.description && <span className="text-xs text-rose-500 mt-1 block">{errors.description}</span>}
              </div>

              {/* Action buttons */}
              <div className="flex gap-3 justify-end pt-4 border-t border-slate-800/60 mt-6">
                <button
                  type="button"
                  onClick={() => setModalOpen(false)}
                  className="px-4 py-2 border border-slate-700 hover:border-slate-500 text-slate-200 rounded-xl text-sm font-semibold transition-all focus:outline-none"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2 bg-gradient-to-r from-gold-dark via-gold to-gold-light hover:from-gold hover:to-gold-light text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)]"
                >
                  {editMode ? "Commit Safeguard" : "Establish Safeguard"}
                </button>
              </div>
            </form>
          )}

          {modalStep === 1 && (
            <div className="flex flex-col items-center justify-center text-center py-10 font-sans text-slate-200">
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 rounded-full mb-6">
                <Check className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-bold font-serif text-white mb-2 tracking-wide">Safeguard Registered</h3>
              <p className="text-slate-300 text-xs sm:text-sm max-w-sm leading-relaxed mb-6">
                The product plan parameters have been successfully synchronized to our customer portal database index.
              </p>

              <button
                onClick={() => setModalOpen(false)}
                className="px-6 py-2.5 bg-gold text-navy font-bold rounded-xl text-sm transition-all shadow-[0_0_15px_rgba(245,166,35,0.4)] uppercase tracking-wider"
              >
                Done
              </button>
            </div>
          )}
        </StepperModal>
      )}

      {/* Double confirm delete dialog */}
      <ConfirmDialog
        isOpen={!!deleteProductConfirm}
        title="Confirm Plan Deletion"
        message={`Are you absolutely sure you wish to delete the policy template: ${deleteProductConfirm?.name}? Deleting this plan permanently removes it from the catalog.`}
        confirmLabel="De-register Plan"
        onConfirm={handleDeleteConfirm}
        onCancel={() => setDeleteProductConfirm(null)}
      />
    </div>
  );
}
