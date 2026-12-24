import { motion } from 'motion/react'
import MorphServiceCard from './ui/MorphServiceCard'
import serviceAepsImg from '../assets/service-aeps.jpg'
import serviceMatmImg from '../assets/service-matm.jpg'
import serviceDmtImg from '../assets/service-dmt.jpg'

const COUNTER_SERVICES = [
  {
    title: 'AePS · Aadhaar cash',
    description:
      'Cash withdrawal, balance check and mini statement with Aadhaar and a fingerprint.',
    image: serviceAepsImg,
    imageAlt: 'Customer authenticating AePS transaction with biometric fingerprint scanner',
    badge: 'Aadhaar Biometric',
    ctaLabel: 'Explore',
  },
  {
    title: 'Micro ATM',
    description:
      'Swipe the customer’s debit card on a small device and hand over cash.',
    image: serviceMatmImg,
    imageAlt: 'Hand inserting a debit card into a compact pocket Micro ATM terminal',
    badge: 'Card Cash-Out',
    ctaLabel: 'Explore',
  },
  {
    title: 'Domestic money transfer',
    description: 'Help customers send money to a bank account in India.',
    image: serviceDmtImg,
    imageAlt: 'Shopkeeper confirming an instant domestic bank transfer on smartphone',
    badge: 'All Indian Banks',
    ctaLabel: 'Explore',
  },
]

const OFFERED_SERVICES = [
  {
    num: '01',
    titleLine1: 'AADHAAR',
    titleLine2: 'PAY',
    description:
      'Allow customers to pay for everyday purchases directly from their Aadhaar-linked bank account using biometric verification—even when they do not carry a debit card or UPI app.',
  },
  {
    num: '02',
    titleLine1: 'CASH',
    titleLine2: 'DEPOSIT',
    description:
      'Help neighbourhood customers deposit cash safely into eligible bank accounts right at your counter, with live status confirmation and a clear reference receipt every time.',
  },
  {
    num: '03',
    titleLine1: 'UPI CASH',
    titleLine2: 'WITHDRAWAL',
    description:
      'Let customers scan your counter QR code and collect cash seamlessly in seconds, turning everyday UPI payments into dependable local cash access for your neighbourhood.',
  },
  {
    num: '04',
    titleLine1: 'IMPS & NEFT',
    titleLine2: 'TRANSFERS',
    description:
      'Assist customers in sending money reliably to bank accounts across India through supported domestic transfer options, with upfront charge disclosure before confirming.',
  },
  {
    num: '05',
    titleLine1: 'BANK ACCOUNT',
    titleLine2: 'OPENING',
    description:
      'Guide walk-in customers through assisted onboarding for eligible savings accounts via approved banking partners, expanding trusted financial access across your community.',
  },
  {
    num: '06',
    titleLine1: 'MINI',
    titleLine2: 'STATEMENT',
    description:
      'Give customers instant visibility into their recent account transactions right at your retail counter—saving them long bank queues and unnecessary travel.',
  },
]

export default function PaymentsBentoSection() {
  return (
    <section className="lower-section" aria-label="Counter banking services">
      <div className="lower-header">
        <h2 className="lower-headline lower-headline-purple">
          Banking at your counter
        </h2>
        <p className="lower-subtitle">
          AePS lets your customer withdraw cash, check balance and get a mini
          statement with just Aadhaar and a fingerprint.
        </p>
      </div>

      <div className="services-morph-grid">
        {COUNTER_SERVICES.map((service) => (
          <MorphServiceCard
            key={service.title}
            title={service.title}
            description={service.description}
            image={service.image}
            imageAlt={service.imageAlt}
            badge={service.badge}
            ctaLabel={service.ctaLabel}
            height="430px"
          />
        ))}
      </div>

      {/* Editorial "Services We Offer" 2-Column Numbered Capabilities Grid */}
      <div className="mt-20 sm:mt-24 pt-6">
        <div className="max-w-2xl mx-auto text-center">
          <h2 className="text-4xl sm:text-5xl lg:text-[62px] font-medium uppercase tracking-[-0.03em] leading-[1.02] text-[#111315]">
            Services
            <br />
            We Offer
          </h2>

          <p className="mt-6 text-sm sm:text-[15px] leading-[1.7] text-[#525663] max-w-xl mx-auto">
            FeonkPay equips neighbourhood retailers, kirana stores, and local
            service counters with dependable digital banking and payment
            capabilities—built for transparent charges, live transaction status,
            and instant customer receipts through regulated partner rails.
          </p>
        </div>

        <div className="mt-16 sm:mt-20 grid grid-cols-1 md:grid-cols-2 gap-x-12 lg:gap-x-16 gap-y-16 sm:gap-y-20">
          {OFFERED_SERVICES.map((item, idx) => (
            <motion.div
              key={item.num}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{
                duration: 0.45,
                delay: (idx % 2) * 0.08,
                ease: [0.22, 1, 0.36, 1],
              }}
              className="flex flex-col"
            >
              <div className="border-b border-[#D6D6DF] pb-2.5 text-left">
                <span className="text-xs font-medium tracking-[0.06em] text-[#525663]">
                  {item.num}
                </span>
              </div>

              <div className="pt-10 sm:pt-12 pb-2 px-4 sm:px-8 text-center flex flex-col items-center">
                <h3 className="text-2xl sm:text-[28px] font-medium uppercase tracking-[-0.02em] leading-[1.12] text-[#111315]">
                  {item.titleLine1}
                  <br />
                  {item.titleLine2}
                </h3>
                <p className="mt-4 text-sm leading-[1.68] text-[#525663] max-w-sm">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
