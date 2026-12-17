import { useEffect, useRef, useState, type ReactNode } from 'react';

interface WordBuilderProps {
  lines: { text: string; className?: string }[];
  immediate?: boolean;
  startDelayMs?: number;
  wordDelayMs?: number;
  agentLabel?: string;
  agentColor?: string;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div';
}

export function WordBuilder({
  lines,
  immediate = false,
  startDelayMs = 0,
  wordDelayMs = 65,
  agentLabel = 'Copy',
  agentColor = '#34D399',
  className = '',
  as: Tag = 'div',
}: WordBuilderProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [started, setStarted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);

  const flatWords = lines.flatMap((line, lineIdx) =>
    line.text
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .map((word, wordIdx, arr) => ({
        word,
        lineIdx,
        className: line.className ?? '',
        isLastInLine: wordIdx === arr.length - 1,
      }))
  );

  const totalWords = flatWords.length;

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setStarted(true);
      setRevealedCount(totalWords);
      setIsBuilding(false);
      return;
    }

    if (immediate) {
      const t = window.setTimeout(() => setStarted(true), startDelayMs);
      return () => window.clearTimeout(t);
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.setTimeout(() => setStarted(true), startDelayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.15, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [immediate, startDelayMs, totalWords]);

  useEffect(() => {
    if (!started) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    setIsBuilding(true);
    setRevealedCount(0);

    // Notify roaming agents to swarm toward this word block
    const node = containerRef.current;
    if (node) {
      const rect = node.getBoundingClientRect();
      window.dispatchEvent(
        new CustomEvent('agent-build-focus', {
          detail: {
            left: rect.left,
            top: rect.top,
            width: rect.width,
            height: rect.height,
            label: agentLabel,
          },
        })
      );
    }

    let current = 0;
    const interval = window.setInterval(() => {
      current += 1;
      setRevealedCount(current);
      if (current >= totalWords) {
        window.clearInterval(interval);
        window.setTimeout(() => setIsBuilding(false), 550);
      }
    }, wordDelayMs);

    return () => window.clearInterval(interval);
  }, [started, totalWords, wordDelayMs, agentLabel]);

  let runningIdx = 0;

  return (
    <div ref={containerRef} className="relative inline-block max-w-full">
      {/* Blueprint wireframe creation box active while words are being built */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-2 z-20 border border-sky-400/55 transition-opacity duration-500 ${
          isBuilding ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="absolute -top-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span
          style={{ backgroundColor: agentColor }}
          className="absolute -top-5 left-1 rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-black shadow-sm"
        >
          {agentLabel}
        </span>
      </div>

      <Tag className={className}>
        {lines.map((line, lineIdx) => {
          const lineWords = line.text.trim().split(/\s+/).filter(Boolean);
          return (
            <span key={lineIdx} className={`block ${line.className ?? ''}`}>
              {lineWords.map((word, wIdx) => {
                const idx = runningIdx++;
                const isVisible = idx < revealedCount;
                const isCaretHere = isBuilding && idx === revealedCount - 1;

                return (
                  <span
                    key={`${lineIdx}-${wIdx}`}
                    className={`inline-block transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
                      isVisible
                        ? 'opacity-100 translate-y-0 blur-0'
                        : 'opacity-0 translate-y-2.5 blur-[3px]'
                    }`}
                  >
                    {word}
                    {isCaretHere && (
                      <span
                        aria-hidden="true"
                        className="ml-1 inline-block h-[0.78em] w-[3px] translate-y-[0.06em] bg-[#FF5C00] align-baseline"
                      />
                    )}
                    {wIdx < lineWords.length - 1 ? '\u00A0' : ''}
                  </span>
                );
              })}
            </span>
          );
        })}
      </Tag>
    </div>
  );
}

interface BlockBuilderProps {
  children: ReactNode;
  delayMs?: number;
  agentLabel?: string;
  agentColor?: string;
  className?: string;
}

export function BlockBuilder({
  children,
  delayMs = 0,
  agentLabel = 'Layout',
  agentColor = '#FACC15',
  className = '',
}: BlockBuilderProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [wiring, setWiring] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            window.setTimeout(() => {
              setVisible(true);
              setWiring(true);
              window.setTimeout(() => setWiring(false), 950);
            }, delayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.12, rootMargin: '0px 0px -24px 0px' }
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, [delayMs]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Temporary creation wireframe around cards/blocks as they enter viewport */}
      <div
        aria-hidden="true"
        className={`pointer-events-none absolute -inset-1 z-20 border border-sky-400/50 transition-opacity duration-500 ${
          wiring ? 'opacity-100' : 'opacity-0'
        }`}
      >
        <span className="absolute -top-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
        <span
          style={{ backgroundColor: agentColor }}
          className="absolute -top-4 right-3 rounded-sm px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-black"
        >
          {agentLabel}
        </span>
      </div>

      <div
        className={`h-full transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
          visible ? 'opacity-100 translate-y-0 scale-100' : 'opacity-0 translate-y-5 scale-[0.985]'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
