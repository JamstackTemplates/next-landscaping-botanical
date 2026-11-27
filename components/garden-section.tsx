'use client';

import { useEffect, useId, useRef, useState, type KeyboardEvent, type ReactNode } from 'react';
import { guidePrice, layers, layerServices, serviceById } from '../content/services';
import { BasaltEdge } from './art/field';
import { SectionDrawing } from './art/section-drawing';
import { SiteLink } from './site-link';

const keys = [...layers, { id: 'all', name: 'The whole yard' }] as const;
const wholeYard = keys.length - 1;
const serviceFor = (id: typeof keys[number]['id']) => serviceById[id === 'all' ? 'transformations' : layerServices[id]];

export function GardenSection({ children }: { children: ReactNode }) {
  const id = useId();
  const [interactive, setInteractive] = useState(false);
  const [index, setIndex] = useState(wholeYard);
  const figureRef = useRef<HTMLDivElement>(null);
  const keysRef = useRef<HTMLDivElement>(null);
  const current = keys[index];
  const service = serviceFor(current.id);
  useEffect(() => setInteractive(true), []);

  function onKey(event: KeyboardEvent<HTMLElement | SVGGElement>, from: number, drawing = false) {
    const count = drawing ? layers.length : keys.length;
    let next: number;
    switch (event.key) {
      case 'ArrowRight': case 'ArrowDown': next = (from + 1) % count; break;
      case 'ArrowLeft': case 'ArrowUp': next = (from - 1 + count) % count; break;
      case 'Home': next = 0; break;
      case 'End': next = count - 1; break;
      case 'Enter': case ' ':
        if (drawing) {
          event.preventDefault();
          setIndex(from);
        }
        return;
      default: return;
    }
    event.preventDefault();
    const targets = drawing ? figureRef.current?.querySelectorAll<SVGGElement>('[role="button"]')
      : keysRef.current?.querySelectorAll<HTMLButtonElement>('button');
    targets?.[next]?.focus();
  }

  return <section className="garden-section basalt-band section-space" aria-labelledby={`${id}-heading`}>
    <BasaltEdge />
    <div className="wrap">
      <p className="eyebrow section-kicker">Section A–A · Garden construction</p>
      <h2 className="section-title mb-6 sm:mb-10" id={`${id}-heading`}>{children}</h2>
      <div className="garden-grid">
        <figure>
          <div ref={figureRef}>
            <SectionDrawing active={current.id}
              onLayer={interactive ? setIndex : undefined}
              descriptionId={interactive ? `${id}-description` : undefined}
              onLayerKey={interactive ? (event, from) => onKey(event, from, true) : undefined} />
          </div>
          <figcaption className="measurement mt-3">Garden section · <i className="font-display text-base normal-case tracking-normal">Sectio horti</i> · schematic</figcaption>
        </figure>
        <div className="garden-controls">
          <div className="garden-key" ref={keysRef}>
            {keys.map(({ id: key, name }, i) => {
              const linked = serviceFor(key);
              const label = <>
                <span className="eyebrow layer-number" aria-hidden="true">{i === wholeYard ? 'All' : String(i + 1).padStart(2, '0')}</span>
                <span className="text-sm font-medium">{name}</span>
                <span className="layer-service" aria-hidden={interactive || undefined}>{linked.name}</span>
              </>;
              return interactive ? <button key={key} type="button" className="layer-key" data-active={index === i}
                aria-pressed={index === i} aria-describedby={`${id}-description-${i}`}
                onFocus={() => setIndex(i)} onMouseEnter={() => setIndex(i)} onClick={() => setIndex(i)} onKeyDown={event => onKey(event, i)}>{label}</button>
                : <SiteLink key={key} href={`/services/#${linked.id}`} className="layer-key">{label}</SiteLink>;
            })}
          </div>
          {keys.map(({ id: key }, i) => {
            const linked = serviceFor(key);
            return <span key={key} id={`${id}-description-${i}`} hidden>{linked.name}. {guidePrice(linked)}.</span>;
          })}
          {interactive && <div className="layer-caption">
            <p className="font-display text-[1.7rem] leading-tight">{service.name}</p>
            <p className="eyebrow mt-1 text-ochre">{guidePrice(service)}</p>
            <SiteLink href={`/services/#${service.id}`} className="text-link mt-2 inline-block text-sm">View {service.name.toLowerCase()}</SiteLink>
          </div>}
        </div>
      </div>
    </div>
    <BasaltEdge />
  </section>;
}
