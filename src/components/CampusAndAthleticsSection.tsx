import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS, CAMPUS_LIFE, LINKEDIN_PROOFS } from '../data/portfolioData';
import { BlockBuilder, LineSweep, WordBuilder } from './CreationEffects';

const TRACK_RECORDS = [
  ...ACHIEVEMENTS.map((item) => ({
    id: item.id,
    title: item.meet,
    subtitle: `${item.event} · ${item.meta}`,
    badge: item.result,
    year: item.year,
    proofLinks: item.proofLinks,
  })),
  ...CAMPUS_LIFE.map((item) => ({
    id: item.id,
    title: item.title,
    subtitle: `${item.organization} · ${item.location}`,
    badge: item.meta[0],
    year: item.date,
    proofLinks: item.proofLinks,
  })),
];

const ABOUT_STACK_ROWS = [
  { label: 'WEB', value: 'JavaScript · Web Apps · Responsive UI · GitHub' },
  { label: 'AI', value: 'Prompt Workflows · AI Tools · Automation' },
  { label: 'CERTIFIED', value: 'Generative AI Mastermind — Outskill (Vaibhav Sisinty)' },
  { label: 'HACKATHONS', value: 'Anavandi 2026 (24h Kochi–Munnar · Public Welfare)' },
  { label: 'ATHLETICS', value: 'Individual Champion — Kondotty Sub-District & EMEA HSS · 800M, 1500M, 3000M, 5000M & Marathon' },
  { label: 'CAMPUS', value: 'GODHA 2026 (Football, Basketball, Volleyball, Badminton, Table Tennis)' },
  { label: 'SERVICE', value: 'JAIN NSS Kochi · Gandhi Jayanti Marathon 2026' },
];

const PRINCIPLES = [
  {
    title: 'Run the full distance',
    desc: 'Endurance from 3000M track races and marathons directly fuels how I finish builds.',
  },
  {
    title: 'Ship inside 24 hours',
    desc: 'Turn raw civic and productivity problems into live working prototypes fast.',
  },
  {
    title: 'Build in public',
    desc: 'Real GitHub repositories, transparent iterations, and practical tools people use.',
  },
  {
    title: 'Community & civic focus',
    desc: 'Building welfare-minded tech in Kerala alongside JAIN NSS and JSOFT.',
  },
];

export function CampusAndAthleticsSection() {
  return (
    <>
      {/* SECTION 2: BUILT FAST. SHIPPED REAL. + TRACK & CAMPUS LOG (Video 00:22–00:28) */}
      <section id="achievements" className="border-b border-white/10 bg-[#060606] py-16 sm:py-24 lg:py-28">
        <div id="sports" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
            {/* Left Manifesto + Giant Number */}
            <div className="lg:col-span-5">
              <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
                TRACK RECORD
              </p>

              <WordBuilder
                as="h2"
                mode="char"
                wordDelayMs={36}
                agentId="typeset"
                className="mt-2 font-display text-[clamp(3rem,10vw,4.8rem)] uppercase leading-[0.88] tracking-[-0.015em] text-white"
                lines={[
                  { text: 'BUILT FAST.' },
                  { text: 'SHIPPED REAL.', className: 'text-[#FF5500]' },
                ]}
              />

              <div className="mt-4">
                <WordBuilder
                  as="p"
                  mode="char"
                  startDelayMs={180}
                  wordDelayMs={52}
                  agentId="metrics"
                  className="font-display text-[clamp(3.75rem,14vw,6.25rem)] leading-none text-[#FF5500] tabular-nums"
                  lines={[{ text: '3000M.' }]}
                />
              </div>

              <div className="mt-4">
                <WordBuilder
                  as="p"
                  mode="word"
                  startDelayMs={280}
                  wordDelayMs={32}
                  agentId="copy"
                  showCaret={false}
                  className="max-w-sm text-[13px] leading-relaxed text-zinc-400 sm:text-sm"
                  lines={[
                    {
                      text: 'Individual Champion of Kondotty Sub-District & EMEA Higher Secondary School, 800M–5000M track winner, Outskill Generative AI Mastermind graduate, and GODHA 2026 athlete.',
                    },
                  ]}
                />
              </div>
            </div>

            {/* Right Clean Hairline Rows — swept in sequentially by Speed & Metrics agents */}
            <div className="lg:col-span-7">
              <div className="divide-y divide-white/10 border-t border-b border-white/10">
                {TRACK_RECORDS.map((row, idx) => (
                  <LineSweep
                    key={row.id}
                    delayMs={idx * 55}
                    agentId={idx % 2 === 0 ? 'speed' : 'metrics'}
                  >
                    <div className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5500] sm:text-2xl">
                          {row.title}
                        </h3>
                        <div className="mt-0.5 flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-zinc-400">
                          <span>{row.subtitle}</span>
                          {row.proofLinks?.map((proof) => (
                            <a
                              key={proof.url}
                              href={proof.url}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono text-[10px] font-bold uppercase tracking-wider text-[#FF5500] transition-colors hover:text-white sm:text-[11px]"
                            >
                              <span>{proof.label}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-4 sm:text-right">
                        <span className="font-mono text-[11px] font-bold uppercase tracking-wider text-zinc-200">
                          {row.badge}
                        </span>
                        <span className="font-mono text-[11px] font-bold tabular-nums text-[#FF5500]">
                          {row.year}
                        </span>
                      </div>
                    </div>
                  </LineSweep>
                ))}
              </div>
            </div>
          </div>

          {/* Verified LinkedIn Proof Archive Grid — handled by Audit agent */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
                  VERIFIED CERTIFICATES, PUBLICATIONS &amp; UNIVERSITY POSTS
                </p>
                <WordBuilder
                  as="h3"
                  mode="char"
                  wordDelayMs={28}
                  agentId="audit"
                  className="mt-1.5 font-display text-[clamp(1.75rem,5vw,2.6rem)] uppercase leading-tight tracking-tight text-white"
                  lines={[{ text: 'CERTIFICATES, HACKATHON & SPORTS PROOF' }]}
                />
              </div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-zinc-500">
                08 VERIFIED RECORDS
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {LINKEDIN_PROOFS.map((post, idx) => (
                <BlockBuilder
                  key={post.id}
                  delayMs={(idx % 3) * 65}
                  agentId="audit"
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex h-full flex-col justify-between border border-white/12 bg-[#0E0E0E] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5500]/80"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF5500]">
                        {post.category}
                      </p>
                      <h4 className="mt-2 font-display text-2xl uppercase leading-tight tracking-tight text-white transition-colors group-hover:text-[#FF5500]">
                        {post.title}
                      </h4>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[10px] text-zinc-400 sm:text-[11px]">
                      <span className="truncate">{post.author}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-bold text-white transition-colors group-hover:text-[#FF5500]">
                        <span>{post.ctaLabel ?? 'OPEN POST'}</span>
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </a>
                </BlockBuilder>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 3: ABOUT — NOT JUST CODE. CODE THAT SHIPS. + SOLID ORANGE QUOTE BOX (Video 00:28–00:35) */}
      <section id="about" className="border-b border-white/10 bg-[#060606] py-16 sm:py-24 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div>
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
              ABOUT
            </p>
            <WordBuilder
              as="h2"
              mode="char"
              wordDelayMs={36}
              agentId="typeset"
              className="mt-2 font-display text-[clamp(3rem,10vw,4.85rem)] uppercase leading-[0.88] tracking-[-0.015em] text-white"
              lines={[
                { text: 'NOT JUST CODE.' },
                { text: 'CODE THAT SHIPS.', className: 'text-[#FF5500]' },
              ]}
            />
          </div>

          {/* 2-Column Intro Prose typed in parallel by Copy and Tokens agents */}
          <div className="mt-8 grid grid-cols-1 gap-6 border-b border-white/10 pb-12 text-[13px] leading-relaxed text-zinc-300 md:grid-cols-2 md:gap-10 sm:text-[15px]">
            <div className="min-w-0">
              <WordBuilder
                as="p"
                mode="word"
                startDelayMs={120}
                wordDelayMs={28}
                agentId="copy"
                showCaret={false}
                lines={[
                  {
                    text: "I'm Shans Mohammed Tharuvara, a student at JAIN University Kochi — JAIN School of Future Tech (JSOFT). I build web applications, personal task managers, and practical AI prompt tools designed for speed and real-world use, backed by Outskill's Generative AI Mastermind certification.",
                  },
                ]}
              />
            </div>
            <div className="min-w-0">
              <WordBuilder
                as="p"
                mode="word"
                startDelayMs={180}
                wordDelayMs={28}
                agentId="tokens"
                showCaret={false}
                lines={[
                  {
                    text: "Before and alongside software, I'm a distance runner and Individual Champion of both Kondotty Sub-District and EMEA Higher Secondary School — winning 1st Place in 800M, 1500M, and 5000M at ATHLE MAX 2024, placing at Kondotty Sub-District, playing football, basketball, volleyball, badminton, and table tennis at GODHA 2026, and finishing road marathons with JAIN NSS.",
                  },
                ]}
              />
            </div>
          </div>

          {/* 3-Column Bottom Grid matching video 00:31–00:35 */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Column 1: Education & Capabilities Table — Stack agent */}
            <BlockBuilder delayMs={40} agentId="stack" className="lg:col-span-5">
              <div className="h-full">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                  EDUCATION &amp; CAPABILITIES
                </p>
                <h3 className="mt-3 font-display text-2xl uppercase tracking-tight text-white sm:text-3xl">
                  JAIN School of Future Tech (JSOFT)
                </h3>
                <p className="mt-0.5 font-mono text-xs text-zinc-400">
                  Kochi, Kerala · 2026
                </p>

                <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10">
                  {ABOUT_STACK_ROWS.map((row, rIdx) => (
                    <LineSweep key={row.label} delayMs={rIdx * 55} agentId="stack">
                      <div className="grid grid-cols-12 gap-2 py-3 text-xs">
                        <dt className="col-span-4 font-mono font-bold uppercase tracking-wider text-zinc-500">
                          {row.label}
                        </dt>
                        <dd className="col-span-8 text-zinc-200">{row.value}</dd>
                      </div>
                    </LineSweep>
                  ))}
                </dl>
              </div>
            </BlockBuilder>

            {/* Column 2: Principles — Audit agent */}
            <BlockBuilder delayMs={100} agentId="audit" className="lg:col-span-4">
              <div className="h-full">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500]">
                  PRINCIPLES
                </p>

                <ul className="mt-4 space-y-5">
                  {PRINCIPLES.map((p, pIdx) => (
                    <li key={p.title}>
                      <LineSweep delayMs={pIdx * 65} agentId="audit">
                        <div className="flex items-start gap-3">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5500]/15 text-[#FF5500]">
                            <Check className="h-3.5 w-3.5" />
                          </span>
                          <div>
                            <p className="text-sm font-bold text-white">{p.title}</p>
                            <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{p.desc}</p>
                          </div>
                        </div>
                      </LineSweep>
                    </li>
                  ))}
                </ul>
              </div>
            </BlockBuilder>

            {/* Column 3: Solid #FF5500 Orange Quote Card — Palette & Ship agents */}
            <BlockBuilder delayMs={160} agentId="palette" className="lg:col-span-3">
              <div className="flex h-full flex-col justify-between bg-[#FF5500] p-7 text-black">
                <WordBuilder
                  as="p"
                  mode="word"
                  startDelayMs={200}
                  wordDelayMs={42}
                  agentId="ship"
                  showCaret={false}
                  showFrame={false}
                  className="font-display text-3xl uppercase leading-[0.96] tracking-tight sm:text-[2.15rem]"
                  lines={[
                    {
                      text: 'RUNNER FIRST. BUILDER ALWAYS. SHIP THE FEATURE, THEN RUN ANOTHER MILE.',
                    },
                  ]}
                />
                <p className="mt-8 font-mono text-xs font-bold uppercase tracking-widest text-black/80">
                  — SHANS.
                </p>
              </div>
            </BlockBuilder>
          </div>
        </div>
      </section>
    </>
  );
}
