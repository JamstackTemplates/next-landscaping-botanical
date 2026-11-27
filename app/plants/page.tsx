import { plants } from '../../content/plants';
import { PlantFiltersPanel } from '../../components/collection-filters';
import { PageHead } from '../../components/page-head';
import { ClosingPlate, PlateHeading } from '../../components/plates';
import { MonthStrip, PlantTag } from '../../components/plant-tag';
import { pageMetadata } from '../../lib/metadata';

export const metadata = pageMetadata('/plants/', 'Browse water-wise plants for Central Oregon. Filter the studio’s high-desert palette by sun, water needs and Oregon native status.', 'Plants');

export default function PlantsPage() {
  return <>
    <PageHead>
      <PageHead.Edition>PL. III · <i>Flora Deserti</i></PageHead.Edition>
      <PageHead.Title>The plant palette</PageHead.Title>
      <PageHead.Introduction>Find grasses, flowering perennials and shrubs suited to the high desert. Use the specimen tags to tell us what you’d like to see in your own garden.</PageHead.Introduction>
    </PageHead>
    <section aria-label="Specimen collection">
      <PlantFiltersPanel emptyMessage={<p>No plants match. Try a thirstier or shadier setting.</p>}
        entries={plants.map(plant => ({
          id: plant.id, sun: plant.sun, water: plant.water, native: plant.native, plate: <PlantTag plant={plant} />,
        }))} />
    </section>
    <section className="border-y border-line bg-sunk">
      <div className="wrap section-space grid items-center gap-4 md:grid-cols-[1fr_1.1fr] lg:gap-12">
        <div>
          <PlateHeading edition="Seasonal field notes">Planting seasons in Bend</PlateHeading>
          <p className="max-w-xl text-muted">April–June and September–October are our best planting windows. Cooler days give roots time to settle before summer heat or frozen ground.</p>
        </div>
        <MonthStrip active={[4,5,6,9,10]} calendar />
      </div>
    </section>
    <ClosingPlate>Find a palette for your yard</ClosingPlate>
  </>;
}
