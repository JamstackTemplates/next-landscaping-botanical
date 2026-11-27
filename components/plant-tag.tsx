import { type Plant, waterLabels } from '../content/plants';
import { PlantGlyph, SmallGlyph } from './art/field';
import { SiteLink } from './site-link';

const months = ['January','February','March','April','May','June','July','August','September','October','November','December'];
const availabilityLabels = { 'in-stock': 'In stock', limited: 'Limited', 'next-season': 'Next season' };

export function MonthStrip({ active, calendar = false }: { active: readonly number[]; calendar?: boolean }) {
  return <>
    <span className="sr-only">{calendar ? 'Best planting months' : 'Bloom months'}{': '}
      {active.length ? active.map(month => months[month-1]).join(', ') : 'foliage plant'}</span>
    <div className={`bloom-strip ${calendar ? 'season-calendar' : ''}`} aria-hidden="true">
      {months.map((month, i) => <span key={month} className={active.includes(i+1) ? 'in-season' : undefined}>{calendar ? month.slice(0,3).toUpperCase() : month[0]}</span>)}
    </div>
  </>;
}

export function PlantTag({ plant, compact = false }: { plant: Plant; compact?: boolean }) {
  const [min,max] = plant.heightIn;
  const dropCount = plant.water === 'very-low' ? 1 : plant.water === 'low' ? 2 : 3;
  const Heading = compact ? 'h3' : 'h2';
  const title = <Heading className={compact ? 'text-[clamp(1rem,2vw,1.7rem)]' : 'text-[clamp(1.35rem,3vw,2.3rem)]'}>{plant.common}</Heading>;
  return <article id={compact ? undefined : plant.id} className="tag text-center" data-reveal="">
    <PlantGlyph kind={plant.kind} />
    {compact ? <SiteLink href={`/plants/#${plant.id}`} className="hover:text-primary-ink">{title}</SiteLink> : title}
    <p className={`mt-1 font-display italic text-muted ${compact ? 'text-sm' : 'text-lg'}`}>{plant.latin}</p>
    {!compact && <>
      <dl className="mt-3 grid grid-cols-[1fr_auto] gap-1 border-y border-line py-2 text-left text-xs sm:text-sm">
        <div><dt className="sr-only">Sun</dt><dd className="flex items-center gap-1"><SmallGlyph kind={plant.sun} />{plant.sun === 'full' ? 'Full sun' : 'Part sun'}</dd></div>
        <div><dt className="sr-only">Height</dt><dd>{min}–{max} in</dd></div>
        <div className="flex flex-wrap items-center gap-1"><dt className="sr-only">Water need</dt><dd className="flex items-center gap-1"><span className="inline-flex text-water">{Array.from({ length: dropCount }, (_,i) => <SmallGlyph key={i} kind="drop" />)}</span>{waterLabels[plant.water]} water</dd></div>
        {plant.native && <div className="col-span-2"><dt className="sr-only">Origin</dt><dd className="flex items-center gap-1 text-leaf"><SmallGlyph kind="native" />Oregon native</dd></div>}
      </dl>
      <div className="mt-3"><p className="eyebrow mb-1 text-muted" aria-hidden="true">{plant.bloom.length ? 'Bloom' : 'Foliage'}</p><MonthStrip active={plant.bloom} /></div>
      <p className="availability-stamp eyebrow my-3" data-stock={plant.availability}>{availabilityLabels[plant.availability]}</p>
    </>}
  </article>;
}
