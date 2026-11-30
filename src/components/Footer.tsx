import { FormEvent, useState } from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, Linkedin, Facebook, Globe } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { COMPANY_INFO } from '../data/siteData';

export function Footer() {
  const currentYear = new Date().getFullYear();
  const [callbackEmail, setCallbackEmail] = useState('');
  const [agreed, setAgreed] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState('');

  const handleQuickConnect = async (e: FormEvent) => {
    e.preventDefault();
    setError('');
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(callbackEmail.trim())) {
      setError('Enter a valid email address.');
      return;
    }
    if (!agreed) {
      setError('Please confirm consent to proceed.');
      return;
    }

    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName: 'Callback Subscriber',
          companyName: 'Website Footer',
          businessEmail: callbackEmail.trim(),
          contactNumber: '9217483169',
          requiredService: 'Workforce Consultation',
          location: 'India',
          message: 'Footer quick connect request',
          sourcePage: 'Footer',
        }),
      });
      if (!response.ok) {
        const data = await response.json().catch(() => null);
        setError(data?.message || 'Unable to submit right now.');
        return;
      }
      setSubmitted(true);
      setCallbackEmail('');
    } catch {
      setError('Unable to submit right now.');
    }
  };

  return (
    <footer className="bg-white border-t border-slate-200 text-[#1E293B]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 pb-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-slate-200">
          {/* Column 1: About Captrion */}
          <div className="md:col-span-5">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#092B5B] mb-4">
              About Captrion
            </h3>
            <ul className="space-y-2.5 text-sm text-slate-600">
              <li>
                <Link to="/" className="hover:text-[#C24D00] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link to="/about" className="hover:text-[#C24D00] transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link to="/why-captrion" className="hover:text-[#C24D00] transition-colors">
                  Why Captrion
                </Link>
              </li>
              <li>
                <Link to="/careers" className="hover:text-[#C24D00] transition-colors">
                  Careers
                </Link>
              </li>
              <li>
                <Link to="/contact" className="hover:text-[#C24D00] transition-colors">
                  Contact Us
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 2: Workforce Connect */}
          <div className="md:col-span-7 md:pl-10 md:border-l md:border-slate-200">
            <h3 className="text-xs font-bold tracking-wider uppercase text-[#092B5B] mb-2">
              Workforce Connect
            </h3>
            <p className="text-sm text-slate-600 mb-4">
              Request a call back or updates from Captrion Corporation.
            </p>

            {submitted ? (
              <div className="p-4 rounded-lg bg-[#FFF5ED] border border-[#FED7AA] text-xs text-[#9A3412] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>Thank you. Our team will connect with you shortly.</span>
              </div>
            ) : (
              <form onSubmit={handleQuickConnect} className="space-y-3">
                <div className="flex gap-2">
                  <label htmlFor="footer-email" className="sr-only">
                    Email Address
                  </label>
                  <input
                    id="footer-email"
                    type="email"
                    value={callbackEmail}
                    onChange={(e) => setCallbackEmail(e.target.value)}
                    placeholder="Email Address*"
                    className="flex-1 min-w-0 px-3.5 py-2.5 text-sm border border-slate-300 rounded-md focus:border-[#C24D00] outline-none"
                  />
                  <button
                    type="submit"
                    className="px-4 py-2.5 rounded-md text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-95 shrink-0 cursor-pointer"
                    style={{
                      background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                    }}
                  >
                    Send
                  </button>
                </div>

                <label className="flex items-start gap-2 text-xs text-slate-500 leading-relaxed cursor-pointer">
                  <input
                    type="checkbox"
                    checked={agreed}
                    onChange={(e) => setAgreed(e.target.checked)}
                    className="mt-0.5 rounded border-slate-300 text-[#C24D00]"
                  />
                  <span>
                    I agree to receive workforce solutions communication from{' '}
                    {COMPANY_INFO.legalName} ({COMPANY_INFO.email}).
                  </span>
                </label>

                {error && <p className="text-xs text-red-600">{error}</p>}
              </form>
            )}

            <div className="mt-5 text-xs text-slate-600 space-y-1">
              <div>
                <span className="font-semibold text-[#092B5B]">Email:</span>{' '}
                <a href={`mailto:${COMPANY_INFO.email}`} className="hover:text-[#C24D00]">
                  {COMPANY_INFO.email}
                </a>
              </div>
              <div>
                <span className="font-semibold text-[#092B5B]">Phone:</span>{' '}
                <a href={COMPANY_INFO.phoneHref} className="hover:text-[#C24D00] tabular-nums">
                  {COMPANY_INFO.phoneDisplay}
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col lg:flex-row items-center justify-between gap-5 text-xs text-slate-500">
          <div className="flex flex-col sm:flex-row items-center gap-3 sm:gap-4 text-center sm:text-left">
            <Link to="/">
              <BrandLogo />
            </Link>
            <span className="hidden sm:inline text-slate-300">|</span>
            <span>
              &copy; {currentYear} {COMPANY_INFO.legalName}. All rights reserved.
            </span>
          </div>

          <div className="flex flex-wrap items-center justify-center lg:justify-end gap-4 sm:gap-5">
            <Link to="/privacy-policy" className="py-1 hover:text-[#C24D00] transition-colors">
              Privacy Policy
            </Link>
            <Link to="/terms-and-conditions" className="py-1 hover:text-[#C24D00] transition-colors">
              Terms &amp; Conditions
            </Link>
            <div className="flex items-center gap-2.5">
              <a
                href={`https://${COMPANY_INFO.domain}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Captrion Website"
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#C24D00] hover:border-[#C24D00] transition-colors"
              >
                <Globe className="w-4 h-4" />
              </a>
              <a
                href="https://www.linkedin.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Captrion LinkedIn"
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#C24D00] hover:border-[#C24D00] transition-colors"
              >
                <Linkedin className="w-4 h-4" />
              </a>
              <a
                href="https://www.facebook.com"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Captrion Facebook"
                className="w-9 h-9 rounded-full border border-slate-200 flex items-center justify-center text-slate-600 hover:text-[#C24D00] hover:border-[#C24D00] transition-colors"
              >
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
