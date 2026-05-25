import React from 'react';
import { useApp } from '../../context/AppContext';
import { useAuth } from '../../context/AuthContext';
import { 
  Users, ShieldCheck, FileText, DollarSign, 
  TrendingUp, Activity, CheckCircle, Clock 
} from 'lucide-react';
import { formatCurrency } from '../../utils/helpers';
import KPICard from '../common/KPICard';

// Import Recharts
import { 
  ResponsiveContainer, BarChart, Bar, XAxis, YAxis, 
  Tooltip, CartesianGrid, PieChart, Pie, Cell, 
  LineChart, Line, Legend 
} from 'recharts';

export default function AdminOverview() {
  const { state } = useApp();
  const { users: authUsers } = useAuth();
  const { userPolicies, claims, payments, products } = state;

  // Filter out admins from user metrics
  const customers = authUsers.filter(u => u.role === 'customer');
  const activePolicies = userPolicies.filter(p => p.status === 'Active');
  const pendingClaims = claims.filter(c => c.status === 'Submitted' || c.status === 'Under Review');
  const totalRevenue = payments.reduce((acc, p) => p.status === 'Success' ? acc + p.amount : acc, 0);

  // 1. Bar Chart: Monthly collections (last 6 months)
  const collectionData = [
    { month: 'Dec', collection: 4500 },
    { month: 'Jan', collection: 6200 },
    { month: 'Feb', collection: 5100 },
    { month: 'Mar', collection: 7800 },
    { month: 'Apr', collection: 9200 },
    { month: 'May', collection: totalRevenue > 0 ? Math.round(totalRevenue) : 8500 }
  ];

  // 2. Pie Chart: Policy distribution
  const categoriesCount = userPolicies.reduce((acc, p) => {
    const prod = products.find(pr => pr.id === p.productId);
    const cat = prod?.category || 'General';
    acc[cat] = (acc[cat] || 0) + 1;
    return acc;
  }, {});

  const pieData = Object.keys(categoriesCount).map(key => ({
    name: key,
    value: categoriesCount[key]
  }));

  const COLORS = ['#F5A623', '#10B981', '#3B82F6', '#EC4899'];

  // 3. Line Chart: Claims raised vs settled
  const claimsTrendData = [
    { name: 'Dec', Raised: 4, Settled: 2 },
    { name: 'Jan', Raised: 6, Settled: 4 },
    { name: 'Feb', Raised: 3, Settled: 3 },
    { name: 'Mar', Raised: 8, Settled: 5 },
    { name: 'Apr', Raised: 5, Settled: 4 },
    { name: 'May', Raised: claims.length, Settled: claims.filter(c => c.status === 'Approved').length }
  ];

  // 4. Recent Feed details
  const recentActivities = [
    { title: "New user registered", detail: "Sophia Vance opened a premium customer safeguard.", time: "10 mins ago", icon: Users, color: "text-blue-400" },
    { title: "Escrow payment settled", detail: "Payment of $1,800 received for Health premium.", time: "1 hour ago", icon: DollarSign, color: "text-emerald-400" },
    { title: "New Claim assertion", detail: "Medical surgery claim registered under CLM-883719.", time: "4 hours ago", icon: FileText, color: "text-amber-400" }
  ];

  return (
    <div className="space-y-8 font-sans">
      <div className="border-b border-slate-800 pb-4">
        <h3 className="text-xl font-bold font-serif text-white tracking-wide">Operations Overview Desk</h3>
        <p className="text-slate-400 text-xs sm:text-sm">Real-time metrics, aggregate analytical ledgers, and transaction flows.</p>
      </div>

      {/* KPI metrics row */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <KPICard
          title="Total active users"
          value={customers.length}
          icon={Users}
          trend="+12%"
          trendType="positive"
          description="vs last fiscal quarter"
        />
        <KPICard
          title="Active safeguards"
          value={activePolicies.length}
          icon={ShieldCheck}
          trend="+8%"
          trendType="positive"
          description="active asset covers"
        />
        <KPICard
          title="Pending claims review"
          value={pendingClaims.length}
          icon={FileText}
          trend="-2%"
          trendType="negative"
          description="claims in queue"
        />
        <KPICard
          title="Consolidated Collections"
          value={formatCurrency(totalRevenue)}
          icon={DollarSign}
          trend="+22%"
          trendType="positive"
          description="direct escrow balances"
        />
      </div>

      {/* Grid of Recharts dashboards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Monthly collection bar chart */}
        <div className="glass p-6 rounded-2xl border border-slate-700/40">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-slate-800 pb-2">Premium Collections Ledger (Last 6 Months)</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={collectionData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="month" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0B1E3D', borderColor: '#475569', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Bar dataKey="collection" fill="#F5A623" radius={[4, 4, 0, 0]} name="Premium Collected ($)" />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Claims line chart */}
        <div className="glass p-6 rounded-2xl border border-slate-700/40">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-slate-800 pb-2">Claims Assertion Trends</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={claimsTrendData}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1E293B" />
                <XAxis dataKey="name" stroke="#94A3B8" fontSize={11} />
                <YAxis stroke="#94A3B8" fontSize={11} />
                <Tooltip 
                  contentStyle={{ backgroundColor: '#0B1E3D', borderColor: '#475569', borderRadius: '12px' }}
                  labelStyle={{ color: '#fff', fontWeight: 'bold' }}
                />
                <Legend verticalAlign="top" height={36} iconType="circle" />
                <Line type="monotone" dataKey="Raised" stroke="#F5A623" strokeWidth={2.5} name="Claims Filed" activeDot={{ r: 6 }} />
                <Line type="monotone" dataKey="Settled" stroke="#10B981" strokeWidth={2.5} name="Claims Settled" />
              </LineChart>
            </ResponsiveContainer>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Pie Distribution chart */}
        <div className="lg:col-span-1 glass p-6 rounded-2xl border border-slate-700/40">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-slate-800 pb-2">Safeguards Allocation</h4>
          <div className="h-64 flex flex-col justify-center items-center">
            {pieData.length > 0 ? (
              <ResponsiveContainer width="100%" height="90%">
                <PieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={55}
                    outerRadius={75}
                    paddingAngle={3}
                    dataKey="value"
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#0B1E3D', borderColor: '#475569', borderRadius: '12px' }}
                  />
                </PieChart>
              </ResponsiveContainer>
            ) : (
              <span className="text-slate-500 text-xs">No active policies</span>
            )}
            
            {/* Legend color row */}
            <div className="flex flex-wrap gap-x-4 gap-y-1 justify-center mt-2 text-[10px] text-slate-400 font-semibold uppercase tracking-wider">
              {pieData.map((entry, idx) => (
                <div key={idx} className="flex items-center gap-1">
                  <span className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: COLORS[idx % COLORS.length] }}></span>
                  {entry.name}: {entry.value}
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Recent operations activity feed */}
        <div className="lg:col-span-2 glass p-6 rounded-2xl border border-slate-700/40">
          <h4 className="text-sm font-bold uppercase tracking-wider text-slate-400 mb-6 border-b border-slate-800 pb-2">Operations Feed</h4>
          <div className="space-y-4">
            {recentActivities.map((act, idx) => {
              const Icon = act.icon;
              return (
                <div key={idx} className="flex justify-between items-start p-3 bg-navy/35 border border-slate-800 rounded-xl">
                  <div className="flex gap-3">
                    <div className={`p-2.5 bg-navy border border-slate-800 rounded-xl ${act.color}`}>
                      <Icon className="w-5 h-5" />
                    </div>
                    <div>
                      <h5 className="text-xs sm:text-sm font-bold text-white uppercase tracking-wider">{act.title}</h5>
                      <p className="text-[11px] text-slate-400 mt-0.5">{act.detail}</p>
                    </div>
                  </div>
                  <span className="text-[10px] text-slate-500 font-bold uppercase">{act.time}</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
