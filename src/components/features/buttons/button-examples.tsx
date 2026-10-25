"use client";

import {
  Zap,
  ArrowUpRight,
  ArrowRight,
  ChevronRight,
  Check,
  Eye,
  Compass,
  Crown,
  Trash2,
  AlertCircle,
  XCircle,
  Sun,
  Flame,
} from "lucide-react";

import { AuroraButton } from "@content/components/buttons/button-aurora";
import { TactileGradientButton } from "@content/components/buttons/button-tactile-gradient";
import { FrostedGlassButton } from "@content/components/buttons/button-frosted-glass";
import { AmbientRadiantButton } from "@content/components/buttons/button-ambient-radiant";
import { SoftDestructiveButton } from "@content/components/buttons/button-soft-destructive";
import { TactileWrapPillButton } from "@content/components/buttons/button-tactile-wrap-pill";
import { SolarBeamButton } from "@content/components/buttons/button-solar-beam";
import { GraylessButton } from "@content/components/buttons/button-grayless";
import { EditorialPillButton } from "@content/components/buttons/button-editorial-pill";
import { BlurredTrianglesButton } from "@content/components/buttons/button-blurred-triangles";
import {
  GoogleAuthButton,
  GithubAuthButton,
  AppleAuthButton,
  MicrosoftAuthButton,
  XAuthButton,
  DiscordAuthButton,
  GitLabAuthButton,
} from "@content/components/buttons/button-social-auth";
import { cn } from "@/lib/utils";

// Aurora Button Examples
export function ButtonAuroraSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <AuroraButton size="xs">Extra Small</AuroraButton>
      <AuroraButton size="sm">Small</AuroraButton>
      <AuroraButton size="default">Default</AuroraButton>
      <AuroraButton size="lg">Large</AuroraButton>
    </div>
  );
}

export function ButtonAuroraWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <AuroraButton size="xs">
        <Zap />
        <span>Get Started</span>
      </AuroraButton>
      <AuroraButton size="sm">
        <Zap />
        <span>Get Started</span>
      </AuroraButton>
      <AuroraButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </AuroraButton>
      <AuroraButton size="lg">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </AuroraButton>
    </div>
  );
}

// Tactile Gradient Button Examples
export function ButtonTactileGradientSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <TactileGradientButton size="xs">Extra Small</TactileGradientButton>
      <TactileGradientButton size="sm">Small</TactileGradientButton>
      <TactileGradientButton size="default">Default</TactileGradientButton>
      <TactileGradientButton size="lg">Large</TactileGradientButton>
    </div>
  );
}

export function ButtonTactileGradientWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <TactileGradientButton size="xs">
        <Check />
        <span>Confirm</span>
      </TactileGradientButton>
      <TactileGradientButton size="sm">
        <Check />
        <span>Confirm</span>
      </TactileGradientButton>
      <TactileGradientButton size="default">
        <span>Primary Action</span>
        <ArrowUpRight />
      </TactileGradientButton>
      <TactileGradientButton size="lg">
        <span>Primary Action</span>
        <ChevronRight />
      </TactileGradientButton>
    </div>
  );
}

// Frosted Glass Button Examples
export function ButtonFrostedGlassSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <FrostedGlassButton size="xs">Extra Small</FrostedGlassButton>
      <FrostedGlassButton size="sm">Small</FrostedGlassButton>
      <FrostedGlassButton size="default">Default</FrostedGlassButton>
      <FrostedGlassButton size="lg">Large</FrostedGlassButton>
    </div>
  );
}

export function ButtonFrostedGlassWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <FrostedGlassButton size="xs">
        <Compass />
        <span>Explore</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="sm">
        <Compass />
        <span>Explore</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="default">
        <Eye />
        <span>View Details</span>
      </FrostedGlassButton>
      <FrostedGlassButton size="lg">
        <span>Documentation</span>
        <ArrowUpRight />
      </FrostedGlassButton>
    </div>
  );
}

// Ambient Radiant Button Examples
export function ButtonAmbientRadiantSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <AmbientRadiantButton size="xs">Extra Small</AmbientRadiantButton>
      <AmbientRadiantButton size="sm">Small</AmbientRadiantButton>
      <AmbientRadiantButton size="default">Default</AmbientRadiantButton>
      <AmbientRadiantButton size="lg">Large</AmbientRadiantButton>
    </div>
  );
}

export function ButtonAmbientRadiantWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <AmbientRadiantButton size="xs">
        <Zap />
        <span>Upgrade</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="sm">
        <Zap />
        <span>Upgrade</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="default">
        <Crown />
        <span>Upgrade Plan</span>
      </AmbientRadiantButton>
      <AmbientRadiantButton size="lg">
        <span>Upgrade Plan</span>
        <ArrowUpRight />
      </AmbientRadiantButton>
    </div>
  );
}

// Soft Destructive Button Examples
export function ButtonSoftDestructiveSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SoftDestructiveButton size="xs">Extra Small</SoftDestructiveButton>
      <SoftDestructiveButton size="sm">Small</SoftDestructiveButton>
      <SoftDestructiveButton size="default">Default</SoftDestructiveButton>
      <SoftDestructiveButton size="lg">Large</SoftDestructiveButton>
    </div>
  );
}

export function ButtonSoftDestructiveWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SoftDestructiveButton size="xs">
        <XCircle />
        <span>Remove</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="sm">
        <XCircle />
        <span>Remove</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="default">
        <AlertCircle />
        <span>Delete Account</span>
      </SoftDestructiveButton>
      <SoftDestructiveButton size="lg">
        <Trash2 />
        <span>Delete Permanently</span>
      </SoftDestructiveButton>
    </div>
  );
}

// Tactile Wrap Pill Button Examples
export function ButtonTactileWrapPillSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <TactileWrapPillButton size="xs">Extra Small</TactileWrapPillButton>
      <TactileWrapPillButton size="sm">Small</TactileWrapPillButton>
      <TactileWrapPillButton size="default">Default</TactileWrapPillButton>
      <TactileWrapPillButton size="lg">Large</TactileWrapPillButton>
    </div>
  );
}

export function ButtonTactileWrapPillWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <TactileWrapPillButton size="xs" icon={<ArrowRight className="size-2.5" />}>
        Explore
      </TactileWrapPillButton>
      <TactileWrapPillButton size="sm" icon={<ArrowRight className="size-3" />}>
        Get Started
      </TactileWrapPillButton>
      <TactileWrapPillButton size="default">Primary Action</TactileWrapPillButton>
      <TactileWrapPillButton size="lg" icon={<ArrowRight className="size-4.5" />}>
        Launch Platform
      </TactileWrapPillButton>
    </div>
  );
}

// Solar Beam Button Examples
export function ButtonSolarBeamSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SolarBeamButton size="xs">Extra Small</SolarBeamButton>
      <SolarBeamButton size="sm">Small</SolarBeamButton>
      <SolarBeamButton size="default">Default</SolarBeamButton>
      <SolarBeamButton size="lg">Large</SolarBeamButton>
    </div>
  );
}

export function ButtonSolarBeamWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <SolarBeamButton size="xs">
        <Sun />
        <span>Get Started</span>
      </SolarBeamButton>
      <SolarBeamButton size="sm">
        <Flame />
        <span>Get Started</span>
      </SolarBeamButton>
      <SolarBeamButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </SolarBeamButton>
      <SolarBeamButton size="lg">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </SolarBeamButton>
    </div>
  );
}

// Grayless Button Examples
export function ButtonGraylessSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <GraylessButton size="xs">Extra Small</GraylessButton>
      <GraylessButton size="sm">Small</GraylessButton>
      <GraylessButton size="default">Default</GraylessButton>
      <GraylessButton size="lg">Large</GraylessButton>
    </div>
  );
}

export function ButtonGraylessWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <GraylessButton size="xs">
        <Check />
        <span>Get Started</span>
      </GraylessButton>
      <GraylessButton size="sm">
        <ChevronRight />
        <span>Get Started</span>
      </GraylessButton>
      <GraylessButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </GraylessButton>
      <GraylessButton size="lg">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </GraylessButton>
    </div>
  );
}

// Editorial Pill Button Examples
export function ButtonEditorialPillSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <EditorialPillButton size="xs">Extra Small</EditorialPillButton>
      <EditorialPillButton size="sm">Small</EditorialPillButton>
      <EditorialPillButton size="default">Default</EditorialPillButton>
      <EditorialPillButton size="lg">Large</EditorialPillButton>
    </div>
  );
}

export function ButtonEditorialPillWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <EditorialPillButton size="xs">Book a call</EditorialPillButton>
      <EditorialPillButton size="sm">Schedule meeting</EditorialPillButton>
      <EditorialPillButton size="default">Consultation</EditorialPillButton>
      <EditorialPillButton size="lg">Reserve session</EditorialPillButton>
    </div>
  );
}

// Blurred Triangles Button Examples
export function ButtonBlurredTrianglesSizes() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <BlurredTrianglesButton size="xs">Extra Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="sm">Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="default">Default</BlurredTrianglesButton>
      <BlurredTrianglesButton size="lg">Large</BlurredTrianglesButton>
    </div>
  );
}

export function ButtonBlurredTrianglesWithIcon() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3 p-6 sm:gap-4 sm:p-10">
      <BlurredTrianglesButton size="xs">
        <span>Deploy</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="sm">
        <span>Get Started</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="default">
        <span>Get Started Free</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
      <BlurredTrianglesButton size="lg">
        <span>Explore Project</span>
        <ArrowUpRight />
      </BlurredTrianglesButton>
    </div>
  );
}

// Social Auth Button Examples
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
