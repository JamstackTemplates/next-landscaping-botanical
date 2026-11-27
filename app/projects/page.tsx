import { projects } from '../../content/projects';
import { BasaltEdge } from '../../components/art/field';
import { ProjectFilters } from '../../components/collection-filters';
import { PageHead } from '../../components/page-head';
import { ClosingPlate } from '../../components/plates';
import { ProjectPlate } from '../../components/project-plate';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/projects/', 'Explore high-desert yard transformations around Bend, with before-and-after plates, project sizes, services and plants.', 'Projects');

export default function ProjectsPage() {
  return <>
    <PageHead>
      <PageHead.Edition>PL. II · <i>Transformationes</i></PageHead.Edition>
      <PageHead.Title>Yards transformed</PageHead.Title>
      <PageHead.Introduction>From eroding slopes to bare builder’s fill, see what changed on Central Oregon properties and what it took to build each garden.</PageHead.Introduction>
    </PageHead>
    <section aria-label="Project collection">
      <ProjectFilters entries={projects.map((project, index) => ({
        id: project.id, services: project.services,
        plate: <ProjectPlate project={project} number={index+1} />,
      }))} />
    </section>
    <figure className="basalt-band section-space text-center">
      <BasaltEdge />
      <div className="wrap">
        <blockquote className="mx-auto max-w-4xl text-[clamp(2.3rem,5vw,5.1rem)] italic leading-[1.08]">
          “We used to look down at the slope and see another weekend of work. Now we take our coffee down to the middle terrace.”
        </blockquote>
        <figcaption className="eyebrow mt-6 text-ochre">Awbrey Butte homeowner · Sample client</figcaption>
      </div>
      <BasaltEdge />
    </figure>
    <ClosingPlate>What could change in your yard?</ClosingPlate>
  </>;
}
