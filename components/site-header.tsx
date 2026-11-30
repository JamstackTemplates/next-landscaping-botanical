import { DarkModeToggle } from 'jamstacks';
import { enquiries } from '../content/business';
import { site } from '../lib/site';
import { WordmarkSeal } from './art/botanical';
import { MobileNav } from './mobile-nav';
import { SiteLink } from './site-link';

const pages = [
  { href: '/projects/', label: 'Projects', number: 'I' },
  { href: '/services/', label: 'Services', number: 'II' },
  { href: '/plants/', label: 'Plants', number: 'III' },
  { href: '/contact/', label: 'Contact', number: 'IV' },
];

export function Wordmark() {
  const suffix = site.name.match(/\s+(Landscapes)$/i);
  const displayName = suffix ? site.name.slice(0, suffix.index) : site.name;
  const [first, ...rest] = displayName.split(' & ');
  return <SiteLink href="/" className="wordmark" aria-label={`${site.name} home`}>
    <WordmarkSeal />
    <span aria-hidden="true">
      <span className="wordmark-name">{first}{rest.length > 0 && <> <i>&amp;</i> {rest.join(' & ')}</>}</span>
      {suffix && <span className="eyebrow wordmark-label">{suffix[1]}</span>}
    </span>
  </SiteLink>;
}

export function Navigation({ numbered = false }: { numbered?: boolean }) {
  return pages.map(({ href, label, number }) =>
    <SiteLink key={href} href={href} markCurrent="page">
      {numbered && <span aria-hidden="true">{number}</span>}{label}
    </SiteLink>);
}

export function SiteHeader() {
  return <header className="site-header">
    <div className="wrap flex min-h-[4.45rem] items-center justify-between gap-2 py-2 md:min-h-[5.1rem] lg:gap-8">
      <Wordmark />
      <nav aria-label="Main" className="main-nav eyebrow hidden items-center gap-5 lg:flex xl:gap-8">
        <Navigation numbered />
      </nav>
      <div className="flex shrink-0 items-center gap-2 sm:gap-4">
        <div className="theme-control hidden lg:block"><DarkModeToggle /></div>
        <SiteLink href="/contact/" className="button header-cta">{enquiries.title}</SiteLink>
        <MobileNav>
          <nav aria-label="Main" className="main-nav eyebrow grid pb-2"><Navigation numbered /></nav>
          <div className="theme-control flex items-center justify-between gap-4 border-t border-line pt-3">
            <span className="eyebrow">Appearance</span><DarkModeToggle />
          </div>
        </MobileNav>
      </div>
    </div>
  </header>;
}
