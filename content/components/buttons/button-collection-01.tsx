/**
 * @title "Button Styles Collection"
 * @description "Custom modern button styles crafted with Tailwind utilities for tactile inset shadows, aurora refraction beams, electric gradients, glass depth, and glowing rings."
 */
"use client";
import { AlertCircle } from "lucide-react";
import { AuroraButton } from "./button-aurora";
import { TactileGradientButton } from "./button-tactile-gradient";
import { FrostedGlassButton } from "./button-frosted-glass";
import { AmbientRadiantButton } from "./button-ambient-radiant";
import { SoftDestructiveButton } from "./button-soft-destructive";
import { TactileWrapPillButton } from "./button-tactile-wrap-pill";
import { SolarBeamButton } from "./button-solar-beam";
import { GraylessButton } from "./button-grayless";
import { EditorialPillButton } from "./button-editorial-pill";
import { BlurredTrianglesButton } from "./button-blurred-triangles";
import {
  GoogleAuthButton,
  GithubAuthButton,
  AppleAuthButton,
  MicrosoftAuthButton,
  XAuthButton,
} from "./button-social-auth";

export default function ButtonCollection01() {
  return (
    <div className="w-full max-w-4xl p-4 sm:p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {/* Aurora Beam */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Aurora Beam</span>
          <AuroraButton>
            <span>Get Started Free</span>
          </AuroraButton>
        </div>

        {/* Tactile Gradient */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Gradient</span>
          <TactileGradientButton>
            <span>Primary Action</span>
          </TactileGradientButton>
        </div>

        {/* Frosted Glass */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Frosted Glass</span>
          <FrostedGlassButton>
            <span>View Details</span>
          </FrostedGlassButton>
        </div>

        {/* Ambient Radiant */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Ambient Radiant</span>
          <AmbientRadiantButton>
            <span>Upgrade Plan</span>
          </AmbientRadiantButton>
        </div>

        {/* Soft Destructive */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Soft Destructive</span>
          <SoftDestructiveButton>
            <AlertCircle />
            <span>Delete Account</span>
          </SoftDestructiveButton>
        </div>

        {/* Tactile Wrap Pill */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Tactile Wrap Pill</span>
          <TactileWrapPillButton>Get Started</TactileWrapPillButton>
        </div>

        {/* Solar Beam */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Solar Beam</span>
          <SolarBeamButton>
            <span>Get Started Free</span>
          </SolarBeamButton>
        </div>

        {/* Grayless */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Grayless</span>
          <GraylessButton>
            <span>Get Started Free</span>
          </GraylessButton>
        </div>

        {/* Editorial Pill */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Editorial Pill</span>
          <EditorialPillButton>Book a call</EditorialPillButton>
        </div>

        {/* Blurred Triangles */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Blurred Triangles</span>
          <BlurredTrianglesButton>
            <span>Launch Prism</span>
          </BlurredTrianglesButton>
        </div>

        {/* Social Auth - Google */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Google Auth</span>
          <GoogleAuthButton className="w-full max-w-[210px]" />
        </div>

        {/* Social Auth - GitHub */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">GitHub Auth</span>
          <GithubAuthButton className="w-full max-w-[210px]" />
        </div>

        {/* Social Auth - Apple */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Apple Auth</span>
          <AppleAuthButton className="w-full max-w-[210px]" />
        </div>

        {/* Social Auth - Microsoft */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">Microsoft Auth</span>
          <MicrosoftAuthButton className="w-full max-w-[210px]" />
        </div>

        {/* Social Auth - X */}
        <div className="flex flex-col items-center justify-center gap-3 p-4 text-center sm:p-6">
          <span className="text-muted-foreground text-xs">X Auth</span>
          <XAuthButton className="w-full max-w-[210px]" />
        </div>
      </div>
    </div>
  );
}
