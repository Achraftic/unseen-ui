import '@/app/global.css';
import { RootProvider } from 'fumadocs-ui/provider';
import { Inter,Nunito } from 'next/font/google';

const inter = Inter({
  subsets: ['latin'],
});

const nunito = Nunito({
  subsets: ['latin'],
  variable: '--font-nunito',
  display: 'swap',
})
export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html lang="en" className={nunito.className}  suppressHydrationWarning>
      <body className="flex flex-col min-h-screen">
        <RootProvider>{children}</RootProvider>
      </body>
    </html>
  );
}
