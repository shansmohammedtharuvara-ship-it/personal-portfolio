import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { useAgentTimeline } from '../context/AgentTimelineContext';

const NAV_LINKS = [
  { label: 'Home', href: '#top', stage: 'top' },
  { label: 'Work', href: '#work', stage: 'work' },
  { label: 'Track', href: '#achievements', stage: 'achievements' },
  { label: 'About', href: '#about', stage: 'about' },
  { label: 'Gallery', href: '#gallery', stage: 'gallery' },
  { label: 'Contact', href: '#contact', stage: 'contact' },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const { activeStage, bootPhase, enabled } = useAgentTimeline();

  const headerShown = !enabled || bootPhase !== 'gather';

  return (
    <header
      className={`sticky top-0 z-40 border-b border-white/[0.06] bg-[#060606]/96 transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
        headerShown ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-2'
      }`}
    >
      <div className="mx-auto flex h-14 max-w-7xl items-center justify-center px-4 sm:px-6 lg:px-8">
        <div className="flex w-full items-center justify-between md:w-auto md:justify-center md:gap-7">
          <a
            href="#top"
            aria-label="Shans Mohammed Home"
            className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5500] font-display text-sm tracking-wide text-black transition-transform hover:scale-105 shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
          >
            S
          </a>

          <nav
            aria-label="Primary Navigation"
            className="hidden md:flex items-center gap-6 text-xs font-medium tracking-wide text-zinc-400"
          >
            {NAV_LINKS.map((link) => {
              const isActive = activeStage === link.stage;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  className={`relative py-1 transition-colors duration-150 after:absolute after:bottom-0 after:left-0 after:h-[2px] after:bg-[#FF5500] after:transition-all after:duration-200 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                    isActive
                      ? 'text-white after:w-full'
                      : 'hover:text-white after:w-0 hover:after:w-full'
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex h-10 w-10 items-center justify-center border border-white/15 text-white transition-colors hover:border-[#FF5500] hover:text-[#FF5500] md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="border-t border-white/10 bg-[#060606] px-4 py-4 md:hidden">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {NAV_LINKS.map((link) => {
              const isActive = activeStage === link.stage;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`flex min-h-[44px] items-center justify-between border-b border-white/10 py-2 font-display text-xl uppercase tracking-wide transition-colors ${
                    isActive ? 'text-[#FF5500]' : 'text-zinc-200 hover:text-[#FF5500]'
                  }`}
                >
                  <span>{link.label}</span>
                </a>
              );
            })}
          </nav>
        </div>
      )}
    </header>
  );
}
