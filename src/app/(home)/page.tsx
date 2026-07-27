import HeroSection from "@/components/features/landing/hero";
import SkeletonShowcase from "@/components/landing/showcase/skeleton-showcase";

export default function ShadowUIHomepage() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-7xl md:px-5 lg:px-10 xl:px-8">
      <HeroSection />
      <SkeletonShowcase />
    </div>
  );
}
