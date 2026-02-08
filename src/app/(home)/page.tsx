import ComponentGrid from "@/components/landing/component-grid";
import FeaturesSection from "@/components/landing/features";
import HeroSection from "@/components/landing/hero";

export default function ShadowUIHomepage() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-7xl md:px-5 lg:px-10 xl:px-8">
      {/* <BackgroundGlow /> */}
      <HeroSection />
      {/* <ComponentGrid />
      <FeaturesSection /> */}
    </div>
  );
}
