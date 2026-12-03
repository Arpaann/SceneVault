export interface ServiceItem {
  number: string;
  title: string;
  description: string;
  inquiryType: string;
}

export interface ProcessStep {
  number: string;
  title: string;
  description: string;
}

export interface TeamMember {
  index: string;
  name: string;
  shortName: string;
  role: string;
  description: string;
  phone: string;
  phoneHref: string;
  email?: string;
  emailHref?: string;
  linktree?: string;
  image: string;
  imagePosition?: string;
}

export interface SocialLink {
  label: string;
  href: string;
}

export const SITE_CONFIG = {
  brandName: 'SCENE VAULT',
  tagline: 'Independent creative production. Built around stories worth telling.',
  closingLine: 'SCENE VAULT. STORIES BEYOND THE FRAME.',
  location: 'KATHMANDU, NEPAL',
  industry: 'CREATIVE PRODUCTION',
  status: 'OPEN FOR PROJECTS',
  email: 'scenevault111@gmail.com',
  whatsappPhone: '9779768903634',
  whatsappUrl: 'https://wa.me/9779768903634',
  phones: [
    { display: '+977 9768903634', href: 'tel:+9779768903634', label: 'CALL ARPAN' },
    { display: '+977 9700751215', href: 'tel:+9779700751215', label: 'CALL JISHAN' },
    { display: '+977 9767864603', href: 'tel:+9779767864603', label: 'CALL BIR BHADRA' },
  ],
  /**
   * Editable social links rendered in the footer.
   */
  socialLinks: [
    { label: 'INSTAGRAM', href: 'https://www.instagram.com/scene_vault11/' },
    { label: 'TIKTOK', href: 'https://www.tiktok.com/@scene_vault110' },
    { label: 'LINKEDIN', href: 'https://www.linkedin.com/company/scene-vault/' },
    { label: 'WHATSAPP', href: 'https://wa.me/9779768903634' },
  ] as SocialLink[],
};

export const NAV_ITEMS = [
  { id: 'about', label: 'About' },
  { id: 'services', label: 'Services' },
  { id: 'work', label: 'Work' },
  { id: 'team', label: 'Team' },
  { id: 'contact', label: 'Contact', isAccent: true },
];

export const MARQUEE_SEGMENTS = [
  'FILMMAKING',
  'CINEMATOGRAPHY',
  'CREATIVE DIRECTION',
  'VISUAL STORYTELLING',
  'PRODUCTION',
];

export const SERVICES: ServiceItem[] = [
  {
    number: '01',
    title: 'FILM PRODUCTION',
    description:
      'Concept development, pre-production, filming, and complete video production.',
    inquiryType: 'Film Production',
  },
  {
    number: '02',
    title: 'CINEMATOGRAPHY',
    description:
      'Professional visual storytelling, camera operation, composition, and cinematic visuals.',
    inquiryType: 'Cinematography',
  },
  {
    number: '03',
    title: 'CREATIVE DIRECTION',
    description:
      'Creative concepts, visual identity, artistic direction, and overall project vision.',
    inquiryType: 'Creative Direction',
  },
  {
    number: '04',
    title: 'VIDEO PRODUCTION',
    description:
      'Promotional videos, brand films, event coverage, and digital content.',
    inquiryType: 'Commercial Video',
  },
  {
    number: '05',
    title: 'SCRIPTWRITING & DIRECTION',
    description:
      'Story development, screenplay writing, creative direction, and visual execution.',
    inquiryType: 'Scriptwriting',
  },
  {
    number: '06',
    title: 'CONTENT & COMMERCIAL PRODUCTION',
    description:
      'Commercial campaigns, social media content, promotional films, and branded storytelling.',
    inquiryType: 'Commercial Video',
  },
  {
    number: '07',
    title: 'PHOTOGRAPHY',
    description:
      'Creative photography, portraits, events, and visual documentation.',
    inquiryType: 'Photography',
  },
  {
    number: '08',
    title: 'COLLABORATIVE PROJECTS',
    description:
      'Creative partnerships, independent films, music videos, and experimental visual projects.',
    inquiryType: 'Music Video',
  },
];

export const PROCESS_STEPS: ProcessStep[] = [
  {
    number: '01',
    title: 'THE CONVERSATION',
    description: 'We understand your idea, goals, requirements, and vision.',
  },
  {
    number: '02',
    title: 'THE CONCEPT',
    description:
      'We develop the creative direction, storytelling approach, and production plan.',
  },
  {
    number: '03',
    title: 'THE PRODUCTION',
    description:
      'We bring the concept to life through filming, direction, and execution.',
  },
  {
    number: '04',
    title: 'THE FINAL CUT',
    description: 'We refine, edit, and deliver the final creative product.',
  },
];

export const TEAM_MEMBERS: TeamMember[] = [
  {
    index: '01',
    name: 'ARPAN BHATTARAI',
    shortName: 'ARPAN',
    role: 'Creative Director, CTO & Head of Marketing',
    description:
      'Responsible for creative direction, digital strategy, technology, visual identity, and marketing.',
    email: 'arpanbhattarai911@gmail.com',
    emailHref: 'mailto:arpanbhattarai911@gmail.com',
    phone: '+977 9768903634',
    phoneHref: 'tel:+9779768903634',
    linktree: 'https://linktr.ee/NapraB',
    image: '/images/team/arpan-bhattarai.jpg',
    imagePosition: '50% 60%',
  },
  {
    index: '02',
    name: 'JISHAN BUDHA MAGAR',
    shortName: 'JISHAN',
    role: 'CEO & Cinematographer',
    description:
      'Responsible for company leadership, cinematography, production management, and visual execution.',
    phone: '+977 9700751215',
    phoneHref: 'tel:+9779700751215',
    image: '/images/team/jishan-budha-magar.jpg',
    imagePosition: '68% 28%',
  },
  {
    index: '03',
    name: 'BIR BHADRA MAN SINGH BASNET',
    shortName: 'BIR BHADRA',
    role: 'Director & Writer',
    description:
      'Responsible for directing, storytelling, screenplay development, and creative narrative.',
    phone: '+977 9767864603',
    phoneHref: 'tel:+9779767864603',
    image: '/images/team/bir-bhadra-basnet.jpg',
    imagePosition: '42% 38%',
  },
];

export const PROJECT_TYPES = [
  'Film Production',
  'Commercial Video',
  'Cinematography',
  'Photography',
  'Creative Direction',
  'Music Video',
  'Event Coverage',
  'Scriptwriting',
  'Other',
] as const;
