import { SiteHeader, SiteFooter } from "@/components/site";
import { getSearchData } from "@/lib/registry";

export default function MarketingLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();

  return (
    <div className="relative flex min-h-screen w-full max-w-7xl mx-auto flex-col">
      <SiteHeader searchData={searchData} />
      <main className="flex-1 w-full">{children}</main>
      <SiteFooter />
    </div>
  );
}
