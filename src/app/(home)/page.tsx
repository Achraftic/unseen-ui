import FeaturesSection from '@/components/sections/features-section';
import HeroSection from '@/components/sections/hero-section';
// import BackgroundGlow from '@/components/ui/background-glow';
// import WithHoverCard from '@/components/ui/card/with-hover-card';


export default function ShadowUIHomepage() {
  return (
    <div className="min-h-screen  max-w-7xl  mx-auto  lg:px-10 xl:px-8 md:px-5     ">
      {/* <BackgroundGlow /> */}
      <HeroSection />
      <FeaturesSection />

    </div>
  );
}