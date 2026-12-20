import React,{useState,useEffect,useRef} from 'react'
import {DEFAULT_CREW as crew,DoodleIcon as Icon} from './doodle-crew-footer'

export function Squiggle(){return <svg className="dcf-squiggle" viewBox="0 0 100 8" preserveAspectRatio="none" aria-hidden="true"><path pathLength="1" d="M1 5 C10 1 16 7 25 4 S40 1 50 4 S66 7 75 4 S90 1 99 4"/></svg>}
export function Drop(){return <svg width="18" height="22" viewBox="0 0 20 24"><path d="M10 1Q9 4 3 12C-5 27 24 27 17 12Z"/><path d="M5 15q-1 3 2 4" fill="none" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>}
export const rooms=['Bruno’s kitchen','Pip’s treehouse','Morel’s garden','Juno’s observatory','Boo’s attic','Patch’s boathouse']
const paint=['#ff995f','#ffda48','#ff6960','#7cc9ff','#c0abff','#58c8ad']
export function Hut({i}){
 return <svg viewBox="-73 -75 146 132" className="hut" stroke="#171614" strokeWidth="3" fill="white" strokeLinejoin="round" strokeLinecap="round">
 <ellipse cx="0" cy="43" rx="55" ry="6" fill="#291a1129" stroke="none"/>
 {i===1&&<><path fill="#f0ae69" d="M-16 43L-10 0H8L20 43Z"/><path fill="#9eda8a" d="M-45 0Q-83 -8 -55 -31Q-63 -60 -26 -54Q-1 -85 24 -54Q55 -67 53 -34Q84 -12 46 7Z"/></>}
 <g transform={i===1?'translate(0 -14) scale(.75)':i===4?'skewX(-6)':''}>
 <path d="M-40 42L-38 -14L0 -46L40 -13L39 42Z" fill={i===4?'#e0d6ff':'#fffaf0'}/>
 {i===0&&<><path d="M21 -22V-51H34V-15" fill="#fff"/><path className="smoke" fill="none" d="M27 -57q-7 -5 2 -12"/></>}
 {i===2?<><path d="M-59 -7Q-49 -65 0 -63Q53 -62 59 -7Q50 4 0 -1Q-54 6 -59 -7Z" fill={paint[i]}/><circle cx="-29" cy="-27" r="10"/><circle cx="5" cy="-44" r="11"/><circle cx="32" cy="-20" r="8"/></>:i===3?<><path fill={paint[i]} d="M-47 -12C-44 -79 45 -79 47 -12Z"/><path fill="none" d="M-10 -12Q-14 -48 4 -58"/><path d="M-4 -39L41 -69L51 -52L3 -30Z"/><path d="M36 -68l13 20" strokeWidth="6"/></>:<path fill={paint[i]} d={i===4?'M-52 -7L-24 -49L-32 -67L-4 -57L52 -7Z':'M-53 -9L0 -54L52 -9L45 -2L0 -37L-46 -1Z'}/>}
 {i===0&&<g fill="#ff7246"><path d="M-41 -4H42L48 8Q41 19 32 8Q24 19 16 8Q8 19 0 8Q-8 19 -16 8Q-24 19 -32 8Q-39 19 -48 8Z"/><path stroke="white" strokeWidth="6" d="M-24 0l-1 7M-8 0v7M8 0v7M24 0l1 7"/></g>}
 <path fill="#e2a568" d="M-10 42V23C-9 9 10 9 11 23V42Z"/><circle cx="5" cy="29" r="1"/>
 {[-24,24].map(x=><g key={x} transform={'translate('+x+' 24)'}><circle className="light" r="8" fill="#fff3a5"/><path strokeWidth="2" d="M-7 0h14M0 -7V7"/></g>)}
 {i===5&&<><path d="M0 -53V-72L23 -66L0 -60" fill="#ff604b"/><path fill="#fc936b" d="M-57 25Q-8 35 56 24L38 45H-34Z"/><circle cy="34" r="11" fill="#ff6851"/><circle cy="34" r="5"/></>}
 </g>
 {i===1&&<path fill="none" d="M-9 17l-5 30M4 17L0 48M-10 26H2M-12 36H1"/>}
 <path d="M-53 43l-6 -8m9 8 1 -10m99 6 4 -7" fill="none"/>
 </svg>
}
export function Island({world,open,bonus}){
 const [small,size]=useState(innerWidth<680)
 useEffect(()=>{let f=()=>size(innerWidth<680);window.addEventListener('resize',f);return()=>window.removeEventListener('resize',f)},[])
 const [w,h]=small?[400,670]:[1000,448],points=small?[[103,122],[297,108],[102,315],[295,322],[108,517],[291,531]]:[[195,137],[466,106],[774,121],[302,307],[596,292],[845,318]]
 return <section id="island" className="wrap"><div className="sectionhead"><h2>Mischief Island<em>✳</em></h2><strong>{world.visits.length}/6 houses visited</strong></div>
 <div className="sea" style={{aspectRatio:w+'/'+h}}>
 <svg viewBox={'0 0 '+w+' '+h} className="ocean" fill="none" stroke="#161616" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
 {Array.from({length:65},(_,i)=><path key={i} stroke="#509aba" d={'M'+(i*131%w)+' '+(i*91%h)+'q5 7 11 0q6 7 12 0'}/>)}
 {[11,0].map(n=><path key={n} transform={'translate(0 '+n+')'} fill={n?'#ffca74':'#fff1bd'} d={small?'M42 220Q-12 64 79 48Q155 6 199 51Q380 -32 372 157Q338 222 370 300Q400 355 365 402Q410 620 300 607Q243 653 161 600Q-8 636 41 433Q9 398 36 322Z':'M103 164Q53 50 227 49Q286 23 353 66Q493 -32 614 57Q693 65 777 30Q942 22 899 189Q1040 334 898 376Q783 439 708 371Q620 421 515 380Q419 353 359 400Q183 442 155 293Q17 295 103 164Z'}/>)}
 <path strokeDasharray="5 8" strokeWidth="3" stroke="#926e3d" d={small?'M103 135Q190 219 297 123Q307 219 102 323Q200 430 295 333Q284 429 108 533Q220 608 291 546':'M195 154Q369 242 466 124Q611 20 774 145Q711 215 596 310Q449 206 302 321Q480 214 554 235T845 332'}/>
 {(small?[[185,232],[204,445],[184,84]]:[[114,229],[377,191],[663,124],[472,317],[760,248],[219,288]]).map(([x,y])=><g key={x} transform={'translate('+x+' '+y+')'}><path d="M-5 12L0 -22L5 12Z" fill="#af7248"/><path d="M0 -22Q-22 -40 -29 -12L-5 -20Q-22 -19 -17 -2L0 -20Q14 1 20 -5L7 -21L29 -16Q21 -41 0 -22Z" fill="#81cf93"/></g>)}
 <g transform={'translate('+(w-39)+' 33)'}><circle r="19" fill="white"/><path d="M-6 0L0 -24L6 0Z" fill="#ff6439"/><path d="M-6 0L0 21L6 0Z" fill="#111"/></g>
 <g className="boat" transform={'translate(46 '+(h-51)+')'}><path fill="#fff" d="M0 0v-46l-26 40H0L23 -7L0 -39"/><path fill="#ff7752" d="M-31 0H30L19 14H-20Z"/></g>
 </svg>
 {points.map(([x,y],i)=><button key={i} className="place" style={{left:x/w*100+'%',top:y/h*100+'%',width:(small?33:14)+'%'}} onClick={()=>open(10+i)}><Hut i={i}/><span>{crew[i].name}{world.visits.includes(i)?' ✓':''}</span></button>)}
 <button className="treasure" aria-label="Buried treasure" onClick={bonus}>{world.treasure?'♥':'×'}</button>
 </div></section>
}

