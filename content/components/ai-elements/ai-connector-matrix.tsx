/**
 * @title "AI App Connector Matrix"
 * @description "AI integration hub opened via a Connect button dialog featuring split-pane browsing with interactive detail view and tool capabilities on the right."
 */
"use client";

import * as React from "react";
import { Check, Plus, ShieldCheck, ChevronRight, ExternalLink, Link2 } from "lucide-react";
import { Google, Figma, Github, Notion, Vercel, Zapier } from "@lobehub/icons";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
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
      prev.map((app) => (app.id === id ? { ...app, connected: !app.connected } : app)),
    );
  };

  const _connectedCount = connectors.filter((c) => c.connected).length;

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
        <DialogContent className="w-[95vw] max-w-7xl overflow-hidden rounded-xl p-0 shadow-none sm:max-w-7xl">
          <div className="flex h-[620px] w-full flex-col md:flex-row">
            {/* Left Pane: List of Connectors */}
            <div className="flex w-full shrink-0 flex-col border-border/50 border-r bg-muted/20 md:w-80 lg:w-96">
              <div className="border-border/40 border-b p-5">
                <DialogTitle className="font-medium text-foreground text-sm">
                  AI App Connectors
                </DialogTitle>
                <p className="mt-1 text-muted-foreground text-xs">
                  Select an integration to inspect tool schemas and permissions
                </p>
              </div>

              {/* Scrollable Connector List */}
              <div className="flex-1 space-y-1.5 overflow-y-auto p-3">
                {connectors.map((app) => {
                  const Icon = app.icon;
                  const isSelected = selectedId === app.id;
                  return (
                    <div
                      key={app.id}
                      onClick={() => setSelectedId(app.id)}
                      className={cn(
                        "group flex cursor-pointer items-center justify-between rounded-lg p-2.5 transition-colors",
                        isSelected
                          ? "bg-card text-foreground shadow-xs ring-1 ring-border/60"
                          : "text-muted-foreground hover:bg-muted/40",
                      )}>
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-muted/60 p-1.5">
                          <Icon size={18} />
                        </div>
                        <div className="min-w-0">
                          <div className="flex items-center gap-1.5">
                            <span className="truncate font-medium text-foreground text-xs">
                              {app.name}
                            </span>
                          </div>
                          <span className="block truncate text-[11px] text-muted-foreground">
                            {app.category}
                          </span>
                        </div>
                      </div>

                      <div className="flex shrink-0 items-center gap-2">
                        {app.connected ? (
                          <span className="flex size-2 rounded-full bg-emerald-500 ring-2 ring-emerald-500/20" />
                        ) : (
                          <span className="text-[10px] text-muted-foreground/60">Off</span>
                        )}
                        <ChevronRight
                          className={cn(
                            "size-3.5 transition-transform",
                            isSelected
                              ? "translate-x-0.5 text-foreground"
                              : "text-muted-foreground/40",
                          )}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Right Pane: Detailed View for the Selected Connector */}
            <div className="flex min-w-0 flex-1 flex-col justify-between overflow-y-auto bg-card p-6 md:p-8">
              <div className="space-y-6">
                {/* Header */}
                <div className="flex items-start justify-between gap-4">
                  <div className="flex items-center gap-3.5">
                    <div className="flex size-12 items-center justify-center rounded-2xl bg-muted p-2.5">
                      <ActiveIcon size={28} />
                    </div>
                    <div>
                      <h3 className="font-medium font-serif text-foreground text-lg">
                        {selectedApp.name}
                      </h3>
                      <p className="text-muted-foreground text-xs">{selectedApp.category}</p>
                    </div>
                  </div>

                  <Button
                    variant={selectedApp.connected ? "outline" : "default"}
                    size="sm"
                    onClick={(e) => toggleConnection(selectedApp.id, e)}
                    className="h-8 gap-1.5 text-xs">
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
                <p className="text-muted-foreground text-xs leading-relaxed">
                  {selectedApp.description}
                </p>

                {/* Exposing AI Function Tools */}
                <div className="space-y-2.5">
                  <h2 className="font-medium text-xl">Tools </h2>

                  <div className="space-y-2">
                    {selectedApp.tools.map((tool, idx) => (
                      <div key={idx} className="space-y-1 rounded-md bg-muted/30 p-3 font-mono">
                        <div className="flex items-center justify-between">
                          <span className="font-medium text-foreground text-xs">{tool.name}</span>
                          <span className="font-sans text-[10px] text-muted-foreground">
                            Callable
                          </span>
                        </div>
                        <p className="truncate text-[11px] text-muted-foreground">
                          {tool.signature}
                        </p>
                        <p className="pt-0.5 font-sans text-[11px] text-muted-foreground/80">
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
                  <ul className="space-y-1.5 pt-1 pl-1 text-[11px] text-muted-foreground">
                    {selectedApp.detailedScopes.map((scope, idx) => (
                      <li key={idx} className="flex items-start gap-2">
                        <span className="mt-1.5 size-1 shrink-0 rounded-full bg-foreground" />
                        <span>{scope}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Right Pane Footer Status */}
              <div className="flex items-center justify-end border-border/40 border-t pt-4 text-[11px] text-muted-foreground">
                <span className="flex cursor-pointer items-center gap-1 hover:text-foreground">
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
