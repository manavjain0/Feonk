import React from 'react';
import { Link } from 'react-router-dom';

export const PrivacyPolicyPage: React.FC = () => {
  return (
    <div
      className="w-full min-h-screen text-[#18161C]"
      style={{ backgroundColor: '#FAF9F6' }}
    >
      <article className="max-w-3xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-[-0.025em] text-[#18161C] leading-tight">
          Privacy Policy
        </h1>

        <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
          <p>
            FeonkPay (Feonk Payments) operates the FeonkPay website
            (https://feonkpay.com) and mobile application, which provide a
            digital technology platform enabling local retailers, kirana stores,
            mobile shops, and distributors across India to offer assisted
            banking, bill payments, recharges, domestic money transfers, and
            everyday financial services. FeonkPay provides technology
            interfaces, onboarding coordination, and operational support, while
            regulated banking and payment partners process all applicable
            financial transactions.
          </p>
          <p>
            This Privacy Policy explains how we collect, use, store, share, and
            protect your personal and business information when you use our
            website or mobile app, in alignment with applicable Indian data
            protection standards (including the Digital Personal Data Protection
            Act), Google Play Store User Data &amp; Data Safety policies, and
            Apple App Store Privacy Guidelines.
          </p>
          <p>
            By using our Service, you agree to the collection and use of
            information in accordance with this policy. The terms used in this
            Privacy Policy have the same meanings as in our{' '}
            <Link
              to="/legal/terms-and-conditions"
              className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
            >
              Terms and Conditions
            </Link>
            , unless otherwise defined here.
          </p>
        </div>

        {/* 1. Information Collection and Use */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Information Collection and Use
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              To provide a secure, compliant financial services platform and
              complete partner onboarding, we may request certain personally
              identifiable and business information, including:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • Personal and business identity details such as your full name,
                mobile number, email address, shop name, and business address;
              </li>
              <li>
                • Know Your Customer (KYC) and verification documents (such as
                PAN, identity proof, shop photograph, and bank settlement
                account details) required by regulated banking and payment
                partners;
              </li>
              <li>
                • Transaction metadata including transaction type, amount,
                service reference IDs, timestamps, status, and settlement
                records; and
              </li>
              <li>
                • Customer support communications, onboarding inquiries, and
                grievance tickets submitted through our website, app, phone, or
                email.
              </li>
            </ul>
            <p>
              We do not store raw Aadhaar biometric fingerprint templates, debit
              card PINs, or CVV numbers on FeonkPay servers. Biometric
              authentication for AePS and card authentication for Micro ATM are
              encrypted at the certified RD/terminal hardware level and
              transmitted directly through regulated banking rails.
            </p>
          </div>
        </section>

        {/* 2. Mobile App Permissions (Google Play & Apple App Store) */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Mobile App Permissions (Google Play &amp; App Store Disclosure)
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              When you use the FeonkPay mobile application on Android or iOS, we
              request only the minimum device permissions strictly required to
              operate financial services safely and comply with regulatory
              fraud-prevention mandates:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • Camera: Used to capture KYC verification documents, shop
                photographs, and scan UPI QR codes;
              </li>
              <li>
                • Location: Used during active counter sessions for mandatory
                merchant geo-tagging, AePS/Micro ATM regulatory compliance, and
                unusual-activity fraud detection;
              </li>
              <li>
                • Photos / Storage: Used only when you choose to upload
                verification documents or download/share transaction receipts;
              </li>
              <li>
                • Bluetooth &amp; USB / Nearby Devices: Used exclusively to pair
                and communicate with certified Micro ATM terminals, biometric RD
                scanners, and thermal receipt printers;
              </li>
              <li>
                • Device &amp; Network Information: Used for secure device
                binding, session protection, and preventing unauthorized account
                access; and
              </li>
              <li>
                • Notifications: Used to deliver real-time transaction status,
                settlement confirmations, and security alerts.
              </li>
            </ul>
            <p>
              You may review or revoke optional permissions at any time from
              your Android or iOS device settings. Please note that disabling
              certain permissions (such as Location or Bluetooth) may limit
              regulated counter features like AePS or Micro ATM.
            </p>
          </div>
        </section>

        {/* 3. Data Safety & No Ad Tracking */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Data Safety, Encryption &amp; Zero Data Selling
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              In accordance with Google Play Data Safety requirements and Apple
              App Store Privacy Guidelines:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • We do not sell, rent, or trade your personal, financial, or
                customer data to advertisers or third-party data brokers;
              </li>
              <li>
                • We do not track users across third-party apps or websites for
                targeted advertising;
              </li>
              <li>
                • All data transmitted between your device, our servers, and
                regulated partner APIs is encrypted in transit using industry-standard
                HTTPS/TLS encryption; and
              </li>
              <li>
                • Sensitive account and verification records are protected with
                encryption at rest, strict role-based access controls, and
                continuous security monitoring.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Log Data */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Log Data
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              Whenever you access our website or mobile application, we
              automatically collect diagnostic Log Data sent by your browser or
              device. This may include your Internet Protocol (IP) address,
              device model, operating system version, app version, pages or
              screens visited, date and time of access, crash diagnostics, and
              performance metrics. This data helps us maintain uptime, diagnose
              technical issues, and prevent fraudulent activity.
            </p>
          </div>
        </section>

        {/* 5. Cookies */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Cookies
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              Cookies are small data files stored on your device that act as
              session and preference identifiers. FeonkPay uses essential
              cookies and local storage to maintain secure sign-in sessions,
              remember your selected display language, and keep core website
              features working smoothly.
            </p>
            <p>
              You may configure your browser to refuse or clear cookies at any
              time. However, declining essential cookies may affect certain
              interactive features or language preferences on our website.
            </p>
          </div>
        </section>

        {/* 6. Service Providers & Regulated Partners */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Service Providers &amp; Regulated Financial Partners
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              We work with regulated banking partners, payment aggregators,
              BBPS/AePS/DMT network providers, KYC verification agencies, and
              secure cloud infrastructure providers for the following purposes:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>• To process regulated payment, banking, recharge, and bill settlement transactions;</li>
              <li>• To verify retailer identity, business KYC, and regulatory compliance;</li>
              <li>• To host, secure, and monitor our technology infrastructure; and</li>
              <li>• To provide customer support and transaction dispute resolution.</li>
            </ul>
            <p>
              Access to your personal information is strictly limited to the
              tasks these partners perform on our behalf. They are bound by
              contractual confidentiality and data-protection obligations and
              are prohibited from using your information for any other purpose.
            </p>
          </div>
        </section>

        {/* 7. Data Retention & Account Deletion */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Data Retention &amp; Account Deletion Rights
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              We retain personal information only for as long as your FeonkPay
              partner account remains active or as required to fulfil statutory,
              tax, anti-money laundering (AML), and regulatory audit obligations
              under Indian law.
            </p>
            <p>
              In compliance with Google Play and Apple App Store account
              deletion policies, you may request deletion of your FeonkPay
              account and associated personal data at any time by emailing{' '}
              <a
                href="mailto:info@feonkpay.com?subject=Account%20and%20Data%20Deletion%20Request"
                className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
              >
                info@feonkpay.com
              </a>{' '}
              or calling{' '}
              <a
                href="tel:+919329031331"
                className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
              >
                +91 93290 31331
              </a>{' '}
              from your registered contact details. Upon verification and
              settlement of any pending balances, profile and non-statutory data
              are permanently deleted within 30 days, while regulated financial
              transaction logs are retained strictly for the legally mandated
              period in locked archival storage.
            </p>
          </div>
        </section>

        {/* 8. Children's Privacy */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Children&apos;s Privacy
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              FeonkPay services are intended strictly for businesses and
              individuals aged 18 years or older. We do not knowingly collect
              personal information from anyone under the age of 18. If you
              believe a minor has provided personal data to us, please contact
              us immediately so we can promptly remove such information.
            </p>
          </div>
        </section>

        {/* 9. Links to Other Sites */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Links to Other Sites
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              Our Service may contain links to third-party websites or regulated
              partner portals not operated by FeonkPay. We strongly encourage
              you to review the Privacy Policy of every external site you visit,
              as we have no control over and assume no responsibility for the
              content, privacy practices, or operations of third-party services.
            </p>
          </div>
        </section>

        {/* 10. Changes & Contact */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Changes to This Privacy Policy &amp; Contact Us
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              We may update this Privacy Policy periodically to reflect changes
              in regulatory requirements, app store policies, or platform
              features. Updated versions will be posted on this page with an
              updated effective date.
            </p>
            <p>
              If you have any questions, privacy requests, or grievances
              regarding this Privacy Policy, please contact FeonkPay at{' '}
              <a
                href="mailto:info@feonkpay.com"
                className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
              >
                info@feonkpay.com
              </a>{' '}
              or call{' '}
              <a
                href="tel:+919329031331"
                className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
              >
                +91 93290 31331
              </a>
              .
            </p>
          </div>
        </section>
      </article>
    </div>
  );
};
