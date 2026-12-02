import { motion } from 'framer-motion';
import { ArrowDown, ArrowUpRight } from 'lucide-react';
import { MagneticWrap } from './MagneticButton';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Hero() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section
      id="hero"
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-black px-6 pt-28 pb-12 text-white md:px-12 md:pt-36 md:pb-16"
    >
      {/* Subtle architectural grid & circular film-reel inspired graphic */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute top-1/2 right-[-12%] -translate-y-1/2 opacity-[0.2] md:right-[-4%] md:opacity-[0.28]">
          <div className="sv-reel-spin relative flex h-[340px] w-[340px] items-center justify-center rounded-full border border-white/25 md:h-[540px] md:w-[540px]">
            <div className="h-[74%] w-[74%] rounded-full border border-dashed border-white/25" />
            <div className="absolute flex h-[42%] w-[42%] items-center justify-center rounded-full border border-[#EC168C]/60">
              <img
                src="/images/scene-vault-logo.png"
                alt=""
                className="h-24 w-24 rounded-full object-contain opacity-65 md:h-36 md:w-36"
              />
            </div>
            {/* Sprocket dots */}
            {[0, 60, 120, 180, 240, 300].map((deg) => (
              <span
                key={deg}
                style={{ transform: `rotate(${deg}deg) translateY(-132px)` }}
                className="absolute hidden h-2.5 w-2.5 rounded-full border border-white/40 md:block"
              />
            ))}
          </div>
        </div>
      </div>

      {/* Top metadata label */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7, ease: EASE }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] items-start justify-between gap-6 border-b border-white/15 pb-6"
      >
        <div className="font-mono text-[11px] leading-relaxed tracking-[0.2em] uppercase text-[#737373] sm:text-xs">
          <p className="text-white">INDEPENDENT CREATIVE PRODUCTION HOUSE</p>
          <p className="flex items-center gap-2">
            <span className="inline-block h-1.5 w-1.5 rounded-full bg-[#EC168C]" />
            KATHMANDU, NEPAL
          </p>
        </div>

        <div className="hidden text-right font-mono text-[11px] leading-relaxed tracking-[0.2em] uppercase text-[#737373] sm:block">
          <p>27.7172° N, 85.3240° E</p>
          <p className="text-white">FRAME RATE — 24FPS</p>
        </div>
      </motion.div>

      {/* Oversized editorial typography */}
      <div className="relative z-10 mx-auto my-auto w-full max-w-[1440px] py-10 md:py-14">
        <h1 className="font-black uppercase leading-[0.86] tracking-[-0.055em] text-[14.5vw] sm:text-[13vw] lg:text-[11vw] xl:text-[10.2vw]">
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.08, ease: EASE }}
              className="block"
            >
              WE MAKE
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.18, ease: EASE }}
              className="block text-white"
            >
              VISUALS
            </motion.span>
          </span>
          <span className="block overflow-hidden">
            <motion.span
              initial={{ y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.85, delay: 0.28, ease: EASE }}
              className="block"
            >
              MATTER<span className="text-[#EC168C]">.</span>
            </motion.span>
          </span>
        </h1>
      </div>

      {/* Bottom supporting statement + CTAs */}
      <motion.div
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.42, ease: EASE }}
        className="relative z-10 mx-auto flex w-full max-w-[1440px] flex-col justify-between gap-8 border-t border-white/15 pt-8 lg:flex-row lg:items-end"
      >
        <p className="max-w-xl text-base font-light leading-relaxed text-[#F2F2F2]/85 sm:text-lg md:text-xl">
          Stories deserve more than just being told. They deserve to be seen, felt, and
          remembered.
        </p>

        <div className="flex flex-wrap items-center gap-4">
          <MagneticWrap>
            <button
              type="button"
              onClick={() => scrollTo('contact')}
              className="group inline-flex items-center gap-3 bg-[#EC168C] px-7 py-4 font-mono text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:bg-white hover:text-black"
            >
              <span>START A PROJECT</span>
              <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </MagneticWrap>

          <MagneticWrap>
            <button
              type="button"
              onClick={() => scrollTo('work')}
              className="group inline-flex items-center gap-3 border border-white/30 bg-black/60 px-7 py-4 font-mono text-xs font-medium tracking-[0.16em] uppercase text-white transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:border-[#EC168C] hover:text-[#EC168C]"
            >
              <span>EXPLORE OUR WORK</span>
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>
          </MagneticWrap>
        </div>
      </motion.div>
    </section>
  );
}
