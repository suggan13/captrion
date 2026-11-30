import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES, SOLUTIONS } from '../data/siteData';
import { CorporateImage } from '../components/CorporateImage';
import { SolutionIcon } from '../components/SolutionIcon';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

export function HomePage() {
  const [selectedIndustryIndex, setSelectedIndustryIndex] = useState(0);
  const featuredIndustry = INDUSTRIES[selectedIndustryIndex];

  return (
    <div className="bg-white">
      <PageMeta
        title="Captrion Corporation Private Limited | Workforce & Manpower Solutions"
        description="Building Stronger Workforces. Powering Business Growth. Your Trusted Partner for Manpower Supply, Recruitment, Workforce Management and Payroll Outsourcing."
      />

      {/* 1. FULL-WIDTH HERO BANNER — Full-bleed photo, Deep Navy to Corporate Blue to Warm Orange gradient + Captrion Logo Shadow */}
      <section className="relative overflow-hidden bg-[#092B5B] text-white">
        <div className="absolute inset-0">
          <CorporateImage
            src="/images/hero-workforce.jpg"
            alt="Diverse professionals and workforce team collaborating in a modern workplace"
            loading="eager"
            className="w-full h-full object-cover object-center"
          />
          <div
            className="absolute inset-0"
            style={{
              background:
                'linear-gradient(112deg, rgba(9, 43, 91, 0.92) 0%, rgba(18, 102, 197, 0.78) 46%, rgba(194, 77, 0, 0.68) 84%, rgba(234, 109, 26, 0.58) 100%)',
            }}
            aria-hidden="true"
          />
          <LogoWatermark
            variant="hero-glow"
            className="pointer-events-none hidden sm:block absolute -right-12 lg:right-4 top-1/2 -translate-y-1/2 w-[300px] lg:w-[420px] h-auto opacity-65"
          />
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-24 lg:py-32">
          <div className="max-w-2xl">
            <h1 className="font-display text-[1.9rem] sm:text-5xl lg:text-[3.4rem] font-extrabold leading-[1.12] tracking-tight text-white">
              Building Stronger Workforces. Powering Business Growth.
            </h1>

            <p className="mt-4 sm:mt-5 text-sm sm:text-lg text-white/95 leading-relaxed max-w-xl">
              Your Trusted Partner for Manpower Supply, Recruitment, Workforce Management and
              Payroll Outsourcing.
            </p>

            <div className="mt-7 sm:mt-8">
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2.5 px-7 sm:px-8 py-3.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase text-white shadow-lg transition-opacity hover:opacity-95 whitespace-nowrap"
                style={{
                  background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                }}
              >
                <span>GET IN TOUCH</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CALLOUT / ABOUT SECTION — Oversized pastel Captrion double-chevron logo shadows behind crisp copy */}
      <section className="relative overflow-hidden bg-white py-12 sm:py-20">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <LogoWatermark
            variant="light-pastel"
            className="absolute -left-16 sm:left-[4%] -top-8 w-64 sm:w-96 h-auto"
          />
          <LogoWatermark
            variant="light-pastel"
            className="hidden sm:block absolute right-[6%] -bottom-10 w-80 lg:w-[420px] h-auto"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 sm:gap-10 items-center">
            <div className="lg:col-span-6">
              <p className="text-xs sm:text-sm font-bold tracking-[0.14em] uppercase text-[#C24D00] mb-3">
                Connecting Businesses With The Right People
              </p>
              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <span className="font-display text-3xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-[#092B5B] leading-none tracking-tight">
                  Pan-India
                </span>
                <span className="font-display text-lg sm:text-2xl font-bold text-[#1E293B] leading-snug">
                  Workforce &amp; Payroll
                  <br className="hidden sm:inline" /> Solutions
                </span>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-sm sm:text-base text-slate-700 leading-relaxed">
                Captrion Corporation Private Limited is a workforce solutions company committed to
                helping businesses build, manage and strengthen their workforce through
                recruitment, manpower supply, workforce deployment and third-party payroll
                outsourcing.
              </p>

              <div className="flex flex-col sm:flex-row flex-wrap gap-3">
                <Link
                  to="/solutions"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] rounded-full text-xs font-bold tracking-wider uppercase text-white shadow-sm transition-opacity hover:opacity-95 text-center"
                  style={{
                    background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                  }}
                >
                  <span>EXPLORE OUR SOLUTIONS</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
                <Link
                  to="/contact"
                  className="inline-flex items-center justify-center gap-2 px-7 py-3.5 min-h-[44px] rounded-full text-xs font-bold tracking-wider uppercase border border-[#092B5B] text-[#092B5B] bg-white/80 hover:bg-[#092B5B] hover:text-white transition-colors text-center"
                >
                  <span>TALK TO OUR EXPERTS</span>
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. OUR CORE WORKFORCE SOLUTIONS — Clean, simple presentation directly over a rich gradient + Captrion logo shadow backdrop */}
      <section
        className="relative overflow-hidden py-14 sm:py-20 text-white"
        style={{
          background:
            'linear-gradient(125deg, #092B5B 0%, #1266C5 44%, #B84A04 84%, #EA6D1A 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <LogoWatermark
            variant="hero-glow"
            className="absolute -left-16 top-1/2 -translate-y-1/2 w-64 sm:w-96 h-auto opacity-60"
          />
          <LogoWatermark
            variant="hero-glow"
            className="hidden md:block absolute -right-14 -bottom-10 w-80 lg:w-[440px] h-auto opacity-55"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-14">
            <h2 className="font-display text-2xl sm:text-3xl lg:text-[2.15rem] font-bold text-white tracking-tight">
              Our Core Workforce Solutions
            </h2>
            <p className="mt-2.5 text-sm sm:text-base text-white/85">
              Simple, dependable staffing, workforce management, and payroll solutions across India.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-8 sm:gap-y-10">
            {SOLUTIONS.map((sol) => (
              <article
                key={sol.slug}
                className="flex flex-col justify-between pt-4 border-t border-white/25"
              >
                <div>
                  <div className="flex items-center gap-3 mb-2.5">
                    <span className="w-9 h-9 rounded-lg bg-white/15 border border-white/25 text-white flex items-center justify-center shrink-0 shadow-sm">
                      <SolutionIcon name={sol.iconName} className="w-4 h-4" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-white">
                      {sol.title}
                    </h3>
                  </div>
                  <p className="text-sm text-white/85 leading-relaxed">{sol.shortDesc}</p>
                </div>

                <div className="mt-4">
                  <Link
                    to={`/solutions/${sol.slug}`}
                    className="inline-flex items-center gap-1.5 py-1 text-xs font-bold tracking-wider uppercase text-[#FED7AA] hover:text-white transition-colors"
                  >
                    <span>LEARN MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. INDUSTRIES WE SERVE ACROSS INDIA — Elevated spotlight card with Captrion chevron logo shadows below */}
      <section className="relative overflow-hidden py-12 sm:py-20 bg-white">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <LogoWatermark
            variant="light-pastel"
            className="absolute -left-20 bottom-4 w-56 sm:w-80 h-auto"
          />
          <LogoWatermark
            variant="light-pastel"
            className="hidden sm:block absolute -right-12 bottom-0 w-72 lg:w-96 h-auto"
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-7 sm:mb-10">
            <p className="text-xs font-bold tracking-[0.14em] uppercase text-[#C24D00] mb-2">
              Pan-India Sector Coverage
            </p>
            <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#092B5B]">
              Industries We Serve Across India
            </h2>
          </div>

          {/* Interactive Sector Pills — horizontal scroll on mobile, centered grid wrap on tablet/desktop */}
          <div className="flex md:flex-wrap md:justify-center gap-2 mb-7 sm:mb-8 overflow-x-auto pb-2 md:pb-0 -mx-4 px-4 md:mx-0 md:px-0 no-scrollbar">
            {INDUSTRIES.map((ind, idx) => (
              <button
                key={ind.slug}
                type="button"
                onClick={() => setSelectedIndustryIndex(idx)}
                className={`shrink-0 px-4 py-2 min-h-[40px] rounded-full text-xs font-semibold transition-colors cursor-pointer whitespace-nowrap ${
                  selectedIndustryIndex === idx
                    ? 'text-white shadow-sm'
                    : 'bg-[#F3F5F7] text-[#1E293B] hover:bg-[#FFF4EB] hover:text-[#C24D00]'
                }`}
                style={
                  selectedIndustryIndex === idx
                    ? { background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)' }
                    : undefined
                }
              >
                {ind.shortTitle}
              </button>
            ))}
          </div>

          {/* Centered Elevated Card (Picture 2 on Homepage) */}
          <div className="bg-white rounded-2xl shadow-[0_14px_40px_rgba(9,43,91,0.10)] border border-slate-100 overflow-hidden max-w-5xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
              <div className="md:col-span-5 relative h-56 sm:h-72 md:h-auto md:min-h-[340px]">
                <CorporateImage
                  src={featuredIndustry.image}
                  alt={featuredIndustry.imageAlt}
                  className="w-full h-full md:absolute md:inset-0 object-cover"
                />
                {/* Orange-to-Navy divider bar */}
                <div
                  className="md:hidden absolute left-0 right-0 bottom-0 h-1.5"
                  style={{
                    background: 'linear-gradient(90deg, #EA6D1A 0%, #092B5B 100%)',
                  }}
                  aria-hidden="true"
                />
                <div
                  className="hidden md:block absolute top-0 right-0 bottom-0 w-1.5"
                  style={{
                    background: 'linear-gradient(180deg, #EA6D1A 0%, #092B5B 100%)',
                  }}
                  aria-hidden="true"
                />
              </div>

              <div className="md:col-span-7 p-6 sm:p-8 lg:p-10 flex flex-col justify-center">
                <span className="text-xs font-bold tracking-wider uppercase text-[#C24D00]">
                  Industry Sector
                </span>
                <h3 className="font-display text-xl sm:text-2xl font-bold text-[#092B5B] mt-1.5">
                  {featuredIndustry.title}
                </h3>
                <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
                  {featuredIndustry.overview}
                </p>

                <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 text-xs text-slate-600">
                  {featuredIndustry.keyRoles.slice(0, 4).map((role) => (
                    <span key={role}>• {role}</span>
                  ))}
                </div>

                <div className="mt-6 sm:mt-7 flex flex-wrap items-center gap-4">
                  <Link
                    to={`/industries/${featuredIndustry.slug}`}
                    className="inline-flex items-center justify-center gap-2 px-7 py-3 min-h-[44px] rounded-full text-xs font-bold tracking-wider uppercase text-white transition-opacity hover:opacity-95"
                    style={{
                      background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                    }}
                  >
                    <span>READ MORE</span>
                    <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                  </Link>
                  <Link
                    to="/industries"
                    className="py-2 text-xs font-bold tracking-wider uppercase text-[#092B5B] hover:text-[#C24D00]"
                  >
                    View All 10 Industries →
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 5. PRE-FOOTER CTA BANNER — Luminous Blue-to-Orange Gradient + Captrion Double-Chevron Logo Shadows */}
      <section
        className="relative overflow-hidden py-14 sm:py-20"
        style={{
          background:
            'linear-gradient(120deg, #E6F1FC 0%, #FFF2E6 52%, #FFE0C2 100%)',
        }}
      >
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <LogoWatermark
            variant="rich-gradient"
            className="absolute -left-10 sm:left-0 top-1/2 -translate-y-1/2 w-32 sm:w-56 lg:w-72 h-auto opacity-55 sm:opacity-80"
          />
          <LogoWatermark
            variant="rich-gradient"
            className="absolute -right-10 sm:right-0 top-1/2 -translate-y-1/2 w-32 sm:w-56 lg:w-72 h-auto opacity-55 sm:opacity-80 rotate-180"
          />
        </div>

        <div className="relative max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-[#092B5B]">
            Let&apos;s Build Your Workforce Together.
          </h2>
          <p className="mt-3 text-sm sm:text-base text-slate-700 leading-relaxed max-w-xl mx-auto">
            Captrion Corporation consultants can help you plan your manpower supply, recruitment,
            or third-party payroll requirement across India.
          </p>
          <div className="mt-7">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-2.5 px-8 py-3.5 min-h-[44px] rounded-full text-xs sm:text-sm font-bold tracking-wider uppercase text-white shadow-sm transition-opacity hover:opacity-95"
              style={{
                background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
              }}
            >
              <span>GET IN TOUCH</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
