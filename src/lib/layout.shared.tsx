import Logo from '@/components/logo';
import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';

/**
 * Shared layout configurations
 *
 * you can customise layouts individually from:
 * Home Layout: app/(home)/layout.tsx
 * Docs Layout: app/docs/layout.tsx
 */
export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <div className='text-foreground flex items-center gap-2  '>
          <Logo className="size-6" />
          <h1 className='text-lg  font-medium'>
            ShadowUi
          </h1>
        </div>
      ),
    },
    // see https://fumadocs.dev/docs/ui/navigation/links
    links: [

    ],


  };
}
