import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Menu, X, ArrowUpRight } from 'lucide-react';
import { NAV_ITEMS, SITE_CONFIG } from '../data/site';
import { SceneVaultLogo } from './SceneVaultLogo';

const SECTION_THEMES: Record<string, 'dark' | 'light'> = {
  hero: 'dark',
  about: 'light',
  services: 'dark',
  work: 'light',
  process: 'dark',
  team: 'light',
  contact: 'dark',
};

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [navTheme, setNavTheme] = useState<'dark' | 'light'>('dark');
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const sectionIds = ['hero', 'about', 'services', 'work', 'process', 'team', 'contact'];

    const updateNavState = () => {
      const y = window.scrollY;
      setScrolled(y > 32);

      const probeY = y + 96;
      let current = 'hero';

      for (const id of sectionIds) {
        const el = document.getElementById(id);
        if (!el) continue;
        const top = el.offsetTop;
        const height = el.offsetHeight;
        if (probeY >= top && probeY < top + height) {
          current = id;
          break;
        }
      }

      setActiveSection(current);
      setNavTheme(SECTION_THEMES[current] ?? 'dark');
    };

    updateNavState();
    window.addEventListener('scroll', updateNavState, { passive: true });
    window.addEventListener('resize', updateNavState);

    return () => {
      window.removeEventListener('scroll', updateNavState);
      window.removeEventListener('resize', updateNavState);
    };
  }, []);

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [mobileOpen]);

  const scrollToSection = (id: string) => {
    setMobileOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const isLightBar = scrolled && navTheme === 'light';
  const headerClasses = !scrolled
    ? 'bg-transparent text-white border-b border-transparent'
    : isLightBar
      ? 'bg-white/90 text-black border-b border-black/10 backdrop-blur-md'
      : 'bg-[#090909]/90 text-white border-b border-white/10 backdrop-blur-md';

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-colors duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${headerClasses}`}
      >
        <div className="mx-auto flex h-20 max-w-[1440px] items-center justify-between px-6 md:px-12">
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollToSection('hero');
            }}
            aria-label="SCENE VAULT Home"
            className="group inline-flex items-center"
          >
            <SceneVaultLogo variant={isLightBar ? 'light' : 'dark'} />
          </a>

          {/* Desktop navigation */}
          <nav aria-label="Primary Navigation" className="hidden items-center gap-8 md:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = activeSection === item.id;
              if (item.isAccent) {
                return (
                  <a
                    key={item.id}
                    href={`#${item.id}`}
                    onClick={(e) => {
                      e.preventDefault();
                      scrollToSection(item.id);
                    }}
                    className={`group inline-flex items-center gap-1.5 border px-4 py-2 font-mono text-xs font-medium tracking-[0.14em] uppercase transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'border-[#EC168C] bg-[#EC168C] text-white'
                        : 'border-[#EC168C] text-[#EC168C] hover:bg-[#EC168C] hover:text-white'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </a>
                );
              }

              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`group relative py-1 font-mono text-xs tracking-[0.16em] uppercase transition-colors duration-300 ${
                    isActive
                      ? 'text-[#EC168C]'
                      : isLightBar
                        ? 'text-black/80 hover:text-[#EC168C]'
                        : 'text-white/80 hover:text-[#EC168C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-[#EC168C] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive ? 'w-full' : 'w-0 group-hover:w-full'
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* Mobile menu button */}
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav-drawer"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="inline-flex h-11 w-11 items-center justify-center border border-current/20 transition-colors hover:border-[#EC168C] hover:text-[#EC168C] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Mobile full-screen editorial drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="fixed inset-0 z-40 flex flex-col justify-between bg-black px-6 pt-28 pb-10 text-white md:hidden"
          >
            <nav aria-label="Mobile Navigation" className="flex flex-col gap-5">
              {NAV_ITEMS.map((item, idx) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToSection(item.id);
                  }}
                  className={`group flex items-baseline justify-between border-b border-white/10 pb-4 text-3xl font-black tracking-[-0.04em] uppercase transition-colors ${
                    item.isAccent
                      ? 'text-[#EC168C]'
                      : activeSection === item.id
                        ? 'text-[#EC168C]'
                        : 'text-white hover:text-[#EC168C]'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="font-mono text-xs font-normal text-[#737373]">
                    0{idx + 1}
                  </span>
                </a>
              ))}
            </nav>

            <div className="space-y-3 border-t border-white/15 pt-6 font-mono text-xs uppercase tracking-[0.14em] text-[#737373]">
              <p className="text-white">{SITE_CONFIG.location}</p>
              <a
                href={`mailto:${SITE_CONFIG.email}`}
                className="block text-white transition-colors hover:text-[#EC168C]"
              >
                {SITE_CONFIG.email}
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
