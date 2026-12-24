export interface LegalSection {
  id: string;
  number: string;
  title: string;
  paragraphs: string[];
  bullets?: string[];
  table?: {
    headers: string[];
    rows: string[][];
  };
}

export interface LegalDocument {
  slug: string;
  title: string;
  shortTitle: string;
  category: 'Core Policy' | 'Partner Agreement' | 'Compliance & Security';
  effectiveDate: string;
  lastUpdated: string;
  documentCode: string;
  summary: string;
  importantNotice: string;
  sections: LegalSection[];
}

export const LEGAL_DOCUMENTS: LegalDocument[] = [
  {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    shortTitle: 'Terms & Conditions',
    category: 'Core Policy',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-LEG-001',
    summary:
      'Governs access to and use of the FeonkPay website, partner portals, technology interfaces, and related facilitation services.',
    importantNotice:
      'FeonkPay (Feonk Payments) operates as a financial technology, onboarding, and partner-support platform. FeonkPay is not a bank, NBFC, or payment system operator; regulated financial transactions are executed solely through approved regulated banking and payment partners.',
    sections: [
      {
        id: 'scope-and-acceptance',
        number: '1',
        title: 'Scope & Acceptance of Terms',
        paragraphs: [
          'These Terms & Conditions ("Terms") govern your access to the FeonkPay website (https://feonkpay.com), mobile or web applications, and partner portals operated by FeonkPay ("Feonk Payments", "we", "us", or "our").',
          'By accessing this website, submitting an onboarding enquiry, or using any enabled portal interface, you acknowledge that you have read, understood, and agreed to be bound by these Terms along with our Privacy Policy, Refund & Cancellation Policy, and applicable partner guidelines.',
        ],
      },
      {
        id: 'platform-role',
        number: '2',
        title: 'Role of FeonkPay vs. Regulated Partners',
        paragraphs: [
          'FeonkPay provides technology interfaces, onboarding coordination, reporting tools, and operational customer support to independent retailers and distributors.',
          'All regulated financial services—including assisted banking (AePS, Micro ATM), domestic money transfer, digital payment processing, BBPS bill payments, travel ticketing, and insurance facilitation—are delivered through duly authorized third-party banking, payment, biller, travel, or insurance partners.',
        ],
        table: {
          headers: ['Stakeholder', 'Primary Responsibility'],
          rows: [
            [
              'FeonkPay (Technology Platform)',
              'Portal technology, onboarding workflow coordination, reporting UI, and technical/operational support.',
            ],
            [
              'Regulated Banking / Payment Partners',
              'Transaction authorization, fund settlement, regulatory compliance, KYC underwriting, and network processing.',
            ],
            [
              'Authorized Retailers & Distributors',
              'Accurate customer interaction, ethical counter operations, lawful receipt issuance, and compliance with portal rules.',
            ],
            [
              'End Customers',
              'Providing accurate beneficiary/biller information, verifying amounts before authorization, and safeguarding credentials.',
            ],
          ],
        },
      },
      {
        id: 'eligibility-and-onboarding',
        number: '3',
        title: 'Eligibility, Onboarding & Verification',
        paragraphs: [
          'Partner registration is open to individuals and commercial entities legally permitted to conduct business in India who are at least 18 years of age.',
          'Submitting an enquiry or registration request does not guarantee automatic approval. Activation of any specific financial service remains subject to verification of business particulars, statutory KYC completion through secured partner channels, and partner underwriting discretion.',
        ],
      },
      {
        id: 'acceptable-use',
        number: '4',
        title: 'Acceptable Use & Prohibited Conduct',
        paragraphs: [
          'Users, retailers, and distributors must use FeonkPay solely for legitimate, lawful commercial and informational purposes.',
        ],
        bullets: [
          'Do not misrepresent FeonkPay as a bank or claim unauthorized regulatory endorsements.',
          'Do not collect unauthorized surcharges from customers beyond partner-disclosed fee structures.',
          'Do not request, store, or photograph customer PINs, passwords, OTPs, CVVs, or raw biometric captures.',
          'Do not attempt to reverse-engineer, disrupt, scrape, or bypass security controls of the platform.',
        ],
      },
      {
        id: 'service-availability',
        number: '5',
        title: 'Service Availability & Modifications',
        paragraphs: [
          'Service uptime and transaction processing depend on external banking networks, telecom links, biller systems, and partner APIs. FeonkPay may update, suspend, or modify platform features or service availability to maintain security, operational integrity, or regulatory compliance.',
        ],
      },
      {
        id: 'governing-law',
        number: '6',
        title: 'Limitation of Liability & Governing Law',
        paragraphs: [
          'To the maximum extent permitted under applicable Indian law, FeonkPay shall not be liable for indirect, incidental, or consequential losses resulting from third-party network downtime, bank host declines, or inaccurate information entered by users.',
          'These Terms are governed by the laws of India. Policy provisions are subject to periodic legal review and official corporate updates published on https://feonkpay.com.',
        ],
      },
    ],
  },
  {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    shortTitle: 'Privacy Policy',
    category: 'Core Policy',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-LEG-002',
    summary:
      'Explains how FeonkPay collects, uses, protects, and shares business contact, onboarding, and technical data across its website and partner portals.',
    importantNotice:
      'FeonkPay practices strict data minimization on public web forms. We NEVER ask for Aadhaar numbers, biometric data, bank PINs, card CVVs, or OTPs on public website enquiry or contact forms.',
    sections: [
      {
        id: 'information-collected',
        number: '1',
        title: 'Information We Collect',
        paragraphs: [
          'We collect only information reasonably required to respond to enquiries, coordinate partner onboarding, provide support, and maintain platform security.',
        ],
        bullets: [
          'Contact & Business Enquiry Details: Full name, mobile number, email address, state, district, city, shop name, business type, and enquiry message.',
          'Onboarding & KYC Coordination: Where a prospective partner progresses to formal onboarding, applicable KYC verification is conducted through authorized, secured KYC workflows required by regulated partners.',
          'Technical & Usage Metadata: Browser type, device viewport, IP logs, and security audit trails necessary to prevent unauthorized access and maintain system reliability.',
        ],
      },
      {
        id: 'how-we-use-data',
        number: '2',
        title: 'Purpose of Data Processing',
        paragraphs: [
          'Information provided to FeonkPay is used strictly for legitimate operational and compliance purposes:',
        ],
        bullets: [
          'Reviewing retailer and distributor onboarding enquiries and facilitating partner verification.',
          'Responding to customer support tickets, billing enquiries, and grievance escalations.',
          'Detecting suspicious activity, preventing fraud, and enforcing platform security controls.',
          'Fulfilling legal, audit, or regulatory record-keeping obligations applicable to our technology services.',
        ],
      },
      {
        id: 'data-sharing',
        number: '3',
        title: 'Controlled Information Sharing',
        paragraphs: [
          'FeonkPay does not sell personal information to third-party data brokers or advertisers. Data may be shared strictly on a need-to-know basis with regulated banking/payment partners for onboarding and transaction processing, verified infrastructure/security providers under confidentiality obligations, or lawful authorities when required under applicable law.',
        ],
      },
      {
        id: 'retention-and-rights',
        number: '4',
        title: 'Data Retention & User Choices',
        paragraphs: [
          'We retain personal and business records only for as long as required to fulfill operational needs, resolve disputes, or comply with applicable Indian legal and partner audit requirements.',
          'You may request correction of inaccurate contact details or submit privacy-related enquiries by contacting info@feonkpay.com.',
        ],
      },
    ],
  },
  {
    slug: 'refund-cancellation-policy',
    title: 'Refund & Cancellation Policy',
    shortTitle: 'Refund & Cancellation',
    category: 'Core Policy',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-LEG-003',
    summary:
      'Outlines refund, reversal, and cancellation procedures across assisted financial transactions, utility payments, recharges, and bookings.',
    importantNotice:
      'Financial transactions processed through external banking, BBPS, telecom, or travel networks are subject to the clearing, reversal, and cancellation rules of the respective regulated partner or service provider.',
    sections: [
      {
        id: 'transaction-reversals',
        number: '1',
        title: 'Failed or Timed-Out Transactions',
        paragraphs: [
          'If a transaction fails due to network timeout, host unavailability, or bank decline after a debit has occurred, the corresponding regulated payment network initiates standard reconciliation and auto-reversal.',
          'Retailers must check transaction status logs before retrying a pending transaction to avoid duplicate processing.',
        ],
      },
      {
        id: 'category-rules',
        number: '2',
        title: 'Category-Specific Cancellation & Refund Rules',
        paragraphs: [
          'Refund eligibility depends on the nature of the underlying service and confirmation status from the external service provider.',
        ],
        table: {
          headers: ['Service Category', 'Cancellation / Refund Handling'],
          rows: [
            [
              'AePS & Micro ATM',
              'Completed cash transactions cannot be cancelled once authorized. Failed debits follow partner network auto-reversal timelines.',
            ],
            [
              'Domestic Money Transfer',
              'Once credited to a beneficiary account, transfers cannot be reversed by FeonkPay. Failed transfers are reconciled per partner rules.',
            ],
            [
              'Recharges & BBPS Bills',
              'Successfully posted recharges and utility payments are generally non-refundable once confirmed by the operator or biller.',
            ],
            [
              'Travel & Hotel Bookings',
              'Cancellations, rescheduling charges, and refund timelines follow the respective airline, rail, bus, or hotel provider policy.',
            ],
            [
              'Hardware / Onboarding Fees (if applicable)',
              'Governed by explicit written commercial order terms disclosed prior to payment.',
            ],
          ],
        },
      },
      {
        id: 'dispute-submission',
        number: '3',
        title: 'How to Raise a Refund or Reversal Request',
        paragraphs: [
          'To report a pending reversal or disputed transaction, submit a support request through the partner portal or email info@feonkpay.com with the Transaction Reference ID, date/time, service category, and amount. Our operations desk coordinates with the relevant payment partner for reconciliation.',
        ],
      },
    ],
  },
  {
    slug: 'disclaimer',
    title: 'Platform Disclaimer',
    shortTitle: 'Disclaimer',
    category: 'Core Policy',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-LEG-004',
    summary:
      'Important disclosures clarifying FeonkPay’s technology platform scope, partner dependencies, and informational accuracy.',
    importantNotice:
      'FeonkPay does not guarantee earnings, instant settlements, automatic partner approval, or uninterrupted availability of external banking or utility networks.',
    sections: [
      {
        id: 'non-bank-disclosure',
        number: '1',
        title: 'Non-Banking Technology Platform Disclosure',
        paragraphs: [
          'FeonkPay (Feonk Payments) is a financial technology and business-facilitation platform. FeonkPay is not a commercial bank, cooperative bank, payments bank, or deposit-taking institution. All banking, payment settlement, remittance, and insurance underwriting activities are carried out exclusively by respective regulated partner entities.',
        ],
      },
      {
        id: 'no-guaranteed-returns',
        number: '2',
        title: 'No Guaranteed Income or Approval Representations',
        paragraphs: [
          'Nothing published on https://feonkpay.com or in marketing materials constitutes a guarantee of fixed income, minimum transaction volumes, instant bank settlements, or automatic onboarding approval for any retailer or distributor applicant.',
        ],
      },
      {
        id: 'prototype-and-illustrations',
        number: '3',
        title: 'Illustrative Interfaces & Third-Party Dependencies',
        paragraphs: [
          'Dashboard previews, interface walkthroughs, and illustrative examples shown on the website are intended purely to demonstrate platform workflows and do not represent live financial balances or guaranteed commission metrics.',
          'Availability of individual services depends on active agreements with approved partners, geographic eligibility, and applicable Indian regulations.',
        ],
      },
    ],
  },
  {
    slug: 'grievance-redressal',
    title: 'Grievance Redressal Policy',
    shortTitle: 'Grievance Redressal',
    category: 'Core Policy',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-LEG-005',
    summary:
      'Structured escalation mechanism for retailers, distributors, and customers to report and resolve service complaints transparently.',
    importantNotice:
      'Every registered complaint receives a unique tracking reference. Always include your Transaction ID, registered mobile number, and date of transaction to ensure prompt investigation.',
    sections: [
      {
        id: 'escalation-matrix',
        number: '1',
        title: 'Structured Escalation Levels',
        paragraphs: [
          'FeonkPay follows a transparent tiered approach so operational queries and service complaints are addressed systematically.',
        ],
        table: {
          headers: ['Level', 'Channel', 'Purpose & Expected Handling'],
          rows: [
            [
              'Level 1 — Support Desk',
              'Phone / WhatsApp: +91 93290 31331 | Email: info@feonkpay.com',
              'Initial registration of transaction, onboarding, or portal support enquiries with a tracking ticket.',
            ],
            [
              'Level 2 — Operations Review',
              'Email: info@feonkpay.com (Subject: Escalation + Ticket ID)',
              'Escalation of unresolved tickets requiring partner bank, BBPS, or payment aggregator coordination.',
            ],
            [
              'Level 3 — Grievance Redressal Desk',
              'Email: info@feonkpay.com (Attn: Grievance Officer)',
              'Formal review of unresolved grievances after Level 2 handling, with documented written response.',
            ],
          ],
        },
      },
      {
        id: 'filing-guidelines',
        number: '2',
        title: 'Information Required for Faster Resolution',
        paragraphs: [
          'To assist our support team in coordinating accurately with regulated partners, please include the following non-sensitive details:',
        ],
        bullets: [
          'Registered retailer/partner name and contact number.',
          'FeonkPay Transaction Reference ID or Ticket Number.',
          'Date, approximate time, service category, and transaction amount.',
          'Brief factual description of the issue (never share passwords, PINs, or OTPs).',
        ],
      },
      {
        id: 'partner-coordination',
        number: '3',
        title: 'Regulated Partner Coordination',
        paragraphs: [
          'Where a complaint involves an external bank reversal, NPCI/BBPS dispute cycle, or third-party biller posting, final resolution timelines follow the formal dispute lifecycle established by the respective regulated partner.',
        ],
      },
    ],
  },
  {
    slug: 'security-policy',
    title: 'Information Security Policy',
    shortTitle: 'Security Policy',
    category: 'Compliance & Security',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-SEC-006',
    summary:
      'Details FeonkPay’s technical safeguards, access governance, and partner security practices for protecting platform integrity.',
    importantNotice:
      'Security is a shared responsibility. Partners must protect portal credentials, use only genuine registered biometric/Micro ATM hardware, and immediately report suspected unauthorized access.',
    sections: [
      {
        id: 'security-architecture',
        number: '1',
        title: 'Core Security Principles',
        paragraphs: [
          'FeonkPay designs its web interfaces and partner workflows around defense-in-depth practices aligned with modern financial technology standards.',
        ],
        bullets: [
          'Encrypted Communications: All portal traffic and API exchanges use modern TLS/HTTPS transport encryption.',
          'Least-Privilege Access: Role-based separation between public informational pages, retailer interfaces, distributor portals, and administrative workflows.',
          'No Sensitive Credential Storage: Card PINs, raw biometric templates, and customer banking passwords are never stored by FeonkPay web forms or portals.',
          'Session Hygiene: Automatic session timeouts, login alerts, and structured password recovery workflows.',
        ],
      },
      {
        id: 'partner-hygiene',
        number: '2',
        title: 'Partner & Retailer Security Obligations',
        paragraphs: [
          'Authorized retailers and distributors must adhere to strict operational security practices at their physical outlets:',
        ],
        bullets: [
          'Never share portal login passwords, MPINs, or verification OTPs with anyone—including individuals claiming to be support agents.',
          'Always verify customer identity and transaction details before submitting remittance or assisted banking requests.',
          'Use updated browsers, genuine operating systems, and officially registered biometric/POS devices.',
          'Log out from shared devices immediately after completing business hours.',
        ],
      },
      {
        id: 'incident-reporting',
        number: '3',
        title: 'Reporting Suspicious Activity or Vulnerabilities',
        paragraphs: [
          'If you suspect unauthorized account activity, phishing attempts impersonating FeonkPay, or a technical security issue, report it immediately to info@feonkpay.com or call +91 93290 31331.',
        ],
      },
    ],
  },
  {
    slug: 'retailer-agreement',
    title: 'Retailer Agreement',
    shortTitle: 'Retailer Agreement',
    category: 'Partner Agreement',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-AGR-007',
    summary:
      'Framework terms governing independent local retailers onboarded onto the FeonkPay digital financial services platform.',
    importantNotice:
      'This summary represents standard platform Retailer Agreement terms. Final binding execution occurs upon formal partner onboarding and KYC approval.',
    sections: [
      {
        id: 'appointment-and-status',
        number: '1',
        title: 'Independent Retailer Relationship',
        paragraphs: [
          'Upon verification and approval, the Retailer is granted a non-exclusive, revocable authorization to access approved FeonkPay technology interfaces for facilitating enabled services at the registered retail premises.',
          'The Retailer operates as an independent commercial business and not as an employee, bank branch, or legal agent authorized to bind FeonkPay or its banking partners.',
        ],
      },
      {
        id: 'retailer-responsibilities',
        number: '2',
        title: 'Retailer Operational Responsibilities',
        paragraphs: [
          'To uphold customer trust and network integrity, every Retailer agrees to:',
        ],
        bullets: [
          'Maintain a genuine physical shop at the registered address and promptly notify FeonkPay of any relocation or ownership change.',
          'Issue transparent digital or printed receipts for every customer transaction processed on the platform.',
          'Display only approved branding materials and never represent the outlet as an official branch of any bank.',
          'Cooperate fully with periodic KYC re-verification, physical store checks, or compliance audits required by regulated partners.',
        ],
      },
      {
        id: 'commercials-and-suspension',
        number: '3',
        title: 'Commercials, Suspension & Termination',
        paragraphs: [
          'Applicable service commissions, convenience fee structures, and settlement cycles are communicated transparently within the authorized portal and may be updated in line with partner policies.',
          'FeonkPay reserves the right to temporarily restrict or terminate portal access in cases of suspected fraud, customer overcharging, KYC discrepancies, regulatory directives, or violation of platform guidelines.',
        ],
      },
    ],
  },
  {
    slug: 'distributor-agreement',
    title: 'Distributor Agreement',
    shortTitle: 'Distributor Agreement',
    category: 'Partner Agreement',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-AGR-008',
    summary:
      'Framework terms outlining the role, network-building obligations, and ethical conduct of regional FeonkPay Distributors.',
    importantNotice:
      'Distributors facilitate merchant sourcing, onboarding guidance, and local operational training. Distributors are strictly prohibited from making false income promises or unauthorized fee collections.',
    sections: [
      {
        id: 'distributor-scope',
        number: '1',
        title: 'Scope of Distribution Partnership',
        paragraphs: [
          'Approved Distributors assist FeonkPay in identifying eligible local retail businesses within their region, guiding prospective retailers through legitimate onboarding workflows, and supporting ongoing operational readiness.',
        ],
      },
      {
        id: 'network-conduct',
        number: '2',
        title: 'Retailer Network Standards & Conduct',
        paragraphs: [
          'Distributors play a critical stewardship role in maintaining high merchant quality across the network:',
        ],
        bullets: [
          'Verify that referred retailers operate genuine physical establishments before forwarding onboarding requests.',
          'Provide accurate, transparent explanations of services, KYC requirements, and fee rules without exaggerating earnings.',
          'Assist retailers with operational training, hardware setup guidance, and basic query resolution.',
          'Never collect unauthorized cash deposits or make unauthorized representations on behalf of banking partners.',
        ],
      },
      {
        id: 'governance-and-review',
        number: '3',
        title: 'Performance Review & Compliance Governance',
        paragraphs: [
          'Distributor access to network dashboards and approval queues is subject to continuous compliance monitoring. Any misconduct, falsified merchant records, or breach of partner ethics may result in immediate suspension or termination.',
        ],
      },
    ],
  },
  {
    slug: 'aml-fraud-prevention',
    title: 'AML & Fraud Prevention Guidelines',
    shortTitle: 'AML & Fraud Prevention',
    category: 'Compliance & Security',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-CMP-009',
    summary:
      'Operational standards for preventing money laundering, unauthorized transaction splitting, and retail financial fraud.',
    importantNotice:
      'Zero tolerance applies to fraudulent transactions, synthetic identities, unauthorized biometric retention, or transaction structuring designed to evade partner thresholds.',
    sections: [
      {
        id: 'aml-commitment',
        number: '1',
        title: 'Commitment to Anti-Money Laundering Integrity',
        paragraphs: [
          'FeonkPay supports the anti-money laundering (AML) and counter-terrorist financing controls maintained by our regulated banking and payment partners. Every onboarded retailer and distributor is expected to follow rigorous counter-level diligence.',
        ],
      },
      {
        id: 'red-flags',
        number: '2',
        title: 'Prohibited Practices & Red-Flag Indicators',
        paragraphs: [
          'Retailers must immediately decline and report any transaction exhibiting suspicious patterns, including:',
        ],
        bullets: [
          'Structuring or splitting a single large transfer across multiple accounts or sender numbers to bypass limits.',
          'Customers attempting to conduct biometric AePS transactions on behalf of an absent person.',
          'Use of suspicious or mismatched identity details during sender verification.',
          'Requests to process unusual high-frequency cash-out cycles inconsistent with normal local retail activity.',
        ],
      },
      {
        id: 'monitoring-and-cooperation',
        number: '3',
        title: 'Transaction Monitoring & Investigation Cooperation',
        paragraphs: [
          'Transactions routed through partner systems are subject to automated risk monitoring. If an anomaly is flagged, FeonkPay or its regulated partners may place temporary holds pending verification and require supporting retail invoices or customer confirmations.',
        ],
      },
    ],
  },
  {
    slug: 'data-protection-policy',
    title: 'Data Protection Policy',
    shortTitle: 'Data Protection Policy',
    category: 'Compliance & Security',
    effectiveDate: 'December 2026',
    lastUpdated: 'December 17, 2026',
    documentCode: 'FP-CMP-010',
    summary:
      'Governance principles for safeguarding personal, commercial, and transactional metadata in alignment with Indian digital data protection norms.',
    importantNotice:
      'FeonkPay upholds lawful purpose limitation, data minimization, storage security, and transparent accountability across all digital touchpoints.',
    sections: [
      {
        id: 'core-principles',
        number: '1',
        title: 'Data Protection Principles',
        paragraphs: [
          'Our data governance model is anchored in five practical operational commitments:',
        ],
        bullets: [
          'Lawful & Transparent Collection: Data is collected only with clear notice and purpose.',
          'Data Minimization: Public web forms request strictly essential business contact and onboarding enquiry details.',
          'Accuracy & Integrity: Mechanisms to verify and update partner records upon request.',
          'Security Safeguards: Technical and organizational access controls protecting stored records against unauthorized disclosure.',
          'Accountability: Clear internal responsibility for responding to data protection enquiries.',
        ],
      },
      {
        id: 'sensitive-data-boundaries',
        number: '2',
        title: 'Strict Boundaries on Sensitive Financial & Identity Data',
        paragraphs: [
          'Public website interfaces are strictly segregated from regulated KYC and transaction-processing rails. Sensitive customer authentication credentials (such as debit card PINs, Aadhaar biometrics, or banking passwords) are never collected or retained on FeonkPay public forms.',
        ],
      },
      {
        id: 'contact-dpo',
        number: '3',
        title: 'Data Protection Enquiries',
        paragraphs: [
          'For questions regarding data handling, correction requests, or withdrawal of marketing/enquiry consent, please contact our compliance desk at info@feonkpay.com.',
        ],
      },
    ],
  },
];

export function getLegalDocument(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((doc) => doc.slug === slug);
}
