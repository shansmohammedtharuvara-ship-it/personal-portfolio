import { useEffect, useId, useMemo, useRef, useState, type ReactNode } from 'react';
import {
  AGENT_BY_ID,
  agentBus,
  useAgentTimeline,
  type AgentId,
} from '../context/AgentTimelineContext';

interface WordBuilderProps {
  lines: { text: string; className?: string }[];
  immediate?: boolean;
  startDelayMs?: number;
  wordDelayMs?: number;
  agentId?: AgentId;
  className?: string;
  as?: 'h1' | 'h2' | 'h3' | 'p' | 'div' | 'span';
  showCaret?: boolean;
  showFrame?: boolean;
}

export function WordBuilder({
  lines,
  immediate = false,
  startDelayMs = 0,
  wordDelayMs = 60,
  agentId = 'copy',
  className = '',
  as: Tag = 'div',
  showCaret = true,
  showFrame = true,
}: WordBuilderProps) {
  const { enabled, runId } = useAgentTimeline();
  const agent = AGENT_BY_ID[agentId];
  const ownerToken = useId();

  const containerRef = useRef<HTMLDivElement>(null);
  const wordRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const [started, setStarted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);

  const flatWords = useMemo(
    () =>
      lines.flatMap((line, lineIdx) =>
        line.text
          .trim()
          .split(/\s+/)
          .filter(Boolean)
          .map((word) => ({ word, lineIdx, lineClass: line.className ?? '' }))
      ),
    [lines]
  );

  const totalWords = flatWords.length;

  // Reset when user hits Replay or disable animations immediately when paused
  useEffect(() => {
    if (!enabled) {
      setStarted(true);
      setRevealedCount(totalWords);
      setIsBuilding(false);
      agentBus.releaseAgent(agentId, ownerToken);
      return;
    }

    setStarted(false);
    setRevealedCount(0);
    setIsBuilding(false);

    let startTimer: number | undefined;

    if (immediate) {
      startTimer = window.setTimeout(() => setStarted(true), startDelayMs);
      return () => {
        if (startTimer) window.clearTimeout(startTimer);
      };
    }

    const node = containerRef.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            startTimer = window.setTimeout(() => setStarted(true), startDelayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.14, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (startTimer) window.clearTimeout(startTimer);
    };
  }, [enabled, immediate, startDelayMs, runId, totalWords, agentId, ownerToken]);

  // Step through words sequentially & guide the exact assigned agent cursor along each word!
  useEffect(() => {
    if (!started || !enabled) return;

    setIsBuilding(true);
    setRevealedCount(0);

    let current = 0;
    let doneTimer: number | undefined;

    const dispatchWordPos = (wordIndex: number) => {
      const wordEl = wordRefs.current[Math.max(0, wordIndex)];
      if (!wordEl) return;
      const r = wordEl.getBoundingClientRect();
      // Only pull agents onto words currently inside the viewport
      if (r.bottom < -40 || r.top > window.innerHeight + 40) return;
      agentBus.dispatchTask({
        agentId,
        x: r.right + 4,
        y: r.top + r.height * 0.48,
        active: true,
        ownerToken,
      });
    };

    // First send the agent to the opening word immediately
    requestAnimationFrame(() => dispatchWordPos(0));

    const interval = window.setInterval(() => {
      current += 1;
      setRevealedCount(current);
      dispatchWordPos(current - 1);

      if (current >= totalWords) {
        window.clearInterval(interval);
        doneTimer = window.setTimeout(() => {
          setIsBuilding(false);
          agentBus.releaseAgent(agentId, ownerToken);
        }, 420);
      }
    }, wordDelayMs);

    return () => {
      window.clearInterval(interval);
      if (doneTimer) window.clearTimeout(doneTimer);
      agentBus.releaseAgent(agentId, ownerToken);
    };
  }, [started, enabled, totalWords, wordDelayMs, agentId, ownerToken]);

  let runningIdx = 0;

  return (
    <div ref={containerRef} className="relative inline-block max-w-full align-top">
      {/* Crisp blueprint selection frame active only while this agent writes */}
      {showFrame && enabled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-1.5 -inset-y-1 z-20 border border-sky-400/50 transition-opacity duration-300 ${
            isBuilding ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span
            style={{ backgroundColor: agent.bg, color: agent.text }}
            className="absolute -top-4 left-1 rounded-sm px-1.5 py-[1px] font-mono text-[8px] font-bold uppercase tracking-wider sm:text-[9px]"
          >
            {agent.label}
          </span>
        </div>
      )}

      <Tag className={className}>
        {lines.map((line, lineIdx) => {
          const lineWords = line.text.trim().split(/\s+/).filter(Boolean);
          return (
            <span key={lineIdx} className={`block ${line.className ?? ''}`}>
              {lineWords.map((word, wIdx) => {
                const idx = runningIdx++;
                const isVisible = !enabled || idx < revealedCount;
                const isCaretHere =
                  enabled && showCaret && isBuilding && idx === revealedCount - 1;

                return (
                  <span
                    key={`${lineIdx}-${wIdx}`}
                    ref={(el) => {
                      wordRefs.current[idx] = el;
                    }}
                    className={`inline-block transition-[opacity,transform] duration-200 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
                      isVisible
                        ? 'opacity-100 translate-y-0'
                        : 'opacity-0 translate-y-1.5'
                    }`}
                  >
                    {word}
                    {isCaretHere && (
                      <span
                        aria-hidden="true"
                        className="animate-agent-caret ml-[2px] inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-[#FF5500] align-baseline sm:w-[3px]"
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
  immediate?: boolean;
  agentId?: AgentId;
  className?: string;
}

export function BlockBuilder({
  children,
  delayMs = 0,
  immediate = false,
  agentId = 'grid',
  className = '',
}: BlockBuilderProps) {
  const { enabled, runId } = useAgentTimeline();
  const agent = AGENT_BY_ID[agentId];
  const ownerToken = useId();

  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [wiring, setWiring] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setVisible(true);
      setWiring(false);
      agentBus.releaseAgent(agentId, ownerToken);
      return;
    }

    setVisible(false);
    setWiring(false);

    let startTimer: number | undefined;
    let endTimer: number | undefined;

    const triggerBuild = () => {
      startTimer = window.setTimeout(() => {
        setVisible(true);
        setWiring(true);
        const node = ref.current;
        if (node) {
          const r = node.getBoundingClientRect();
          if (r.bottom > -20 && r.top < window.innerHeight + 20) {
            agentBus.dispatchTask({
              agentId,
              x: r.right - 22,
              y: r.top + 14,
              active: true,
              ownerToken,
            });
          }
        }
        endTimer = window.setTimeout(() => {
          setWiring(false);
          agentBus.releaseAgent(agentId, ownerToken);
        }, 820);
      }, delayMs);
    };

    if (immediate) {
      triggerBuild();
      return () => {
        if (startTimer) window.clearTimeout(startTimer);
        if (endTimer) window.clearTimeout(endTimer);
        agentBus.releaseAgent(agentId, ownerToken);
      };
    }

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            triggerBuild();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -16px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (startTimer) window.clearTimeout(startTimer);
      if (endTimer) window.clearTimeout(endTimer);
      agentBus.releaseAgent(agentId, ownerToken);
    };
  }, [enabled, immediate, delayMs, runId, agentId, ownerToken]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {/* Crisp blueprint border while agent assembles card/block */}
      {enabled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[3px] z-20 border border-sky-400/50 transition-opacity duration-300 ${
            wiring ? 'opacity-100' : 'opacity-0'
          }`}
        >
          <span className="absolute -top-[3px] -left-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -top-[3px] -right-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -bottom-[3px] -left-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span className="absolute -bottom-[3px] -right-[3px] h-1.5 w-1.5 border border-sky-400 bg-[#060606]" />
          <span
            style={{ backgroundColor: agent.bg, color: agent.text }}
            className="absolute -top-4 right-2 rounded-sm px-1.5 py-[1px] font-mono text-[8px] font-bold uppercase tracking-wider sm:text-[9px]"
          >
            {agent.label}
          </span>
        </div>
      )}

      <div
        className={`h-full transition-[opacity,transform] duration-450 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
          !enabled || visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-[0.988]'
        }`}
      >
        {children}
      </div>
    </div>
  );
}

interface LineSweepProps {
  children: ReactNode;
  delayMs?: number;
  agentId?: AgentId;
  className?: string;
}

/**
 * Mimics the video's horizontal scan/highlight sweep as agents write bullet points and timeline rows.
 */
export function LineSweep({
  children,
  delayMs = 0,
  agentId = 'speed',
  className = '',
}: LineSweepProps) {
  const { enabled, runId } = useAgentTimeline();
  const agent = AGENT_BY_ID[agentId];
  const ownerToken = useId();
  const ref = useRef<HTMLDivElement>(null);
  const [shown, setShown] = useState(false);
  const [scanning, setScanning] = useState(false);

  useEffect(() => {
    if (!enabled) {
      setShown(true);
      setScanning(false);
      agentBus.releaseAgent(agentId, ownerToken);
      return;
    }

    setShown(false);
    setScanning(false);
    let t1: number | undefined;
    let t2: number | undefined;

    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            t1 = window.setTimeout(() => {
              setShown(true);
              setScanning(true);
              const r = node.getBoundingClientRect();
              if (r.bottom > -20 && r.top < window.innerHeight + 20) {
                agentBus.dispatchTask({
                  agentId,
                  x: r.left + Math.min(r.width * 0.72, 280),
                  y: r.top + r.height * 0.5,
                  active: true,
                  ownerToken,
                });
              }
              t2 = window.setTimeout(() => {
                setScanning(false);
                agentBus.releaseAgent(agentId, ownerToken);
              }, 560);
            }, delayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1, rootMargin: '0px 0px -10px 0px' }
    );

    observer.observe(node);
    return () => {
      observer.disconnect();
      if (t1) window.clearTimeout(t1);
      if (t2) window.clearTimeout(t2);
      agentBus.releaseAgent(agentId, ownerToken);
    };
  }, [enabled, delayMs, runId, agentId, ownerToken]);

  return (
    <div ref={ref} className={`relative overflow-hidden ${className}`}>
      {scanning && enabled && (
        <div
          aria-hidden="true"
          style={{ backgroundColor: `${agent.bg}2E`, borderColor: agent.bg }}
          className="animate-line-scan pointer-events-none absolute inset-0 z-10 border-r-2"
        />
      )}
      <div
        className={`transition-[opacity,transform] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          !enabled || shown ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-2'
        }`}
      >
        {children}
      </div>
    </div>
  );
}
