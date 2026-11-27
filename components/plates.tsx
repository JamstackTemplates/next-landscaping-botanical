import type { CSSProperties, ReactNode } from 'react';
import { business } from '../content/business';
import { ProcessArt, Sprig } from './art/field';
import { processSteps } from '../content/process';
import { SiteLink } from './site-link';
import { EmailLink } from './studio';
import { asset } from '../lib/paths';

type Children = { children: ReactNode };

function HeroSection({ children }: Children) {
  return <section className="hero" aria-labelledby="hero-title">
    <div className="wrap hero-grid">
      <figure className="hero-plate">
        <HeroImage />
        <figcaption className="hero-plate-caption"><span className="eyebrow">Fig. A</span><em>Hortus Basalticus</em></figcaption>
      </figure>
      <div className="hero-copy">{children}</div>
    </div>
    <span className="hero-margin eyebrow hidden lg:inline" aria-hidden="true">Deschutes County · Oregon</span>
  </section>;
}

// The home page plate: a hand-coloured engraving of a terraced basalt garden beneath Pilot Butte and the
// Three Sisters, in morning light (public/hero-light.webp) or by moon and path lights (public/hero-dark.webp).
// `.hero-art` in app/tailwind.input.css picks the image for the active theme, so only one is downloaded.
function HeroImage() {
  const style = {
    '--hero-light': `url("${asset('/hero-light.webp')}")`,
    '--hero-dark': `url("${asset('/hero-dark.webp')}")`,
  } as CSSProperties;
  return <div className="hero-art" style={style} role="img"
    aria-label="Hand-coloured engraving of a high desert garden: basalt terraces, a flagstone path, aspens and flowering natives beneath Pilot Butte and the Three Sisters" />;
}

export const Hero = Object.assign(HeroSection, {
  Edition: function Edition({ children }: Children) { return <p className="eyebrow hero-kicker">{children}</p>; },
  Heading: function Heading({ children }: Children) { return <h1 id="hero-title">{children}</h1>; },
  Introduction: function Introduction({ children }: Children) { return <p className="hero-intro">{children}</p>; },
  Actions: function Actions({ children }: Children) { return <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-3 sm:mt-8">{children}</div>; },
});

export function VisitLink() {
  return <SiteLink href="/contact/" className="button">{business.enquiries.title}</SiteLink>;
}

export function PlateHeading({ children, edition }: Children & { edition?: ReactNode }) {
  return <div className="mb-7 sm:mb-10">
    {edition && <p className="eyebrow section-kicker">{edition}</p>}
    <h2 className="section-title">{children}</h2>
  </div>;
}

export function ClosingPlate({ children }: Children) {
  return <section className="wrap section-space">
    <div className="paper-plate mx-auto max-w-3xl px-5 py-8 text-center sm:px-12 sm:py-12">
      <div className="sprig-rule" aria-hidden="true"><Sprig /></div>
      <h2 className="section-title mt-4">{children}</h2>
      <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 gap-y-3">
        <VisitLink /><EmailLink />
      </div>
    </div>
  </section>;
}

export function ProcessStations({ vertical = false }: { vertical?: boolean }) {
  const numerals = ['I', 'II', 'III', 'IV'];
  return <ol className={vertical ? 'process-vertical' : 'process-grid'}>
    {processSteps.map(step => <li className="process-step" key={step.id} data-reveal="">
      <span className="station-number" aria-hidden="true">{numerals[step.number - 1]}</span>
      <ProcessArt number={step.number} />
      <div className="process-copy">
        <h3 className="mt-1 text-3xl">{step.title}</h3>
        <p className="measurement mt-2 text-primary-ink">{step.duration}</p>
        <p className="mt-2 text-sm text-muted sm:text-base">{step.summary}</p>
      </div>
    </li>)}
  </ol>;
}
