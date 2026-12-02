import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowUpRight, X } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
  type PortfolioItem,
} from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

interface PortfolioProps {
  onCommissionSimilar: (inquiryType: string) => void;
}

export function Portfolio({ onCommissionSimilar }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | PortfolioCategory>('ALL');
  const [activeProject, setActiveProject] = useState<PortfolioItem | null>(null);

  const filteredItems =
    selectedCategory === 'ALL'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setActiveProject(null);
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <section
      id="work"
      className="bg-white px-6 py-24 text-black md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-12 flex flex-col justify-between gap-8 border-b border-black/15 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
              03 // PORTFOLIO & VISUAL STUDIES
            </p>
            <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
              SELECTED WORK<span className="text-[#EC168C]">.</span>
            </h2>
            <p className="mt-5 max-w-xl text-base text-[#737373] sm:text-lg">
              A collection of stories, frames, and creative experiments.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap gap-2"
          >
            {PORTFOLIO_CATEGORIES.map((category) => {
              const active = selectedCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(category)}
                  className={`border px-3.5 py-2 font-mono text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ${
                    active
                      ? 'border-black bg-black text-white'
                      : 'border-black/15 bg-transparent text-[#737373] hover:border-[#EC168C] hover:text-[#EC168C]'
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </motion.div>

        {/* Two-column editorial grid */}
        <div className="grid grid-cols-1 gap-x-10 gap-y-16 md:grid-cols-2">
          {filteredItems.map((project, idx) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: (idx % 2) * 0.08, ease: EASE }}
              className="group"
            >
              <button
                type="button"
                onClick={() => setActiveProject(project)}
                data-cursor="expand"
                className="block w-full text-left"
              >
                {/* Cinematic frame */}
                <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#090909]">
                  <img
                    src={project.image}
                    alt={`${project.title} — ${project.category}`}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.04] group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute inset-0 border border-black/10 transition-colors duration-300 group-hover:border-[#EC168C]/60" />
                  <div className="pointer-events-none absolute top-4 left-4 bg-black/80 px-3 py-1 font-mono text-[10px] tracking-[0.16em] uppercase text-white backdrop-blur-sm">
                    {project.category}
                  </div>
                </div>

                {/* Metadata & title */}
                <div className="mt-5 flex items-start justify-between gap-4 border-b border-black/15 pb-5">
                  <div className="space-y-2">
                    <div className="flex items-center gap-3 font-mono text-[11px] tracking-[0.16em] uppercase text-[#737373]">
                      <span>{project.year}</span>
                      <span>—</span>
                      <span>
                        {project.isPlaceholderStudy ? 'VISUAL CONCEPT STUDY' : project.category}
                      </span>
                    </div>
                    <h3 className="text-2xl font-black tracking-[-0.03em] uppercase text-black transition-colors duration-300 group-hover:text-[#EC168C] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="max-w-lg text-sm leading-relaxed text-[#737373]">
                      {project.description}
                    </p>
                  </div>

                  <span className="mt-1 inline-flex h-11 w-11 shrink-0 items-center justify-center border border-black/20 text-black transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:border-[#EC168C] group-hover:bg-[#EC168C] group-hover:text-white">
                    <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </span>
                </div>
              </button>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Editorial frame lightbox modal */}
      <AnimatePresence>
        {activeProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={() => setActiveProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm sm:p-8"
            role="dialog"
            aria-modal="true"
            aria-labelledby="portfolio-modal-title"
          >
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.98 }}
              transition={{ duration: 0.35, ease: EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto border border-white/15 bg-[#090909] text-white"
            >
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                aria-label="Close project preview"
                className="absolute top-4 right-4 z-10 inline-flex h-10 w-10 items-center justify-center border border-white/25 bg-black/80 text-white transition-colors hover:border-[#EC168C] hover:bg-[#EC168C]"
              >
                <X className="h-5 w-5" />
              </button>

              <div className="aspect-[16/10] w-full overflow-hidden bg-black">
                <img
                  src={activeProject.image}
                  alt={activeProject.title}
                  className="h-full w-full object-cover"
                />
              </div>

              <div className="space-y-6 p-6 sm:p-10">
                <div className="flex flex-wrap items-center gap-3 font-mono text-xs tracking-[0.16em] uppercase text-[#737373]">
                  <span className="text-[#EC168C]">{activeProject.category}</span>
                  <span>/</span>
                  <span>{activeProject.year}</span>
                  {activeProject.isPlaceholderStudy && (
                    <>
                      <span>/</span>
                      <span>CONCEPT PLACEHOLDER FRAME</span>
                    </>
                  )}
                </div>

                <h3
                  id="portfolio-modal-title"
                  className="text-3xl font-black tracking-[-0.03em] uppercase sm:text-4xl"
                >
                  {activeProject.title}
                </h3>

                <p className="text-base leading-relaxed text-[#F2F2F2]/85">
                  {activeProject.description}
                </p>

                <div className="border-t border-white/15 pt-5">
                  <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#737373]">
                    VISUAL APPROACH
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-white/80">
                    {activeProject.visualApproach}
                  </p>
                </div>

                <div className="flex flex-wrap items-center justify-between gap-4 border-t border-white/15 pt-6">
                  <button
                    type="button"
                    onClick={() => {
                      const type = activeProject.inquiryType;
                      setActiveProject(null);
                      onCommissionSimilar(type);
                    }}
                    className="group inline-flex items-center gap-3 bg-[#EC168C] px-6 py-3.5 font-mono text-xs font-medium tracking-[0.16em] uppercase text-white transition-colors hover:bg-white hover:text-black"
                  >
                    <span>COMMISSION A PROJECT LIKE THIS</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>

                  <button
                    type="button"
                    onClick={() => setActiveProject(null)}
                    className="border border-white/25 px-5 py-3.5 font-mono text-xs tracking-[0.16em] uppercase text-white/80 transition-colors hover:border-white hover:text-white"
                  >
                    CLOSE FRAME
                  </button>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
