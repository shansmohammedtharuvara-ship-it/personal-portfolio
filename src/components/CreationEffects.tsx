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
  /** 'char' types letter-by-letter like the video headlines; 'word' reveals word-by-word for body prose. */
  mode?: 'char' | 'word';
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
  wordDelayMs = 95,
  mode = 'word',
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
  const unitRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const snapDoneRef = useRef(false);
  const [started, setStarted] = useState(false);
  const [revealedCount, setRevealedCount] = useState(0);
  const [isBuilding, setIsBuilding] = useState(false);

  // Build tokenized lines for either 'char' or 'word' typing
  const tokenizedLines = useMemo(() => {
    return lines.map((line) => {
      if (mode === 'char') {
        return {
          className: line.className ?? '',
          tokens: Array.from(line.text),
        };
      }
      return {
        className: line.className ?? '',
        tokens: line.text.trim().split(/\s+/).filter(Boolean),
      };
    });
  }, [lines, mode]);

  const totalUnits = useMemo(
    () => tokenizedLines.reduce((sum, l) => sum + l.tokens.length, 0),
    [tokenizedLines]
  );

  // Reset when user hits Replay or reveal immediately when agents are stopped
  useEffect(() => {
    if (!enabled) {
      setStarted(true);
      setRevealedCount(totalUnits);
      setIsBuilding(false);
      agentBus.releaseAgent(agentId, ownerToken);
      return;
    }

    snapDoneRef.current = false;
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

    let done = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            done = true;
            const r = entry.boundingClientRect;
            // If user flicked rapidly straight past or onto this line, start immediately
            const delay = r.top < 0 ? 0 : startDelayMs;
            startTimer = window.setTimeout(() => setStarted(true), delay);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 140px 0px' }
    );

    observer.observe(node);

    const unsubReveal = agentBus.subscribeRevealCheck(() => {
      if (done) return;
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.05) {
        done = true;
        observer.unobserve(node);
        if (r.bottom < 0) {
          // Completely scrolled past: show full text instantly with zero lag
          snapDoneRef.current = true;
          setStarted(true);
          setRevealedCount(totalUnits);
        } else {
          setStarted(true);
        }
      }
    });

    return () => {
      observer.disconnect();
      unsubReveal();
      if (startTimer) window.clearTimeout(startTimer);
    };
  }, [enabled, immediate, startDelayMs, runId, totalUnits, agentId, ownerToken]);

  // Step through characters/words & guide the assigned agent cursor smoothly along the typing edge
  useEffect(() => {
    if (!started || !enabled) return;

    if (snapDoneRef.current) {
      setRevealedCount(totalUnits);
      setIsBuilding(false);
      return;
    }

    setIsBuilding(true);
    setRevealedCount(0);

    let current = 0;
    let doneTimer: number | undefined;

    const dispatchUnitPos = (unitIndex: number) => {
      const el = unitRefs.current[Math.max(0, unitIndex)];
      if (!el) return;
      const r = el.getBoundingClientRect();
      if (r.bottom < -40 || r.top > window.innerHeight + 40) return;
      agentBus.dispatchTask({
        agentId,
        x: r.right + 5,
        y: r.top + r.height * 0.5,
        active: true,
        ownerToken,
      });
    };

    // Bring agent smoothly to start of the box before typing begins
    requestAnimationFrame(() => dispatchUnitPos(0));

    const interval = window.setInterval(() => {
      current += 1;
      setRevealedCount(current);
      // Throttle cursor DOM measurement on char mode so layout isn't forced every 40ms
      if (mode === 'word' || current === 1 || current === totalUnits || current % 2 === 0) {
        dispatchUnitPos(current - 1);
      }

      if (current >= totalUnits) {
        window.clearInterval(interval);
        doneTimer = window.setTimeout(() => {
          setIsBuilding(false);
          agentBus.releaseAgent(agentId, ownerToken);
        }, 480);
      }
    }, wordDelayMs);

    return () => {
      window.clearInterval(interval);
      if (doneTimer) window.clearTimeout(doneTimer);
      agentBus.releaseAgent(agentId, ownerToken);
    };
  }, [started, enabled, totalUnits, wordDelayMs, mode, agentId, ownerToken]);

  let runningIdx = 0;

  return (
    <div ref={containerRef} className="relative inline-block max-w-full align-top">
      {/* Crisp blueprint selection frame active while this agent draws/types */}
      {showFrame && enabled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-x-1.5 -inset-y-1 z-20 border border-sky-400/45 transition-opacity duration-500 ${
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
        {tokenizedLines.map((line, lineIdx) => {
          if (mode === 'char') {
            // Group characters into words so mobile wrapping breaks cleanly between words
            const segments: { chars: string[]; isSpace: boolean }[] = [];
            for (const ch of line.tokens) {
              const isSpace = ch === ' ';
              const last = segments[segments.length - 1];
              if (!last || last.isSpace !== isSpace) {
                segments.push({ chars: [ch], isSpace });
              } else {
                last.chars.push(ch);
              }
            }

            return (
              <span key={lineIdx} className={`block ${line.className}`}>
                {segments.map((seg, segIdx) => {
                  if (seg.isSpace) {
                    const idx = runningIdx++;
                    const isVisible = !enabled || idx < revealedCount;
                    const isCaretHere =
                      enabled && showCaret && isBuilding && idx === revealedCount - 1;
                    return (
                      <span
                        key={`${lineIdx}-s-${segIdx}`}
                        ref={(el) => {
                          unitRefs.current[idx] = el;
                        }}
                        className={`inline transition-opacity duration-150 ${
                          isVisible ? 'opacity-100' : 'opacity-0'
                        }`}
                      >
                        {' '}
                        {isCaretHere && (
                          <span
                            aria-hidden="true"
                            className="animate-agent-caret ml-[1px] inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-[#FF5500] align-baseline sm:w-[3px]"
                          />
                        )}
                      </span>
                    );
                  }

                  return (
                    <span key={`${lineIdx}-w-${segIdx}`} className="inline-block whitespace-nowrap">
                      {seg.chars.map((ch, cIdx) => {
                        const idx = runningIdx++;
                        const isVisible = !enabled || idx < revealedCount;
                        const isCaretHere =
                          enabled && showCaret && isBuilding && idx === revealedCount - 1;
                        return (
                          <span
                            key={`${lineIdx}-${segIdx}-${cIdx}`}
                            ref={(el) => {
                              unitRefs.current[idx] = el;
                            }}
                            className={`inline transition-opacity duration-150 ${
                              isVisible ? 'opacity-100' : 'opacity-0'
                            }`}
                          >
                            {ch}
                            {isCaretHere && (
                              <span
                                aria-hidden="true"
                                className="animate-agent-caret ml-[1px] inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-[#FF5500] align-baseline sm:w-[3px]"
                              />
                            )}
                          </span>
                        );
                      })}
                    </span>
                  );
                })}
              </span>
            );
          }

          return (
            <span key={lineIdx} className={`block ${line.className}`}>
              {line.tokens.map((tok, tIdx) => {
                const idx = runningIdx++;
                const isVisible = !enabled || idx < revealedCount;
                const isCaretHere =
                  enabled && showCaret && isBuilding && idx === revealedCount - 1;

                return (
                  <span
                    key={`${lineIdx}-${tIdx}`}
                    ref={(el) => {
                      unitRefs.current[idx] = el;
                    }}
                    className={`inline transition-opacity duration-150 ${
                      isVisible ? 'opacity-100' : 'opacity-0'
                    }`}
                  >
                    {tok}
                    {isCaretHere && (
                      <span
                        aria-hidden="true"
                        className="animate-agent-caret ml-[1px] inline-block h-[0.78em] w-[2px] translate-y-[0.06em] bg-[#FF5500] align-baseline sm:w-[3px]"
                      />
                    )}
                    {tIdx < line.tokens.length - 1 ? '\u00A0' : ''}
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
              x: r.right - 26,
              y: r.top + 16,
              active: true,
              ownerToken,
            });
          }
        }
        endTimer = window.setTimeout(() => {
          setWiring(false);
          agentBus.releaseAgent(agentId, ownerToken);
        }, 900);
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

    let done = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            done = true;
            triggerBuild();
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 160px 0px' }
    );

    observer.observe(node);

    const unsubReveal = agentBus.subscribeRevealCheck(() => {
      if (done) return;
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.1) {
        done = true;
        observer.unobserve(node);
        setVisible(true);
        if (r.bottom >= 0) {
          triggerBuild();
        }
      }
    });

    return () => {
      observer.disconnect();
      unsubReveal();
      if (startTimer) window.clearTimeout(startTimer);
      if (endTimer) window.clearTimeout(endTimer);
      agentBus.releaseAgent(agentId, ownerToken);
    };
  }, [enabled, immediate, delayMs, runId, agentId, ownerToken]);

  return (
    <div ref={ref} className={`relative ${className}`}>
      {enabled && (
        <div
          aria-hidden="true"
          className={`pointer-events-none absolute -inset-[3px] z-20 border border-sky-400/45 transition-opacity duration-500 ${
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
        className={`h-full transition-[opacity,transform] duration-350 ease-[cubic-bezier(0.16,1,0.3,1)] will-change-[transform,opacity] ${
          !enabled || visible
            ? 'opacity-100 translate-y-0 scale-100'
            : 'opacity-0 translate-y-3 scale-[0.99]'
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
 * Calm horizontal scan sweep across bullets and track rows as agents construct each row.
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

    let done = false;
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            done = true;
            t1 = window.setTimeout(() => {
              setShown(true);
              setScanning(true);
              const r = node.getBoundingClientRect();
              if (r.bottom > -20 && r.top < window.innerHeight + 20) {
                agentBus.dispatchTask({
                  agentId,
                  x: r.left + Math.min(r.width * 0.72, 290),
                  y: r.top + r.height * 0.5,
                  active: true,
                  ownerToken,
                });
              }
              t2 = window.setTimeout(() => {
                setScanning(false);
                agentBus.releaseAgent(agentId, ownerToken);
              }, 700);
            }, delayMs);
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.01, rootMargin: '120px 0px 140px 0px' }
    );

    observer.observe(node);

    const unsubReveal = agentBus.subscribeRevealCheck(() => {
      if (done) return;
      const r = node.getBoundingClientRect();
      if (r.top < window.innerHeight * 1.08) {
        done = true;
        observer.unobserve(node);
        setShown(true);
      }
    });

    return () => {
      observer.disconnect();
      unsubReveal();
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
