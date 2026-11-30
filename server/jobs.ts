export interface JobOpening {
  id: string;
  title: string;
  department: string;
  location: string;
  employmentType: string;
  experience: string;
  summary: string;
  responsibilities: string[];
}

/** Edit this list to add, change, or remove openings shown on the Careers page. */
export const JOB_OPENINGS: JobOpening[] = [
  {
    id: 'CAP-HR-01',
    title: 'Senior Talent Acquisition Executive',
    department: 'Recruitment & Staffing',
    location: 'Noida Sector 62, UP',
    employmentType: 'Full-Time',
    experience: '3–6 Years',
    summary:
      'Lead end-to-end bulk and specialized hiring mandates across Manufacturing, Logistics, and ITES client accounts.',
    responsibilities: [
      'Manage full-cycle sourcing, screening, and client interview coordination',
      'Build regional talent pipelines for industrial and corporate roles',
      'Maintain turnaround SLAs and structured candidate tracker reporting',
    ],
  },
  {
    id: 'CAP-PAY-02',
    title: 'Payroll & Statutory Compliance Specialist',
    department: 'Payroll & Compliance',
    location: 'Meerut, Uttar Pradesh',
    employmentType: 'Full-Time',
    experience: '2–5 Years',
    summary:
      'Oversee third-party payroll cycles, monthly attendance reconciliation, and statutory EPF/ESIC documentation.',
    responsibilities: [
      'Process multi-client monthly payroll registers accurately and on schedule',
      'Coordinate EPF, ESIC, PT, and statutory return filings with audit readiness',
      'Resolve associate salary and onboarding documentation queries',
    ],
  },
  {
    id: 'CAP-OPS-03',
    title: 'Client Workforce Operations Coordinator',
    department: 'Workforce Management',
    location: 'Delhi NCR / Noida',
    employmentType: 'Full-Time',
    experience: '2–4 Years',
    summary:
      'Serve as the dedicated single-point coordinator for deployed client teams across warehousing and industrial sites.',
    responsibilities: [
      'Coordinate shift rosters, attendance logs, and site onboarding',
      'Conduct regular client review check-ins and workforce replacement planning',
      'Ensure smooth employee lifecycle communication and retention support',
    ],
  },
  {
    id: 'CAP-BD-04',
    title: 'Enterprise Business Development Manager',
    department: 'Client Partnerships',
    location: 'Noida / Pan-India Travel',
    employmentType: 'Full-Time',
    experience: '4–8 Years',
    summary:
      'Partner with enterprise HR and plant operations leaders to structure scalable manpower and payroll engagements.',
    responsibilities: [
      'Develop enterprise accounts across Manufacturing, BFSI, FMCG, and Logistics',
      'Prepare tailored commercial proposals for staffing and payroll outsourcing',
      'Collaborate with delivery teams during client onboarding transitions',
    ],
  },
  {
    id: 'CAP-IT-05',
    title: 'IT Recruiter – Technical & Enterprise Hiring',
    department: 'IT & ITES Staffing',
    location: 'Noida Sector 62 / Hybrid',
    employmentType: 'Full-Time',
    experience: '2–5 Years',
    summary:
      'Source and evaluate software developers, QA engineers, cloud specialists, and IT support personnel for contract and permanent roles.',
    responsibilities: [
      'Screen technical profiles across Java, React, Cloud, Data, and ERP stacks',
      'Coordinate contract-to-hire and project staffing deployments',
      'Partner with client engineering managers on skill calibration',
    ],
  },
  {
    id: 'CAP-SITE-06',
    title: 'Industrial Manpower Mobilization Officer',
    department: 'Manpower Supply',
    location: 'Meerut & Western UP Corridor',
    employmentType: 'Full-Time',
    experience: '1–4 Years',
    summary:
      'Coordinate local sourcing drives, trade verification, and documentation for skilled and semi-skilled plant workforces.',
    responsibilities: [
      'Organize regional mobilization and technical trade screening camps',
      'Verify KYC, medical fitness, and statutory joining documentation',
      'Support zero-delay shift readiness for manufacturing facilities',
    ],
  },
];
