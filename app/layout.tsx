import { RootProvider } from 'fumadocs-ui/provider/next';
import './global.css';
import { Inter, JetBrains_Mono } from 'next/font/google';
import type { Metadata } from 'next';
import { appName, author, siteDescription } from '@/lib/shared';
import { SupportProvider } from '@/components/support-modal';

const inter = Inter({
  subsets: ['latin'],
  variable: '--font-inter',
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ['latin'],
  variable: '--font-jetbrains',
});

export const metadata: Metadata = {
  metadataBase: new URL('https://belajar-rust.dev'),
  title: {
    default: `${appName} — Panduan Pemrograman Rust Bahasa Indonesia`,
    template: `%s | ${appName}`,
  },
  description: siteDescription,
  authors: [{ name: author.name, url: author.url }],
  creator: author.name,
  keywords: ['rust', 'belajar rust', 'tutorial rust', 'bahasa indonesia', 'pemrograman sistem'],
  openGraph: {
    type: 'website',
    locale: 'id_ID',
    siteName: appName,
    title: `${appName} — Panduan Pemrograman Rust Bahasa Indonesia`,
    description: siteDescription,
  },
};

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || '';

export default function Layout({ children }: LayoutProps<'/'>) {
  return (
    <html
      lang="id"
      className={`${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body className="flex flex-col min-h-screen antialiased">
        <RootProvider
          search={{
            options: {
              type: 'static',
              api: `${basePath}/api/search`,
            },
          }}
        >
          <SupportProvider>{children}</SupportProvider>
        </RootProvider>
      </body>
    </html>
  );
}
