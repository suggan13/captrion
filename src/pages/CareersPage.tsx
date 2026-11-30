import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import {
  Briefcase,
  MapPin,
  Clock,
  Upload,
  FileText,
  CheckCircle2,
  AlertCircle,
  ArrowRight,
  X,
} from 'lucide-react';
import { PageMeta } from '../components/PageMeta';
import { LogoWatermark } from '../components/LogoWatermark';
import { COMPANY_INFO } from '../data/siteData';

interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
}

export function CareersPage() {
  const [jobs, setJobs] = useState<JobOpening[]>([]);
  const [loadingJobs, setLoadingJobs] = useState(true);
  const [selectedDept, setSelectedDept] = useState('All');

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('');
  const [roleApplied, setRoleApplied] = useState('');
  const [experienceYears, setExperienceYears] = useState('');
  const [currentCompany, setCurrentCompany] = useState('');
  const [noticePeriod, setNoticePeriod] = useState('Immediate');
  const [coverNote, setCoverNote] = useState('');
  const [resumeFile, setResumeFile] = useState<File | null>(null);

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);
  const [serverError, setServerError] = useState('');
  const [applicationResult, setApplicationResult] = useState<{
    applicationId: string;
    resumeFileName: string;
  } | null>(null);

  const formRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    let active = true;
    fetch('/api/jobs')
      .then((res) => res.json())
      .then((data) => {
        if (active && Array.isArray(data.jobs)) {
          setJobs(data.jobs);
        }
      })
      .catch(() => {})
      .finally(() => {
        if (active) setLoadingJobs(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const departments = ['All', ...Array.from(new Set(jobs.map((j) => j.department)))];
  const visibleJobs =
    selectedDept === 'All' ? jobs : jobs.filter((j) => j.department === selectedDept);

  const handleApplyClick = (jobTitle: string) => {
    setRoleApplied(jobTitle);
    setApplicationResult(null);
    formRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0] || null;
    if (!file) {
      setResumeFile(null);
      return;
    }
    const ext = file.name.split('.').pop()?.toLowerCase() || '';
    if (!['pdf', 'doc', 'docx'].includes(ext)) {
      setErrors((prev) => ({ ...prev, resume: 'Upload PDF, DOC, or DOCX only.' }));
      setResumeFile(null);
      return;
    }
    if (file.size > 5 * 1024 * 1024) {
      setErrors((prev) => ({ ...prev, resume: 'Max file size is 5 MB.' }));
      setResumeFile(null);
      return;
    }
    setErrors((prev) => {
      const next = { ...prev };
      delete next.resume;
      return next;
    });
    setResumeFile(file);
  };

  const validate = (): boolean => {
    const nextErrors: Record<string, string> = {};
    if (fullName.trim().length < 2) nextErrors.fullName = 'Enter your full name.';
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      nextErrors.email = 'Enter a valid email address.';
    }
    const digits = phone.replace(/[\s+\-()]/g, '');
    if (!/^\d{8,15}$/.test(digits)) {
      nextErrors.phone = 'Enter a valid phone number.';
    }
    if (!city.trim()) nextErrors.city = 'Enter your city.';
    if (!roleApplied.trim()) nextErrors.roleApplied = 'Select or enter a role.';
    if (!resumeFile) nextErrors.resume = 'Attach your resume (PDF, DOC, or DOCX).';

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerError('');
    if (!validate() || !resumeFile) return;

    setSubmitting(true);
    try {
      const formData = new FormData();
      formData.append('fullName', fullName);
      formData.append('email', email);
      formData.append('phone', phone);
      formData.append('city', city);
      formData.append('roleApplied', roleApplied);
      formData.append('experienceYears', experienceYears);
      formData.append('currentCompany', currentCompany);
      formData.append('noticePeriod', noticePeriod);
      formData.append('coverNote', coverNote);
      formData.append('resume', resumeFile);

      const response = await fetch('/api/careers/apply', { method: 'POST', body: formData });
      const data = await response.json();
      if (!response.ok || !data.success) {
        if (data.errors) setErrors(data.errors);
        setServerError(data.message || 'Unable to submit application.');
        return;
      }
      setApplicationResult({
        applicationId: data.applicationId,
        resumeFileName: data.resumeFileName,
      });
    } catch {
      setServerError(`Network error. Email your resume to ${COMPANY_INFO.email}.`);
    } finally {
      setSubmitting(false);
    }
  };

  const handleReset = () => {
    setApplicationResult(null);
    setFullName('');
    setEmail('');
    setPhone('');
    setCity('');
    setRoleApplied('');
    setExperienceYears('');
    setCurrentCompany('');
    setNoticePeriod('Immediate');
    setCoverNote('');
    setResumeFile(null);
    if (fileInputRef.current) fileInputRef.current.value = '';
    setErrors({});
    setServerError('');
  };

  return (
    <div className="bg-white">
      <PageMeta
        title="Careers | Captrion Corporation Private Limited"
        description="Build Your Career With Captrion. Browse current openings and upload your resume."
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
            Build Your Career With Captrion.
          </h1>
          <p className="mt-3 text-sm sm:text-base text-white/90 max-w-2xl">
            Explore current openings and submit your resume to our talent acquisition team.
          </p>
        </div>
      </section>

      <section className="py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-6 space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h2 className="font-display text-xl font-bold text-[#1E293B]">
                Current Openings
              </h2>
              <div className="flex flex-wrap gap-1.5">
                {departments.map((dept) => (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`px-3 py-1.5 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                      selectedDept === dept
                        ? 'bg-[#0B4EA2] text-white'
                        : 'bg-[#EAF4FB] text-[#0B4EA2] hover:bg-[#d8e9fa]'
                    }`}
                  >
                    {dept}
                  </button>
                ))}
              </div>
            </div>

            {loadingJobs ? (
              <div className="space-y-3">
                {[1, 2, 3].map((n) => (
                  <div key={n} className="h-28 rounded-xl bg-slate-100 animate-pulse" />
                ))}
              </div>
            ) : (
              <div className="space-y-4">
                {visibleJobs.map((job) => (
                  <article
                    key={job.id}
                    className="p-5 rounded-xl border border-slate-200 bg-white shadow-sm hover:border-[#0B4EA2]/40 transition-colors"
                  >
                    <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3 sm:gap-4">
                      <div>
                        <div className="text-xs font-semibold text-[#0B4EA2]">
                          {job.department} · <span className="tabular-nums">{job.id}</span>
                        </div>
                        <h3 className="font-display text-base font-bold text-[#1E293B] mt-0.5">
                          {job.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => handleApplyClick(job.title)}
                        className="inline-flex items-center justify-center gap-1 px-4 py-2 min-h-[40px] rounded-full text-xs font-bold uppercase tracking-wider bg-[#C24D00] hover:bg-[#A33F00] text-white transition-colors shrink-0 self-start cursor-pointer"
                      >
                        <span>Apply</span>
                        <ArrowRight className="w-3.5 h-3.5" />
                      </button>
                    </div>
                    <p className="mt-2 text-xs text-slate-600 leading-relaxed">{job.summary}</p>
                    <div className="mt-3 flex flex-wrap gap-4 text-xs text-slate-500">
                      <span className="inline-flex items-center gap-1">
                        <MapPin className="w-3.5 h-3.5 text-[#0B4EA2]" />
                        {job.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Briefcase className="w-3.5 h-3.5 text-[#0B4EA2]" />
                        {job.employmentType}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <Clock className="w-3.5 h-3.5 text-[#0B4EA2]" />
                        {job.experience}
                      </span>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div
            ref={formRef}
            className="lg:col-span-6 scroll-mt-24 bg-[#F3F5F7] rounded-2xl border border-slate-200 p-5 sm:p-8"
          >
            <h2 className="font-display text-xl font-bold text-[#1E293B]">
              Candidate Application &amp; Resume Upload
            </h2>
            <p className="mt-1 text-xs text-slate-600 mb-6">
              Select a role on the left or enter your preferred position below.
            </p>

            {applicationResult ? (
              <div className="bg-white rounded-xl p-7 text-center border border-slate-200">
                <CheckCircle2 className="w-10 h-10 text-[#0B4EA2] mx-auto mb-3" />
                <h3 className="font-display text-lg font-bold text-[#1E293B]">
                  Application Submitted
                </h3>
                <p className="mt-2 text-xs text-slate-600">
                  Resume ({applicationResult.resumeFileName}) received for {roleApplied}.
                </p>
                <div className="mt-4 py-2 px-3 rounded-lg bg-[#EAF4FB] text-xs font-mono font-bold text-[#0B4EA2] inline-block tabular-nums">
                  ID: {applicationResult.applicationId}
                </div>
                <div className="mt-5">
                  <button
                    type="button"
                    onClick={handleReset}
                    className="px-6 py-2.5 rounded-full text-xs font-bold uppercase tracking-wider bg-[#C24D00] text-white cursor-pointer"
                  >
                    Submit Another Application
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4">
                {serverError && (
                  <div className="flex items-start gap-2 p-3 rounded-lg bg-red-50 border border-red-200 text-red-800 text-xs">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{serverError}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="c-name" className="block text-xs font-semibold mb-1">
                      Full Name *
                    </label>
                    <input
                      id="c-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                    {errors.fullName && (
                      <p className="mt-1 text-xs text-red-600">{errors.fullName}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-email" className="block text-xs font-semibold mb-1">
                      Email *
                    </label>
                    <input
                      id="c-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                    {errors.email && <p className="mt-1 text-xs text-red-600">{errors.email}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="c-phone" className="block text-xs font-semibold mb-1">
                      Phone Number *
                    </label>
                    <input
                      id="c-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                    {errors.phone && <p className="mt-1 text-xs text-red-600">{errors.phone}</p>}
                  </div>
                  <div>
                    <label htmlFor="c-city" className="block text-xs font-semibold mb-1">
                      City *
                    </label>
                    <input
                      id="c-city"
                      type="text"
                      value={city}
                      onChange={(e) => setCity(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                    {errors.city && <p className="mt-1 text-xs text-red-600">{errors.city}</p>}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="c-role" className="block text-xs font-semibold mb-1">
                      Role Applied For *
                    </label>
                    <input
                      id="c-role"
                      type="text"
                      list="roles-list"
                      value={roleApplied}
                      onChange={(e) => setRoleApplied(e.target.value)}
                      placeholder="Select or enter role"
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                    <datalist id="roles-list">
                      {jobs.map((j) => (
                        <option key={j.id} value={j.title} />
                      ))}
                    </datalist>
                    {errors.roleApplied && (
                      <p className="mt-1 text-xs text-red-600">{errors.roleApplied}</p>
                    )}
                  </div>
                  <div>
                    <label htmlFor="c-exp" className="block text-xs font-semibold mb-1">
                      Experience
                    </label>
                    <select
                      id="c-exp"
                      value={experienceYears}
                      onChange={(e) => setExperienceYears(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    >
                      <option value="">Select</option>
                      <option value="0–1 Year">0–1 Year</option>
                      <option value="1–3 Years">1–3 Years</option>
                      <option value="3–5 Years">3–5 Years</option>
                      <option value="5+ Years">5+ Years</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                  <div>
                    <label htmlFor="c-company" className="block text-xs font-semibold mb-1">
                      Current Organization
                    </label>
                    <input
                      id="c-company"
                      type="text"
                      value={currentCompany}
                      onChange={(e) => setCurrentCompany(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    />
                  </div>
                  <div>
                    <label htmlFor="c-notice" className="block text-xs font-semibold mb-1">
                      Notice Period
                    </label>
                    <select
                      id="c-notice"
                      value={noticePeriod}
                      onChange={(e) => setNoticePeriod(e.target.value)}
                      className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                    >
                      <option value="Immediate">Immediate</option>
                      <option value="15 Days">15 Days</option>
                      <option value="30 Days">30 Days</option>
                      <option value="60+ Days">60+ Days</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="c-resume" className="block text-xs font-semibold mb-1">
                    Upload Resume (PDF, DOC, DOCX · Max 5 MB) *
                  </label>
                  <div className="rounded-lg border-2 border-dashed border-slate-300 bg-white p-4 text-center">
                    <input
                      ref={fileInputRef}
                      id="c-resume"
                      type="file"
                      accept=".pdf,.doc,.docx"
                      onChange={handleFileChange}
                      className="sr-only"
                    />
                    {resumeFile ? (
                      <div className="flex items-center justify-between gap-2 text-left">
                        <div className="flex items-center gap-2 min-w-0">
                          <FileText className="w-4 h-4 text-[#0B4EA2] shrink-0" />
                          <span className="text-xs font-semibold truncate">{resumeFile.name}</span>
                        </div>
                        <button
                          type="button"
                          onClick={() => {
                            setResumeFile(null);
                            if (fileInputRef.current) fileInputRef.current.value = '';
                          }}
                          className="text-slate-500 hover:text-red-600 cursor-pointer"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <label
                        htmlFor="c-resume"
                        className="cursor-pointer inline-flex items-center gap-2 text-xs font-semibold text-[#0B4EA2]"
                      >
                        <Upload className="w-4 h-4" />
                        <span>Choose Resume File</span>
                      </label>
                    )}
                  </div>
                  {errors.resume && <p className="mt-1 text-xs text-red-600">{errors.resume}</p>}
                </div>

                <div>
                  <label htmlFor="c-note" className="block text-xs font-semibold mb-1">
                    Brief Summary / Skills
                  </label>
                  <textarea
                    id="c-note"
                    rows={2}
                    value={coverNote}
                    onChange={(e) => setCoverNote(e.target.value)}
                    className="w-full px-3 py-2 text-sm rounded-lg border border-slate-300 bg-white outline-none focus:border-[#0B4EA2]"
                  />
                </div>

                <button
                  type="submit"
                  disabled={submitting}
                  className="w-full py-3.5 rounded-full text-xs font-bold tracking-wider uppercase text-white bg-[#C24D00] hover:bg-[#A33F00] disabled:opacity-60 transition-colors cursor-pointer"
                >
                  {submitting ? 'Submitting...' : 'SUBMIT APPLICATION'}
                </button>
              </form>
            )}
          </div>
        </div>
      </section>
    </div>
  );
}
