"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
  type ReactNode,
} from "react";
import type { Reel as ReelMedia } from "@/lib/content/types";
import { prefersReducedMotion, subscribeReducedMotion } from "./motion";

/** What a mounted reel exposes so the player can read and sync its playback. */
export type ReelEntry = {
  id: string;
  title: string;
  reel: ReelMedia;
  getVideo: () => HTMLVideoElement | null;
  /** The activation button, which is also the frame the player grows from. */
  getFrame: () => HTMLButtonElement | null;
  /** Canvas over the preview used to hold a frame during the hand-back from the player. */
  getStill: () => HTMLCanvasElement | null;
};

export type PlayerHandle = { open: (entry: ReelEntry) => void };

type ReelContext = {
  /** Visitor's pause for automatic motion (WCAG 2.2.2). Defaults to the OS reduced-motion setting. */
  motionPaused: boolean;
  setMotionPaused: (paused: boolean) => void;
  /** True while the large player is open; every background reel pauses. */
  playerOpen: boolean;
  setPlayerOpen: (open: boolean) => void;
  register: (entry: ReelEntry) => () => void;
  registerPlayer: (handle: PlayerHandle | null) => void;
  openReel: (id: string) => void;
};

const Ctx = createContext<ReelContext | null>(null);

export function useReels() {
  const ctx = useContext(Ctx);
  if (!ctx) throw new Error("useReels must be used inside <ReelProvider>");
  return ctx;
}

export function ReelProvider({ children }: { children: ReactNode }) {
  const reducedMotion = useSyncExternalStore(subscribeReducedMotion, prefersReducedMotion, () => false);
  // null until the visitor chooses; then their choice wins over the OS default.
  const [override, setOverride] = useState<boolean | null>(null);
  const motionPaused = override ?? reducedMotion;
  const [playerOpen, setPlayerOpen] = useState(false);

  const registry = useRef(new Map<string, ReelEntry>());
  const player = useRef<PlayerHandle | null>(null);

  useEffect(() => {
    document.documentElement.dataset.motion = motionPaused ? "paused" : "playing";
  }, [motionPaused]);

  const register = useCallback((entry: ReelEntry) => {
    registry.current.set(entry.id, entry);
    return () => {
      if (registry.current.get(entry.id) === entry) registry.current.delete(entry.id);
    };
  }, []);

  const registerPlayer = useCallback((handle: PlayerHandle | null) => {
    player.current = handle;
  }, []);

  const openReel = useCallback((id: string) => {
    const entry = registry.current.get(id);
    if (entry) player.current?.open(entry);
  }, []);

  const setMotionPaused = useCallback((paused: boolean) => setOverride(paused), []);

  const value = useMemo<ReelContext>(
    () => ({ motionPaused, setMotionPaused, playerOpen, setPlayerOpen, register, registerPlayer, openReel }),
    [motionPaused, setMotionPaused, playerOpen, register, registerPlayer, openReel],
  );

  return <Ctx.Provider value={value}>{children}</Ctx.Provider>;
}
