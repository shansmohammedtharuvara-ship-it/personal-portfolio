import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import { useState } from 'react';
import { PROFILE } from '../data/portfolioData';
import { Reveal } from './Reveal';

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
    <footer id="contact" className="bg-[#0A0A0A] pt-20 pb-12 lg:pt-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <Reveal>
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#FF5C00]">
            Open to internships, collaborations &amp; hackathons
          </p>

          <h2 className="mt-4 font-display text-6xl font-extrabold uppercase leading-[0.88] tracking-tight text-white sm:text-8xl lg:text-[7.5rem] [text-wrap:balance]">
            LET&apos;S WORK <span className="text-[#FF5C00]">TOGETHER</span>
          </h2>

          <p className="mt-6 max-w-xl text-base text-zinc-300 sm:text-lg">
            Building fast web software, practical AI tools, and civic products from Kochi, Kerala.
          </p>

          <div className="mt-10 flex flex-wrap items-center gap-4">
            <a
              href={`mailto:${PROFILE.email}`}
              className="inline-flex min-h-[48px] items-center gap-2 bg-[#FF5C00] px-6 py-3 text-sm font-bold uppercase tracking-wider text-black transition-colors duration-150 hover:bg-[#FF7324] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white"
            >
              <Mail className="h-4 w-4" />
              <span>Email Me</span>
            </a>

            <button
              type="button"
              onClick={handleCopyEmail}
              className="inline-flex min-h-[48px] items-center gap-2 border border-white/25 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
            >
              {copied ? <Check className="h-4 w-4 text-[#FF5C00]" /> : <Copy className="h-4 w-4" />}
              <span>{copied ? 'Email Copied' : PROFILE.email}</span>
            </button>

            <a
              href={PROFILE.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 border border-white/25 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 border border-white/25 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
            >
              <span>GitHub</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <a
              href={PROFILE.instagramUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-[48px] items-center gap-1.5 border border-white/25 px-5 py-3 text-sm font-bold uppercase tracking-wider text-white transition-colors duration-150 hover:border-[#FF5C00] hover:text-[#FF5C00] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5C00]"
            >
              <span>Instagram ({PROFILE.instagramHandle})</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>

        <div className="mt-20 flex flex-col items-start justify-between gap-4 border-t border-white/10 pt-8 text-xs font-medium text-zinc-400 sm:flex-row sm:items-center">
          <p>&copy; 2026 Shans Mohammed Tharuvara — Kochi, Kerala</p>
          <p className="text-zinc-500">JAIN School of Future Tech (JSOFT)</p>
        </div>
      </div>
    </footer>
  );
}
