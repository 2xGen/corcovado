import type { Metadata } from 'next';

export const name = 'Corcovado Park Planner';
export const origin = 'https://corcovadopark.org';
export const description = 'An independent guide to Corcovado National Park. Compare ranger stations, departure towns and tours, then plan the Osa Peninsula trip that fits.';
export const socialImage = { url: '/images/social.jpg', width: 1200, height: 630, alt: 'The rainforest coastline of Corcovado National Park, Costa Rica' };

export function pageMetadata(title: string, pageDescription: string, path: string, noindex = false): Metadata {
  const url = new URL(path, origin).href;
  return {
    title,
    description: pageDescription,
    alternates: { canonical: url },
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, url, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}

export function notFoundMetadata(title: string, pageDescription: string): Metadata {
  return {
    title,
    description: pageDescription,
    robots: { index: false, follow: true },
    openGraph: { type: 'website', siteName: name, locale: 'en_US', title, description: pageDescription, images: [socialImage] },
    twitter: { card: 'summary_large_image', title, description: pageDescription, images: [socialImage] },
  };
}
