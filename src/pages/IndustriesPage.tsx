import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { INDUSTRIES } from '../data/siteData';
import { CorporateImage } from '../components/CorporateImage';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

export function IndustriesPage() {
  return (
    <div className="bg-[#F3F5F7]">
      <PageMeta
        title="Industries We Serve | Captrion Corporation Private Limited"
        description="Industry-focused manpower supply, recruitment, and payroll solutions across 10 core sectors."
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
            Industries We Serve
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            Sector-aligned staffing, deployment, and payroll governance across 10 core industries.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-8 gap-y-10">
            {INDUSTRIES.map((ind) => (
              <article key={ind.slug} className="group flex flex-col items-center text-center">
                <Link
                  to={`/industries/${ind.slug}`}
                  className="relative w-full aspect-[16/10] rounded-xl overflow-hidden shadow-sm block"
                >
                  <CorporateImage
                    src={ind.image}
                    alt={ind.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-tr from-[#0B4EA2]/40 via-[#1D82C4]/15 to-transparent"
                    aria-hidden="true"
                  />
                </Link>
                <h2 className="mt-4 font-display text-lg font-bold text-[#0B4EA2]">
                  {ind.title}
                </h2>
                <p className="mt-1.5 text-sm text-slate-700 leading-relaxed max-w-xs">
                  {ind.shortDesc}
                </p>
                <Link
                  to={`/industries/${ind.slug}`}
                  className="mt-3 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#C24D00] hover:text-[#8E3600]"
                >
                  <span>READ MORE</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </article>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
