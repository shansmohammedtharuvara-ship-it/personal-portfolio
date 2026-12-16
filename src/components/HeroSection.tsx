import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { useState } from 'react';
import { MARQUEE_ITEMS, PROFILE } from '../data/portfolioData';

export function HeroSection() {
  const [imgError, setImgError] = useState(false);

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/10">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-14 sm:px-6 lg:px-8 lg:pt-16 lg:pb-20">
        <div className="grid grid-cols-1 items-stretch gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Typographic Impact Column */}
          <div className="flex flex-col justify-between lg:col-span-7">
            <div>
              <p className="animate-fade-up text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                PORTFOLIO · 2026
              </p>

              <h1 className="animate-fade-up animate-delay-100 mt-4 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-[6.25rem] [text-wrap:balance]">
                {PROFILE.shortName}
              </h1>

              <p className="animate-fade-up animate-delay-200 mt-2 font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight text-[#FF5C00] sm:text-5xl lg:text-[3.5rem] [text-wrap:balance]">
                STUDENT · BUILDER · ATHLETE
              </p>

              <p className="animate-fade-up animate-delay-300 mt-6 max-w-xl text-base leading-relaxed text-zinc-300 sm:text-lg">
                I build AI tools, web apps and task managers. And I run long distance.
              </p>

              <div className="animate-fade-up animate-delay-300 mt-5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-medium text-zinc-400 sm:text-sm">
                <span>{PROFILE.roleTitle}</span>
                <span aria-hidden="true" className="text-[#FF5C00]">
                  ·
                </span>
                <span>{PROFILE.location}</span>
              </div>
            </div>

            <div className="animate-fade-up animate-delay-300 mt-8 lg:mt-10">
              <div className="mb-6 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-bold uppercase tracking-[0.16em] text-zinc-400">
                <span className="text-white">&ldquo;NOT JUST CODE. CODE THAT SHIPS.&rdquo;</span>
                <span aria-hidden="true" className="text-[#FF5C00]">
                  /
                </span>
                <span>&ldquo;BUILT FAST. SHIPPED REAL.&rdquo;</span>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <a
                  href="#work"
                  className="inline-flex min-h-[46px] items-center gap-2 bg-[#FF5C00] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black transition-all duration-150 hover:bg-[#FF7324] active:scale-[0.99] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
                >
                  <span>View My Work</span>
                  <ArrowDownRight className="h-4 w-4" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex min-h-[46px] items-center gap-2 border border-white/25 bg-transparent px-6 py-3 text-sm font-bold uppercase tracking-wider text-white transition-all duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                >
                  <span>Let&apos;s Work Together</span>
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </div>
          </div>

          {/* Right Portrait Container (Real Photo in Black & White + Orange Rim Glow) */}
          <div className="relative flex flex-col lg:col-span-5">
            <div className="group relative flex-1 overflow-hidden border border-[#FF5C00]/35 bg-[#111111] shadow-[0_0_65px_-18px_rgba(255,92,0,0.55)]">
              {/* Signature orange radial glow behind & around subject */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -inset-6 z-0 bg-[radial-gradient(circle_at_70%_45%,rgba(255,92,0,0.5),transparent_65%)] opacity-90 transition-opacity duration-300 group-hover:opacity-100"
              />

              <div className="relative z-10 h-[440px] w-full sm:h-[520px] lg:h-full lg:min-h-[540px]">
                {!imgError ? (
                  <img
                    src={PROFILE.heroPhotoSrc}
                    alt="Shans Mohammed in a grey suit inside a car, styled in black and white with an orange glow"
                    referrerPolicy="no-referrer"
                    onError={() => setImgError(true)}
                    className="h-full w-full object-cover object-[60%_68%] grayscale contrast-125 brightness-110 transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                  />
                ) : (
                  <div className="flex h-full w-full flex-col items-center justify-center bg-[#141414] p-8 text-center">
                    <p className="font-display text-3xl font-extrabold uppercase text-white">
                      {PROFILE.shortName}
                    </p>
                    <p className="mt-2 text-sm text-zinc-400">
                      JAIN School of Future Tech · Kochi
                    </p>
                  </div>
                )}

                {/* Warm orange rim wash & bottom contrast scrim */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_75%_35%,rgba(255,92,0,0.22),transparent_55%)] mix-blend-screen"
                />
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0A0A]/95 via-[#0A0A0A]/15 to-transparent"
                />

                {/* Bottom Caption */}
                <div className="absolute right-0 bottom-0 left-0 z-20 p-5 sm:p-6">
                  <p className="text-xs font-semibold uppercase tracking-widest text-[#FF5C00]">
                    {PROFILE.displaySignature}
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-zinc-200">
                    {PROFILE.subtitleRole}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Infinite Orange & Black Marquee Strip */}
      <div className="marquee-wrapper border-t border-white/10 bg-[#FF5C00] py-3.5 text-black select-none">
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dupIndex) => (
            <div key={dupIndex} className="flex items-center">
              {MARQUEE_ITEMS.map((item, idx) => (
                <div key={`${dupIndex}-${idx}`} className="flex items-center">
                  <span className="font-display text-2xl font-extrabold uppercase tracking-wider sm:text-3xl whitespace-nowrap px-4">
                    {item}
                  </span>
                  <span aria-hidden="true" className="text-xl font-black text-black/75">
                    •
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
