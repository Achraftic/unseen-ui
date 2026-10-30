import { SiteHeader } from "@/components/features/navigation";
import { DocsShell } from "@/components/features/docs";
import { getSearchData, getCategories } from "@/lib/registry";

export default function DocGroupLayout({ children }: { children: React.ReactNode }) {
  const searchData = getSearchData();
  const categories = getCategories();

  return (
    <div className="relative flex min-h-screen w-full flex-col">
      {/* <SiteHeader searchData={searchData} /> */}
      <main id="main-content" className="w-full flex-1">
        <DocsShell categories={categories}>{children}</DocsShell>
      </main>
    </div>
  );
}
