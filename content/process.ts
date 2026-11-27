export const processSteps = [
  { id: 'site-visit', number: 1, title: 'Site visit', duration: '60 minutes · free within our service area', summary: 'Walk the yard with a designer, talk through how you use it and look at slope, access and sun together.' },
  { id: 'design', number: 2, title: 'Design', duration: '2–4 weeks', summary: 'We measure the site and draw up a layout and planting plan, with room to revise the details before work starts.' },
  { id: 'build', number: 3, title: 'Build', duration: '1–14 weeks', summary: 'One crew grades the yard and lays the stone, sets plants at the right depth and tests the irrigation zones.' },
  { id: 'first-season', number: 4, title: 'First season', duration: 'Through year one', summary: 'We return for a spring start-up and autumn blow-out. Our plant guarantee covers the first year.' },
] as const;
