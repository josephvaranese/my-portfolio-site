// All editable copy and contact details live here.
// Items marked TODO are placeholders: confirm them with the client before launch.

export const site = {
  name: '360 Research Partners',
  shortName: '360 RP',
  tagline: 'Clinical research, managed end to end.',
  description:
    '360 Research Partners is a clinical research site management organization connecting principal investigators and pharmaceutical sponsors to run dermatology studies with care, rigor and transparency.',
  contact: {
    email: 'info@360researchpartners.com', // TODO: confirm address
    phone: '', // TODO: add main phone, e.g. '+1 (555) 000-0000'
    location: 'United States', // TODO: add city and state, or site addresses
    hours: 'Monday to Friday, 9 AM to 5 PM', // TODO: confirm hours and time zone
  },
  linkedin: '', // TODO: add LinkedIn URL if available
};

export const nav = [
  { href: '#services', label: 'What we do' },
  { href: '#values', label: 'Our values' },
  { href: '#studies', label: 'Study areas' },
  { href: '#contact', label: 'Contact' },
];

export const audiences = [
  {
    id: 'sponsors',
    title: 'For sponsors and CROs',
    intro:
      'A single accountable partner that brings qualified investigators, ready sites and clean data to your protocol.',
    items: [
      'Site identification and feasibility',
      'Rapid study start-up, contracts and budgets',
      'Participant recruitment and retention plans',
      'Monitoring readiness and data quality oversight',
    ],
  },
  {
    id: 'investigators',
    title: 'For principal investigators',
    intro:
      'Operational support so you can focus on medicine and on the people in your studies.',
    items: [
      'Trained research coordinators and site staff',
      'Regulatory binders, IRB submissions and reporting',
      'Access to new sponsor opportunities',
      'Financial management and timely payments',
    ],
  },
  {
    id: 'participants',
    title: 'For study participants',
    intro:
      'Clear information, respectful care and the freedom to decide what is right for you.',
    items: [
      'Plain-language explanations of every study',
      'Informed consent before any study activity',
      'A dedicated contact throughout your visits',
      'The right to leave a study at any time',
    ],
  },
];

export const values = [
  {
    title: 'Participants first',
    body: 'Safety, dignity and informed choice come before timelines. Every decision starts with the person in the study.',
  },
  {
    title: 'Integrity in every data point',
    body: 'We follow Good Clinical Practice and the protocol as written, so sponsors and regulators can trust the results.',
  },
  {
    title: 'True partnership',
    body: 'Investigators and sponsors get one team that listens, communicates early and shares accountability for outcomes.',
  },
  {
    title: 'Transparency',
    body: 'Clear timelines, honest feasibility and open reporting. No surprises for sponsors, sites or participants.',
  },
];

export const process = [
  { step: 'Feasibility', body: 'We match the protocol to the right investigators and patient populations.' },
  { step: 'Start-up', body: 'Contracts, budgets, regulatory documents and IRB approval, handled in parallel.' },
  { step: 'Enrollment', body: 'Ethical, targeted recruitment with informed consent at the center.' },
  { step: 'Conduct', body: 'Trained coordinators run visits to protocol and keep data audit-ready.' },
  { step: 'Close-out', body: 'Query resolution, archiving and lessons shared for the next study.' },
];

export const studyAreas = [
  {
    name: 'Alopecia',
    body: 'Studies of hair loss conditions, including alopecia areata, where the immune system targets hair follicles.',
  },
  {
    name: 'Vitiligo',
    body: 'Research on loss of skin pigment and on treatments that may help restore color.',
  },
  {
    name: 'Eczema',
    body: 'Studies of atopic dermatitis, a chronic condition that causes dry, itchy and inflamed skin.',
  },
  {
    name: 'Acne',
    body: 'Research on new approaches for moderate to severe acne in teens and adults.',
  },
  {
    name: 'Psoriasis',
    body: 'Studies of plaque psoriasis and related conditions, where skin cells build up too quickly.',
  },
];
