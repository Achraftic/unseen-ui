import { HomeLayout } from "fumadocs-ui/layouts/home";
import Footer from "@/components/layout/footer";
import { baseOptions } from "@/lib/layout.shared";

export default function TemplatesLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <HomeLayout {...baseOptions()}>
      {children}
      <Footer />
    </HomeLayout>
  );
}
