import type { Plant, Sun, Water } from '../content/plants.ts';
import type { Project } from '../content/projects.ts';

export const projectFilters = [
  { id: 'all', label: 'All' },
  { id: 'design', label: 'Design' },
  { id: 'paving', label: 'Paving' },
  { id: 'planting', label: 'Planting' },
  { id: 'irrigation', label: 'Irrigation' },
] as const;

export type ProjectFilter = typeof projectFilters[number]['id'];
export type PlantFilters = { sun: Sun | 'any'; water: Water | 'any'; nativeOnly: boolean };

export const defaultPlantFilters: PlantFilters = { sun: 'any', water: 'any', nativeOnly: false };

export function projectMatches(project: Pick<Project, 'services'>, filter: ProjectFilter) {
  return filter === 'all' || project.services.includes(filter);
}

export function plantMatches(plant: Pick<Plant, 'sun' | 'water' | 'native'>, filters: PlantFilters) {
  return (filters.sun === 'any' || plant.sun === filters.sun)
    && (filters.water === 'any' || plant.water === filters.water)
    && (!filters.nativeOnly || plant.native);
}
