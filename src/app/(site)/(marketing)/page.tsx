import { getAllBlocks, getCategories } from "@/lib/registry";
import { CategoryGallery } from "@/components/features/category";
import { DotGrid } from "@/components/features/backgrounds";
import { HeroSection } from "@/components/features/home";
import {
  JsonLd,
  getWebSiteSchema,
  getOrganizationSchema,
  getRegistryApplicationSchema,
} from "@/components/features/seo";

export default function HomePage() {
  const blocks = getAllBlocks().filter((block) => block.category !== "dotmates");
  const categories = getCategories().filter((cat) => cat.name !== "dotmates");

  const homeStructuredData = {
    "@context": "https://schema.org",
    "@graph": [getWebSiteSchema(), getOrganizationSchema(), getRegistryApplicationSchema()],
  };

  return (
    <>
      <JsonLd data={homeStructuredData} />
      <div className="relative min-h-screen overflow-hidden">
        {/* Architectural interactive DotGrid background */}
        <DotGrid
          gap={26}
          dotSize={2}
          proximity={130}
          className="absolute inset-x-0 -top-14 h-full w-full"
        />

        <div className="site-container relative mx-auto flex max-w-7xl flex-col gap-[var(--section-gap-relaxed)]">
          <HeroSection />
          <CategoryGallery categories={categories} blocks={blocks} />
        </div>
      </div>
    </>
  );
}
