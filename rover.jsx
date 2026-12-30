import React,{useLayoutEffect,useRef,useState} from 'react'
import {Blob} from './pet'
import {DoodleIcon as Icon} from './doodle-crew-footer'
import {walk} from './rover-walk'
import {roverStyles} from './rover-style'

function Ball(){
 return <svg className="roBall" aria-hidden="true" viewBox="0 0 48 48" fill="#ffce49" stroke="#211a24" strokeWidth="2.6" strokeLinecap="round">
 <path d="M4 23C3 0 39-6 44 20C50 47 6 56 4 23Z"/>
 <path d="M6 15Q14 22 18 20T36 7Q40 10 41 13Q32 24 18 27Q10 28 4 24Z" fill="#fff9e5" strokeWidth="1.8"/>
 <path d="M18 20Q20 10 15 6L24 4Q27 8 26 16ZM19 26Q25 35 22 44L30 43Q32 32 26 25" fill="#f96956" strokeWidth="1.8"/>
 <circle cx="21" cy="23" r="5" fill="#80d6ff"/><path d="M10 17l3-5" stroke="white" strokeWidth="3"/>
 </svg>
}
function Paw(){
 return <svg className="roPaw" viewBox="0 0 26 24" fill="currentColor" aria-hidden="true">
 <path d="M5 18Q12 3 20 16Q25 24 15 21Q2 25 5 18Z"/>
 <ellipse cx="5" cy="10" rx="2.8" ry="3.7"/><ellipse cx="12" cy="6" rx="3" ry="4"/><ellipse cx="20" cy="9" rx="3" ry="4"/>
 </svg>
}
export function Rover({w,open}){
 const kind=Number.isInteger(w.pet)&&w.pet>=0&&w.pet<8?w.pet:0
 const home=w.pet!=null||w.adopted
 const name=(home&&w.name)||'Inky'
 const root=useRef(),act=useRef()
 const [mood,express]=useState('hi')
 useLayoutEffect(()=>walk(root.current,act,express,kind),[kind,name])
 const happy=mood==='love'||mood==='caught'
 const label=home?'Visit '+name:'Choose your pet'
 return <div ref={root} className="roPark" data-no-lens="" data-mood={mood}>
 <style>{roverStyles}</style>
 <Paw/><Paw/><Paw/><Paw/><Paw/>
 <Ball/>
 <div className="roFriend">
  <span className="roShadow"/>
  <button className="roPat" aria-label={'Pet '+name} title={'Pet '+name+' · Drag to move'} onClick={e=>act.current?.(e)}>
   <span className="roSprite" aria-hidden="true">
    <Blob kind={kind} look={w.petLook} awake sleep={mood==='nap'} action={happy?1:-1}/>
   </span>
  </button>
  <button className="roTag" title={label} aria-label={label} onClick={()=>open(16)}>
   <Icon kind="heart" size={16}/><b dir="auto">{name}</b>
  </button>
  <span className="roPop" aria-hidden="true" key={mood}>
   {mood==='nap'?<em>z Z</em>:happy?['heart','star','heart'].map((k,i)=><i key={i}><Icon kind={k} size={22}/></i>):mood==='hi'||mood==='wave'?
   <svg viewBox="0 0 36 36" fill="#ffcf39" stroke="#211a24" strokeWidth="2" strokeLinejoin="round"><path d="M4 19L8 3L14 4L8 20ZM13 23L25 9L29 14L16 26ZM19 29L32 25L33 31L20 33Z"/></svg>:null}
  </span>
 </div>
 </div>
}
