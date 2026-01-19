import "@/app/global.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import { IBM_Plex_Sans, Inter, Nunito } from "next/font/google";

const _inter = Inter({
  subsets: ["latin"],
});

const nunito = Nunito({
  subsets: ["latin"],
  variable: "--font-nunito",
  display: "swap",
});
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ["latin"],
  variable: "--font-ibm-plex-sans",
  display: "swap",
});
export default function Layout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={` ${nunito.className} ${ibmPlexSans.className}`}
      suppressHydrationWarning>
      <body className="flex min-h-screen flex-col overflow-x-hidden px-4">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
