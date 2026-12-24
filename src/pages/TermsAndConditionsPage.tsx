import React from 'react';
import { Link } from 'react-router-dom';

export const TermsAndConditionsPage: React.FC = () => {
  return (
    <div
      className="w-full min-h-screen text-[#18161C]"
      style={{ backgroundColor: '#FAF9F6' }}
    >
      <article className="max-w-3xl mx-auto px-6 sm:px-10 py-14 sm:py-20">
        <h1 className="text-3xl sm:text-[40px] font-semibold tracking-[-0.025em] text-[#18161C] leading-tight">
          Terms and Conditions
        </h1>

        <div className="mt-6 space-y-4 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
          <p>
            Welcome to FeonkPay (Feonk Payments). These Terms and Conditions
            govern your access to and use of the FeonkPay website
            (https://feonkpay.com), mobile application, partner portals, and
            related technology services (collectively, the &ldquo;Service&rdquo;).
          </p>
          <p>
            FeonkPay operates as a financial technology, onboarding, and
            operational support platform for local retailers, kirana stores,
            mobile shops, and distributors across India. FeonkPay is not a bank.
            All applicable regulated banking, Aadhaar Enabled Payment System
            (AePS), Micro ATM, Domestic Money Transfer (DMT), BBPS bill payment,
            UPI, and settlement transactions are processed strictly by approved
            regulated banking and payment partners.
          </p>
          <p>
            By registering, accessing, or using the Service, you confirm that
            you have read, understood, and agreed to be bound by these Terms and
            our{' '}
            <Link
              to="/legal/privacy-policy"
              className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
            >
              Privacy Policy
            </Link>
            .
          </p>
        </div>

        {/* 1. Eligibility & Partner Onboarding */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Eligibility &amp; Partner Onboarding
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              To register as a FeonkPay retailer or partner, you must meet the
              following requirements:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • You are at least 18 years of age and legally competent to
                enter into a binding contract under the laws of India;
              </li>
              <li>
                • You provide true, accurate, and complete personal, shop, and
                KYC verification details required by FeonkPay and its regulated
                partners; and
              </li>
              <li>
                • You maintain an active, verifiable retail counter or business
                establishment in India where services are offered.
              </li>
            </ul>
            <p>
              Approval, activation, and availability of specific financial
              services depend on successful KYC verification, location
              eligibility, and regulated partner compliance checks.
            </p>
          </div>
        </section>

        {/* 2. Account Security & Device Responsibility */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Account Security &amp; Device Responsibility
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              You are responsible for maintaining the confidentiality of your
              login credentials, MPIN, OTPs, and registered devices. You agree
              to:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • Never share your password, OTP, or account access with
                unauthorized individuals;
              </li>
              <li>
                • Use only certified, approved biometric RD scanners and Micro
                ATM terminals when conducting assisted banking transactions; and
              </li>
              <li>
                • Immediately notify FeonkPay support at info@feonkpay.com or
                +91 93290 31331 if you suspect unauthorized access, device loss,
                or suspicious activity on your account.
              </li>
            </ul>
          </div>
        </section>

        {/* 3. Counter Conduct & Prohibited Activities */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Permitted Use &amp; Prohibited Activities
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              You agree to operate your counter transparently and in full
              compliance with applicable Indian laws, NPCI/BBPS operating rules,
              and partner guidelines. You strictly agree not to:
            </p>
            <ul className="space-y-2 pl-4 list-none">
              <li>
                • Represent yourself or FeonkPay as a bank or government agency;
              </li>
              <li>
                • Charge customers undisclosed or unauthorized fees above the
                applicable service charge displayed on screen before
                confirmation;
              </li>
              <li>
                • Split transactions artificially to bypass regulatory limits,
                conduct cash-for-card misuse, or engage in money laundering or
                fraudulent activity;
              </li>
              <li>
                • Record, photograph, or store any customer&apos;s Aadhaar
                biometric data, ATM PIN, OTP, or CVV; or
              </li>
              <li>
                • Attempt to reverse-engineer, scrape, tamper with, or disrupt
                FeonkPay&apos;s website, mobile app, or APIs.
              </li>
            </ul>
          </div>
        </section>

        {/* 4. Charges, Receipts & Settlements */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Charges, Customer Receipts &amp; Settlements
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              For every transaction initiated at your counter, the transaction
              amount and any applicable fee are displayed on screen before
              confirmation. You must confirm details with the customer prior to
              submission and provide the generated digital or printed receipt
              carrying the unique transaction reference number.
            </p>
            <p>
              Retailer commissions, applicable platform fees, and bank
              settlement cycles are governed by the active commercial schedule
              communicated on your partner dashboard and are subject to banking
              working hours and partner processing timelines.
            </p>
          </div>
        </section>

        {/* 5. Failed, Pending & Disputed Transactions */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Failed, Pending &amp; Disputed Transactions
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              Transaction status (Successful, Pending, or Failed) is reflected
              directly from the underlying regulated banking or payment rail. In
              the event of a pending or failed debit, auto-reversal and refund
              timelines are governed by the respective issuing bank, NPCI, or
              payment network turnaround guidelines.
            </p>
            <p>
              Always show customers the live status honestly and raise a support
              ticket with the transaction reference ID if reconciliation
              assistance is required.
            </p>
          </div>
        </section>

        {/* 6. Mobile Application & App Store Terms */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Mobile App Usage (Google Play &amp; Apple App Store)
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              If you download or use the FeonkPay mobile application from Google
              Play or the Apple App Store, your use is also subject to the
              applicable store&apos;s terms of service. Neither Google LLC nor
              Apple Inc. is responsible for the operation, maintenance, support,
              or financial transactions conducted through FeonkPay.
            </p>
            <p>
              We may release security patches or mandatory app updates from time
              to time to maintain compliance and protect your account. Running
              an outdated or tampered/rooted device may restrict access to
              sensitive financial features.
            </p>
          </div>
        </section>

        {/* 7. Intellectual Property */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Intellectual Property
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              All trademarks, brand marks (including FeonkPay and the FP logo),
              software interfaces, graphics, text, and technology underlying the
              Service are the exclusive property of FeonkPay or its licensors.
              You may not copy, modify, redistribute, or use FeonkPay branding
              outside authorized partner signage without prior written consent.
            </p>
          </div>
        </section>

        {/* 8. Suspension, Termination & Account Closure */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Suspension, Termination &amp; Account Closure
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              FeonkPay reserves the right to temporarily hold, suspend, or
              terminate partner access if unusual risk activity, KYC
              discrepancies, regulatory directives, or violations of these Terms
              are detected.
            </p>
            <p>
              You may voluntarily request closure of your account at any time by
              contacting support after settling any pending balances or open
              disputes, in accordance with our{' '}
              <Link
                to="/legal/privacy-policy"
                className="underline decoration-[#9B95A8] hover:text-[#6A2BD9]"
              >
                Privacy Policy
              </Link>
              .
            </p>
          </div>
        </section>

        {/* 9. Limitation of Liability */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Limitation of Liability
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              While FeonkPay strives to maintain dependable uptime and accurate
              status reporting, the Service depends on external banking
              networks, telecom operators, NPCI rails, and third-party
              infrastructure. To the maximum extent permitted by law, FeonkPay
              shall not be liable for indirect, incidental, or consequential
              losses arising from partner bank downtime, network interruptions,
              or inaccurate details entered at the counter.
            </p>
          </div>
        </section>

        {/* 10. Governing Law, Changes & Contact */}
        <section className="mt-10">
          <h2 className="text-xl sm:text-[22px] font-semibold tracking-[-0.015em] text-[#18161C]">
            Governing Law, Updates &amp; Contact Us
          </h2>
          <div className="mt-3 space-y-3.5 text-[14.5px] sm:text-[15px] leading-[1.78] text-[#3F3D46]">
            <p>
              These Terms and Conditions are governed by and construed in
              accordance with the laws of India. We may revise these Terms from
              time to time to reflect regulatory updates or platform
              improvements; continued use of the Service after updates are
              posted constitutes acceptance of the revised Terms.
            </p>
            <p>
              For any questions, legal notices, or support inquiries regarding
              these Terms, please contact FeonkPay at{' '}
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
