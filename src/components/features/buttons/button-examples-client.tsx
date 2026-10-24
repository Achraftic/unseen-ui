"use client";
import dynamic from "next/dynamic";
import type { ComponentType } from "react";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { CodeSnippet } from "@/components/features/block-preview/code-snippet";
import { CopyButton } from "@/components/features/block-preview/copy-button";

const BUTTON_SIZES_COMPONENTS: Record<string, ComponentType> = {
  "button-aurora": dynamic(
    () => import("@content/components/buttons/button-aurora").then((m) => m.ButtonAuroraSizes),
    { ssr: false },
  ),
  "button-tactile-gradient": dynamic(
    () =>
      import("@content/components/buttons/button-tactile-gradient").then(
        (m) => m.ButtonTactileGradientSizes,
      ),
    { ssr: false },
  ),
  "button-frosted-glass": dynamic(
    () =>
      import("@content/components/buttons/button-frosted-glass").then(
        (m) => m.ButtonFrostedGlassSizes,
      ),
    { ssr: false },
  ),
  "button-ambient-radiant": dynamic(
    () =>
      import("@content/components/buttons/button-ambient-radiant").then(
        (m) => m.ButtonAmbientRadiantSizes,
      ),
    { ssr: false },
  ),
  "button-soft-destructive": dynamic(
    () =>
      import("@content/components/buttons/button-soft-destructive").then(
        (m) => m.ButtonSoftDestructiveSizes,
      ),
    { ssr: false },
  ),
  "button-tactile-wrap-pill": dynamic(
    () =>
      import("@content/components/buttons/button-tactile-wrap-pill").then(
        (m) => m.ButtonTactileWrapPillSizes,
      ),
    { ssr: false },
  ),
  "button-solar-beam": dynamic(
    () =>
      import("@content/components/buttons/button-solar-beam").then((m) => m.ButtonSolarBeamSizes),
    { ssr: false },
  ),
  "button-grayless": dynamic(
    () => import("@content/components/buttons/button-grayless").then((m) => m.ButtonGraylessSizes),
    { ssr: false },
  ),
  "button-editorial-pill": dynamic(
    () =>
      import("@content/components/buttons/button-editorial-pill").then(
        (m) => m.ButtonEditorialPillSizes,
      ),
    { ssr: false },
  ),
  "button-social-auth": dynamic(
    () => import("@content/components/buttons/button-social-auth").then((m) => m.SocialAuthSolid),
    { ssr: false },
  ),
  "button-blurred-triangles": dynamic(
    () =>
      import("@content/components/buttons/button-blurred-triangles").then(
        (m) => m.ButtonBlurredTrianglesSizes,
      ),
    { ssr: false },
  ),
};

const BUTTON_ICON_COMPONENTS: Record<string, ComponentType> = {
  "button-aurora": dynamic(
    () => import("@content/components/buttons/button-aurora").then((m) => m.ButtonAuroraWithIcon),
    { ssr: false },
  ),
  "button-tactile-gradient": dynamic(
    () =>
      import("@content/components/buttons/button-tactile-gradient").then(
        (m) => m.ButtonTactileGradientWithIcon,
      ),
    { ssr: false },
  ),
  "button-frosted-glass": dynamic(
    () =>
      import("@content/components/buttons/button-frosted-glass").then(
        (m) => m.ButtonFrostedGlassWithIcon,
      ),
    { ssr: false },
  ),
  "button-ambient-radiant": dynamic(
    () =>
      import("@content/components/buttons/button-ambient-radiant").then(
        (m) => m.ButtonAmbientRadiantWithIcon,
      ),
    { ssr: false },
  ),
  "button-soft-destructive": dynamic(
    () =>
      import("@content/components/buttons/button-soft-destructive").then(
        (m) => m.ButtonSoftDestructiveWithIcon,
      ),
    { ssr: false },
  ),
  "button-tactile-wrap-pill": dynamic(
    () =>
      import("@content/components/buttons/button-tactile-wrap-pill").then(
        (m) => m.ButtonTactileWrapPillWithIcon,
      ),
    { ssr: false },
  ),
  "button-solar-beam": dynamic(
    () =>
      import("@content/components/buttons/button-solar-beam").then(
        (m) => m.ButtonSolarBeamWithIcon,
      ),
    { ssr: false },
  ),
  "button-grayless": dynamic(
    () =>
      import("@content/components/buttons/button-grayless").then((m) => m.ButtonGraylessWithIcon),
    { ssr: false },
  ),
  "button-editorial-pill": dynamic(
    () =>
      import("@content/components/buttons/button-editorial-pill").then(
        (m) => m.ButtonEditorialPillWithIcon,
      ),
    { ssr: false },
  ),
  "button-social-auth": dynamic(
    () => import("@content/components/buttons/button-social-auth").then((m) => m.SocialAuthCompact),
    { ssr: false },
  ),
  "button-blurred-triangles": dynamic(
    () =>
      import("@content/components/buttons/button-blurred-triangles").then(
        (m) => m.ButtonBlurredTrianglesWithIcon,
      ),
    { ssr: false },
  ),
};

interface ButtonExamplesClientProps {
  blockName: string;
  sizesCode: string;
  sizesCodeHtml: string;
  iconCode: string;
  iconCodeHtml: string;
}

export function ButtonExamplesClient({
  blockName,
  sizesCode,
  sizesCodeHtml,
  iconCode,
  iconCodeHtml,
}: ButtonExamplesClientProps) {
  const SizesComp = BUTTON_SIZES_COMPONENTS[blockName];
  const IconComp = BUTTON_ICON_COMPONENTS[blockName];

  if (!SizesComp && !IconComp) return null;

  const isSocialAuth = blockName === "button-social-auth";

  return (
    <div className="mt-16 space-y-12">
      {/* Examples Header */}
      <div className="space-y-1 border-border/60 border-b pb-3">
        <h2 className="font-medium text-foreground text-xl tracking-tight">Examples</h2>
        <p className="text-muted-foreground text-sm">
          {isSocialAuth
            ? "Explore solid contrast and compact icon variations with copy-ready code snippets."
            : "Explore sizes and icon variations with copy-ready code snippets."}
        </p>
      </div>

      {/* Section 2: Sizes or Solid Contrast */}
      {SizesComp && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-medium text-base text-foreground tracking-tight">
              {isSocialAuth ? "Solid Contrast" : "Sizes"}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {isSocialAuth ? (
                "High-contrast inverted buttons tailored for dark surfaces and emphasized login states."
              ) : (
                <>
                  Available in 4 engineered scale options:{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                    xs
                  </code>
                  ,{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                    sm
                  </code>
                  ,{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                    default
                  </code>
                  , and{" "}
                  <code className="rounded bg-muted px-1.5 py-0.5 font-mono text-[11px] text-foreground">
                    lg
                  </code>
                  .
                </>
              )}
            </p>
          </div>

          <Tabs defaultValue="preview" className="w-full">
            <div className="flex items-center justify-between border-border/80 border-b pb-2">
              <TabsList variant="default">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
              </TabsList>
              <CopyButton value={sizesCode} variant="ghost" size="sm" className="h-7 text-xs" />
            </div>

            <TabsContent value="preview" className="mt-3">
              <div className="flex min-h-[160px] w-full items-center justify-center rounded-2xl border border-border/80 bg-card/60 p-6 transition-colors sm:p-10">
                <SizesComp />
              </div>
            </TabsContent>

            <TabsContent value="code" className="mt-3">
              <CodeSnippet code={sizesCode} codeHtml={sizesCodeHtml} />
            </TabsContent>
          </Tabs>
        </div>
      )}

      {/* Section 3: With Icon or Compact Icon */}
      {IconComp && (
        <div className="space-y-4">
          <div className="space-y-1">
            <h3 className="font-medium text-base text-foreground tracking-tight">
              {isSocialAuth ? "Compact Icon" : "With Icon"}
            </h3>
            <p className="text-muted-foreground text-xs leading-relaxed">
              {isSocialAuth
                ? "Minimal icon-only buttons with accessible labels formatted for compact dialogs and modals."
                : "Leading and trailing icons feature proportional dimensions and responsive optical padding."}
            </p>
          </div>

          <Tabs defaultValue="preview" className="w-full">
            <div className="flex items-center justify-between border-border/80 border-b pb-2">
              <TabsList variant="default">
                <TabsTrigger value="preview">Preview</TabsTrigger>
                <TabsTrigger value="code">Code</TabsTrigger>
              </TabsList>
              <CopyButton value={iconCode} variant="ghost" size="sm" className="h-7 text-xs" />
            </div>

            <TabsContent value="preview" className="mt-3">
              <div className="flex min-h-[160px] w-full items-center justify-center rounded-2xl border border-border/80 bg-card/60 p-6 transition-colors sm:p-10">
                <IconComp />
              </div>
            </TabsContent>

            <TabsContent value="code" className="mt-3">
              <CodeSnippet code={iconCode} codeHtml={iconCodeHtml} />
            </TabsContent>
          </Tabs>
        </div>
      )}
    </div>
  );
}
