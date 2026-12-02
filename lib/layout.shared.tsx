import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName } from './shared';
import { Logo } from '@/components/logo';

export function baseOptions(): BaseLayoutProps {
  return {
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <Logo className="size-6" />
          {appName}
        </span>
      ),
    },
    links: [
      {
        text: 'Panduan',
        url: '/docs',
        active: 'nested-url',
      },
      {
        text: 'Kurikulum',
        url: '/#kurikulum',
      },
    ],
  };
}
