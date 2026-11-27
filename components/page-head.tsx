import type { ReactNode } from 'react';
import { Bramble } from './art/botanical';

type Children = { children: ReactNode };

function PlateHead({ children, art }: Children & { art?: ReactNode }) {
  return <header className="inner-head">
    <div className="wrap relative py-12 sm:pt-18 sm:pb-14 lg:pt-22 lg:pb-17">
      <div className="inner-art" aria-hidden="true">{art ?? <Bramble />}</div>
      {children}
    </div>
  </header>;
}

export const PageHead = Object.assign(PlateHead, {
  Edition: function Edition({ children }: Children) {
    return <p className="eyebrow section-kicker">{children}</p>;
  },
  Title: function Title({ children }: Children) {
    return <h1 className="mt-4 max-w-[18ch]">{children}</h1>;
  },
  Introduction: function Introduction({ children }: Children) {
    return <p className="mt-3 max-w-[42rem] text-base text-muted sm:mt-5 sm:text-lg">{children}</p>;
  },
});
