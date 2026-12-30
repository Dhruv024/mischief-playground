import React from 'react'
import {ART,DEFAULT_CREW,DoodleIcon} from './doodle-crew-footer'

const ink='#201924',gold='#ffdc4c',red='#ff5b43',pink='#ff89ac'
function Mascot({kind}){
 const a=ART[kind],{l,r,t,b}=a.box
 return <svg viewBox={[l-5,t-5,r-l+10,b-t+10].join(' ')}><g className="dcf-art">
 {a.body('url(#stripes)')}
 {a.eyes.map(({x,y,r,pupil},j)=><g key={j}>{!!r&&<circle cx={x} cy={y} r={r}/>}<circle className="k" cx={x} cy={y} r={pupil}/><circle className="dcf-glint" cx={x+1} cy={y-1} r={pupil*.32}/></g>)}
 {a.front?.('url(#stripes)')}
 </g></svg>
}
// Face anchors in the original crew illustrations.
const mouths={
 yeti:[0,-68,1.35],bird:[23,-26,.58],mushroom:[0,-10,.49],
 kid:[0,-49,.66],ghost:[0,-31,.78],cat:[0,-62,.72]
}
function Runner({kind}){
 const a=ART[kind],{l,r,t,b}=a.box
 const [mx,my,k]=mouths[kind]
 const [left,right]=a.eyes
 const size=Math.max(b-t,r-l)+10
 const minX=(r+l-size)/2
 const step=kind==='mushroom'
 return <svg viewBox={[minX,t-5,size,size].join(' ')} aria-hidden="true">
  <g className="dcf-art">
   {step&&[-1,1].map(dir=><g key={dir} transform={'translate('+dir*5+' -2) scale('+k+')'}>
     <path className={dir<0?'dxFootA':'dxFootB'} d="M-3-4Q-8 1-6 6Q3 10 7 5Q7 0 3-4" />
   </g>)}
   {a.body('url(#stripes)',true)}
   {a.eyes.map(({x,y,r,pupil},j)=><g key={j}>
    <g className={j===0?'dxBlink':''}>
     {!!r&&<circle cx={x} cy={y} r={r}/>}
     <circle className="k" cx={x} cy={y} r={pupil}/>
     <circle className="dcf-glint" cx={x+.36*pupil} cy={y-.38*pupil} r={pupil*.34}/>
    </g>
    {j===0&&<path className="dxWink" fill="none" d={'M'+(x-5*k)+' '+(y-3*k)+' l'+10*k+' '+3*k+' -'+10*k+' '+3*k}/>}
   </g>)}
   {a.front?.('url(#stripes)')}
   <g stroke="none" fill="#ff8b8b" opacity=".86">
    <ellipse cx={left.x-4*k} cy={left.y+(left.r||left.pupil)+4*k} rx={4*k} ry={2.2*k}/>
    {right&&<ellipse cx={right.x+4*k} cy={right.y+(right.r||right.pupil)+4*k} rx={4*k} ry={2.2*k}/>}
   </g>
   <g transform={'translate('+mx+' '+my+') scale('+k+')'}>
    <g className="dxTongue" strokeWidth="2">
     <path fill="#231b28" d="M-7 -1Q0 2 7 -2Q6 5 0 5Q-6 5-7-1Z"/>
     <path fill="#ff6680" d="M-4 2Q0 0 5 1Q8 10 2 10Q-3 11-4 2Z"/>
     <path className="n" d="M1 2l.7 3" strokeWidth="1.4"/>
    </g>
   </g>
  </g>
 </svg>
}
const smile=<g stroke={ink} strokeWidth="3.4"><path d="M40 49v4m20-4v4M46 56q4 6 8 0" fill="none"/><path d="M33 57h4m26 0h4" stroke={pink}/></g>
const props={
 boo:<><path fill="white" d="M17 58Q6 58 3 44q-2-10 10-7l5 5C18-3 80-5 82 42q16-15 15 1-1 12-14 16L94 84Q83 93 73 82 62 96 51 84 38 99 27 82 15 94 7 87Z"/><path fill="none" d="M27 36l12 4-12 4m47-8-12 4 12 4"/><path d="M32 51q18 5 36 0-2 35-26 21-7-6-10-21Z" fill={ink}/><path d="M39 65q11-8 23 1-11 16-23-1" stroke="none" fill={pink}/><path d="M22 50h5m46 0h5" stroke={pink} strokeWidth="5"/></>,
 ufo:<><path fill="#a4eefa" d="M21 59Q20 12 51 13 82 14 79 59Z"/><path d="M30 36q3-11 13-14" fill="none" stroke="white" strokeWidth="5"/><g transform="translate(0 -8)">{smile}</g><ellipse cx="50" cy="65" rx="36" ry="13" fill={pink}/><path fill="#b593ff" d="M3 59q0-12 47-10 46 0 47 12-7 14-50 10Q4 71 3 59Z"/>{[17,39,61,83].map(x=><circle key={x} cx={x} cy="60" r="4" fill={gold}/>)}</>,
 drop:<><path d="M49 5C117 88 52 101 31 88 0 69 25 39 49 5Z" fill={ink}/><path d="M30 54q2-9 10-17" stroke="white" strokeWidth="6" fill="none"/></>,
}
export function Cast(){
 return <div hidden>
  {DEFAULT_CREW.map(({kind,name})=><div key={kind} data-dx={name}><Mascot kind={kind}/></div>)}
  {DEFAULT_CREW.map(({kind,name})=><div key={'run-'+kind} data-dx={'run-'+name}><Runner kind={kind}/></div>)}
  {Object.entries(props).map(([id,node])=><div key={id} data-dx={id}><svg viewBox="0 0 100 100" fill="none" stroke={ink} strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round">{node}</svg></div>)}
  <div data-dx="plane"><DoodleIcon kind="plane" size={100}/></div>
 </div>
}
