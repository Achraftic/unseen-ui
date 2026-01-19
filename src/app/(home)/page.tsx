import FeaturesSection from "@/components/sections/features-section";
import ComponentGrid from "@/components/sections/component-grid";
import HeroSection from "@/components/sections/hero-section";

export default function ShadowUIHomepage() {
  return (
    <div className="mx-auto min-h-screen max-w-7xl md:px-5 lg:px-10 xl:px-8">
      {/* <BackgroundGlow /> */}
      <HeroSection />
      <ComponentGrid />
      <FeaturesSection />
    </div>
  );
}
