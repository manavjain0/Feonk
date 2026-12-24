import React, { useMemo, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Activity,
  AlertTriangle,
  ArrowUpRight,
  BadgeCheck,
  Bell,
  Briefcase,
  CheckCircle2,
  Clock,
  Download,
  FileBarChart2,
  HelpCircle,
  Landmark,
  Layers,
  LayoutDashboard,
  LogOut,
  Menu,
  Search,
  Settings,
  User,
  Wallet,
  X,
  XCircle,
} from 'lucide-react';
import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { BrandLogo } from '../components/BrandLogo';
import { ServiceIcon } from '../components/ServiceIcon';
import { SERVICE_CATEGORIES } from '../data/services';
import {
  RETAILER_SERVICE_BREAKDOWN,
  RETAILER_TREND_DATA,
  SAMPLE_RETAILER_TRANSACTIONS,
  SAMPLE_SETTLEMENT_HISTORY,
  SAMPLE_SUPPORT_TICKETS,
} from '../data/dashboardData';
import { useToast } from '../components/ToastContext';

type RetailerTab =
  | 'dashboard'
  | 'profile'
  | 'services'
  | 'transactions'
  | 'wallet'
  | 'commission'
  | 'settlement'
  | 'reports'
  | 'tickets'
  | 'notifications'
  | 'settings';

const NAV_ITEMS: {
  id: RetailerTab;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
}[] = [
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
  { id: 'profile', label: 'My Profile', icon: User },
  { id: 'services', label: 'Services', icon: Layers },
  { id: 'transactions', label: 'Transactions', icon: Activity },
  { id: 'wallet', label: 'Wallet', icon: Wallet },
  { id: 'commission', label: 'Commission', icon: Briefcase },
  { id: 'settlement', label: 'Settlement History', icon: Landmark },
  { id: 'reports', label: 'Reports', icon: FileBarChart2 },
  { id: 'tickets', label: 'Support Tickets', icon: HelpCircle },
  { id: 'notifications', label: 'Notifications', icon: Bell },
  { id: 'settings', label: 'Settings', icon: Settings },
];

const formatINR = (amount: number) =>
  `₹${amount.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;

export const RetailerDashboardPage: React.FC = () => {
  const navigate = useNavigate();
  const { showToast } = useToast();

  const [activeTab, setActiveTab] = useState<RetailerTab>('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [notifDropdownOpen, setNotifDropdownOpen] = useState(false);
  const [txnSearch, setTxnSearch] = useState('');
  const [txnStatus, setTxnStatus] = useState<'All' | 'Success' | 'Pending' | 'Failed'>('All');
  const [txnCategory, setTxnCategory] = useState<string>('All');
  const [tickets, setTickets] = useState(SAMPLE_SUPPORT_TICKETS);
  const [newTicketSubject, setNewTicketSubject] = useState('');
  const [newTicketCat, setNewTicketCat] = useState('Money Transfer');
  const [notifications, setNotifications] = useState([
    {
      id: 1,
      title: 'Sample KYC Status: Verified (Prototype)',
      time: 'Today, 09:15 AM',
      unread: true,
    },
    {
      id: 2,
      title: 'Sample Settlement STL-2026-1216 Marked Completed',
      time: 'Yesterday, 06:20 PM',
      unread: true,
    },
    {
      id: 3,
      title: 'Security Advisory: Never share OTPs or portal passwords',
      time: '14 Dec 2026',
      unread: false,
    },
  ]);

  const unreadCount = notifications.filter((n) => n.unread).length;

  const filteredTxns = useMemo(() => {
    const q = txnSearch.trim().toLowerCase();
    return SAMPLE_RETAILER_TRANSACTIONS.filter((tx) => {
      const matchStatus = txnStatus === 'All' || tx.status === txnStatus;
      const matchCat = txnCategory === 'All' || tx.category === txnCategory;
      const matchQ =
        !q ||
        tx.id.toLowerCase().includes(q) ||
        tx.service.toLowerCase().includes(q) ||
        tx.customerRef.toLowerCase().includes(q);
      return matchStatus && matchCat && matchQ;
    });
  }, [txnSearch, txnStatus, txnCategory]);

  const handleLogout = () => {
    showToast('Signed out of Retailer Prototype', 'Redirected to partner login.', 'info');
    navigate('/login');
  };

  const handleAddTicket = (e: React.FormEvent) => {
    e.preventDefault();
    if (newTicketSubject.trim().length < 5) {
      showToast('Enter a clearer ticket subject', 'Provide at least 5 characters.', 'warning');
      return;
    }
    const created = {
      id: `TKT-${Math.floor(4500 + Math.random() * 500)}`,
      subject: newTicketSubject.trim(),
      category: newTicketCat,
      created: '17 Dec 2026',
      status: 'Open (Prototype)',
    };
    setTickets((prev) => [created, ...prev]);
    setNewTicketSubject('');
    showToast('Prototype Support Ticket Logged', `Ticket ${created.id} added to local preview.`, 'success');
  };

  const statusBadge = (status: string) => {
    if (status === 'Success' || status === 'Completed' || status === 'Resolved') {
      return 'bg-[#17663E]/10 text-[#17663E] border-[#17663E]/20';
    }
    if (status === 'Pending' || status === 'Processing' || status === 'In Review') {
      return 'bg-[#D99A22]/15 text-[#9A6B0E] border-[#D99A22]/30';
    }
    return 'bg-red-50 text-red-700 border-red-200';
  };

  return (
    <div className="min-h-screen bg-[#F7F5FB] flex text-[#1D1036]">
      {/* Mobile Sidebar Backdrop */}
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
          <Link to="/" aria-label="FeonkPay Home">
            <BrandLogo variant="light" size="sm" />
          </Link>
          <button
            type="button"
            onClick={() => setSidebarOpen(false)}
            aria-label="Close sidebar"
            className="lg:hidden text-slate-300 hover:text-white"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="px-4 py-3 border-b border-white/10">
          <p className="text-[10px] font-bold uppercase tracking-widest text-[#5ECD9F]">
            Retailer Portal UI
          </p>
          <p className="text-xs font-semibold text-white truncate mt-0.5">
            Sample Retail Outlet (ID: RET-1042)
          </p>
        </div>

        <nav className="flex-1 overflow-y-auto px-3 py-4 space-y-1">
          {NAV_ITEMS.map((item) => {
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
                {item.id === 'notifications' && unreadCount > 0 && (
                  <span className="rounded-full bg-[#5ECD9F] px-2 py-0.5 text-[10px] font-bold text-white font-numeric">
                    {unreadCount}
                  </span>
                )}
              </button>
            );
          })}
        </nav>

        <div className="p-3 border-t border-white/10 space-y-1.5">
          <Link
            to="/dashboard/distributor"
            className="w-full flex items-center justify-between rounded-lg bg-white/[0.06] px-3 py-2 text-xs font-medium text-slate-200 hover:bg-white/10"
          >
            <span>Switch to Distributor UI</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#5ECD9F]" />
          </Link>
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-2.5 rounded-lg px-3 py-2 text-xs sm:text-sm font-medium text-slate-300 hover:bg-red-500/20 hover:text-white transition-colors"
          >
            <LogOut className="h-4 w-4" />
            Logout
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Header */}
        <header className="h-16 bg-white border-b border-[#EAE8F3] px-4 sm:px-6 flex items-center justify-between gap-4 sticky top-0 z-30">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Open navigation menu"
              className="lg:hidden rounded-lg border border-[#EAE8F3] p-2 text-[#1D1036]"
            >
              <Menu className="h-5 w-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-extrabold text-[#1D1036] capitalize">
                {NAV_ITEMS.find((n) => n.id === activeTab)?.label ?? 'Dashboard'}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="hidden sm:inline-flex text-xs font-semibold text-[#7D3BED] hover:text-[#1D1036]"
            >
              Public Website
            </Link>

            {/* Notifications Bell */}
            <div className="relative">
              <button
                type="button"
                onClick={() => setNotifDropdownOpen((o) => !o)}
                aria-label="Toggle notifications"
                className="relative rounded-lg border border-[#EAE8F3] p-2 text-[#1D1036] hover:bg-[#F7F5FB]"
              >
                <Bell className="h-4 w-4" />
                {unreadCount > 0 && (
                  <span className="absolute -top-1 -right-1 h-4 w-4 rounded-full bg-[#7D3BED] text-[10px] font-bold text-white flex items-center justify-center font-numeric">
                    {unreadCount}
                  </span>
                )}
              </button>

              {notifDropdownOpen && (
                <div className="absolute right-0 mt-2 w-80 rounded-xl border border-[#EAE8F3] bg-white shadow-xl p-3 space-y-2 z-50 animate-dropdown">
                  <div className="flex items-center justify-between px-1 pb-2 border-b border-slate-100">
                    <span className="text-xs font-bold text-[#1D1036]">
                      Notifications
                    </span>
                    <button
                      type="button"
                      onClick={() =>
                        setNotifications((prev) =>
                          prev.map((n) => ({ ...n, unread: false }))
                        )
                      }
                      className="text-[11px] font-semibold text-[#7D3BED]"
                    >
                      Mark all read
                    </button>
                  </div>
                  {notifications.map((n) => (
                    <div
                      key={n.id}
                      className={`rounded-lg p-2.5 text-xs ${
                        n.unread ? 'bg-[#ECE8FD]/60' : 'bg-[#F7F5FB]/50'
                      }`}
                    >
                      <p className="font-semibold text-[#1D1036]">{n.title}</p>
                      <p className="text-[11px] text-[#5E5871] mt-0.5">{n.time}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setActiveTab('profile')}
              className="flex items-center gap-2 rounded-lg border border-[#EAE8F3] bg-[#F7F5FB] px-2.5 py-1.5 text-xs font-semibold text-[#1D1036]"
            >
              <span className="h-6 w-6 rounded-full bg-[#1D1036] text-white flex items-center justify-center text-[11px] font-bold">
                RS
              </span>
              <span className="hidden md:inline">Sample Retailer</span>
            </button>
          </div>
        </header>

        {/* Mandatory Prototype Transparency Banner */}
        <div className="bg-[#ECE8FD] border-b border-[#7D3BED]/20 px-4 sm:px-6 py-2.5 flex flex-wrap items-center justify-between gap-2 text-xs text-[#1D1036]">
          <span className="inline-flex items-center gap-2 font-medium">
            <AlertTriangle className="h-4 w-4 text-[#5ECD9F] shrink-0" />
            <strong>UI Prototype Mode:</strong> Figures, balances, and
            transactions below are illustrative sample data only—live banking
            and financial integrations are not connected.
          </span>
          <span className="inline-flex items-center gap-1.5 rounded-full bg-white border border-[#EAE8F3] px-2.5 py-0.5 text-[11px] font-semibold text-[#17663E]">
            <BadgeCheck className="h-3.5 w-3.5" />
            Sample Account Status: Verified Prototype
          </span>
        </div>

        {/* Main Content Switch */}
        <main className="p-4 sm:p-6 space-y-6 flex-1">
          {activeTab === 'dashboard' && (
            <>
              {/* Overview KPI Cards */}
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-5 gap-4">
                {[
                  {
                    label: 'Total Transactions (Sample)',
                    value: '342',
                    sub: 'Sample monthly count',
                    icon: Activity,
                    tone: 'text-[#7D3BED]',
                  },
                  {
                    label: 'Successful Txns (Sample)',
                    value: '328',
                    sub: '95.9% sample completion',
                    icon: CheckCircle2,
                    tone: 'text-[#17663E]',
                  },
                  {
                    label: 'Failed Txns (Sample)',
                    value: '8',
                    sub: '6 pending review',
                    icon: XCircle,
                    tone: 'text-red-600',
                  },
                  {
                    label: 'Available Wallet (Sample)',
                    value: formatINR(48250),
                    sub: 'Illustrative balance',
                    icon: Wallet,
                    tone: 'text-[#1D1036]',
                  },
                  {
                    label: 'Commission Earned (Sample)',
                    value: formatINR(6420.5),
                    sub: 'Illustrative summary',
                    icon: Briefcase,
                    tone: 'text-[#5ECD9F]',
                  },
                ].map((kpi) => {
                  const Icon = kpi.icon;
                  return (
                    <div
                      key={kpi.label}
                      className="rounded-xl border border-[#EAE8F3] bg-white p-5 shadow-sm"
                    >
                      <div className="flex items-center justify-between mb-3">
                        <span className="text-xs font-semibold text-[#5E5871]">
                          {kpi.label}
                        </span>
                        <Icon className={`h-4 w-4 ${kpi.tone}`} />
                      </div>
                      <p className="text-2xl font-extrabold text-[#1D1036] font-numeric">
                        {kpi.value}
                      </p>
                      <p className="mt-1 text-[11px] text-[#5E5871]">{kpi.sub}</p>
                    </div>
                  );
                })}
              </div>

              {/* Charts Row */}
              <div className="grid grid-cols-1 xl:grid-cols-12 gap-6">
                <div className="xl:col-span-7 rounded-xl border border-[#EAE8F3] bg-white p-5 sm:p-6">
                  <div className="flex items-center justify-between mb-5">
                    <div>
                      <h2 className="text-sm font-bold text-[#1D1036]">
                        Transaction Trend (Sample 6-Month Prototype)
                      </h2>
                      <p className="text-xs text-[#5E5871]">
                        Illustrative monthly transaction volume across counter services
                      </p>
                    </div>
                    <span className="text-[11px] font-semibold text-[#7D3BED] bg-[#ECE8FD] px-2.5 py-1 rounded-md">
                      Sample Data
                    </span>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <AreaChart data={RETAILER_TREND_DATA}>
                        <defs>
                          <linearGradient id="feonkViolet" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#7D3BED" stopOpacity={0.22} />
                            <stop offset="95%" stopColor="#7D3BED" stopOpacity={0.01} />
                          </linearGradient>
                        </defs>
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
                        <Area
                          type="monotone"
                          dataKey="transactions"
                          name="Sample Transactions"
                          stroke="#7D3BED"
                          strokeWidth={2.5}
                          fill="url(#feonkViolet)"
                          isAnimationActive={false}
                        />
                      </AreaChart>
                    </ResponsiveContainer>
                  </div>
                </div>

                <div className="xl:col-span-5 rounded-xl border border-[#EAE8F3] bg-white p-5 sm:p-6">
                  <div className="mb-5">
                    <h2 className="text-sm font-bold text-[#1D1036]">
                      Service-Wise Breakdown (Sample)
                    </h2>
                    <p className="text-xs text-[#5E5871]">
                      Illustrative transaction count by service category
                    </p>
                  </div>
                  <div className="h-64 w-full">
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={RETAILER_SERVICE_BREAKDOWN}>
                        <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                        <XAxis dataKey="service" tick={{ fontSize: 11, fill: '#5E5871' }} />
                        <YAxis tick={{ fontSize: 11, fill: '#5E5871' }} />
                        <Tooltip
                          contentStyle={{
                            borderRadius: '10px',
                            borderColor: '#CBD5E1',
                            fontSize: '12px',
                          }}
                        />
                        <Bar
                          dataKey="count"
                          name="Sample Count"
                          fill="#1D1036"
                          radius={[6, 6, 0, 0]}
                          isAnimationActive={false}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </div>
                </div>
              </div>

              {/* Quick Service Shortcuts + Pending Requests */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-8 rounded-xl border border-[#EAE8F3] bg-white p-5 sm:p-6">
                  <h2 className="text-sm font-bold text-[#1D1036] mb-4">
                    Quick Service Shortcuts (Prototype Actions)
                  </h2>
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {SERVICE_CATEGORIES.slice(0, 6).map((service) => (
                      <button
                        key={service.id}
                        type="button"
                        onClick={() =>
                          showToast(
                            `${service.shortTitle} Interface (Prototype)`,
                            'Live service execution requires connected regulated partner APIs.',
                            'info'
                          )
                        }
                        className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB]/60 hover:bg-[#ECE8FD]/60 hover:border-[#7D3BED]/40 p-3.5 text-left transition-all flex items-center gap-3"
                      >
                        <div className="h-9 w-9 rounded-lg bg-white border border-[#EAE8F3] text-[#7D3BED] flex items-center justify-center shrink-0">
                          <ServiceIcon name={service.iconName} className="h-4 w-4" />
                        </div>
                        <span className="text-xs font-bold text-[#1D1036] leading-tight">
                          {service.shortTitle}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-4 rounded-xl border border-[#EAE8F3] bg-white p-5 sm:p-6 space-y-4">
                  <h2 className="text-sm font-bold text-[#1D1036]">
                    Account &amp; Pending Requests
                  </h2>
                  <div className="space-y-2.5 text-xs">
                    <div className="rounded-lg border border-[#EAE8F3] bg-[#F7F5FB] p-3 flex items-center justify-between">
                      <span className="font-semibold text-[#1D1036]">
                        KYC Verification
                      </span>
                      <span className="text-[#17663E] font-bold">
                        Sample Verified
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#EAE8F3] bg-[#F7F5FB] p-3 flex items-center justify-between">
                      <span className="font-semibold text-[#1D1036]">
                        Pending DMT Ref #89410
                      </span>
                      <span className="inline-flex items-center gap-1 text-[#9A6B0E] font-bold">
                        <Clock className="h-3.5 w-3.5" />
                        In Review
                      </span>
                    </div>
                    <div className="rounded-lg border border-[#EAE8F3] bg-[#F7F5FB] p-3 flex items-center justify-between">
                      <span className="font-semibold text-[#1D1036]">
                        Open Support Tickets
                      </span>
                      <button
                        type="button"
                        onClick={() => setActiveTab('tickets')}
                        className="font-bold text-[#7D3BED] hover:underline font-numeric"
                      >
                        {tickets.filter((t) => t.status !== 'Resolved').length} active
                      </button>
                    </div>
                  </div>
                </div>
              </div>

              {/* Recent Transactions Table */}
              <div className="rounded-xl border border-[#EAE8F3] bg-white overflow-hidden">
                <div className="p-5 border-b border-[#EAE8F3] flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <h2 className="text-sm font-bold text-[#1D1036]">
                      Recent Transactions (Sample Prototype Log)
                    </h2>
                    <p className="text-xs text-[#5E5871]">
                      Filter and search illustrative transaction entries
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <div className="relative">
                      <Search className="h-3.5 w-3.5 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={txnSearch}
                        onChange={(e) => setTxnSearch(e.target.value)}
                        placeholder="Search ID or service..."
                        className="rounded-lg border border-[#D8D1EC] pl-8 pr-3 py-1.5 text-xs text-[#1D1036] focus:border-[#7D3BED] focus:outline-none"
                      />
                    </div>
                    <select
                      value={txnStatus}
                      onChange={(e) =>
                        setTxnStatus(
                          e.target.value as 'All' | 'Success' | 'Pending' | 'Failed'
                        )
                      }
                      aria-label="Filter status"
                      className="rounded-lg border border-[#D8D1EC] px-2.5 py-1.5 text-xs text-[#1D1036]"
                    >
                      <option value="All">All Status</option>
                      <option value="Success">Success</option>
                      <option value="Pending">Pending</option>
                      <option value="Failed">Failed</option>
                    </select>
                  </div>
                </div>

                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[680px]">
                    <thead>
                      <tr className="bg-[#F7F5FB] text-[#5E5871] text-[11px] uppercase tracking-wider border-b border-[#EAE8F3]">
                        <th className="py-3 px-4">Reference ID</th>
                        <th className="py-3 px-4">Date &amp; Time</th>
                        <th className="py-3 px-4">Service</th>
                        <th className="py-3 px-4">Customer Ref</th>
                        <th className="py-3 px-4 text-right">Amount</th>
                        <th className="py-3 px-4">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {filteredTxns.map((tx) => (
                        <tr key={tx.id} className="hover:bg-[#F7F5FB]/60">
                          <td className="py-3 px-4 font-mono text-xs font-semibold text-[#1D1036]">
                            {tx.id}
                          </td>
                          <td className="py-3 px-4 text-xs text-[#5E5871] font-numeric">
                            {tx.date} · {tx.time}
                          </td>
                          <td className="py-3 px-4 font-medium text-[#1D1036]">
                            {tx.service}
                          </td>
                          <td className="py-3 px-4 text-xs text-[#5E5871]">
                            {tx.customerRef}
                          </td>
                          <td className="py-3 px-4 text-right font-bold text-[#1D1036] font-numeric">
                            {formatINR(tx.amount)}
                          </td>
                          <td className="py-3 px-4">
                            <span
                              className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge(
                                tx.status
                              )}`}
                            >
                              {tx.status}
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

          {activeTab === 'transactions' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white overflow-hidden">
              <div className="p-5 border-b border-[#EAE8F3] flex flex-wrap items-center justify-between gap-3">
                <h2 className="text-base font-bold text-[#1D1036]">
                  All Sample Transactions
                </h2>
                <div className="flex flex-wrap items-center gap-2">
                  <input
                    type="text"
                    value={txnSearch}
                    onChange={(e) => setTxnSearch(e.target.value)}
                    placeholder="Search reference ID..."
                    className="rounded-lg border border-[#D8D1EC] px-3 py-1.5 text-xs"
                  />
                  <select
                    value={txnCategory}
                    onChange={(e) => setTxnCategory(e.target.value)}
                    className="rounded-lg border border-[#D8D1EC] px-2.5 py-1.5 text-xs"
                  >
                    <option value="All">All Services</option>
                    <option value="AePS">AePS</option>
                    <option value="Micro ATM">Micro ATM</option>
                    <option value="DMT">DMT</option>
                    <option value="BBPS">BBPS</option>
                    <option value="Recharge">Recharge</option>
                    <option value="Digital Payments">Digital Payments</option>
                  </select>
                  <select
                    value={txnStatus}
                    onChange={(e) =>
                      setTxnStatus(
                        e.target.value as 'All' | 'Success' | 'Pending' | 'Failed'
                      )
                    }
                    className="rounded-lg border border-[#D8D1EC] px-2.5 py-1.5 text-xs"
                  >
                    <option value="All">All Status</option>
                    <option value="Success">Success</option>
                    <option value="Pending">Pending</option>
                    <option value="Failed">Failed</option>
                  </select>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs sm:text-sm min-w-[700px]">
                  <thead>
                    <tr className="bg-[#F7F5FB] text-[#5E5871] text-[11px] uppercase border-b border-[#EAE8F3]">
                      <th className="py-3 px-4">ID</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Service</th>
                      <th className="py-3 px-4 text-right">Amount</th>
                      <th className="py-3 px-4 text-right">Sample Comm.</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {filteredTxns.map((tx) => (
                      <tr key={tx.id}>
                        <td className="py-3 px-4 font-mono text-xs font-semibold">
                          {tx.id}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#5E5871]">
                          {tx.date} {tx.time}
                        </td>
                        <td className="py-3 px-4 font-medium text-[#1D1036]">
                          {tx.service}
                        </td>
                        <td className="py-3 px-4 text-right font-bold font-numeric">
                          {formatINR(tx.amount)}
                        </td>
                        <td className="py-3 px-4 text-right text-[#5ECD9F] font-semibold font-numeric">
                          {formatINR(tx.commission)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge(
                              tx.status
                            )}`}
                          >
                            {tx.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'services' && (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {SERVICE_CATEGORIES.map((s) => (
                <div
                  key={s.id}
                  className="rounded-xl border border-[#EAE8F3] bg-white p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-3">
                      <div className="h-10 w-10 rounded-lg bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center">
                        <ServiceIcon name={s.iconName} className="h-5 w-5" />
                      </div>
                      <span className="text-[11px] font-semibold text-[#5ECD9F] bg-[#5ECD9F]/10 px-2.5 py-0.5 rounded-full">
                        Prototype Module
                      </span>
                    </div>
                    <h3 className="text-sm font-bold text-[#1D1036]">{s.title}</h3>
                    <p className="mt-1.5 text-xs text-[#5E5871] leading-relaxed">
                      {s.shortDescription}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        `${s.shortTitle} Module`,
                        'Requires live regulated partner integration to execute.',
                        'info'
                      )
                    }
                    className="mt-4 w-full rounded-lg border border-[#D8D1EC] py-2 text-xs font-semibold text-[#1D1036] hover:bg-[#1D1036] hover:text-white transition-colors"
                  >
                    Open Service Module (Prototype)
                  </button>
                </div>
              ))}
            </div>
          )}

          {activeTab === 'wallet' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="rounded-xl border border-[#EAE8F3] bg-[#1D1036] text-white p-6 space-y-4">
                <p className="text-xs uppercase tracking-wider text-slate-300">
                  Illustrative Trade Wallet Balance
                </p>
                <p className="text-3xl font-extrabold font-numeric">
                  {formatINR(48250)}
                </p>
                <p className="text-xs text-slate-300">
                  Prototype display only. Real wallet funding and settlements
                  operate strictly through verified partner accounts.
                </p>
                <div className="flex gap-3 pt-2">
                  <button
                    type="button"
                    onClick={() =>
                      showToast(
                        'Wallet Top-up (Prototype)',
                        'Live funding is disabled in UI prototype mode.',
                        'info'
                      )
                    }
                    className="rounded-lg bg-white px-4 py-2 text-xs font-semibold text-[#1D1036]"
                  >
                    Request Load (Prototype)
                  </button>
                  <button
                    type="button"
                    onClick={() => setActiveTab('settlement')}
                    className="rounded-lg border border-white/25 px-4 py-2 text-xs font-semibold text-white"
                  >
                    View Settlement History
                  </button>
                </div>
              </div>
              <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-3">
                <h2 className="text-sm font-bold text-[#1D1036]">
                  Linked Settlement Account (Illustrative)
                </h2>
                <p className="text-xs text-[#5E5871]">
                  Primary Verified Account: •••• 6104 (Sample Placeholder)
                </p>
                <p className="text-xs text-[#5E5871] leading-relaxed">
                  Settlement cycles and applicable processing charges depend on
                  approved banking partner schedules.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'commission' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Commission Summary (Sample Illustrative View)
              </h2>
              <p className="text-xs text-[#5E5871]">
                Actual commercial schedules are disclosed upon formal partner
                onboarding and vary by service category.
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {[
                  { label: 'Sample Monthly Commission', val: formatINR(6420.5) },
                  { label: 'Sample AePS / Micro ATM', val: formatINR(3180) },
                  { label: 'Sample DMT / BBPS / Recharge', val: formatINR(3240.5) },
                ].map((c) => (
                  <div
                    key={c.label}
                    className="rounded-xl bg-[#F7F5FB] border border-[#EAE8F3] p-4"
                  >
                    <p className="text-xs text-[#5E5871]">{c.label}</p>
                    <p className="mt-1 text-xl font-extrabold text-[#1D1036] font-numeric">
                      {c.val}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'settlement' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white overflow-hidden">
              <div className="p-5 border-b border-[#EAE8F3]">
                <h2 className="text-base font-bold text-[#1D1036]">
                  Settlement History (Sample Prototype)
                </h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm min-w-[600px]">
                  <thead>
                    <tr className="bg-[#F7F5FB] text-[#5E5871] text-[11px] uppercase border-b border-[#EAE8F3]">
                      <th className="py-3 px-4">Settlement ID</th>
                      <th className="py-3 px-4">Date</th>
                      <th className="py-3 px-4">Mode</th>
                      <th className="py-3 px-4">Destination</th>
                      <th className="py-3 px-4 text-right">Amount</th>
                      <th className="py-3 px-4">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-100">
                    {SAMPLE_SETTLEMENT_HISTORY.map((row) => (
                      <tr key={row.id}>
                        <td className="py-3 px-4 font-mono text-xs font-semibold">
                          {row.id}
                        </td>
                        <td className="py-3 px-4 text-xs text-[#5E5871]">
                          {row.date}
                        </td>
                        <td className="py-3 px-4 text-[#1D1036]">{row.mode}</td>
                        <td className="py-3 px-4 text-xs text-[#5E5871]">
                          {row.bankAccount}
                        </td>
                        <td className="py-3 px-4 text-right font-bold font-numeric">
                          {formatINR(row.amount)}
                        </td>
                        <td className="py-3 px-4">
                          <span
                            className={`inline-flex rounded-full border px-2.5 py-0.5 text-[11px] font-semibold ${statusBadge(
                              row.status
                            )}`}
                          >
                            {row.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {activeTab === 'reports' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Downloadable Statements &amp; Ledger Reports (Prototype)
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  'Daily Transaction Summary (CSV)',
                  'Monthly Commission Statement (PDF)',
                  'Settlement Reconciliation Log (CSV)',
                ].map((rep) => (
                  <div
                    key={rep}
                    className="rounded-xl border border-[#EAE8F3] bg-[#F7F5FB] p-4 flex flex-col justify-between gap-4"
                  >
                    <p className="text-sm font-bold text-[#1D1036]">{rep}</p>
                    <button
                      type="button"
                      onClick={() =>
                        showToast(
                          'Prototype Report Export',
                          `Sample export triggered for ${rep}.`,
                          'info'
                        )
                      }
                      className="inline-flex items-center justify-center gap-1.5 rounded-lg bg-[#1D1036] px-3 py-2 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
                    >
                      <Download className="h-3.5 w-3.5" />
                      Download Sample
                    </button>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'tickets' && (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              <form
                onSubmit={handleAddTicket}
                className="lg:col-span-5 rounded-xl border border-[#EAE8F3] bg-white p-5 space-y-4 h-fit"
              >
                <h2 className="text-sm font-bold text-[#1D1036]">
                  Raise Support Ticket (Prototype)
                </h2>
                <div>
                  <label className="block text-xs font-semibold text-[#1D1036] mb-1">
                    Category
                  </label>
                  <select
                    value={newTicketCat}
                    onChange={(e) => setNewTicketCat(e.target.value)}
                    className="w-full rounded-lg border border-[#D8D1EC] px-3 py-2 text-xs"
                  >
                    <option>Money Transfer</option>
                    <option>AePS</option>
                    <option>Micro ATM</option>
                    <option>Bill Payments</option>
                    <option>Wallet &amp; Settlement</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#1D1036] mb-1">
                    Subject / Reference ID
                  </label>
                  <input
                    type="text"
                    value={newTicketSubject}
                    onChange={(e) => setNewTicketSubject(e.target.value)}
                    placeholder="e.g., Check pending UTR for FP-TXN-89410"
                    className="w-full rounded-lg border border-[#D8D1EC] px-3 py-2 text-xs"
                  />
                </div>
                <button
                  type="submit"
                  className="w-full rounded-lg bg-[#1D1036] py-2.5 text-xs font-semibold text-white hover:bg-[#6A2BD9]"
                >
                  Create Prototype Ticket
                </button>
              </form>

              <div className="lg:col-span-7 rounded-xl border border-[#EAE8F3] bg-white p-5 space-y-3">
                <h2 className="text-sm font-bold text-[#1D1036]">
                  Ticket History ({tickets.length})
                </h2>
                {tickets.map((t) => (
                  <div
                    key={t.id}
                    className="rounded-lg border border-[#EAE8F3] bg-[#F7F5FB]/60 p-3.5 flex items-center justify-between gap-3"
                  >
                    <div>
                      <p className="text-xs font-mono text-[#7D3BED] font-bold">
                        {t.id} &middot; {t.category}
                      </p>
                      <p className="text-sm font-semibold text-[#1D1036] mt-0.5">
                        {t.subject}
                      </p>
                      <p className="text-[11px] text-[#5E5871] mt-0.5">
                        Logged {t.created}
                      </p>
                    </div>
                    <span
                      className={`rounded-full border px-2.5 py-0.5 text-[11px] font-semibold shrink-0 ${statusBadge(
                        t.status
                      )}`}
                    >
                      {t.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'profile' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 max-w-2xl space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Retailer Profile (Sample Prototype)
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                {[
                  ['Outlet Name', 'Shree Ganesh Digital Point (Sample)'],
                  ['Partner Code', 'RET-1042'],
                  ['Business Type', 'Kirana & Digital Service Counter'],
                  ['Location', 'Indore, Madhya Pradesh'],
                  ['Official Contact', '+91 93290 31331'],
                  ['KYC Status', 'Verified Prototype'],
                ].map(([k, v]) => (
                  <div key={k} className="rounded-lg bg-[#F7F5FB] p-3.5">
                    <p className="text-[11px] uppercase tracking-wider text-[#5E5871] font-semibold">
                      {k}
                    </p>
                    <p className="mt-1 font-semibold text-[#1D1036]">{v}</p>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'notifications' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 max-w-2xl space-y-3">
              <h2 className="text-base font-bold text-[#1D1036]">
                Portal Notifications
              </h2>
              {notifications.map((n) => (
                <div
                  key={n.id}
                  className="rounded-lg border border-[#EAE8F3] bg-[#F7F5FB]/60 p-4 flex items-center justify-between gap-3"
                >
                  <div>
                    <p className="text-sm font-semibold text-[#1D1036]">
                      {n.title}
                    </p>
                    <p className="text-xs text-[#5E5871] mt-0.5">{n.time}</p>
                  </div>
                  {n.unread && (
                    <span className="rounded-full bg-[#7D3BED] px-2 py-0.5 text-[10px] font-bold text-white">
                      New
                    </span>
                  )}
                </div>
              ))}
            </div>
          )}

          {activeTab === 'settings' && (
            <div className="rounded-xl border border-[#EAE8F3] bg-white p-6 max-w-2xl space-y-4">
              <h2 className="text-base font-bold text-[#1D1036]">
                Portal Preferences &amp; Security Settings (Prototype)
              </h2>
              {[
                'Enable login session alerts via registered email',
                'Automatically print compact customer transaction receipts',
                'Require confirmation prompt before submitting transfers',
              ].map((setting) => (
                <label
                  key={setting}
                  className="flex items-center justify-between gap-4 rounded-lg border border-[#EAE8F3] p-3.5 text-sm text-[#1D1036]"
                >
                  <span>{setting}</span>
                  <input
                    type="checkbox"
                    defaultChecked
                    onChange={() =>
                      showToast(
                        'Preference Updated (Prototype)',
                        'Stored locally for this browser session.',
                        'success'
                      )
                    }
                    className="h-4 w-4 rounded border-[#D8D1EC] text-[#7D3BED]"
                  />
                </label>
              ))}
            </div>
          )}
        </main>
      </div>
    </div>
  );
};
