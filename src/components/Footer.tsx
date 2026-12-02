import { ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/site';

export function Footer() {
  const scrollTo = (id: string) => {
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <footer className="border-t border-white/15 bg-black px-6 pt-20 pb-12 text-white md:px-12 md:pt-28">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-14 border-b border-white/15 pb-16 lg:grid-cols-12">
          {/* Oversized wordmark + statement */}
          <div className="space-y-6 lg:col-span-6">
            <h2 className="text-6xl font-black leading-[0.86] tracking-[-0.055em] uppercase sm:text-8xl">
              SCENE
              <br />
              VAULT<span className="text-[#EC168C]">.</span>
            </h2>
            <p className="max-w-md text-base text-[#737373] sm:text-lg">
              {SITE_CONFIG.tagline}
            </p>
          </div>

          {/* Navigation */}
          <div className="space-y-4 lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#737373]">
              NAVIGATION
            </p>
            <ul className="space-y-2.5 font-mono text-xs tracking-[0.14em] uppercase">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollTo(item.id);
                    }}
                    className="inline-block text-white/85 transition-colors hover:text-[#EC168C]"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4 lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#737373]">
              CONTACT
            </p>
            <div className="space-y-2.5 font-mono text-xs">
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="block break-all text-white transition-colors hover:text-[#EC168C]"
              >
                {SITE_CONFIG.email}
              </a>
              {SITE_CONFIG.phones.map((phone) => (
                <a
                  key={phone.href}
                  href={phone.href}
                  className="block text-[#F2F2F2]/75 transition-colors hover:text-[#EC168C]"
                >
                  {phone.display}
                </a>
              ))}
            </div>
          </div>

          {/* Editable Social Links (renders actual links when added in src/data/site.ts) */}
          <div className="space-y-4 lg:col-span-2">
            <p className="font-mono text-[11px] tracking-[0.2em] uppercase text-[#737373]">
              CHANNELS
            </p>
            {SITE_CONFIG.socialLinks.length > 0 ? (
              <ul className="space-y-2.5 font-mono text-xs tracking-[0.14em] uppercase">
                {SITE_CONFIG.socialLinks.map((social) => (
                  <li key={social.href}>
                    <a
                      href={social.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-[#EC168C]"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-[#EC168C]" />
                    </a>
                  </li>
                ))}
              </ul>
            ) : (
              <div className="space-y-2.5 font-mono text-xs">
                <a
                  href={SITE_CONFIG.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-white/85 transition-colors hover:text-[#EC168C]"
                >
                  <span>WHATSAPP</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#EC168C]" />
                </a>
                <p className="text-[11px] leading-relaxed tracking-[0.12em] uppercase text-[#737373]">
                  SOCIAL CHANNELS OPENING SOON
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal & Location Bar */}
        <div className="flex flex-col justify-between gap-4 pt-8 font-mono text-[11px] tracking-[0.16em] uppercase text-[#737373] sm:flex-row sm:items-center">
          <p>© 2026 SCENE VAULT. ALL RIGHTS RESERVED.</p>
          <p className="text-white/70">{SITE_CONFIG.closingLine}</p>
          <p>{SITE_CONFIG.location}.</p>
        </div>
      </div>
    </footer>
  );
}
