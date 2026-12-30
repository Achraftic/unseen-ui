export type ViewportPresetId = "desktop" | "tablet" | "mobile";

export interface ViewportPreset {
  readonly id: ViewportPresetId;
  readonly label: string;
  readonly shortLabel: string;
  readonly width: string;
  readonly px?: number;
}

export const VIEWPORT_PRESETS: Record<ViewportPresetId, ViewportPreset> = {
  desktop: {
    id: "desktop",
    label: "Desktop (100%)",
    shortLabel: "Desktop",
    width: "100%",
  },
  tablet: {
    id: "tablet",
    label: "Tablet (768px)",
    shortLabel: "Tablet",
    width: "768px",
    px: 768,
  },
  mobile: {
    id: "mobile",
    label: "Mobile (390px)",
    shortLabel: "Mobile",
    width: "390px",
    px: 390,
  },
} as const;

export const MIN_PREVIEW_HEIGHT = 380;
export const MAX_PREVIEW_HEIGHT = 1400;
export const DESKTOP_THRESHOLD_PERCENT = 98;

export const PREVIEW_MESSAGE_TYPES = {
  height: "unseen-preview:height",
  reload: "unseen-preview:reload",
  theme: "unseen-preview:theme",
} as const;

export function clampPreviewHeight(height: number): number {
  if (!Number.isFinite(height)) return MIN_PREVIEW_HEIGHT;
  return Math.min(Math.max(Math.round(height), MIN_PREVIEW_HEIGHT), MAX_PREVIEW_HEIGHT);
}

export function getActivePreset(inPixels: number, percentage: number): ViewportPresetId {
  if (percentage >= DESKTOP_THRESHOLD_PERCENT) {
    return "desktop";
  }
  if (inPixels > 0 && inPixels < 640) {
    return "mobile";
  }
  if (inPixels > 0 && inPixels < 960) {
    return "tablet";
  }
  return "desktop";
}

export function getBreakpointLabel(inPixels: number): string {
  if (inPixels >= 1536) return "2xl";
  if (inPixels >= 1280) return "xl";
  if (inPixels >= 1024) return "lg";
  if (inPixels >= 768) return "md";
  if (inPixels >= 640) return "sm";
  return "mobile";
}
