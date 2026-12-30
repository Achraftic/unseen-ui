export type SoundType =
  | "click"
  | "primary"
  | "link"
  | "toggleOn"
  | "toggleOff"
  | "tab"
  | "copy"
  | "open"
  | "close"
  | "destructive"
  | "menuItem"
  | "soft";

const VALID_SOUNDS = new Set<string>([
  "click",
  "primary",
  "link",
  "toggleOn",
  "toggleOff",
  "tab",
  "copy",
  "open",
  "close",
  "destructive",
  "menuItem",
  "soft",
]);

interface AudioEngine {
  ctx: AudioContext;
  masterGain: GainNode;
  warmthFilter: BiquadFilterNode;
  compressor: DynamicsCompressorNode;
  tapNoise: AudioBuffer;
  breathNoise: AudioBuffer;
}

let engine: AudioEngine | null = null;
const lastPlayedAt = new Map<SoundType, number>();
const COOLDOWN_MS = 28;

/**
 * Generates soft, warm pink-ish noise with a smooth rounded envelope
 * so clicks sound matte and woody instead of harsh or static-like.
 */
function createWarmNoiseBuffer(
  ctx: AudioContext,
  durationSec: number,
  decayFactor: number,
): AudioBuffer {
  const sampleCount = Math.max(1, Math.floor(ctx.sampleRate * durationSec));
  const buffer = ctx.createBuffer(1, sampleCount, ctx.sampleRate);
  const channel = buffer.getChannelData(0);

  let prev = 0;
  for (let i = 0; i < sampleCount; i++) {
    const t = i / sampleCount;
    // Fast cosine fade-in prevents harsh digital clicks at sample 0
    const fadeIn = Math.min(1, i / Math.max(1, ctx.sampleRate * 0.002));
    const envelope = fadeIn * Math.exp(-t * decayFactor);
    const white = Math.random() * 2 - 1;
    // One-pole smoothing softens high-frequency grit into warm tactile texture
    prev = prev * 0.62 + white * 0.38;
    channel[i] = prev * envelope;
  }

  return buffer;
}

function getEngine(): AudioEngine | null {
  if (typeof window === "undefined") return null;

  const AudioCtx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!AudioCtx) return null;

  if (!engine) {
    const ctx = new AudioCtx();

    // Gentle master low-pass keeps every sound smooth and warm on all speakers
    const warmthFilter = ctx.createBiquadFilter();
    warmthFilter.type = "lowpass";
    warmthFilter.frequency.value = 2200;
    warmthFilter.Q.value = 0.7;

    const compressor = ctx.createDynamicsCompressor();
    compressor.threshold.value = -16;
    compressor.knee.value = 20;
    compressor.ratio.value = 5;
    compressor.attack.value = 0.005;
    compressor.release.value = 0.14;

    const masterGain = ctx.createGain();
    masterGain.gain.value = 0.62;

    masterGain.connect(warmthFilter);
    warmthFilter.connect(compressor);
    compressor.connect(ctx.destination);

    engine = {
      ctx,
      masterGain,
      warmthFilter,
      compressor,
      tapNoise: createWarmNoiseBuffer(ctx, 0.04, 7.2),
      breathNoise: createWarmNoiseBuffer(ctx, 0.1, 3.6),
    };
  }

  if (engine.ctx.state === "suspended") {
    void engine.ctx.resume().catch(() => {
      // Autoplay policies may keep context suspended until the next gesture
    });
  }

  return engine;
}

/** Tiny organic variation so repeated clicks feel calm and natural. */
function jitter(amount = 0.03): number {
  return 1 + (Math.random() * 2 - 1) * amount;
}

function cleanupOnEnd(source: AudioScheduledSourceNode, nodes: AudioNode[]): void {
  source.onended = () => {
    for (const node of nodes) {
      try {
        node.disconnect();
      } catch {
        // Node may already be disconnected
      }
    }
  };
}

function playSoftTap(
  eng: AudioEngine,
  options: {
    buffer: AudioBuffer;
    startFreq: number;
    endFreq?: number;
    q?: number;
    duration: number;
    gain: number;
    attack?: number;
    delay?: number;
  },
): void {
  const { ctx, masterGain } = eng;
  const now = ctx.currentTime + (options.delay ?? 0);
  const attack = options.attack ?? 0.003;

  const source = ctx.createBufferSource();
  source.buffer = options.buffer;

  const filter = ctx.createBiquadFilter();
  filter.type = "bandpass";
  filter.frequency.setValueAtTime(options.startFreq * jitter(0.035), now);
  if (options.endFreq !== undefined) {
    filter.frequency.exponentialRampToValueAtTime(
      Math.max(80, options.endFreq * jitter(0.025)),
      now + options.duration,
    );
  }
  filter.Q.setValueAtTime(options.q ?? 1.1, now);

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.linearRampToValueAtTime(Math.min(0.45, options.gain), now + attack);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

  source.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(masterGain);

  cleanupOnEnd(source, [source, filter, gainNode]);
  source.start(now);
  source.stop(now + options.duration + 0.01);
}

function playWarmTone(
  eng: AudioEngine,
  options: {
    startFreq: number;
    endFreq?: number;
    duration: number;
    gain: number;
    attack?: number;
    delay?: number;
    filterFreq?: number;
    jitterAmount?: number;
  },
): void {
  const { ctx, masterGain } = eng;
  const now = ctx.currentTime + (options.delay ?? 0);
  const attack = options.attack ?? 0.006;
  const variance = jitter(options.jitterAmount ?? 0.018);

  const osc = ctx.createOscillator();
  osc.type = "sine";
  osc.frequency.setValueAtTime(options.startFreq * variance, now);
  if (options.endFreq !== undefined) {
    osc.frequency.exponentialRampToValueAtTime(
      Math.max(40, options.endFreq * variance),
      now + options.duration,
    );
  }

  const filter = ctx.createBiquadFilter();
  filter.type = "lowpass";
  filter.frequency.setValueAtTime(options.filterFreq ?? 1100, now);

  const gainNode = ctx.createGain();
  gainNode.gain.setValueAtTime(0.0001, now);
  gainNode.gain.linearRampToValueAtTime(Math.min(0.35, options.gain), now + attack);
  gainNode.gain.exponentialRampToValueAtTime(0.0001, now + options.duration);

  osc.connect(filter);
  filter.connect(gainNode);
  gainNode.connect(masterGain);

  cleanupOnEnd(osc, [osc, filter, gainNode]);
  osc.start(now);
  osc.stop(now + options.duration + 0.015);
}

/**
 * Play a smooth, warm, muted UI sound.
 * All tones are rounded sine waves and low-passed soft pink noise routed through
 * a gentle master warmth filter so clicks never sound harsh or beepy.
 */
export function playUiSound(type: SoundType = "click"): void {
  const eng = getEngine();
  if (!eng) return;

  const nowMs = performance.now();
  const prevMs = lastPlayedAt.get(type) ?? 0;
  if (nowMs - prevMs < COOLDOWN_MS) return;
  lastPlayedAt.set(type, nowMs);

  switch (type) {
    case "click":
      // Soft matte key tap: warm low-mid transient + cushioned rounded body
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1150,
        endFreq: 680,
        q: 1.1,
        duration: 0.022,
        gain: 0.16,
      });
      playWarmTone(eng, {
        startFreq: 190,
        endFreq: 115,
        duration: 0.038,
        gain: 0.065,
        attack: 0.003,
        filterFreq: 620,
      });
      break;

    case "primary":
      // Cushioned, slightly fuller press for primary actions
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 980,
        endFreq: 560,
        q: 1.0,
        duration: 0.026,
        gain: 0.18,
      });
      playWarmTone(eng, {
        startFreq: 175,
        endFreq: 98,
        duration: 0.052,
        gain: 0.085,
        attack: 0.004,
        filterFreq: 680,
      });
      break;

    case "link":
      // Ultra-soft, smooth tick for links so browsing stays calm
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1450,
        endFreq: 900,
        q: 1.2,
        duration: 0.016,
        gain: 0.1,
      });
      playWarmTone(eng, {
        startFreq: 260,
        endFreq: 195,
        duration: 0.028,
        gain: 0.03,
        attack: 0.003,
        filterFreq: 750,
      });
      break;

    case "menuItem":
      // Gentle wooden detent for sidebar, menu, and command palette rows
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1250,
        endFreq: 760,
        q: 1.25,
        duration: 0.018,
        gain: 0.11,
      });
      playWarmTone(eng, {
        startFreq: 240,
        endFreq: 175,
        duration: 0.032,
        gain: 0.04,
        attack: 0.003,
        filterFreq: 700,
      });
      break;

    case "toggleOn":
      // Smooth warm upward lift (light / on / enabled)
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1300,
        endFreq: 950,
        q: 1.1,
        duration: 0.018,
        gain: 0.1,
      });
      playWarmTone(eng, {
        startFreq: 240,
        endFreq: 350,
        duration: 0.075,
        gain: 0.062,
        attack: 0.008,
        delay: 0.005,
        filterFreq: 950,
        jitterAmount: 0.01,
      });
      break;

    case "toggleOff":
      // Smooth warm downward settle (dark / off / muted)
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 980,
        endFreq: 620,
        q: 1.1,
        duration: 0.018,
        gain: 0.095,
      });
      playWarmTone(eng, {
        startFreq: 320,
        endFreq: 205,
        duration: 0.075,
        gain: 0.058,
        attack: 0.008,
        delay: 0.005,
        filterFreq: 800,
        jitterAmount: 0.01,
      });
      break;

    case "tab":
      // Muted soft wooden pebble tap for tabs
      playWarmTone(eng, {
        startFreq: 270,
        endFreq: 175,
        duration: 0.048,
        gain: 0.068,
        attack: 0.004,
        filterFreq: 760,
      });
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1100,
        endFreq: 640,
        q: 1.15,
        duration: 0.016,
        gain: 0.085,
      });
      break;

    case "copy":
      // Silky, velvety warm soft double-tap / muted wooden confirmation (no sharp beep)
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 1200,
        endFreq: 780,
        q: 1.0,
        duration: 0.018,
        gain: 0.095,
      });
      playWarmTone(eng, {
        startFreq: 245,
        endFreq: 215,
        duration: 0.058,
        gain: 0.055,
        attack: 0.006,
        filterFreq: 760,
        jitterAmount: 0.01,
      });
      playWarmTone(eng, {
        startFreq: 330,
        endFreq: 310,
        duration: 0.09,
        gain: 0.048,
        attack: 0.009,
        delay: 0.042,
        filterFreq: 880,
        jitterAmount: 0.01,
      });
      break;

    case "open":
      // Soft cushioned upward breath for dialogs, search, dropdowns, accordions
      playSoftTap(eng, {
        buffer: eng.breathNoise,
        startFreq: 520,
        endFreq: 1080,
        q: 0.9,
        duration: 0.065,
        gain: 0.075,
        attack: 0.008,
      });
      playWarmTone(eng, {
        startFreq: 215,
        endFreq: 300,
        duration: 0.072,
        gain: 0.042,
        attack: 0.01,
        filterFreq: 820,
      });
      break;

    case "close":
      // Soft cushioned downward settle for close, dismiss, cancel
      playSoftTap(eng, {
        buffer: eng.breathNoise,
        startFreq: 980,
        endFreq: 420,
        q: 0.9,
        duration: 0.06,
        gain: 0.07,
        attack: 0.006,
      });
      playWarmTone(eng, {
        startFreq: 280,
        endFreq: 185,
        duration: 0.068,
        gain: 0.042,
        attack: 0.008,
        filterFreq: 720,
      });
      break;

    case "destructive":
      // Soft dampened low thud (calm, informative, never harsh)
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 760,
        endFreq: 420,
        q: 1.0,
        duration: 0.022,
        gain: 0.12,
      });
      playWarmTone(eng, {
        startFreq: 170,
        endFreq: 112,
        duration: 0.062,
        gain: 0.072,
        attack: 0.005,
        filterFreq: 480,
      });
      break;

    case "soft":
      // Whisper-soft velvet tap
      playSoftTap(eng, {
        buffer: eng.tapNoise,
        startFreq: 920,
        endFreq: 580,
        q: 1.0,
        duration: 0.016,
        gain: 0.08,
      });
      break;
  }
}

export const INTERACTIVE_SELECTOR = [
  "button",
  "a[href]",
  '[role="button"]',
  '[role="tab"]',
  '[role="switch"]',
  '[role="checkbox"]',
  '[role="radio"]',
  '[role="menuitem"]',
  '[role="menuitemcheckbox"]',
  '[role="menuitemradio"]',
  '[role="option"]',
  "[cmdk-item]",
  '[data-slot="accordion-trigger"]',
  "[data-sound]",
  "summary",
  'input[type="checkbox"]',
  'input[type="radio"]',
].join(", ");

/**
 * Determine the most fitting smooth sound for an interactive DOM target.
 * Pass `phase: "down"` when called from pointerdown (before React/DOM state flips)
 * or `phase: "click"` when called from click (after native checkbox flips).
 */
export function resolveClickSound(
  target: EventTarget | null,
  phase: "down" | "click" = "down",
): SoundType | null {
  if (!(target instanceof Element)) return null;

  // Never play click sounds inside text inputs or editable areas
  if (
    target.closest(
      'input:not([type="checkbox"]):not([type="radio"]):not([type="button"]):not([type="submit"]), textarea, [contenteditable="true"]',
    )
  ) {
    return null;
  }

  const interactive = target.closest(INTERACTIVE_SELECTOR);
  if (!interactive) return null;

  // Explicit opt-out or override
  const explicit = interactive.getAttribute("data-sound");
  if (explicit === "none") return null;
  if (explicit && VALID_SOUNDS.has(explicit)) {
    return explicit as SoundType;
  }

  // Disabled controls stay silent
  if (
    interactive.hasAttribute("disabled") ||
    interactive.getAttribute("aria-disabled") === "true" ||
    interactive.hasAttribute("data-disabled")
  ) {
    return null;
  }

  const tag = interactive.tagName.toLowerCase();
  const role = interactive.getAttribute("role");
  const slot = interactive.getAttribute("data-slot");
  const variant = interactive.getAttribute("data-variant");
  const expanded = interactive.getAttribute("aria-expanded");
  const dataState = interactive.getAttribute("data-state");
  const checkedAttr = interactive.getAttribute("aria-checked");
  const pressedAttr = interactive.getAttribute("aria-pressed");

  const label = (
    interactive.getAttribute("aria-label") ||
    interactive.getAttribute("title") ||
    interactive.textContent ||
    ""
  )
    .toLowerCase()
    .trim();

  // Binary switches, checkboxes, radios
  if (
    role === "switch" ||
    role === "checkbox" ||
    role === "radio" ||
    role === "menuitemcheckbox" ||
    role === "menuitemradio" ||
    (tag === "input" &&
      (interactive.getAttribute("type") === "checkbox" ||
        interactive.getAttribute("type") === "radio"))
  ) {
    if (tag === "input") {
      const isChecked = (interactive as HTMLInputElement).checked;
      const becomingChecked = phase === "down" ? !isChecked : isChecked;
      return becomingChecked ? "toggleOn" : "toggleOff";
    }
    const currentlyOn = checkedAttr === "true" || dataState === "checked";
    return currentlyOn ? "toggleOff" : "toggleOn";
  }

  // Toggle buttons with aria-pressed
  if (pressedAttr === "true" || pressedAttr === "false") {
    return pressedAttr === "true" ? "toggleOff" : "toggleOn";
  }

  // Accordions & disclosures
  if (slot === "accordion-trigger" || tag === "summary") {
    if (expanded === "true" || dataState === "open") return "close";
    if (expanded === "false" || dataState === "closed") return "open";
    return "tab";
  }

  // Tabs
  if (role === "tab") {
    return "tab";
  }

  // Copy / install actions
  if (
    label.includes("copy") ||
    label.includes("copied") ||
    label.includes("install") ||
    slot === "copy-button"
  ) {
    return "copy";
  }

  // Theme switcher: warm upward for light, warm downward for dark
  if (label.includes("switch to light theme")) return "toggleOn";
  if (label.includes("switch to dark theme")) return "toggleOff";

  // Close / dismiss / cancel
  if (
    slot === "dialog-close" ||
    slot === "sheet-close" ||
    slot === "drawer-close" ||
    label === "close" ||
    label.startsWith("close ") ||
    label.includes("dismiss") ||
    label.includes("cancel")
  ) {
    return "close";
  }

  // Destructive actions
  if (
    variant === "destructive" ||
    label.includes("delete") ||
    label.includes("remove") ||
    label.includes("clear all")
  ) {
    return "destructive";
  }

  // Dialog, menu, search, popover, drawer triggers
  if (
    interactive.getAttribute("aria-haspopup") === "dialog" ||
    interactive.getAttribute("aria-haspopup") === "menu" ||
    interactive.getAttribute("aria-haspopup") === "listbox" ||
    slot === "dialog-trigger" ||
    slot === "sheet-trigger" ||
    slot === "drawer-trigger" ||
    slot === "popover-trigger" ||
    slot === "dropdown-menu-trigger" ||
    label.includes("search")
  ) {
    return expanded === "true" || dataState === "open" ? "close" : "open";
  }

  // Command palette, menu items, sidebar links
  if (
    interactive.hasAttribute("cmdk-item") ||
    role === "menuitem" ||
    role === "option" ||
    interactive.getAttribute("data-sidebar") === "menu-button"
  ) {
    return "menuItem";
  }

  // Links
  if (tag === "a" || variant === "link") {
    return "link";
  }

  // Primary buttons
  if (variant === "default" && tag === "button") {
    return "primary";
  }

  if (tag === "button" || role === "button") {
    return "click";
  }

  return "soft";
}
