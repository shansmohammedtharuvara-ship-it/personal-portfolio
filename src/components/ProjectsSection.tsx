import { ArrowUpRight, ExternalLink, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import type { AgentId } from '../context/AgentTimelineContext';
import { BlockBuilder, LineSweep, WordBuilder } from './CreationEffects';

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
  cardAgent: AgentId;
  titleAgent: AgentId;
  bulletAgent: AgentId;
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
    cardAgent: 'grid',
    titleAgent: 'typeset',
    bulletAgent: 'copy',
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
    cardAgent: 'layout',
    titleAgent: 'palette',
    bulletAgent: 'audit',
  },
  {
    number: '03',
    id: 'ai-builder-lab',
    title: 'AI BUILDER LAB',
    category: 'AI Tools & Automation',
    summary:
      'AI tools, prompt architectures, and automation experiments built rapidly and shared in public.',
    bullets: [
      'Completed Generative AI Mastermind certification by Outskill (Vaibhav Sisinty)',
      'Structured prompt engineering and lightweight AI-assisted web utilities',
      'Automation workflows that turn raw ideas into functional interfaces fast',
    ],
    stack: ['Gen AI Mastermind', 'AI Tools', 'Prompts', 'Web'],
    proofLinks: [
      {
        label: 'Certificate',
        url: '/assets/aistudio/Shans_Mohammed_Certificate_55c01a12.pdf',
      },
    ],
    details:
      'Ongoing collection of practical AI experiments, prompt workflows, and developer productivity utilities built at JSOFT — backed by Outskill’s Generative AI Mastermind Certificate of Completion.',
    location: 'JSOFT Kochi',
    year: '2026',
    cardAgent: 'tokens',
    titleAgent: 'ship',
    bulletAgent: 'stack',
  },
  {
    number: '04',
    id: 'athletics-campus',
    title: 'ATHLETICS & GODHA',
    category: 'Track · Road · Campus',
    summary:
      'Individual Champion of Kondotty Sub-District & EMEA HSS, multi-event track winner, and GODHA 2026 athlete.',
    bullets: [
      'Individual Champion — Kondotty Sub-District & EMEA Higher Secondary School',
      '1st Place 800M, 1500M & 5000M — ATHLE MAX 2024; 2nd (3000M) & 3rd (1500M) Kondotty Sub-District',
      'GODHA 2026 Football, Basketball, Volleyball, Badminton & Table Tennis + Gandhi Jayanti Marathon',
    ],
    stack: ['Individual Champion', '5000M', '3000M', 'Football', 'GODHA 2026'],
    proofLinks: [
      {
        label: 'Certificates',
        url: '/assets/aistudio/certificates_of_athletics_99c32838.pdf',
      },
      {
        label: 'Football',
        url: 'https://www.linkedin.com/posts/shans-mohammed-tharuvara-617b2539a_godha2026-footballdiaries-annualsportsandgames-activity-7523475382709157888-4yuf',
      },
    ],
    details:
      'Individual Champion of both Kondotty Sub-District and EMEA Higher Secondary School, 1st Place winner across 800M/1500M/5000M (ATHLE MAX 2024), Kondotty Sub-District podium finisher, and university multi-sport athlete.',
    location: 'Kochi & Kondotty',
    year: '2024–2026',
    cardAgent: 'speed',
    titleAgent: 'metrics',
    bulletAgent: 'audit',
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
    <section id="work" className="border-b border-white/10 bg-[#060606]">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8 lg:py-28">
        {/* Header Row matching video 00:09–00:11 */}
        <div className="grid grid-cols-1 items-end gap-8 border-b border-white/10 pb-10 lg:grid-cols-12">
          <div className="lg:col-span-6">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
              SELECTED WORK
            </p>
            <WordBuilder
              as="h2"
              mode="char"
              wordDelayMs={36}
              agentId="typeset"
              className="mt-2 font-display text-[clamp(3.25rem,11vw,5.75rem)] uppercase leading-[0.88] tracking-[-0.015em] text-white"
              lines={[{ text: 'WORK THAT' }, { text: 'SHIPS.' }]}
            />
          </div>

          <div className="flex flex-col justify-between gap-6 lg:col-span-6 lg:items-end">
            <WordBuilder
              as="p"
              mode="word"
              startDelayMs={100}
              wordDelayMs={34}
              agentId="copy"
              showCaret={false}
              className="max-w-md text-[13px] leading-relaxed text-zinc-400 sm:text-sm lg:text-right"
              lines={[
                {
                  text: 'Production web apps, 24-hour hackathon prototypes, and AI experiments — built fast and backed by competitive athletics discipline.',
                },
              ]}
            />

            <BlockBuilder delayMs={120} agentId="metrics" className="w-full max-w-md">
              <div className="grid w-full grid-cols-3 border border-white/12 bg-[#0E0E0E]">
                <div className="border-r border-white/10 px-4 py-3">
                  <p className="font-display text-3xl text-white tabular-nums sm:text-4xl">
                    03<span className="text-[#FF5500]">.</span>
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 sm:text-[10px]">
                    CORE BUILDS
                  </p>
                </div>
                <div className="border-r border-white/10 px-4 py-3">
                  <p className="font-display text-3xl text-white tabular-nums sm:text-4xl">
                    24<span className="text-[#FF5500]">H</span>
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 sm:text-[10px]">
                    HACKATHON
                  </p>
                </div>
                <div className="px-4 py-3">
                  <p className="font-display text-3xl text-white tabular-nums sm:text-4xl">
                    05<span className="text-[#FF5500]">+</span>
                  </p>
                  <p className="font-mono text-[9px] uppercase tracking-wider text-zinc-400 sm:text-[10px]">
                    RACE PODIUMS
                  </p>
                </div>
              </div>
            </BlockBuilder>
          </div>
        </div>

        {/* 2-Column Dark Bento Grid matching video 00:11–00:20 */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {WORK_CARDS.map((card, idx) => (
            <BlockBuilder
              key={card.id}
              delayMs={(idx % 2) * 90}
              agentId={card.cardAgent}
            >
              <article className="group flex h-full flex-col justify-between border border-white/12 bg-[#0E0E0E] p-6 transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-1 hover:border-[#FF5500]/75 sm:p-8">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <span className="font-display text-4xl leading-none text-[#FF5500] tabular-nums sm:text-5xl">
                      {card.number}
                    </span>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-zinc-400 sm:text-[11px]">
                      {card.category} · {card.year}
                    </span>
                  </div>

                  <div className="mt-4">
                    <WordBuilder
                      as="h3"
                      mode="char"
                      startDelayMs={60 + (idx % 2) * 80}
                      wordDelayMs={28}
                      agentId={card.titleAgent}
                      className="font-display text-[clamp(1.9rem,6vw,2.6rem)] uppercase leading-[0.95] tracking-tight text-white transition-colors group-hover:text-[#FF5500]"
                      lines={[{ text: card.title }]}
                    />
                  </div>

                  <div className="mt-2.5">
                    <WordBuilder
                      as="p"
                      mode="word"
                      startDelayMs={160 + (idx % 2) * 80}
                      wordDelayMs={32}
                      agentId={card.bulletAgent}
                      showCaret={false}
                      showFrame={false}
                      className="text-sm leading-relaxed text-zinc-300"
                      lines={[{ text: card.summary }]}
                    />
                  </div>

                  <ul className="mt-5 space-y-2.5 border-t border-white/10 pt-5 text-xs leading-relaxed text-zinc-400 sm:text-[13px]">
                    {card.bullets.map((b, bIdx) => (
                      <li key={b}>
                        <LineSweep
                          delayMs={180 + bIdx * 80}
                          agentId={card.bulletAgent}
                        >
                          <div className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5500]"
                            />
                            <span>{b}</span>
                          </div>
                        </LineSweep>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-7 flex flex-wrap items-center justify-between gap-4 border-t border-white/10 pt-5">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[10px] text-zinc-400 sm:text-[11px]">
                    {card.stack.map((item, sIdx) => (
                      <span key={item} className="inline-flex items-center gap-2">
                        <span>{item}</span>
                        {sIdx < card.stack.length - 1 && (
                          <span aria-hidden="true" className="text-[#FF5500]">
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
                      className="inline-flex min-h-[38px] items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-white transition-colors hover:text-[#FF5500] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
                    >
                      <span>DETAILS</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </button>

                    {card.repoUrl && (
                      <a
                        href={card.repoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[38px] items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5500] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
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
                        className="inline-flex min-h-[38px] items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5500] transition-colors hover:text-white whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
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

      {/* Horizontal Stack Strip matching video 00:21 */}
      <BlockBuilder agentId="stack">
        <div className="marquee-wrapper border-t border-white/10 bg-[#0B0B0B] py-4 select-none">
          <div className="mx-auto mb-1.5 max-w-7xl px-4 sm:px-6 lg:px-8">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-zinc-500">
              STACK I SHIP WITH
            </p>
          </div>
          <div className="animate-marquee flex items-center">
            {[0, 1].map((dup) => (
              <div key={dup} className="flex items-center">
                {STACK_STRIP.map((tech, idx) => (
                  <div key={`${dup}-${idx}`} className="flex items-center">
                    <span className="px-5 font-display text-2xl uppercase tracking-wide text-white sm:text-3xl whitespace-nowrap">
                      {tech}
                    </span>
                    <span aria-hidden="true" className="font-mono text-lg font-bold text-[#FF5500]">
                      +
                    </span>
                  </div>
                ))}
              </div>
            ))}
          </div>
        </div>
      </BlockBuilder>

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
            className="w-full max-w-xl border border-white/20 bg-[#0E0E0E] p-6 sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/10 pb-4">
              <div>
                <p className="font-mono text-xs font-bold uppercase tracking-widest text-[#FF5500]">
                  {selected.number} · {selected.category} · {selected.location}
                </p>
                <h3
                  id="work-modal-title"
                  className="mt-1 font-display text-4xl uppercase tracking-tight text-white"
                >
                  {selected.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close details"
                className="inline-flex h-11 w-11 items-center justify-center border border-white/15 text-zinc-300 transition-colors hover:border-[#FF5500] hover:text-white"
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
                  <span aria-hidden="true" className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#FF5500]" />
                  <span>{b}</span>
                </li>
              ))}
            </ul>

            <div className="mt-7 flex flex-wrap items-center justify-end gap-3 border-t border-white/10 pt-5">
              <button
                type="button"
                onClick={() => setSelected(null)}
                className="min-h-[42px] border border-white/20 px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-white hover:text-white"
              >
                Close
              </button>
              {selected.proofLinks?.map((proof) => (
                <a
                  key={proof.url}
                  href={proof.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-2 border border-[#FF5500] px-4 py-2 font-mono text-xs font-bold uppercase tracking-wider text-[#FF5500] transition-colors hover:bg-[#FF5500] hover:text-black"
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
                  className="inline-flex min-h-[42px] items-center gap-2 bg-[#FF5500] px-5 py-2 font-mono text-xs font-bold uppercase tracking-wider text-black transition-colors hover:bg-[#FF6E26]"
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
