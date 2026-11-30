import { Link } from 'react-router-dom';
import {
  Sliders,
  CheckCircle2,
  TrendingUp,
  Headphones,
  FileSpreadsheet,
  Building2,
  Handshake,
  ArrowRight,
} from 'lucide-react';
import { HOW_WE_WORK_STEPS, WHY_CAPTRION_PILLARS } from '../data/siteData';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

const PILLAR_ICONS = {
  Sliders,
  CheckCircle2,
  TrendingUp,
  Headphones,
  FileSpreadsheet,
  Building2,
  Handshake,
};

export function WhyCaptrionPage() {
  return (
    <div className="bg-white">
      <PageMeta
        title="Why Captrion | Captrion Corporation Private Limited"
        description="Your Workforce. Our Commitment. Discover Captrion Corporation's core strengths and 5-step deployment methodology."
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
            Your Workforce. Our Commitment.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            Dependable recruitment, scalable manpower deployment, and transparent payroll
            administration.
          </p>
        </div>
      </section>

      <section className="py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {WHY_CAPTRION_PILLARS.map((pillar) => {
              const IconComp = PILLAR_ICONS[pillar.iconName];
              return (
                <div
                  key={pillar.title}
                  className="p-6 rounded-xl border border-slate-200 bg-white shadow-sm"
                >
                  <div className="w-10 h-10 rounded-lg bg-[#EAF4FB] text-[#0B4EA2] flex items-center justify-center mb-4">
                    <IconComp className="w-5 h-5" />
                  </div>
                  <h2 className="font-display text-base font-bold text-[#1E293B]">
                    {pillar.title}
                  </h2>
                  <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                    {pillar.description}
                  </p>
                </div>
              );
            })}
          </div>

          <div className="p-7 sm:p-9 rounded-2xl bg-[#F3F5F7] border border-slate-200">
            <h2 className="font-display text-xl sm:text-2xl font-bold text-[#1E293B] mb-6">
              How We Work — 5-Step Process
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-5">
              {HOW_WE_WORK_STEPS.map((item) => (
                <div key={item.step} className="bg-white rounded-xl p-4 border border-slate-200">
                  <div className="text-xs font-bold text-[#0B4EA2] tabular-nums mb-1">
                    Step {item.step}
                  </div>
                  <h3 className="font-display text-sm font-bold text-[#1E293B]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-slate-600 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </div>

          <div className="text-center">
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full text-xs font-bold tracking-wider uppercase bg-[#C24D00] hover:bg-[#A33F00] text-white transition-colors"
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
