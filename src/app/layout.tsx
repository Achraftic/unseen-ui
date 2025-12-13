import '@/app/global.css';
import { RootProvider } from 'fumadocs-ui/provider';
import { Inter, Nunito, IBM_Plex_Sans } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})
const ibmPlexSans = IBM_Plex_Sans({
  subsets: ['latin'],
  variable: '--font-ibm-plex-sans',
  display: 'swap',
})
export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={` ${nunito.className} ${ibmPlexSans.className}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen px-4 overflow-x-hidden ">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
