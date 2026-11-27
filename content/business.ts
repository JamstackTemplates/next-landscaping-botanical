export const business = {
  name: 'Bramble & Basalt Landscapes',
  tagline: 'Whole yards, rebuilt for the high desert.',
  introduction: 'We design, pave, plant and water Central Oregon gardens as one job, from the first sketch to the last drip emitter.',
  email: 'studio@brambleandbasalt.example',
  phone: '(541) 555-0148',
  address: {
    streetAddress: '410 NE Greenwood Ave',
    addressLocality: 'Bend',
    addressRegion: 'OR',
    postalCode: '97701',
    addressCountry: 'US',
  },
  serviceArea: ['Bend', 'Redmond', 'Sisters', 'Tumalo', 'Sunriver', 'La Pine'],
  enquiries: {
    title: 'Request a site visit',
    introduction: "Tell us about your yard and we'll reply within two working days to suggest a time for a site visit. A visit is only arranged once we've agreed a time with you.",
    usefulToInclude: [
      'The property’s town or neighbourhood',
      'Rough yard size, slope, and what’s there now (lawn, gravel, bare fill)',
      'Which services interest you (design, paving, planting or irrigation)',
      'A rough budget range and when you’d like work to start',
      'Two or three times that suit you for a visit',
    ],
  },
};

export const phoneHref = `tel:+1${business.phone.replace(/\D/g, '')}`;
export const emailHref = `mailto:${business.email}`;
export const studioAddress = `${business.address.streetAddress}, ${business.address.addressLocality}, ${business.address.addressRegion} ${business.address.postalCode}`;
