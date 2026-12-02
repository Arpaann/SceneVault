import { motion } from 'framer-motion';
import { PROCESS_STEPS } from '../data/site';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Process() {
  return (
    <section
      id="process"
      className="bg-black px-6 py-24 text-white md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-16 flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-end"
        >
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
              04 // WORKFLOW & EXECUTION
            </p>
            <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
              FROM IDEA TO FRAME<span className="text-[#EC168C]">.</span>
            </h2>
          </div>

          <p className="max-w-sm font-mono text-xs leading-relaxed tracking-[0.14em] uppercase text-[#737373]">
            FOUR DISCIPLINED STAGES FROM INITIAL SPARK TO FINAL DELIVERY.
          </p>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Desktop horizontal baseline */}
          <div
            aria-hidden="true"
            className="absolute top-6 right-0 left-0 hidden h-[1px] bg-white/15 lg:block"
          />

          <div className="grid grid-cols-1 gap-10 border-l border-white/15 pl-7 md:grid-cols-2 lg:grid-cols-4 lg:gap-8 lg:border-l-0 lg:pl-0">
            {PROCESS_STEPS.map((step, idx) => (
              <motion.div
                key={step.number}
                initial={{ opacity: 0, y: 28 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.7, delay: idx * 0.1, ease: EASE }}
                className="group relative flex flex-col justify-between lg:pt-14"
              >
                {/* Timeline node */}
                <span
                  aria-hidden="true"
                  className="absolute top-1.5 -left-[33px] flex h-3 w-3 items-center justify-center rounded-full border border-[#EC168C] bg-black transition-transform duration-300 group-hover:scale-125 lg:top-[18px] lg:left-0"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#EC168C]" />
                </span>

                <div className="space-y-4 border-b border-white/10 pb-8 lg:border-b-0 lg:pb-0">
                  <div className="font-mono text-xs tracking-[0.2em] uppercase text-[#EC168C]">
                    STAGE {step.number}
                  </div>
                  <h3 className="text-2xl font-black tracking-[-0.03em] uppercase text-white transition-colors duration-300 group-hover:text-[#EC168C]">
                    {step.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#737373] transition-colors duration-300 group-hover:text-[#F2F2F2]/85 sm:text-base">
                    {step.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
