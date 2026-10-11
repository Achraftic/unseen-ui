"use client";

import { useEffect, useState } from "react";
import { CLI_PACKAGE_PREFIX, REGISTRY_BASE_URL } from "@/lib/constants";

export type PackageManager = "pnpm" | "npm" | "yarn" | "bun";
export const PACKAGE_MANAGERS = ["pnpm", "npm", "yarn", "bun"] as const;

const STORAGE_KEY = "unseen_ui_package_manager";
const CHANGE_EVENT = "unseen_ui_package_manager_change";

export function usePackageManager(): [PackageManager, (pm: PackageManager) => void] {
  const [packageManager, setPackageManager] = useState<PackageManager>("pnpm");

  useEffect(() => {
    const update = () => {
      const stored = localStorage.getItem(STORAGE_KEY) as PackageManager;
      if (stored && PACKAGE_MANAGERS.includes(stored)) {
        setPackageManager(stored);
      }
    };

    update();
    window.addEventListener(CHANGE_EVENT, update);
    window.addEventListener("storage", update);
    return () => {
      window.removeEventListener(CHANGE_EVENT, update);
      window.removeEventListener("storage", update);
    };
  }, []);

  const setPm = (pm: PackageManager) => {
    setPackageManager(pm);
    localStorage.setItem(STORAGE_KEY, pm);
    window.dispatchEvent(new Event(CHANGE_EVENT));
  };

  return [packageManager, setPm];
}

export type CommandFormat = "url" | "namespace";

export function getBlockInstallCommand(
  pm: PackageManager,
  blockName: string,
  format: CommandFormat = "url",
): string {
  const target =
    format === "url"
      ? `${REGISTRY_BASE_URL}/${blockName}.json`
      : `${CLI_PACKAGE_PREFIX}/${blockName}`;

  if (pm === "pnpm") return `pnpm dlx shadcn@latest add ${target}`;
  if (pm === "bun") return `bunx --bun shadcn@latest add ${target}`;
  if (pm === "yarn") return `yarn dlx shadcn@latest add ${target}`;
  return `npx shadcn@latest add ${target}`;
}

export function getRegistryDepsCommand(pm: PackageManager, registryDeps: string[]): string {
  const deps = registryDeps.join(" ");
  if (pm === "pnpm") return `pnpm dlx shadcn@latest add ${deps}`;
  if (pm === "bun") return `bunx --bun shadcn@latest add ${deps}`;
  if (pm === "yarn") return `yarn dlx shadcn@latest add ${deps}`;
  return `npx shadcn@latest add ${deps}`;
}

export function getPackageDepsCommand(pm: PackageManager, dependencies: string[]): string {
  const deps = dependencies.join(" ");
  if (pm === "pnpm") return `pnpm add ${deps}`;
  if (pm === "bun") return `bun add ${deps}`;
  if (pm === "yarn") return `yarn add ${deps}`;
  return `npm install ${deps}`;
}
