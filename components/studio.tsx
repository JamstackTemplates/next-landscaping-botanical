import { emailHref, mapAddress, phoneHref, publicEmail, publicPhone, serviceTowns, studioAddress } from '../content/business';
import { hours } from '../content/hours';
import { displayClock } from '../lib/hours';
import { mapDirectionsUrl } from '../lib/maps';
import { OpenBadge } from './open-badge';
import { TimeZoneNote } from './time-zone-note';

export function EmailLink({ className = 'text-link' }: { className?: string }) {
  return <a className={`${className} wrap-anywhere`} href={emailHref}>{publicEmail}</a>;
}

export function PhoneLink({ className = 'text-link' }: { className?: string }) {
  return <a className={className} href={phoneHref}>{publicPhone}</a>;
}

export function StudioAddress() {
  if (!studioAddress) return null;
  const { streetAddress, addressLocality, addressRegion, postalCode, addressCountry } = studioAddress;
  const regionAndPostcode = [addressRegion, postalCode].filter(Boolean).join(' ');
  const addressLine = [streetAddress, addressLocality, regionAndPostcode, addressCountry].filter(Boolean).join(', ');
  return <>
    <address className="mt-1 not-italic">{addressLine}</address>
    <p className="mt-1 text-sm text-muted">Near the foot of Pilot Butte. Stone yard visits are by appointment.</p>
    <a className="text-link mt-2 inline-block text-sm" href={mapDirectionsUrl(mapAddress)}>Directions to the studio</a>
  </>;
}

export function Towns() {
  return <ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm">
    {serviceTowns.map((town, index) =>
      <li key={town}>{index > 0 && <span aria-hidden="true" className="mr-2 text-muted">·</span>}{town}</li>)}
  </ul>;
}

function timeRange(opens: string, closes: string) {
  return `${displayClock(opens)} – ${displayClock(closes)}`;
}

export function HoursLedger() {
  return <>
    <table className="hours-table mt-4">
      <caption className="sr-only">Office hours for the phone and stone yard</caption>
      <tbody>
        {hours.map(({ day, opens, closes }) => <tr key={day}>
          <th scope="row">{day}</th>
          <td>{opens && closes ? timeRange(opens, closes) : 'Closed'}</td>
        </tr>)}
      </tbody>
    </table>
    <div className="mt-3"><OpenBadge hours={hours} /></div>
    <TimeZoneNote />
  </>;
}

export function HoursSummary() {
  const groups: { days: string[]; range: string }[] = [];
  for (const { day, opens, closes } of hours) {
    const range = opens && closes ? timeRange(opens, closes) : 'Closed';
    const last = groups.at(-1);
    if (last?.range === range) last.days.push(day);
    else groups.push({ days: [day], range });
  }
  return <>
    <ul className="space-y-1 text-sm">
      {groups.map(({ days, range }) => <li key={days[0]}>
        {days.length > 1 ? `${days[0].slice(0,3)}–${days.at(-1)!.slice(0,3)}` : days[0].slice(0,3)} · {range}
      </li>)}
    </ul>
    <div className="mt-3"><OpenBadge hours={hours} /></div>
    <TimeZoneNote />
  </>;
}
