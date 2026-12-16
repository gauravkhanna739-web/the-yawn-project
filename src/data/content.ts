export interface ResearchArticle {
  id: string;
  category: string;
  title: string;
  subtitle: string;
  author: string;
  date: string;
  readTime: string;
  excerpt: string;
  figureCaption: string;
  diagramType: 'contagion' | 'behaviour' | 'environment' | 'projecty';
  body: string[];
  marginNote: string;
  relatedIds: string[];
}

export interface BookEdition {
  id: string;
  volume: string;
  title: string;
  subtitle: string;
  status: string;
  description: string;
  isAvailable: boolean;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export interface CareerHighlight {
  organisation: string;
  context: string;
}

export interface PerspectiveItem {
  id: string;
  quote: string;
  name: string;
  designation: string;
  organisation: string;
  isAdvanceNote?: boolean;
}

export const BRAND_CONTACT = {
  brandName: 'THE YAWN SERIES',
  tagline: 'People. Behaviour. Environments. Shape Performance.',
  email: 'info@theyawnseries.com',
  phoneDisplay: '+91 9833821122',
  phoneHref: 'tel:+919833821122',
  whatsappNumber: '919833821122',
  whatsappPrefill: 'Hello, I would like to know more about THE YAWN SERIES.',
  location: 'Mumbai, Maharashtra, India',
  authorName: 'Sujesh Maruthinthotathil',
  authorLinkedIn: 'https://www.linkedin.com/in/sujeshmt',
  projectYLinkedIn: 'https://www.linkedin.com/search/results/all/?keywords=Project%20Y%20The%20Yawn%20Series',
};

export function getWhatsAppUrl(customMessage?: string): string {
  const msg = encodeURIComponent(customMessage || BRAND_CONTACT.whatsappPrefill);
  return `https://wa.me/${BRAND_CONTACT.whatsappNumber}?text=${msg}`;
}

export const PUBLISHER_LINKS = {
  india: {
    label: 'Indian Publisher Edition',
    description: 'Order Paperback, Hardcover, or E-book via official Indian publishing partner channels.',
    statusLabel: 'Official publisher link — updating upon release confirmation',
    url: '#pre-launch',
    isExternalLive: false,
  },
  international: {
    label: 'International Edition',
    description: 'Global distribution and international paperback, hardcover, and digital formats.',
    statusLabel: 'International distribution link — updating upon release confirmation',
    url: '#pre-launch',
    isExternalLive: false,
  },
};

export const CORE_PILLARS = [
  {
    index: '01',
    key: 'people',
    title: 'People',
    lead: 'The individuals who influence the culture and performance of an organisation.',
    cardDescription:
      'How individuals influence the behaviour, standards and performance of those around them.',
    detail:
      'Every team carries visible and quiet standard-setters. When individuals demonstrate clarity, ownership, and composure under pressure, they raise the baseline of everyone working alongside them.',
  },
  {
    index: '02',
    key: 'behaviour',
    title: 'Behaviour',
    lead: 'The everyday actions, habits and standards that shape team effectiveness.',
    cardDescription:
      'How everyday actions and leadership behaviours shape the way performance spreads.',
    detail:
      'Culture is rarely built in town halls; it is transmitted in micro-moments—how feedback is offered, how commitments are honoured, and what leaders tolerate or reinforce daily.',
  },
  {
    index: '03',
    key: 'environments',
    title: 'Environments',
    lead: 'The conditions and workplace cultures that enable people to perform at their best.',
    cardDescription:
      'How organisational environments influence motivation, collaboration and effectiveness.',
    detail:
      'Even capable professionals stall in misaligned systems. Designing psychological clarity, structural fairness, and shared accountability turns isolated effort into collective momentum.',
  },
];

export const BOOK_DETAILS = {
  title: 'THE YAWN',
  subtitle: 'WHY PERFORMANCE IS CONTAGIOUS',
  overview:
    'Explore how performance spreads through people, behaviours and environments. Built on original research and conversations with business leaders, THE YAWN offers a practical perspective on the factors that influence organisational performance.',
  centralConcept:
    'Like a yawn moving silently across a room, workplace norms, energy, rigour, and standards pass from person to person—often without a single policy memo.',
  researchFoundation:
    'Grounded in original inquiry under Project Y and decades of executive observation across manufacturing, engineering, retail, and consumer enterprises.',
  keyThemes: [
    'Why individual capability alone fails to explain sustained team outperformance',
    'How daily leadership habits become unspoken organisational permissions',
    'The architecture of environments that elevate standards rather than dilute them',
    'Practical ways leaders interrupt disengagement and build positive contagion',
  ],
  formats: ['Paperback', 'Hardcover', 'E-book'],
  chapterArchitecture: [
    {
      part: 'Part I',
      title: 'The Quiet Contagion',
      summary:
        'Examining why performance is rarely a solitary outcome and how everyday human cues set collective tempo.',
    },
    {
      part: 'Part II',
      title: 'People as Catalysts',
      summary:
        'Understanding character, personal ownership, and the multiplier effect of individuals who anchor standards.',
    },
    {
      part: 'Part III',
      title: 'The Architecture of Behaviour',
      summary:
        'Tracing how small repeated leadership actions create predictable patterns of trust, accountability, or drift.',
    },
    {
      part: 'Part IV',
      title: 'Environments That Multiply Excellence',
      summary:
        'Translating insight into workplace conditions, rituals, and organisational structures where high performance sustains itself.',
    },
  ],
};

export const SERIES_BOOKS: BookEdition[] = [
  {
    id: 'book-01',
    volume: 'BOOK 01',
    title: 'THE YAWN',
    subtitle: 'Why Performance Is Contagious',
    status: 'First Book',
    description:
      'The foundational volume exploring how performance travels across teams through people, everyday behaviour, and organisational environments.',
    isAvailable: true,
  },
  {
    id: 'book-02',
    volume: 'BOOK 02',
    title: 'Forthcoming Perspective',
    subtitle: 'Second Volume in THE YAWN SERIES',
    status: 'Coming Soon',
    description:
      'Extending the inquiry into leadership transitions, cultural endurance, and how senior leaders institutionalise high-trust habits.',
    isAvailable: false,
  },
  {
    id: 'book-03',
    volume: 'BOOK 03',
    title: 'Forthcoming Perspective',
    subtitle: 'Third Volume in THE YAWN SERIES',
    status: 'Coming Soon',
    description:
      'Examining cross-generational workplaces, adaptive collaboration, and sustaining excellence at enterprise scale.',
    isAvailable: false,
  },
];

export const RESEARCH_ARTICLES: ResearchArticle[] = [
  {
    id: 'project-y-inquiry',
    category: 'Project Y Research',
    title: 'Why Performance Travels Through Rooms Before Strategy Slides Do',
    subtitle: 'An introduction to Project Y and the behavioural mechanics of workplace contagion.',
    author: 'Sujesh Maruthinthotathil · Project Y',
    date: 'Research Monograph',
    readTime: '6 min read',
    excerpt:
      'Organisations invest heavily in structural plans while overlooking the subtle behavioural cues people absorb from colleagues and leaders every single hour.',
    figureCaption: 'Fig. 1 — Triadic reinforcement between People, Behaviour, and Environments.',
    diagramType: 'contagion',
    marginNote:
      'Project Y examines recurring leadership conversations across industries to understand how workplace climates form.',
    body: [
      'Walk into two branches of the same retail enterprise or two plants operating under identical standard operating procedures, and the contrast in energy, precision, and accountability is unmistakable within minutes.',
      'Traditional management literature often attributes these differences to isolated skill gaps or incentive structures. Yet decades of observing organisations across manufacturing, engineering, and consumer businesses reveal a deeper pattern: performance behaves far more like a social current than an individual scorecard.',
      'Project Y was initiated to study that current deliberately. Through structured inquiry and candid conversations with business leaders, human resources practitioners, and operational managers, a consistent observation emerged—people rarely calibrate their effort solely to written job descriptions. They calibrate to what is consistently lived around them.',
      'When a leader responds calmly to setbacks, follows through on small promises, and insists on clarity without theatre, those habits quietly travel across the team. Conversely, when shortcuts are overlooked or urgency becomes performative, cynicism spreads with equal efficiency.',
      'Understanding performance as contagious shifts the leadership mandate. It asks leaders not merely to inspect outcomes at the end of a quarter, but to become deliberate stewards of the everyday behaviours and environments that shape how everyone performs.',
    ],
    relatedIds: ['behaviour-as-standard', 'designing-enabling-environments'],
  },
  {
    id: 'behaviour-as-standard',
    category: 'Leadership Behaviour',
    title: 'The Standard You Walk Past Becomes the Culture You Lead',
    subtitle: 'How micro-behaviours in daily leadership decisions establish team norms.',
    author: 'Sujesh Maruthinthotathil',
    date: 'Executive Essay',
    readTime: '5 min read',
    excerpt:
      'Culture is shaped less by annual statements and more by the everyday standards leaders model, reinforce, or silently accept.',
    figureCaption: 'Fig. 2 — Everyday leadership cues as the transmission layer of workplace culture.',
    diagramType: 'behaviour',
    marginNote:
      'Behavioural signals carry disproportionate weight during periods of organisational change and growth.',
    body: [
      'Every organisation has two rulebooks: the handbook printed during onboarding and the unwritten code observable in how meetings start, how disagreements are handled, and who gets recognised when targets are tight.',
      'Across three decades of partnering with executive teams, one insight remains constant: teams watch what leaders do far more closely than what leaders endorse in slide decks. Behaviour is the visible language of leadership.',
      'Small acts—listening without interruption, preparing thoroughly for operational reviews, owning mistakes publicly—create an unspoken permission for others to bring their sharpest thinking forward.',
      'Equally decisive is what leaders tolerate. When high output excuses disrespectful conduct, or when accountability is applied selectively, trust erodes rapidly across the wider group. People adjust their effort downward to protect themselves.',
      'Sustained excellence therefore depends on behavioural consistency. When leadership standards are predictable, fair, and grounded in respect, high performance stops feeling forced and begins to sustain itself.',
    ],
    relatedIds: ['project-y-inquiry', 'designing-enabling-environments'],
  },
  {
    id: 'designing-enabling-environments',
    category: 'Organisational Environments',
    title: 'Why Capable People Stall in Misaligned Environments',
    subtitle: 'Exploring the workplace conditions that allow talent to compound rather than erode.',
    author: 'Sujesh Maruthinthotathil',
    date: 'Leadership Perspective',
    readTime: '5 min read',
    excerpt:
      'Hiring strong talent is only half the equation; performance only scales when the surrounding environment removes friction and rewards clarity.',
    figureCaption: 'Fig. 3 — Environmental conditions enabling sustained individual and team effectiveness.',
    diagramType: 'environment',
    marginNote:
      'Environments bridge individual intent and collective capability across complex operating teams.',
    body: [
      'Business leaders frequently express frustration when accomplished hires struggle to replicate their past impact after joining a new organisation. The reflex is to question the individual.',
      'A closer lens often uncovers an environmental mismatch. Even conscientious, driven professionals lose momentum when decision rights are murky, collaboration is penalised by siloed metrics, or constructive candour feels unsafe.',
      'An enabling workplace environment does not mean lowering expectations. On the contrary, the healthiest environments combine unmistakable clarity of standards with genuine support and psychological safety.',
      'In such settings, individuals do not expend energy navigating internal politics or second-guessing priorities. Their attention moves toward customers, craft, problem-solving, and helping colleagues succeed.',
      'When leaders design environments with as much rigour as they design commercial strategy, individual talent compounds into durable organisational capability.',
    ],
    relatedIds: ['project-y-inquiry', 'behaviour-as-standard'],
  },
];

export const LEADERSHIP_QUOTATIONS = [
  {
    quote:
      'Why do some people bring out the best in others, while some environments hold them back?',
    attribution: 'Sujesh Maruthinthotathil — Central Inquiry of THE YAWN',
  },
  {
    quote:
      'Great performance rarely happens in isolation. It spreads through everyday behaviour, shared standards and the environments leaders create.',
    attribution: 'THE YAWN SERIES — Core Thesis',
  },
];

export const TRAINING_FOCUS_AREAS = [
  {
    title: 'Leadership Development',
    description:
      'Equipping emerging and senior leaders to recognise how their everyday presence sets collective standards.',
  },
  {
    title: 'Organisational Effectiveness',
    description:
      'Aligning structures, decision norms, and operating rhythms so capability translates into consistent execution.',
  },
  {
    title: 'Behaviour and Culture',
    description:
      'Translating abstract cultural values into observable, repeatable daily habits across teams.',
  },
  {
    title: 'Team Performance',
    description:
      'Building shared ownership and constructive accountability so high standards reinforce horizontally across peers.',
  },
  {
    title: 'Leadership Effectiveness',
    description:
      'Strengthening how managers coach, listen, set expectations, and navigate high-pressure moments.',
  },
  {
    title: 'Workplace Environments',
    description:
      'Designing conditions of clarity, trust, and fairness that unlock sustained motivation and collaboration.',
  },
];

export const CAREER_HIGHLIGHTS: CareerHighlight[] = [
  { organisation: 'Bhima Jewels', context: 'Current · Chief Human Resources Officer' },
  { organisation: 'DFS India (LVMH Group)', context: 'Senior HR Leadership · Luxury Retail' },
  { organisation: 'RPG / DFI Retail', context: 'Human Resources Leadership · Consumer Retail' },
  { organisation: 'Future Group', context: 'People Strategy & Organisational Transformation' },
  { organisation: 'Aditya Birla Group', context: 'Enterprise HR & Talent Leadership' },
  { organisation: 'Otto Bilz (LMT Group, Germany)', context: 'Manufacturing & Engineering Foundations' },
];

export const PERSPECTIVES_CAROUSEL: PerspectiveItem[] = [
  {
    id: 'perspective-1',
    quote:
      'Performance is rarely a solitary act. Across retail floors, engineering plants, and boardrooms alike, people mirror the standards and composure that leaders consistently live.',
    name: 'Central Research Observation',
    designation: 'Leadership & Organisational Behaviour',
    organisation: 'Project Y Inquiry · THE YAWN SERIES',
    isAdvanceNote: true,
  },
  {
    id: 'perspective-2',
    quote:
      'When organisations shift their attention from policing isolated metrics to cultivating healthy behavioural norms and enabling environments, excellence becomes self-reinforcing.',
    name: 'Executive Lens',
    designation: 'Culture & Team Effectiveness',
    organisation: 'THE YAWN Framework',
    isAdvanceNote: true,
  },
  {
    id: 'perspective-3',
    quote:
      'Published endorsements and reader perspectives from senior industry leaders will be featured here as the inaugural edition prepares for release.',
    name: 'Editorial Note',
    designation: 'Advance Endorsements',
    organisation: 'THE YAWN SERIES Publishing Desk',
    isAdvanceNote: true,
  },
];

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'What is THE YAWN about?',
    answer:
      'THE YAWN: Why Performance Is Contagious is a leadership and organisational behaviour book by Sujesh Maruthinthotathil. Grounded in original research and decades of executive experience, it examines why high performance spreads across certain teams and organisations while stalling in others.',
  },
  {
    id: 'faq-2',
    question: 'What does "performance is contagious" mean?',
    answer:
      'Just as a yawn passes silently across a room, workplace standards, effort, integrity, and accountability travel from person to person. People continuously calibrate their behaviour to the actions they observe and the environments around them.',
  },
  {
    id: 'faq-3',
    question: 'Who should read this book?',
    answer:
      'THE YAWN is written for chief executives, business leaders, human resources professionals, people managers, founders, and thoughtful professionals who want to build high-performing teams and healthier workplace cultures.',
  },
  {
    id: 'faq-4',
    question: 'What is the YAWN framework?',
    answer:
      'The YAWN framework brings together three interdependent pillars—People, Behaviour, and Environments—to show how individual standards, everyday leadership actions, and workplace conditions collectively shape organisational performance.',
  },
  {
    id: 'faq-5',
    question: 'Where can I purchase the book?',
    answer:
      'THE YAWN will be available in Paperback, Hardcover, and E-book editions through official Indian and international publisher channels. You can use the Buy the Book options on this site or register for launch notifications to receive direct purchase links as soon as release details are finalised.',
  },
  {
    id: 'faq-6',
    question: 'Will international editions be available?',
    answer:
      'Yes. International distribution options across print and digital formats are planned alongside the Indian edition. Registering your interest under Pre-Launch Notifications ensures you receive availability updates for your region.',
  },
  {
    id: 'faq-7',
    question: 'What is the Leadership Training Program?',
    answer:
      'The Leadership Training Program translates the research and principles of THE YAWN into practical workshops and executive programmes focused on leadership effectiveness, workplace culture, and team performance. The programme is currently in development ahead of formal launch.',
  },
  {
    id: 'faq-8',
    question: 'How can organisations enquire about corporate training?',
    answer:
      'Organisations can click "Discuss Corporate Training" in the For Organisations section to submit a tailored enquiry form, write directly to info@theyawnseries.com, or connect via WhatsApp on +91 9833821122.',
  },
  {
    id: 'faq-9',
    question: 'Are more books planned under the series?',
    answer:
      'Yes. THE YAWN SERIES is conceived as a multi-book leadership publishing platform. Following Book 01 (THE YAWN), Book 02 and Book 03 are planned to explore deeper dimensions of leadership transitions, culture, and enterprise performance.',
  },
];

export const ENQUIRY_CATEGORIES = [
  'Book Enquiry',
  'Corporate Training',
  'Research & Collaboration',
  'Media & Speaking',
  'General Enquiry',
] as const;
