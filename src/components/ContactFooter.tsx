import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { BlockBuilder, WordBuilder } from './CreationEffects';

export function ContactFooter() {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <footer id="contact" className="bg-[#080808] pt-20 pb-24 lg:pt-28 lg:pb-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Huge LET'S WORK TOGETHER */}
          <div className="lg:col-span-5">
            <div data-agent-target="contact-headline">
              <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
                CONTACT
              </p>

              <WordBuilder
                as="h2"
                wordDelayMs={95}
                agentLabel="Layout"
                agentColor="#FACC15"
                className="mt-2 font-display text-6xl font-extrabold uppercase leading-[0.86] tracking-tight text-white sm:text-7xl lg:text-8xl"
                lines={[
                  { text: "LET'S WORK" },
                  { text: 'TOGETHER.', className: 'text-[#FF5C00]' },
                ]}
              />

              <WordBuilder
                as="p"
                startDelayMs={220}
                wordDelayMs={34}
                agentLabel="Copy"
                agentColor="#34D399"
                className="mt-5 max-w-sm text-sm leading-relaxed text-zinc-400"
                lines={[
                  {
                    text: 'Open to software internships, AI collaborations, and 24-hour hackathon teams across Kochi and beyond.',
                  },
                ]}
              />
            </div>
          </div>

          {/* Middle: Clean Hairline Row Links matching 00:36–00:38 */}
          <BlockBuilder
            delayMs={80}
            agentLabel="Tokens"
            agentColor="#A78BFA"
            className="lg:col-span-4"
          >
            <div
              data-agent-target="contact-links"
              className="divide-y divide-white/10 border-t border-b border-white/10"
            >
              <div className="flex items-center justify-between gap-3 py-4">
                <div className="min-w-0">
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    EMAIL
                  </p>
                  <a
                    href={`mailto:${PROFILE.email}`}
                    className="mt-0.5 block truncate text-sm font-medium text-white transition-colors hover:text-[#FF5C00]"
                  >
                    {PROFILE.email}
                  </a>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-white/15 px-3 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-[#FF5C00] hover:text-[#FF5C00]"
                >
                  {copied ? (
                    <Check className="h-3.5 w-3.5 text-[#FF5C00]" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                  <span>{copied ? 'COPIED' : 'COPY'}</span>
                </button>
              </div>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    GITHUB
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5C00]">
                    shansmohammedtharuvara-ship-it
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5C00]" />
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    LINKEDIN
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5C00]">
                    shans-mohammed-tharuvara
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5C00]" />
              </a>

              <a
                href={PROFILE.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-3 py-4 transition-colors hover:bg-white/[0.02]"
              >
                <div>
                  <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                    INSTAGRAM
                  </p>
                  <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5C00]">
                    {PROFILE.instagramHandle}
                  </p>
                </div>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5C00]" />
              </a>
            </div>
          </BlockBuilder>

          {/* Right: Closing Tagline Punchline matching 00:36–00:38 */}
          <div className="lg:col-span-3 lg:text-right">
            <div data-agent-target="contact-punchline" className="inline-block lg:text-right">
              <WordBuilder
                as="p"
                startDelayMs={180}
                wordDelayMs={95}
                agentLabel="Ship"
                agentColor="#FF5C00"
                className="font-display text-5xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-6xl"
                lines={[
                  { text: 'SHIP IT' },
                  { text: 'FOR REAL.', className: 'text-[#FF5C00]' },
                ]}
              />
              <p className="mt-4 font-mono text-xs uppercase tracking-widest text-zinc-500">
                JAIN SCHOOL OF FUTURE TECH
              </p>
            </div>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs font-medium text-zinc-500 sm:flex-row sm:items-center">
          <p>&copy; 2026 Shans Mohammed Tharuvara — Kochi, Kerala</p>
          <p className="font-mono text-[11px] uppercase tracking-wider">
            NOT JUST CODE · CODE THAT SHIPS
          </p>
        </div>
      </div>
    </footer>
  );
}
