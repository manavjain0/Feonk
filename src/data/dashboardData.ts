// Illustrative prototype data ONLY — clearly labeled inside Dashboard UIs as non-live sample data.

export interface SampleTransaction {
  id: string;
  date: string;
  time: string;
  service: string;
  category: 'AePS' | 'Micro ATM' | 'DMT' | 'BBPS' | 'Recharge' | 'Digital Payments';
  customerRef: string;
  amount: number;
  commission: number;
  status: 'Success' | 'Pending' | 'Failed';
}

export const RETAILER_TREND_DATA = [
  { month: 'Jul', transactions: 184, volume: 218400 },
  { month: 'Aug', transactions: 216, volume: 264200 },
  { month: 'Sep', transactions: 248, volume: 312900 },
  { month: 'Oct', transactions: 295, volume: 368500 },
  { month: 'Nov', transactions: 318, volume: 405200 },
  { month: 'Dec', transactions: 342, volume: 448600 },
];

export const RETAILER_SERVICE_BREAKDOWN = [
  { service: 'AePS', count: 112, volume: 186000 },
  { service: 'DMT', count: 74, volume: 124500 },
  { service: 'BBPS Bills', count: 68, volume: 64200 },
  { service: 'Micro ATM', count: 41, volume: 51800 },
  { service: 'Recharge', count: 47, volume: 22100 },
];

export const SAMPLE_RETAILER_TRANSACTIONS: SampleTransaction[] = [
  {
    id: 'FP-TXN-89412',
    date: '17 Dec 2026',
    time: '09:42 AM',
    service: 'AePS Cash Withdrawal',
    category: 'AePS',
    customerRef: 'A/C •••• 4821',
    amount: 3500,
    commission: 10.5,
    status: 'Success',
  },
  {
    id: 'FP-TXN-89411',
    date: '17 Dec 2026',
    time: '09:18 AM',
    service: 'Electricity Bill (BBPS)',
    category: 'BBPS',
    customerRef: 'Consumer #409182',
    amount: 1840,
    commission: 4.0,
    status: 'Success',
  },
  {
    id: 'FP-TXN-89410',
    date: '17 Dec 2026',
    time: '08:55 AM',
    service: 'Domestic Money Transfer (IMPS)',
    category: 'DMT',
    customerRef: 'IFSC ••••0042',
    amount: 5000,
    commission: 14.0,
    status: 'Pending',
  },
  {
    id: 'FP-TXN-89409',
    date: '16 Dec 2026',
    time: '06:34 PM',
    service: 'Micro ATM Withdrawal',
    category: 'Micro ATM',
    customerRef: 'Card •••• 7719',
    amount: 2000,
    commission: 6.5,
    status: 'Success',
  },
  {
    id: 'FP-TXN-89408',
    date: '16 Dec 2026',
    time: '05:49 PM',
    service: 'Prepaid Mobile Recharge',
    category: 'Recharge',
    customerRef: '+91 98••• ••410',
    amount: 299,
    commission: 3.6,
    status: 'Success',
  },
  {
    id: 'FP-TXN-89407',
    date: '16 Dec 2026',
    time: '04:22 PM',
    service: 'Domestic Money Transfer (NEFT)',
    category: 'DMT',
    customerRef: 'IFSC ••••0198',
    amount: 4500,
    commission: 0,
    status: 'Failed',
  },
  {
    id: 'FP-TXN-89406',
    date: '16 Dec 2026',
    time: '03:11 PM',
    service: 'Dynamic QR Collection',
    category: 'Digital Payments',
    customerRef: 'UPI Ref #635190',
    amount: 1250,
    commission: 0,
    status: 'Success',
  },
  {
    id: 'FP-TXN-89405',
    date: '16 Dec 2026',
    time: '01:08 PM',
    service: 'Broadband Utility Bill',
    category: 'BBPS',
    customerRef: 'Acct #BB-99104',
    amount: 999,
    commission: 3.0,
    status: 'Success',
  },
];

export const SAMPLE_SETTLEMENT_HISTORY = [
  {
    id: 'STL-2026-1216',
    date: '16 Dec 2026',
    mode: 'IMPS Settlement (Sample)',
    bankAccount: 'Primary Verified Account •••• 6104',
    amount: 18500,
    status: 'Completed',
  },
  {
    id: 'STL-2026-1214',
    date: '14 Dec 2026',
    mode: 'NEFT Settlement (Sample)',
    bankAccount: 'Primary Verified Account •••• 6104',
    amount: 24000,
    status: 'Completed',
  },
  {
    id: 'STL-2026-1211',
    date: '11 Dec 2026',
    mode: 'IMPS Settlement (Sample)',
    bankAccount: 'Primary Verified Account •••• 6104',
    amount: 12200,
    status: 'Processing',
  },
];

export const SAMPLE_SUPPORT_TICKETS = [
  {
    id: 'TKT-4410',
    subject: 'Pending DMT Reference Verification',
    category: 'Money Transfer',
    created: '17 Dec 2026',
    status: 'In Review',
  },
  {
    id: 'TKT-4388',
    subject: 'Micro ATM Device Pairing Clarification',
    category: 'Micro ATM',
    created: '12 Dec 2026',
    status: 'Resolved',
  },
  {
    id: 'TKT-4351',
    subject: 'BBPS Electricity Biller Fetch Query',
    category: 'Bill Payments',
    created: '05 Dec 2026',
    status: 'Resolved',
  },
];

// Distributor Prototype Data
export const DISTRIBUTOR_GROWTH_DATA = [
  { month: 'Jul', activeRetailers: 18, networkVolume: 1420000 },
  { month: 'Aug', activeRetailers: 22, networkVolume: 1790000 },
  { month: 'Sep', activeRetailers: 26, networkVolume: 2150000 },
  { month: 'Oct', activeRetailers: 31, networkVolume: 2640000 },
  { month: 'Nov', activeRetailers: 35, networkVolume: 3020000 },
  { month: 'Dec', activeRetailers: 39, networkVolume: 3480000 },
];

export interface SampleNetworkRetailer {
  id: string;
  shopName: string;
  ownerName: string;
  city: string;
  district: string;
  status: 'Active' | 'Pending KYC' | 'Under Review';
  monthlyTxns: number;
  monthlyVolume: number;
  joinedDate: string;
}

export const SAMPLE_NETWORK_RETAILERS: SampleNetworkRetailer[] = [
  {
    id: 'RET-1042',
    shopName: 'Shree Ganesh Digital Point',
    ownerName: 'Rakesh Sharma',
    city: 'Indore',
    district: 'Indore',
    status: 'Active',
    monthlyTxns: 342,
    monthlyVolume: 448600,
    joinedDate: '12 Aug 2026',
  },
  {
    id: 'RET-1045',
    shopName: 'Patel Mobile & Services',
    ownerName: 'Devendra Patel',
    city: 'Ujjain',
    district: 'Ujjain',
    status: 'Active',
    monthlyTxns: 289,
    monthlyVolume: 372100,
    joinedDate: '24 Aug 2026',
  },
  {
    id: 'RET-1051',
    shopName: 'Narmada Kirana & E-Seva',
    ownerName: 'Sunita Verma',
    city: 'Dewas',
    district: 'Dewas',
    status: 'Active',
    monthlyTxns: 214,
    monthlyVolume: 295400,
    joinedDate: '09 Sep 2026',
  },
  {
    id: 'RET-1064',
    shopName: 'Jain Telecom & Travel Desk',
    ownerName: 'Ankit Jain',
    city: 'Bhopal',
    district: 'Bhopal',
    status: 'Pending KYC',
    monthlyTxns: 0,
    monthlyVolume: 0,
    joinedDate: '15 Dec 2026',
  },
  {
    id: 'RET-1067',
    shopName: 'Malwa Jan Suvidha Kendra',
    ownerName: 'Mohit Chouhan',
    city: 'Ratlam',
    district: 'Ratlam',
    status: 'Under Review',
    monthlyTxns: 0,
    monthlyVolume: 0,
    joinedDate: '16 Dec 2026',
  },
];
