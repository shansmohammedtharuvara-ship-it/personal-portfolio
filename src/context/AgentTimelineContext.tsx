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

class AgentCommandBus {
  private taskListeners = new Set<TaskListener>();
  private releaseListeners = new Set<ReleaseListener>();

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
  runId: number;
  replay: () => void;
  activeStage: string;
  scrollProgress: number;
  bootPhase: 'gather' | 'build' | 'ready';
}

const AgentTimelineContext = createContext<AgentTimelineContextValue | null>(null);

export function AgentTimelineProvider({ children }: { children: ReactNode }) {
  const [enabled, setEnabled] = useState(() => {
    if (typeof window === 'undefined') return true;
    return !window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  });
  const [runId, setRunId] = useState(0);
  const [activeStage, setActiveStage] = useState('top');
  const [scrollProgress, setScrollProgress] = useState(0);
  const [bootPhase, setBootPhase] = useState<'gather' | 'build' | 'ready'>(() => {
    if (typeof window === 'undefined') return 'ready';
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'ready' : 'gather';
  });

  // Boot choreography matching video 00:00 -> 00:01 -> 00:02
  useEffect(() => {
    if (!enabled) {
      setBootPhase('ready');
      return;
    }

    setBootPhase('gather');
    const t1 = window.setTimeout(() => setBootPhase('build'), 340);
    const t2 = window.setTimeout(() => setBootPhase('ready'), 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
    };
  }, [runId, enabled]);

  // Smooth scroll progress + active timeline stage tracking
  useEffect(() => {
    let ticking = false;

    const updateScroll = () => {
      const scrollTop = window.scrollY;
      const docHeight =
        document.documentElement.scrollHeight - window.innerHeight;
      const progress = docHeight > 0 ? Math.min(1, Math.max(0, scrollTop / docHeight)) : 0;
      setScrollProgress(progress);

      const probeY = scrollTop + window.innerHeight * 0.32;
      let current = 'top';
      for (const stage of TIMELINE_STAGES) {
        const el = document.getElementById(stage.id);
        if (el && el.offsetTop <= probeY) {
          current = stage.id;
        }
      }
      setActiveStage(current);
      ticking = false;
    };

    const onScroll = () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateScroll);
      }
    };

    updateScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  const toggleEnabled = useCallback(() => {
    setEnabled((prev) => !prev);
  }, []);

  const replay = useCallback(() => {
    setEnabled(true);
    window.scrollTo({ top: 0, behavior: 'auto' });
    setRunId((r) => r + 1);
  }, []);

  const value = useMemo<AgentTimelineContextValue>(
    () => ({
      enabled,
      setEnabled,
      toggleEnabled,
      runId,
      replay,
      activeStage,
      scrollProgress,
      bootPhase,
    }),
    [enabled, toggleEnabled, runId, replay, activeStage, scrollProgress, bootPhase]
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
