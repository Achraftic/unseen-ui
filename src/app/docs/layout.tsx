import { DocsLayout } from "fumadocs-ui/layouts/docs";
import { baseOptions } from "@/lib/layout.shared";
import { source } from "@/lib/source";
import Navbar from "@/components/layout/navbar";

export default function Layout({ children }: LayoutProps<"/docs">) {
  return (
    <DocsLayout
      githubUrl="https://github.com/dodopayments/billingsdk/blob/main/src/app/global.css"
      tree={source.pageTree}
      {...baseOptions()}>
      <Navbar />
      {children}
    </DocsLayout>
  );
}
