export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
}

export const FAQ_CATEGORIES = [
  'General Questions',
  'Retailer Registration',
  'Distributor Registration',
  'AePS',
  'Micro ATM',
  'Money Transfer',
  'Payments',
  'Recharge & Bill Payments',
  'Wallet & Transactions',
  'Security',
  'Refunds & Complaints',
] as const;

export type FaqCategory = (typeof FAQ_CATEGORIES)[number];

export const FAQ_ITEMS: FaqItem[] = [
  // General Questions
  {
    id: 'gen-1',
    category: 'General Questions',
    question: 'What is FeonkPay and who is the platform built for?',
    answer:
      'FeonkPay (Feonk Payments) is a financial technology platform built to help local Indian businesses—such as kirana stores, mobile recharge shops, cyber cafes, pharmacy counters, and regional distributors—offer digital financial services, utility bill payments, and payment acceptance tools to walk-in customers.',
  },
  {
    id: 'gen-2',
    category: 'General Questions',
    question: 'Is FeonkPay a bank?',
    answer:
      'No. FeonkPay is a technology, onboarding, and partner-support platform. Regulated banking, remittance, bill payment, and card-processing transactions are executed strictly through approved regulated banking and payment partners in accordance with applicable Indian regulations.',
  },
  {
    id: 'gen-3',
    category: 'General Questions',
    question: 'Can I offer multiple services from a single FeonkPay account?',
    answer:
      'Yes. Once your onboarding and KYC verification are approved, eligible services—such as assisted banking, utility bill payments, prepaid recharges, travel bookings, and digital payment acceptance—are managed through one unified interface, subject to individual service activation.',
  },
  {
    id: 'gen-4',
    category: 'General Questions',
    question: 'How can I reach the FeonkPay support team?',
    answer:
      'You can contact our support desk via phone or WhatsApp at +91 93290 31331, or email us at info@feonkpay.com. Registered partners can also log and track service tickets directly inside their portal.',
  },

  // Retailer Registration
  {
    id: 'ret-1',
    category: 'Retailer Registration',
    question: 'Who is eligible to become a FeonkPay Retailer?',
    answer:
      'Any Indian citizen aged 18 years or above operating a legitimate physical retail outlet—such as a grocery/kirana store, mobile store, stationery counter, medical shop, or neighborhood service center—can apply for Retailer onboarding, subject to standard KYC and verification checks.',
  },
  {
    id: 'ret-2',
    category: 'Retailer Registration',
    question: 'What documents are typically required during retailer onboarding?',
    answer:
      'Standard retailer onboarding requires identity verification (such as PAN via the secure KYC workflow), valid address and shop existence details, an active bank account for settlements, and an active mobile number and email address. Exact KYC documentation is confirmed during verified partner onboarding.',
  },
  {
    id: 'ret-3',
    category: 'Retailer Registration',
    question: 'Why does the website registration form not ask for my Aadhaar number or bank PIN?',
    answer:
      'To protect applicant privacy and follow strict data-minimization standards, FeonkPay never collects Aadhaar numbers, biometric data, OTPs, or bank PINs through open public website forms. Statutory KYC verification takes place only within secured, authorized onboarding workflows.',
  },
  {
    id: 'ret-4',
    category: 'Retailer Registration',
    question: 'How long does retailer verification and service activation take?',
    answer:
      'Verification timelines depend on the accuracy of submitted business details and completion of partner KYC checks. Once reviewed and approved, services are activated progressively according to partner eligibility rules.',
  },

  // Distributor Registration
  {
    id: 'dist-1',
    category: 'Distributor Registration',
    question: 'What is the role of a FeonkPay Distributor?',
    answer:
      'A FeonkPay Distributor develops and supports a regional network of local retailers within their assigned district or area. Distributors assist prospective retailers with initial onboarding guidance, operational training, and day-to-day coordination.',
  },
  {
    id: 'dist-2',
    category: 'Distributor Registration',
    question: 'Do I need prior financial or distribution experience to apply as a Distributor?',
    answer:
      'Prior experience in FMCG distribution, telecom channel management, retail networks, or local business services is helpful, though anyone with strong regional merchant relationships and operational readiness can submit a distributor enquiry for review.',
  },
  {
    id: 'dist-3',
    category: 'Distributor Registration',
    question: 'Does FeonkPay guarantee fixed monthly income for Distributors or Retailers?',
    answer:
      'No. FeonkPay does not make claims of guaranteed earnings or assured income. Business outcomes depend entirely on retail transaction activity, service mix, customer footfall, and applicable partner commercial terms.',
  },

  // AePS
  {
    id: 'aeps-1',
    category: 'AePS',
    question: 'What services are covered under AePS on FeonkPay?',
    answer:
      'Through approved banking partners, AePS enables Cash Withdrawal, Balance Enquiry, and Mini Statement generation for customers holding Aadhaar-linked bank accounts.',
  },
  {
    id: 'aeps-2',
    category: 'AePS',
    question: 'What hardware is required to offer AePS at a retail counter?',
    answer:
      'Retailers require a smartphone or computer with reliable internet connectivity and a certified, registered-device (RD-service enabled) fingerprint biometric scanner compatible with partner guidelines.',
  },
  {
    id: 'aeps-3',
    category: 'AePS',
    question: 'Can AePS transactions be performed without customer presence?',
    answer:
      'No. Every AePS transaction strictly requires the physical presence of the account holder and live biometric authentication on a certified device. Proxy or remote authentication is strictly prohibited.',
  },

  // Micro ATM
  {
    id: 'matm-1',
    category: 'Micro ATM',
    question: 'How does a Micro ATM differ from AePS?',
    answer:
      'While AePS uses Aadhaar-linked biometric verification, a Micro ATM allows walk-in customers to withdraw cash or check balances using their physical debit card and secure PIN entry on a compact handheld terminal.',
  },
  {
    id: 'matm-2',
    category: 'Micro ATM',
    question: 'Which debit cards are supported on Micro ATM terminals?',
    answer:
      'Supported card networks depend on the acquiring partner integration and certified terminal configuration, typically covering major domestic debit card networks operating in India.',
  },

  // Money Transfer
  {
    id: 'dmt-1',
    category: 'Money Transfer',
    question: 'Which transfer modes are available under Domestic Money Transfer?',
    answer:
      'Domestic Money Transfer facilitates bank account transfers via IMPS (Immediate Payment Service) and NEFT (National Electronic Funds Transfer) through regulated partner channels.',
  },
  {
    id: 'dmt-2',
    category: 'Money Transfer',
    question: 'How can a customer verify that a transfer was submitted?',
    answer:
      'Upon completion of a transaction, the retailer interface displays the transaction status along with a partner reference/UTR number and a printable or shareable digital receipt for the customer.',
  },

  // Payments
  {
    id: 'pay-1',
    category: 'Payments',
    question: 'What digital payment collection tools can merchants access?',
    answer:
      'Eligible merchants can access UPI acceptance, Static QR standees, invoice-specific Dynamic QR codes, shareable Payment Links, card acceptance, net banking, wallets, and payment gateway integrations via approved partners.',
  },
  {
    id: 'pay-2',
    category: 'Payments',
    question: 'What is the difference between Static QR and Dynamic QR?',
    answer:
      'A Static QR code stays fixed at the shop counter and lets customers enter the amount themselves. A Dynamic QR is generated per transaction with the exact payable amount embedded, helping prevent manual entry errors.',
  },

  // Recharge & Bill Payments
  {
    id: 'bill-1',
    category: 'Recharge & Bill Payments',
    question: 'Which utility bills can customers pay at a FeonkPay outlet?',
    answer:
      'Subject to BBPS partner biller availability, retailers can process electricity, water, piped gas, broadband, mobile postpaid, loan EMI, credit card bill, and insurance premium payments.',
  },
  {
    id: 'bill-2',
    category: 'Recharge & Bill Payments',
    question: 'What recharge categories are supported?',
    answer:
      'Retailers can offer prepaid mobile recharges, DTH top-ups, data card packs, OTT subscription vouchers, and FASTag recharges from a single interface.',
  },

  // Wallet & Transactions
  {
    id: 'wal-1',
    category: 'Wallet & Transactions',
    question: 'How do retailers track completed, pending, and failed transactions?',
    answer:
      'Every transaction is logged with a timestamp, reference ID, service category, amount, and live partner status inside the Transactions and Reports sections of the Retailer Dashboard.',
  },
  {
    id: 'wal-2',
    category: 'Wallet & Transactions',
    question: 'How are settlements processed?',
    answer:
      'Settlement cycles, applicable charges, and payout schedules follow the terms of the respective regulated banking or payment partner and are reflected transparently in the Settlement History log.',
  },

  // Security
  {
    id: 'sec-1',
    category: 'Security',
    question: 'How does FeonkPay approach account and platform security?',
    answer:
      'FeonkPay emphasizes encrypted transport (HTTPS/TLS), role-based access controls, session protections, strict prohibition on storing card PINs or raw biometrics, and continuous monitoring alongside regulated partner security standards.',
  },
  {
    id: 'sec-2',
    category: 'Security',
    question: 'Will a FeonkPay representative ever ask for my password, OTP, or PIN?',
    answer:
      'Never. FeonkPay employees and authorized support staff will never ask for your portal password, transaction PIN, debit card details, or one-time verification passwords over phone, WhatsApp, or email.',
  },

  // Refunds & Complaints
  {
    id: 'ref-1',
    category: 'Refunds & Complaints',
    question: 'What happens if a customer’s account is debited during a failed transaction?',
    answer:
      'In the event of a failed or timed-out transaction where funds are debited, partner banking networks follow standardized auto-reversal and reconciliation timelines. Retailers can raise a dispute ticket with the transaction reference number if the reversal does not reflect within the partner timeframe.',
  },
  {
    id: 'ref-2',
    category: 'Refunds & Complaints',
    question: 'How do I escalate an unresolved grievance?',
    answer:
      'If a support ticket is not resolved to your satisfaction within the stated review window, you may escalate the issue under our Grievance Redressal Policy by emailing info@feonkpay.com with your ticket reference number and supporting transaction details.',
  },
];
