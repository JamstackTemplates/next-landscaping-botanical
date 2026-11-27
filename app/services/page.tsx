import { guidePrice, services } from '../../content/services';
import { BasaltEdge, ServiceIcon } from '../../components/art/field';
import { GardenSection } from '../../components/garden-section';
import { PageHead } from '../../components/page-head';
import { ClosingPlate, PlateHeading, ProcessStations } from '../../components/plates';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/services/', 'Compare scope, timing and guide budgets for garden design, whole-yard transformations, paving, planting and drip irrigation in Central Oregon.', 'Services');

export default function ServicesPage() {
  return <>
    <PageHead>
      <PageHead.Edition>PL. IV · <i>Opera Horti</i></PageHead.Edition>
      <PageHead.Title>Design &amp; construction</PageHead.Title>
      <PageHead.Introduction>Start with a measured plan or bring us the whole yard. Explore the work each service includes, its typical timeline and its starting budget.</PageHead.Introduction>
    </PageHead>
    <GardenSection>Read the garden section</GardenSection>

    <section aria-label="Service index">
      {services.map((service,index) => {
        const [min, max] = service.typicalWeeks;
        const stone = service.id === 'paving';
        return <article key={service.id} id={service.id}
          className={`border-b border-line ${stone ? 'basalt-band' : index % 2 ? 'bg-sunk' : 'bg-bg'}`}>
          {stone && <BasaltEdge />}
          <div className="wrap grid gap-5 py-12 md:grid-cols-[7rem_1.25fr_1fr] md:gap-8 lg:grid-cols-[11rem_1.25fr_1fr] lg:py-18" data-reveal="">
            <div className="flex items-center gap-3 md:flex-col md:items-start">
              <span className="font-display text-[clamp(3.4rem,7vw,7rem)] leading-none text-primary-ink italic" aria-hidden="true">{String(index+1).padStart(2,'0')}</span>
              <ServiceIcon service={service.id} className="size-14 text-primary-ink sm:size-18" />
            </div>
            <div>
              <h2 className="font-display text-[clamp(2.7rem,5vw,5rem)] tracking-[-.045em]">{service.name}</h2>
              <p className="mt-3 max-w-127 text-base text-muted">{service.summary}</p>
              <p className="eyebrow mt-5 text-primary-ink">{guidePrice(service)}</p>
              <p className="measurement mt-2">Typically {min === max ? `${min} week` : `${min}–${max} weeks`}</p>
            </div>
            <div className="md:self-center">
              <h3 className="eyebrow mb-3">What’s included</h3>
              <ul className="grid">
                {service.includes.map(item => <li className="border-t border-line py-2 text-sm sm:text-base" key={item}>{item}</li>)}
              </ul>
            </div>
          </div>
          {stone && <BasaltEdge />}
        </article>;
      })}
    </section>

    <section className="wrap section-space">
      <PlateHeading edition="Survey line · Four stages">From first walk to first season</PlateHeading>
      <ProcessStations vertical />
    </section>
    <aside className="wrap">
      <div className="paper-plate mx-auto max-w-3xl px-7 py-6 sm:px-10">
        <h2 className="text-3xl">What a guide budget means</h2>
        <p className="mt-2 text-muted">Guide prices are starting points. Access, grade, stone choice and the size of the planting can all change the scope. We discuss the likely cost after walking the yard.</p>
      </div>
    </aside>
    <ClosingPlate>Talk through the work with us</ClosingPlate>
  </>;
}
