import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { BlockBuilder, LineSweep, WordBuilder } from './CreationEffects';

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
    <footer id="contact" className="bg-[#060606] pt-16 pb-28 sm:pt-24 lg:pt-28 lg:pb-32">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-start gap-12 lg:grid-cols-12">
          {/* Left: Huge LET'S WORK TOGETHER. */}
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.22em] text-[#FF5500] sm:text-[11px]">
              CONTACT
            </p>

            <WordBuilder
              as="h2"
              mode="char"
              wordDelayMs={38}
              agentId="typeset"
              className="mt-2 font-display text-[clamp(3.25rem,11vw,5.6rem)] uppercase leading-[0.87] tracking-[-0.015em] text-white"
              lines={[
                { text: "LET'S WORK" },
                { text: 'TOGETHER.', className: 'text-[#FF5500]' },
              ]}
            />

            <div className="mt-5">
              <WordBuilder
                as="p"
                mode="word"
                startDelayMs={180}
                wordDelayMs={34}
                agentId="copy"
                showCaret={false}
                className="max-w-sm text-[13px] leading-relaxed text-zinc-400 sm:text-sm"
                lines={[
                  {
                    text: 'Open to software internships, AI collaborations, and 24-hour hackathon teams across Kochi and beyond.',
                  },
                ]}
              />
            </div>
          </div>

          {/* Middle: Clean Hairline Row Links swept by Tokens agent */}
          <BlockBuilder delayMs={60} agentId="tokens" className="lg:col-span-4">
            <div className="divide-y divide-white/10 border-t border-b border-white/10">
              <LineSweep delayMs={60} agentId="tokens">
                <div className="flex items-center justify-between gap-3 py-4">
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] font-bold uppercase tracking-widest text-zinc-500">
                      EMAIL
                    </p>
                    <a
                      href={`mailto:${PROFILE.email}`}
                      className="mt-0.5 block truncate text-sm font-medium text-white transition-colors hover:text-[#FF5500]"
                    >
                      {PROFILE.email}
                    </a>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex h-9 shrink-0 items-center gap-1.5 border border-white/15 px-3 font-mono text-[10px] font-bold uppercase tracking-wider text-zinc-300 transition-colors hover:border-[#FF5500] hover:text-[#FF5500]"
                  >
                    {copied ? (
                      <Check className="h-3.5 w-3.5 text-[#FF5500]" />
                    ) : (
                      <Copy className="h-3.5 w-3.5" />
                    )}
                    <span>{copied ? 'COPIED' : 'COPY'}</span>
                  </button>
                </div>
              </LineSweep>

              <LineSweep delayMs={130} agentId="grid">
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
                    <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5500]">
                      shansmohammedtharuvara-ship-it
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5500]" />
                </a>
              </LineSweep>

              <LineSweep delayMs={200} agentId="audit">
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
                    <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5500]">
                      shans-mohammed-tharuvara
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5500]" />
                </a>
              </LineSweep>

              <LineSweep delayMs={270} agentId="portrait">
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
                    <p className="mt-0.5 text-sm font-medium text-white transition-colors group-hover:text-[#FF5500]">
                      {PROFILE.instagramHandle}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-zinc-400 transition-colors group-hover:text-[#FF5500]" />
                </a>
              </LineSweep>
            </div>
          </BlockBuilder>

          {/* Right: Closing Punchline matching video 00:36–00:38 */}
          <div className="lg:col-span-3 lg:text-right">
            <div className="inline-block lg:text-right">
              <WordBuilder
                as="p"
                mode="char"
                startDelayMs={160}
                wordDelayMs={38}
                agentId="ship"
                className="font-display text-[clamp(3rem,10vw,4.5rem)] uppercase leading-[0.88] tracking-[-0.015em] text-white"
                lines={[
                  { text: 'SHIP IT' },
                  { text: 'FOR REAL.', className: 'text-[#FF5500]' },
                ]}
              />
              <p className="mt-4 font-mono text-[11px] uppercase tracking-widest text-zinc-500">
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
