import { spawnSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const ROOT_DIR = path.join(__dirname, "..");
const PACKAGE_JSON_PATH = path.join(ROOT_DIR, "package.json");
const BIOME_JSON_PATH = path.join(ROOT_DIR, "biome.json");

type DepGroup = "dependencies" | "devDependencies" | "optionalDependencies";

interface PackageJson {
  name?: string;
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  optionalDependencies?: Record<string, string>;
  overrides?: Record<string, string>;
  [key: string]: unknown;
}

interface OutdatedEntry {
  current?: string;
  latest?: string;
  wanted?: string;
  isDeprecated?: boolean;
  dependencyType?: string;
}

interface CliOptions {
  dryRun: boolean;
  prodOnly: boolean;
  devOnly: boolean;
  exact: boolean;
  syncOverrides: boolean;
  verify: boolean;
  exclude: Set<string>;
  help: boolean;
}

const USAGE = `Usage: pnpm run update:packages [options]

Migrate pnpm dependencies in package.json to their latest versions.

Options:
  --dry-run, --check    Show outdated packages without modifying files
  --prod                Update only dependencies and optionalDependencies
  --dev                 Update only devDependencies
  --exact               Write exact versions (no ^ prefix) using --save-exact
  --exclude <pkg,...>   Comma-separated package names to skip (repeatable)
  --sync-overrides      Sync matching package.json overrides to updated versions
  --verify              Run tsc --noEmit and pnpm build after updating
  -h, --help            Show this help message
`;

function parseArgs(argv: string[]): CliOptions {
  const options: CliOptions = {
    dryRun: false,
    prodOnly: false,
    devOnly: false,
    exact: false,
    syncOverrides: false,
    verify: false,
    exclude: new Set(),
    help: false,
  };

  for (let i = 0; i < argv.length; i++) {
    const arg = argv[i];

    switch (arg) {
      case "--":
        break;
      case "--dry-run":
      case "--check":
        options.dryRun = true;
        break;
      case "--prod":
        options.prodOnly = true;
        break;
      case "--dev":
        options.devOnly = true;
        break;
      case "--exact":
        options.exact = true;
        break;
      case "--sync-overrides":
        options.syncOverrides = true;
        break;
      case "--verify":
        options.verify = true;
        break;
      case "-h":
      case "--help":
        options.help = true;
        break;
      case "--exclude": {
        const next = argv[i + 1];
        if (!next || next.startsWith("-")) {
          throw new Error("Missing value for --exclude. Example: --exclude react,react-dom");
        }
        for (const pkg of next.split(",")) {
          const trimmed = pkg.trim();
          if (trimmed) options.exclude.add(trimmed);
        }
        i++;
        break;
      }
      default:
        if (arg.startsWith("--exclude=")) {
          const value = arg.slice("--exclude=".length);
          for (const pkg of value.split(",")) {
            const trimmed = pkg.trim();
            if (trimmed) options.exclude.add(trimmed);
          }
          break;
        }
        throw new Error(`Unknown option: ${arg}`);
    }
  }

  if (options.prodOnly && options.devOnly) {
    throw new Error("Cannot combine --prod and --dev.");
  }

  return options;
}

function readPackageJson(): PackageJson {
  return JSON.parse(fs.readFileSync(PACKAGE_JSON_PATH, "utf8")) as PackageJson;
}

function writePackageJson(pkg: PackageJson): void {
  fs.writeFileSync(PACKAGE_JSON_PATH, `${JSON.stringify(pkg, null, 2)}\n`, "utf8");
}

function getIncludedGroups(options: CliOptions): DepGroup[] {
  if (options.prodOnly) return ["dependencies", "optionalDependencies"];
  if (options.devOnly) return ["devDependencies"];
  return ["dependencies", "devDependencies", "optionalDependencies"];
}

function getManifestDeps(pkg: PackageJson, options: CliOptions): Map<string, string> {
  const deps = new Map<string, string>();
  for (const group of getIncludedGroups(options)) {
    const entries = pkg[group];
    if (!entries) continue;
    for (const [name, version] of Object.entries(entries)) {
      deps.set(name, version);
    }
  }
  return deps;
}

function getBumpKind(current?: string, latest?: string): string {
  if (!current || !latest) return "update";
  const curParts = current
    .replace(/^[^\d]*/, "")
    .split(".")
    .map(Number);
  const latParts = latest
    .replace(/^[^\d]*/, "")
    .split(".")
    .map(Number);
  if (curParts.length < 3 || latParts.length < 3) return "update";
  if (latParts[0] !== curParts[0]) return "major";
  if (latParts[1] !== curParts[1]) return "minor";
  if (latParts[2] !== curParts[2]) return "patch";
  return "update";
}

function runPnpmOutdated(options: CliOptions): Record<string, OutdatedEntry> {
  const args = ["outdated", "--format", "json"];
  if (options.prodOnly) args.push("--prod");
  if (options.devOnly) args.push("--dev");

  const result = spawnSync("pnpm", args, {
    cwd: ROOT_DIR,
    encoding: "utf8",
  });

  if (result.error) {
    throw new Error(`Failed to run pnpm: ${result.error.message}`);
  }

  // pnpm outdated exits 0 when everything is up to date, 1 when outdated packages exist.
  if (result.status !== 0 && result.status !== 1) {
    const details = (result.stderr || result.stdout || "").trim();
    throw new Error(
      `pnpm outdated failed with exit code ${result.status ?? "unknown"}${details ? `:\n${details}` : ""}`,
    );
  }

  const raw = result.stdout.trim();
  if (!raw) return {};

  const parsed: unknown = JSON.parse(raw);
  if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
    return {};
  }

  return parsed as Record<string, OutdatedEntry>;
}

function runCommand(command: string, args: string[], label: string): void {
  console.log(`\n> ${label}: ${command} ${args.join(" ")}`);
  const result = spawnSync(command, args, {
    cwd: ROOT_DIR,
    stdio: "inherit",
  });

  if (result.error) {
    throw new Error(`Failed to run ${label}: ${result.error.message}`);
  }
  if (result.status !== 0) {
    throw new Error(`${label} failed with exit code ${result.status ?? "unknown"}.`);
  }
}

function printOutdatedTable(entries: Array<[string, OutdatedEntry]>): void {
  const rows = entries.map(([name, info]) => {
    const group = info.dependencyType ?? "dependencies";
    const current = info.current ?? "?";
    const latest = info.latest ?? "?";
    const kind = getBumpKind(info.current, info.latest);
    const note = info.isDeprecated ? " [deprecated]" : "";
    return { name, group, transition: `${current} -> ${latest}`, tag: `[${kind}]${note}` };
  });

  const nameWidth = Math.max(...rows.map((r) => r.name.length), 7);
  const groupWidth = Math.max(...rows.map((r) => r.group.length), 5);
  const transWidth = Math.max(...rows.map((r) => r.transition.length), 7);

  console.log(
    `${"Package".padEnd(nameWidth)}  ${"Group".padEnd(groupWidth)}  ${"Version".padEnd(transWidth)}  Type`,
  );
  console.log(
    `${"-".repeat(nameWidth)}  ${"-".repeat(groupWidth)}  ${"-".repeat(transWidth)}  ----`,
  );

  for (const row of rows) {
    console.log(
      `${row.name.padEnd(nameWidth)}  ${row.group.padEnd(groupWidth)}  ${row.transition.padEnd(transWidth)}  ${row.tag}`,
    );
  }
}

function findOutdatedOverrides(
  pkg: PackageJson,
  options: CliOptions,
): Array<{ name: string; current: string; target: string }> {
  const overrides = pkg.overrides;
  if (!overrides) return [];

  const deps = getManifestDeps(pkg, options);
  const mismatches: Array<{ name: string; current: string; target: string }> = [];

  for (const [name, current] of Object.entries(overrides)) {
    if (options.exclude.has(name)) continue;
    const target = deps.get(name);
    if (target && target !== current) {
      mismatches.push({ name, current, target });
    }
  }

  return mismatches;
}

function main(): void {
  let options: CliOptions;
  try {
    options = parseArgs(process.argv.slice(2));
  } catch (error) {
    console.error(`Error: ${error instanceof Error ? error.message : String(error)}\n`);
    console.error(USAGE);
    process.exit(1);
  }

  if (options.help) {
    console.log(USAGE);
    return;
  }

  const beforePkg = readPackageJson();
  const beforeDeps = getManifestDeps(beforePkg, options);

  console.log("Checking for outdated pnpm packages...");
  const outdated = runPnpmOutdated(options);

  const allEntries = Object.entries(outdated).sort(([a], [b]) => a.localeCompare(b));
  const excludedMatches = allEntries.filter(([name]) => options.exclude.has(name));
  const entriesToUpdate = allEntries.filter(([name]) => !options.exclude.has(name));

  if (entriesToUpdate.length > 0) {
    console.log(`\nFound ${entriesToUpdate.length} outdated package(s):\n`);
    printOutdatedTable(entriesToUpdate);
  } else {
    console.log("\nAll checked packages are already up to date.");
  }

  if (excludedMatches.length > 0) {
    console.log(
      `\nSkipping ${excludedMatches.length} excluded package(s): ${excludedMatches.map(([n]) => n).join(", ")}`,
    );
  }

  const initialOverrideMismatches = findOutdatedOverrides(beforePkg, options);
  if (entriesToUpdate.length === 0 && initialOverrideMismatches.length === 0) {
    return;
  }

  if (options.dryRun) {
    if (initialOverrideMismatches.length > 0) {
      console.log("\nOverrides differing from package.json ranges:");
      for (const item of initialOverrideMismatches) {
        console.log(`  - ${item.name}: ${item.current} -> ${item.target}`);
      }
      if (!options.syncOverrides) {
        console.log("  (Pass --sync-overrides to align these entries.)");
      }
    }
    console.log("\nDry run complete. No files were modified.");
    return;
  }

  if (entriesToUpdate.length > 0) {
    const updateArgs = ["update", "--latest"];
    if (options.prodOnly) updateArgs.push("--prod");
    if (options.devOnly) updateArgs.push("--dev");
    if (options.exact) updateArgs.push("--save-exact");

    if (options.exclude.size > 0) {
      const targetPackages = [...beforeDeps.keys()].filter((name) => !options.exclude.has(name));
      if (targetPackages.length === 0) {
        console.log("\nNo packages left to update after exclusions.");
      } else {
        updateArgs.push(...targetPackages);
        runCommand("pnpm", updateArgs, "Updating packages to latest");
      }
    } else {
      runCommand("pnpm", updateArgs, "Updating packages to latest");
    }
  }

  let afterPkg = readPackageJson();
  const overrideMismatches = findOutdatedOverrides(afterPkg, options);

  if (overrideMismatches.length > 0) {
    if (options.syncOverrides) {
      console.log("\nSyncing matching overrides in package.json:");
      afterPkg.overrides = { ...afterPkg.overrides };
      for (const item of overrideMismatches) {
        afterPkg.overrides[item.name] = item.target;
        console.log(`  - ${item.name}: ${item.current} -> ${item.target}`);
      }
      writePackageJson(afterPkg);
      runCommand("pnpm", ["install"], "Reinstalling to apply synced overrides");
      afterPkg = readPackageJson();
    } else {
      console.log("\nWarning: These overrides in package.json differ from dependency ranges:");
      for (const item of overrideMismatches) {
        console.log(`  - ${item.name}: ${item.current} (manifest: ${item.target})`);
      }
      console.log("Re-run with --sync-overrides to update them.");
    }
  }

  const afterDeps = getManifestDeps(afterPkg, options);
  const changed: Array<{ name: string; from: string; to: string }> = [];
  for (const [name, to] of afterDeps.entries()) {
    const from = beforeDeps.get(name);
    if (from && from !== to) {
      changed.push({ name, from, to });
    }
  }

  if (changed.length > 0) {
    console.log(`\nUpdated ${changed.length} package range(s) in package.json:`);
    for (const item of changed.sort((a, b) => a.name.localeCompare(b.name))) {
      console.log(`  - ${item.name}: ${item.from} -> ${item.to}`);
    }
  }

  const biomeVersion = afterDeps.get("@biomejs/biome");
  if (biomeVersion && fs.existsSync(BIOME_JSON_PATH)) {
    const cleanBiome = biomeVersion.replace(/^[^\d]*/, "");
    const biomeConfig = JSON.parse(fs.readFileSync(BIOME_JSON_PATH, "utf8")) as {
      $schema?: string;
    };
    const expectedSchema = `https://biomejs.dev/schemas/${cleanBiome}/schema.json`;
    if (biomeConfig.$schema && biomeConfig.$schema !== expectedSchema) {
      console.log(
        `\nNote: biome.json $schema (${biomeConfig.$schema}) differs from @biomejs/biome (${cleanBiome}).`,
      );
    }
  }

  if (options.verify) {
    runCommand("pnpm", ["exec", "tsc", "--noEmit"], "Type check");
    runCommand("pnpm", ["run", "build"], "Production build");
  } else {
    console.log(
      '\nTip: Run "pnpm exec tsc --noEmit && pnpm run build" (or pass --verify) to verify compatibility.',
    );
  }
}

try {
  main();
} catch (error) {
  console.error(`\nError: ${error instanceof Error ? error.message : String(error)}`);
  process.exit(1);
}
