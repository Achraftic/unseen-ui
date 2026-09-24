"use client";

import * as React from "react";
import { STORAGE_KEYS, CLI_PACKAGE_PREFIX, REGISTRY_BASE_URL } from "@/lib/constants";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";

export const PACKAGE_MANAGERS: readonly PackageManager[] = ["pnpm", "npm", "yarn", "bun"] as const;

const STORAGE_KEY = STORAGE_KEYS.packageManager;
const CHANGE_EVENT = STORAGE_KEYS.packageManagerChange;

let cachedPm: PackageManager = "pnpm";

function getSnapshot(): PackageManager {
  if (typeof window === "undefined") {
    return "pnpm";
  }
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY);
    if (stored === "pnpm" || stored === "npm" || stored === "yarn" || stored === "bun") {
      cachedPm = stored;
      return stored;
    }
  } catch {
    // Graceful fallback on storage access restrictions
  }
  return cachedPm;
}

function getServerSnapshot(): PackageManager {
  return "pnpm";
}

function subscribe(callback: () => void): () => void {
  if (typeof window === "undefined") {
    return () => {};
  }
  const handler = () => callback();
  window.addEventListener(CHANGE_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(CHANGE_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function setPackageManagerPreference(pm: PackageManager): void {
  cachedPm = pm;
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, pm);
    } catch {
      // Graceful fallback
    }
    window.dispatchEvent(new Event(CHANGE_EVENT));
  }
}

export function usePackageManager(): [PackageManager, (pm: PackageManager) => void] {
  const pm = React.useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
  return [pm, setPackageManagerPreference];
}

export type CommandFormat = "url" | "namespace";

export function getBlockInstallCommand(
  pm: PackageManager,
  blockName: string,
  format: CommandFormat = "url"
): string {
  const target =
    format === "url"
      ? `${REGISTRY_BASE_URL}/${blockName}.json`
      : `${CLI_PACKAGE_PREFIX}/${blockName}`;

  switch (pm) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add ${target}`;
    case "bun":
      return `bunx --bun shadcn@latest add ${target}`;
    case "yarn":
      return `yarn dlx shadcn@latest add ${target}`;
    case "npm":
    default:
      return `npx shadcn@latest add ${target}`;
  }
}

export function getRegistryDepsCommand(pm: PackageManager, registryDeps: string[]): string {
  const deps = registryDeps.join(" ");
  switch (pm) {
    case "pnpm":
      return `pnpm dlx shadcn@latest add ${deps}`;
    case "bun":
      return `bunx --bun shadcn@latest add ${deps}`;
    case "yarn":
      return `yarn dlx shadcn@latest add ${deps}`;
    case "npm":
    default:
      return `npx shadcn@latest add ${deps}`;
  }
}

export function getPackageDepsCommand(pm: PackageManager, dependencies: string[]): string {
  const deps = dependencies.join(" ");
  switch (pm) {
    case "pnpm":
      return `pnpm add ${deps}`;
    case "bun":
      return `bun add ${deps}`;
    case "yarn":
      return `yarn add ${deps}`;
    case "npm":
    default:
      return `npm install ${deps}`;
  }
}
