import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { SERVICES } from '../data/site';

const EASE = [0.16, 1, 0.3, 1] as const;

interface ServicesProps {
  onSelectService: (inquiryType: string) => void;
}

export function Services({ onSelectService }: ServicesProps) {
  return (
    <section
      id="services"
      className="bg-[#090909] px-6 py-24 text-white md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
              02 // CAPABILITIES & DISCIPLINES
            </p>
            <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
              WHAT WE CREATE<span className="text-[#EC168C]">.</span>
            </h2>
          </div>

          <p className="max-w-md font-mono text-xs leading-relaxed tracking-[0.12em] uppercase text-[#737373]">
            SELECT ANY DISCIPLINE TO START A PROJECT INQUIRY TAILORED TO YOUR PRODUCTION.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 border-t border-l border-white/15 md:grid-cols-2 lg:grid-cols-4">
          {SERVICES.map((service, idx) => (
            <motion.button
              key={service.number}
              type="button"
              onClick={() => onSelectService(service.inquiryType)}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.65, delay: idx * 0.05, ease: EASE }}
              className="group relative flex min-h-[260px] flex-col justify-between border-r border-b border-white/15 bg-[#090909] p-7 text-left transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-black md:p-8"
            >
              {/* Pink top highlight bar on hover */}
              <span
                aria-hidden="true"
                className="absolute top-0 left-0 h-[2px] w-0 bg-[#EC168C] transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:w-full"
              />

              <div className="flex items-start justify-between">
                <span className="font-mono text-3xl font-semibold tracking-[-0.04em] text-[#737373] transition-colors duration-300 group-hover:text-[#EC168C]">
                  {service.number}
                </span>
                <ArrowUpRight className="h-5 w-5 text-[#EC168C] transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-1" />
              </div>

              <div className="mt-10 space-y-3">
                <h3 className="text-lg font-extrabold tracking-[-0.02em] uppercase text-white transition-colors duration-300 group-hover:text-[#EC168C]">
                  {service.title}
                </h3>
                <p className="text-sm leading-relaxed text-[#737373] transition-colors duration-300 group-hover:text-[#F2F2F2]/85">
                  {service.description}
                </p>
              </div>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
