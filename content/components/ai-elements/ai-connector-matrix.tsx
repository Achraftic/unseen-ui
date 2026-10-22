/**
 * @title "AI App Connector Matrix"
 * @description "AI integration hub opened via a Connect button dialog featuring split-pane browsing with interactive detail view and tool capabilities on the right."
 */
"use client";

import * as React from "react";
import {
  Check,
  Plus,
  ShieldCheck,
  ChevronRight,
  SlidersHorizontal,
  Terminal,
  ExternalLink,
  Layers,
  Sparkles,
  Link2,
} from "lucide-react";
import {
  Google,
  Figma,
  Github,
  Notion,
  Vercel,
  Zapier,
} from "@lobehub/icons";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { cn } from "@/lib/utils";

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
  icon: React.ComponentType<{ size?: string | number; className?: string }>;
  connected: boolean;
  permissions: string;
  detailedScopes: string[];
  tools: ToolCapability[];
}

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

export default function AiConnectorMatrix() {
  const [connectors, setConnectors] = React.useState(INITIAL_CONNECTORS);
  const [selectedId, setSelectedId] = React.useState("google");
  const [open, setOpen] = React.useState(false);

  const selectedApp = connectors.find((c) => c.id === selectedId) || connectors[0];
  const ActiveIcon = selectedApp.icon;

  const toggleConnection = (id: string, e?: React.MouseEvent) => {
    e?.stopPropagation();
    setConnectors((prev) =>
      prev.map((app) =>
        app.id === id ? { ...app, connected: !app.connected } : app
      )
    );
  };

  const connectedCount = connectors.filter((c) => c.connected).length;

  return (
    <div className="flex w-full items-center justify-center p-4">
      {/* Trigger Button that opens the Dialog */}
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogTrigger asChild>
          <Button variant="default" className="h-9 gap-2 rounded-xl px-4 text-xs">
            <Link2 className="size-3.5" />
            <span>Connect Integrations</span>
          </Button>
        </DialogTrigger>

        {/* Full Split-Pane Connector Dialog */}
        <DialogContent className="max-w-7xl sm:max-w-7xl w-[95vw] p-0 overflow-hidden rounded-xl shadow-none">
          <div className="flex flex-col md:flex-row h-[620px] w-full">
            {/* Left Pane: List of Connectors */}
            <div className="w-full md:w-80 lg:w-96 shrink-0 flex flex-col border-r border-border/50 bg-muted/20">
              <div className="p-5 border-b border-border/40">
                <DialogTitle className="text-sm font-medium text-foreground">
                  AI App Connectors
                </DialogTitle>
                <p className="text-xs text-muted-foreground mt-1">
                  Select an integration to inspect tool schemas and permissions
                </p>
              </div>

              {/* Scrollable Connector List */}
              <div className="flex-1 overflow-y-auto p-3 space-y-1.5">
                {connectors.map((app) => {
                  const Icon = app.icon;
                  const isSelected = selectedId === app.id;
                  return (
                    <div
                      key={app.id}
                      onClick={() => setSelectedId(app.id)}
                      className={cn(
                        "group flex items-center justify-between p-2.5 rounded-lg cursor-pointer transition-colors",
                        isSelected
                          ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                          : "hover:bg-muted/40 text-muted-foreground"
                      )}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/60 p-1.5">
                          <Icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="text-xs font-medium text-foreground truncate">
                              {app.name}
                            </span>
                          </div>
                          <span className="text-[11px] text-muted-foreground truncate block">
                            {app.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2 shrink-0">
                        {app.connected ? (
                          <span className="flex size-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
                        ) : (
                          <span className="text-[10px] text-muted-foreground/60">Off</span>
                        )}
                        <ChevronRight
                          className={cn(
                            "size-3.5 transition-transform",
                            isSelected ? "text-foreground translate-x-0.5" : "text-muted-foreground/40"
                          )}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Detailed View for the Selected Connector */}
            <div className="flex-1 flex flex-col justify-between p-6 md:p-8 bg-card overflow-y-auto min-w-0">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-muted p-2.5">
                      <ActiveIcon size={28} />
                    </div>
                    <div>
                      <h3 className="text-lg font-medium text-foreground font-serif">{selectedApp.name}</h3>
                      <p className="text-xs text-muted-foreground">{selectedApp.category}</p>
                    </div>
                  </div>

                  <Button
                    variant={selectedApp.connected ? "outline" : "default"}
                    size="sm"
                    onClick={(e) => toggleConnection(selectedApp.id, e)}
                    className="h-8 gap-1.5 text-xs"
                  >
                    {selectedApp.connected ? (
                      <>
                        <Check className="size-3.5 text-foreground" />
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
                <p className="text-xs text-muted-foreground leading-relaxed">
                  {selectedApp.description}
                </p>

                {/* Exposing AI Function Tools */}
                <div className="space-y-2.5">
                  <h2 className="font-medium  text-xl">Tools </h2>

                  <div className="space-y-2">
                    {selectedApp.tools.map((tool, idx) => (
                      <div key={idx} className="rounded-md bg-muted/30 p-3 space-y-1 font-mono">
                        <div className="flex items-center justify-between">
                          <span className="text-xs font-medium text-foreground">
                            {tool.name}
                          </span>
                          <span className="text-[10px] text-muted-foreground font-sans">Callable</span>
                        </div>
                        <p className="text-[11px] text-muted-foreground truncate">
                          {tool.signature}
                        </p>
                        <p className="text-[11px] font-sans text-muted-foreground/80 pt-0.5">
                          {tool.description}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Scopes & Permissions */}
                <div className="space-y-2 rounded-md bg-muted/20 p-4 text-xs">
                  <div className="flex items-center gap-1.5 font-medium text-foreground">
                    <ShieldCheck className="size-3.5 text-foreground" />
                    <span>Authorized Scopes</span>
                  </div>
                  <ul className="space-y-1.5 pl-1 pt-1 text-muted-foreground text-[11px]">
                    {selectedApp.detailedScopes.map((scope, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="size-1 mt-1.5 rounded-full bg-foreground shrink-0" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

                {/* Right Pane Footer Status */}
                <div className="pt-4 border-t border-border/40 flex items-center justify-end text-[11px] text-muted-foreground">
                  <span className="hover:text-foreground cursor-pointer flex items-center gap-1 ">
                    API Docs <ExternalLink className="size-3" />
                  </span>
                </div>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
