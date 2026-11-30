import { Mail, MapPin, MessageCircle, Phone, Globe } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { EnquiryForm } from '../components/EnquiryForm';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

export function ContactPage() {
  return (
    <div className="bg-white">
      <PageMeta
        title="Contact Us | Captrion Corporation Private Limited"
        description={`Contact ${COMPANY_INFO.legalName} at ${COMPANY_INFO.email} or ${COMPANY_INFO.phoneDisplay}.`}
      />

      <section
        className="relative overflow-hidden text-white py-12 sm:py-16"
        style={{
          background:
            'linear-gradient(115deg, #092B5B 0%, #1266C5 46%, #C24D00 88%, #EA6D1A 100%)',
        }}
      >
        <LogoWatermark
          variant="hero-glow"
          className="pointer-events-none hidden sm:block absolute -right-10 top-1/2 -translate-y-1/2 w-56 md:w-72 h-auto opacity-65"
        />
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold">
            Contact Us
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            {COMPANY_INFO.legalName} — Connect directly with our client solutions and HR desk.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4EA2] uppercase mb-2">
                <Mail className="w-4 h-4" />
                <span>Official Email &amp; Web</span>
              </div>
              <a
                href={`mailto:${COMPANY_INFO.email}`}
                className="text-sm font-bold text-[#1E293B] hover:text-[#0B4EA2] break-all"
              >
                {COMPANY_INFO.email}
              </a>
              <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-600">
                <Globe className="w-3.5 h-3.5 text-[#0B4EA2]" />
                <span>{COMPANY_INFO.domain}</span>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4EA2] uppercase mb-2">
                <Phone className="w-4 h-4" />
                <span>Phone &amp; WhatsApp</span>
              </div>
              <a
                href={COMPANY_INFO.phoneHref}
                className="text-base font-bold text-[#1E293B] hover:text-[#0B4EA2] tabular-nums"
              >
                {COMPANY_INFO.phoneDisplay}
              </a>
              <div className="mt-2">
                <a
                  href={COMPANY_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#C24D00] hover:underline"
                >
                  <MessageCircle className="w-3.5 h-3.5" />
                  <span>Chat on WhatsApp</span>
                </a>
              </div>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4EA2] uppercase mb-2">
                <MapPin className="w-4 h-4" />
                <span>Office Locations</span>
              </div>
              <div className="text-xs text-slate-700 space-y-1.5">
                <div>
                  <span className="font-semibold text-[#1E293B]">HQ:</span>{' '}
                  {COMPANY_INFO.headOffice.address}
                </div>
                <div>
                  <span className="font-semibold text-[#1E293B]">NCR:</span>{' '}
                  {COMPANY_INFO.ncrOffice.address}
                </div>
              </div>
            </div>
          </div>

          <EnquiryForm sourcePage="Contact Us" />
        </div>
      </section>
    </div>
  );
}
