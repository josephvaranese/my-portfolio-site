// All editable copy and contact details live here.
// Content follows the 360 Research Partners design system README and the
// "PI Affiliation & Strategic Partnership Proposal" deck, kept deliberately short.
// Items marked TODO are placeholders: confirm them before launch. Never invent figures.

export const site = {
  name: '360 Research Partners',
  tagline: 'Strong clinical leadership, professional research operations.',
  description:
    'A Site Management Organization (SMO) that runs clinical research operations with qualified Principal Investigators and sites.',
  vision:
    'Strong clinical leadership plus professional research operations: a partnership built to last and to scale.',
  contact: {
    email: 'contact@360researchpartners.com',
    phone: '(305) 322-2647',
    location: 'Miami, FL',
    hours: 'Monday to Friday, 9 AM to 5 PM CT', // TODO: Miami is on Eastern time; confirm CT is intended
  },
  linkedin: '', // TODO: add LinkedIn URL if available
};

export const nav = [
  { href: '#about', label: 'About' },
  { href: '#investigators', label: 'For investigators' },
  { href: '#services', label: 'Services' },
  { href: '#values', label: 'Values' },
  { href: '#faq', label: 'FAQ' },
];

export const cta = { label: 'Talk to us', href: '#contact' };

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
  { phase: 'Close', us: 'Closeout activities', pi: 'Investigator obligations' },
];

export const piValue = [
  { title: 'More trial opportunities', body: 'Through our sponsor and CRO relationships.' },
  { title: 'Less admin', body: 'Day-to-day operations move to us.' },
  { title: 'Ready infrastructure', body: 'Regulatory, recruitment and study management.' },
  { title: 'Room to grow', body: 'New protocols and therapeutic areas.' },
];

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

// Which audience each value speaks to most (drives the filter chips in the Values section).
export const valueAudiences: Record<string, ('Investigators' | 'Sponsors' | 'Patients')[]> = {
  'Clinical leadership': ['Investigators'],
  Transparency: ['Investigators', 'Sponsors'],
  Compliance: ['Investigators', 'Sponsors', 'Patients'],
  'Operational excellence': ['Investigators', 'Sponsors'],
  'Patients at the center': ['Patients'],
  'Long-term partnership': ['Investigators', 'Sponsors'],
};

// TODO: review these answers before launch.
export const faqs = [
  {
    q: 'What does a Site Management Organization do?',
    a: 'We run the operational side of clinical trials: finding studies, feasibility, budgets and contracts, regulatory start-up, recruitment, daily study management and closeout. Investigators stay focused on patients and science.',
  },
  {
    q: 'Who keeps medical oversight of the study?',
    a: 'You do. Medical judgment and investigator obligations always stay with the Principal Investigator. We handle the operations around them, and each role is set out in writing.',
  },
  {
    q: 'How do you handle compliance?',
    a: 'FDA regulations, Good Clinical Practice, IRB oversight, HIPAA, protocol requirements, financial disclosure and record retention are built into every workflow, with organized documentation from day one.',
  },
  {
    q: 'How long does onboarding take?',
    a: 'About four weeks: an assessment in week 1, due diligence in weeks 1 to 2, agreements in weeks 2 to 3, and operational setup in weeks 3 to 4.',
  },
  {
    q: 'Which study areas do you work in?',
    a: 'Our current focus is alopecia, vitiligo, eczema, acne and psoriasis, with room to grow into new protocols and therapeutic areas together with our investigators.',
  },
  {
    q: 'How does the partnership work financially?',
    a: 'Roles, costs and responsibilities are agreed up front and put in writing, so there are no surprises. We walk you through the model during the assessment.',
  },
];

// Images and videos. Leave empty to show a labeled placeholder; add a path (e.g. '/images/hero.jpg'
// placed in /public/images) or a .mp4/.webm file to show the real asset.
export const media = {
  hero: '', // full-bleed hero background, 2880 × 1800, photo or looping video
  aboutPortrait: '', // tall portrait tile under the mission, 840 × 1200
  aboutSite: '', // site or team photo tile under the mission, 840 × 600
  teamMember: '', // team member photo in For investigators, 1000 × 600
  investigatorSite: '', // wide image tile in For investigators, 1600 × 1000
  services: '', // first service panel background, 1060 × 1200
  why: ['', '', '', ''], // one image per benefit tile (shown when opened), 1200 × 700
};
