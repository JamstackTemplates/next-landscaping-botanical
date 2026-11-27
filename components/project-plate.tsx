import { plants } from '../content/plants';
import type { Project } from '../content/projects';
import { serviceById } from '../content/services';
import { ServiceIcon, Sprig, YardVignette } from './art/field';
import { SiteLink } from './site-link';

export function ProjectPlate({ project, number, featured = false }: { project: Project; number: number; featured?: boolean }) {
  const place = [project.neighborhood, project.town].filter(Boolean).join(', ');
  const Heading = featured ? 'h3' : 'h2';
  const heading = <Heading className="mt-3 text-[clamp(2rem,4.1vw,4rem)] tracking-[-.045em] project-title">{project.title}</Heading>;
  const latin = project.services.includes('transformations') ? 'Hortus integralis'
    : project.services.includes('paving') ? 'Opus lapideum' : 'Hortus plantatus';
  return <article className="paper-plate project-plate" id={project.id} data-reveal="">
    <div className="project-image">
      <div aria-hidden="true" className="plate-fleuron"><Sprig /></div>
      <div aria-hidden="true" className="plate-fleuron plate-fleuron-end"><Sprig /></div>
      <div className="flex flex-wrap items-center gap-x-3 gap-y-1 pr-8">
        <p className="plate-index eyebrow">Project plate {String(number).padStart(2, '0')}</p>
        <p className="font-display text-sm italic text-muted">{latin}</p>
      </div>
      {featured && <>
        <SiteLink href={`/projects/#${project.id}`} className="hover:text-primary-ink">{heading}</SiteLink>
        <p className="text-sm text-muted">{place}</p>
      </>}
      <div className="project-pair mt-3">
        <figure><YardVignette project={project} after={false} /><figcaption className="eyebrow">A · Before</figcaption></figure>
        <figure><YardVignette project={project} after /><figcaption className="eyebrow">B · After</figcaption></figure>
      </div>
      <p className="measurement mt-4 border-t border-line pt-3">{project.yardSqFt.toLocaleString('en-US')} sq ft · {project.weeks} wks · {project.completed.slice(0, 4)}</p>
      {featured && <p className="mt-3 max-w-120 text-sm text-muted">{project.after}</p>}
    </div>
    {!featured && <div className="project-caption">
      {heading}
      <p className="mt-1 text-sm text-muted">{place}</p>
      <dl className="mt-4 border-y border-line text-sm sm:text-base">
        <div className="grid grid-cols-[4.6rem_1fr] gap-2 border-b border-line py-2.5"><dt className="eyebrow mt-1 text-primary-ink">Before</dt><dd>{project.before}</dd></div>
        <div className="grid grid-cols-[4.6rem_1fr] gap-2 py-2.5"><dt className="eyebrow mt-1 text-primary-ink">After</dt><dd>{project.after}</dd></div>
      </dl>
      <ul aria-label="Services" className="my-3 flex flex-wrap gap-x-3 gap-y-1 text-xs">
        {project.services.map(id => <li key={id}><SiteLink href={`/services/#${id}`} className="flex items-center gap-1">
          <ServiceIcon service={id} className="size-6 text-primary-ink" />{serviceById[id].name}
        </SiteLink></li>)}
      </ul>
      <div className="flex flex-wrap items-center gap-2">
        <span className="eyebrow mr-1">Plants used</span>
        {project.plants.map(id => <SiteLink href={`/plants/#${id}`} key={id} className="mini-tag">{plants.find(plant => plant.id === id)?.common}</SiteLink>)}
      </div>
    </div>}
  </article>;
}
