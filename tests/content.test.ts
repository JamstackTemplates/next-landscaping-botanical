import assert from 'node:assert/strict';
import { test } from 'node:test';
import { enquiries, headline, introduction, publicEmail, publicPhone, serviceTowns, studioAddress } from '../content/business.ts';
import { hours } from '../content/hours.ts';
import { businessStructuredData, jsonLd } from '../lib/structured-data.ts';

test('business content has actionable required fields', () => {
  for (const [key, value] of Object.entries({ headline, introduction, publicEmail })) assert.ok(value.trim(), `business.${key}: required`);
  assert.match(publicEmail, /^[^\s@]+@[^\s@]+\.[^\s@]+$/, 'publicEmail: valid public email required');
  assert.ok(enquiries.title.trim(), 'enquiries.title: required');
  assert.ok(enquiries.introduction.trim(), 'enquiries.introduction: required');
  assert.ok(enquiries.usefulToInclude.length, 'enquiries.usefulToInclude: include message guidance');
  for (const tip of enquiries.usefulToInclude) assert.ok(tip.trim(), 'enquiries.usefulToInclude: empty tip');
});
test('inline JSON-LD escapes closing script content without changing values', () => {
  const value = { name: '</script><script>alert(1)</script>', text: '< & >' };
  const encoded = jsonLd(value);
  assert.ok(!encoded.includes('<'), 'JSON-LD must escape <');
  assert.deepEqual(JSON.parse(encoded), value);
});

test('landscaping business markup derives address, service area and open days from content', () => {
  const schema = businessStructuredData();
  assert.equal(schema['@type'], 'HomeAndConstructionBusiness');
  assert.equal(schema.additionalType, 'LandscapingBusiness');
  const openDays = hours.filter(day => day.opens);
  assert.equal(schema.slogan, headline);
  assert.equal(schema.email, publicEmail);
  assert.equal(schema.telephone, publicPhone || undefined);
  assert.deepEqual(schema.address, studioAddress ? { '@type': 'PostalAddress', ...studioAddress } : undefined);
  assert.deepEqual(schema.areaServed?.map(place => place.name), serviceTowns.length ? serviceTowns : undefined);
  assert.deepEqual(schema.openingHoursSpecification?.map(({ dayOfWeek, opens, closes }) => ({
    day: dayOfWeek.split('/').at(-1), opens, closes,
  })), openDays.length ? openDays : undefined);
});
