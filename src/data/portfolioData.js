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

export const certificatesData = [
  {
    id: 'hifz-ul-quran',
    title: 'Hifz-ul-Quran',
    type: 'Certificate of Completion',
    date: null,
    category: 'Milestone',
    accent: 'emerald',
    description: 'Certificate of Completion for Hifz-ul-Quran.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'nsda-2023',
    title: 'National Symposium on Diabetes Awareness (NSDA-2023)',
    type: 'Participation / Appreciation',
    date: '2023',
    category: 'Symposium',
    accent: 'blue',
    description: 'Participation/Appreciation certificate for the National Symposium on Diabetes Awareness (NSDA-2023).',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'glitz-pharma',
    title: 'Glitz Pharma Industrial Visit',
    type: 'Industrial Exposure',
    date: '23 November 2023',
    category: 'Industrial Visit',
    accent: 'navy',
    description: 'Academic industrial visit to Glitz Pharma on 23 November 2023.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'bmdc-sports-gala-2026',
    title: 'BMDC Students Week & Sports Gala 2026',
    type: 'Certificate of Appreciation',
    date: '2026',
    category: 'College Event',
    accent: 'emerald',
    description: 'Certificate of Appreciation awarded in connection with BMDC Students Week & Sports Gala 2026.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'bcp-sports-fest',
    title: 'BCP Sports Fest',
    type: 'Certificate of Appreciation',
    date: null,
    category: 'Sports Recognition',
    accent: 'blue',
    description: 'Certificate of Appreciation from BCP Sports Fest.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'bcp-sports-organization',
    title: 'Sports Event Organization, Bahawalpur College of Pharmacy',
    type: 'Certificate of Appreciation',
    date: null,
    category: 'Event Organization',
    accent: 'navy',
    description: 'Certificate of Appreciation for Sports Event Organization at Bahawalpur College of Pharmacy.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  },
  {
    id: 'forensic-drug-control-seminar',
    title: 'Seminar on the Evolving Role of Pharmacists in Forensic Sciences and Drug Control',
    type: 'Seminar Recognition',
    date: '28 November 2025',
    category: 'Academic Seminar',
    accent: 'emerald',
    description:
      'Seminar on the Evolving Role of Pharmacists in Forensic Sciences and Drug Control — 28 November 2025.',
    placeholderNote: 'Placeholder preview — official certificate scan will be displayed here once supplied.'
  }
];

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
