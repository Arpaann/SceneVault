import { motion } from 'framer-motion';
import { SITE_CONFIG } from '../data/site';
import { SceneVaultLogo } from './SceneVaultLogo';

const EASE = [0.16, 1, 0.3, 1] as const;

export function About() {
  return (
    <section
      id="about"
      className="bg-white px-6 py-24 text-black md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-12 flex items-center justify-between border-b border-black/15 pb-5"
        >
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
            01 // ABOUT SCENE VAULT
          </span>
          <span className="font-mono text-xs tracking-[0.2em] uppercase text-[#EC168C]">
            STUDIO IDENTITY
          </span>
        </motion.div>

        <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-12">
          {/* Left column: Heading & visual studio mark */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, ease: EASE }}
            className="flex flex-col justify-between gap-10 lg:col-span-5"
          >
            <h2 className="text-5xl font-black leading-[0.92] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
              WE ARE
              <br />
              SCENE
              <br />
              VAULT<span className="text-[#EC168C]">.</span>
            </h2>

            {/* Small visual element featuring the SCENE VAULT logo */}
            <div className="inline-flex w-fit items-center gap-5 border border-black/15 bg-[#F2F2F2] p-5">
              <SceneVaultLogo variant="light" showWordmark={false} size={56} />
              <div className="border-l border-black/15 pl-5 font-mono text-[11px] leading-relaxed tracking-[0.16em] uppercase text-[#737373]">
                <p className="font-semibold text-black">SCENE VAULT STUDIO</p>
                <p>EST. KATHMANDU — 2026</p>
              </div>
            </div>
          </motion.div>

          {/* Right column: Editorial copy + Metadata block */}
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8, delay: 0.1, ease: EASE }}
            className="flex flex-col justify-between gap-12 lg:col-span-7"
          >
            <div className="space-y-6 text-lg leading-relaxed text-black/85 sm:text-xl md:text-2xl md:leading-[1.45]">
              <p className="font-semibold text-black">
                We are an independent creative production company driven by ideas, visuals,
                and storytelling.
              </p>
              <p className="font-normal text-black/80">
                We bring concepts to life through filmmaking, cinematography, direction, and
                creative production. From the first idea to the final frame, we believe every
                project deserves intention, creativity, and a distinct visual identity.
              </p>
              <p className="font-normal text-black/80">
                We are here to collaborate with brands, individuals, artists, and
                organizations that want to create something meaningful.
              </p>
            </div>

            {/* Metadata block */}
            <div className="grid grid-cols-1 gap-6 border-t border-black/15 pt-8 sm:grid-cols-3">
              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#737373]">
                  LOCATION
                </p>
                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-black">
                  {SITE_CONFIG.location}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#737373]">
                  INDUSTRY
                </p>
                <p className="mt-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-black">
                  {SITE_CONFIG.industry}
                </p>
              </div>

              <div>
                <p className="font-mono text-[11px] tracking-[0.18em] uppercase text-[#737373]">
                  STATUS
                </p>
                <p className="mt-2 inline-flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.14em] uppercase text-black">
                  <span className="relative flex h-2 w-2">
                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#EC168C] opacity-75" />
                    <span className="relative inline-flex h-2 w-2 rounded-full bg-[#EC168C]" />
                  </span>
                  {SITE_CONFIG.status}
                </p>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
