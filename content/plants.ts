export const plantKinds = ['perennial', 'shrub', 'grass', 'groundcover', 'tree'] as const;
export const sunOptions = ['full', 'part'] as const;
export const waterOptions = ['very-low', 'low', 'moderate'] as const;
export const availabilityOptions = ['in-stock', 'limited', 'next-season'] as const;

export type PlantKind = typeof plantKinds[number];
export type Sun = typeof sunOptions[number];
export type Water = typeof waterOptions[number];

export interface Plant {
  id: string;
  common: string;
  latin: string;
  kind: PlantKind;
  sun: Sun;
  water: Water;
  native: boolean;
  heightIn: readonly [number, number];
  bloom: readonly number[];
  availability: typeof availabilityOptions[number];
}

export const plants: readonly Plant[] = [
  { id: 'firecracker-penstemon', common: 'Firecracker penstemon', latin: 'Penstemon eatonii', kind: 'perennial', sun: 'full', water: 'very-low', native: false, heightIn: [18, 30], bloom: [5, 6, 7], availability: 'in-stock' },
  { id: 'sulphur-buckwheat', common: 'Sulphur buckwheat', latin: 'Eriogonum umbellatum', kind: 'perennial', sun: 'full', water: 'very-low', native: true, heightIn: [6, 12], bloom: [6, 7, 8], availability: 'in-stock' },
  { id: 'blue-flax', common: 'Western blue flax', latin: 'Linum lewisii', kind: 'perennial', sun: 'full', water: 'low', native: true, heightIn: [12, 24], bloom: [5, 6, 7], availability: 'in-stock' },
  { id: 'blanket-flower', common: 'Blanket flower', latin: 'Gaillardia aristata', kind: 'perennial', sun: 'full', water: 'low', native: true, heightIn: [12, 24], bloom: [6, 7, 8, 9], availability: 'limited' },
  { id: 'blue-grama', common: 'Blue grama', latin: 'Bouteloua gracilis', kind: 'grass', sun: 'full', water: 'very-low', native: false, heightIn: [8, 20], bloom: [7, 8, 9], availability: 'in-stock' },
  { id: 'idaho-fescue', common: 'Idaho fescue', latin: 'Festuca idahoensis', kind: 'grass', sun: 'full', water: 'low', native: true, heightIn: [12, 18], bloom: [5, 6], availability: 'in-stock' },
  { id: 'greenleaf-manzanita', common: 'Greenleaf manzanita', latin: 'Arctostaphylos patula', kind: 'shrub', sun: 'full', water: 'very-low', native: true, heightIn: [36, 72], bloom: [4, 5], availability: 'limited' },
  { id: 'rabbitbrush', common: 'Rubber rabbitbrush', latin: 'Ericameria nauseosa', kind: 'shrub', sun: 'full', water: 'very-low', native: true, heightIn: [24, 60], bloom: [8, 9, 10], availability: 'in-stock' },
  { id: 'serviceberry', common: 'Western serviceberry', latin: 'Amelanchier alnifolia', kind: 'shrub', sun: 'part', water: 'low', native: true, heightIn: [72, 144], bloom: [4, 5], availability: 'next-season' },
  { id: 'kinnikinnick', common: 'Kinnikinnick', latin: 'Arctostaphylos uva-ursi', kind: 'groundcover', sun: 'part', water: 'low', native: true, heightIn: [3, 6], bloom: [4, 5], availability: 'in-stock' },
  { id: 'creeping-thyme', common: 'Creeping thyme', latin: 'Thymus serpyllum', kind: 'groundcover', sun: 'full', water: 'low', native: false, heightIn: [2, 4], bloom: [6, 7], availability: 'in-stock' },
  { id: 'quaking-aspen', common: 'Quaking aspen', latin: 'Populus tremuloides', kind: 'tree', sun: 'full', water: 'moderate', native: true, heightIn: [240, 480], bloom: [], availability: 'next-season' },
];

export const waterLabels: Record<Water, string> = { 'very-low': 'Very low', low: 'Low', moderate: 'Moderate' };
