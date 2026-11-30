export const headline: string = "Whole yards, rebuilt for the high desert.";
export const introduction: string = "We design, pave, plant and water Central Oregon gardens as one job, from the first sketch to the last drip emitter.";
export const publicEmail: string = "studio@brambleandbasalt.example";
export const publicPhone: string = "+1 (541) 555-0148";
export const serviceArea: string = "Bend, Redmond, Sisters, Tumalo, Sunriver, La Pine";
export const officeHours: string = "Mo-Fr 07:00–16:30; Sa 08:00–12:00";

// One line each for street, locality, region, postal code and country code.
export const postalAddress: string = "410 NE Greenwood Ave\nBend\nOR\n97701\nUS";

const [streetAddress, addressLocality, addressRegion, postalCode, addressCountry] = postalAddress.split('\n');
export const studioAddress = postalAddress ? {
  streetAddress,
  addressLocality,
  ...(addressRegion ? { addressRegion } : {}),
  ...(postalCode ? { postalCode } : {}),
  addressCountry,
} : null;

export const studioLocality = [addressLocality, addressRegion].filter(Boolean).join(', ');
export const mapAddress = [streetAddress, addressLocality, addressRegion, postalCode, addressCountry].filter(Boolean).join(', ');
export const serviceTowns = [...new Set(serviceArea.split(',').map(town => town.trim()).filter(Boolean))];
export const phoneHref = `tel:${publicPhone.replace(/[^\d+]/g, '')}`;
export const emailHref = `mailto:${publicEmail}`;

export const enquiries = {
  title: 'Request a site visit',
  introduction: "Tell us about your yard and we'll reply within two working days to suggest a time for a site visit. A visit is only arranged once we've agreed a time with you.",
  usefulToInclude: [
    'The property’s town or neighbourhood',
    'Rough yard size, slope, and what’s there now (lawn, gravel, bare fill)',
    'Which services interest you (design, paving, planting or irrigation)',
    'A rough budget range and when you’d like work to start',
    'Two or three times that suit you for a visit',
  ],
};
