export interface ServiceSubItem {
  name: string;
  description: string;
}

export interface ServiceCategory {
  id: string;
  slug: string;
  code: string;
  categoryLabel: string;
  title: string;
  shortTitle: string;
  shortDescription: string;
  longDescription: string;
  iconName:
    | 'Fingerprint'
    | 'CreditCard'
    | 'ArrowLeftRight'
    | 'QrCode'
    | 'Receipt'
    | 'Smartphone'
    | 'Plane'
    | 'ShieldCheck'
    | 'Layers';
  subServices: ServiceSubItem[];
  retailerBenefits: string[];
  operationalWorkflow: string[];
  complianceNote: string;
}

export const SERVICE_CATEGORIES: ServiceCategory[] = [
  {
    id: 'aeps',
    slug: 'aeps',
    code: 'A',
    categoryLabel: 'Assisted Banking',
    title: 'Aadhaar Enabled Payment System (AePS)',
    shortTitle: 'AePS Banking',
    shortDescription:
      'Enable biometric-authenticated basic banking services at your retail outlet through approved banking partners.',
    longDescription:
      'Aadhaar Enabled Payment System (AePS) allows local retail outlets to serve as neighborhood financial access points for customers with Aadhaar-linked bank accounts. Through approved partner rails and certified biometric devices, retailers can assist customers with essential banking operations without requiring a branch visit.',
    iconName: 'Fingerprint',
    subServices: [
      {
        name: 'Cash Withdrawal',
        description:
          'Assist customers in withdrawing cash from their Aadhaar-linked bank accounts using biometric verification at the counter.',
      },
      {
        name: 'Balance Enquiry',
        description:
          'Provide customers with real-time access to check available balances in their linked bank accounts.',
      },
      {
        name: 'Mini Statement',
        description:
          'Generate recent transaction summaries so customers can review their latest account entries transparently.',
      },
    ],
    retailerBenefits: [
      'Drives consistent neighborhood footfall to kirana stores and service counters',
      'Digital transaction receipts for clear customer record-keeping',
      'Unified tracking inside the FeonkPay retailer portal',
      'Structured onboarding and operational guidance from support teams',
    ],
    operationalWorkflow: [
      'Complete retailer KYC and partner activation for AePS services',
      'Connect an approved, registered RD-service biometric scanner to the portal',
      'Customer selects bank, enters transaction request, and authenticates on the certified device',
      'Regulated partner rail processes the transaction and returns confirmation with a digital receipt',
    ],
    complianceNote:
      'AePS services are facilitated strictly through regulated banking and payment partners in accordance with applicable network guidelines. Biometric authentication is captured only via certified registered devices during live partner-integrated transactions and is never collected through website forms.',
  },
  {
    id: 'micro-atm',
    slug: 'micro-atm',
    code: 'B',
    categoryLabel: 'Card-Based Banking',
    title: 'Micro ATM',
    shortTitle: 'Micro ATM',
    shortDescription:
      'Offer convenient debit card-based cash withdrawal and supported banking services via compact handheld terminals.',
    longDescription:
      'Micro ATM technology transforms local retail shops into reliable card-based banking access points, particularly valuable in semi-urban and neighborhood commercial markets where traditional bank ATMs are distant or out of cash.',
    iconName: 'CreditCard',
    subServices: [
      {
        name: 'Debit Card-Based Cash Withdrawal',
        description:
          'Enable customers to withdraw cash securely using major domestic and network-supported debit cards with PIN entry on the certified terminal.',
      },
      {
        name: 'Supported Banking Services',
        description:
          'Provide card-based balance checks and other partner-enabled basic banking enquiries from a single portable device.',
      },
    ],
    retailerBenefits: [
      'Compact Bluetooth or USB handheld terminal easy to operate at any shop counter',
      'Serves debit cardholders regardless of biometric readability',
      'Reconciled settlement tracking within the partner dashboard',
      'Enhances retail shop credibility as a neighborhood banking point',
    ],
    operationalWorkflow: [
      'Request Micro ATM activation after completing retailer verification',
      'Pair the certified Micro ATM hardware with the authorized FeonkPay interface',
      'Customer inserts or taps debit card and enters PIN directly on the secure keypad',
      'Partner payment processor authorizes the request and issues a receipt',
    ],
    complianceNote:
      'Debit card PINs are entered exclusively on certified PCI-compliant Micro ATM hardware terminals operated via approved acquiring partners. FeonkPay does not store card PINs or sensitive cardholder data.',
  },
  {
    id: 'money-transfer',
    slug: 'money-transfer',
    code: 'C',
    categoryLabel: 'Remittance',
    title: 'Domestic Money Transfer',
    shortTitle: 'Money Transfer',
    shortDescription:
      'Facilitate reliable bank-to-bank domestic transfers across India using IMPS and NEFT channels.',
    longDescription:
      'Domestic Money Transfer (DMT) enables local retailers to help walk-in customers send funds safely to bank accounts across India. Designed for migrant workers, families, and small merchants, the platform streamlines beneficiary verification and digital receipt generation through authorized partner rails.',
    iconName: 'ArrowLeftRight',
    subServices: [
      {
        name: 'IMPS Transfers',
        description:
          'Immediate Payment Service routing through regulated partners for time-sensitive bank account transfers.',
      },
      {
        name: 'NEFT Transfers',
        description:
          'National Electronic Funds Transfer support for standard scheduled interbank transfers across India.',
      },
      {
        name: 'Bank Account Transfers',
        description:
          'Structured beneficiary registration, account validation where available, and downloadable transaction confirmations.',
      },
    ],
    retailerBenefits: [
      'Clear transaction status indicators and reference UTR numbers',
      'Saved beneficiary management for repeat walk-in customers',
      'Printable and shareable payment confirmation receipts',
      'Transparent fee disclosure prior to customer confirmation',
    ],
    operationalWorkflow: [
      'Register sender details as required under partner remittance guidelines',
      'Add recipient bank account number and IFSC code and verify details',
      'Select IMPS or NEFT mode and confirm transaction amount with the customer',
      'Partner remittance processor executes the transfer and provides a reference number',
    ],
    complianceNote:
      'Domestic remittance limits, sender verification requirements, and transaction fees are governed by applicable partner policies and regulatory frameworks.',
  },
  {
    id: 'digital-payments',
    slug: 'digital-payments',
    code: 'D',
    categoryLabel: 'Merchant Acceptance',
    title: 'Digital Payments',
    shortTitle: 'Digital Payments',
    shortDescription:
      'Accept customer payments seamlessly via UPI, Static & Dynamic QR, Payment Links, Cards, Net Banking, Wallets, and Payment Gateway.',
    longDescription:
      'FeonkPay equips retail outlets and growing businesses with comprehensive digital payment acceptance capabilities. From counter QR codes to remote payment links and online checkout integrations via approved payment aggregators, businesses can accept customer payments across preferred Indian payment instruments.',
    iconName: 'QrCode',
    subServices: [
      {
        name: 'UPI Acceptance',
        description: 'Accept interoperable Unified Payments Interface payments from all major UPI apps.',
      },
      {
        name: 'Static QR',
        description: 'Counter-ready merchant QR standees for quick walk-in scan-and-pay checkout.',
      },
      {
        name: 'Dynamic QR',
        description: 'Amount-locked QR codes generated per invoice to eliminate manual entry errors.',
      },
      {
        name: 'Payment Links',
        description: 'Shareable checkout links via SMS, WhatsApp, or email for remote bill collection.',
      },
      {
        name: 'Cards (Debit & Credit)',
        description: 'Support for domestic and international card acceptance through authorized payment partners.',
      },
      {
        name: 'Net Banking',
        description: 'Direct online bank payment options across major Indian public and private sector banks.',
      },
      {
        name: 'Digital Wallets',
        description: 'Enable checkout through supported third-party prepaid payment wallets.',
      },
      {
        name: 'Payment Gateway',
        description: 'Structured online payment gateway onboarding and technical integration support for eligible merchants.',
      },
    ],
    retailerBenefits: [
      'Consolidated view of incoming digital collections across payment modes',
      'Reduces cash handling errors with amount-locked Dynamic QR and links',
      'Supports both physical counter sales and remote customer orders',
      'Structured reconciliation logs for simplified business accounting',
    ],
    operationalWorkflow: [
      'Complete merchant onboarding and partner underwriting checks',
      'Enable required acceptance modes (QR, Payment Links, or Gateway)',
      'Present QR or payment link to the customer at checkout',
      'Track payment confirmations and partner settlement cycles inside the portal',
    ],
    complianceNote:
      'Digital payment acceptance, merchant underwriting, and settlement timelines are subject to approval and policies of the respective regulated payment aggregator or acquiring partner.',
  },
  {
    id: 'bbps-bill-payments',
    slug: 'bbps-bill-payments',
    code: 'E',
    categoryLabel: 'Utility & Bills',
    title: 'BBPS & Bill Payments',
    shortTitle: 'Bill Payments',
    shortDescription:
      'Process recurring household and business utility bills including electricity, water, gas, broadband, postpaid, EMIs, and premiums.',
    longDescription:
      'Offer customers a dependable neighborhood counter for paying monthly utility and financial bills. Through Bharat Bill Payment System (BBPS) partner integrations, retailers can fetch bill amounts automatically and provide standardized digital payment receipts.',
    iconName: 'Receipt',
    subServices: [
      {
        name: 'Electricity Bills',
        description: 'Fetch and pay state electricity board and private utility power bills nationwide.',
      },
      {
        name: 'Water Bills',
        description: 'Convenient payment support for municipal and regional water supply boards.',
      },
      {
        name: 'Piped Gas & LPG',
        description: 'Settle piped natural gas invoices and supported cylinder booking bills.',
      },
      {
        name: 'Broadband & Landline',
        description: 'Pay monthly fiber broadband, internet, and fixed-line telecom invoices.',
      },
      {
        name: 'Mobile Postpaid',
        description: 'Settle postpaid telecom bills across major Indian network operators.',
      },
      {
        name: 'Loan EMI Repayments',
        description: 'Facilitate loan EMI payments for supported NBFCs and lending institutions.',
      },
      {
        name: 'Credit Card Bills',
        description: 'Assist customers in paying eligible bank credit card statements securely.',
      },
      {
        name: 'Insurance Premiums',
        description: 'Process renewal premium payments for supported life, health, and general insurers.',
      },
    ],
    retailerBenefits: [
      'Automated bill-fetch minimizes customer account number and amount errors',
      'High monthly repeat customer frequency builds loyal neighborhood relationships',
      'Standardized BBPS reference receipts for customer peace of mind',
      'Covers diverse household obligations from a single screen',
    ],
    operationalWorkflow: [
      'Select bill category and choose the customer’s biller from the directory',
      'Enter consumer ID or registered number to fetch the due amount',
      'Verify biller name and payable amount with the customer',
      'Submit payment and share the confirmation receipt with transaction reference ID',
    ],
    complianceNote:
      'Biller availability, bill-fetch capabilities, and payment posting timelines depend on the connected BBPS Operating Unit (BBPOU) and respective biller systems.',
  },
  {
    id: 'recharge',
    slug: 'recharge',
    code: 'F',
    categoryLabel: 'Telecom & Transit',
    title: 'Recharge Services',
    shortTitle: 'Recharge',
    shortDescription:
      'Provide fast prepaid recharges for mobile, DTH, data cards, OTT subscriptions, and FASTag toll accounts.',
    longDescription:
      'Keep your retail store relevant for daily digital top-ups. FeonkPay consolidates prepaid telecom, satellite TV, entertainment, and highway toll recharges into an intuitive, low-friction retailer workflow.',
    iconName: 'Smartphone',
    subServices: [
      {
        name: 'Mobile Recharge',
        description: 'Prepaid talktime, validity, and data pack top-ups across leading Indian telecom operators.',
      },
      {
        name: 'DTH Recharge',
        description: 'Direct-to-Home television account top-ups for major national DTH providers.',
      },
      {
        name: 'Data Cards',
        description: 'Prepaid wireless broadband and dongle data pack renewals.',
      },
      {
        name: 'OTT Subscriptions',
        description: 'Digital voucher and subscription renewals for supported streaming platforms.',
      },
      {
        name: 'FASTag Recharge',
        description: 'Quick highway toll FASTag wallet top-ups across supported issuing banks.',
      },
    ],
    retailerBenefits: [
      'Browse operator plan summaries directly before processing recharges',
      'Fast multi-category top-ups from a single wallet balance',
      'Real-time status tracking for successful, pending, or reversed orders',
      'Ideal entry-level service for mobile shops and neighborhood kiranas',
    ],
    operationalWorkflow: [
      'Select service type (Mobile, DTH, Data Card, OTT, or FASTag)',
      'Enter subscriber number or vehicle registration and pick operator',
      'Choose plan or enter recharge value and confirm with customer',
      'Process via partner gateway and view live order status',
    ],
    complianceNote:
      'Operator plan details and availability are fetched from partner aggregators and may change without prior notice based on telecom or issuer updates.',
  },
  {
    id: 'travel',
    slug: 'travel',
    code: 'G',
    categoryLabel: 'Assisted Travel',
    title: 'Travel Services',
    shortTitle: 'Travel',
    shortDescription:
      'Expand retail services into assisted travel booking for flights, trains, buses, hotels, and curated holiday packages.',
    longDescription:
      'Help local families, commuters, and business travelers plan journeys with confidence. Through integrated travel API partners, authorized FeonkPay retailers can search schedules, compare transparent fares, and issue confirmed booking itineraries right at their counter.',
    iconName: 'Plane',
    subServices: [
      {
        name: 'Flight Bookings',
        description: 'Search and book domestic and international airline tickets with clear fare breakdowns.',
      },
      {
        name: 'Train Bookings',
        description: 'Authorized rail ticketing assistance subject to partner agency registration and activation.',
      },
      {
        name: 'Bus Bookings',
        description: 'Intercity AC, sleeper, and state-transport bus seat selection across Indian routes.',
      },
      {
        name: 'Hotel Reservations',
        description: 'Compare verified accommodations and generate confirmed hotel booking vouchers.',
      },
      {
        name: 'Holiday Packages',
        description: 'Assisted itinerary enquiries and curated domestic or international holiday packages.',
      },
    ],
    retailerBenefits: [
      'Diversifies store revenue beyond small-ticket daily transactions',
      'Clear printable itineraries and PNR references for walk-in travelers',
      'Transparent cancellation and fare rules displayed prior to booking',
      'Single portal access alongside banking and bill payment tools',
    ],
    operationalWorkflow: [
      'Search routes, travel dates, or hotel destinations with the customer',
      'Compare schedules, seat availability, and applicable partner cancellation rules',
      'Enter passenger details accurately and confirm total fare',
      'Issue confirmed digital ticket or voucher upon partner confirmation',
    ],
    complianceNote:
      'Rail booking services require separate authorized agent onboarding as mandated by applicable railway ticketing guidelines. Ticket cancellations and refunds follow respective airline, rail, bus, or hotel operator policies.',
  },
  {
    id: 'insurance',
    slug: 'insurance',
    code: 'H',
    categoryLabel: 'Protection & Coverage',
    title: 'Insurance Services',
    shortTitle: 'Insurance',
    shortDescription:
      'Facilitate insurance product discovery and policy assistance across health, life, vehicle, accident, and travel coverage.',
    longDescription:
      'Bridge the protection gap in local communities by assisting customers with essential insurance products offered through authorized insurance partners and licensed intermediaries. Retailers can help customers explore plans and complete digital onboarding workflows where eligible.',
    iconName: 'ShieldCheck',
    subServices: [
      {
        name: 'Health Insurance',
        description: 'Medical and family floater coverage options from participating insurance partners.',
      },
      {
        name: 'Life Insurance',
        description: 'Term protection and savings-oriented life insurance plan assistance via authorized partners.',
      },
      {
        name: 'Vehicle Insurance',
        description: 'Two-wheeler, private car, and commercial motor policy issuance and renewals.',
      },
      {
        name: 'Personal Accident Insurance',
        description: 'Accessible accidental protection plans designed for working individuals and families.',
      },
      {
        name: 'Travel Insurance',
        description: 'Domestic and international trip protection covering medical and travel contingencies.',
      },
    ],
    retailerBenefits: [
      'Adds high-value protection services for existing shop customers',
      'Paperless digital quote comparisons and policy delivery',
      'Clear renewal reminders and structured partner support',
      'Guided eligibility and certification pathways where applicable',
    ],
    operationalWorkflow: [
      'Complete any partner-mandated eligibility or certification steps for insurance facilitation',
      'Collect customer requirements and display partner-provided quotes and disclosures',
      'Customer reviews policy terms, exclusions, and completes insurer verification',
      'Insurer issues the policy document directly to the customer’s registered contact',
    ],
    complianceNote:
      'Insurance solicitation, underwriting, policy issuance, and claims settlement are performed strictly by licensed insurance companies or authorized intermediaries in compliance with applicable insurance regulations. FeonkPay acts only as a technology facilitation platform.',
  },
  {
    id: 'additional-services',
    slug: 'additional-services',
    code: 'I',
    categoryLabel: 'Extended Retail Services',
    title: 'Additional Financial Services',
    shortTitle: 'Additional Services',
    shortDescription:
      'Value-added counter services including cash deposit, UPI cash withdrawal, Aadhaar Pay, account opening assistance, and cash collection.',
    longDescription:
      'Beyond core payments and utilities, FeonkPay continuously builds partner-enabled service modules that help activated retail centers serve evolving community banking and enterprise cash management needs.',
    iconName: 'Layers',
    subServices: [
      {
        name: 'Cash Deposit',
        description: 'Partner-supported cash deposit facilitation into eligible bank accounts at participating outlets.',
      },
      {
        name: 'UPI Cash Withdrawal',
        description: 'Cardless assisted cash withdrawal workflows powered by supported UPI-enabled partner rails.',
      },
      {
        name: 'Aadhaar Pay',
        description: 'Merchant payment acceptance allowing customers to pay for goods using Aadhaar biometric authentication.',
      },
      {
        name: 'Account Opening Assistance',
        description: 'Guided digital lead and assisted onboarding for savings or current accounts offered by partner banks.',
      },
      {
        name: 'Cash Collection (CMS)',
        description: 'Authorized cash management drop-off point for supported field agents, NBFCs, and logistics partners.',
      },
    ],
    retailerBenefits: [
      'Expands service depth for mature retail points with higher transaction readiness',
      'Supports enterprise cash management drop-offs for local field executives',
      'Centralized reporting alongside standard daily services',
      'Modular activation based on retailer eligibility and partner approval',
    ],
    operationalWorkflow: [
      'Review eligibility criteria for each extended service inside the retailer portal',
      'Submit additional partner activation documentation if required',
      'Follow service-specific verification workflows upon activation',
      'Reconcile completed transactions through unified daily reports',
    ],
    complianceNote:
      'Availability of extended services such as Cash Deposit, Aadhaar Pay, CMS, and Account Opening Assistance varies by location, retailer tier, KYC approval, and active regulated partner integrations.',
  },
];

export const SERVICE_DISCLAIMER =
  'Service availability, transaction limits, onboarding eligibility, and activation timelines depend on approved regulated banking/payment partners, applicable regulatory guidelines, and completion of retailer verification.';
