import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { LogoWatermark } from '../components/LogoWatermark';
import { EnquiryForm } from '../components/EnquiryForm';

export function IndustryDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const industry = INDUSTRIES.find((i) => i.slug === slug);

  if (!industry) {
    return <Navigate to="/industries" replace />;
  }

  return (
    <div className="bg-white">
      <PageMeta
        title={`${industry.title} | Captrion Corporation Private Limited`}
        description={industry.overview}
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
          <Link
            to="/industries"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Industries</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold max-w-3xl">
            {industry.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
            {industry.shortDesc}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                Sector Staffing Overview
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {industry.overview}
              </p>
            </div>

            <ul className="space-y-2.5">
              {industry.workforceFocus.map((focus) => (
                <li key={focus} className="flex items-start gap-2.5 text-sm text-[#172B45]">
                  <CheckCircle2 className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                  <span>{focus}</span>
                </li>
              ))}
            </ul>

            <div className="p-5 rounded-xl bg-[#EAF4FB] border border-[#BFDBFE]">
              <div className="flex items-center gap-2 text-[#0B4EA2] mb-1.5">
                <ShieldCheck className="w-4 h-4" />
                <h3 className="font-display text-sm font-bold">
                  Compliance Alignment
                </h3>
              </div>
              <p className="text-xs sm:text-sm text-[#172B45] leading-relaxed">
                {industry.complianceNotes}
              </p>
            </div>
          </div>

          <aside className="lg:col-span-5">
            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h3 className="font-display text-base font-bold text-[#1E293B] mb-3">
                Key Roles We Deploy
              </h3>
              <ul className="divide-y divide-slate-100 text-sm text-slate-700">
                {industry.keyRoles.map((role) => (
                  <li key={role} className="py-2.5">
                    {role}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>

      <section className="py-12 bg-[#F3F5F7] border-t border-slate-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <EnquiryForm
            defaultIndustry={industry.title}
            sourcePage={`Industry: ${industry.title}`}
          />
        </div>
      </section>
    </div>
  );
}
