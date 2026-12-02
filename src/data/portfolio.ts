export type PortfolioCategory =
  | 'FILM'
  | 'COMMERCIAL'
  | 'CINEMATOGRAPHY'
  | 'CREATIVE PROJECTS'
  | 'PHOTOGRAPHY';

export interface PortfolioItem {
  id: string;
  title: string;
  category: PortfolioCategory;
  year: string;
  description: string;
  image: string;
  inquiryType: string;
  /** Replace with actual production notes when adding real SCENE VAULT releases */
  visualApproach: string;
  isPlaceholderStudy: boolean;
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
 * Editable portfolio entries.
 * Replace image paths, titles, years, and descriptions with real SCENE VAULT projects as they launch.
 * Note: Current entries are artistic visual studies / concept placeholders with no fabricated client credits.
 */
export const PORTFOLIO_ITEMS: PortfolioItem[] = [
  {
    id: 'study-01',
    title: 'ROOFTOP NOCTURNE — STUDY 01',
    category: 'FILM',
    year: '2026',
    description:
      'An atmospheric narrative study exploring twilight silhouettes, natural urban sodium glow, and quiet human tension above Kathmandu.',
    image: '/images/work/work-01.svg',
    inquiryType: 'Film Production',
    visualApproach:
      'Natural dusk ambient light paired with sharp rim separation and deliberate handheld framing.',
    isPlaceholderStudy: true,
  },
  {
    id: 'study-02',
    title: 'MONOLITH IN MOTION',
    category: 'COMMERCIAL',
    year: '2026',
    description:
      'High-contrast editorial campaign frame built around architectural shadow play, monochrome tailoring, and razor-sharp spotlight geometry.',
    image: '/images/work/work-02.jpg',
    inquiryType: 'Commercial Video',
    visualApproach:
      'Hard volumetric key beam against raw concrete surfaces with anamorphic flare accents.',
    isPlaceholderStudy: true,
  },
  {
    id: 'study-03',
    title: 'OPTICS & SHADOW',
    category: 'CINEMATOGRAPHY',
    year: '2026',
    description:
      'A tactile camera and lens test examining shallow depth of field, specular highlight roll-off, and low-key studio illumination.',
    image: '/images/work/work-03.jpg',
    inquiryType: 'Cinematography',
    visualApproach:
      'Wide-open cinema prime optics capturing metallic texture and subtle magenta spill.',
    isPlaceholderStudy: true,
  },
  {
    id: 'study-04',
    title: 'CHOREOGRAPHY IN HAZE',
    category: 'CREATIVE PROJECTS',
    year: '2026',
    description:
      'Experimental movement piece capturing suspended motion, atmospheric haze, and expressive silhouette storytelling for artists and musicians.',
    image: '/images/work/work-04.jpg',
    inquiryType: 'Music Video',
    visualApproach:
      'Overhead diffused softbox balanced against crisp directional pink-tinted backlighting.',
    isPlaceholderStudy: true,
  },
  {
    id: 'study-05',
    title: 'BLUE HOUR HORIZON',
    category: 'CINEMATOGRAPHY',
    year: '2026',
    description:
      'Wide-format visual study of misty valley roads, shifting monsoon cloud formations, and natural scale in deep tonal contrast.',
    image: '/images/work/work-05.svg',
    inquiryType: 'Cinematography',
    visualApproach:
      '2.39:1 widescreen framing crafted for unhurried pacing and environmental immersion.',
    isPlaceholderStudy: true,
  },
  {
    id: 'study-06',
    title: 'BEHIND THE SOFTBOX',
    category: 'PHOTOGRAPHY',
    year: '2026',
    description:
      'Minimalist studio portraiture series exploring stillness, monochrome character framing, and timeless editorial light shaping.',
    image: '/images/work/work-06.svg',
    inquiryType: 'Photography',
    visualApproach:
      'Medium-format contrast discipline with clean negative space and sculpted tonal gradation.',
    isPlaceholderStudy: true,
  },
];
