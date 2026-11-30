import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { PageMeta } from '../components/PageMeta';

export function NotFoundPage() {
  // Tell search engines not to index unknown URLs (the server still returns the SPA shell).
  useEffect(() => {
    const meta = document.createElement('meta');
    meta.name = 'robots';
    meta.content = 'noindex';
    document.head.appendChild(meta);
    return () => meta.remove();
  }, []);

  return (
    <section className="min-h-[60vh] flex items-center justify-center px-4 py-20">
      <PageMeta
        title="Page Not Found | Captrion Corporation Private Limited"
        description="The page you are looking for could not be found."
      />
      <div className="text-center max-w-lg">
        <p className="text-sm font-bold tracking-wider uppercase text-[#C24D00]">Error 404</p>
        <h1 className="mt-3 text-3xl sm:text-4xl font-bold text-[#092B5B]">Page not found</h1>
        <p className="mt-4 text-slate-600">
          The page you&apos;re looking for may have moved or no longer exists.
        </p>
        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="px-6 py-3 rounded-lg bg-[#092B5B] text-white font-semibold hover:bg-[#1266C5] transition-colors"
          >
            Back to Home
          </Link>
          <Link
            to="/contact"
            className="px-6 py-3 rounded-lg border border-slate-300 text-[#092B5B] font-semibold hover:border-[#1266C5] transition-colors"
          >
            Contact Us
          </Link>
        </div>
      </div>
    </section>
  );
}
