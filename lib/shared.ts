import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Belajar Rust';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const siteDescription =
  'Panduan lengkap belajar pemrograman Rust dari nol hingga mahir, disusun dalam bahasa Indonesia berdasarkan Comprehensive Rust dari Google.';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
