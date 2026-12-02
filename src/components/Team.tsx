import { motion } from 'framer-motion';
import { ArrowUpRight, Linkedin, Mail, Phone } from 'lucide-react';
import { TEAM_MEMBERS } from '../data/site';

const EASE = [0.16, 1, 0.3, 1] as const;

export function Team() {
  return (
    <section
      id="team"
      className="bg-[#F2F2F2] px-6 py-24 text-black md:px-12 md:py-36"
    >
      <div className="mx-auto max-w-[1440px]">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.75, ease: EASE }}
          className="mb-14 flex flex-col justify-between gap-6 border-b border-black/15 pb-8 lg:flex-row lg:items-end"
        >
          <div>
            <p className="mb-4 font-mono text-xs tracking-[0.2em] uppercase text-[#737373]">
              05 // LEADERSHIP & CREATIVE COLLECTIVE
            </p>
            <h2 className="text-4xl font-black leading-[0.94] tracking-[-0.045em] uppercase sm:text-6xl md:text-7xl">
              THE PEOPLE BEHIND THE FRAME<span className="text-[#EC168C]">.</span>
            </h2>
          </div>

          <p className="max-w-sm text-base font-medium text-black/80 sm:text-lg">
            Three people. Different perspectives. One creative vision.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-3">
          {TEAM_MEMBERS.map((member, idx) => (
            <motion.article
              key={member.index}
              initial={{ opacity: 0, y: 28 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.75, delay: idx * 0.1, ease: EASE }}
              className="group flex flex-col justify-between border border-black/10 bg-white"
            >
              <div>
                {/* Portrait with B&W default -> Color on hover */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-[#090909]">
                  <img
                    src={member.image}
                    alt={`${member.name} — ${member.role}`}
                    loading="lazy"
                    decoding="async"
                    style={{ objectPosition: member.imagePosition ?? 'center' }}
                    className="h-full w-full object-cover grayscale transition-all duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03] group-hover:grayscale-0"
                  />
                  <div className="pointer-events-none absolute top-4 left-4 bg-black/85 px-3 py-1 font-mono text-[10px] tracking-[0.18em] uppercase text-white">
                    MEMBER {member.index}
                  </div>
                </div>

                {/* Member Details */}
                <div className="space-y-3 p-7">
                  <p className="font-mono text-[11px] font-medium tracking-[0.16em] uppercase text-[#EC168C]">
                    {member.role}
                  </p>
                  <h3 className="text-2xl font-black tracking-[-0.03em] uppercase text-black">
                    {member.name}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#737373]">
                    {member.description}
                  </p>
                </div>
              </div>

              {/* Direct Contact Links */}
              <div className="space-y-2 border-t border-black/10 px-7 py-5 font-mono text-xs">
                {member.email && member.emailHref && (
                  <a
                    href={member.emailHref}
                    className="flex items-center gap-3 text-black transition-colors duration-200 hover:text-[#EC168C]"
                  >
                    <Mail className="h-4 w-4 shrink-0 text-[#EC168C]" />
                    <span className="truncate">{member.email}</span>
                  </a>
                )}

                <a
                  href={member.phoneHref}
                  className="flex items-center gap-3 text-black transition-colors duration-200 hover:text-[#EC168C]"
                >
                  <Phone className="h-4 w-4 shrink-0 text-[#EC168C]" />
                  <span>{member.phone}</span>
                </a>

                {member.linkedin && (
                  <a
                    href={member.linkedin}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group/link flex items-center justify-between text-black transition-colors duration-200 hover:text-[#EC168C]"
                  >
                    <span className="flex items-center gap-3">
                      <Linkedin className="h-4 w-4 shrink-0 text-[#EC168C]" />
                      <span>LINKEDIN PROFILE</span>
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 text-[#EC168C] transition-transform duration-200 group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5" />
                  </a>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
