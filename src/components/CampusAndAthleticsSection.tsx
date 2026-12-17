import { ArrowUpRight, Check, ExternalLink } from 'lucide-react';
import { ACHIEVEMENTS, CAMPUS_LIFE, LINKEDIN_PROOFS } from '../data/portfolioData';
import { BlockBuilder, WordBuilder } from './CreationEffects';
import { Reveal } from './Reveal';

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
  { label: 'HACKATHONS', value: 'Anavandi 2026 (24h Kochi–Munnar · Public Welfare)' },
  { label: 'ATHLETICS', value: '800M · 1500M · 3000M · Road Marathon Runner' },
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
      {/* SECTION 2: BUILT FAST. SHIPPED REAL. + TRACK & CAMPUS LOG (00:22–00:28) */}
      <section id="achievements" className="border-b border-white/10 bg-[#080808] py-20 lg:py-28">
        <div id="sports" className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
            {/* Left Manifesto + Giant Number */}
            <div className="lg:col-span-5">
              <div data-agent-target="track-record-title">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                  TRACK RECORD
                </p>

                <WordBuilder
                  as="h2"
                  wordDelayMs={95}
                  agentLabel="Layout"
                  agentColor="#FACC15"
                  className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl"
                  lines={[
                    { text: 'BUILT FAST.' },
                    { text: 'SHIPPED REAL.', className: 'text-[#FF5C00]' },
                  ]}
                />

                <div className="mt-4">
                  <WordBuilder
                    as="p"
                    startDelayMs={260}
                    wordDelayMs={120}
                    agentLabel="Metrics"
                    agentColor="#2DD4BF"
                    className="font-display text-6xl font-extrabold leading-none text-[#FF5C00] tabular-nums sm:text-7xl lg:text-8xl"
                    lines={[{ text: '3000M.' }]}
                  />
                </div>

                <WordBuilder
                  as="p"
                  startDelayMs={380}
                  wordDelayMs={32}
                  agentLabel="Copy"
                  agentColor="#34D399"
                  className="mt-4 max-w-sm text-sm leading-relaxed text-zinc-400"
                  lines={[
                    {
                      text: 'Competitive track medalist, multi-sport GODHA 2026 competitor, and marathon finisher bringing long-distance grit to 24-hour builds.',
                    },
                  ]}
                />
              </div>
            </div>

            {/* Right Clean Hairline Rows List with LinkedIn Proof Links */}
            <div className="lg:col-span-7">
              <div
                data-agent-target="track-record-list"
                className="divide-y divide-white/10 border-t border-b border-white/10"
              >
                {TRACK_RECORDS.map((row, idx) => (
                  <Reveal key={row.id} delayMs={idx * 40}>
                    <div className="group flex flex-col justify-between gap-2 py-4 transition-colors hover:bg-white/[0.02] sm:flex-row sm:items-center sm:px-2">
                      <div className="min-w-0">
                        <h3 className="font-display text-xl font-extrabold uppercase tracking-tight text-white transition-colors group-hover:text-[#FF5C00] sm:text-2xl">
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
                              className="inline-flex items-center gap-1 font-mono text-[11px] font-bold uppercase tracking-wider text-[#FF5C00] transition-colors hover:text-white"
                            >
                              <span>{proof.label}</span>
                              <ExternalLink className="h-3 w-3" />
                            </a>
                          ))}
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-4 sm:text-right">
                        <span className="font-mono text-xs font-bold uppercase tracking-wider text-zinc-200">
                          {row.badge}
                        </span>
                        <span className="font-mono text-xs font-bold tabular-nums text-[#FF5C00]">
                          {row.year}
                        </span>
                      </div>
                    </div>
                  </Reveal>
                ))}
              </div>
            </div>
          </div>

          {/* Verified LinkedIn Proof Archive Grid */}
          <div className="mt-16 border-t border-white/10 pt-12">
            <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-end">
              <div>
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                  VERIFIED PUBLICATIONS &amp; UNIVERSITY POSTS
                </p>
                <WordBuilder
                  as="h3"
                  wordDelayMs={80}
                  agentLabel="Audit"
                  agentColor="#FB7185"
                  className="mt-1.5 font-display text-3xl font-extrabold uppercase tracking-tight text-white sm:text-4xl"
                  lines={[{ text: 'HACKATHON & SPORTS PROOF ON LINKEDIN' }]}
                />
              </div>
              <p className="font-mono text-xs uppercase tracking-wider text-zinc-500">
                06 VERIFIED POSTS
              </p>
            </div>

            <div className="mt-6 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {LINKEDIN_PROOFS.map((post, idx) => (
                <BlockBuilder
                  key={post.id}
                  delayMs={idx * 55}
                  agentLabel="Audit"
                  agentColor="#60A5FA"
                >
                  <a
                    href={post.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    data-agent-target={post.id}
                    className="group flex h-full flex-col justify-between border border-white/12 bg-[#101010] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#FF5C00]/80"
                  >
                    <div>
                      <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#FF5C00]">
                        {post.category}
                      </p>
                      <h4 className="mt-2 font-display text-2xl font-extrabold uppercase leading-tight tracking-tight text-white transition-colors group-hover:text-[#FF5C00]">
                        {post.title}
                      </h4>
                    </div>

                    <div className="mt-5 flex items-center justify-between gap-2 border-t border-white/10 pt-3 font-mono text-[11px] text-zinc-400">
                      <span className="truncate">{post.author}</span>
                      <span className="inline-flex shrink-0 items-center gap-1 font-bold text-white transition-colors group-hover:text-[#FF5C00]">
                        <span>OPEN POST</span>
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

      {/* SECTION 3: ABOUT — NOT JUST CODE. CODE THAT SHIPS. + SOLID ORANGE QUOTE BOX (00:28–00:35) */}
      <section id="about" className="border-b border-white/10 bg-[#080808] py-20 lg:py-28">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div data-agent-target="about-heading">
            <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
              ABOUT
            </p>
            <WordBuilder
              as="h2"
              wordDelayMs={90}
              agentLabel="Typography"
              agentColor="#F472B6"
              className="mt-2 font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl lg:text-7xl"
              lines={[
                { text: 'NOT JUST CODE.' },
                { text: 'CODE THAT SHIPS.', className: 'text-[#FF5C00]' },
              ]}
            />
          </div>

          <div className="mt-8 grid grid-cols-1 gap-6 border-b border-white/10 pb-12 text-sm leading-relaxed text-zinc-300 md:grid-cols-2 md:gap-10 sm:text-base">
            <WordBuilder
              as="p"
              startDelayMs={150}
              wordDelayMs={26}
              agentLabel="Copy"
              agentColor="#34D399"
              lines={[
                {
                  text: "I'm Shans Mohammed Tharuvara, a student at JAIN University Kochi — JAIN School of Future Tech (JSOFT). I build web applications, personal task managers, and practical AI prompt tools designed for speed and real-world use.",
                },
              ]}
            />
            <WordBuilder
              as="p"
              startDelayMs={260}
              wordDelayMs={26}
              agentLabel="Polish"
              agentColor="#C084FC"
              lines={[
                {
                  text: "Before and alongside software, I'm a distance runner — competing in 800M, 1500M, 3000M track races, representing green house and sub-district squads, playing football, basketball, volleyball, badminton, and table tennis at GODHA 2026, and finishing road marathons with JAIN NSS.",
                },
              ]}
            />
          </div>

          {/* 3-Column Bottom Grid matching 00:31–00:35 */}
          <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-12">
            {/* Column 1: Education & Stack Table */}
            <BlockBuilder
              delayMs={60}
              agentLabel="Stack"
              agentColor="#38BDF8"
              className="lg:col-span-5"
            >
              <div data-agent-target="about-education" className="h-full">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                  EDUCATION &amp; CAPABILITIES
                </p>
                <h3 className="mt-3 font-display text-2xl font-extrabold uppercase tracking-tight text-white">
                  JAIN School of Future Tech (JSOFT)
                </h3>
                <p className="mt-0.5 font-mono text-xs text-zinc-400">
                  Kochi, Kerala · 2026
                </p>

                <dl className="mt-6 divide-y divide-white/10 border-t border-b border-white/10">
                  {ABOUT_STACK_ROWS.map((row) => (
                    <div
                      key={row.label}
                      className="grid grid-cols-12 gap-2 py-3 text-xs"
                    >
                      <dt className="col-span-4 font-mono font-bold uppercase tracking-wider text-zinc-500">
                        {row.label}
                      </dt>
                      <dd className="col-span-8 text-zinc-200">{row.value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </BlockBuilder>

            {/* Column 2: Principles */}
            <BlockBuilder
              delayMs={120}
              agentLabel="Audit"
              agentColor="#FB7185"
              className="lg:col-span-4"
            >
              <div data-agent-target="about-principles" className="h-full">
                <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                  PRINCIPLES
                </p>

                <ul className="mt-4 space-y-5">
                  {PRINCIPLES.map((p) => (
                    <li key={p.title} className="flex items-start gap-3">
                      <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FF5C00]/15 text-[#FF5C00]">
                        <Check className="h-3.5 w-3.5" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-white">{p.title}</p>
                        <p className="mt-0.5 text-xs leading-relaxed text-zinc-400">{p.desc}</p>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>
            </BlockBuilder>

            {/* Column 3: Solid #FF5C00 Orange Quote Card matching 00:32–00:35 */}
            <BlockBuilder
              delayMs={180}
              agentLabel="Ship"
              agentColor="#FF5C00"
              className="lg:col-span-3"
            >
              <div
                data-agent-target="about-quote-box"
                className="flex h-full flex-col justify-between bg-[#FF5C00] p-7 text-black"
              >
                <WordBuilder
                  as="p"
                  startDelayMs={200}
                  wordDelayMs={55}
                  agentLabel="Ship"
                  agentColor="#FACC15"
                  className="font-display text-3xl font-extrabold uppercase leading-[0.95] tracking-tight sm:text-4xl"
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
