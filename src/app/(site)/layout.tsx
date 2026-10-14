import { SiteHeader, SiteFooter } from "@/components/site";
import { getSearchData } from "@/lib/registry";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();

  return (
    <div className="relative flex min-h-screen max-w-7xl mx-auto flex-col">
      <SiteHeader searchData={searchData} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
