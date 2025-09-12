import { DocsLayout } from 'fumadocs-ui/layouts/docs';
import { baseOptions } from '@/lib/layout.shared';
import { source } from '@/lib/source';
import CustomNavbar from '@/components/CustomNavbar';

export default function Layout({ children }: LayoutProps<'/docs'>) {
  return (
    <DocsLayout 
    nav={{
      component: <CustomNavbar />,
      
    }}
      tree={source.pageTree} {...baseOptions()}>
      
      {children}
    </DocsLayout>
  );
}
