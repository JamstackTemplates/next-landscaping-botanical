import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { test } from 'node:test';
import { business } from '../content/business.ts';
import { hours } from '../content/hours.ts';
import { availabilityOptions, plantKinds, plants, sunOptions, waterOptions } from '../content/plants.ts';
import { processSteps } from '../content/process.ts';
import { projects } from '../content/projects.ts';
import { guidePrice, layers, layerServices, services } from '../content/services.ts';
import { defaultPlantFilters, plantMatches, projectFilters, projectMatches } from '../lib/collection-filters.ts';
import { studioOpeningLabel, validateHours } from '../lib/hours.ts';

function uniqueIds(entries: readonly { id: string }[], collection: string) {
  const seen = new Set<string>();
  for (const { id } of entries) {
    assert.match(id, /^[a-z0-9]+(?:-[a-z0-9]+)*$/, `${collection}.${id}.id: use a URL-safe ID`);
    assert.ok(!seen.has(id), `${collection}.${id}.id: duplicate`);
    seen.add(id);
  }
  return seen;
}

function required(value: string, field: string) {
  assert.ok(typeof value === 'string' && value.trim(), `${field}: required`);
}

function positiveInteger(value: number, field: string) {
  assert.ok(Number.isInteger(value) && value > 0, `${field}: expected a positive whole number`);
}

function range(value: readonly [number, number], field: string) {
  positiveInteger(value[0], `${field}.min`);
  positiveInteger(value[1], `${field}.max`);
  assert.ok(value[0] <= value[1], `${field}: minimum must be at most the maximum`);
}

test('services have unique IDs, valid layers, complete scope and labelled guide budgets', () => {
  const ids = uniqueIds(services, 'services');
  const sectionIds = uniqueIds(layers, 'layers');
  for (const layer of layers) {
    required(layer.name, `layers.${layer.id}.name`);
    assert.ok(ids.has(layerServices[layer.id]), `layers.${layer.id}: unknown service ${layerServices[layer.id]}`);
  }
  for (const service of services) {
    const path = `services.${service.id}`;
    for (const field of ['name', 'summary', 'guideUnit'] as const) required(service[field], `${path}.${field}`);
    assert.ok(service.id === 'transformations' ? service.layer === 'all' : sectionIds.has(service.layer), `${path}.layer: invalid section layer ${service.layer}`);
    assert.ok(service.includes.length, `${path}.includes: add at least one item`);
    for (const [i, item] of service.includes.entries()) required(item, `${path}.includes[${i}]`);
    positiveInteger(service.guideFromUsd, `${path}.guideFromUsd`);
    range(service.typicalWeeks, `${path}.typicalWeeks`);
    assert.match(guidePrice(service), /^Guide from \$[\d,]+ /, `${path}.guideFromUsd: render as a starting price`);
  }
});

test('plants have valid specimen details, enum values, availability and bloom months', () => {
  uniqueIds(plants, 'plants');
  for (const plant of plants) {
    const path = `plants.${plant.id}`;
    required(plant.common, `${path}.common`);
    required(plant.latin, `${path}.latin`);
    assert.ok(plantKinds.includes(plant.kind), `${path}.kind: unknown value ${plant.kind}`);
    assert.ok(sunOptions.includes(plant.sun), `${path}.sun: unknown value ${plant.sun}`);
    assert.ok(waterOptions.includes(plant.water), `${path}.water: unknown value ${plant.water}`);
    assert.ok(availabilityOptions.includes(plant.availability), `${path}.availability: unknown value ${plant.availability}`);
    assert.equal(typeof plant.native, 'boolean', `${path}.native: expected true or false`);
    range(plant.heightIn, `${path}.heightIn`);
    for (const month of plant.bloom) assert.ok(Number.isInteger(month) && month >= 1 && month <= 12, `${path}.bloom: invalid month ${month}`);
    assert.equal(new Set(plant.bloom).size, plant.bloom.length, `${path}.bloom: duplicate month`);
  }
});

test('projects have valid references, dates and exactly three featured plates', () => {
  uniqueIds(projects, 'projects');
  const now = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Los_Angeles', year: 'numeric', month: '2-digit' }).format(new Date());
  for (const project of projects) {
    const path = `projects.${project.id}`;
    assert.ok(!projectFilters.some(filter => filter.id === project.id), `${path}.id: conflicts with a service filter URL`);
    for (const field of ['title', 'town', 'before', 'after'] as const) required(project[field], `${path}.${field}`);
    assert.equal(typeof project.neighborhood, 'string', `${path}.neighborhood: use an empty string if unknown`);
    assert.ok(business.serviceArea.includes(project.town), `${path}.town: ${project.town} is outside the service area`);
    assert.ok(project.services.length, `${path}.services: add at least one service`);
    for (const service of project.services) assert.ok(services.some(entry => entry.id === service), `${path}.services: unknown service ${service}`);
    assert.ok(project.plants.length >= 3 && project.plants.length <= 5, `${path}.plants: provide three to five plant IDs`);
    for (const plant of project.plants) assert.ok(plants.some(entry => entry.id === plant), `${path}.plants: unknown plant ${plant}`);
    assert.equal(new Set(project.services).size, project.services.length, `${path}.services: duplicate ID`);
    assert.equal(new Set(project.plants).size, project.plants.length, `${path}.plants: duplicate ID`);
    positiveInteger(project.yardSqFt, `${path}.yardSqFt`);
    positiveInteger(project.weeks, `${path}.weeks`);
    assert.match(project.completed, /^[1-9]\d{3}-(0[1-9]|1[0-2])$/, `${path}.completed: use YYYY-MM`);
    assert.ok(project.completed <= now, `${path}.completed: ${project.completed} is in the future`);
    assert.equal(typeof project.featured, 'boolean', `${path}.featured: expected true or false`);
  }
  assert.equal(projects.filter(project => project.featured).length, 3, 'projects.featured: mark exactly three projects featured for the home folio');
});

test('office hours and survey stations have complete owner-editable records', () => {
  assert.doesNotThrow(() => validateHours(hours));
  uniqueIds(processSteps, 'process');
  processSteps.forEach((step, index) => {
    const path = `process.${step.id}`;
    assert.equal(step.number, index + 1, `${path}.number: keep the steps in order`);
    for (const field of ['title', 'duration', 'summary'] as const) required(step[field], `${path}.${field}`);
  });
  for (const [field, value] of Object.entries(business.address)) required(value, `business.address.${field}`);
  assert.equal(new Set(business.serviceArea).size, business.serviceArea.length, 'business.serviceArea: duplicate town');
});

test('Pacific studio hours honour weekday, weekend and daylight saving boundaries', () => {
  const label = (date: string) => studioOpeningLabel(hours, 'America/Los_Angeles', new Date(date));
  const open = 'Studio open now · until 4:30 pm';
  const before = 'Closed · opens today 7:00 am';
  assert.equal(label('2026-11-17T14:59:00Z'), before);
  assert.equal(label('2026-11-17T15:00:00Z'), open);
  assert.equal(label('2026-11-18T00:29:00Z'), open);
  assert.equal(label('2026-11-18T00:30:00Z'), 'Closed · opens Wednesday 7:00 am');
  assert.equal(label('2026-11-21T19:59:00Z'), 'Studio open now · until 12:00 pm');
  assert.equal(label('2026-11-21T20:00:00Z'), 'Closed · opens Monday 7:00 am');
  assert.equal(label('2026-11-22T20:00:00Z'), 'Closed · opens Monday 7:00 am');
  for (const [beforeDst, afterDst] of [['2026-03-06T15', '2026-03-09T14'], ['2026-10-30T14', '2026-11-02T15']]) {
    assert.equal(label(`${beforeDst}:00:00Z`), open);
    assert.equal(label(`${afterDst}:00:00Z`), open);
    const previousHour = String(Number(afterDst.slice(-2)) - 1).padStart(2, '0');
    assert.equal(label(`${afterDst.slice(0, -2)}${previousHour}:59:00Z`), before);
  }
});

test('project and plant filters combine the required attributes', () => {
  const pavingExamples = ['awbrey-butte-terraces', 'tumalo-courtyard', 'redmond-new-build', 'sunriver-path-and-pines'];
  const demoIds = new Set([...pavingExamples, 'old-farm-lawn-to-meadow', 'sisters-firewise-edge']);
  const sampleProjects = projects.filter(project => demoIds.has(project.id));
  assert.deepEqual(sampleProjects.filter(project => projectMatches(project, 'paving')).map(project => project.id), pavingExamples);
  assert.deepEqual(plants.filter(plant => plantMatches(plant, { sun: 'part', water: 'low', nativeOnly: true })).map(plant => plant.id), [
    'serviceberry', 'kinnikinnick',
  ]);
  assert.equal(plants.filter(plant => plantMatches(plant, { sun: 'part', water: 'very-low', nativeOnly: false })).length, 0);
  assert.equal(plants.filter(plant => plantMatches(plant, defaultPlantFilters)).length, plants.length);
});

test('website copy describes enquiries without booking or quote promises', () => {
  for (const folder of ['app', 'components', 'content']) {
    const root = new URL(`../${folder}/`, import.meta.url);
    for (const file of readdirSync(root, { recursive: true, encoding: 'utf8' })) {
      if (!/\.tsx?$/.test(file)) continue;
      assert.doesNotMatch(readFileSync(new URL(file, root), 'utf8'), /\b(booked|scheduled|confirmed booking|guaranteed quote)\b/i, `${folder}/${file}: phrase visits and quotes as enquiries`);
    }
  }
});
