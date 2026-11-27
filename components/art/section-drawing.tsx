import { useId, type KeyboardEvent } from 'react';
import { layers, type LayerId } from '../../content/services';
import { Aspen, BasaltColumns, EngravingPatterns, Grass, Penstemon } from './botanical';

const leaderPaths = [
  'M435 49h159l88 3h42', 'M492 166h114l82-52h36',
  'M399 218h218l71-42h36', 'M445 258h188l56-20h35',
  'M423 287h200l63 13h38', 'M407 346h230l48 16h39',
];
const hitAreas = [
  [9, 8, 712, 139], [9, 147, 712, 51], [9, 198, 712, 43],
  [9, 241, 712, 33], [9, 274, 712, 33], [9, 307, 712, 89],
];

export function SectionDrawing({ active, descriptionId, onLayer, onLayerKey }: {
  active?: LayerId | 'all';
  descriptionId?: string;
  onLayer?: (index: number) => void;
  onLayerKey?: (event: KeyboardEvent<SVGGElement>, index: number) => void;
}) {
  const id = useId();
  const drawings = [
    <>
      <path d="M19 146Q165 54 245 106t133-8q93-64 173 5l134 45M21 140Q132 71 192 87m34 2 35 9m300 11 43 16M67 145Q172 85 244 126t131-22" fill="none" opacity=".38" strokeDasharray="3 5" />
      <path d="M17 147H666M19 146v-7m45 7v-5m45 5v-5m45 5v-5m45 5v-7m45 7v-5m45 5v-5m45 5v-5m45 5v-7m45 7v-5m45 5v-5m45 5v-5m45 5v-7m45 7v-5m45 5v-5" opacity=".62" />
      {[30, 127, 183, 220, 509, 574, 642, 692].map((x,i) => <g key={x} transform={`translate(${x} 167) scale(${.57+(i%3)*.18})`}>{i%3===1 ? <Penstemon /> : <Grass />}</g>)}
      <g transform="translate(598 171) scale(.81)"><Aspen /></g>
    </>,
    <>
      <path d="M20 176 91 163 215 165 275 173 514 172 590 165 718 168 718 195 20 199Z" fill="var(--ochre)" fillOpacity=".18" />
      <path d="M20 177 91 163 215 165 275 173 514 172 590 165 718 168 718 195 20 199Z" fill={`url(#${id}-gravel)`} />
      <path d="M254 174 288 160H474L514 172 512 191H253ZM254 174H514M296 160l-14 14v17m42-31-8 14v17m35-31-3 14v17m33-31v31m28-31 4 14v17m24-31 10 14v17m20-31 13 14v17" fill={`url(#${id}-hatch)`} />
      <path d="M318 129v30m11-28v27m67-27v25m10-25v27m-96-37h107l9 11H310Zm8-5h99m-91-25h85v25h-85zm-3 4h91m-87 7h78m-52 3-3 11m44-11 2 11" fill="none" />
    </>,
    <>
      <path d="M20 199 718 195V240L548 237 413 244 304 239 117 243 20 238Z" fill="var(--ochre)" fillOpacity=".24" />
      <path d="M20 199 718 195V240L548 237 413 244 304 239 117 243 20 238Z" fill={`url(#${id}-dots)`} />
      {[74, 125, 182, 580, 628, 670].map(x => <path key={x} d="M0 0q-6 11-3 21t-10 28M-1 14q11 10 9 25m-12-14q-12 1-18 12m26-15 12 5m-18 8 6 13" transform={`translate(${x} 197)`} fill="none" opacity=".76" />)}
    </>,
    <path d="M20 238 117 243 304 239 413 244 548 237 718 240V278L610 273 495 279 311 275 161 279 20 274Z" fill={`url(#${id}-gravel)`} />,
    <>
      <path d="M20 274 161 279 311 275 495 279 610 273 718 278V311L20 311Z" fill="var(--water)" fillOpacity=".13" />
      <path className="drip-stroke" pathLength="1" d="M37 292H684Q703 291 703 278V209M100 293v-20m62 20v-20m65 20v-20m324 20v-20m67 20v-20" fill="none" stroke="var(--water)" strokeWidth="3.1" />
      {[100,162,227,290,356,421,486,551,618,667].map(x => <circle key={x} cx={x} cy="292" r="3.3" fill="var(--water)" stroke="none" />)}
    </>,
    <g transform="translate(22 310) scale(.95 .73)"><BasaltColumns pattern={id} /></g>,
  ];

  return <svg viewBox="0 0 778 408" className="section-drawing"
    role={onLayer ? 'group' : undefined} aria-label={onLayer ? 'Interactive garden cross section' : undefined} aria-hidden={!onLayer || undefined}>
    <EngravingPatterns id={id} />
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M9 25h22m-22 0v22m0 319v24h22m678 0h26m0-10v10" opacity=".52" />
      {layers.map((layer,index) => {
        const [x,y,w,h] = hitAreas[index];
        return <g key={layer.id} data-layer={layer.id}
          className={active && active !== 'all' && active !== layer.id ? 'layer-dim' : undefined}
          role={onLayer ? 'button' : undefined} tabIndex={onLayer ? 0 : undefined}
          aria-label={onLayer ? layer.name : undefined} aria-describedby={descriptionId ? `${descriptionId}-${index}` : undefined}
          onFocus={onLayer ? () => onLayer(index) : undefined}
          onMouseEnter={onLayer ? () => onLayer(index) : undefined}
          onClick={onLayer ? () => onLayer(index) : undefined} onKeyDown={onLayerKey ? event => onLayerKey(event,index) : undefined}>
          {drawings[index]}
          <>
            <path d={leaderPaths[index]} strokeWidth=".75" opacity=".8" />
            <circle cx="737" cy={52+index*62} r="13" fill="var(--basalt)" />
            <text x="737" y={56+index*62} textAnchor="middle" fill="currentColor" stroke="none" className="svg-label" fontSize="11">{String(index+1).padStart(2,'0')}</text>
          </>
          {onLayer && <rect className="layer-hit" x={x} y={y} width={w} height={h} fill="transparent" stroke="none" />}
        </g>;
      })}
    </g>
  </svg>;
}
