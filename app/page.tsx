import { business } from '../content/business';
import { plants } from '../content/plants';
import { projects } from '../content/projects';
import { GardenSection } from '../components/garden-section';
import { ClosingPlate, Hero, PlateHeading, ProcessStations, VisitLink } from '../components/plates';
import { PlantTag } from '../components/plant-tag';
import { ProjectPlate } from '../components/project-plate';
import { SiteLink } from '../components/site-link';
import { HoursLedger, StudioAddress, SurveyMap, Towns } from '../components/studio';
import { pageMetadata } from '../lib/metadata';
import { site } from '../lib/site';
import { businessStructuredData, jsonLd } from '../lib/structured-data';

export const metadata = pageMetadata('/', site.description || business.introduction);

export default function HomePage() {
  const [opening, ...rest] = business.tagline.split(', ');
  return <>
    <Hero>
      <Hero.Edition>PL. I · Landscape design &amp; build · Bend, OR</Hero.Edition>
      <Hero.Heading>{opening}{rest.length > 0 && <>, <em>{rest.join(', ')}</em></>}</Hero.Heading>
      <Hero.Introduction>{business.introduction}</Hero.Introduction>
      <Hero.Actions><VisitLink /><SiteLink href="/projects/" className="text-link">See the transformations</SiteLink></Hero.Actions>
    </Hero>

    <GardenSection>From the ground up</GardenSection>

    <section className="wrap section-space">
      <div className="flex flex-wrap items-end justify-between gap-x-4">
        <PlateHeading edition="Field studies · Central Oregon">Featured transformations</PlateHeading>
        <SiteLink href="/projects/" className="text-link mb-6 sm:mb-10">View all projects</SiteLink>
      </div>
      <div className="folio-spread">
        {projects.map((project, index) => project.featured &&
          <ProjectPlate key={project.id} project={project} number={index + 1} featured />)}
      </div>
    </section>

    <section className="border-t border-line bg-surface">
      <div className="wrap section-space">
        <PlateHeading edition="A site visit to the first season">How a yard comes together</PlateHeading>
        <ProcessStations />
      </div>
    </section>

    <section className="border-y border-line">
      <div className="wrap pt-[clamp(3.75rem,7.1vw,7.15rem)] pb-3">
        <PlateHeading edition="Field collection · Flora Deserti">Plants for the high desert</PlateHeading>
      </div>
      <div className="border-t border-line bg-sunk">
        <div className="wrap pb-[clamp(3.75rem,7.1vw,7.15rem)]">
          <div className="hanging-tags -mt-9">
            {plants.slice(0,6).map(plant => <div key={plant.id}><PlantTag plant={plant} compact /></div>)}
          </div>
          <SiteLink href="/plants/" className="text-link mt-8 inline-block">Browse the plant palette</SiteLink>
        </div>
      </div>
    </section>

    <section className="wrap section-space grid items-start gap-10 md:grid-cols-[1.25fr_1fr] xl:gap-22">
      <div>
        <PlateHeading edition="Section B–B · Deschutes Country">Where we work</PlateHeading>
        <div className="mb-4"><Towns /></div>
        <SurveyMap />
      </div>
      <div className="border-l border-line pl-5 sm:pl-8">
        <p className="eyebrow section-kicker">Bend · Oregon</p>
        <h2 className="font-display text-[clamp(2.4rem,4.5vw,4.4rem)]">Studio &amp; stone yard</h2>
        <StudioAddress />
        <h3 className="mt-5 text-2xl">Office hours</h3>
        <HoursLedger />
      </div>
    </section>

    <div className="wrap drip-rule" aria-hidden="true" />
    <ClosingPlate>Walk the yard with us</ClosingPlate>
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: jsonLd(businessStructuredData()) }} />
  </>;
}
