import type { ServiceId } from './services.ts';

export interface Project {
  id: string;
  title: string;
  neighborhood: string;
  town: string;
  services: readonly ServiceId[];
  yardSqFt: number;
  weeks: number;
  completed: string;
  before: string;
  after: string;
  plants: readonly string[];
  featured: boolean;
}

export const projects: readonly Project[] = [
  {
    id: 'awbrey-butte-terraces', title: 'Awbrey Butte terraces', neighborhood: 'Awbrey Butte', town: 'Bend',
    services: ['transformations', 'paving', 'planting', 'irrigation'],
    yardSqFt: 4200, weeks: 12, completed: '2026-06', featured: true,
    before: 'Patchy lawn hugged a steep slope where runoff was cutting channels in the soil.',
    after: 'Three dry-laid basalt terraces hold the slope and frame beds of penstemon, manzanita and blue grama.',
    plants: ['firecracker-penstemon', 'greenleaf-manzanita', 'blue-grama'],
  },
  {
    id: 'old-farm-lawn-to-meadow', title: 'Lawn to meadow', neighborhood: 'Old Farm District', town: 'Bend',
    services: ['design', 'planting', 'irrigation'],
    yardSqFt: 2600, weeks: 5, completed: '2026-05', featured: true,
    before: 'Kentucky bluegrass needed frequent watering through the hot months.',
    after: 'A native meadow on four drip zones uses about a third of the water.',
    plants: ['idaho-fescue', 'blue-flax', 'sulphur-buckwheat', 'blanket-flower'],
  },
  {
    id: 'tumalo-courtyard', title: 'Basalt courtyard', neighborhood: '', town: 'Tumalo',
    services: ['design', 'paving'],
    yardSqFt: 1100, weeks: 4, completed: '2025-10', featured: true,
    before: 'A cracked concrete pad left an awkward step between the house and yard.',
    after: 'A flagstone courtyard and a low basalt seat wall make a level place to sit.',
    plants: ['creeping-thyme', 'idaho-fescue', 'sulphur-buckwheat'],
  },
  {
    id: 'sisters-firewise-edge', title: 'Firewise edge garden', neighborhood: '', town: 'Sisters',
    services: ['design', 'planting', 'irrigation'],
    yardSqFt: 3000, weeks: 6, completed: '2025-09', featured: false,
    before: 'Mature junipers crowded the house and trapped dry litter against the siding.',
    after: 'A gravel buffer separates the house from a lean, low-fuel planting.',
    plants: ['sulphur-buckwheat', 'blanket-flower', 'blue-flax'],
  },
  {
    id: 'redmond-new-build', title: 'New-build bare lot', neighborhood: '', town: 'Redmond',
    services: ['transformations', 'paving', 'planting', 'irrigation'],
    yardSqFt: 5400, weeks: 14, completed: '2025-07', featured: false,
    before: 'Compacted builder’s fill surrounded the house and shed rain straight toward the walk.',
    after: 'A regraded garden brings together a patio, planted beds and a smart-controlled drip system.',
    plants: ['rabbitbrush', 'quaking-aspen', 'firecracker-penstemon', 'idaho-fescue'],
  },
  {
    id: 'sunriver-path-and-pines', title: 'Path through the pines', neighborhood: '', town: 'Sunriver',
    services: ['paving', 'planting'],
    yardSqFt: 1800, weeks: 3, completed: '2024-10', featured: false,
    before: 'The shortcut between the pines turned to mud after every thaw.',
    after: 'A permeable cinder path edged with kinnikinnick follows the route people were already taking.',
    plants: ['kinnikinnick', 'serviceberry', 'idaho-fescue'],
  },
];
