import type { Metadata } from 'next';
import { business } from '../content/business';
import { absoluteUrl, asset } from './paths';
import { site } from './site';

const image = {
  url: site.url ? `${site.url}/og.png` : asset('/og.png'),
  width: 1200,
  height: 630,
  alt: 'Engraved basalt terraces and a bramble branch on vellum',
};

export function pageMetadata(path: string, description: string, title?: string): Metadata {
  const canonical = absoluteUrl(path);
  const socialTitle = title ? `${title} · ${business.name}` : business.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical },
    openGraph: { type: 'website', siteName: business.name, title: socialTitle, description, url: canonical, images: [image] },
    twitter: { card: 'summary_large_image', title: socialTitle, description, images: [image.url] },
  };
}
