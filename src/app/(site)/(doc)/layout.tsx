import { SiteHeader } from "@/components/site";
import { DocsShell } from "@/components/site/docs";
import { getSearchData, getCategories } from "@/lib/registry";

export default function DocGroupLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();
  const categories = getCategories();

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      <SiteHeader searchData={searchData} />
      <main className="flex-1 w-full">
        <DocsShell categories={categories}>{children}</DocsShell>
      </main>
    
    </div>
  );
}
