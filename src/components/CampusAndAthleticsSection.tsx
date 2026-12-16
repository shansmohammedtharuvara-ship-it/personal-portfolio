import { useState } from 'react';
import {
  ACHIEVEMENTS,
  ATHLETIC_STATS,
  CAMPUS_LIFE,
  SKILLS,
} from '../data/portfolioData';
import { Reveal } from './Reveal';

type AthleticsFilter = 'All' | 'Track' | 'Marathon';

export function CampusAndAthleticsSection() {
  const [athleticsFilter, setAthleticsFilter] = useState<AthleticsFilter>('All');

  const filteredAchievements =
    athleticsFilter === 'All'
      ? ACHIEVEMENTS
      : ACHIEVEMENTS.filter((item) => item.category === athleticsFilter);

  return (
    <>
      {/* SECTION 2: HACKATHON & CAMPUS LIFE */}
      <section className="border-b border-white/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-4 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5C00]">
                  JAIN University Kochi · JSOFT
                </p>
                <h2 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl [text-wrap:balance]">
                  HACKATHON &amp; <span className="text-[#FF5C00]">CAMPUS LIFE</span>
                </h2>
              </div>
              <p className="max-w-md text-sm text-zinc-400">
                24-hour builds, inter-campus sports, and NSS community runs across Kochi and Munnar.
              </p>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {CAMPUS_LIFE.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 70}>
                <article className="group flex h-full flex-col justify-between border border-white/12 bg-[#111111] p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF5C00]/70">
                  <div>
                    <div className="flex flex-wrap items-center justify-between gap-2 text-xs font-semibold text-zinc-400">
                      <span className="text-[#FF5C00]">{item.date}</span>
                      <span>{item.location}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-extrabold uppercase leading-none tracking-tight text-white transition-colors group-hover:text-[#FF5C00]">
                      {item.title}
                    </h3>

                    <p className="mt-2 text-xs font-semibold uppercase tracking-wider text-zinc-400">
                      {item.organization}
                    </p>

                    <p className="mt-4 text-sm leading-relaxed text-zinc-300">
                      {item.description}
                    </p>
                  </div>

                  <div className="mt-6 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 pt-4 text-xs font-medium text-zinc-400">
                    {item.meta.map((entry, mIdx) => (
                      <span key={entry} className="inline-flex items-center gap-2">
                        <span>{entry}</span>
                        {mIdx < item.meta.length - 1 && (
                          <span aria-hidden="true" className="text-[#FF5C00]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 3: ATHLETICS / ACHIEVEMENTS */}
      <section id="achievements" className="border-b border-white/10 py-20 lg:py-28">
        <div id="sports" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="flex flex-col justify-between gap-6 border-b border-white/10 pb-8 md:flex-row md:items-end">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5C00]">
                  Track &amp; Road Endurance
                </p>
                <h2 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl lg:text-7xl [text-wrap:balance]">
                  RUNNER FIRST. <span className="text-[#FF5C00]">BUILDER ALWAYS.</span>
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Filter athletic achievements"
                className="flex items-center gap-1 border border-white/15 bg-[#111111] p-1"
              >
                {(['All', 'Track', 'Marathon'] as AthleticsFilter[]).map((tab) => {
                  const active = athleticsFilter === tab;
                  return (
                    <button
                      key={tab}
                      type="button"
                      role="tab"
                      aria-selected={active}
                      onClick={() => setAthleticsFilter(tab)}
                      className={`min-h-[40px] px-4 py-2 text-xs font-bold uppercase tracking-wider transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00] ${
                        active ? 'bg-[#FF5C00] text-black' : 'text-zinc-400 hover:text-white'
                      }`}
                    >
                      {tab}
                    </button>
                  );
                })}
              </div>
            </div>
          </Reveal>

          {/* 4-Column Stat Strip */}
          <Reveal delayMs={60}>
            <div className="mt-8 grid grid-cols-2 border border-white/12 bg-[#111111] lg:grid-cols-4">
              {ATHLETIC_STATS.map((stat, idx) => (
                <div
                  key={stat.value}
                  className={`p-6 sm:p-7 ${
                    idx < ATHLETIC_STATS.length - 1 ? 'border-b border-white/10 lg:border-r lg:border-b-0' : ''
                  } ${idx === 0 || idx === 2 ? 'border-r border-white/10 lg:border-r' : ''}`}
                >
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                    {stat.label}
                  </p>
                  <p className="mt-2 font-display text-3xl font-extrabold uppercase tracking-tight text-[#FF5C00] tabular-nums sm:text-4xl">
                    {stat.value}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>

          {/* Achievements Cards Grid */}
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
            {filteredAchievements.map((item, idx) => (
              <Reveal key={item.id} delayMs={idx * 55}>
                <article className="group flex h-full flex-col justify-between border border-white/12 bg-[#111111] p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-0.5 hover:border-[#FF5C00]/70 sm:p-7">
                  <div>
                    <div className="flex items-center justify-between gap-4 text-xs font-semibold text-zinc-400">
                      <span className="font-mono tabular-nums text-[#FF5C00]">{item.year}</span>
                      <span>{item.meta}</span>
                    </div>

                    <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5C00] sm:text-3xl">
                      {item.meet}
                    </h3>
                  </div>

                  <div className="mt-5 flex flex-wrap items-baseline justify-between gap-3 border-t border-white/10 pt-4">
                    <span className="text-sm font-semibold text-zinc-200 tabular-nums">
                      {item.event}
                    </span>
                    <span className="font-display text-xl font-extrabold uppercase tracking-wide text-[#FF5C00]">
                      {item.result}
                    </span>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 4: SKILLS / WHAT I BUILD */}
      <section className="border-b border-white/10 py-20 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="border-b border-white/10 pb-8">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#FF5C00]">
                Capabilities
              </p>
              <h2 className="mt-2 font-display text-5xl font-extrabold uppercase tracking-tight text-white sm:text-6xl [text-wrap:balance]">
                WHAT I <span className="text-[#FF5C00]">BUILD</span>
              </h2>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {SKILLS.map((skill, idx) => (
              <Reveal key={skill.index} delayMs={idx * 50}>
                <div className="group flex h-full flex-col justify-between border border-white/12 bg-[#111111] p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF5C00]/70">
                  <div>
                    <div className="flex items-center justify-between gap-4">
                      <span className="font-mono text-sm font-bold tabular-nums text-[#FF5C00]">
                        {skill.index}
                      </span>
                      <span className="text-xs font-medium text-zinc-400">{skill.focus}</span>
                    </div>

                    <h3 className="mt-4 font-display text-3xl font-extrabold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5C00]">
                      {skill.title}
                    </h3>

                    <p className="mt-3 text-sm leading-relaxed text-zinc-300">
                      {skill.description}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
