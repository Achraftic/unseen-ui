import { SiteHeader } from "@/components/site/site-header";
import { SiteFooter } from "@/components/site/site-footer";
import { getSearchData } from "@/lib/registry";

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();

  return (
    <div className="relative flex min-h-screen flex-col">
      <SiteHeader searchData={searchData} />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}
