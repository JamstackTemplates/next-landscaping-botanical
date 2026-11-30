import { headline, introduction, publicEmail, publicPhone, serviceTowns, studioAddress } from '../content/business.ts';
import { hours } from '../content/hours.ts';
import { absoluteUrl } from './paths.ts';
import { site } from './site.ts';

export function businessStructuredData() {
  const url = absoluteUrl('/');
  const openingHoursSpecification = hours.flatMap(({ day, opens, closes }) => opens && closes
    ? [{ '@type': 'OpeningHoursSpecification', dayOfWeek: `https://schema.org/${day}`, opens, closes }]
    : []);
  return {
    '@context': 'https://schema.org',
    '@type': 'HomeAndConstructionBusiness',
    additionalType: 'LandscapingBusiness',
    name: site.name,
    slogan: headline,
    description: site.description || introduction,
    email: publicEmail,
    ...(publicPhone ? { telephone: publicPhone } : {}),
    ...(url ? { url } : {}),
    ...(studioAddress ? { address: { '@type': 'PostalAddress', ...studioAddress } } : {}),
    ...(serviceTowns.length ? { areaServed: serviceTowns.map(town => ({ '@type': 'Place', name: town })) } : {}),
    ...(openingHoursSpecification.length ? { openingHoursSpecification } : {}),
  };
}

/** Prevent content containing a closing script tag from escaping JSON-LD. */
export function jsonLd(value: unknown): string {
  return JSON.stringify(value).replace(/</g, '\\u003c');
}
