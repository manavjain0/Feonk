# FeonkPay — Digital Financial Services Website

Official web application for **FeonkPay (Feonk Payments)** (`https://feonkpay.com`).
Tagline: *Your Growth, Our Technology*.

## Architecture & Tech Stack

- **Framework:** React 19 + TypeScript + Vite
- **Routing:** React Router (`BrowserRouter`)
- **Styling:** Tailwind CSS using the official `feonkpay.com` brand palette (Electric Violet `#7D3BED`, Hover `#6A2BD9`, Brand Mint `#5ECD9F`, Success `#17663E`, Deep Ink `#1D1036`, Soft Lavender `#F7F5FB` / `#ECE8FD`)
- **Icons:** Lucide React
- **Charts:** Recharts (for UI prototype partner dashboards)

## Pages & Routes

### Public Corporate Website
- `/` — Homepage (with animated Splash Screen on first session load)
- `/about` — About Us (with explicit non-bank / regulated partner disclosure)
- `/services` — Filterable & Searchable 9-Category Services Directory
- `/services/:slug` — Individual Service Detail Pages (`aeps`, `micro-atm`, `money-transfer`, `digital-payments`, `bbps-bill-payments`, `recharge`, `travel`, `insurance`, `additional-services`)
- `/retailers` — Become a Retailer onboarding page & validated registration enquiry form
- `/distributors` — Become a Distributor page & regional enquiry form
- `/why-feonkpay` — Why Choose FeonkPay & structured comparison
- `/contact` — Corporate Contact Us page (`+91 93290 31331`, WhatsApp, `info@feonkpay.com`)
- `/faq` — Searchable 11-category interactive FAQ accordion
- `/resources` — Partner Guides, Security Standards & Legal Library

### Legal, Compliance & Trust Documentation
- `/legal/terms-and-conditions`
- `/legal/privacy-policy`
- `/legal/refund-cancellation-policy`
- `/legal/disclaimer`
- `/legal/grievance-redressal`
- `/legal/security-policy`
- `/legal/retailer-agreement`
- `/legal/distributor-agreement`
- `/legal/aml-fraud-prevention`
- `/legal/data-protection-policy`

### Authentication & Partner Dashboard UI Prototypes
- `/login` — Partner Portal Login (Retailer / Distributor switcher)
- `/forgot-password` — Multi-step Password Recovery UI
- `/dashboard/retailer` — Retailer Dashboard UI Prototype (illustrative sample data)
- `/dashboard/distributor` — Distributor Dashboard UI Prototype (illustrative sample data)

## Getting Started

```bash
npm install
npm run dev
```

Build for production:

```bash
npm run build
npm run preview
```

## Compliance & Prototype Notes

- Public website forms never request Aadhaar numbers, biometric data, OTPs, or bank PINs.
- Partner dashboards are explicitly marked as UI prototypes displaying non-live illustrative sample data until connected to regulated partner APIs and backend services.
- All policy documents should be reviewed and populated with verified corporate particulars prior to live regulatory publication.
"# Feonk" 
