import type { Project } from '../data/projects'

export function ProjectArt({ art }: { art: Project['art'] }) {
  const colors = { evidence: '#FF4545', agent: '#FF2020', drone: '#E50914', rag: '#FF4545', meeting: '#FF2020', box: '#E50914', testing: '#FF4545' }
  const color = colors[art]
  return <svg className="project-art" viewBox="0 0 360 170" role="img" aria-label={art + ' abstract illustration'} style={{ color }}>
    <defs><pattern id={'grid-' + art} width="22" height="22" patternUnits="userSpaceOnUse"><path d="M22 0H0V22" fill="none" stroke="currentColor" strokeOpacity=".13" /></pattern><radialGradient id={'glow-' + art}><stop stopColor="currentColor" stopOpacity=".23" /><stop offset="1" stopColor="currentColor" stopOpacity="0" /></radialGradient></defs>
    <rect width="360" height="170" fill="#101010" /><rect width="360" height="170" fill={'url(#grid-' + art + ')'} /><ellipse cx="180" cy="83" rx="150" ry="85" fill={'url(#glow-' + art + ')'} />
    <g stroke="currentColor" strokeWidth="1.6" fill="none" strokeLinejoin="round">
      {(art === 'evidence' || art === 'rag') && <>
        {[0,1,2].map(i => <g key={i} transform={`translate(${105+i*35} ${43+i*9})`}><rect width="58" height="72" rx="6" fill="#1B1B1B" /><path d="M12 19H46M12 30H39M12 41H45M12 52H31" opacity=".7" /></g>)}
        <circle cx="241" cy="112" r="15" fill="#151515" /><path d="m252 123 13 13" strokeWidth="4" />
      </>}
      {art === 'agent' && <>
        <path d="M180 40 217 61 217 102 180 124 143 102 143 61Z M180 40V81L217 102 M143 61 180 81 217 61 M180 81V124" fill="#1B1B1B" />
        <path d="M143 82 105 62M143 102 104 124M217 82 255 62M217 102 256 124" strokeDasharray="4 4" />
        {[ [100,59],[100,126],[260,59],[260,126] ].map(([x,y]) => <circle key={x+','+y} cx={x} cy={y} r="9" fill="#1B1B1B" />)}
      </>}
      {art === 'drone' && <>
        <path d="M78 130 135 103 160 111 206 75 241 83 280 42" strokeDasharray="5 5" strokeWidth="2.5" />
        {[ [119,80],[211,111],[253,61] ].map(([x,y]) => <g key={x} transform={`translate(${x} ${y})`}><path d="m-12 0 12 -8 12 8 -12 8z M-12 0v12l12 8 12-8V0M0 8v12" fill="#1B1B1B" /></g>)}
        <g transform="translate(172 62)"><path d="M-20 -12 20 12M20 -12 -20 12" strokeWidth="4" />{[[-20,-12],[20,-12],[-20,12],[20,12]].map(([x,y]) => <ellipse key={x+','+y} cx={x} cy={y} rx="10" ry="4" fill="#151515" />)}<path d="M-10 0 0-7 10 0 0 7Z" fill="#E50914" /></g>
      </>}
      {art === 'meeting' && <><rect x="97" y="47" width="166" height="76" rx="12" fill="#1B1B1B" /><path d="M111 85h14l5-17 8 34 9-45 9 54 9-36 8 18 9-25 8 34 8-18h43" strokeWidth="2.5" /></>}
      {art === 'box' && <><path d="m180 37 48 25v49l-48 25-48-25V62Z M132 62l48 26 48-26M180 88v48" fill="#1B1B1B" /><circle cx="180" cy="63" r="9" /></>}
      {art === 'testing' && <><rect x="98" y="41" width="164" height="91" rx="9" fill="#1B1B1B" /><path d="M98 60h164M114 50h3m5 0h3m5 0h3M117 78l8 8-8 8m18 0h27M117 108h68" /><path d="m211 91 10 10 22-25" strokeWidth="3" /></>}
    </g>
  </svg>
}
