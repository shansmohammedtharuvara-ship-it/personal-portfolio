import { useEffect, useRef, useState } from 'react';

interface AgentConfig {
  id: number;
  label: string;
  bg: string;
  text: string;
}

const AGENTS: AgentConfig[] = [
  { id: 0, label: 'Layout', bg: '#FACC15', text: '#0A0A0A' },
  { id: 1, label: 'Copy', bg: '#34D399', text: '#0A0A0A' },
  { id: 2, label: 'Motion', bg: '#F472B6', text: '#0A0A0A' },
  { id: 3, label: 'Grid', bg: '#60A5FA', text: '#0A0A0A' },
  { id: 4, label: 'Tokens', bg: '#A78BFA', text: '#0A0A0A' },
  { id: 5, label: 'Ship', bg: '#FF5C00', text: '#0A0A0A' },
  { id: 6, label: 'Metrics', bg: '#2DD4BF', text: '#0A0A0A' },
  { id: 7, label: 'Audit', bg: '#FB7185', text: '#0A0A0A' },
  { id: 8, label: 'Shader', bg: '#FBBF24', text: '#0A0A0A' },
  { id: 9, label: 'Stack', bg: '#38BDF8', text: '#0A0A0A' },
  { id: 10, label: 'Speed', bg: '#4ADE80', text: '#0A0A0A' },
  { id: 11, label: 'Polish', bg: '#C084FC', text: '#0A0A0A' },
];

interface AgentPhysics {
  x: number;
  y: number;
  tx: number;
  ty: number;
  speed: number;
  waitUntil: number;
}

interface HighlightRect {
  left: number;
  top: number;
  width: number;
  height: number;
  agentLabel: string;
  agentColor: string;
}

export function AgentsOverlay() {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });

  const [highlightRect, setHighlightRect] = useState<HighlightRect | null>(null);
  const agentNodeRefs = useRef<(HTMLDivElement | null)[]>([]);
  const physicsRef = useRef<AgentPhysics[]>([]);

  useEffect(() => {
    if (!enabled) {
      setHighlightRect(null);
      return;
    }

    const w = window.innerWidth;
    const h = window.innerHeight;

    // Initialize 12 agents spread smoothly across the viewport
    if (physicsRef.current.length === 0) {
      physicsRef.current = AGENTS.map((_, idx) => {
        const angle = (idx / AGENTS.length) * Math.PI * 2;
        const rx = w * 0.5 + Math.cos(angle) * (w * 0.32);
        const ry = h * 0.5 + Math.sin(angle) * (h * 0.3);
        return {
          x: rx,
          y: ry,
          tx: Math.random() * (w - 140) + 40,
          ty: Math.random() * (h - 140) + 60,
          speed: 0.018 + (idx % 4) * 0.005,
          waitUntil: performance.now() + idx * 140,
        };
      });
    }

    const pickTarget = (agentIdx: number): { tx: number; ty: number } => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      const targets = Array.from(
        document.querySelectorAll<HTMLElement>('[data-agent-target]')
      ).filter((el) => {
        const r = el.getBoundingClientRect();
        return r.bottom > 40 && r.top < vh - 40 && r.width > 40;
      });

      if (targets.length > 0 && Math.random() < 0.72) {
        const el = targets[(agentIdx + Math.floor(Math.random() * targets.length)) % targets.length];
        const rect = el.getBoundingClientRect();
        const padX = Math.min(rect.width * 0.8, Math.max(20, rect.width - 24));
        const padY = Math.min(rect.height * 0.8, Math.max(16, rect.height - 20));
        return {
          tx: Math.max(24, Math.min(vw - 120, rect.left + Math.random() * padX)),
          ty: Math.max(64, Math.min(vh - 96, rect.top + Math.random() * padY)),
        };
      }

      return {
        tx: Math.max(24, Math.random() * (vw - 130)),
        ty: Math.max(68, Math.random() * (vh - 110)),
      };
    };

    let animId = 0;
    let lastHighlightSwap = 0;

    const tick = (now: number) => {
      const agents = physicsRef.current;

      for (let i = 0; i < agents.length; i++) {
        const a = agents[i];
        const dx = a.tx - a.x;
        const dy = a.ty - a.y;
        const dist = Math.hypot(dx, dy);

        if (dist < 10) {
          if (now > a.waitUntil) {
            const next = pickTarget(i);
            a.tx = next.tx;
            a.ty = next.ty;
            a.waitUntil = now + 700 + Math.random() * 1400;
          }
        } else {
          a.x += dx * a.speed;
          a.y += dy * a.speed;
        }

        const node = agentNodeRefs.current[i];
        if (node) {
          node.style.transform = `translate3d(${a.x.toFixed(1)}px, ${a.y.toFixed(1)}px, 0)`;
        }
      }

      // Periodically show a crisp wireframe inspection box on a visible target like in the video
      if (now - lastHighlightSwap > 2200) {
        lastHighlightSwap = now;
        const vh = window.innerHeight;
        const visibleTargets = Array.from(
          document.querySelectorAll<HTMLElement>('[data-agent-target]')
        ).filter((el) => {
          const r = el.getBoundingClientRect();
          return r.top >= 64 && r.bottom <= vh - 56 && r.width > 80;
        });

        if (visibleTargets.length > 0) {
          const picked =
            visibleTargets[Math.floor(Math.random() * visibleTargets.length)];
          const r = picked.getBoundingClientRect();
          const agent = AGENTS[Math.floor(Math.random() * AGENTS.length)];
          setHighlightRect({
            left: r.left,
            top: r.top,
            width: r.width,
            height: r.height,
            agentLabel: agent.label,
            agentColor: agent.bg,
          });
        } else {
          setHighlightRect(null);
        }
      }

      animId = requestAnimationFrame(tick);
    };

    animId = requestAnimationFrame(tick);

    const handleBuildFocus = (ev: Event) => {
      const detail = (ev as CustomEvent<{
        left: number;
        top: number;
        width: number;
        height: number;
        label: string;
      }>).detail;
      if (!detail) return;

      const vw = window.innerWidth;
      const vh = window.innerHeight;
      if (detail.top + detail.height < 0 || detail.top > vh) return;

      // Redirect 3 agents immediately toward the active text creation block
      const baseIdx = Math.floor(Math.random() * AGENTS.length);
      for (let k = 0; k < 3; k++) {
        const a = physicsRef.current[(baseIdx + k * 4) % AGENTS.length];
        if (!a) continue;
        a.tx = Math.max(
          24,
          Math.min(vw - 120, detail.left + Math.random() * Math.max(40, detail.width))
        );
        a.ty = Math.max(
          64,
          Math.min(vh - 96, detail.top + Math.random() * Math.max(24, detail.height))
        );
        a.waitUntil = performance.now() + 900;
      }

      const matchedAgent =
        AGENTS.find((ag) => ag.label === detail.label) ?? AGENTS[0];
      setHighlightRect({
        left: detail.left,
        top: detail.top,
        width: detail.width,
        height: detail.height,
        agentLabel: matchedAgent.label,
        agentColor: matchedAgent.bg,
      });
    };

    const handleScroll = () => {
      setHighlightRect(null);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('agent-build-focus', handleBuildFocus);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('agent-build-focus', handleBuildFocus);
    };
  }, [enabled]);

  return (
    <>
      {/* Dynamic Wireframe Inspection Overlay */}
      {enabled && highlightRect && (
        <div
          aria-hidden="true"
          style={{
            transform: `translate3d(${highlightRect.left}px, ${highlightRect.top}px, 0)`,
            width: `${highlightRect.width}px`,
            height: `${highlightRect.height}px`,
          }}
          className="pointer-events-none fixed top-0 left-0 z-30 border border-sky-400/50 transition-opacity duration-300"
        >
          {/* Corner Handles */}
          <span className="absolute -top-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
          <span className="absolute -top-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
          <span className="absolute -bottom-1 -left-1 h-2 w-2 border border-sky-400 bg-[#080808]" />
          <span className="absolute -bottom-1 -right-1 h-2 w-2 border border-sky-400 bg-[#080808]" />

          {/* Active Inspector Tag */}
          <span
            style={{ backgroundColor: highlightRect.agentColor }}
            className="absolute -top-5 left-2 rounded-sm px-1.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-wider text-black"
          >
            {highlightRect.agentLabel}
          </span>
        </div>
      )}

      {/* 12 Live Roaming Cursor Agents */}
      {enabled && (
        <div
          aria-hidden="true"
          className="pointer-events-none fixed inset-0 z-40 hidden overflow-hidden sm:block"
        >
          {AGENTS.map((agent, idx) => (
            <div
              key={agent.id}
              ref={(el) => {
                agentNodeRefs.current[idx] = el;
              }}
              className="fixed top-0 left-0 will-change-transform"
            >
              <div className="flex items-start gap-0.5 drop-shadow-[0_4px_12px_rgba(0,0,0,0.6)]">
                <svg
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="-mt-0.5 shrink-0"
                >
                  <path
                    d="M2 1.5L13.5 7.2L8.2 9.1L6.1 14.2L2 1.5Z"
                    fill={agent.bg}
                    stroke="#080808"
                    strokeWidth="1.2"
                    strokeLinejoin="round"
                  />
                </svg>
                <span
                  style={{ backgroundColor: agent.bg, color: agent.text }}
                  className="mt-2 rounded-full px-2 py-0.5 font-mono text-[10px] font-bold leading-none tracking-wide"
                >
                  {agent.label}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Bottom Floating Agents Control Bar matching screenshot */}
      <div className="pointer-events-none fixed right-0 bottom-4 left-0 z-50 flex justify-center px-4">
        <div className="pointer-events-auto flex items-center gap-3 rounded-full border border-white/15 bg-[#111111]/92 px-4 py-1.5 backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.8)]">
          <div className="flex items-center gap-2 font-mono text-[11px] font-semibold tracking-wider text-zinc-300">
            <span
              className={`h-2 w-2 rounded-full ${
                enabled ? 'bg-emerald-400 animate-pulse' : 'bg-zinc-500'
              }`}
            />
            <span>
              {enabled ? '12 AGENTS LIVE | AGENTS ON' : '12 AGENTS PAUSED | AGENTS OFF'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => setEnabled((prev) => !prev)}
            className={`rounded-full px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white ${
              enabled
                ? 'bg-[#FF5C00] text-white hover:bg-[#FF7324]'
                : 'border border-white/20 bg-white/10 text-white hover:border-[#FF5C00]'
            }`}
          >
            {enabled ? 'STOP' : 'START'}
          </button>
        </div>
      </div>
    </>
  );
}
