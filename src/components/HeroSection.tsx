import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { WordBuilder } from './CreationEffects';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#080808]"
    >
      {/* Massive Full-Width Orange PORTFOLIO Backdrop with smooth bottom fade matching screenshot */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 34%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0.04) 98%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 34%, rgba(0,0,0,0.45) 72%, rgba(0,0,0,0.04) 98%)',
        }}
        className="pointer-events-none absolute inset-x-0 top-1 z-0 flex justify-center overflow-hidden select-none"
      >
        <span className="font-display text-[23vw] font-extrabold uppercase leading-[0.82] tracking-[-0.03em] text-[#FF5C00] lg:text-[19vw]">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-14 sm:px-6 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-end gap-8 lg:grid-cols-12">
          {/* Left Typographic Block matching screenshot */}
          <div className="order-2 flex flex-col justify-end pb-12 lg:order-1 lg:col-span-5 lg:pb-16">
            <div data-agent-target="hero-name" className="inline-block">
              <WordBuilder
                as="p"
                immediate
                startDelayMs={80}
                wordDelayMs={90}
                agentLabel="Copy"
                agentColor="#34D399"
                lines={[
                  {
                    text: "Hello, I'm",
                    className: 'text-sm font-medium tracking-wide text-zinc-200 sm:text-base',
                  },
                ]}
              />

              <WordBuilder
                as="h1"
                immediate
                startDelayMs={220}
                wordDelayMs={110}
                agentLabel="Typeset"
                agentColor="#FF5C00"
                className="mt-1 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-[5.5rem]"
                lines={[{ text: 'SHANS' }, { text: 'MOHAMMED.' }]}
              />
            </div>

            <div data-agent-target="hero-role" className="mt-3">
              <WordBuilder
                as="p"
                immediate
                startDelayMs={480}
                wordDelayMs={75}
                agentLabel="Palette"
                agentColor="#FACC15"
                className="inline-block bg-[#FF5C00]/16 px-2.5 py-1 font-display text-xl font-extrabold uppercase leading-none tracking-wide text-[#FF5C00] sm:text-2xl lg:text-[1.75rem]"
                lines={[{ text: 'ASPIRING SOFTWARE ENGINEER & AI BUILDER' }]}
              />
            </div>

            <WordBuilder
              as="p"
              immediate
              startDelayMs={720}
              wordDelayMs={30}
              agentLabel="Copy"
              agentColor="#34D399"
              className="mt-5 max-w-md text-sm leading-relaxed text-zinc-300 sm:text-base"
              lines={[
                {
                  text: 'Student at JAIN University Kochi (JSOFT). I build AI tools, web apps and task managers that actually ship — and compete in long-distance running.',
                },
              ]}
            />

            <div className="animate-fade-up animate-delay-300 mt-7 flex flex-wrap items-center gap-4">
              <a
                href="#work"
                className="inline-flex min-h-[44px] items-center gap-2.5 bg-[#FF5C00] px-6 py-3 text-xs font-bold uppercase tracking-[0.16em] text-black transition-all duration-150 hover:bg-[#FF7324] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
              >
                <span>VIEW WORK</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <a
                href="#contact"
                className="inline-flex min-h-[44px] items-center gap-2 border border-white/20 bg-[#080808]/75 px-5 py-3 text-xs font-bold uppercase tracking-[0.16em] text-white transition-colors duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
              >
                <span>LET&apos;S TALK</span>
              </a>
            </div>
          </div>

          {/* Center-Right Background-Removed Cutout Portrait overlapping PORTFOLIO letters */}
          <div className="order-1 flex justify-center self-end lg:order-2 lg:col-span-5">
            <div
              data-agent-target="hero-portrait"
              className="group relative flex w-full max-w-[460px] items-end justify-center pt-4 lg:pt-10"
            >
              {/* Subtle soft radial halo behind cutout portrait */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-10 inset-x-8 bottom-8 z-0 rounded-full bg-[radial-gradient(circle_at_50%_42%,rgba(255,255,255,0.16),rgba(255,92,0,0.16)_45%,transparent_72%)] blur-2xl"
              />

              {!imgError ? (
                <img
                  src={PROFILE.heroPhotoSrc}
                  alt="Shans Mohammed in tailored grey suit — monochrome cutout portrait"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  style={{
                    maskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,1) 74%, rgba(0,0,0,0.65) 88%, rgba(0,0,0,0) 100%)',
                    WebkitMaskImage:
                      'linear-gradient(to bottom, rgba(0,0,0,1) 74%, rgba(0,0,0,0.65) 88%, rgba(0,0,0,0) 100%)',
                  }}
                  className="relative z-10 h-[390px] w-auto max-w-full object-contain object-bottom grayscale contrast-[1.28] brightness-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] sm:h-[460px] lg:h-[520px]"
                />
              ) : (
                <div className="flex h-[390px] w-full items-center justify-center">
                  <span className="font-display text-3xl font-extrabold uppercase text-white">
                    {PROFILE.shortName}
                  </span>
                </div>
              )}
            </div>
          </div>

          {/* Far-Right Stacked Metrics Column matching screenshot */}
          <div
            data-agent-target="hero-metrics"
            className="order-3 flex flex-row justify-between gap-6 border-t border-white/10 pt-6 pb-10 lg:col-span-2 lg:flex-col lg:items-end lg:justify-end lg:border-t-0 lg:pt-0 lg:pb-16 lg:text-right"
          >
            <div>
              <p className="font-display text-4xl font-extrabold leading-none text-[#FF5C00] tabular-nums sm:text-5xl">
                03<span className="text-white">+</span>
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                PROJECTS SHIPPED
              </p>
            </div>

            <div>
              <p className="font-display text-4xl font-extrabold leading-none text-[#FF5C00] tabular-nums sm:text-5xl">
                24<span className="text-white">H</span>
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                HACKATHON SPRINT
              </p>
            </div>

            <div>
              <p className="font-display text-4xl font-extrabold leading-none text-[#FF5C00] tabular-nums sm:text-5xl">
                3000<span className="text-white">M</span>
              </p>
              <p className="mt-1 font-mono text-[10px] uppercase tracking-widest text-zinc-400">
                TRACK &amp; MARATHON
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
