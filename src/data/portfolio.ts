export type PortfolioCategory =
  | 'FILM'
  | 'COMMERCIAL'
  | 'CINEMATOGRAPHY'
  | 'CREATIVE PROJECTS'
  | 'PHOTOGRAPHY';

export interface PortfolioItem {
  id: string;
  index: string;
  title: string;
  category: PortfolioCategory;
  year: string;
  description: string;
  inquiryType: string;
}

export const PORTFOLIO_CATEGORIES: Array<'ALL' | PortfolioCategory> = [
  'ALL',
  'FILM',
  'COMMERCIAL',
  'CINEMATOGRAPHY',
  'CREATIVE PROJECTS',
  'PHOTOGRAPHY',
];

/**
 * Compact production slate & editable archive index.
 * Replace or expand entries with released SCENE VAULT projects as they premiere.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'slate-01',
    index: '01',
    title: 'NARRATIVE & INDEPENDENT FILM',
    category: 'FILM',
    year: '2026',
    description:
      'Original short films, narrative scripts, and character-driven cinema crafted from development to final cut.',
    inquiryType: 'Film Production',
  },
  {
    id: 'slate-02',
    index: '02',
    title: 'BRAND FILMS & COMMERCIALS',
    category: 'COMMERCIAL',
    year: '2026',
    description:
      'Sharp campaign visuals and story-led commercial productions tailored for modern brands and organizations.',
    inquiryType: 'Commercial Video',
  },
  {
    id: 'slate-03',
    index: '03',
    title: 'CINEMATOGRAPHY & VISUAL STUDIES',
    category: 'CINEMATOGRAPHY',
    year: '2026',
    description:
      'Intentional camera language, lighting architecture, and atmospheric framing across narrative and commercial sets.',
    inquiryType: 'Cinematography',
  },
  {
    id: 'slate-04',
    index: '04',
    title: 'MUSIC VIDEOS & EXPERIMENTAL WORK',
    category: 'CREATIVE PROJECTS',
    year: '2026',
    description:
      'Collaborative visual worlds for musicians, independent artists, and bold boundary-pushing concepts.',
    inquiryType: 'Music Video',
  },
  {
    id: 'slate-05',
    index: '05',
    title: 'EDITORIAL PORTRAITURE & STILLS',
    category: 'PHOTOGRAPHY',
    year: '2026',
    description:
      'Monochrome and color editorial portraits, behind-the-scenes unit stills, and visual documentation.',
    inquiryType: 'Photography',
  },
  {
    id: 'slate-06',
    index: '06',
    title: 'DOCUMENTARY & EVENT STORIES',
    category: 'FILM',
    year: '2026',
    description:
      'Grounded documentary storytelling and cinematic coverage of cultural moments across Kathmandu and beyond.',
    inquiryType: 'Event Coverage',
  },
];
