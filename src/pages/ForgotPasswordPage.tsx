import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  ArrowLeft,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  ShieldCheck,
} from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo';
import { useToast } from '../components/ToastContext';

type ResetStep = 'identify' | 'verify' | 'reset' | 'done';

export const ForgotPasswordPage: React.FC = () => {
  const { showToast } = useToast();
  const [step, setStep] = useState<ResetStep>('identify');
  const [contact, setContact] = useState('');
  const [code, setCode] = useState('');
  const [newPass, setNewPass] = useState('');
  const [confirmPass, setConfirmPass] = useState('');
  const [showPass, setShowPass] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleIdentify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (contact.trim().length < 5) {
      setError('Enter your registered mobile number or email address.');
      return;
    }
    showToast(
      'Verification Step (Prototype)',
      'Enter any 6-digit sample code (e.g., 123456) to preview the reset flow.',
      'info'
    );
    setStep('verify');
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (!/^\d{6}$/.test(code.trim())) {
      setError('Enter a 6-digit verification code to continue.');
      return;
    }
    setStep('reset');
  };

  const handleReset = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    if (newPass.length < 8) {
      setError('New password must be at least 8 characters long.');
      return;
    }
    if (newPass !== confirmPass) {
      setError('Confirm password does not match the new password.');
      return;
    }
    showToast(
      'Password Reset Prototype Completed',
      'No live credentials were modified in this frontend preview.',
      'success'
    );
    setStep('done');
  };

  return (
    <div className="min-h-screen bg-[#F7F5FB] flex flex-col items-center justify-center px-4 py-12">
      <div className="w-full max-w-md space-y-6">
        <div className="flex items-center justify-between">
          <Link to="/">
            <BrandLogo variant="dark" size="md" />
          </Link>
          <Link
            to="/login"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#7D3BED] hover:text-[#1D1036]"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Login
          </Link>
        </div>

        <div className="rounded-2xl border border-[#EAE8F3] bg-white p-7 sm:p-8 shadow-sm space-y-6">
          {/* Progress indicator */}
          {step !== 'done' && (
            <div className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-wider text-[#5E5871]">
              <span
                className={
                  step === 'identify' ? 'text-[#7D3BED]' : 'text-[#5ECD9F]'
                }
              >
                1. Account
              </span>
              <span>/</span>
              <span
                className={
                  step === 'verify'
                    ? 'text-[#7D3BED]'
                    : step === 'reset'
                    ? 'text-[#5ECD9F]'
                    : ''
                }
              >
                2. Verify
              </span>
              <span>/</span>
              <span className={step === 'reset' ? 'text-[#7D3BED]' : ''}>
                3. New Password
              </span>
            </div>
          )}

          {error && (
            <div className="rounded-lg border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs text-red-700 flex items-center gap-2">
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          {step === 'identify' && (
            <form onSubmit={handleIdentify} className="space-y-4">
              <div className="h-11 w-11 rounded-xl bg-[#ECE8FD] text-[#7D3BED] flex items-center justify-center">
                <KeyRound className="h-5 w-5" />
              </div>
              <div>
                <h1 className="text-xl font-extrabold text-[#1D1036]">
                  Reset Partner Password
                </h1>
                <p className="mt-1 text-sm text-[#5E5871]">
                  Enter your registered mobile number or email address to
                  initiate secure account verification.
                </p>
              </div>
              <div>
                <label
                  htmlFor="fp-contact"
                  className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                >
                  Registered Mobile Number or Email
                </label>
                <input
                  id="fp-contact"
                  type="text"
                  value={contact}
                  onChange={(e) => setContact(e.target.value)}
                  placeholder="Enter mobile number or email"
                  className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm text-[#1D1036] focus:border-[#7D3BED] focus:outline-none focus:ring-2 focus:ring-[#7D3BED]/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1D1036] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9] transition-colors"
              >
                Continue to Verification
              </button>
            </form>
          )}

          {step === 'verify' && (
            <form onSubmit={handleVerify} className="space-y-4">
              <div>
                <h1 className="text-xl font-extrabold text-[#1D1036]">
                  Secure Verification Step
                </h1>
                <p className="mt-1 text-sm text-[#5E5871]">
                  In a live deployment, a one-time code is dispatched to{' '}
                  <strong className="text-[#1D1036]">{contact}</strong>. For
                  this UI prototype, enter any 6-digit sample code.
                </p>
              </div>
              <div>
                <label
                  htmlFor="fp-code"
                  className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                >
                  6-Digit Verification Code (Prototype)
                </label>
                <input
                  id="fp-code"
                  type="text"
                  maxLength={6}
                  value={code}
                  onChange={(e) => setCode(e.target.value.replace(/\D/g, ''))}
                  placeholder="e.g., 123456"
                  className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm font-numeric tracking-widest text-[#1D1036] focus:border-[#7D3BED] focus:outline-none focus:ring-2 focus:ring-[#7D3BED]/20"
                />
              </div>
              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => setStep('identify')}
                  className="rounded-lg border border-[#D8D1EC] px-4 py-2.5 text-sm font-semibold text-[#1D1036] hover:bg-[#F7F5FB]"
                >
                  Back
                </button>
                <button
                  type="submit"
                  className="flex-1 rounded-lg bg-[#1D1036] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
                >
                  Verify &amp; Proceed
                </button>
              </div>
            </form>
          )}

          {step === 'reset' && (
            <form onSubmit={handleReset} className="space-y-4">
              <div>
                <h1 className="text-xl font-extrabold text-[#1D1036]">
                  Create a Strong New Password
                </h1>
                <p className="mt-1 text-sm text-[#5E5871]">
                  Use at least 8 characters combining letters, numbers, and
                  symbols.
                </p>
              </div>
              <div>
                <label
                  htmlFor="fp-new"
                  className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                >
                  New Password
                </label>
                <div className="relative">
                  <input
                    id="fp-new"
                    type={showPass ? 'text' : 'password'}
                    value={newPass}
                    onChange={(e) => setNewPass(e.target.value)}
                    placeholder="Minimum 8 characters"
                    className="w-full rounded-lg border border-[#D8D1EC] pl-3.5 pr-10 py-2.5 text-sm text-[#1D1036] focus:border-[#7D3BED] focus:outline-none focus:ring-2 focus:ring-[#7D3BED]/20"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPass((p) => !p)}
                    aria-label="Toggle password visibility"
                    className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-[#1D1036]"
                  >
                    {showPass ? (
                      <EyeOff className="h-4 w-4" />
                    ) : (
                      <Eye className="h-4 w-4" />
                    )}
                  </button>
                </div>
              </div>
              <div>
                <label
                  htmlFor="fp-confirm"
                  className="block text-xs font-semibold text-[#1D1036] mb-1.5"
                >
                  Confirm New Password
                </label>
                <input
                  id="fp-confirm"
                  type={showPass ? 'text' : 'password'}
                  value={confirmPass}
                  onChange={(e) => setConfirmPass(e.target.value)}
                  placeholder="Re-enter new password"
                  className="w-full rounded-lg border border-[#D8D1EC] px-3.5 py-2.5 text-sm text-[#1D1036] focus:border-[#7D3BED] focus:outline-none focus:ring-2 focus:ring-[#7D3BED]/20"
                />
              </div>
              <button
                type="submit"
                className="w-full rounded-lg bg-[#1D1036] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
              >
                Update Password
              </button>
            </form>
          )}

          {step === 'done' && (
            <div className="text-center space-y-4 py-2">
              <div className="mx-auto h-14 w-14 rounded-full bg-[#17663E]/10 text-[#17663E] flex items-center justify-center">
                <CheckCircle2 className="h-8 w-8" />
              </div>
              <h1 className="text-xl font-extrabold text-[#1D1036]">
                Password Reset Confirmed
              </h1>
              <p className="text-sm text-[#5E5871]">
                Your password recovery prototype flow is complete. You can now
                return to the partner sign-in page.
              </p>
              <Link
                to="/login"
                className="inline-flex w-full items-center justify-center rounded-lg bg-[#1D1036] px-5 py-3 text-sm font-semibold text-white hover:bg-[#6A2BD9]"
              >
                Return to Partner Login
              </Link>
            </div>
          )}
        </div>

        <p className="text-xs text-[#5E5871] flex items-start gap-2 px-1">
          <ShieldCheck className="h-4 w-4 text-[#5ECD9F] shrink-0 mt-0.5" />
          Need help recovering account access? Contact official support at +91
          93290 31331 or info@feonkpay.com.
        </p>
      </div>
    </div>
  );
};
