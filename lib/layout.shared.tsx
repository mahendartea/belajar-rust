import type { BaseLayoutProps } from 'fumadocs-ui/layouts/shared';
import { appName, author } from './shared';
import { Logo } from '@/components/logo';

export function baseOptions(): BaseLayoutProps {
  return {
    githubUrl: author.github,
    nav: {
      title: (
        <span className="flex items-center gap-2 font-semibold tracking-tight">
          <Logo className="size-7" />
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
      {
        text: 'Penyusun',
        url: '/#penyusun',
      },
    ],
  };
}
