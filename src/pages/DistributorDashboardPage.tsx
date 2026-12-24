import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BarChart3,
  Briefcase,
  CheckCircle2,
  ClipboardCheck,
  HelpCircle,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BrandLogo } from '../components/BrandLogo';
import {
  DISTRIBUTOR_GROWTH_DATA,
  SAMPLE_NETWORK_RETAILERS,
  SAMPLE_RETAILER_TRANSACTIONS,
  type SampleNetworkRetailer,
} from '../data/dashboardData';
import { useToast } from '../components/ToastContext';

type DistributorTab =
  | 'dashboard'
  | 'profile'
  | 'network'
  | 'add-retailer'
  | 'approvals'
  | 'commissions'
  | 'transactions'
  | 'analytics'
  | 'support'
  | 'settings';

const DIST_NAV: {
  id: DistributorTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'network', label: 'Retailer Network', icon: Users },
  { id: 'add-retailer', label: 'Add Retailer', icon: UserPlus },
  { id: 'approvals', label: 'Retailer Approvals', icon: ClipboardCheck },
  { id: 'commissions', label: 'Commission Reports', icon: Briefcase },
  { id: 'transactions', label: 'Transactions', icon: Activity },
  { id: 'analytics', label: 'Performance Analytics', icon: BarChart3 },
  { id: 'support', label: 'Support', icon: HelpCircle },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const formatINR = (n: number) => `₹${n.toLocaleString('en-IN')}`;

export const DistributorDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<DistributorTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [retailers, setRetailers] = useState<SampleNetworkRetailer[]>(
    SAMPLE_NETWORK_RETAILERS
  );
  const [search, setSearch] = useState('');

  // Add Retailer prototype state
  const [newShop, setNewShop] = useState('');
  const [newOwner, setNewOwner] = useState('');
  const [newCity, setNewCity] = useState('');
  const [newDistrict, setNewDistrict] = useState('');

  const activeCount = retailers.filter((r) => r.status === 'Active').length;
  const pendingCount = retailers.filter((r) => r.status !== 'Active').length;

  const filteredRetailers = retailers.filter(
    (r) =>
      !search.trim() ||
      r.shopName.toLowerCase().includes(search.toLowerCase()) ||
      r.ownerName.toLowerCase().includes(search.toLowerCase()) ||
      r.city.toLowerCase().includes(search.toLowerCase())
  );

  const handleApprove = (id: string) => {
    setRetailers((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'Active' } : r))
    );
    showToast(
      'Retailer Marked Active (Prototype)',
      `Outlet ${id} updated locally in prototype state.`,
      'success'
    );
  };

  const handleAddRetailer = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newShop.trim() || !newOwner.trim() || !newCity.trim()) {
      showToast(
        'Complete Retailer Details',
        'Provide shop name, owner name, and city.',
        'warning'
      );
      return;
    }
    const created: SampleNetworkRetailer = {
      id: `RET-${Math.floor(1070 + Math.random() * 900)}`,
      shopName: newShop.trim(),
      ownerName: newOwner.trim(),
      city: newCity.trim(),
      district: newDistrict.trim() || newCity.trim(),
      status: 'Pending KYC',
      monthlyTxns: 0,
      monthlyVolume: 0,
      joinedDate: '17 Dec 2026',
    };
    setRetailers((prev) => [created, ...prev]);
    setNewShop('');
    setNewOwner('');
    setNewCity('');
    setNewDistrict('');
    showToast(
      'Retailer Added to Queue (Prototype)',
      `${created.shopName} (${created.id}) added as Pending KYC.`,
      'success'
    );
    setActiveTab('approvals');
  };

  return (
    <div className="min-h-screen bg-[#F7F5FB] flex text-[#1D1036]">
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-[#1D1036]/50 lg:hidden"
          onClick={() => setSidebarOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-64 bg-[#1D1036] text-slate-200 flex flex-col transition-transform duration-200 shrink-0 ${
          sidebarOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div className="h-16 px-5 flex items-center justify-between border-b border-white/10">
          <Link to="/">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden text-slate-300"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-white/10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#5ECD9F]">
            Distributor Portal UI
          </p>
          <p className="text-xs font-semibold text-white truncate mt-0.5">
            Regional Network Desk (DST-204)
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {DIST_NAV.map((item) => {
            const Icon = item.icon;
            const active = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => {
                  setActiveTab(item.id);
                  setSidebarOpen(false);
                }}
                className={`w-full flex items-center justify-between rounded-lg px-3 py-2.5 text-xs sm:text-sm font-medium transition-colors ${
                  active
                    ? 'bg-[#7D3BED] text-white font-semibold'
                    : 'text-slate-300 hover:bg-white/10 hover:text-white'
                }`}
              >
                <span className="flex items-center gap-2.5">
                  <Icon className="h-4 w-4 shrink-0" />
                  {item.label}
                </span>
                {item.id === 'approvals' && pendingCount > 0 && (
                  <span className="rounded-full bg-[#5ECD9F] px-2 py-0.5 text-[10px] font-bold text-[#1D1036] font-numeric">
                    {pendingCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <Link
            to="/dashboard/retailer"
            className="w-full flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
          >
            <span>Switch to Retailer UI</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5ECD9F]" />
          </Link>
          <button
            type="button"
            onClick={() => {
              showToast('Signed out of Distributor Prototype', '', 'info');
              navigate('/login');
            }}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:bg-red-500/20 hover:text-white"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Column */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="h-16 bg-white border-b border-[#EAE8F3] px-4 sm:px-6 flex items-center justify-between sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open menu"
              className="lg:hidden rounded-lg border border-[#EAE8F3] p-2 text-[#1D1036]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <h1 className="text-base sm:text-lg font-extrabold text-[#1D1036]">
              {DIST_NAV.find((n) => n.id === activeTab)?.label ?? 'Dashboard'}
            </h1>
          </div>
          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="text-xs font-semibold text-[#7D3BED] hover:text-[#1D1036]"
            >
              Public Website
            </Link>
            <button
              type="button"
              onClick={() => setActiveTab('add-retailer')}
              className="rounded-lg bg-[#1D1036] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
            >
              + Add Retailer
            </button>
          </div>
        </header>

        {/* Prototype Disclaimer */}
        <div className="bg-[#ECE8FD] border-b border-[#7D3BED]/20 px-4 sm:px-6 py-2.5 text-xs text-[#1D1036] flex items-center gap-2">
          <AlertTriangle className="h-4 w-4 text-[#5ECD9F] shrink-0" />
          <span>
            <strong>UI Prototype Mode:</strong> Retailer counts, network
            transactions, and commission summaries shown below are illustrative
            sample data only (backend not connected).
          </span>
        </div>

        <main className="p-4 sm:p-6 space-y-6 flex-1">
          {activeTab === 'dashboard' && (
            <>
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                {[
                  {
                    label: 'Total Retailers (Sample)',
                    val: String(retailers.length),
                    sub: 'Sample district roster',
                  },
                  {
                    label: 'Active Retailers (Sample)',
                    val: String(activeCount),
                    sub: 'Verified sample outlets',
                  },
                  {
                    label: 'Pending Retailers (Sample)',
                    val: String(pendingCount),
                    sub: 'Awaiting KYC review',
                  },
                  {
                    label: 'Network Volume (Sample)',
                    val: formatINR(3480000),
                    sub: 'Illustrative Dec figure',
                  },
                  {
                    label: 'Commission Overview (Sample)',
                    val: formatINR(28450),
                    sub: 'Illustrative summary',
                  },
                ].map((k) => (
                  <div
                    key={k.label}
                    className="rounded-xl border border-[#EAE8F3] bg-white p-5"
                  >
                    <p className="text-xs font-semibold text-[#5E5871]">
                      {k.label}
                    </p>
                    <p className="mt-2 text-2xl font-extrabold text-[#1D1036] font-numeric">
                      {k.val}
                    </p>
                    <p className="mt-1 text-[11px] text-[#5E5871]">{k.sub}</p>
                  </div>
                ))}
              </div>

              {/* Monthly Growth Chart */}
              <div className="rounded-xl border border-[#EAE8F3] bg-white p-5 sm:p-6">
                <div className="flex items-center justify-between mb-5">
                  <div>
                    <h2 className="text-sm font-bold text-[#1D1036]">
                      Monthly Network Growth (Sample Prototype)
                    </h2>
                    <p className="text-xs text-[#5E5871]">
                      Illustrative active retailer progression across six months
                    </p>
                  </div>
                  <span className="text-[11px] font-semibold bg-[#ECE8FD] text-[#7D3BED] px-2.5 py-1 rounded-md">
                    Sample Data
                  </span>
                </div>
                <div className="h-64 w-full">
                  <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={DISTRIBUTOR_GROWTH_DATA}>
                      <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                      <XAxis dataKey="month" tick={{ fontSize: 12, fill: '#5E5871' }} />
                      <YAxis tick={{ fontSize: 12, fill: '#5E5871' }} />
                      <Tooltip
                        contentStyle={{
                          borderRadius: '10px',
                          borderColor: '#CBD5E1',
                          fontSize: '12px',
                        }}
                      />
                      <Bar
                        dataKey="activeRetailers"
                        name="Sample Active Retailers"
                        fill="#5ECD9F"
                        radius={[6, 6, 0, 0]}
                        isAnimationActive={false}
                      />
                    </BarChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/* Retailer Performance Table */}
              <div className="rounded-xl border border-[#EAE8F3] bg-white overflow-hidden">
                <div className="p-5 border-b border-[#EAE8F3] flex flex-wrap items-center justify-between gap-3">
                  <h2 className="text-sm font-bold text-[#1D1036]">
                    Retailer Performance Roster (Sample)
                  </h2>
                  <div className="relative">
                    <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={search}
                      onChange={(e) => setSearch(e.target.value)}
                      placeholder="Filter shop or city..."
                      className="rounded-lg border border-[#D8D1EC] pl-8 pr-3 py-1.5 text-xs"
                    />
                  </div>
                </div>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs sm:text-sm min-w-[660px]">
                    <thead>
                      <tr className="bg-[#F7F5FB] text-[#5E5871] text-[11px] uppercase border-b border-[#EAE8F3]">
                        <th className="py-3 px-4">ID</th>
                        <th className="py-3 px-4">Shop Name</th>
                        <th className="py-3 px-4">Owner</th>
                        <th className="py-3 px-4">City</th>
                        <th className="py-3 px-4 text-right">Sample Txns</th>
                        <th className="py-3 px-4 text-right">Sample Vol.</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredRetailers.map((r) => (
                        <tr key={r.id} className="hover:bg-[#F7F5FB]/60">
                          <td className="py-3 px-4 font-mono text-xs font-semibold">
                            {r.id}
                          </td>
                          <td className="py-3 px-4 font-semibold text-[#1D1036]">
                            {r.shopName}
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">
                            {r.ownerName}
                          </td>
                          <td className="py-3 px-4 text-[#5E5871]">{r.city}</td>
                          <td className="py-3 px-4 text-right font-numeric">
                            {r.monthlyTxns}
                          </td>
                          <td className="py-3 px-4 text-right font-bold font-numeric">
                            {formatINR(r.monthlyVolume)}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                                r.status === 'Active'
                                  ? 'bg-[#17663E]/10 text-[#17663E]'
                                  : 'bg-[#D99A22]/15 text-[#9A6B0E]'
                              }`}
                            >
                              {r.status}
                            </span>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </>
          )}

          {activeTab === 'network' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Regional Retailer Network ({retailers.length} Sample Outlets)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {retailers.map((r) => (
                  <div
                    key={r.id}
                    className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB]/60 p-4 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#7D3BED]">
                        {r.id}
                      </span>
                      <span className="text-[11px] font-semibold text-[#1D1036]">
                        {r.status}
                      </span>
                    </div>
                    <p className="text-sm font-bold text-[#1D1036]">
                      {r.shopName}
                    </p>
                    <p className="text-xs text-[#5E5871]">
                      {r.ownerName} &middot; {r.city}, {r.district}
                    </p>
                    <p className="text-xs text-[#1D1036] font-numeric">
                      Sample Volume: {formatINR(r.monthlyVolume)}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'add-retailer' && (
            <form
              onSubmit={handleAddRetailer}
              className="rounded-xl border border-[#EAE8F3] bg-white p-6 max-w-xl space-y-4"
            >
              <h2 className="text-base font-bold text-[#1D1036]">
                Refer / Add New Retailer (Prototype)
              </h2>
              <p className="text-xs text-[#5E5871]">
                Submit preliminary shop particulars only. Statutory KYC occurs
                through verified partner onboarding links—never collect Aadhaar
                numbers or bank PINs here.
              </p>
              <div className="space-y-3">
                <input
                  type="text"
                  value={newShop}
                  onChange={(e) => setNewShop(e.target.value)}
                  placeholder="Shop / Business Name *"
                  className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm"
                />
                <input
                  type="text"
                  value={newOwner}
                  onChange={(e) => setNewOwner(e.target.value)}
                  placeholder="Retailer Owner Full Name *"
                  className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm"
                />
                <div className="grid grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={newCity}
                    onChange={(e) => setNewCity(e.target.value)}
                    placeholder="City / Town *"
                    className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm"
                  />
                  <input
                    type="text"
                    value={newDistrict}
                    onChange={(e) => setNewDistrict(e.target.value)}
                    placeholder="District"
                    className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm"
                  />
                </div>
              </div>
              <button
                type="submit"
                className="rounded-lg bg-[#1D1036] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
              >
                Add to Approval Queue (Prototype)
              </button>
            </form>
          )}

          {activeTab === 'approvals' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Retailer Approval Queue (Prototype)
              </h2>
              {pendingCount === 0 ? (
                <div className="rounded-xl bg-[#F7F5FB] p-8 text-center text-sm text-[#5E5871]">
                  <CheckCircle2 className="h-7 w-7 text-[#17663E] mx-auto mb-2" />
                  All sample retailers in the queue are currently marked Active.
                </div>
              ) : (
                <div className="space-y-3">
                  {retailers
                    .filter((r) => r.status !== 'Active')
                    .map((r) => (
                      <div
                        key={r.id}
                        className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB]/60 p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div>
                          <p className="text-xs font-mono font-bold text-[#7D3BED]">
                            {r.id} &middot; {r.status}
                          </p>
                          <p className="text-sm font-bold text-[#1D1036]">
                            {r.shopName}
                          </p>
                          <p className="text-xs text-[#5E5871]">
                            {r.ownerName} &middot; {r.city}, {r.district} &middot;
                            Submitted {r.joinedDate}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => handleApprove(r.id)}
                          className="rounded-lg bg-[#5ECD9F] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D1036] shrink-0"
                        >
                          Mark Verified (Prototype)
                        </button>
                      </div>
                    ))}
                </div>
              )}
            </div>
          )}

          {(activeTab === 'commissions' ||
            activeTab === 'analytics' ||
            activeTab === 'transactions') && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#1D1036] capitalize">
                {DIST_NAV.find((n) => n.id === activeTab)?.label} (Sample
                Prototype)
              </h2>
              <p className="text-xs text-[#5E5871]">
                Illustrative network activity feed and regional reporting preview.
              </p>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[560px]">
                  <thead>
                    <tr className="bg-[#F7F5FB] text-[#5E5871] text-[11px] uppercase border-b border-[#EAE8F3]">
                      <th className="py-3 px-4">Reference</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4 text-right">Sample Amount</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SAMPLE_RETAILER_TRANSACTIONS.slice(0, 5).map((tx) => (
                      <tr key={tx.id}>
                        <td className="py-3 px-4 font-mono text-xs">{tx.id}</td>
                        <td className="py-3 px-4 font-medium text-[#1D1036]">
                          {tx.service}
                        </td>
                        <td className="py-3 px-4 text-right font-bold font-numeric">
                          {formatINR(tx.amount)}
                        </td>
                        <td className="py-3 px-4 text-xs font-semibold text-[#7D3BED]">
                          {tx.status}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {(activeTab === 'profile' ||
            activeTab === 'support' ||
            activeTab === 'settings') && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 max-w-2xl space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                {DIST_NAV.find((n) => n.id === activeTab)?.label}
              </h2>
              <p className="text-sm text-[#5E5871] leading-relaxed">
                Regional Distributor ID: <strong>DST-204 (Prototype)</strong>.
                For live distributor support or partner desk assistance, contact{' '}
                <strong className="text-[#1D1036] font-numeric">
                  +91 93290 31331
                </strong>{' '}
                or{' '}
                <strong className="text-[#1D1036]">info@feonkpay.com</strong>.
              </p>
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
