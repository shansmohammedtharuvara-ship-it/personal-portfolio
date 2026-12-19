import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { useAgentTimeline } from '../context/AgentTimelineContext';
import { PROFILE } from '../data/portfolioData';
import { BlockBuilder, WordBuilder } from './CreationEffects';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);
  const { enabled, bootPhase } = useAgentTimeline();

  const backdropReady = !enabled || bootPhase !== 'gather';

  return (
    <section
      id="top"
      className="relative overflow-hidden border-b border-white/10 bg-[#060606]"
    >
      {/* Massive Full-Width Orange PORTFOLIO Backdrop matching video 00:02–00:04 */}
      <div
        aria-hidden="true"
        style={{
          maskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 36%, rgba(0,0,0,0.48) 72%, rgba(0,0,0,0.03) 98%)',
          WebkitMaskImage:
            'linear-gradient(to bottom, rgba(0,0,0,1) 36%, rgba(0,0,0,0.48) 72%, rgba(0,0,0,0.03) 98%)',
        }}
        className={`pointer-events-none absolute inset-x-0 top-1 z-0 flex justify-center overflow-hidden select-none transition-[opacity,transform] duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          backdropReady ? 'opacity-100 scale-100' : 'opacity-0 scale-[1.03]'
        }`}
      >
        <span className="font-display text-[22vw] uppercase leading-[0.84] tracking-[-0.02em] text-[#FF5500] lg:text-[18.8vw]">
          PORTFOLIO
        </span>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-12 sm:px-6 sm:pt-16 lg:px-8 lg:pt-20">
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12 lg:gap-4">
          {/* Left Typographic Column — dedicated timeline: Copy -> Typeset -> Palette -> Copy -> Ship */}
          <div className="order-2 flex flex-col justify-end pb-10 lg:order-1 lg:col-span-5 lg:pb-16">
            <div className="inline-block">
              <WordBuilder
                as="p"
                immediate
                mode="char"
                startDelayMs={200}
                wordDelayMs={38}
                agentId="copy"
                lines={[
                  {
                    text: "Hello, I'm",
                    className: 'font-sans text-sm font-medium tracking-[0.01em] text-zinc-200 sm:text-base',
                  },
                ]}
              />

              <div className="mt-1">
                <WordBuilder
                  as="h1"
                  immediate
                  mode="char"
                  startDelayMs={380}
                  wordDelayMs={52}
                  agentId="typeset"
                  className="font-display text-[clamp(3.4rem,13.5vw,5.9rem)] uppercase leading-[0.86] tracking-[-0.015em] text-white"
                  lines={[{ text: 'SHANS' }, { text: 'MOHAMMED.' }]}
                />
              </div>
            </div>

            <div className="mt-2.5">
              <WordBuilder
                as="p"
                immediate
                mode="char"
                startDelayMs={820}
                wordDelayMs={24}
                agentId="palette"
                className="font-display text-[clamp(1.35rem,5.1vw,1.95rem)] uppercase leading-[0.95] tracking-[0.01em] text-[#FF5500]"
                lines={[
                  { text: 'ASPIRING SOFTWARE' },
                  { text: 'ENGINEER & AI BUILDER' },
                ]}
              />
            </div>

            <div className="mt-4">
              <WordBuilder
                as="p"
                immediate
                mode="word"
                startDelayMs={1150}
                wordDelayMs={40}
                agentId="copy"
                showCaret={false}
                className="max-w-sm text-[13px] leading-relaxed text-zinc-300 sm:text-[14.5px]"
                lines={[
                  {
                    text: 'Student at JAIN University Kochi (JSOFT). I build AI tools, web apps and task managers that actually ship — and compete in long-distance running.',
                  },
                ]}
              />
            </div>

            <BlockBuilder
              immediate
              delayMs={1350}
              agentId="ship"
              className="mt-6 inline-block"
            >
              <div className="flex flex-wrap items-center gap-3 sm:gap-4">
                <a
                  href="#work"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[3px] bg-[#FF5500] px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-white transition-all duration-150 hover:bg-[#FF6E26] active:scale-[0.98] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white sm:px-6 sm:text-xs"
                >
                  <span>VIEW WORK</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[42px] items-center gap-2 rounded-[3px] border border-white/18 bg-[#060606]/80 px-5 py-2.5 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-zinc-200 transition-colors duration-150 hover:border-[#FF5500] hover:text-[#FF5500] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] sm:text-xs"
                >
                  <span>LET&apos;S TALK</span>
                </a>
              </div>
            </BlockBuilder>

            <div className="mt-7 flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-[10px] uppercase tracking-[0.14em] text-zinc-500 sm:text-[11px]">
              <span>BASED IN KOCHI, INDIA</span>
              <span aria-hidden="true" className="text-[#FF5500]">
                ·
              </span>
              <span>JSOFT 2026</span>
              <span aria-hidden="true" className="text-[#FF5500]">
                ·
              </span>
              <span>OPEN TO INTERNSHIPS</span>
            </div>
          </div>

          {/* Center-Right Background-Removed Suit Portrait — framed by Layout, revealed by Portrait agent */}
          <div className="order-1 flex justify-center self-end lg:order-2 lg:col-span-5">
            <BlockBuilder
              immediate
              delayMs={240}
              agentId="portrait"
              className="w-full max-w-[460px]"
            >
              <div className="group relative flex w-full items-end justify-center pt-2 lg:pt-8">
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-6 inset-x-4 bottom-6 z-0 rounded-full bg-[radial-gradient(circle_at_50%_40%,rgba(255,255,255,0.14),rgba(255,85,0,0.14)_42%,transparent_72%)]"
                />

                {!imgError ? (
                  <img
                    src={PROFILE.heroPhotoSrc}
                    alt="Shans Mohammed in tailored grey suit — monochrome cutout portrait"
                    fetchPriority="high"
                    decoding="async"
                    onError={() => setImgError(true)}
                    style={{
                      maskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 74%, rgba(0,0,0,0.65) 89%, rgba(0,0,0,0) 100%)',
                      WebkitMaskImage:
                        'linear-gradient(to bottom, rgba(0,0,0,1) 74%, rgba(0,0,0,0.65) 89%, rgba(0,0,0,0) 100%)',
                    }}
                    className="relative z-10 h-[330px] w-auto max-w-full object-contain object-bottom grayscale contrast-[1.3] brightness-[1.06] transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.02] sm:h-[450px] lg:h-[530px]"
                  />
                ) : (
                  <div className="flex h-[330px] w-full items-center justify-center sm:h-[450px]">
                    <span className="font-display text-3xl uppercase text-white">
                      {PROFILE.shortName}
                    </span>
                  </div>
                )}
              </div>
            </BlockBuilder>
          </div>

          {/* Far-Right Stacked Metrics Column — built by Metrics agent */}
          <div className="order-3 border-t border-white/10 pt-5 pb-10 lg:col-span-2 lg:border-t-0 lg:pt-0 lg:pb-16">
            <BlockBuilder immediate delayMs={950} agentId="metrics">
              <div className="flex flex-row justify-between gap-4 lg:flex-col lg:items-end lg:gap-7 lg:text-right">
                <div>
                  <p className="font-display text-4xl leading-none text-[#FF5500] tabular-nums sm:text-5xl">
                    03<span className="text-white">+</span>
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px]">
                    PROJECTS SHIPPED
                  </p>
                </div>

                <div>
                  <p className="font-display text-4xl leading-none text-[#FF5500] tabular-nums sm:text-5xl">
                    24<span className="text-white">H</span>
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px]">
                    HACKATHON SPRINT
                  </p>
                </div>

                <div>
                  <p className="font-display text-4xl leading-none text-[#FF5500] tabular-nums sm:text-5xl">
                    3000<span className="text-white">M</span>
                  </p>
                  <p className="mt-1 font-mono text-[9px] uppercase tracking-[0.16em] text-zinc-400 sm:text-[10px]">
                    TRACK &amp; MARATHON
                  </p>
                </div>
              </div>
            </BlockBuilder>
          </div>
        </div>
      </div>
    </section>
  );
}
