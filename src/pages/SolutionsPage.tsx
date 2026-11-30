import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';
import { SOLUTIONS } from '../data/siteData';
import { CorporateImage } from '../components/CorporateImage';
import { SolutionIcon } from '../components/SolutionIcon';
import { LogoWatermark } from '../components/LogoWatermark';
import { PageMeta } from '../components/PageMeta';

export function SolutionsPage() {
  return (
    <div className="bg-[#F3F5F7]">
      <PageMeta
        title="Our Solutions | Captrion Corporation Private Limited"
        description="Explore Captrion Corporation's manpower supply, recruitment, contract staffing, third-party payroll, workforce management, and HR compliance solutions."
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
            Our Workforce Solutions
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            Structured staffing, manpower deployment, and payroll outsourcing built for business
            agility.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-x-6 sm:gap-x-8 gap-y-10 sm:gap-y-12">
            {SOLUTIONS.map((sol) => (
              <article key={sol.slug} className="group flex flex-col items-center text-center">
                <Link
                  to={`/solutions/${sol.slug}`}
                  className="relative w-full aspect-[16/10] rounded-xl overflow-hidden shadow-sm block"
                >
                  <CorporateImage
                    src={sol.image}
                    alt={sol.imageAlt}
                    className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                  />
                  <div
                    className="absolute inset-0 bg-gradient-to-tr from-[#0B4EA2]/40 via-[#1D82C4]/15 to-transparent"
                    aria-hidden="true"
                  />
                </Link>
                <div className="mt-5 flex items-center justify-center gap-2.5">
                  <span className="w-8 h-8 rounded-lg bg-[#E6F0FA] text-[#0B4EA2] flex items-center justify-center shrink-0">
                    <SolutionIcon name={sol.iconName} className="w-4 h-4" />
                  </span>
                  <h2 className="font-display text-xl font-bold text-[#0B4EA2]">
                    {sol.title}
                  </h2>
                </div>
                <p className="mt-2.5 text-sm text-slate-700 leading-relaxed max-w-xs">
                  {sol.shortDesc}
                </p>
                <Link
                  to={`/solutions/${sol.slug}`}
                  className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-wider uppercase text-[#C24D00] hover:text-[#8E3600]"
                >
                  <span>LEARN MORE</span>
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
