import { FormEvent, useState } from 'react';
import { CheckCircle2, AlertCircle, ArrowRight, Phone, Mail, MessageSquare } from 'lucide-react';
import { COMPANY_INFO, INDUSTRIES, SOLUTIONS } from '../data/siteData';

interface EnquiryFormProps {
  defaultService?: string;
  defaultIndustry?: string;
  sourcePage?: string;
}

interface FormState {
  fullName: string;
  companyName: string;
  businessEmail: string;
  contactNumber: string;
  industry: string;
  requiredService: string;
  resourceCount: string;
  location: string;
  message: string;
}

export function EnquiryForm({
  defaultService = '',
  defaultIndustry = '',
  sourcePage = 'Website',
}: EnquiryFormProps) {
  const [form, setForm] = useState<FormState>({
    fullName: '',
    companyName: '',
    businessEmail: '',
    contactNumber: '',
    industry: defaultIndustry,
    requiredService: defaultService,
    resourceCount: '',
    location: '',
    message: '',
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (form.fullName.trim().length < 2) nextErrors.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.businessEmail.trim())) {
      nextErrors.businessEmail = 'Enter a valid business email.';
    }
    const digits = form.contactNumber.replace(/[\s+\-()]/g, '');
    if (!/^\d{8,15}$/.test(digits)) {
      nextErrors.contactNumber = 'Enter a valid 8–15 digit phone number.';
    }
    if (!form.requiredService) nextErrors.requiredService = 'Select a required service.';
    if (!form.location.trim()) nextErrors.location = 'Enter your location.';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate()) return;

    setSubmitting(true);
    try {
      const response = await fetch('/api/enquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...form, sourcePage }),
      });

      const data = await response.json();
      if (!response.ok || !data.success) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || 'Unable to submit enquiry. Please try again.');
        return;
      }

      setSubmittedRef(data.referenceId);
    } catch {
      setServerError(
        `Network error. Reach us directly at ${COMPANY_INFO.phoneDisplay} or ${COMPANY_INFO.email}.`
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmittedRef(null);
    setErrors({});
    setServerError('');
    setForm({
      fullName: '',
      companyName: '',
      businessEmail: '',
      contactNumber: '',
      industry: defaultIndustry,
      requiredService: defaultService,
      resourceCount: '',
      location: '',
      message: '',
    });
  };

  return (
    <div className="bg-white rounded-2xl border border-slate-200 shadow-lg overflow-hidden">
      <div className="grid grid-cols-1 lg:grid-cols-12">
        <div
          className="lg:col-span-5 text-white p-6 sm:p-8 lg:p-10 flex flex-col justify-between"
          style={{
            background: 'linear-gradient(145deg, #092B5B 0%, #163E7A 45%, #C24D00 100%)',
          }}
        >
          <div>
            <h2 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
              Let&apos;s Build Your Workforce Together.
            </h2>
            <p className="mt-3 text-sm text-white/90 leading-relaxed">
              Share your manpower, recruitment, or third-party payroll requirements with our client
              desk.
            </p>

            <div className="mt-6 sm:mt-8 space-y-4 pt-6 border-t border-white/20 text-sm">
              <div className="flex items-start gap-3">
                <Phone className="w-4 h-4 shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-white/80">Phone</div>
                  <a href={COMPANY_INFO.phoneHref} className="font-semibold hover:underline">
                    {COMPANY_INFO.phoneDisplay}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <Mail className="w-4 h-4 shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-white/80">Business Email</div>
                  <a
                    href={`mailto:${COMPANY_INFO.email}`}
                    className="font-semibold hover:underline break-all"
                  >
                    {COMPANY_INFO.email}
                  </a>
                </div>
              </div>
              <div className="flex items-start gap-3">
                <MessageSquare className="w-4 h-4 shrink-0 mt-1" />
                <div>
                  <div className="text-xs text-white/80">WhatsApp Desk</div>
                  <a
                    href={COMPANY_INFO.whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold underline"
                  >
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-6 sm:mt-8 pt-4 border-t border-white/20 text-xs text-white/85">
            {COMPANY_INFO.legalName}
          </div>
        </div>

        <div className="lg:col-span-7 p-6 sm:p-8 lg:p-10">
          {submittedRef ? (
            <div className="py-10 text-center max-w-md mx-auto">
              <CheckCircle2 className="w-12 h-12 text-[#C24D00] mx-auto mb-4" />
              <h3 className="font-display text-2xl font-bold text-[#1E293B]">
                Requirement Submitted
              </h3>
              <p className="mt-2 text-sm text-slate-600">
                Thank you, <span className="font-semibold">{form.fullName}</span>. Your reference
                ID is{' '}
                <span className="font-mono font-bold text-[#092B5B] tabular-nums">
                  {submittedRef}
                </span>
                .
              </p>
              <button
                type="button"
                onClick={handleReset}
                className="mt-6 px-7 py-3 rounded-full text-xs font-bold tracking-wider uppercase text-white transition-opacity hover:opacity-95 cursor-pointer"
                style={{
                  background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                }}
              >
                Submit Another Requirement
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              {serverError && (
                <div
                  role="alert"
                  className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs"
                >
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                  <span>{serverError}</span>
                </div>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`fn-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Full Name *
                  </label>
                  <input
                    id={`fn-${sourcePage}`}
                    type="text"
                    value={form.fullName}
                    onChange={(e) => setForm({ ...form, fullName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                  />
                  {errors.fullName && (
                    <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                  )}
                </div>
                <div>
                  <label htmlFor={`cn-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Company Name
                  </label>
                  <input
                    id={`cn-${sourcePage}`}
                    type="text"
                    value={form.companyName}
                    onChange={(e) => setForm({ ...form, companyName: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`em-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Business Email *
                  </label>
                  <input
                    id={`em-${sourcePage}`}
                    type="email"
                    value={form.businessEmail}
                    onChange={(e) => setForm({ ...form, businessEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                  />
                  {errors.businessEmail && (
                    <p className="mt-1 text-xs text-red-600">{errors.businessEmail}</p>
                  )}
                </div>
                <div>
                  <label htmlFor={`ph-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Contact Number *
                  </label>
                  <input
                    id={`ph-${sourcePage}`}
                    type="tel"
                    value={form.contactNumber}
                    onChange={(e) => setForm({ ...form, contactNumber: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                  />
                  {errors.contactNumber && (
                    <p className="mt-1 text-xs text-red-600">{errors.contactNumber}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`in-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Industry
                  </label>
                  <select
                    id={`in-${sourcePage}`}
                    value={form.industry}
                    onChange={(e) => setForm({ ...form, industry: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#C24D00] outline-none"
                  >
                    <option value="">Select Industry</option>
                    {INDUSTRIES.map((ind) => (
                      <option key={ind.slug} value={ind.title}>
                        {ind.title}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label htmlFor={`sv-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Required Service *
                  </label>
                  <select
                    id={`sv-${sourcePage}`}
                    value={form.requiredService}
                    onChange={(e) => setForm({ ...form, requiredService: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#C24D00] outline-none"
                  >
                    <option value="">Select Service</option>
                    {SOLUTIONS.map((sol) => (
                      <option key={sol.slug} value={sol.title}>
                        {sol.title}
                      </option>
                    ))}
                  </select>
                  {errors.requiredService && (
                    <p className="mt-1 text-xs text-red-600">{errors.requiredService}</p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label htmlFor={`rc-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Number of Resources Required
                  </label>
                  <select
                    id={`rc-${sourcePage}`}
                    value={form.resourceCount}
                    onChange={(e) => setForm({ ...form, resourceCount: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 bg-white focus:border-[#C24D00] outline-none"
                  >
                    <option value="">Select Headcount</option>
                    <option value="1–10 Resources">1–10 Resources</option>
                    <option value="11–50 Resources">11–50 Resources</option>
                    <option value="51–200 Resources">51–200 Resources</option>
                    <option value="200+ Resources">200+ Resources</option>
                  </select>
                </div>
                <div>
                  <label htmlFor={`lc-${sourcePage}`} className="block text-xs font-semibold mb-1">
                    Location *
                  </label>
                  <input
                    id={`lc-${sourcePage}`}
                    type="text"
                    value={form.location}
                    onChange={(e) => setForm({ ...form, location: e.target.value })}
                    placeholder="e.g. Noida, Meerut, Pan-India"
                    className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                  />
                  {errors.location && (
                    <p className="mt-1 text-xs text-red-600">{errors.location}</p>
                  )}
                </div>
              </div>

              <div>
                <label htmlFor={`ms-${sourcePage}`} className="block text-xs font-semibold mb-1">
                  Message
                </label>
                <textarea
                  id={`ms-${sourcePage}`}
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm rounded-lg border border-slate-300 focus:border-[#C24D00] outline-none"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-3.5 min-h-[46px] rounded-full text-xs font-bold tracking-wider uppercase text-white disabled:opacity-60 transition-opacity hover:opacity-95 cursor-pointer"
                style={{
                  background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                }}
              >
                <span>{submitting ? 'Submitting...' : 'SUBMIT YOUR REQUIREMENT'}</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
