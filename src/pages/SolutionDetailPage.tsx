import { Link, Navigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle2, ShieldCheck } from 'lucide-react';
import { SOLUTIONS } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';
import { LogoWatermark } from '../components/LogoWatermark';
import { EnquiryForm } from '../components/EnquiryForm';

export function SolutionDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const solution = SOLUTIONS.find((s) => s.slug === slug);

  if (!solution) {
    return <Navigate to="/solutions" replace />;
  }

  return (
    <div className="bg-white">
      <PageMeta
        title={`${solution.title} | Captrion Corporation Private Limited`}
        description={solution.heroSubtitle}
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
            to="/solutions"
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-white/90 hover:text-white mb-4"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>All Solutions</span>
          </Link>
          <h1 className="font-display text-3xl sm:text-4xl font-extrabold max-w-3xl">
            {solution.title}
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl leading-relaxed">
            {solution.heroSubtitle}
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                Overview &amp; Deliverables
              </h2>
              <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                {solution.overview}
              </p>
            </div>

            <ul className="space-y-2.5">
              {solution.keyDeliverables.map((item) => (
                <li key={item} className="flex items-start gap-2.5 text-sm text-[#172B45]">
                  <CheckCircle2 className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {solution.operationalScope.map((scope, idx) => (
                <div
                  key={scope.title}
                  className="p-4 rounded-xl border border-slate-200 bg-[#F3F5F7]"
                >
                  <div className="text-xs font-bold text-[#0B4EA2] tabular-nums">
                    0{idx + 1}. {scope.title}
                  </div>
                  <p className="mt-1 text-xs text-slate-600 leading-relaxed">
                    {scope.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <aside className="lg:col-span-5 space-y-5">
            <div className="p-6 rounded-xl bg-[#EAF4FB] border border-[#BFDBFE]">
              <div className="flex items-center gap-2 text-[#0B4EA2] mb-3">
                <ShieldCheck className="w-5 h-5" />
                <h3 className="font-display text-base font-bold">
                  Compliance &amp; Governance
                </h3>
              </div>
              <ul className="space-y-2 text-sm text-[#172B45]">
                {solution.complianceHighlights.map((note) => (
                  <li key={note} className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-[#0B4EA2] shrink-0 mt-0.5" />
                    <span>{note}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-white">
              <h3 className="font-display text-base font-bold text-[#1E293B] mb-3">
                Typical Roles Covered
              </h3>
              <ul className="divide-y divide-slate-100 text-sm text-slate-700">
                {solution.targetRoles.map((role) => (
                  <li key={role} className="py-2">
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
            defaultService={solution.title}
            sourcePage={`Solution: ${solution.title}`}
          />
        </div>
      </section>
    </div>
  );
}
