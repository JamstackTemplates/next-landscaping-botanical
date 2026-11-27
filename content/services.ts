export const layers = [
  { id: 'canopy', name: 'Canopy & plan' },
  { id: 'surface', name: 'Paving & bench' },
  { id: 'topsoil', name: 'Topsoil & roots' },
  { id: 'subbase', name: 'Compacted sub-base' },
  { id: 'dripline', name: 'Drip line' },
  { id: 'bedrock', name: 'Basalt bedrock' },
] as const;

export type LayerId = typeof layers[number]['id'];
export type ServiceId = 'design' | 'transformations' | 'paving' | 'planting' | 'irrigation';

interface Service {
  id: ServiceId;
  name: string;
  layer: LayerId | 'all';
  summary: string;
  includes: readonly string[];
  guideFromUsd: number;
  guideUnit: string;
  typicalWeeks: readonly [number, number];
}

export const services: readonly Service[] = [
  {
    id: 'design', name: 'Garden design', layer: 'canopy',
    summary: 'Start with a measured plan that accounts for your yard’s slope, sun and soil.',
    includes: ['Site survey and measured plan', 'Planting plan with a seasonal colour calendar', 'Paving and lighting layout', 'Two rounds of revisions'],
    guideFromUsd: 1800, guideUnit: 'per design', typicalWeeks: [2, 4],
  },
  {
    id: 'transformations', name: 'Whole-yard transformations', layer: 'all',
    summary: 'One crew takes the yard from the first drawing to the last emitter, including the work below grade.',
    includes: ['Design', 'Removal of turf and debris', 'Grading and all hardscape', 'Planting and irrigation by one crew'],
    guideFromUsd: 28000, guideUnit: 'per project', typicalWeeks: [6, 14],
  },
  {
    id: 'paving', name: 'Paving and stonework', layer: 'subbase',
    summary: 'Basalt and flagstone shape the places you sit, walk and gather. Compacted foundations keep the surface steady through freeze and thaw.',
    includes: ['Basalt and flagstone patios', 'Permeable paths', 'Dry-laid basalt retaining walls', 'Compacted base and edge restraint'],
    guideFromUsd: 24, guideUnit: 'per sq ft', typicalWeeks: [1, 4],
  },
  {
    id: 'planting', name: 'Planting', layer: 'topsoil',
    summary: 'We match high-desert plants to the yard’s exposure and give their roots room to establish.',
    includes: ['Soil amendment', 'Native and water-wise plants', 'Three inches of bark or cinder mulch', 'One-year plant guarantee'],
    guideFromUsd: 3500, guideUnit: 'per bed plan', typicalWeeks: [1, 2],
  },
  {
    id: 'irrigation', name: 'Drip irrigation', layer: 'dripline',
    summary: 'Put water where the roots are, with separate zones for beds that dry out at different rates.',
    includes: ['Zoned drip and inline emitters', 'Smart controller', 'Backflow device', 'Spring start-up and autumn blow-out visits'],
    guideFromUsd: 2400, guideUnit: 'per system', typicalWeeks: [1, 1],
  },
];

export const layerServices: Record<LayerId, ServiceId> = {
  canopy: 'design', surface: 'paving', topsoil: 'planting',
  subbase: 'paving', dripline: 'irrigation', bedrock: 'transformations',
};

export const serviceById = Object.fromEntries(services.map(service => [service.id, service])) as Record<ServiceId, Service>;

export function guidePrice(service: Service) {
  return `Guide from ${new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', maximumFractionDigits: 0 }).format(service.guideFromUsd)} ${service.guideUnit}`;
}
