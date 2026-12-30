"use client";

import * as React from "react";
import { INTERACTIVE_SELECTOR, playUiSound, resolveClickSound, type SoundType } from "@/lib/sounds";

const STORAGE_KEY = "unseen-ui:sound-enabled";

interface SoundContextValue {
  enabled: boolean;
  setEnabled: (value: boolean) => void;
  toggleSound: () => void;
  playSound: (type?: SoundType) => void;
}

const SoundContext = React.createContext<SoundContextValue | null>(null);

export function SoundProvider({ children }: { children: React.ReactNode }) {
  const [enabled, setEnabledState] = React.useState(true);
  const enabledRef = React.useRef(true);
  const lastPointerDownRef = React.useRef<{
    target: EventTarget | null;
    interactive: Element | null;
    time: number;
  }>({
    target: null,
    interactive: null,
    time: 0,
  });

  React.useEffect(() => {
    try {
      const saved = window.localStorage.getItem(STORAGE_KEY);
      if (saved === "false") {
        setEnabledState(false);
        enabledRef.current = false;
      }
    } catch {
      // Ignore storage errors (private browsing, restricted storage)
    }
  }, []);

  const setEnabled = React.useCallback((value: boolean) => {
    setEnabledState(value);
    enabledRef.current = value;
    try {
      window.localStorage.setItem(STORAGE_KEY, String(value));
    } catch {
      // Ignore storage errors
    }
  }, []);

  const playSound = React.useCallback((type: SoundType = "click") => {
    if (!enabledRef.current) return;
    playUiSound(type);
  }, []);

  const toggleSound = React.useCallback(() => {
    const next = !enabledRef.current;
    setEnabled(next);
    // Play a soft confirmation cue only when turning sound ON
    if (next) {
      playUiSound("toggleOn");
    }
  }, [setEnabled]);

  React.useEffect(() => {
    // Trigger immediately on mouse pointerdown for zero-latency tactile response.
    // Touch/pen waits for click so scrolling gestures never emit accidental ticks.
    const handlePointerDown = (event: PointerEvent) => {
      if (!enabledRef.current) return;
      if (event.pointerType !== "mouse" || event.button !== 0) return;

      const sound = resolveClickSound(event.target, "down");
      if (!sound) return;

      const interactive =
        event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;

      lastPointerDownRef.current = {
        target: event.target,
        interactive,
        time: performance.now(),
      };
      playUiSound(sound);
    };

    // Handles touch taps, pen taps, and keyboard activations (Enter/Space).
    const handleClick = (event: MouseEvent) => {
      if (!enabledRef.current) return;

      const interactive =
        event.target instanceof Element ? event.target.closest(INTERACTIVE_SELECTOR) : null;

      const last = lastPointerDownRef.current;
      const withinWindow = performance.now() - last.time < 500;
      if (
        event.detail > 0 &&
        withinWindow &&
        (last.target === event.target || (interactive !== null && last.interactive === interactive))
      ) {
        return;
      }

      const sound = resolveClickSound(event.target, "click");
      if (sound) {
        playUiSound(sound);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown, { capture: true, passive: true });
    document.addEventListener("click", handleClick, { capture: true, passive: true });

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown, { capture: true });
      document.removeEventListener("click", handleClick, { capture: true });
    };
  }, []);

  const value = React.useMemo(
    () => ({ enabled, setEnabled, toggleSound, playSound }),
    [enabled, setEnabled, toggleSound, playSound],
  );

  return <SoundContext.Provider value={value}>{children}</SoundContext.Provider>;
}

export function useSound() {
  const context = React.useContext(SoundContext);
  if (!context) {
    throw new Error("useSound must be used within a SoundProvider");
  }
  return context;
}
