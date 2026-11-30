import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Compass, Eye, Target } from 'lucide-react';
import { COMPANY_INFO } from '../data/siteData';
import { CorporateImage } from '../components/CorporateImage';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

export function AboutPage() {
  return (
    <div className="bg-white">
      <PageMeta
        title="About Us | Captrion Corporation Private Limited"
        description="About Captrion Corporation Private Limited — workforce solutions, manpower supply, recruitment, and third-party payroll across India."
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
            Connecting Businesses with the Right People.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            Captrion Corporation Private Limited — Workforce, Recruitment &amp; Payroll Partner.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <h2 className="font-display text-2xl font-bold text-[#1E293B]">
                Who We Are
              </h2>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                Captrion Corporation Private Limited is a workforce solutions company committed to
                helping businesses build, manage and strengthen their workforce.
              </p>
              <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
                We support organizations through recruitment, manpower supply, workforce deployment
                and third-party payroll outsourcing. Our approach focuses on understanding business
                requirements, delivering suitable resources and supporting efficient workforce
                operations.
              </p>

              <div className="pt-2 flex flex-wrap gap-6 text-xs text-slate-600 border-t border-slate-100">
                <div>
                  <span className="font-semibold text-[#0B4EA2]">CIN:</span>{' '}
                  <span className="tabular-nums">{COMPANY_INFO.cin}</span>
                </div>
                <div>
                  <span className="font-semibold text-[#0B4EA2]">GSTIN:</span>{' '}
                  <span className="tabular-nums">{COMPANY_INFO.gstin}</span>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[16/10] rounded-xl overflow-hidden border border-slate-200 shadow-sm">
                <CorporateImage
                  src="/images/about-team.jpg"
                  alt="Captrion Corporation leadership and staffing team"
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <Target className="w-6 h-6 text-[#0B4EA2] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#1E293B]">
                Our Mission
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Deliver verified talent, responsive deployment, and accurate statutory payroll
                support for growing organizations.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <Eye className="w-6 h-6 text-[#0B4EA2] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#1E293B]">
                Our Vision
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Become a trusted enterprise workforce partner across India recognized for integrity
                and reliability.
              </p>
            </div>

            <div className="p-6 rounded-xl border border-slate-200 bg-[#F3F5F7]">
              <Compass className="w-6 h-6 text-[#0B4EA2] mb-3" />
              <h3 className="font-display text-lg font-bold text-[#1E293B]">
                Our Approach
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                Understand business needs thoroughly, screen suitable candidates, and support ongoing
                site and payroll operations.
              </p>
            </div>
          </div>

          <div className="rounded-xl bg-[#EAF4FB] border border-[#BFDBFE] p-7 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-1">
              <div className="flex items-center gap-2 text-xs font-bold text-[#0B4EA2] uppercase">
                <Building2 className="w-4 h-4" />
                <span>Offices</span>
              </div>
              <div className="text-sm text-slate-700">
                Meerut Registered HQ · Sector 62, Noida NCR Hub
              </div>
            </div>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full text-xs font-bold tracking-wider uppercase bg-[#C24D00] hover:bg-[#A33F00] text-white transition-colors whitespace-nowrap self-start sm:self-auto"
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
