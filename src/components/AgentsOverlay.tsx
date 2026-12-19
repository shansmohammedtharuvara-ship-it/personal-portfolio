import { Pause, Play, RotateCcw } from 'lucide-react';
import { useEffect, useRef } from 'react';
import {
  AGENT_ROSTER,
  TIMELINE_STAGES,
  agentBus,
  useAgentTimeline,
  type AgentId,
} from '../context/AgentTimelineContext';

interface AgentState {
  id: AgentId;
  x: number;
  y: number;
  tx: number;
  ty: number;
  vx: number;
  vy: number;
  busy: boolean;
  ownerToken: string | null;
  releaseAt: number;
  phaseOffset: number;
}

export function AgentsOverlay() {
  const {
    enabled,
    toggleEnabled,
    autoScroll,
    toggleAutoScroll,
    replay,
    activeStage,
    runId,
    bootPhase,
  } = useAgentTimeline();

  const nodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const pillRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const progressBarRef = useRef<HTMLDivElement | null>(null);
  const stateRef = useRef<AgentState[]>([]);
  const lastRunIdRef = useRef(runId);

  // Direct DOM scroll progress bar — zero React re-renders while scrolling
  useEffect(() => {
    return agentBus.subscribeScrollProgress((progress) => {
      if (progressBarRef.current) {
        progressBarRef.current.style.transform = `scaleX(${progress.toFixed(4)})`;
      }
    });
  }, []);

  useEffect(() => {
    if (!enabled) return;

    const w = window.innerWidth;
    const h = window.innerHeight;
    const isMobile = w < 640;

    // Initialize or gracefully re-gather on replay
    if (stateRef.current.length === 0) {
      stateRef.current = AGENT_ROSTER.map((meta, idx) => {
        const angle = (idx / AGENT_ROSTER.length) * Math.PI * 2;
        const spreadX = isMobile ? w * 0.34 : w * 0.28;
        const spreadY = isMobile ? h * 0.25 : h * 0.24;
        const cx = w * 0.5 + Math.cos(angle) * spreadX;
        const cy = h * 0.45 + Math.sin(angle) * spreadY;
        return {
          id: meta.id,
          x: cx,
          y: cy,
          tx: cx,
          ty: cy,
          vx: 0,
          vy: 0,
          busy: false,
          ownerToken: null,
          releaseAt: 0,
          phaseOffset: idx * 0.72,
        };
      });
    } else if (lastRunIdRef.current !== runId) {
      lastRunIdRef.current = runId;
      stateRef.current.forEach((st, idx) => {
        const angle = (idx / AGENT_ROSTER.length) * Math.PI * 2;
        st.tx = w * 0.5 + Math.cos(angle) * (w * (isMobile ? 0.3 : 0.26));
        st.ty = h * 0.46 + Math.sin(angle) * (h * 0.22);
        st.busy = false;
        st.ownerToken = null;
      });
    }

    const clampTarget = (x: number, y: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const padLeft = 10;
      const padRight = vw < 640 ? 74 : 108;
      const padTop = 58;
      const padBottom = 86;
      return {
        x: Math.max(padLeft, Math.min(vw - padRight, x)),
        y: Math.max(padTop, Math.min(vh - padBottom, y)),
      };
    };

    const unsubTask = agentBus.subscribeTask((payload) => {
      const meta = AGENT_ROSTER.find((a) => a.id === payload.agentId);
      if (!meta) return;
      const st = stateRef.current[meta.index];
      if (!st) return;

      const now = performance.now();
      // Keep each agent locked politely to its current task until finished (no chaotic zigzagging)
      if (st.busy && st.ownerToken && st.ownerToken !== payload.ownerToken && now < st.releaseAt) {
        return;
      }

      const clamped = clampTarget(payload.x, payload.y);
      st.tx = clamped.x;
      st.ty = clamped.y;
      st.busy = payload.active;
      st.ownerToken = payload.ownerToken;
      st.releaseAt = now + 1150;

      const pill = pillRefs.current[meta.index];
      if (pill) {
        pill.style.transform = payload.active ? 'scale(1.06)' : 'scale(1)';
        pill.style.boxShadow = payload.active
          ? '0 0 0 1px rgba(255,255,255,0.5), 0 6px 18px rgba(0,0,0,0.65)'
          : '0 4px 12px rgba(0,0,0,0.55)';
      }
    });

    const unsubRelease = agentBus.subscribeRelease((agentId, ownerToken) => {
      const meta = AGENT_ROSTER.find((a) => a.id === agentId);
      if (!meta) return;
      const st = stateRef.current[meta.index];
      if (!st || st.ownerToken !== ownerToken) return;

      st.busy = false;
      st.ownerToken = null;
      const pill = pillRefs.current[meta.index];
      if (pill) {
        pill.style.transform = 'scale(1)';
        pill.style.boxShadow = '0 4px 12px rgba(0,0,0,0.55)';
      }
    });

    let rafId = 0;

    const tick = (now: number) => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const compact = vw < 640;

      for (let i = 0; i < stateRef.current.length; i++) {
        const st = stateRef.current[i];
        const meta = AGENT_ROSTER[i];

        if (st.busy && now > st.releaseAt) {
          st.busy = false;
          st.ownerToken = null;
        }

        // Gentle margin glide when idle — calm, unhurried, mannered
        if (!st.busy) {
          const driftX = Math.sin(now * 0.00055 + st.phaseOffset) * (compact ? 6 : 16);
          const driftY = Math.cos(now * 0.00048 + st.phaseOffset) * (compact ? 5 : 12);
          const target = clampTarget(meta.homeX * vw + driftX, meta.homeY * vh + driftY);
          st.tx = target.x;
          st.ty = target.y;
        }

        // Responsive, locked cursor motion synced to the timeline (zero lag behind typing edge)
        const stiffness = st.busy ? 0.145 : 0.042;
        const damping = st.busy ? 0.72 : 0.82;
        st.vx = (st.vx + (st.tx - st.x) * stiffness) * damping;
        st.vy = (st.vy + (st.ty - st.y) * stiffness) * damping;
        st.x += st.vx;
        st.y += st.vy;

        const el = nodeRefs.current[i];
        if (el) {
          el.style.transform = `translate3d(${st.x.toFixed(1)}px, ${st.y.toFixed(1)}px, 0)`;
          el.style.opacity = st.busy ? '1' : compact ? '0.56' : '0.86';
        }
      }

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(rafId);
      unsubTask();
      unsubRelease();
    };
  }, [enabled, runId]);

  const stageIdx = Math.max(
    0,
    TIMELINE_STAGES.findIndex((s) => s.id === activeStage)
  );

  return (
    <>
      {/* Initial dark-stage fade during video-style 00:00 boot gather */}
      {enabled && bootPhase === 'gather' && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-30 bg-[#060606]/85 transition-opacity duration-300"
        />
      )}

      {/* 12 Mannered Specialized Cursor Agents (works on desktop AND compact on phone) */}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 overflow-hidden"
        >
          {AGENT_ROSTER.map((agent, idx) => (
            <div
              key={agent.id}
              ref={(el) => {
                nodeRefs.current[idx] = el;
              }}
              className="fixed top-0 left-0 will-change-transform"
              style={{ opacity: 0.85 }}
            >
              <div className="flex items-start gap-0.5">
                <svg
                  viewBox="0 0 16 16"
                  fill="none"
                  className="-mt-0.5 h-3 w-3 shrink-0 sm:h-3.5 sm:w-3.5 drop-shadow-[0_2px_6px_rgba(0,0,0,0.85)]"
                >
                  <path
                    d="M2 1.5L13.5 7.2L8.2 9.1L6.1 14.2L2 1.5Z"
                    fill={agent.bg}
                    stroke="#060606"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  ref={(el) => {
                    pillRefs.current[idx] = el;
                  }}
                  style={{ backgroundColor: agent.bg, color: agent.text }}
                  className="mt-1.5 rounded-full px-1.5 py-[2px] font-mono text-[8px] font-bold leading-none tracking-wide transition-transform duration-150 sm:mt-2 sm:px-2 sm:py-0.5 sm:text-[10px]"
                >
                  {agent.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Floating Agents Timeline Pill matching the video */}
      <div
        data-agent-controls="true"
        className="pointer-events-none fixed right-0 bottom-3 left-0 z-50 flex justify-center px-3 sm:bottom-4 sm:px-4"
      >
        <div
          data-agent-controls="true"
          className="pointer-events-auto relative flex max-w-full flex-col overflow-hidden rounded-full border border-white/15 bg-[#0E0E0E]/96 shadow-[0_14px_38px_rgba(0,0,0,0.88)]"
        >
          <div className="flex items-center gap-2 px-3 py-1.5 sm:gap-3 sm:px-4">
            {/* Live Indicator */}
            <div className="flex items-center gap-1.5 font-mono text-[9px] font-semibold tracking-wider text-zinc-200 sm:gap-2 sm:text-[11px] whitespace-nowrap shrink-0">
              <span
                className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${
                  enabled ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'
                }`}
              />
              <span>
                {enabled ? '12 AGENTS LIVE' : 'AGENTS PAUSED'}
              </span>
            </div>

            {/* Active Timeline Stage Dots (desktop/tablet) */}
            <div className="hidden items-center gap-1 border-l border-white/15 pl-3 md:flex">
              {TIMELINE_STAGES.map((stage, i) => {
                const isActive = stage.id === activeStage;
                const isPast = i < stageIdx;
                return (
                  <a
                    key={stage.id}
                    href={stage.href}
                    className={`rounded-full px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                      isActive
                        ? 'bg-white/15 text-[#FF5500]'
                        : isPast
                          ? 'text-zinc-300 hover:text-white'
                          : 'text-zinc-500 hover:text-zinc-300'
                    }`}
                  >
                    {stage.label}
                  </a>
                );
              })}
            </div>

            {/* Compact active stage name on mobile */}
            <span className="border-l border-white/15 pl-2 font-mono text-[9px] font-bold uppercase tracking-wider text-[#FF5500] md:hidden whitespace-nowrap shrink-0">
              {TIMELINE_STAGES[stageIdx]?.label ?? 'HERO'}
            </span>

            {/* Auto-Scroll Timeline Button */}
            <button
              type="button"
              onClick={toggleAutoScroll}
              aria-pressed={autoScroll}
              title={
                autoScroll
                  ? 'Pause automatic timeline scroll'
                  : 'Auto-scroll through the portfolio with the 12 live agents'
              }
              className={`inline-flex h-7 items-center gap-1 rounded-full border px-2 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors sm:px-2.5 sm:text-[10px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500] ${
                autoScroll
                  ? 'border-[#FF5500] bg-[#FF5500]/18 text-[#FF5500]'
                  : 'border-white/15 bg-white/5 text-zinc-200 hover:border-[#FF5500] hover:text-[#FF5500]'
              }`}
            >
              {autoScroll ? (
                <Pause className="h-3 w-3" />
              ) : (
                <Play className="h-3 w-3" />
              )}
              <span>{autoScroll ? 'PAUSE' : 'AUTO'}</span>
            </button>

            {/* Replay Full Build Timeline */}
            <button
              type="button"
              onClick={replay}
              title="Replay the 12-agent build timeline from the start"
              className="inline-flex h-7 items-center gap-1 rounded-full border border-white/15 bg-white/5 px-2 font-mono text-[9px] font-bold uppercase tracking-wider text-zinc-200 transition-colors hover:border-[#FF5500] hover:text-[#FF5500] sm:px-2.5 sm:text-[10px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#FF5500]"
            >
              <RotateCcw className="h-3 w-3" />
              <span className="hidden sm:inline">REPLAY</span>
            </button>

            {/* STOP / START Toggle */}
            <button
              type="button"
              onClick={toggleEnabled}
              className={`h-7 rounded-full px-2.5 font-mono text-[9px] font-bold uppercase tracking-wider transition-colors sm:px-3.5 sm:text-[10px] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
                enabled
                  ? 'bg-[#FF5500] text-black hover:bg-[#FF6E26]'
                  : 'border border-white/25 bg-white/10 text-white hover:border-[#FF5500]'
              }`}
            >
              {enabled ? 'STOP' : 'START'}
            </button>
          </div>

          {/* Synchronized hairline orange timeline progress bar */}
          <div aria-hidden="true" className="h-[2px] w-full bg-white/10">
            <div
              ref={progressBarRef}
              style={{ transform: 'scaleX(0)' }}
              className="h-full w-full origin-left bg-[#FF5500] will-change-transform"
            />
          </div>
        </div>
      </div>
    </>
  );
}
