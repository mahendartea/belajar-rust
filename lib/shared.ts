import { createGetUrl } from 'fumadocs-core/source';

export const appName = 'Belajar Rust';
export const docsRoute = '/docs';
export const docsImageRoute = '/og/docs';

export const author = {
  name: 'Mahendar Dwi Payana',
  fullName: 'Mahendar Dwi Payana, S.ST., M.T.',
  handle: '@mahendartea',
  role: 'Full Stack Developer, Software Architect & Educator',
  location: 'Banda Aceh, Indonesia',
  url: 'https://mahendartea.github.io/',
  github: 'https://github.com/mahendartea',
  linkedin: 'https://www.linkedin.com/in/mahendar-dwi-payana-4ba1a076/',
  email: 'hendartea@gmail.com',
};

export const siteDescription =
  'Panduan lengkap belajar pemrograman Rust dari nol hingga mahir, disusun dalam bahasa Indonesia oleh Mahendar Dwi Payana berdasarkan Comprehensive Rust dari Google.';

const getImageUrl = createGetUrl(docsImageRoute);

export function getPageImageUrl(page: { slugs: string[]; locale?: string }) {
  const segments = [...page.slugs, 'image.png'];

  return { segments, url: getImageUrl(segments, page.locale) };
}
