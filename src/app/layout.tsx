import '@/app/global.css';
import { RootProvider } from 'fumadocs-ui/provider';
import { Inter, Nunito, Urbanist } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})
const urbanist = Urbanist({
  subsets: ['latin'],
  variable: '--font-urbanist',
  display: 'swap',
})
export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={` ${nunito.className} ${urbanist.className}`} suppressHydrationWarning>
      <body className="flex flex-col min-h-screen  max-md:p-4 overflow-x-hidden ">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
