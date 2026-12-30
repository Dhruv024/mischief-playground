import React from 'react'

// Drawn in the same coordinate space as the actors. Props never take focus or clicks.
const paper='var(--dcf-bg)', ink='var(--dcf-ink)'
function Sprout({n}){
 const color=['#ff5949','#ffb625','#8acffb','#ff6a9d','#80d7a0'][n%5]
 return <>
  <path fill="#fff6d9" d="M-10-2Q-10-23-6-26H6Q12-5 9-2Q0 2-10-2Z"/>
  <path strokeWidth="2.5" d="M-4-15v2m8-2v2M-2-9q2 3 4 0" fill="none" stroke="#211725"/>
  <path d="M-24-24Q-21-45 0-46Q22-46 24-24Q25-19 0-20T-24-24Z" fill={color}/>
  <g fill="#fff9d6" stroke="#472b41" strokeWidth="1.4"><circle cx="-12" cy="-31" r="4.7"/><circle cx="3" cy="-39" r="3.8"/><circle cx="13" cy="-29" r="3.3"/></g>
  <path d="M-9 0Q-24-2-23-11Q-12-10-9 0M9 0Q20-14 25-9Q21-1 9 0Z" fill="#7cc84d"/>
 </>
}
function Bun(){
 return <g stroke="#26202a" strokeWidth="3">
  <path fill="#f5a044" d="M-26 4H26Q29 20 16 20H-17Q-28 19-26 4Z"/>
  <rect x="-28" y="0" width="56" height="11" rx="5.5" fill="#994536"/>
  <path fill="#ffdd38" d="M-26 1H25L18 8L5 5L-12 11Z"/>
  <path fill="#7cd658" d="M-24-7Q-35-1-27 3Q-22 5-17 1Q-13 7-4 2Q4 7 10 2Q15 6 21 1Q35 6 26-7Z"/>
  <path fill="#f95340" d="M-25-12H25V-4H-25Z"/>
  <path fill="#ffb337" d="M-27-8Q-26-26 0-25Q24-25 27-8Q27-4-27-8Z"/>
  <path d="M-14-15l3-2m8-2 2 2m11 0 3 1" strokeWidth="2.6" stroke="#fff7be"/>
 </g>
}
function Kit({name,children}){
 return <g data-prop={name} display="none">{children}</g>
}
export const StoryArt=React.memo(function StoryArt(){
 return <g className="tales" pointerEvents="none" aria-hidden="true" fill={paper} stroke={ink} strokeWidth="2.6" strokeLinejoin="round" strokeLinecap="round">
  <Kit name="sleep"><path fill="#bceaff" fillOpacity=".68" d="M0 0Q-23-4-22-18A15 15 0 1 1 6-17Z"/><path d="M-16-21q0-5 6-6" fill="none" stroke="white" strokeWidth="3.6"/></Kit>
  {[0,1,2].map(i=><Kit key={i} name={'z'+i}><path d="M-8-15L8-16L-6-1H10" strokeWidth="4" fill="none"/></Kit>)}
  <Kit name="rod">
   <path d="M0 0Q-27-102-107-124" strokeWidth="8" fill="none"/>
   <path d="M0 0Q-27-102-107-124" strokeWidth="3.6" stroke="#ffb856" fill="none"/>
   <path d="M4 10L-8-20" strokeWidth="10"/><path d="M4 10L-8-20" strokeWidth="5.4" stroke="#df7440"/>
   <circle cx="-106" cy="-124" r="4" fill="#ff7176"/>
   <circle cx="-19" cy="-13" r="12" fill="#ffcc40"/>
   <g className="spool"><path d="M-26-19l14 12" fill="none"/><circle cx="-26" cy="-19" r="3" fill={ink}/></g>
   <path d="M20 0Q8-14-5-9Q-14-5-6 5Q3 8 12 10" />
  </Kit>
  <Kit name="cord">
   <path className="stringBack" stroke={paper} strokeWidth="5" fill="none"/>
   <path className="stringInk" stroke={ink} strokeWidth="2.3" fill="none"/>
  </Kit>
  <Kit name="bobber">
   <path d="M0-5V18q0 14 10 8q4-2 2-7l-4 4" fill="none" strokeWidth="3"/>
   <path d="M0-15v7" strokeWidth="3.5"/>
   <circle r="10" fill="#ff544a"/><path d="M-10 0H10A10 10 0 0 1-10 0Z" fill="#fffbe9"/>
  </Kit>
  <Kit name="fish">
   <path className="fin" d="M-18 1Q-47-28-39-3Q-48 23-18 1Z" fill="#ff7966"/>
   <path d="M-13-10Q-11-23 4-20L13-10" fill="#ff7250"/>
   <path d="M-23 0Q-2-29 23-4L20 0L24 5Q-1 27-23 0Z" fill="#ffc142"/>
   <path d="M0-3Q-14-4-8 5L-2 3M5 13Q-1 3 2-3" fill="#ff932b" strokeWidth="1.9"/>
   <circle cx="12" cy="-4" r="4" fill="white"/><circle cx="13" cy="-4" r="1" fill={ink}/>
  </Kit>
  <Kit name="hat">
   <path d="M-15-4C-14-21 14-21 15-4Z"/><path d="M-27-2C-16-9 16-9 27-2C18 3-18 3-27-2Z"/>
   <path fill="none" strokeWidth="3.4" d="M-14.5-8C-6-11 6-11 14.5-8"/>
  </Kit>
  <Kit name="burger"><Bun/></Kit>
  <Kit name="shock">
   <path d="M-8 2L-17-34L-3-36L-2 0ZM6 2L13-25L24-20L12 6ZM-19 6L-40-10L-32-19L-15 1Z" fill="#ffcc36" strokeWidth="3"/>
  </Kit>
  <Kit name="pow"><path d="M-50 0L-24-12L-38-42L-9-24L9-48L17-19L47-28L32-3L53 10L20 14L22 40L1 24L-18 46L-21 20L-50 22L-32 7Z" fill="#ffcd36"/><path d="M-26-7L-8-5L1-25L9-3L25 4L10 9L4 21L-9 9L-27 9L-14 1Z" fill="#fff8be" stroke="none"/></Kit>
  <Kit name="heart"><path fill="#ff536f" d="M0 17Q-29-1-16-13Q-8-20 0-10Q9-21 17-11Q27 0 0 17Z"/><path stroke="white" d="M-13-6l2-3"/></Kit>
  <Kit name="patch">
   <rect x="-24" y="-8" width="48" height="16" rx="8" fill="#ffc892" stroke="#241826"/>
   <path stroke="#633b26" strokeWidth="2" d="M-17-2h1m3 4h1m24-4h1m3 4h1"/>
   <path d="M0 5L-5 0Q-6-7 0-3Q6-7 5 0Z" fill="#fe5868" stroke="#ae3c3a" strokeWidth="1.2"/>
  </Kit>
  <Kit name="hammer"><path d="M-3 2V-37H3V2Z" fill="#f0984d"/><path d="M-15-43H11L19-36H6V-30H-15Z" fill="#87c7dc"/></Kit>

  {Array.from({length:11},(_,n)=><Kit name={'bud'+n} key={n}><Sprout n={n}/></Kit>)}
  {Array.from({length:10},(_,n)=><Kit name={'spark'+n} key={n}><path d="M0-12Q1-2 10 0Q1 2 0 12Q-1 2-10 0Q-1-2 0-12Z" fill={n%3?'#ffdf38':'#fff8d2'} strokeWidth="2.1"/></Kit>)}
  {Array.from({length:8},(_,n)=><Kit name={'dust'+n} key={n}><path d="M-12 5Q-23 1-15-5Q-15-14-5-10Q4-22 9-10Q21-11 16-1Q14 7-12 5Z" strokeWidth="2"/></Kit>)}
  {Array.from({length:9},(_,n)=><Kit name={'crumb'+n} key={n}><path fill={['#ffc545','#79bc5a','#fa6549'][n%3]} strokeWidth="1.6" d="M0-4L6-1L3 5L-4 3Z"/></Kit>)}
  {[0,1].map(n=><Kit name={'speed'+n} key={n}><path d="M-28-20H-57M-34-11L-82-9M-44 0L-63 3" fill="none" stroke={paper} strokeWidth="6"/><path d="M-28-20H-57M-34-11L-82-9M-44 0L-63 3" fill="none" strokeWidth="2.3"/></Kit>)}
 </g>
})
export const storyStyles=`
 .hero .dcf-svg[data-story] .dcf-art:is(.dcf-bob,.dcf-peck,.dcf-sway){animation:none}
 .hero .dcf-svg[data-story] .dcf-glyph:hover{animation:none}
 .hero .dcf-svg[data-story] .awake{display:inline}
 .hero .dcf-svg[data-story] .lids{display:none}
 .hero .dcf-svg .dozing .awake{display:none}
 .hero .dcf-svg .dozing .lids{display:inline}
 .hero .dcf-svg .performing .dcf-shadow{display:none}
 .hero:has([data-story]) .dreams,.hero:has([data-story]) .dcf-doodles{opacity:0}
 .hero:has([data-story]) .dcf-doodle{pointer-events:none}
 .hero:has([data-story="nap"]) .hint{opacity:0;pointer-events:none}
 .hero .hint,.hero .dcf-doodles,.hero .dreams{transition:opacity .23s}
 .hero .dcf-svg[data-story] [data-actor=Boo][data-part=front] .dcf-art{animation:none}
 .hero .dcf-svg[data-arrived] .dcf-arrive{animation:none;opacity:1}
 .hero .dcf-svg [data-role=flight],.hero .dcf-svg [data-role=gasp]{display:none}
 .hero .dcf-svg .flying [data-role=flight],.hero .dcf-svg .gasp [data-role=gasp]{display:inline}
 .hero .dcf-svg .flying [data-role=folded],.hero .dcf-svg .gasp [data-role=smile],.hero .dcf-svg .bare [data-role=hat]{display:none}
 .hero .dcf-svg .flying [data-role=flight] path{stroke-width:2.3}
 .hero .dcf-svg .flying [data-role=flight] .thin{stroke-width:1.4}
 .hero .dcf-svg .story-skirt,.hero .dcf-svg .floating [data-role=peek]{display:none}
 .hero .dcf-svg .floating .story-skirt{display:inline}
 .hero .dcf-svg .performing .dcf-hopper{animation:none}
 .hero .dcf-svg .performing .dcf-art{animation:none}
 .hero .dcf-svg .performing .dcf-tail{animation-play-state:paused}
 .hero .dcf-svg .performing .dcf-art .story-blush{opacity:.75}
 .hero .dcf-svg .story-blush{opacity:0}
`
