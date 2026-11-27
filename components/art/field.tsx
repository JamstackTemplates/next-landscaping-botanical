import { useId } from 'react';
import { business } from '../../content/business';
import type { PlantKind } from '../../content/plants';
import type { Project } from '../../content/projects';
import type { ServiceId } from '../../content/services';
import { Aspen, BasaltColumns, Bramble, EngravingPatterns, Grass, Leaf, Penstemon } from './botanical';

export function Sprig() {
  return <svg viewBox="0 0 80 44" width="70" height="38" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.25" fill="none">
      <path d="M4 37Q39 35 73 7M32 31 25 16m19 10 7 8" />
      <g transform="translate(33 30) rotate(-88) scale(.48)"><Leaf /></g>
      <g transform="translate(45 24) rotate(89) scale(.48)"><Leaf /></g>
      <g transform="translate(57 18) rotate(-16) scale(.43)"><Leaf /></g>
    </g>
  </svg>;
}

export function PlantGlyph({ kind }: { kind: PlantKind }) {
  return <svg viewBox="0 0 100 95" className="specimen-glyph" aria-hidden="true">
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      {kind === 'grass' && <g transform="translate(47 88)"><Grass /></g>}
      {kind === 'perennial' && <g transform="translate(47 88) scale(.89)"><Penstemon /></g>}
      {kind === 'tree' && <g transform="translate(29 72) rotate(-11) scale(1.27)"><Leaf /></g>}
      {(kind === 'shrub' || kind === 'groundcover') && <g transform={kind === 'shrub' ? 'translate(46 86)' : 'translate(47 73) scale(1 .62)'}>
        <path d="M0 0Q-11-44-34-52M0 0Q7-25 34-46M0 0Q5-33-4-65M3-19q-17-14-31-8m36 0q11-4 19 0" />
        {[[-29,-49,-114],[-21,-40,-78],[-6,-58,-14],[-4,-47,-69],[20,-35,-3],[30,-44,-23],[-24,-27,198],[18,-27,41]].map(([x,y,r],i) =>
          <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(.37)`}><Leaf /></g>)}
      </g>}
      <path d="M21 89h53m-61-5h6m58 0h8" opacity=".42" strokeDasharray="3 3" />
    </g>
  </svg>;
}

export function SmallGlyph({ kind }: { kind: 'full' | 'part' | 'drop' | 'native' }) {
  return <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
    <g stroke="currentColor" fill="none" strokeWidth="1.25" strokeLinecap="round">
      {(kind === 'full' || kind === 'part') && <path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l2 2m10 10 2 2m0-14-2 2M7 17l-2 2" />}
      {kind === 'full' && <circle cx="12" cy="12" r="5" />}
      {kind === 'part' && <><circle cx="12" cy="12" r="5" /><path d="M12 7a5 5 0 0 0 0 10Z" fill="currentColor" /></>}
      {kind === 'drop' && <path d="M12 3C8 9 6 11 6 15a6 6 0 0 0 12 0c0-4-2-6-6-12Zm-3 11c-1 2 0 4 2 4" />}
      {kind === 'native' && <path d="M4 20 19 5M7 17C2 8 10 4 21 3c-1 10-6 17-14 14Z" />}
    </g>
  </svg>;
}

export function ServiceIcon({ service, className }: { service: ServiceId; className?: string }) {
  return <svg viewBox="0 0 48 48" className={className ?? 'service-icon'} aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinejoin="round">
      {service === 'design' && <path d="M6 34 17 30l12 6 12-3v7l-12 3-12-6-11 4zm11-4v7m12-1v7M14 29l12-20 9 21m-13-13 9-1m-5-7V5m-3 2h6m-16 24 2-6m19 2 3 5" />}
      {service === 'paving' && <path d="M5 19 19 9h19l6 12-4 15-14 5-17-4Zm0 0 13 7 12-8 14 3M18 26l3 14m9-22 1-9m0 12 9 15M10 22l1 11 7 3m15-1 5-10M19 29l7-4m-6 8 6-4" />}
      {service === 'planting' && <path d="M17 29 5 42q9 1 18-4l3-13-9 4Zm4-1 12-17m-3-2 7-5 3 3-5 8Zm-15 24-8 7m28-1V25m0 7q-1-9-9-10 1 7 9 10Zm0 1q0-10 9-10-1 7-9 10Z" />}
      {service === 'irrigation' && <path d="M4 10h40v7H4zm17 7v7h6v-7m-3 9c-4 6-8 9-8 13a8 8 0 0 0 16 0c0-4-4-7-8-13Zm-5 12q-1 4 3 5M9 10v7m30-7v7" />}
      {service === 'transformations' && <path d="M5 36h38M7 35V14h12v10h11V12h10v23M9 31h9m-8-4h6m16-10h6m-5 4h5M5 39h38M21 34q2-8-1-16m3 12q-7-2-7-9 7 2 7 9Zm0-1q1-8 7-10-1 8-7 10Z" />}
    </g>
  </svg>;
}

export function ProcessArt({ number }: { number: number }) {
  return <svg viewBox="0 0 176 108" aria-hidden="true" className="process-art">
    <g stroke="currentColor" fill="none" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M11 86h154M25 92h28m55 0h39M13 20V9h11m129 0h11v11" opacity=".48" strokeDasharray="2 3" />
      {number === 1 && <>
        <path d="m119 18 8 8-12 66-8-11Zm-12 60 16-47M36 68l75-7m-64 8 58-6" fill="var(--ochre)" fillOpacity=".15" />
        <path d="M55 26 99 18l9 54-44 9Z" fill="var(--surface)" />
        <path d="m68 24-1-7 16-3 2 7m-24 9 33-5 7 42-33 7Zm4 8 25-4m-22 12 25-4m-23 12 16-2m-15 10 26-4" />
      </>}
      {number === 2 && <>
        <path d="M32 70 55 27l73-5 20 44-95 13Zm19 9v6l98-13-1-6M57 32l65-4 15 34-81 11-15-6Zm5 10 56-7m-61 16 65-9m-71 17 75-10M62 37l-8 31m22-34-4 32m17-34v32m15-33 4 30" fill="var(--leaf)" fillOpacity=".12" />
        <path d="m83 61 21-47 20 39m-25-28 10-1m-5-10-1-7m-4 2 8-1" strokeWidth="2" />
      </>}
      {number === 3 && <>
        <circle cx="56" cy="76" r="12" fill="var(--ochre)" fillOpacity=".17" /><circle cx="56" cy="76" r="5" />
        <path d="m30 44 23 21 65-12 13-16H30Zm25 21 2 11 69-21m-19 5 11 22h12m-13-22 30-28 18-2m-41 9 15-13h12M35 43h90m-80 5 12 12 57-10" />
        <path d="m41 36 8-12 13 1 8 13Zm29 1 8-18 14 4 7 14Zm29 0 5-9 14-4 8 13ZM47 32l9-3m22 3 11-5m18 7 8-5" fill="var(--ochre)" fillOpacity=".18" />
      </>}
      {number === 4 && <>
        <path d="M27 75 49 65h79l16 12-23 12-79-1Z" fill="var(--leaf)" fillOpacity=".16" />
        <path d="M47 83h78m-75-8 8 5m10-11 5 6m17-5 5 6m18-5 5 7M91 74V38m0 18q-16-1-22-18 14 0 22 18Zm0-7q0-14 16-21 0 15-16 21Z" />
        <path d="M27 81h23q6 0 6-6V60h22" stroke="var(--water)" strokeWidth="2" /><path d="M76 69q-6 7 0 9 6-2 0-9Z" fill="var(--water)" />
      </>}
    </g>
  </svg>;
}

export function YardVignette({ project, after }: { project: Project; after: boolean }) {
  const id = useId();
  const seed = [...project.id].reduce((total,char) => total + char.charCodeAt(0),0);
  const slope = seed % 30;
  const paving = project.services.includes('paving') || project.services.includes('transformations');
  const planting = project.services.includes('planting') || project.services.includes('transformations');
  const irrigation = project.services.includes('irrigation');
  const ground = `M14 118Q98 ${93-slope} 162 113T329 ${117+slope/3}L329 159 14 159Z`;
  return <svg viewBox="0 0 345 176" aria-hidden="true" className="yard-vignette">
    <EngravingPatterns id={id} />
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M14 24h315v135H14Zm4 4h307v127H18Z" opacity=".45" />
      <path d="M18 96q42-3 72-29t95 3q30 19 67 9t73 8M18 102q49-2 79-29t79 2" opacity=".47" strokeDasharray="3 3" />
      <path d="M20 108V68l34-26 33 26v35m-67-35h67m-52 33V77h15v22m14-22h13v16H64Zm5 0v16m-5-9h13m-62-16 39-30 38 30" opacity=".7" />
      <path d={ground} fill={after ? 'var(--leaf)' : 'var(--ochre)'} fillOpacity={after ? '.14' : '.07'} />
      <path d={ground} fill={`url(#${id}-dots)`} />
      {after ? <>
        {paving && <><path d="M110 105 264 113l47 25-176 4-68-16Z" fill="var(--surface-sunk)" /><path d="M110 105 264 113l47 25-176 4-68-16Zm-15 10 188 10m-204-3 220 10m-157-25-25 20 34 14m21-33-16 18 39 15m14-30-7 16 38 12m10-26 2 14 34 12" fill={`url(#${id}-hatch)`} /></>}
        <g transform={`translate(${planting ? 282 : 307} 109) scale(.44)`}><Aspen /></g>
        {[102, 128, 166, 209, 242, 300].map((x,i) => <g key={x} transform={`translate(${x} ${101+(i*7+seed)%23}) scale(${planting ? .32+(i%3)*.19 : .2})`}>{i%2 ? <Grass /> : <Penstemon />}</g>)}
        {irrigation && <path d="M26 143Q102 135 158 149T312 147" stroke="var(--water)" strokeWidth="2" strokeDasharray="1 5" />}
      </> : <>
        <path d="M106 109q43 29 73 25t74-3q25 0 61 20m-207-35 16 11m-32 12 29 1 13 11m122-16 11 12m-30-29 43 5" strokeWidth=".85" opacity=".72" />
        {[41,101,197,229,275,310].map((x,i) => <g key={x} transform={`translate(${x} ${122+(i*5+seed)%26}) scale(.17)`} opacity=".7"><Grass /></g>)}
        {paving && <path d="M32 128 58 108l63 5 35 22-91 4Zm48-18 9 8-13 5 14 8-4 7" fill={`url(#${id}-cross)`} />}
      </>}
      <path d="M18 18h25m-25-3v6m25-6v6m264 0h18m0-6v12m-294 138h47m235 0h12" opacity=".6" />
    </g>
  </svg>;
}

export function SurveyArt({ className }: { className?: string }) {
  const id = useId();
  return <div className={className ?? 'survey-art'} aria-hidden="true">
    <svg viewBox="0 0 445 211" className="survey-drawing">
      <EngravingPatterns id={id} />
      <g stroke="currentColor" strokeWidth="1.25" fill="none" strokeLinejoin="round">
        <path d="M12 17H430V195H12ZM18 23H424V189H18Z" opacity=".44" />
        <path d="M28 139Q116 106 168 117t131-12l112-8M28 157q68-29 155-26m70-8 152-15" strokeDasharray="3 4" opacity=".54" />
        <path d="M31 175h372l-33-46q-29 21-65 24T192 156l-92-12Z" fill={`url(#${id}-dots)`} />
        {[[87,108,1],[159,94,.82],[237,81,.69]].map(([x,y,s]) => <path key={x} d="M0 54V0l5-5 5 5v52l-6 10ZM0 0h10m-7 4v41m2 8v-35" transform={`translate(${x} ${y}) scale(${s})`} fill="var(--ochre)" fillOpacity=".24" />)}
        <path d="M35 134 94 117 164 102 240 87q28-8 39 15t42 37q37 16 75-12" stroke="var(--primary)" strokeWidth="2" />
        <path d="M38 51h31m-31 7h17m-17 7h12m349 101h-23m12-9v18" opacity=".63" />
      </g>
    </svg>
    <Bramble className="survey-bramble" />
  </div>;
}

type MapPoint = readonly [number, number, number, number];
const townPoints: Record<string, MapPoint> = {
  Bend: [256,149,9,3], Redmond: [331,58,10,4], Sisters: [126,64,-51,1],
  Tumalo: [218,102,-57,0], Sunriver: [216,198,-68,4], 'La Pine': [248,241,12,4],
};

export function ServiceMap() {
  const id = useId();
  return <svg viewBox="0 0 430 275" className="service-map" role="img" aria-label={`Schematic showing the Deschutes River, Pilot Butte and the Central Oregon service area: ${business.serviceArea.join(', ')}`}>
    <EngravingPatterns id={id} />
    <g fill="none" stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M10 13h410v250H10ZM16 19h398v238H16Z" opacity=".5" />
      <path d="M57 210c-31-29 6-81 32-82s52 11 57 30-28 64-49 68-28-1-40-16Zm13-8c-17-20 1-52 23-53s37 13 30 27-29 37-42 30Z" fill={`url(#${id}-hatch)`} opacity=".5" />
      <path d="M278 251q-20-18-44-15t-15-28q5-15-12-23t-9-28q5-10 31-9t8-26q-12-11 2-18 17-9 30-6t25-32q7-18-3-38" stroke="var(--water)" strokeWidth="3" />
      <path d="M128 64q61 11 89 38l39 47-40 49 32 43m8-92 75-91M220 102l111-44" strokeDasharray="3 4" opacity=".67" />
      <path d="M292 143q14-14 23 1-7 13-23-1Zm-7-1q21-25 36 2-12 21-36-2Zm-11 1q31-38 56 1-18 33-56-1Z" fill={`url(#${id}-dots)`} />
      <path d="M51 80V40m0 2-6 17 6-4 6 4Zm-12 23h24M335 230h58m-58-4v8m29-8v8m29-8v8" />
      <g className="svg-label" fill="currentColor" stroke="none" fontSize="10">
        <text x="47" y="35">N</text><text x="295" y="172">PILOT BUTTE</text>
        <text x="172" y="37" fill="var(--water)">DESCHUTES R.</text>
        {business.serviceArea.map(town => {
          const point = townPoints[town];
          if (!point) return null;
          const [x,y,dx,dy] = point;
          return <g key={town}><circle cx={x} cy={y} r="3.2" fill="var(--primary)" /><text x={x+dx} y={y+dy}>{town.toUpperCase()}</text></g>;
        })}
      </g>
    </g>
  </svg>;
}

export function BasaltEdge() {
  const id = useId();
  return <svg viewBox="0 0 810 31" preserveAspectRatio="none" className="basalt-edge" aria-hidden="true">
    <EngravingPatterns id={id} />
    <g stroke="currentColor" strokeWidth="1.25" className="opacity-40" transform="translate(0 0) scale(1.04 .35)"><BasaltColumns pattern={id} count={15} /></g>
  </svg>;
}
