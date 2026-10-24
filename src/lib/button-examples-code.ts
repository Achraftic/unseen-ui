export interface ButtonExampleCode {
  sizesCode: string;
  iconCode: string;
}

export function getButtonExampleCode(name: string): ButtonExampleCode | null {
  switch (name) {
    case "button-aurora":
      return {
        sizesCode: `import { AuroraButton } from "@/components/button-aurora";

export function AuroraButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AuroraButton size="xs">Extra Small</AuroraButton>
      <AuroraButton size="sm">Small</AuroraButton>
      <AuroraButton size="default">Default</AuroraButton>
      <AuroraButton size="lg">Large</AuroraButton>
    </div>
  );
}`,
        iconCode: `import { AuroraButton } from "@/components/button-aurora";
import { Zap, ArrowUpRight } from "lucide-react";

export function AuroraButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-tactile-gradient":
      return {
        sizesCode: `import { TactileGradientButton } from "@/components/button-tactile-gradient";

export function TactileGradientButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <TactileGradientButton size="xs">Extra Small</TactileGradientButton>
      <TactileGradientButton size="sm">Small</TactileGradientButton>
      <TactileGradientButton size="default">Default</TactileGradientButton>
      <TactileGradientButton size="lg">Large</TactileGradientButton>
    </div>
  );
}`,
        iconCode: `import { TactileGradientButton } from "@/components/button-tactile-gradient";
import { Check, ArrowUpRight, ChevronRight } from "lucide-react";

export function TactileGradientButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-frosted-glass":
      return {
        sizesCode: `import { FrostedGlassButton } from "@/components/button-frosted-glass";

export function FrostedGlassButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <FrostedGlassButton size="xs">Extra Small</FrostedGlassButton>
      <FrostedGlassButton size="sm">Small</FrostedGlassButton>
      <FrostedGlassButton size="default">Default</FrostedGlassButton>
      <FrostedGlassButton size="lg">Large</FrostedGlassButton>
    </div>
  );
}`,
        iconCode: `import { FrostedGlassButton } from "@/components/button-frosted-glass";
import { Compass, Eye, ArrowUpRight } from "lucide-react";

export function FrostedGlassButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-ambient-radiant":
      return {
        sizesCode: `import { AmbientRadiantButton } from "@/components/button-ambient-radiant";

export function AmbientRadiantButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <AmbientRadiantButton size="xs">Extra Small</AmbientRadiantButton>
      <AmbientRadiantButton size="sm">Small</AmbientRadiantButton>
      <AmbientRadiantButton size="default">Default</AmbientRadiantButton>
      <AmbientRadiantButton size="lg">Large</AmbientRadiantButton>
    </div>
  );
}`,
        iconCode: `import { AmbientRadiantButton } from "@/components/button-ambient-radiant";
import { Zap, Crown, ArrowUpRight } from "lucide-react";

export function AmbientRadiantButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-soft-destructive":
      return {
        sizesCode: `import { SoftDestructiveButton } from "@/components/button-soft-destructive";

export function SoftDestructiveButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SoftDestructiveButton size="xs">Extra Small</SoftDestructiveButton>
      <SoftDestructiveButton size="sm">Small</SoftDestructiveButton>
      <SoftDestructiveButton size="default">Default</SoftDestructiveButton>
      <SoftDestructiveButton size="lg">Large</SoftDestructiveButton>
    </div>
  );
}`,
        iconCode: `import { SoftDestructiveButton } from "@/components/button-soft-destructive";
import { XCircle, AlertCircle, Trash2 } from "lucide-react";

export function SoftDestructiveButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-tactile-wrap-pill":
      return {
        sizesCode: `import { TactileWrapPillButton } from "@/components/button-tactile-wrap-pill";

export function TactileWrapPillButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <TactileWrapPillButton size="xs">Extra Small</TactileWrapPillButton>
      <TactileWrapPillButton size="sm">Small</TactileWrapPillButton>
      <TactileWrapPillButton size="default">Default</TactileWrapPillButton>
      <TactileWrapPillButton size="lg">Large</TactileWrapPillButton>
    </div>
  );
}`,
        iconCode: `import { TactileWrapPillButton } from "@/components/button-tactile-wrap-pill";

export function TactileWrapPillButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <TactileWrapPillButton size="xs">Get Started</TactileWrapPillButton>
      <TactileWrapPillButton size="sm">Explore Catalog</TactileWrapPillButton>
      <TactileWrapPillButton size="default">Start Free Trial</TactileWrapPillButton>
      <TactileWrapPillButton size="lg">Browse Components</TactileWrapPillButton>
    </div>
  );
}`,
      };

    case "button-solar-beam":
      return {
        sizesCode: `import { SolarBeamButton } from "@/components/button-solar-beam";

export function SolarBeamButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <SolarBeamButton size="xs">Extra Small</SolarBeamButton>
      <SolarBeamButton size="sm">Small</SolarBeamButton>
      <SolarBeamButton size="default">Default</SolarBeamButton>
      <SolarBeamButton size="lg">Large</SolarBeamButton>
    </div>
  );
}`,
        iconCode: `import { SolarBeamButton } from "@/components/button-solar-beam";
import { Sun, Flame, ArrowUpRight } from "lucide-react";

export function SolarBeamButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-grayless":
      return {
        sizesCode: `import { GraylessButton } from "@/components/button-grayless";

export function GraylessButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <GraylessButton size="xs">Extra Small</GraylessButton>
      <GraylessButton size="sm">Small</GraylessButton>
      <GraylessButton size="default">Default</GraylessButton>
      <GraylessButton size="lg">Large</GraylessButton>
    </div>
  );
}`,
        iconCode: `import { GraylessButton } from "@/components/button-grayless";
import { Check, ChevronRight, ArrowUpRight } from "lucide-react";

export function GraylessButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    case "button-editorial-pill":
      return {
        sizesCode: `import { EditorialPillButton } from "@/components/button-editorial-pill";

export function EditorialPillButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <EditorialPillButton size="xs">Extra Small</EditorialPillButton>
      <EditorialPillButton size="sm">Small</EditorialPillButton>
      <EditorialPillButton size="default">Default</EditorialPillButton>
      <EditorialPillButton size="lg">Large</EditorialPillButton>
    </div>
  );
}`,
        iconCode: `import { EditorialPillButton } from "@/components/button-editorial-pill";

export function EditorialPillButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <EditorialPillButton size="xs">Book a call</EditorialPillButton>
      <EditorialPillButton size="sm">Schedule meeting</EditorialPillButton>
      <EditorialPillButton size="default">Consultation</EditorialPillButton>
      <EditorialPillButton size="lg">Reserve session</EditorialPillButton>
    </div>
  );
}`,
      };

    case "button-social-auth":
      return {
        sizesCode: `import {
  GoogleAuthButton,
  GithubAuthButton,
  AppleAuthButton,
  MicrosoftAuthButton,
  XAuthButton,
} from "@/components/button-social-auth";

export function SocialAuthSolid() {
  return (
    <div className="flex w-full max-w-xs flex-col gap-2.5">
      <GoogleAuthButton variant="default" className="h-11 w-full" />
      <GithubAuthButton variant="default" className="h-11 w-full" />
      <AppleAuthButton variant="default" className="h-11 w-full" />
      <MicrosoftAuthButton variant="default" className="h-11 w-full" />
      <XAuthButton variant="default" className="h-11 w-full" />
    </div>
  );
}`,
        iconCode: `import {
  GoogleAuthButton,
  GithubAuthButton,
  AppleAuthButton,
  MicrosoftAuthButton,
  XAuthButton,
  DiscordAuthButton,
  GitLabAuthButton,
} from "@/components/button-social-auth";

export function SocialAuthCompact() {
  return (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <GoogleAuthButton iconOnly className="size-11" aria-label="Sign in with Google" />
      <GithubAuthButton iconOnly className="size-11" aria-label="Sign in with GitHub" />
      <AppleAuthButton iconOnly className="size-11" aria-label="Sign in with Apple" />
      <MicrosoftAuthButton iconOnly className="size-11" aria-label="Sign in with Microsoft" />
      <XAuthButton iconOnly className="size-11" aria-label="Sign in with X" />
      <DiscordAuthButton iconOnly className="size-11" aria-label="Sign in with Discord" />
      <GitLabAuthButton iconOnly className="size-11" aria-label="Sign in with GitLab" />
    </div>
  );
}`,
      };

    case "button-blurred-triangles":
      return {
        sizesCode: `import { BlurredTrianglesButton } from "@/components/button-blurred-triangles";

export function BlurredTrianglesButtonSizes() {
  return (
    <div className="flex flex-wrap items-center gap-4">
      <BlurredTrianglesButton size="xs">Extra Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="sm">Small</BlurredTrianglesButton>
      <BlurredTrianglesButton size="default">Default</BlurredTrianglesButton>
      <BlurredTrianglesButton size="lg">Large</BlurredTrianglesButton>
    </div>
  );
}`,
        iconCode: `import { BlurredTrianglesButton } from "@/components/button-blurred-triangles";
import { ArrowUpRight } from "lucide-react";

export function BlurredTrianglesButtonWithIcon() {
  return (
    <div className="flex flex-wrap items-center gap-4">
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
}`,
      };

    default:
      return null;
  }
}
