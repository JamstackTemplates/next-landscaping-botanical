'use client';

import { useEffect, useId, useState, type ReactNode } from 'react';
import { sunOptions, waterLabels, waterOptions, type Plant } from '../content/plants';
import type { Project } from '../content/projects';
import { defaultPlantFilters, plantMatches, projectFilters, projectMatches, type PlantFilters, type ProjectFilter } from '../lib/collection-filters';

type Entry<T> = T & { id: string; plate: ReactNode };

function projectFilterFromHash() {
  const hash = window.location.hash.slice(1);
  return projectFilters.find(filter => filter.id === hash)?.id ?? 'all';
}

export function ProjectFilters({ entries }: { entries: Entry<Pick<Project, 'services'>>[] }) {
  const [ready, setReady] = useState(false);
  const [filter, setFilter] = useState<ProjectFilter>('all');
  useEffect(() => {
    const restore = () => setFilter(projectFilterFromHash());
    restore();
    setReady(true);
    window.addEventListener('hashchange', restore);
    window.addEventListener('popstate', restore);
    return () => {
      window.removeEventListener('hashchange', restore);
      window.removeEventListener('popstate', restore);
    };
  }, []);

  function select(id: ProjectFilter) {
    const hash = id === 'all' ? '' : `#${id}`;
    if (hash !== location.hash) history.pushState(history.state, '', `${location.pathname}${location.search}${hash}`);
    setFilter(id);
  }

  const shown = entries.filter(entry => projectMatches(entry, filter));
  return <>
    {ready && <div className="border-b border-line bg-sunk py-4">
      <div className="wrap flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Filter by service">
          {projectFilters.map(({ id, label }) => <button type="button" className="filter-chip eyebrow" key={id} onClick={() => select(id)} aria-pressed={filter === id}>{label}</button>)}
        </div>
        <p role="status" className="measurement">Showing {shown.length} of {entries.length} transformations</p>
      </div>
    </div>}
    <div className="wrap project-ledger py-10 sm:py-16">
      {entries.map(entry => <div className="project-entry" key={entry.id} hidden={!projectMatches(entry, filter)}>{entry.plate}</div>)}
      {shown.length === 0 && <p>No projects match this service.</p>}
    </div>
  </>;
}

export function PlantFiltersPanel({ entries, emptyMessage }: {
  entries: Entry<Pick<Plant, 'sun' | 'water' | 'native'>>[];
  emptyMessage: ReactNode;
}) {
  const [ready, setReady] = useState(false);
  const [filters, setFilters] = useState(defaultPlantFilters);
  const filtersId = useId();
  useEffect(() => setReady(true), []);
  const shown = entries.filter(entry => plantMatches(entry, filters));

  return <>
    {ready && <div className="border-b border-line bg-sunk py-4">
      <div className="wrap flex flex-wrap items-end gap-x-5 gap-y-3">
        <div className="grid min-w-31 gap-1">
          <label htmlFor={`${filtersId}-sun`} className="eyebrow">Sun</label>
          <span className="select-wrap"><select id={`${filtersId}-sun`} className="filter-select" value={filters.sun} onChange={event => setFilters({ ...filters, sun: event.target.value as PlantFilters['sun'] })}>
            <option value="any">Any sun</option>
            {sunOptions.map(sun => <option key={sun} value={sun}>{sun === 'full' ? 'Full sun' : 'Part sun'}</option>)}
          </select></span>
        </div>
        <div className="grid min-w-31 gap-1">
          <label htmlFor={`${filtersId}-water`} className="eyebrow">Water need</label>
          <span className="select-wrap"><select id={`${filtersId}-water`} className="filter-select" value={filters.water} onChange={event => setFilters({ ...filters, water: event.target.value as PlantFilters['water'] })}>
            <option value="any">Any water</option>
            {waterOptions.map(water => <option key={water} value={water}>{waterLabels[water]}</option>)}
          </select></span>
        </div>
        <label className="inline-flex min-h-11 items-center gap-2 px-1">
          <input className="size-4 accent-primary" type="checkbox" checked={filters.nativeOnly} onChange={event => setFilters({ ...filters, nativeOnly: event.target.checked })} /> Native only
        </label>
        <p role="status" className="measurement self-center lg:ml-auto">Showing {shown.length} of {entries.length} plants</p>
      </div>
    </div>}
    <div className="wrap py-10 sm:py-16">
      {shown.length === 0 && <div className="paper-plate px-6 py-8">{emptyMessage}</div>}
      <div className="plant-wall">
        {entries.map(entry => <div key={entry.id} hidden={!plantMatches(entry, filters)}>{entry.plate}</div>)}
      </div>
    </div>
  </>;
}
