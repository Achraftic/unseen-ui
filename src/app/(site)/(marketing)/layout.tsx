import { SiteHeader, SiteFooter } from "@/components/features/navigation";
import { getSearchData } from "@/lib/registry";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();

  return (
    <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col">
      <SiteHeader searchData={searchData} />
      <main id="main-content" className="w-full flex-1">
        {children}
      </main>
      <SiteFooter />
    </div>
  );
}
