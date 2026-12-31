/**
 * @title "AI Connector Matrix"
 * @description "Interactive integrations dialog displaying connected AI app tools, callable function signatures, and authorized scopes."
 */
"use client";

import * as React from "react";
import {
  Check,
  Plus,
  ShieldCheck,
  ChevronRight,
  ExternalLink,
  Link2,
  PanelLeftDashed,
} from "lucide-react";
import { Google, Figma, Github, Notion, Vercel, Zapier } from "@lobehub/icons";

import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

// -----------------------------------------------------------------------------
// Types
// -----------------------------------------------------------------------------

interface ToolCapability {
  name: string;
  signature: string;
  description: string;
}

interface ConnectorApp {
  id: string;
  name: string;
  category: string;
  description: string;
  icon: React.ComponentType<{
    size?: string | number;
    className?: string;
  }>;
  connected: boolean;
  permissions: string;
  detailedScopes: string[];
  tools: ToolCapability[];
}

// -----------------------------------------------------------------------------
// Connector Data
// -----------------------------------------------------------------------------

const INITIAL_CONNECTORS: ConnectorApp[] = [
  {
    id: "google",
    name: "Google Workspace",
    category: "Gmail & Drive",
    description: "Allow AI to draft email replies and read docs for context grounding.",
    icon: Google.Color,
    connected: true,
    permissions: "Read emails, view drive files",
    detailedScopes: [
      "Access user profile and email address",
      "Read email threads relevant to user queries",
      "Draft messages directly inside Gmail outbox",
      "Search indexed Google Docs & Spreadsheets",
    ],
    tools: [
      {
        name: "gmail.search_threads",
        signature: "search_threads(query: string, max_results?: number)",
        description: "Retrieves recent relevant threads matching query context.",
      },
      {
        name: "gmail.create_draft",
        signature: "create_draft(to: string, subject: string, body: string)",
        description: "Creates an unsend draft in Gmail for user review.",
      },
      {
        name: "drive.get_doc_content",
        signature: "get_doc_content(file_id: string)",
        description: "Extracts markdown document structure from Google Docs.",
      },
    ],
  },
  {
    id: "figma",
    name: "Figma",
    category: "Design System",
    description: "Inspect component tokens, wireframe layers, and style variables.",
    icon: Figma.Color,
    connected: true,
    permissions: "Read design files, export assets",
    detailedScopes: [
      "Read team design libraries and style tokens",
      "Inspect nested frame hierarchies and layout auto-layout rules",
      "Export vector SVGs and raster assets into code blocks",
    ],
    tools: [
      {
        name: "figma.get_file_nodes",
        signature: "get_file_nodes(file_key: string, node_ids: string[])",
        description: "Parses layout constraints, fills, spacing, and typography.",
      },
      {
        name: "figma.export_svg",
        signature: "export_svg(file_key: string, node_id: string)",
        description: "Exports clean SVG vectors for dynamic React component generation.",
      },
    ],
  },
  {
    id: "github",
    name: "GitHub",
    category: "Code & Repos",
    description: "Authorize AI agent to create pull requests, read issues, and run checks.",
    icon: Github,
    connected: false,
    permissions: "Repo write, workflow trigger",
    detailedScopes: [
      "Read repository file tree and commit history",
      "Open automated pull requests with proposed diffs",
      "Inspect failed GitHub Action run logs for automated debugging",
    ],
    tools: [
      {
        name: "github.create_pull_request",
        signature: "create_pull_request(repo: string, branch: string, title: string, diff: string)",
        description: "Creates a PR with autonomous code adjustments.",
      },
      {
        name: "github.get_workflow_logs",
        signature: "get_workflow_logs(repo: string, run_id: number)",
        description: "Retrieves CI/CD error stack traces for remediation.",
      },
    ],
  },
  {
    id: "notion",
    name: "Notion",
    category: "Knowledge Base",
    description: "Sync workspace pages and company wiki into continuous embeddings.",
    icon: Notion,
    connected: false,
    permissions: "Read databases, write pages",
    detailedScopes: [
      "Query workspace database tables and Kanban boards",
      "Extract markdown content from verified knowledge base pages",
      "Append AI synthesis notes directly into designated documents",
    ],
    tools: [
      {
        name: "notion.query_database",
        signature: "query_database(database_id: string, filter?: object)",
        description: "Finds structured records across company Notion boards.",
      },
      {
        name: "notion.append_block_children",
        signature: "append_block_children(page_id: string, blocks: object[])",
        description: "Appends generative meeting summaries or specs.",
      },
    ],
  },
  {
    id: "vercel",
    name: "Vercel",
    category: "Deployment",
    description: "Inspect deployment logs, build alerts, and serverless runtime metrics.",
    icon: Vercel,
    connected: false,
    permissions: "Read deployments, view analytics",
    detailedScopes: [
      "Fetch real-time build and deployment statuses",
      "Stream edge function logs during error triage",
      "Verify production environment variable availability",
    ],
    tools: [
      {
        name: "vercel.get_latest_deployment",
        signature: "get_latest_deployment(project_id: string)",
        description: "Inspects status, build duration, and commit SHA.",
      },
      {
        name: "vercel.fetch_runtime_logs",
        signature: "fetch_runtime_logs(deployment_id: string, level?: string)",
        description: "Streams serverless exception logs for rapid triage.",
      },
    ],
  },
  {
    id: "zapier",
    name: "Zapier",
    category: "Automation",
    description: "Connect to 6,000+ CRM and webhook actions through AI trigger actions.",
    icon: Zapier.Color,
    connected: false,
    permissions: "Execute zaps, manage triggers",
    detailedScopes: [
      "Trigger multi-step Zapier automation sequences",
      "Pass synthesized payloads into CRM (HubSpot, Salesforce)",
      "Listen for webhook events to initiate agent reasoning cycles",
    ],
    tools: [
      {
        name: "zapier.execute_action",
        signature: "execute_action(action_id: string, params: object)",
        description: "Executes custom webhook triggers across CRM pipelines.",
      },
    ],
  },
];

// -----------------------------------------------------------------------------
// Component
// -----------------------------------------------------------------------------

export interface AiConnectorMatrixProps {
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
  trigger?: React.ReactNode;
  className?: string;
}

export default function AiConnectorMatrix({
  open: controlledOpen,
  onOpenChange,
  trigger,
  className = "",
}: AiConnectorMatrixProps) {
  const [connectors, setConnectors] = React.useState(INITIAL_CONNECTORS);

  const [selectedId, setSelectedId] = React.useState("google");

  const [internalOpen, setInternalOpen] = React.useState(false);
  const open = controlledOpen ?? internalOpen;
  const setOpen = (newOpen: boolean) => {
    if (controlledOpen === undefined) setInternalOpen(newOpen);
    onOpenChange?.(newOpen);
  };

  const [isSidePanelOpen, setIsSidePanelOpen] = React.useState(
    () => typeof window !== "undefined" && !window.matchMedia("(max-width: 767px)").matches,
  );

  const selectedApp = connectors.find((connector) => connector.id === selectedId) ?? connectors[0];

  const ActiveIcon = selectedApp.icon;

  const toggleConnection = (id: string) => {
    setConnectors((prev) =>
      prev.map((app) => (app.id === id ? { ...app, connected: !app.connected } : app)),
    );
  };
  React.useEffect(() => {
    if (typeof window === "undefined") return;
    const media = window.matchMedia("(max-width: 767px)");

    const handleChange = (e: MediaQueryListEvent) => {
      setIsSidePanelOpen(!e.matches);
    };

    media.addEventListener("change", handleChange);

    return () => media.removeEventListener("change", handleChange);
  }, []);

  return (
    <div
      className={
        trigger ? className : cn("flex w-full items-center justify-center p-4", className)
      }>
      <Dialog open={open} onOpenChange={setOpen}>
        {/* Trigger */}
        {trigger ? (
          <DialogTrigger asChild>{trigger}</DialogTrigger>
        ) : (
          <DialogTrigger asChild>
            <Button variant="outline" className="h-9 gap-2 rounded-xl px-4 text-xs">
              <Link2 className="size-3.5" />
              <span>Integrations</span>
            </Button>
          </DialogTrigger>
        )}

        {/* Responsive Dialog */}
        <DialogContent
          className={cn(
            "flex flex-col gap-0 overflow-hidden p-0 shadow-none",
            "w-[calc(100%-1rem)] sm:max-w-7xl",
            "h-[calc(100dvh-1rem)] max-h-[760px]",
            "rounded-xl",
            "sm:w-[calc(100%-2rem)]",
          )}>
          <div className="relative flex min-h-0 flex-1 flex-row overflow-hidden">
            {/* Mobile Backdrop */}
            {isSidePanelOpen && (
              <div
                aria-hidden="true"
                onClick={() => setIsSidePanelOpen(false)}
                className="bg-foreground/25 dark:bg-background/70 absolute inset-0 z-20 md:hidden"
              />
            )}

            {/* -------------------------------------------------- */}
            {/* Left Pane: Connector List */}
            {/* -------------------------------------------------- */}

            <aside
              aria-label="Connectors list"
              className={cn(
                "bg-muted flex shrink-0 flex-col overflow-hidden",
                "md:relative md:inset-auto md:z-auto md:w-72 md:translate-x-0 md:border-r md:border-b-0",
                "absolute inset-y-0 left-0 z-30 w-72 max-w-[85%] transition-transform duration-200 ease-[cubic-bezier(0.23,1,0.32,1)] motion-reduce:transition-none",
                isSidePanelOpen ? "translate-x-0 visible" : "-translate-x-full invisible md:visible",
              )}>
              {/* Sidebar Header */}
              <div className="border-border shrink-0 border-b p-4 md:p-5">
                <DialogTitle className="text-foreground text-sm font-medium">
                  AI App Connectors
                </DialogTitle>

                <p className="text-muted-foreground mt-1 w-full max-w-56 text-xs leading-relaxed">
                  Select an integration to inspect tool schemas and permissions
                </p>
              </div>

              {/* Connector List */}
              <div className="min-h-0 flex-1 space-y-1 overflow-y-auto p-2.5 md:p-3">
                {connectors.map((app) => {
                  const Icon = app.icon;
                  const isSelected = selectedId === app.id;

                  return (
                    <Button
                      key={app.id}
                      type="button"
                      variant="ghost"
                      onClick={() => {
                        setSelectedId(app.id);
                        if (window.matchMedia("(max-width: 767px)").matches) {
                          setIsSidePanelOpen(false);
                        }
                      }}
                      aria-pressed={isSelected}
                      className={cn(
                        "group flex h-auto w-full cursor-pointer",
                        "items-center justify-between gap-2",
                        "rounded-lg p-2.5 text-left font-normal whitespace-normal",
                        "transition-colors",
                        isSelected
                          ? "bg-card text-foreground ring-border hover:bg-card ring-1"
                          : "text-muted-foreground hover:bg-muted/40",
                      )}>
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="bg-muted/60 flex size-9 shrink-0 items-center justify-center rounded-xl p-1.5">
                          <Icon size={18} />
                        </div>

                        <div className="min-w-0">
                          <span className="text-foreground block truncate text-xs font-medium">
                            {app.name}
                          </span>

                          <span className="text-muted-foreground block truncate text-[11px]">
                            {app.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {app.connected ? (
                          <span className="bg-success ring-success/20 flex size-2 rounded-full ring-2" />
                        ) : (
                          <span className="text-muted-foreground text-[11px]">Off</span>
                        )}

                        <ChevronRight
                          className={cn(
                            "size-3.5 transition-transform",
                            isSelected
                              ? "text-foreground translate-x-0.5"
                              : "text-muted-foreground/40",
                          )}
                        />
                      </div>
                    </Button>
                  );
                })}
              </div>
            </aside>

            {/* -------------------------------------------------- */}
            {/* Right Pane: Connector Details */}
            {/* -------------------------------------------------- */}

            <main className="bg-card flex min-h-0 min-w-0 flex-1 flex-col overflow-y-auto">
              <div className="flex-1 space-y-4 p-4 sm:p-5 md:space-y-6 md:p-8">
                <Button
                  type="button"
                  variant="ghost"
                  size="icon-sm"
                  onClick={() => setIsSidePanelOpen((prev) => !prev)}
                  aria-label={isSidePanelOpen ? "Close connectors list" : "Open connectors list"}
                  className="text-muted-foreground hover:text-foreground size-9 rounded-lg md:hidden">
                  <PanelLeftDashed aria-hidden="true" className="size-4" />
                </Button>

                {/* Connector Header */}
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="bg-muted flex size-11 shrink-0 items-center justify-center rounded-xl p-2.5 sm:size-12 sm:rounded-2xl">
                      <ActiveIcon size={26} />
                    </div>

                    <div className="min-w-0">
                      <h2 className="text-foreground truncate text-lg font-medium tracking-tight">
                        {selectedApp.name}
                      </h2>

                      <p className="text-muted-foreground text-xs">{selectedApp.category}</p>
                    </div>
                  </div>

                  <Button
                    variant={selectedApp.connected ? "outline" : "default"}
                    size="sm"
                    onClick={() => toggleConnection(selectedApp.id)}
                    className="h-8 shrink-0 gap-1.5 text-xs">
                    {selectedApp.connected ? (
                      <>
                        <Check className="text-foreground size-3.5" />
                        <span>Connected</span>
                      </>
                    ) : (
                      <>
                        <Plus className="size-3.5" />
                        <span>Connect App</span>
                      </>
                    )}
                  </Button>
                </div>

                {/* Description */}
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {selectedApp.description}
                </p>

                {/* Tools */}
                <section className="space-y-2.5">
                  <h3 className="text-foreground text-sm font-medium">Tools</h3>

                  <div className="space-y-2">
                    {selectedApp.tools.map((tool) => (
                      <div key={tool.name} className="bg-muted/30 min-w-0 space-y-1.5 rounded-md p-3">
                        <div className="flex flex-wrap items-center justify-between gap-2">
                          <span className="text-foreground min-w-0 font-mono text-xs font-medium break-words [overflow-wrap:anywhere]">
                            {tool.name}
                          </span>

                          <span className="text-muted-foreground shrink-0 text-[11px]">
                            Callable
                          </span>
                        </div>

                        <p className="text-muted-foreground overflow-x-auto font-mono text-xs leading-relaxed break-words [overflow-wrap:anywhere]">
                          {tool.signature}
                        </p>

                        <p className="text-muted-foreground/80 pt-0.5 text-xs leading-relaxed">
                          {tool.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </section>

                {/* Authorized Scopes */}
                <section className="bg-muted/20 space-y-2 rounded-md p-4 text-xs">
                  <div className="text-foreground flex items-center gap-1.5 font-medium">
                    <ShieldCheck className="size-3.5" />
                    <span>Authorized Scopes</span>
                  </div>

                  <ul className="text-muted-foreground space-y-2 pt-1 pl-1 text-xs">
                    {selectedApp.detailedScopes.map((scope, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="bg-foreground mt-1.5 size-1 shrink-0 rounded-full" />

                        <span className="min-w-0 leading-relaxed">{scope}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </div>

              {/* Footer */}
              <footer className="border-border/40 text-muted-foreground flex shrink-0 items-center justify-end border-t px-4 py-3 text-[11px] sm:px-5 md:px-8">
                <a
                  href="#"
                  className="hover:text-foreground flex items-center gap-1 transition-colors">
                  API Docs
                  <ExternalLink className="size-3" />
                </a>
              </footer>
            </main>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
