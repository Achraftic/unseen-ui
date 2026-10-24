/**
 * @title "Social Auth Buttons"
 * @description "Cohesive OAuth authentication buttons for Google, GitHub, Apple, Microsoft, X, Discord, and GitLab with tactile single-surface alignment and self-contained SVGs."
 */
"use client";

import * as React from "react";
import { Button, type buttonVariants } from "@/components/ui/button";
import type { VariantProps } from "class-variance-authority";
import { cn } from "cn";

// High-precision self-contained SVGs
const GoogleIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
    <path
      fill="#4285F4"
      d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
    />
    <path
      fill="#34A853"
      d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
    />
    <path
      fill="#FBBC05"
      d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l2.85-2.22.81-.63z"
    />
    <path
      fill="#EA4335"
      d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.84c.87-2.6 3.3-4.52 6.16-4.52z"
    />
  </svg>
);

const GithubIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
    <path
      fillRule="evenodd"
      clipRule="evenodd"
      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
    />
  </svg>
);

const AppleIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
    <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.03 2.47.26 3.64 1.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42 1.44-1.38 2.83M15.97 6.37c.61-.75 1.04-1.8 0.92-2.87-.93.04-2.02.63-2.66 1.38-.56.65-.99 1.71-.87 2.73 1.05.08 2.07-.54 2.61-1.24z" />
  </svg>
);

const MicrosoftIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
    <path fill="#F25022" d="M1 1h10v10H1z" />
    <path fill="#7FBA00" d="M13 1h10v10H13z" />
    <path fill="#00A4EF" d="M1 13h10v10H1z" />
    <path fill="#FFB900" d="M13 13h10v10H13z" />
  </svg>
);

const XIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
  </svg>
);

const DiscordIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true" {...props}>
    <path d="M20.317 4.37a19.791 19.791 0 0 0-4.885-1.515.074.074 0 0 0-.079.037c-.21.375-.444.864-.608 1.25a18.27 18.27 0 0 0-5.487 0 12.64 12.64 0 0 0-.617-1.25.077.077 0 0 0-.079-.037A19.736 19.736 0 0 0 3.677 4.37a.07.07 0 0 0-.032.027C.533 9.046-.32 13.58.099 18.057a.082.082 0 0 0 .031.057 19.9 19.9 0 0 0 5.993 3.03.078.078 0 0 0 .084-.028 14.09 14.09 0 0 0 1.226-1.994.076.076 0 0 0-.041-.106 13.107 13.107 0 0 1-1.872-.892.077.077 0 0 1-.008-.128 10.2 10.2 0 0 0 .372-.292.074.074 0 0 1 .077-.01c3.929 1.793 8.18 1.793 12.061 0a.074.074 0 0 1 .078.01c.12.098.246.198.373.292a.077.077 0 0 1-.006.127 12.299 12.299 0 0 1-1.873.894.077.077 0 0 0-.041.107c.36.698.772 1.362 1.225 1.993a.076.076 0 0 0 .084.028 19.839 19.839 0 0 0 6.002-3.03.077.077 0 0 0 .032-.054c.5-5.177-.838-9.674-3.549-13.66a.061.061 0 0 0-.031-.028zM8.02 15.33c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.956-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.956 2.418-2.157 2.418zm7.975 0c-1.183 0-2.157-1.085-2.157-2.419 0-1.333.955-2.419 2.157-2.419 1.21 0 2.176 1.096 2.157 2.42 0 1.333-.946 2.418-2.157 2.418z" />
  </svg>
);

const GitLabIcon = ({ className = "size-4", ...props }: React.SVGProps<SVGSVGElement>) => (
  <svg viewBox="0 0 24 24" className={className} aria-hidden="true" {...props}>
    <path fill="#E24329" d="m12 20.73-3.64-11.2h7.28L12 20.73z" />
    <path fill="#FC6D26" d="M12 20.73 8.36 9.53H1.42L12 20.73z" />
    <path fill="#FCA326" d="m1.42 9.53-.94 2.89a1 1 0 0 0 .36 1.12L12 20.73 1.42 9.53z" />
    <path fill="#E24329" d="M1.42 9.53h6.94L5.68 1.29a.5.5 0 0 0-.95 0L1.42 9.53z" />
    <path fill="#FC6D26" d="M12 20.73l3.64-11.2h6.94L12 20.73z" />
    <path fill="#FCA326" d="m22.58 9.53.94 2.89a1 1 0 0 1-.36 1.12L12 20.73l10.58-11.2z" />
    <path fill="#E24329" d="M22.58 9.53h-6.94l2.68-8.24a.5.5 0 0 1 .95 0l3.31 8.24z" />
  </svg>
);

export type SocialProvider =
  | "google"
  | "github"
  | "apple"
  | "microsoft"
  | "x"
  | "discord"
  | "gitlab";

export interface SocialAuthButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  provider: SocialProvider;
  iconOnly?: boolean;
}

export const SocialAuthButton = React.forwardRef<HTMLButtonElement, SocialAuthButtonProps>(
  (
    {
      provider,
      iconOnly = false,
      variant = "outline",
      size = "default",
      className,
      children,
      ...props
    },
    ref,
  ) => {
    const config = {
      google: {
        name: "Google",
        defaultText: "Continue with Google",
        icon: GoogleIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      github: {
        name: "GitHub",
        defaultText: "Continue with GitHub",
        icon: GithubIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      apple: {
        name: "Apple",
        defaultText: "Continue with Apple",
        icon: AppleIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      microsoft: {
        name: "Microsoft",
        defaultText: "Continue with Microsoft",
        icon: MicrosoftIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      x: {
        name: "X",
        defaultText: "Continue with X",
        icon: XIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      discord: {
        name: "Discord",
        defaultText: "Continue with Discord",
        icon: DiscordIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
      gitlab: {
        name: "GitLab",
        defaultText: "Continue with GitLab",
        icon: GitLabIcon,
        solidClass: "border-0 bg-foreground text-background hover:bg-foreground/90",
      },
    }[provider];

    const Icon = config.icon;
    const buttonText = children ?? config.defaultText;

    const baseOutlineClass =
      "relative inline-flex items-center justify-center gap-2.5 rounded-xl border border-border/80 bg-background/80 font-medium text-foreground text-sm backdrop-blur-xs transition-all duration-150 hover:border-border hover:bg-accent hover:text-foreground active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50";

    const baseSolidClass = cn(
      "relative inline-flex items-center justify-center gap-2.5 rounded-xl font-medium text-sm transition-all duration-150 active:scale-[0.985] disabled:pointer-events-none disabled:opacity-50",
      config.solidClass,
    );

    return (
      <Button
        ref={ref}
        variant={variant}
        size={iconOnly ? "icon" : size}
        className={cn(
          variant === "outline" ? baseOutlineClass : baseSolidClass,
          iconOnly && "size-10 rounded-xl p-0",
          className,
        )}
        {...props}>
        <Icon className={cn("size-4 shrink-0 transition-transform")} />
        {!iconOnly && <span className="truncate">{buttonText}</span>}
      </Button>
    );
  },
);
SocialAuthButton.displayName = "SocialAuthButton";

export function GoogleAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="google" {...props} />;
}

export function GithubAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="github" {...props} />;
}

export function AppleAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="apple" {...props} />;
}

export function MicrosoftAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="microsoft" {...props} />;
}

export function XAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="x" {...props} />;
}

export const TwitterAuthButton = XAuthButton;

export function DiscordAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="discord" {...props} />;
}

export function GitLabAuthButton(props: Omit<SocialAuthButtonProps, "provider">) {
  return <SocialAuthButton provider="gitlab" {...props} />;
}

export function SocialAuthStandard({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-full max-w-xs flex-col gap-2.5", className)}>
      <GoogleAuthButton className="h-11 w-full" />
      <GithubAuthButton className="h-11 w-full" />
      <AppleAuthButton className="h-11 w-full" />
      <MicrosoftAuthButton className="h-11 w-full" />
      <XAuthButton className="h-11 w-full" />
    </div>
  );
}

export function SocialAuthSolid({ className }: { className?: string }) {
  return (
    <div className={cn("flex w-full max-w-xs flex-col gap-2.5", className)}>
      <GoogleAuthButton variant="default" className="h-11 w-full" />
      <GithubAuthButton variant="default" className="h-11 w-full" />
      <AppleAuthButton variant="default" className="h-11 w-full" />
      <MicrosoftAuthButton variant="default" className="h-11 w-full" />
      <XAuthButton variant="default" className="h-11 w-full" />
    </div>
  );
}

export function SocialAuthCompact({ className }: { className?: string }) {
  return (
    <div className={cn("flex flex-wrap items-center justify-center gap-3", className)}>
      <GoogleAuthButton iconOnly className="size-11" aria-label="Sign in with Google" />
      <GithubAuthButton iconOnly className="size-11" aria-label="Sign in with GitHub" />
      <AppleAuthButton iconOnly className="size-11" aria-label="Sign in with Apple" />
      <MicrosoftAuthButton iconOnly className="size-11" aria-label="Sign in with Microsoft" />
      <XAuthButton iconOnly className="size-11" aria-label="Sign in with X" />
      <DiscordAuthButton iconOnly className="size-11" aria-label="Sign in with Discord" />
      <GitLabAuthButton iconOnly className="size-11" aria-label="Sign in with GitLab" />
    </div>
  );
}

export default function ButtonSocialAuth() {
  return (
    <div className="flex w-full items-center justify-center p-8 sm:p-12">
      <SocialAuthStandard />
    </div>
  );
}
