import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import {
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_ITEMS,
  type PortfolioCategory,
} from '../data/portfolio';

const EASE = [0.16, 1, 0.3, 1] as const;

interface PortfolioProps {
  onCommissionSimilar: (inquiryType: string) => void;
}

export function Portfolio({ onCommissionSimilar }: PortfolioProps) {
  const [selectedCategory, setSelectedCategory] = useState<'ALL' | PortfolioCategory>('ALL');

  const filteredItems =
    selectedCategory === 'ALL'
      ? PORTFOLIO_ITEMS
      : PORTFOLIO_ITEMS.filter((item) => item.category === selectedCategory);

  return (
    <section
      id="work"
      className="bg-white px-6 py-16 text-black md:px-12 md:py-24"
    >
      <div className="mx-auto max-w-[1440px]">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.7, ease: EASE }}
          className="mb-10 flex flex-col justify-between gap-6 border-b border-black/15 pb-7 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-3 font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
              03 // PRODUCTION SLATE & ARCHIVE
            </p>
            <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-5xl md:text-6xl">
              SELECTED WORK<span className="text-[#EC168C]">.</span>
            </h2>
            <p className="mt-3 max-w-xl text-sm text-[#737373] sm:text-base">
              A collection of stories, frames, and creative experiments. Debut releases
              in active development — accepting new commissions for 2026.
            </p>
          </div>

          {/* Category Filters */}
          <div
            role="tablist"
            aria-label="Filter work slate by category"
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
                  className={`border px-3 py-1.5 font-mono text-[11px] tracking-[0.14em] uppercase transition-all duration-300 ${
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

        {/* Compact typographic two-column slate (no large placeholder images) */}
        <div className="grid grid-cols-1 border-t border-l border-black/15 md:grid-cols-2">
          {filteredItems.map((project, idx) => (
            <motion.button
              key={project.id}
              type="button"
              onClick={() => onCommissionSimilar(project.inquiryType)}
              data-cursor="expand"
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.6, delay: (idx % 2) * 0.05, ease: EASE }}
              className="group relative flex flex-col justify-between gap-5 border-r border-b border-black/15 bg-white p-6 text-left transition-colors duration-300 hover:bg-[#F2F2F2] sm:p-8"
            >
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-[#EC168C] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
              />

              <div className="flex w-full items-center justify-between gap-4 font-mono text-[11px] tracking-[0.16em] uppercase text-[#737373]">
                <div className="flex items-center gap-3">
                  <span className="font-semibold text-[#EC168C]">{project.index}</span>
                  <span>/</span>
                  <span className="text-black">{project.category}</span>
                  <span>—</span>
                  <span>{project.year}</span>
                </div>

                <span className="inline-flex items-center gap-1.5 text-black transition-colors group-hover:text-[#EC168C]">
                  <span className="hidden sm:inline">INQUIRE</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>

              <div className="space-y-2">
                <h3 className="text-xl font-black tracking-[-0.03em] uppercase text-black transition-colors duration-300 group-hover:text-[#EC168C] sm:text-2xl">
                  {project.title}
                </h3>
                <p className="max-w-xl text-sm leading-relaxed text-[#737373]">
                  {project.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
