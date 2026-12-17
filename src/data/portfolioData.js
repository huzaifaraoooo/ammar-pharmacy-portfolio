export const personalInfo = {
  fullName: 'Hafiz Ammar Akbar',
  shortName: 'Ammar Akbar',
  monogram: 'AA.',
  brandTag: 'AMMAR AKBAR',
  eyebrow: 'PHARM-D GRADUATE',
  tagline: 'Pharm-D Graduate | Aspiring Pharmacist | Healthcare Enthusiast',
  heroHeading: "Hi, I'm Hafiz Ammar Akbar.",
  heroSupporting: 'Passionate About Pharmacy. Committed to Better Healthcare.',
  heroDescription:
    'An aspiring pharmacist with an academic foundation in pharmacology, pharmaceutics, clinical pharmacy, and pharmaceutical chemistry. Interested in patient education, medication safety, and responsible pharmaceutical care.',
  statusIndicator: 'Pharm-D Final Professional Examinations Completed',
  statusDetail: 'Official result and degree awaited — BMDC, affiliated with The Islamia University of Bahawalpur.',
  location: 'Bahawalpur, Punjab, Pakistan',
  phoneDisplay: '0300 6506774',
  phoneHref: 'tel:+923006506774',
  email: 'ammarrao61@gmail.com',
  emailHref: 'mailto:ammarrao61@gmail.com'
};

export const navItems = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About' },
  { id: 'education', label: 'Education' },
  { id: 'research', label: 'Research' },
  { id: 'experience', label: 'Experience' },
  { id: 'achievements', label: 'Achievements' },
  { id: 'contact', label: 'Contact' }
];

export const aboutData = {
  eyebrow: 'ABOUT ME',
  heading: 'Beyond the Prescription',
  paragraphs: [
    'I am Hafiz Ammar Akbar, a Pharm-D graduate from Bahawalpur Medical & Dental College (BMDC), affiliated with The Islamia University of Bahawalpur. My academic journey has developed my understanding of pharmacology, pharmaceutics, clinical pharmacy, and pharmaceutical chemistry.',
    'I am interested in patient-focused pharmaceutical care, medication safety, drug interactions, and effective healthcare communication. I aspire to begin my professional journey in pharmacy and contribute to better patient education and responsible medicine use.'
  ],
  pillars: [
    {
      id: 'medication-safety',
      title: 'Medication Safety',
      icon: 'ShieldCheck',
      accent: 'navy',
      description:
        'Focused on responsible medicine use, risk awareness, careful evaluation of drug interactions, and minimizing preventable medication errors.'
    },
    {
      id: 'patient-education',
      title: 'Patient Education',
      icon: 'HeartHandshake',
      accent: 'emerald',
      description:
        'Committed to clear, compassionate healthcare communication that empowers patients to understand their therapy and follow treatment safely.'
    },
    {
      id: 'clinical-pharmacy',
      title: 'Clinical Pharmacy',
      icon: 'Stethoscope',
      accent: 'blue',
      description:
        'Grounded in pharmacology, basic pharmacotherapy, and clinical pharmacy fundamentals to support thoughtful, patient-centered pharmaceutical care.'
    }
  ],
  languages: [
    { name: 'Urdu', level: 'Fluent' },
    { name: 'English', level: 'Basic Working Proficiency' }
  ]
};

export const educationData = [
  {
    id: 'pharm-d',
    degree: 'Doctor of Pharmacy (Pharm-D)',
    institution: 'Bahawalpur Medical & Dental College (BMDC)',
    affiliation: 'Affiliated with The Islamia University of Bahawalpur',
    period: '2021–2026',
    status: 'Final professional examinations completed; official result/degree awaited.',
    highlight: true,
    focusAreas: ['Pharmacology', 'Pharmaceutics', 'Clinical Pharmacy', 'Pharmaceutical Chemistry']
  },
  {
    id: 'fsc',
    degree: 'Intermediate (F.Sc. Pre-Medical)',
    institution: 'Government S.E College, Bahawalpur',
    affiliation: null,
    period: '2019–2021',
    status: 'Completed Pre-Medical track building foundational knowledge in biology, chemistry, and physics.',
    highlight: false,
    focusAreas: ['Biology', 'Chemistry', 'Physics']
  },
  {
    id: 'matric',
    degree: 'Matriculation (Science)',
    institution: 'Muslim Group of Schools and Colleges, Multan',
    affiliation: null,
    period: '2016–2018',
    status: 'Completed secondary science education.',
    highlight: false,
    focusAreas: ['Science']
  }
];

export const researchData = {
  eyebrow: 'ACADEMIC RESEARCH',
  sectionTitle: 'Inquiry & Evidence',
  title: 'Perceived Stress Among Pharmacy Students',
  instrumentBadge: 'PSS-10 Instrument',
  description:
    'An academic research project using the Perceived Stress Scale (PSS-10), focusing on assessing perceived stress among pharmacy students.',
  highlights: [
    {
      id: 'methodology',
      title: 'Research Methodology',
      icon: 'Compass',
      detail: 'Structured academic study design oriented around pharmacy student cohorts.'
    },
    {
      id: 'collection',
      title: 'Data Collection',
      icon: 'ClipboardList',
      detail: 'Systematic gathering of participant responses using standardized procedures.'
    },
    {
      id: 'interpretation',
      title: 'Data Interpretation',
      icon: 'LineChart',
      detail: 'Careful organization and review of collected survey data within an academic framework.'
    },
    {
      id: 'pss10',
      title: 'Perceived Stress Scale (PSS-10)',
      icon: 'FileSpreadsheet',
      detail: 'Application of the established 10-item instrument for assessing perceived stress.'
    }
  ]
};

export const pharmaceuticalKnowledge = [
  {
    id: 'pharmacology',
    title: 'Pharmacology',
    icon: 'Activity',
    category: 'Core Science',
    summary: 'Understanding how medicines act on biological systems and therapeutic pathways.'
  },
  {
    id: 'pharmacotherapy',
    title: 'Basic Pharmacotherapy',
    icon: 'Pill',
    category: 'Therapeutics',
    summary: 'Applying foundational therapeutic principles toward appropriate drug selection.'
  },
  {
    id: 'pharmaceutics',
    title: 'Pharmaceutics',
    icon: 'FlaskConical',
    category: 'Formulation',
    summary: 'Academic grounding in formulation principles, stability, and drug delivery basics.'
  },
  {
    id: 'dosage-forms',
    title: 'Dosage Forms',
    icon: 'Layers',
    category: 'Formulation',
    summary: 'Knowledge of solid, liquid, and semi-solid dosage forms and administration considerations.'
  },
  {
    id: 'clinical-pharmacy',
    title: 'Clinical Pharmacy Fundamentals',
    icon: 'Stethoscope',
    category: 'Patient Care',
    summary: 'Core clinical concepts centered on patient-oriented pharmaceutical care.'
  },
  {
    id: 'pharmaceutical-chemistry',
    title: 'Pharmaceutical Chemistry',
    icon: 'Atom',
    category: 'Core Science',
    summary: 'Study of chemical structures, medicinal properties, and pharmaceutical analysis basics.'
  },
  {
    id: 'medication-safety',
    title: 'Medication Safety',
    icon: 'ShieldAlert',
    category: 'Safety',
    summary: 'Focus on safe medication practices, quality awareness, and risk prevention.'
  },
  {
    id: 'drug-interactions',
    title: 'Drug Interactions',
    icon: 'GitCompareArrows',
    category: 'Safety',
    summary: 'Recognizing clinically meaningful drug-drug and drug-food interaction considerations.'
  }
];

export const professionalStrengths = [
  { id: 'patient-communication', label: 'Patient Communication', icon: 'MessageSquareHeart' },
  { id: 'teamwork', label: 'Teamwork', icon: 'Users' },
  { id: 'leadership', label: 'Leadership', icon: 'Award' },
  { id: 'event-management', label: 'Event Management', icon: 'CalendarCheck' },
  { id: 'risk-awareness', label: 'Risk Awareness', icon: 'ShieldCheck' },
  { id: 'patient-education', label: 'Patient Education', icon: 'BookOpenCheck' }
];

export const leadershipData = [
  {
    id: 'organizing-society',
    role: 'Head – Organizing Society',
    timeframe: 'Separate Academic Year',
    category: 'Student Leadership',
    icon: 'Users',
    description:
      'Served as head of the college organizing society in a separate academic year and supported the planning and coordination of student activities.'
  },
  {
    id: 'sports-committee',
    role: 'Head – Sports Committee',
    timeframe: 'Separate Academic Year',
    category: 'Athletics & Coordination',
    icon: 'Trophy',
    description:
      'Served as head of the sports committee in a separate academic year and contributed to organizing and coordinating college sports activities.'
  },
  {
    id: 'forensic-seminar',
    role: 'Organizing Committee Member',
    timeframe: '28 November 2025',
    category: 'Academic Seminar',
    icon: 'Presentation',
    description:
      'Seminar: "The Evolving Role of Pharmacists in Forensic Sciences and Drug Control: Challenges and Opportunities in Pakistan" — 28 November 2025.'
  }
];

const certificateImageModules = import.meta.glob(
  '../assets/certificates/*.{png,jpg,jpeg,webp,avif,PNG,JPG,JPEG,WEBP,AVIF}',
  { eager: true, import: 'default' }
);

const CERTIFICATE_METADATA = {
  'WhatsApp Image 2026-12-17 at 11.09.28 PM.jpeg': {
    id: 'hifz-ul-quran',
    order: 1,
    title: 'Hifz-ul-Quran',
    type: 'Certificate of Completion',
    issuer: 'Wifaq ul Madaris Al-Arabia, Pakistan',
    date: '21 April 2019',
    category: 'Milestone',
    description:
      'Certificate of Completion for Hifz-ul-Quran issued by Wifaq ul Madaris Al-Arabia, Pakistan.'
  },
  'WhatsApp Image 2026-12-17 at 11.09.30 PM (1).jpeg': {
    id: 'forensic-drug-control-seminar',
    order: 2,
    title: 'The Evolving Role of Pharmacists in Forensic Sciences and Drugs Control',
    type: 'Certificate of Participation',
    issuer: 'Bahawalpur College of Pharmacy (BCP), BMDC Complex',
    date: '28 November 2025',
    category: 'Academic Seminar',
    description:
      'Certificate of Participation in the seminar "The Evolving Role of Pharmacists in Forensic Sciences and Drugs Control: Challenges and Opportunities in Pakistan".'
  },
  'WhatsApp Image 2026-12-17 at 11.09.29 PM (3).jpeg': {
    id: 'pharmacy-residency-seminar-2025',
    order: 3,
    title: 'The Pharmacy Residency Programmes in Pakistan',
    type: 'Organizing Committee · Participation',
    issuer: 'Bahawalpur College of Pharmacy (BCP), BMDC',
    date: '23 April 2025',
    category: 'Academic Seminar',
    description:
      'Certificate of Participation as Member, Organizing Committee in the seminar "Linking Academic Knowledge to Practical Experience: The Pharmacy Residency Programmes in Pakistan".'
  },
  'WhatsApp Image 2026-12-17 at 11.09.29 PM (2).jpeg': {
    id: 'nsda-2023',
    order: 4,
    title: 'National Symposium on Diabetes Awareness (NSDA-2023)',
    type: 'Certificate of Appreciation',
    issuer: 'IUB Healthcare Society & Bahawalpur College of Pharmacy',
    date: '14 November 2023',
    category: 'Symposium',
    description:
      'Certificate of Appreciation as Participant at the National Symposium on Diabetes Awareness (NSDA-2023) — "Managing Diabetes: A Global Perspective".'
  },
  'WhatsApp Image 2026-12-17 at 11.09.28 PM (1).jpeg': {
    id: 'glitz-pharma',
    order: 5,
    title: 'Glitz Pharma Industrial Visit',
    type: 'Certificate of Participation',
    issuer: 'Glitz Pharma Pakistan',
    date: '23 November 2023',
    category: 'Industrial Visit',
    description:
      'Certificate of Participation for the academic industrial visit to Glitz Pharma Pakistan.'
  },
  'WhatsApp Image 2026-12-17 at 11.09.30 PM.jpeg': {
    id: 'bcp-sports-fest-2024',
    order: 6,
    title: 'BCP Sports Fest 2024',
    type: 'Certificate of Appreciation',
    issuer: 'Bahawalpur College of Pharmacy (BCP)',
    date: '2–6 December 2024',
    category: 'Event Organization',
    description:
      'Certificate of Appreciation awarded for organizing the BCP Sports Fest 2024 at Bahawalpur College of Pharmacy.'
  },
  'WhatsApp Image 2026-12-17 at 11.09.29 PM.jpeg': {
    id: 'bmdc-sports-gala-2026',
    order: 7,
    title: 'BMDC Students Week & Sports Gala 2026',
    type: 'Certificate of Appreciation',
    issuer: 'Bahawalpur Medical & Dental College Complex',
    date: '28–30 April 2026',
    category: 'College Event',
    description:
      'Certificate of Appreciation for valued contribution as Active Participant in "BMDC Students Week & Sports Gala 2026 — One Team, One Dream".'
  },
  'WhatsApp Image 2026-12-17 at 11.09.29 PM (1).jpeg': {
    id: 'bmdc-sports-gala-2026-participant',
    order: 8,
    title: 'BMDC Students Week & Sports Gala 2026 (Active Participant)',
    type: 'Certificate of Appreciation',
    issuer: 'Bahawalpur Medical & Dental College Complex',
    date: 'April 2026',
    category: 'Sports & Events',
    description:
      'Certificate of Appreciation awarded as Active Participant in "BMDC Students Week & Sports Gala 2026".'
  }
};

function formatFallbackTitle(fileName, index) {
  const base = fileName.replace(/\.[^.]+$/, '').trim();
  if (!base || /^whatsapp image/i.test(base) || /^img[_-]?\d+/i.test(base)) {
    return `Certificate ${index + 1}`;
  }
  return base.replace(/[_-]+/g, ' ').replace(/\s+/g, ' ');
}

export const certificatesData = Object.entries(certificateImageModules)
  .filter(([, imageUrl]) => typeof imageUrl === 'string' && imageUrl.length > 0)
  .map(([modulePath, imageUrl], index) => {
    const fileName = modulePath.split('/').pop() || '';
    const meta = CERTIFICATE_METADATA[fileName];
    if (meta) {
      return {
        ...meta,
        image: imageUrl,
        fileName
      };
    }
    return {
      id: `certificate-${index + 1}`,
      order: 100 + index,
      title: formatFallbackTitle(fileName, index),
      type: 'Certificate',
      issuer: null,
      date: null,
      category: 'Recognition',
      description: null,
      image: imageUrl,
      fileName
    };
  })
  .sort((a, b) => a.order - b.order);

export const sportsAchievements = [
  {
    id: '100m-race',
    title: '100-Metre Race Winner',
    badge: 'Five Years at College',
    icon: 'Flame',
    description: 'Consistent winner of the 100-metre sprint at college for five consecutive years.'
  },
  {
    id: 'badminton-champion',
    title: 'College-Level Badminton Champion',
    badge: 'Champion',
    icon: 'Medal',
    description: 'Earned college-level championship recognition in competitive badminton.'
  },
  {
    id: 'club-cricket',
    title: 'Club-Level Cricket Player',
    badge: 'Club Level',
    icon: 'Trophy',
    description: 'Active club-level cricketer developing teamwork, strategy, and composure under pressure.'
  }
];

export const personalInterests = [
  { id: 'cricket', label: 'Cricket', icon: 'Trophy' },
  { id: 'badminton', label: 'Badminton', icon: 'Medal' },
  { id: 'athletics', label: 'Athletics', icon: 'Zap' },
  { id: 'fitness', label: 'Sports & Physical Fitness', icon: 'HeartPulse' },
  { id: 'teamwork', label: 'Teamwork', icon: 'Users' },
  { id: 'leadership', label: 'Leadership', icon: 'Compass' }
];
