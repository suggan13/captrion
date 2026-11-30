import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ChevronDown, Globe, Menu, X } from 'lucide-react';
import { BrandLogo } from './BrandLogo';
import { INDUSTRIES, SOLUTIONS } from '../data/siteData';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<'solutions' | 'industries' | null>(null);
  const [mobileAccordion, setMobileAccordion] = useState<'solutions' | 'industries' | null>(null);
  const headerRef = useRef<HTMLElement>(null);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
    setOpenDropdown(null);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (headerRef.current && !headerRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    };
    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpenDropdown(null);
        setMobileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    document.addEventListener('keydown', handleKey);
    return () => {
      document.removeEventListener('mousedown', handleOutside);
      document.removeEventListener('keydown', handleKey);
    };
  }, []);

  const isActive = (path: string) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 w-full bg-white border-b border-slate-200"
    >
      {/* Top subtle utility strip (Desktop lg+) */}
      <div className="hidden lg:block border-b border-slate-100 bg-white">
        <div className="max-w-7xl mx-auto px-6 lg:px-8 h-9 flex items-center justify-end gap-2.5 text-xs text-slate-600">
          <Link
            to="/careers"
            className="px-3 py-1 rounded-full border border-slate-300 hover:border-[#C24D00] hover:text-[#C24D00] transition-colors whitespace-nowrap"
          >
            Careers
          </Link>
          <Link
            to="/contact"
            className="px-3 py-1 rounded-full border border-slate-300 hover:border-[#C24D00] hover:text-[#C24D00] transition-colors whitespace-nowrap"
          >
            Contact Us
          </Link>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full border border-slate-300 text-slate-700 whitespace-nowrap">
            <Globe className="w-3.5 h-3.5 text-[#092B5B]" aria-hidden="true" />
            <span>India (English)</span>
          </span>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-3 sm:gap-6 h-16 sm:h-[68px]">
          <Link
            to="/"
            aria-label="Captrion Corporation Private Limited Home"
            className="shrink-0 min-w-0"
          >
            <BrandLogo />
          </Link>

          <nav
            aria-label="Primary navigation"
            className="hidden lg:flex items-center lg:gap-5 xl:gap-7 text-[14px] xl:text-[15px] font-semibold text-[#1E293B]"
          >
            <Link
              to="/"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#C24D00] ${
                isActive('/') ? 'text-[#C24D00]' : ''
              }`}
            >
              Home
            </Link>

            {/* Our Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('solutions')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'solutions'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'solutions' ? null : 'solutions'))
                }
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#C24D00] cursor-pointer ${
                  isActive('/solutions') ? 'text-[#C24D00]' : ''
                }`}
              >
                <span>Our Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openDropdown === 'solutions' ? 'rotate-180 text-[#C24D00]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'solutions' && (
                <div className="absolute left-0 top-full pt-2 w-[310px] max-w-[calc(100vw-2rem)] z-50">
                  <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-2">
                    <Link
                      to="/solutions"
                      className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#C24D00] border-b border-slate-100 mb-1"
                    >
                      View All Solutions
                    </Link>
                    {SOLUTIONS.map((sol) => (
                      <Link
                        key={sol.slug}
                        to={`/solutions/${sol.slug}`}
                        className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#FFF5ED] hover:text-[#C24D00] transition-colors"
                      >
                        {sol.title}
                      </Link>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Industries We Serve Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => setOpenDropdown('industries')}
              onMouseLeave={() => setOpenDropdown(null)}
            >
              <button
                type="button"
                aria-expanded={openDropdown === 'industries'}
                onClick={() =>
                  setOpenDropdown((prev) => (prev === 'industries' ? null : 'industries'))
                }
                className={`inline-flex items-center gap-1 whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#C24D00] cursor-pointer ${
                  isActive('/industries') ? 'text-[#C24D00]' : ''
                }`}
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-150 ${
                    openDropdown === 'industries' ? 'rotate-180 text-[#C24D00]' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              {openDropdown === 'industries' && (
                <div className="absolute right-0 xl:left-1/2 xl:right-auto xl:-translate-x-1/2 top-full pt-2 w-[480px] max-w-[calc(100vw-2rem)] z-50">
                  <div className="bg-white border border-slate-200 rounded-xl shadow-xl p-3">
                    <Link
                      to="/industries"
                      className="block px-3 py-2 text-xs font-bold uppercase tracking-wider text-[#C24D00] border-b border-slate-100 mb-1.5"
                    >
                      Explore All 10 Industries
                    </Link>
                    <div className="grid grid-cols-2 gap-1">
                      {INDUSTRIES.map((ind) => (
                        <Link
                          key={ind.slug}
                          to={`/industries/${ind.slug}`}
                          className="block px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#FFF5ED] hover:text-[#C24D00] transition-colors"
                        >
                          {ind.title}
                        </Link>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            <Link
              to="/why-captrion"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#C24D00] ${
                isActive('/why-captrion') ? 'text-[#C24D00]' : ''
              }`}
            >
              Why Captrion
            </Link>

            <Link
              to="/about"
              className={`whitespace-nowrap shrink-0 py-2 transition-colors hover:text-[#C24D00] ${
                isActive('/about') ? 'text-[#C24D00]' : ''
              }`}
            >
              About Us
            </Link>

            <Link
              to="/contact"
              className="whitespace-nowrap shrink-0 px-5 py-2.5 rounded-full text-xs font-bold tracking-wider uppercase text-white transition-opacity hover:opacity-95"
              style={{
                background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
              }}
            >
              Request Solution
            </Link>
          </nav>

          <button
            type="button"
            aria-label={mobileOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="lg:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-[#1E293B] hover:bg-slate-50 shrink-0 cursor-pointer"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile & Tablet Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-slate-200 bg-white max-h-[calc(100dvh-4rem)] overflow-y-auto overscroll-contain shadow-lg">
          <nav aria-label="Mobile navigation" className="px-4 sm:px-6 py-4 space-y-1">
            <Link
              to="/"
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold ${
                isActive('/') ? 'text-[#C24D00] bg-[#FFF5ED]' : 'text-[#1E293B]'
              }`}
            >
              Home
            </Link>
            <Link
              to="/about"
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold ${
                isActive('/about') ? 'text-[#C24D00] bg-[#FFF5ED]' : 'text-[#1E293B]'
              }`}
            >
              About Us
            </Link>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'solutions'}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'solutions' ? null : 'solutions'))
                }
                className="w-full flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-[#1E293B] cursor-pointer"
              >
                <span>Our Solutions</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'solutions' ? 'rotate-180 text-[#C24D00]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'solutions' && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    to="/solutions"
                    className="flex items-center min-h-[40px] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#C24D00]"
                  >
                    All Solutions
                  </Link>
                  {SOLUTIONS.map((sol) => (
                    <Link
                      key={sol.slug}
                      to={`/solutions/${sol.slug}`}
                      className="flex items-center min-h-[40px] px-3 py-1.5 text-sm text-slate-600 hover:text-[#C24D00]"
                    >
                      {sol.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <div>
              <button
                type="button"
                aria-expanded={mobileAccordion === 'industries'}
                onClick={() =>
                  setMobileAccordion((prev) => (prev === 'industries' ? null : 'industries'))
                }
                className="w-full flex items-center justify-between min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold text-[#1E293B] cursor-pointer"
              >
                <span>Industries</span>
                <ChevronDown
                  className={`w-4 h-4 transition-transform ${
                    mobileAccordion === 'industries' ? 'rotate-180 text-[#C24D00]' : ''
                  }`}
                />
              </button>
              {mobileAccordion === 'industries' && (
                <div className="pl-4 pb-2 space-y-1">
                  <Link
                    to="/industries"
                    className="flex items-center min-h-[40px] px-3 py-1.5 text-xs font-bold uppercase tracking-wider text-[#C24D00]"
                  >
                    All 10 Industries
                  </Link>
                  {INDUSTRIES.map((ind) => (
                    <Link
                      key={ind.slug}
                      to={`/industries/${ind.slug}`}
                      className="flex items-center min-h-[40px] px-3 py-1.5 text-sm text-slate-600 hover:text-[#C24D00]"
                    >
                      {ind.title}
                    </Link>
                  ))}
                </div>
              )}
            </div>

            <Link
              to="/why-captrion"
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold ${
                isActive('/why-captrion') ? 'text-[#C24D00] bg-[#FFF5ED]' : 'text-[#1E293B]'
              }`}
            >
              Why Captrion
            </Link>
            <Link
              to="/careers"
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold ${
                isActive('/careers') ? 'text-[#C24D00] bg-[#FFF5ED]' : 'text-[#1E293B]'
              }`}
            >
              Careers
            </Link>
            <Link
              to="/contact"
              className={`flex items-center min-h-[44px] px-3 py-2 rounded-lg text-sm font-semibold ${
                isActive('/contact') ? 'text-[#C24D00] bg-[#FFF5ED]' : 'text-[#1E293B]'
              }`}
            >
              Contact Us
            </Link>

            <div className="pt-3 pb-2">
              <Link
                to="/contact"
                className="flex items-center justify-center min-h-[46px] text-center py-3 rounded-full text-xs font-bold uppercase tracking-wider text-white"
                style={{
                  background: 'linear-gradient(90deg, #C24D00 0%, #EA6D1A 100%)',
                }}
              >
                Request a Workforce Solution
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
