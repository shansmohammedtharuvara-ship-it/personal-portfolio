import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';

export type AgentId =
  | 'layout'
  | 'typeset'
  | 'copy'
  | 'portrait'
  | 'palette'
  | 'metrics'
  | 'grid'
  | 'tokens'
  | 'ship'
  | 'audit'
  | 'stack'
  | 'speed';

export interface AgentMeta {
  id: AgentId;
  index: number;
  label: string;
  role: string;
  bg: string;
  text: string;
  // Home parking slot as viewport fraction when idle (kept politely on margins)
  homeX: number;
  homeY: number;
}

export const AGENT_ROSTER: AgentMeta[] = [
  { id: 'layout', index: 0, label: 'Layout', role: 'Frames & Blueprints', bg: '#FACC15', text: '#060606', homeX: 0.06, homeY: 0.19 },
  { id: 'typeset', index: 1, label: 'Typeset', role: 'Display Headlines', bg: '#FF5500', text: '#060606', homeX: 0.05, homeY: 0.42 },
  { id: 'copy', index: 2, label: 'Copy', role: 'Bio & Descriptions', bg: '#34D399', text: '#060606', homeX: 0.06, homeY: 0.66 },
  { id: 'portrait', index: 3, label: 'Portrait', role: 'Hero Portrait', bg: '#F472B6', text: '#060606', homeX: 0.91, homeY: 0.22 },
  { id: 'palette', index: 4, label: 'Palette', role: 'Orange Accents', bg: '#F59E0B', text: '#060606', homeX: 0.91, homeY: 0.46 },
  { id: 'metrics', index: 5, label: 'Metrics', role: 'Stats & Numbers', bg: '#2DD4BF', text: '#060606', homeX: 0.91, homeY: 0.68 },
  { id: 'grid', index: 6, label: 'Grid', role: 'Bento Work Cards', bg: '#60A5FA', text: '#060606', homeX: 0.14, homeY: 0.84 },
  { id: 'tokens', index: 7, label: 'Tokens', role: 'Tech Stack & Specs', bg: '#A78BFA', text: '#060606', homeX: 0.3, homeY: 0.86 },
  { id: 'ship', index: 8, label: 'Ship', role: 'CTAs & Closing', bg: '#FF7849', text: '#060606', homeX: 0.72, homeY: 0.86 },
  { id: 'audit', index: 9, label: 'Audit', role: 'LinkedIn Proof', bg: '#FB7185', text: '#060606', homeX: 0.86, homeY: 0.84 },
  { id: 'stack', index: 10, label: 'Stack', role: 'Marquee & Edu', bg: '#38BDF8', text: '#060606', homeX: 0.2, homeY: 0.12 },
  { id: 'speed', index: 11, label: 'Speed', role: 'Rows & Gallery', bg: '#4ADE80', text: '#060606', homeX: 0.82, homeY: 0.12 },
];

export const AGENT_BY_ID: Record<AgentId, AgentMeta> = AGENT_ROSTER.reduce(
  (acc, agent) => {
    acc[agent.id] = agent;
    return acc;
  },
  {} as Record<AgentId, AgentMeta>
);

export interface AgentTaskPayload {
  agentId: AgentId;
  x: number;
  y: number;
  // Optional short status hint (e.g. when actively typing)
  active: boolean;
  // Optional bounding box to frame while building
  box?: {
    left: number;
    top: number;
    width: number;
    height: number;
  };
  // Token helps prevent an older finished element from releasing a newer task
  ownerToken: string;
}

type TaskListener = (payload: AgentTaskPayload) => void;
type ReleaseListener = (agentId: AgentId, ownerToken: string) => void;
type ScrollListener = (progress: number) => void;
type RevealCheckListener = () => void;

class AgentCommandBus {
  private taskListeners = new Set<TaskListener>();
  private releaseListeners = new Set<ReleaseListener>();
  private scrollListeners = new Set<ScrollListener>();
  private revealCheckListeners = new Set<RevealCheckListener>();
  private lastScrollProgress = 0;

  subscribeTask(fn: TaskListener) {
    this.taskListeners.add(fn);
    return () => {
      this.taskListeners.delete(fn);
    };
  }

  subscribeRelease(fn: ReleaseListener) {
    this.releaseListeners.add(fn);
    return () => {
      this.releaseListeners.delete(fn);
    };
  }

  subscribeScrollProgress(fn: ScrollListener) {
    this.scrollListeners.add(fn);
    fn(this.lastScrollProgress);
    return () => {
      this.scrollListeners.delete(fn);
    };
  }

  subscribeRevealCheck(fn: RevealCheckListener) {
    this.revealCheckListeners.add(fn);
    return () => {
      this.revealCheckListeners.delete(fn);
    };
  }

  dispatchTask(payload: AgentTaskPayload) {
    for (const fn of this.taskListeners) {
      fn(payload);
    }
  }

  releaseAgent(agentId: AgentId, ownerToken: string) {
    for (const fn of this.releaseListeners) {
      fn(agentId, ownerToken);
    }
  }

  emitScrollProgress(progress: number) {
    this.lastScrollProgress = progress;
    for (const fn of this.scrollListeners) {
      fn(progress);
    }
  }

  emitRevealCheck() {
    for (const fn of this.revealCheckListeners) {
      fn();
    }
  }
}

export const agentBus = new AgentCommandBus();

export interface TimelineStage {
  id: string;
  label: string;
  href: string;
}

export const TIMELINE_STAGES: TimelineStage[] = [
  { id: 'top', label: 'HERO', href: '#top' },
  { id: 'work', label: 'WORK', href: '#work' },
  { id: 'achievements', label: 'TRACK', href: '#achievements' },
  { id: 'about', label: 'ABOUT', href: '#about' },
  { id: 'gallery', label: 'GALLERY', href: '#gallery' },
  { id: 'contact', label: 'CONTACT', href: '#contact' },
];

interface AgentTimelineContextValue {
  enabled: boolean;
  setEnabled: (val: boolean) => void;
  toggleEnabled: () => void;
  autoScroll: boolean;
  toggleAutoScroll: () => void;
  stopAutoScroll: () => void;
  runId: number;
  replay: () => void;
  activeStage: string;
  bootPhase: 'gather' | 'build' | 'ready';
}

const AgentTimelineContext = createContext<AgentTimelineContextValue | null>(null);

export function AgentTimelineProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [autoScroll, setAutoScroll] = useState(false);
  const [autoScrollDelayMs, setAutoScrollDelayMs] = useState(0);
  const [runId, setRunId] = useState(0);
  const [activeStage, setActiveStage] = useState('top');
  const [bootPhase, setBootPhase] = useState<'gather' | 'build' | 'ready'>(() => {
    if (typeof window === 'undefined') return 'ready';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'gather';
  });

  // Fast, crisp boot choreography so the page is visible immediately (< 0.3s gather)
  useEffect(() => {
    if (!enabled) {
      setBootPhase('ready');
      return;
    }

    setBootPhase('gather');
    const t1 = window.setTimeout(() => setBootPhase('build'), 220);
    const t2 = window.setTimeout(() => setBootPhase('ready'), 2600);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [runId, enabled]);

  // Zero-rerender scroll tracking: progress updates DOM directly via agentBus; activeStage only triggers when section changes
  useEffect(() => {
    let ticking = false;
    let settleCheckTimer: number | undefined;
    let cachedDocHeight = 0;
    let cachedOffsets: { id: string; top: number }[] = [];

    const measureLayout = () => {
      cachedDocHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      cachedOffsets = TIMELINE_STAGES.map((stage) => {
        const el = document.getElementById(stage.id);
        return { id: stage.id, top: el ? el.offsetTop : Infinity };
      });
    };

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      if (cachedDocHeight <= 0) measureLayout();
      const progress =
        cachedDocHeight > 0
          ? Math.min(1, Math.max(0, scrollTop / cachedDocHeight))
          : 0;
      agentBus.emitScrollProgress(progress);

      const probeY = scrollTop + window.innerHeight * 0.35;
      let current = 'top';
      for (const item of cachedOffsets) {
        if (item.top <= probeY) {
          current = item.id;
        }
      }
      setActiveStage((prev) => (prev === current ? prev : current));
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
      if (settleCheckTimer) window.clearTimeout(settleCheckTimer);
      settleCheckTimer = window.setTimeout(() => {
        agentBus.emitRevealCheck();
      }, 90);
    };

    const onResize = () => {
      measureLayout();
      onScroll();
    };

    measureLayout();
    updateScroll();

    const settleTimer = window.setTimeout(measureLayout, 600);
    const resizeObserver =
      typeof ResizeObserver !== 'undefined'
        ? new ResizeObserver(() => measureLayout())
        : null;
    if (resizeObserver) {
      resizeObserver.observe(document.body);
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onResize, { passive: true });
    return () => {
      window.clearTimeout(settleTimer);
      if (settleCheckTimer) window.clearTimeout(settleCheckTimer);
      resizeObserver?.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  // Timeline-synced Auto-Scroll loop (bypasses CSS scroll-smooth & updates scrollingElement directly)
  useEffect(() => {
    if (!autoScroll) return;

    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';

    let rafId = 0;
    let startTimer: number | undefined;
    let lastTime = 0;
    let startedAt = performance.now();
    const scroller = () => document.scrollingElement || document.documentElement;
    let currentY = scroller().scrollTop;
    let stopped = false;

    const stopNow = () => {
      if (stopped) return;
      stopped = true;
      setAutoScroll(false);
    };

    const onUserInterrupt = (e: Event) => {
      // Ignore trailing events fired right as the user clicks/taps the AUTO button
      if (performance.now() - startedAt < 280) return;
      const target = e.target as HTMLElement | null;
      if (target && target.closest('[data-agent-controls="true"]')) return;
      stopNow();
    };

    const onKeyInterrupt = (e: KeyboardEvent) => {
      if (
        e.key === 'ArrowDown' ||
        e.key === 'ArrowUp' ||
        e.key === 'PageDown' ||
        e.key === 'PageUp' ||
        e.key === 'Home' ||
        e.key === 'End' ||
        e.key === ' '
      ) {
        stopNow();
      }
    };

    const getMaxScroll = () => {
      const el = scroller();
      return Math.max(0, el.scrollHeight - window.innerHeight);
    };

    const step = (now: number) => {
      if (stopped) return;
      if (!lastTime) {
        lastTime = now;
        currentY = scroller().scrollTop;
      }

      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;

      const maxScroll = getMaxScroll();
      if (maxScroll <= 0) {
        stopNow();
        return;
      }

      // Video-matched cinema pace (~135–165 px/s) so every agent finishes cleanly on arrival
      const speedPxPerSec = Math.min(170, Math.max(125, window.innerHeight * 0.17));
      currentY = Math.min(maxScroll, currentY + speedPxPerSec * dt);

      const el = scroller();
      el.scrollTop = currentY;
      window.scrollTo(0, currentY);

      if (currentY >= maxScroll - 1) {
        agentBus.emitRevealCheck();
        stopNow();
        return;
      }

      rafId = requestAnimationFrame(step);
    };

    const begin = () => {
      if (stopped) return;
      currentY = scroller().scrollTop;
      lastTime = 0;
      rafId = requestAnimationFrame(step);
    };

    if (autoScrollDelayMs > 0) {
      startTimer = window.setTimeout(begin, autoScrollDelayMs);
    } else {
      begin();
    }

    window.addEventListener('wheel', onUserInterrupt, { passive: true });
    window.addEventListener('touchstart', onUserInterrupt, { passive: true });
    window.addEventListener('keydown', onKeyInterrupt);

    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      if (startTimer) window.clearTimeout(startTimer);
      htmlEl.style.scrollBehavior = prevBehavior;
      window.removeEventListener('wheel', onUserInterrupt);
      window.removeEventListener('touchstart', onUserInterrupt);
      window.removeEventListener('keydown', onKeyInterrupt);
    };
  }, [autoScroll, autoScrollDelayMs]);

  const stopAutoScroll = useCallback(() => {
    setAutoScroll(false);
    setAutoScrollDelayMs(0);
  }, []);

  const toggleEnabled = useCallback(() => {
    setEnabled((prev) => {
      const next = !prev;
      if (!next) {
        setAutoScroll(false);
        setAutoScrollDelayMs(0);
      }
      return next;
    });
  }, []);

  const replay = useCallback(() => {
    setAutoScroll(false);
    setAutoScrollDelayMs(0);
    setEnabled(true);
    const htmlEl = document.documentElement;
    const prevBehavior = htmlEl.style.scrollBehavior;
    htmlEl.style.scrollBehavior = 'auto';
    (document.scrollingElement || document.documentElement).scrollTop = 0;
    window.scrollTo(0, 0);
    htmlEl.style.scrollBehavior = prevBehavior;
    setRunId((r) => r + 1);
  }, []);

  const toggleAutoScroll = useCallback(() => {
    if (autoScroll) {
      setAutoScroll(false);
      setAutoScrollDelayMs(0);
      return;
    }

    setEnabled(true);
    const el = document.scrollingElement || document.documentElement;
    const maxScroll = Math.max(0, el.scrollHeight - window.innerHeight);

    // If user is already at/near the bottom, jump cleanly to the top and replay from Hero
    if (maxScroll > 0 && el.scrollTop >= maxScroll * 0.92) {
      const prevBehavior = document.documentElement.style.scrollBehavior;
      document.documentElement.style.scrollBehavior = 'auto';
      el.scrollTop = 0;
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = prevBehavior;
      setRunId((r) => r + 1);
      setAutoScrollDelayMs(650);
    } else {
      setAutoScrollDelayMs(0);
    }

    setAutoScroll(true);
  }, [autoScroll]);

  const value = useMemo<AgentTimelineContextValue>(
    () => ({
      enabled,
      setEnabled,
      toggleEnabled,
      autoScroll,
      toggleAutoScroll,
      stopAutoScroll,
      runId,
      replay,
      activeStage,
      bootPhase,
    }),
    [
      enabled,
      toggleEnabled,
      autoScroll,
      toggleAutoScroll,
      stopAutoScroll,
      runId,
      replay,
      activeStage,
      bootPhase,
    ]
  );

  return (
    <AgentTimelineContext.Provider value={value}>
      {children}
    </AgentTimelineContext.Provider>
  );
}

export function useAgentTimeline() {
  const ctx = useContext(AgentTimelineContext);
  if (!ctx) {
    throw new Error('useAgentTimeline must be used inside AgentTimelineProvider');
  }
  return ctx;
}
