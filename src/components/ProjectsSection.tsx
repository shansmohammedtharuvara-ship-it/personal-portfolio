import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BlockBuilder, WordBuilder } from './CreationEffects';
import { Reveal } from './Reveal';

interface WorkBentoItem {
  number: string;
  id: string;
  title: string;
  category: string;
  summary: string;
  bullets: string[];
  stack: string[];
  repoUrl?: string;
  proofLinks?: { label: string; url: string }[];
  details: string;
  location: string;
  year: string;
}

const WORK_CARDS: WorkBentoItem[] = [
  {
    number: '01',
    id: 'personal-task-manager',
    title: 'PERSONAL TASK MANAGER',
    category: 'Web Application',
    summary:
      'A personal task manager web app built to plan, track, and finish daily tasks with speed.',
    bullets: [
      'Built clean task creation, tracking, and daily completion workflow',
      'Designed around fast browser execution with zero visual bloat',
      'Open-source repository shipped and maintained on GitHub',
    ],
    stack: ['Web', 'JavaScript', 'GitHub'],
    repoUrl: 'https://github.com/shansmohammedtharuvara-ship-it/personal-task-manger',
    details:
      'Focused personal productivity software designed to replace noisy task boards with crisp daily planning and reliable execution.',
    location: 'Kochi, Kerala',
    year: '2026',
  },
  {
    number: '02',
    id: 'anavandi-hackathon',
    title: 'ANAVANDI HACKATHON',
    category: '24-Hour Civic Sprint',
    summary:
      'Public Transport, Water & Coast, and Public Welfare solution built in 24 hours from Kochi to Munnar.',
    bullets: [
      'Engineered under the Public Transport / Water & Coast / Public Welfare track',
      'Built and pitched live during 23–24 September 2026 across Kochi & Munnar',
      'Awarded Certificate of Participation by JAIN School of Future Tech',
    ],
    stack: ['Public Welfare Tech', 'Rapid Prototyping', 'JSOFT'],
    proofLinks: [
      {
        label: 'Proof 1',
        url: 'https://www.linkedin.com/posts/karthik-krishnan-_do-dreams-come-trueeidk-maybe-yes-they-ugcPost-7517643136018341890-BeKE',
      },
      {
        label: 'Teammate Post',
        url: 'https://www.linkedin.com/posts/fayasismael_an-unforgettable-journey-at-anavandi-hackathon-ugcPost-7509296076147888128-HaID',
      },
    ],
    details:
      '24-hour hackathon hosted by JAIN School of Future Tech (JSOFT) focused on solving real-world civic and transport challenges for a better Kerala.',
    location: 'Kochi to Munnar',
    year: 'Sept 2026',
  },
  {
    number: '03',
    id: 'ai-builder-lab',
    title: 'AI BUILDER LAB',
    category: 'AI Tools & Automation',
    summary:
      'AI tools, prompt architectures, and automation experiments built rapidly and shared in public.',
    bullets: [
      'Structured prompt engineering and lightweight AI-assisted web utilities',
      'Automation workflows that turn raw ideas into functional interfaces fast',
      'Continuous shipping cadence built in public for real feedback',
    ],
    stack: ['AI Tools', 'Prompts', 'Automation', 'Web'],
    details:
      'Ongoing collection of practical AI experiments, prompt workflows, and developer productivity utilities built at JSOFT.',
    location: 'JSOFT Kochi',
    year: '2026',
  },
  {
    number: '04',
    id: 'athletics-campus',
    title: 'ATHLETICS & GODHA',
    category: 'Track · Road · Campus',
    summary:
      'Sub-district track medalist, Gandhi Jayanti Marathon finisher, and multi-sport competitor.',
    bullets: [
      '2nd Place 3000M & 3rd Place 1500M — Kondotty Sub District School Games',
      'Competed in Football, Basketball, Volleyball, Badminton & Table Tennis at GODHA 2026',
      'Finisher — Gandhi Jayanti Marathon 2026 with JAIN NSS Kochi',
    ],
    stack: ['Football', 'Basketball', 'Volleyball', 'Badminton', 'Table Tennis', 'Marathon'],
    proofLinks: [
      {
        label: 'Football',
        url: 'https://www.linkedin.com/posts/shans-mohammed-tharuvara-617b2539a_godha2026-footballdiaries-annualsportsandgames-activity-7523475382709157888-4yuf',
      },
      {
        label: 'Marathon',
        url: 'https://www.linkedin.com/posts/jain-university-kochi_jainkochi-jainnss-gandhijayanti2026-ugcPost-7512758434262327296-655S',
      },
    ],
    details:
      'Competitive distance running and university athletics across football, basketball, volleyball, badminton, and table tennis shaping endurance and teamwork.',
    location: 'Kochi & Kondotty',
    year: '2024–2026',
  },
];

const STACK_STRIP = [
  'Web Development',
  'AI Tools & Prompts',
  'Task & Productivity Apps',
  'Hackathon Prototyping',
  'Public Welfare Tech',
  'JavaScript',
  'GitHub',
  'Teamwork & Leadership',
];

export function ProjectsSection() {
  const [selected, setSelected] = useState<WorkBentoItem | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setSelected(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <section id="work" className="border-b border-white/10 bg-[#080808]">
      <div className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8 lg:py-28">
        {/* Header Row matching 00:09–00:11 */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-10 lg:grid-cols-12">
          <div data-agent-target="work-heading" className="lg:col-span-6">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
              SELECTED WORK
            </p>
            <WordBuilder
              as="h2"
              wordDelayMs={95}
              agentLabel="Layout"
              agentColor="#FACC15"
              className="mt-2 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-7xl lg:text-8xl"
              lines={[{ text: 'WORK THAT' }, { text: 'SHIPS.' }]}
            />
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:items-end">
            <WordBuilder
              as="p"
              startDelayMs={160}
              wordDelayMs={32}
              agentLabel="Copy"
              agentColor="#34D399"
              className="max-w-md text-sm leading-relaxed text-zinc-400 lg:text-right"
              lines={[
                {
                  text: 'Production web apps, 24-hour hackathon prototypes, and AI experiments — built fast and backed by competitive athletics discipline.',
                },
              ]}
            />

            <Reveal className="w-full max-w-md">
              <div
                data-agent-target="work-stats"
                className="grid w-full grid-cols-3 border border-white/12 bg-[#101010]"
              >
                <div className="border-r border-white/10 px-4 py-3">
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                    03<span className="text-[#FF5C00]">.</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    CORE BUILDS
                  </p>
                </div>
                <div className="border-r border-white/10 px-4 py-3">
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                    24<span className="text-[#FF5C00]">H</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    HACKATHON
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="font-display text-3xl font-extrabold text-white tabular-nums">
                    05<span className="text-[#FF5C00]">+</span>
                  </p>
                  <p className="font-mono text-[10px] uppercase tracking-wider text-zinc-400">
                    RACE PODIUMS
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>

        {/* 2-Column Dark Bento Grid matching 00:11–00:20 */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {WORK_CARDS.map((card, idx) => (
            <BlockBuilder
              key={card.id}
              delayMs={idx * 90}
              agentLabel={idx % 2 === 0 ? 'Grid' : 'Ship'}
              agentColor={idx % 2 === 0 ? '#60A5FA' : '#FF5C00'}
            >
              <article
                data-agent-target={`work-card-${card.number}`}
                className="group flex h-full flex-col justify-between border border-white/12 bg-[#101010] p-7 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF5C00]/75 sm:p-8"
              >
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-5xl font-extrabold leading-none text-[#FF5C00] tabular-nums">
                      {card.number}
                    </span>
                    <span className="font-mono text-[11px] uppercase tracking-widest text-zinc-400">
                      {card.category} · {card.year}
                    </span>
                  </div>

                  <WordBuilder
                    as="h3"
                    startDelayMs={idx * 80}
                    wordDelayMs={75}
                    agentLabel="Tokens"
                    agentColor="#A78BFA"
                    className="mt-5 font-display text-3xl font-extrabold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5C00] sm:text-4xl"
                    lines={[{ text: card.title }]}
                  />

                  <WordBuilder
                    as="p"
                    startDelayMs={idx * 80 + 140}
                    wordDelayMs={28}
                    agentLabel="Copy"
                    agentColor="#34D399"
                    className="mt-2.5 text-sm leading-relaxed text-zinc-300"
                    lines={[{ text: card.summary }]}
                  />

                  <ul className="mt-5 space-y-2 border-t border-white/10 pt-5 text-xs leading-relaxed text-zinc-400 sm:text-sm">
                    {card.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2.5">
                        <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5C00]" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] text-zinc-400">
                    {card.stack.map((item, sIdx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span>{item}</span>
                        {sIdx < card.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#FF5C00]">
                            ·
                          </span>
                        )}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSelected(card)}
                      className="inline-flex min-h-[38px] items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-white transition-colors hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                    >
                      <span>DETAILS</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {card.repoUrl && (
                      <a
                        href={card.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#FF5C00] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                      >
                        <span>GITHUB</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    )}

                    {card.proofLinks?.map((proof) => (
                      <a
                        key={proof.url}
                        href={proof.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 font-mono text-xs font-bold uppercase tracking-wider text-[#FF5C00] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
                      >
                        <span>{proof.label}</span>
                        <ExternalLink className="h-3.5 w-3.5" />
                      </a>
                    ))}
                  </div>
                </div>
              </article>
            </BlockBuilder>
          ))}
        </div>
      </div>

      {/* Horizontal Stack Strip matching 00:21 */}
      <div className="marquee-wrapper border-t border-white/10 bg-[#0D0D0D] py-4 select-none">
        <div className="mx-auto mb-1 max-w-7xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
            STACK I SHIP WITH
          </p>
        </div>
        <div className="animate-marquee flex items-center">
          {[0, 1].map((dup) => (
            <div key={dup} className="flex items-center">
              {STACK_STRIP.map((tech, idx) => (
                <div key={`${dup}-${idx}`} className="flex items-center">
                  <span className="px-5 font-display text-2xl font-extrabold uppercase tracking-wide text-white sm:text-3xl whitespace-nowrap">
                    {tech}
                  </span>
                  <span aria-hidden="true" className="font-mono text-lg font-bold text-[#FF5C00]">
                    +
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Project Detail Modal */}
      {selected && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="work-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-4 backdrop-blur-sm"
          onClick={() => setSelected(null)}
        >
          <div
            className="w-full max-w-xl border border-white/20 bg-[#101010] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF5C00]">
                  {selected.number} · {selected.category} · {selected.location}
                </p>
                <h3
                  id="work-modal-title"
                  className="mt-1 font-display text-4xl font-extrabold uppercase tracking-tight text-white"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-[#FF5C00] hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-zinc-300 sm:text-base">
              {selected.details}
            </p>

            <ul className="mt-5 space-y-2.5 text-sm text-zinc-200">
              {selected.bullets.map((b) => (
                <li key={b} className="flex items-start gap-2.5">
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5C00]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[42px] border border-white/20 px-4 py-2 text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                Close
              </button>
              {selected.proofLinks?.map((proof) => (
                <a
                  key={proof.url}
                  href={proof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#FF5C00] px-4 py-2 text-xs font-bold uppercase tracking-wider text-[#FF5C00] transition-colors hover:bg-[#FF5C00] hover:text-black"
                >
                  <span>{proof.label}</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              ))}
              {selected.repoUrl && (
                <a
                  href={selected.repoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF5C00] px-5 py-2 text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#FF7324]"
                >
                  <span>Open on GitHub</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
