import { COMPANY_INFO } from '../data/siteData';
import { PageMeta } from '../components/PageMeta';

interface LegalPageProps {
  mode: 'privacy' | 'terms';
}

export function LegalPage({ mode }: LegalPageProps) {
  const isPrivacy = mode === 'privacy';

  return (
    <div className="py-16 sm:py-20 bg-white">
      <PageMeta
        title={
          isPrivacy
            ? `Privacy Policy | ${COMPANY_INFO.legalName}`
            : `Terms & Conditions | ${COMPANY_INFO.legalName}`
        }
        description={
          isPrivacy
            ? `Privacy Policy governing client enquiry and candidate resume data submitted to ${COMPANY_INFO.legalName}.`
            : `Terms and Conditions for using the ${COMPANY_INFO.legalName} website (${COMPANY_INFO.domain}).`
        }
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <p className="text-xs font-semibold tracking-wider text-[#1266C5] uppercase mb-2">
          Corporate Legal Notice
        </p>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-[#092B5B]">
          {isPrivacy ? 'Privacy Policy' : 'Terms & Conditions'}
        </h1>
        <p className="mt-2 text-sm text-slate-500">
          {COMPANY_INFO.legalName} · {COMPANY_INFO.domain}
        </p>

        <div className="mt-8 space-y-6 text-sm sm:text-base text-slate-700 leading-relaxed">
          {isPrivacy ? (
            <>
              <p>
                {COMPANY_INFO.legalName} (&ldquo;Captrion Corporation&rdquo;) respects the privacy
                of business clients, website visitors, and job applicants. This policy explains how
                information submitted through {COMPANY_INFO.domain} is collected and used.
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                1. Information We Collect
              </h2>
              <p>
                When you submit a workforce enquiry or career application, we collect the contact,
                company, and professional details you provide—including uploaded resume files in
                PDF, DOC, or DOCX format.
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                2. Purpose of Processing
              </h2>
              <p>
                Client enquiry data is used strictly to evaluate staffing, manpower supply, and
                third-party payroll requests and respond to your organization. Candidate data and
                resumes are used solely for recruitment evaluation and potential placement aligned
                with your skills.
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                3. Data Protection &amp; Contact
              </h2>
              <p>
                We apply strict access controls and file validation safeguards to submitted records
                and do not sell personal information to third parties. For privacy requests or data
                updates, contact us at{' '}
                <a href={`mailto:${COMPANY_INFO.email}`} className="text-[#1266C5] underline">
                  {COMPANY_INFO.email}
                </a>{' '}
                or call {COMPANY_INFO.phoneDisplay}.
              </p>
            </>
          ) : (
            <>
              <p>
                By accessing or using {COMPANY_INFO.domain}, you agree to these Terms &amp;
                Conditions governing the corporate website of {COMPANY_INFO.legalName}.
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                1. Informational Scope &amp; Service Agreements
              </h2>
              <p>
                Content on this website outlines our manpower supply, recruitment, contract
                staffing, workforce management, third-party payroll, and HR compliance support
                capabilities. Commercial engagements, SLAs, and statutory obligations are governed
                exclusively by signed master service agreements between Captrion Corporation and
                respective client organizations.
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                2. Recruitment Integrity Notice
              </h2>
              <p>
                {COMPANY_INFO.legalName} does not charge candidates any fees for job placement or
                interviews. All official communication originates from verified company channels (
                {COMPANY_INFO.email} / {COMPANY_INFO.phoneDisplay}).
              </p>
              <h2 className="font-display text-xl font-bold text-[#092B5B] pt-2">
                3. Governing Law
              </h2>
              <p>
                These terms are governed by the laws of India, with jurisdiction in Uttar Pradesh.
              </p>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
