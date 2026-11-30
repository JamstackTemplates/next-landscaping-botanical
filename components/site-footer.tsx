import type { CSSProperties } from 'react';
import { publicPhone, serviceTowns } from '../content/business';
import { hours } from '../content/hours';
import { asset } from '../lib/paths';
import { site } from '../lib/site';
import { Navigation, Wordmark } from './site-header';
import { EmailLink, HoursSummary, PhoneLink, Towns } from './studio';

// A planted border along a basalt column wall, engraved and hand-coloured to match the home hero:
// morning light (public/footer-light.webp) or garden lights at night (public/footer-dark.webp).
// The paper fades into the page above and the wall settles into the basalt band below. Decorative only.
function FooterBorder() {
  const style = {
    '--footer-light': `url("${asset('/footer-light.webp')}")`,
    '--footer-dark': `url("${asset('/footer-dark.webp')}")`,
  } as CSSProperties;
  return <div className="footer-art" style={style} aria-hidden="true" />;
}

export function SiteFooter() {
  return <footer>
    <FooterBorder />
    <div className="basalt-band py-11 sm:py-14">
      <div className="wrap">
        <div className="footer-grid">
          <div><Wordmark />{serviceTowns.length > 0 && <div className="mt-4 max-w-65"><Towns /></div>}</div>
          <div>
            <h2 className="eyebrow mb-3 text-ochre">Studio & stone yard</h2>
            <p className="text-sm"><EmailLink /></p>
            {publicPhone && <p className="mt-1 text-sm"><PhoneLink /></p>}
          </div>
          {hours.length > 0 && <div><h2 className="eyebrow mb-3 text-ochre">Office hours</h2><HoursSummary /></div>}
          <nav className="grid content-start gap-2 text-sm" aria-label="Footer"><Navigation /></nav>
        </div>
        <div className="mt-8 flex flex-wrap justify-between gap-2 border-t border-line pt-4 text-xs text-muted">
          <p>{site.name} · Fictitious studio for the Jamstacks gallery</p>
          <a href="https://jamstacks.net">Made with Jamstacks</a>
        </div>
      </div>
    </div>
  </footer>;
}
