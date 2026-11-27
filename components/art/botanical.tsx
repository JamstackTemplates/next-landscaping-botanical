
export function Leaf({ colour = 'var(--leaf)' }: { colour?: string }) {
  const outline = 'M0 0Q5-6 9-9L11-14 16-16 19-21 24-22 29-27Q36-28 43-36Q42-28 39-25L40-22 35-17 36-14 30-11 29-7 22-6 20-3Q9-5 0 0Z';
  return <>
    <path d={outline} fill={colour} opacity=".29" stroke="none" transform="translate(2 1)" />
    <path d={outline} fill="none" />
    <path d="M0 0Q22-13 40-32M9-5L12-12M13-7L20-6M16-10L19-17M20-13L28-12M23-16L26-23M27-20L34-19M33-25L35-29" fill="none" strokeWidth=".8" />
  </>;
}

export function Grass() {
  return <g fill="none">
    <path d="M0 0Q-1-47-21-67Q-9-45-4 0M0 0Q4-40 24-59Q16-38 4 0M-1 0Q-15-34-30-40Q-19-28-9 0M8 0Q18-29 32-34Q19-20 14 0M1 0Q5-43 2-75M1 0Q1-51-9-59" />
    <path d="M2-75q8-8 20-5m-19 7q10-8 19-5m-18 7q11-7 16-5M-9-59q-8-7-19-4m18 7q-11-7-18-5M24-59q8-5 14-2m-14 4 12-2" stroke="var(--ochre)" />
  </g>;
}

export function Penstemon() {
  return <g>
    <path d="M0 0Q9-31 1-91M1-5Q-7-20-19-25Q-17-16 1-5M5-16Q16-31 23-28Q20-20 5-16M5-35Q-9-39-15-48Q-7-46 5-35M5-48Q12-58 20-58Q16-51 5-48" fill="var(--leaf)" fillOpacity=".25" />
    {[[-3, -88], [7, -80], [-8, -72], [8, -64], [-7, -55]].map(([x, y], i) =>
      <path key={y} d="M0 0q6-9 15-6l4 4-3 3-3-2-2 3Q5 4 0 0Z" transform={`translate(${x} ${y}) scale(${i % 2 ? 1 : -1} 1)`} fill="var(--primary)" fillOpacity=".45" />)}
  </g>;
}

export function Aspen() {
  return <g>
    <path d="M0 0Q-4-70 2-155M5 0Q3-67 4-125M2-47-36-85m39 17 36-43m-36 19-20-47m21 22 22-35M0-21l-3-1m3-24-3-1m5-50 3 1M1-112l-3-1" fill="none" />
    {[[2,-154,0],[-12,-137,-90],[24,-147,7],[-32,-83,-105],[-31,-103,-63],[-12,-108,-80],[23,-123,0],[40,-109,12],[28,-92,27],[-44,-73,-100],[46,-88,9],[4,-134,-50],[-16,-93,4],[5,-113,5],[28,-71,30]].map(([x,y,r], i) =>
      <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(.49)`}>
        <path d="M0 0Q-19-16-7-29Q9-33 24-41Q21-12 12-5Z" fill="var(--leaf)" fillOpacity=".27" />
        <path d="M0 0L22-36M5-10-5-19m16 0 8-2m-5-5-3-7" fill="none" strokeWidth="1.6" />
      </g>)}
  </g>;
}

export function Bramble({ className }: { className?: string }) {
  return <svg viewBox="0 0 490 265" className={className} aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.25" strokeLinejoin="round">
      <path d="M486 14C371 3 261 25 184 102S73 224 6 247M485 17C355 9 256 33 186 105S73 230 6 249M358 23l-15 21 4-18m-68 12-13 24 2-19m-73 53 1 19-8-12m-60 68-4 16-4-10M411 13Q363 60 337 83M318 35Q285 18 252 19m-28 49q-24-19-64-14m37 43q-4 40-38 58m-45 24q-33-12-60 3m22 31q7 10 26 21" fill="none" />
      {[[408,15,-44,1.32],[379,19,152,1.29],[350,25,16,1.42],[316,36,-58,1.43],[269,53,164,1.42],[243,65,-38,1.22],[206,87,30,1.52],[162,122,157,1.41],[148,135,13,1.22],[110,184,146,1.12],[86,203,13,.96],[50,183,196,.85],[90,232,44,.86],[252,19,180,.98]].map(([x,y,r,s], i) =>
        <g key={i} transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}><Leaf /></g>)}
      {[0,72,144,216,288].map(angle => <path key={angle} d="M160 54C135 54 137 39 151 39Q158 41 160 54Z" transform={`rotate(${angle} 160 54)`} fill="var(--primary)" fillOpacity=".24" />)}
      <circle cx="160" cy="54" r="4" fill="var(--ochre)" />
      <g transform="translate(329 78)">
        <path d="m9 2-9 10-8-2 5 6-8 5 14-4 10 5-4-7 5-5-10 1Z" fill="var(--leaf)" fillOpacity=".45" />
        {[[0,16],[7,18],[-5,22],[3,24],[11,25],[-3,29],[5,31],[10,34],[2,37]].map(([x,y]) => <g key={y}><circle cx={x} cy={y} r="5.4" fill="var(--primary)" fillOpacity=".7" /><path d={`M${x-2} ${y-1}l2-2`} stroke="var(--bg)" strokeWidth=".9" /></g>)}
      </g>
    </g>
  </svg>;
}

export function WordmarkSeal() {
  return <svg viewBox="0 0 46 46" width="40" height="40" aria-hidden="true">
    <g stroke="currentColor" strokeWidth="1.25" fill="none"><path d="M23 2 42 13V34L23 44 4 34V13Z M23 6 38 15V31L23 40 8 32V15Z" />
      <g transform="translate(12 33) scale(.56)"><Leaf colour="var(--primary)" /></g>
    </g>
  </svg>;
}

export function EngravingPatterns({ id }: { id: string }) {
  return <defs>
    <pattern id={`${id}-hatch`} width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(26)"><path d="M0 0V5" stroke="currentColor" strokeWidth=".7" opacity=".42" /></pattern>
    <pattern id={`${id}-cross`} width="8" height="8" patternUnits="userSpaceOnUse"><path d="M-2 2l8 8m0-8 4 4M0 8l8-8" stroke="currentColor" strokeWidth=".65" opacity=".42" /></pattern>
    <pattern id={`${id}-dots`} width="19" height="15" patternUnits="userSpaceOnUse"><path d="M2 2h.5m8 5h.6m2-5h.4m2 10h.5m-13-3h.6m2 4h.4" stroke="currentColor" strokeLinecap="round" opacity=".59" /></pattern>
    <pattern id={`${id}-gravel`} width="27" height="15" patternUnits="userSpaceOnUse"><path d="m1 6 3-3 4 3-3 3Zm11-2 2-2 3 2-3 2Zm6 8 4-4 4 1-1 3Zm-7 1 2-3 3 3Z" stroke="currentColor" strokeWidth=".65" fill="none" opacity=".56" /></pattern>
  </defs>;
}

export function BasaltColumns({ pattern, count = 14 }: { pattern: string; count?: number }) {
  return <g>
    {Array.from({ length: count }, (_, i) => {
      const y = (i * 23 % 19) - 9;
      return <g key={i} transform={`translate(${i * 52} ${y})`}>
        <path d="M0 10 15 1 42 0 57 11 51 34 24 40 3 29Z" fill="var(--ochre)" fillOpacity=".14" />
        <path d="M3 29 24 40 24 109 2 101ZM24 40 51 34 52 101 24 109Z" fill={`url(#${pattern}-hatch)`} />
        <path d="M53 24 51 34 52 101 59 88 57 11Z" fill={`url(#${pattern}-cross)`} />
        <path d="M8 17 19 9 37 8 46 15M29 46l13-3m-12 8 17-4m-30 2-9-5m8 9-7-3m21 35 14-4m-14 8 9-3" strokeWidth=".65" opacity=".65" fill="none" />
      </g>;
    })}
  </g>;
}
