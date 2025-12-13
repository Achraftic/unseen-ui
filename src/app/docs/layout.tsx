import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import CustomNavbar from '@/components/CustomNavbar';
import page from './[[...slug]]/page';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout
      githubUrl='https://github.com/dodopayments/billingsdk/blob/main/src/app/global.css'

      sidebar={{
        enabled: true,
        component: null,

      }}
      tree={source.pageTree} {...baseOptions()}>

      {children}
    </DocsLayout>
  );
}
