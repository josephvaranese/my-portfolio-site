// All editable copy and contact details live here.
// Content follows the 360 Research Partners design system README and the
// "PI Affiliation & Strategic Partnership Proposal" deck.
// Items marked TODO are placeholders: confirm them before launch. Never invent figures.

export const site = {
  name: '360 Research Partners',
  tagline: 'Strong clinical leadership, professional research operations.',
  description:
    '360 Research Partners is a Site Management Organization (SMO) that supports and develops clinical research operations through strategic partnerships with qualified Principal Investigators and clinical research sites.',
  vision:
    'Combine strong clinical leadership with professional research operations to create a sustainable and scalable clinical research partnership.',
  contact: {
    email: 'info@360researchpartners.com', // TODO: confirm address
    phone: '', // TODO: add main phone, e.g. '+1 (555) 000-0000'
    location: '[City, State]', // TODO: add city and state
    hours: 'Monday to Friday, 9 AM to 5 PM', // TODO: confirm hours and time zone
  },
  linkedin: '', // TODO: add LinkedIn URL if available
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#investigators', label: 'For investigators' },
  { href: '#studies', label: 'Study areas' },
  { href: '#contact', label: 'Contact' },
];

// Lifecycle from the "About" slide.
export const lifecycle = [
  'Study identification',
  'Site feasibility',
  'Study activation',
  'Patient recruitment',
  'Ongoing study management',
  'Closeout',
];

// Core objectives slide.
export const objectives = [
  'Expand access to clinical research opportunities.',
  'Establish and strengthen relationships with pharmaceutical sponsors and CROs.',
  'Provide comprehensive clinical trial operational management.',
  'Improve site efficiency, organization and performance.',
  'Support patient recruitment, engagement and retention.',
  'Develop long-term relationships with qualified investigators.',
  'Build a scalable network of clinical research professionals and affiliated investigators.',
];

// "Five areas of operational management" slide.
export const services = [
  {
    key: 'A',
    title: 'Business development and study acquisition',
    items: [
      'Trials aligned with the investigator’s specialty',
      'Sponsor and CRO relationships',
      'Feasibility and site selection',
      'Budgets and contract negotiations',
    ],
  },
  {
    key: 'B',
    title: 'Regulatory and study start-up',
    items: [
      'Regulatory documents and submissions',
      'IRB communications and approvals',
      'Start-up checklists and timelines',
      'Site initiation activities',
    ],
  },
  {
    key: 'C',
    title: 'Clinical trial operations',
    items: [
      'Coordination and operational oversight',
      'Study visits, schedules and tracking',
      'Sponsor, CRO and monitor communication',
      'Protocol adherence and GCP',
    ],
  },
  {
    key: 'D',
    title: 'Patient recruitment and retention',
    items: [
      'Recruitment strategies with the investigator',
      'Prescreening workflows',
      'Scheduling and follow-up',
      'Engagement and retention',
    ],
  },
  {
    key: 'E',
    title: 'Administrative and financial management',
    items: [
      'Budgets and financial documentation',
      'Expense and cost tracking',
      'Sponsor invoicing and payments',
      'Operational and financial reporting',
    ],
  },
];

// "Who does what, phase by phase" slide.
export const phases = [
  { phase: 'Study identification', us: 'Identify opportunities', pi: 'Evaluate interest' },
  { phase: 'Feasibility', us: 'Coordinate feasibility', pi: 'Provide clinical input' },
  { phase: 'Contracting', us: 'Coordinate budget and contract process', pi: 'Review and execute as applicable' },
  { phase: 'Study activation', us: 'Manage start-up activities', pi: 'Complete investigator requirements' },
  { phase: 'Recruitment', us: 'Coordinate recruitment operations', pi: 'Oversee medical eligibility' },
  { phase: 'Study conduct', us: 'Manage daily operations', pi: 'Provide medical oversight' },
  { phase: 'Closeout', us: 'Coordinate closeout activities', pi: 'Complete investigator obligations' },
];

// "Value proposition for the Principal Investigator" slide.
export const piValue = [
  {
    title: 'Access to clinical research opportunities',
    body: 'Our business development and sponsor and CRO relationships identify relevant trial opportunities.',
  },
  {
    title: 'Reduced administrative burden',
    body: 'Agreed day-to-day operations move to a dedicated management organization.',
  },
  {
    title: 'Professional operational infrastructure',
    body: 'Study management, regulatory coordination, recruitment support and administrative oversight.',
  },
  {
    title: 'Improved operational efficiency',
    body: 'Standardized workflows, organized documentation and consistent communication.',
  },
  {
    title: 'Growth potential',
    body: 'More protocols and therapeutic areas, subject to qualifications and sponsor selection.',
  },
  {
    title: 'A long-term relationship',
    body: 'A partner focused on developing and supporting your clinical research operations.',
  },
];

// Values distilled from the deck's summary, PI responsibilities and governance slides.
export const values = [
  {
    title: 'Medical judgment stays with the investigator',
    body: 'The Principal Investigator keeps scientific leadership, medical oversight and every responsibility that cannot be delegated.',
  },
  {
    title: 'Transparency',
    body: 'Predictable operating costs and a clearly defined allocation of responsibilities, documented in writing.',
  },
  {
    title: 'Compliance by design',
    body: 'Operations built around FDA regulations, Good Clinical Practice, IRB oversight and patient privacy.',
  },
  {
    title: 'Long-term partnership',
    body: 'Sustainable, mutually beneficial relationships with investigators, sites, sponsors and CROs.',
  },
];

// "Requirements covered" on the governance slide.
export const compliance = [
  'FDA regulations governing clinical investigations',
  'Applicable Good Clinical Practice standards',
  'IRB requirements and oversight',
  'HIPAA and applicable patient privacy requirements',
  'Clinical trial protocol requirements',
  'Investigator financial disclosure obligations',
  'Research documentation and record retention',
];

export const onboarding = [
  { step: 'Initial assessment', when: 'Week 1', body: 'Qualifications, experience, specialties and operational needs.' },
  { step: 'Due diligence', when: 'Weeks 1–2', body: 'Credentials, licenses, site capabilities and regulatory review.' },
  { step: 'Agreement execution', when: 'Weeks 2–3', body: 'Affiliation and management agreements.' },
  { step: 'Operational setup', when: 'Weeks 3–4', body: 'Documentation, workflows, systems and communication channels.' },
];

export const studyAreas = [
  { name: 'Alopecia', body: 'Hair loss conditions, including alopecia areata, where the immune system targets hair follicles.' },
  { name: 'Vitiligo', body: 'Loss of skin pigment, and treatments that may help restore color.' },
  { name: 'Eczema', body: 'Atopic dermatitis, a chronic condition that causes dry, itchy and inflamed skin.' },
  { name: 'Acne', body: 'New approaches for moderate to severe acne in teens and adults.' },
  { name: 'Psoriasis', body: 'Plaque psoriasis and related conditions, where skin cells build up too quickly.' },
];
