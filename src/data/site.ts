// All editable copy and contact details live here.
// Content follows the 360 Research Partners design system README and the
// "PI Affiliation & Strategic Partnership Proposal" deck, kept deliberately short.
// Items marked TODO are placeholders: confirm them before launch. Never invent figures.

export const site = {
  name: '360 Research Partners',
  tagline: 'Strong clinical leadership, professional research operations.',
  description:
    'A Site Management Organization (SMO) that runs clinical research operations with qualified Principal Investigators (PIs) and research sites.',
  vision:
    'Strong clinical leadership plus professional research operations: a partnership built to last and to scale.',
  contact: {
    email: 'info@360researchpartners.com', // TODO: confirm address
    phone: '', // TODO: add main phone, e.g. '+1 (555) 000-0000'
    location: '[City, State]', // TODO: add city and state
    hours: 'Monday to Friday, 9 AM to 5 PM CT', // TODO: confirm hours
  },
  linkedin: '', // TODO: add LinkedIn URL if available
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#services', label: 'Services' },
  { href: '#values', label: 'Values' },
  { href: '#investigators', label: 'For investigators' },
  { href: '#studies', label: 'Study areas' },
  { href: '#contact', label: 'Contact' },
];

export const lifecycle = [
  'Study identification',
  'Site feasibility',
  'Study activation',
  'Patient recruitment',
  'Study management',
  'Closeout',
];

export const objectives = [
  'More access to trials',
  'Strong sponsor and CRO ties',
  'End-to-end trial operations',
  'Efficient, organized sites',
  'Recruitment and retention',
  'Long-term investigator relationships',
  'A scalable research network',
];

export type IconName = 'search' | 'doc' | 'calendar' | 'people' | 'chart';

export const services: { key: string; icon: IconName; title: string; items: string[] }[] = [
  { key: 'A', icon: 'search', title: 'Study acquisition', items: ['Trials matched to your specialty', 'Feasibility and site selection', 'Budgets and contracts'] },
  { key: 'B', icon: 'doc', title: 'Regulatory and start-up', items: ['Regulatory submissions', 'IRB approvals', 'Site initiation'] },
  { key: 'C', icon: 'calendar', title: 'Trial operations', items: ['Visits and scheduling', 'Monitor communication', 'Protocol and GCP adherence'] },
  { key: 'D', icon: 'people', title: 'Recruitment and retention', items: ['Recruitment strategy', 'Prescreening', 'Follow-up and engagement'] },
  { key: 'E', icon: 'chart', title: 'Finance and admin', items: ['Budget tracking', 'Sponsor invoicing', 'Financial reporting'] },
];

export const phases = [
  { phase: 'Identify', us: 'Find opportunities', pi: 'Evaluate interest' },
  { phase: 'Feasibility', us: 'Coordinate feasibility', pi: 'Clinical input' },
  { phase: 'Contract', us: 'Budget and contract', pi: 'Review and sign' },
  { phase: 'Activate', us: 'Start-up activities', pi: 'Investigator requirements' },
  { phase: 'Recruit', us: 'Recruitment operations', pi: 'Medical eligibility' },
  { phase: 'Conduct', us: 'Daily operations', pi: 'Medical oversight' },
  { phase: 'Closeout', us: 'Closeout activities', pi: 'Investigator obligations' },
];

export const piValue = [
  { title: 'More trial opportunities', body: 'Through our sponsor and CRO relationships.' },
  { title: 'Less admin', body: 'Day-to-day operations move to us.' },
  { title: 'Ready infrastructure', body: 'Regulatory, recruitment and study management.' },
  { title: 'Room to grow', body: 'New protocols and therapeutic areas.' },
];

// Shown one at a time on the spinning 360 ring.
export const values = [
  { title: 'Clinical leadership', body: 'Medical judgment always stays with the investigator.' },
  { title: 'Transparency', body: 'Clear roles, predictable costs, everything in writing.' },
  { title: 'Compliance', body: 'FDA, GCP, IRB and HIPAA requirements built into every workflow.' },
  { title: 'Operational excellence', body: 'Standardized workflows and organized documentation.' },
  { title: 'Patients at the center', body: 'Recruitment, engagement and retention done with care.' },
  { title: 'Long-term partnership', body: 'Relationships with investigators and sponsors built to last.' },
];

export const compliance = [
  'FDA regulations',
  'Good Clinical Practice',
  'IRB oversight',
  'HIPAA and privacy',
  'Protocol requirements',
  'Financial disclosure',
  'Record retention',
];

export const onboarding = [
  { step: 'Assessment', when: 'Week 1' },
  { step: 'Due diligence', when: 'Weeks 1–2' },
  { step: 'Agreements', when: 'Weeks 2–3' },
  { step: 'Operational setup', when: 'Weeks 3–4' },
];

export const studyAreas = [
  { name: 'Alopecia', body: 'Hair loss, including alopecia areata.' },
  { name: 'Vitiligo', body: 'Loss of skin pigment.' },
  { name: 'Eczema', body: 'Dry, itchy, inflamed skin.' },
  { name: 'Acne', body: 'Moderate to severe acne.' },
  { name: 'Psoriasis', body: 'Plaque psoriasis and related conditions.' },
];
