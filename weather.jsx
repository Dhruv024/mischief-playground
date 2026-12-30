import React,{useEffect,useRef} from 'react'
import {animateWeather,weatherSound,windRate} from './weather-life'
import {skyStyles} from './weather-style'

import {useLocalWeather} from './weather-live'
function Cloud({n,weather}){
 const face=n===1
 return <svg viewBox="0 0 172 102" className={'wxCloud wxC'+n} stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="3.2" fill="none">
  <path fill="var(--puff)" d="M28 78C-4 78 1 44 27 46C25 30 41 19 55 26C73-9 118 5 117 36C129 29 143 36 144 49C172 46 177 77 145 76Q93 80 28 78Z"/>
  <path d="M14 65Q17 73 40 72L141 71Q161 70 160 61Q153 68 133 65Q107 62 91 67Q74 63 52 67Q23 70 14 65Z" fill="currentColor" opacity=".12" stroke="none"/>
  <path d="M62 29Q66 20 79 18M37 40L44 34" stroke="white" opacity=".87" strokeWidth="4"/>
  {face&&<g>
   <path d="M65 46v4m31-4v4M76 54q5 8 11 0" strokeWidth="4"/>
   <path d="M55 54h5m42 0h5" stroke="#fc8477" strokeWidth="5"/>
  </g>}
 </svg>
}
function Sun({night}){
 return <svg className="wxSun" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
 {night?<><path fill="#ffde72" d="M59 13C17 34 51 84 84 59C72 101 8 89 14 45Q20 12 59 13Z"/>
 <path d="M25 49q5 7 11-1m3 11q3 4 7 0"/><path fill="#fff8e5" d="M74 14q0 12 11 13-10 2-12 14-2-11-11-13 10-3 12-14Z"/></>:
 <><g className="wxRays">{Array.from({length:12},(_,i)=><path key={i} transform={'rotate('+i*30+' 50 50)'} d={i%2?'M50 13l1-7':'M50 12L49 3'}/>)}</g>
 <path fill="var(--sun)" d="M81 48C84 88 20 94 19 52C16 10 80 8 81 48Z"/>
 <path d="M36 45v5m26-6v5M43 54q6 9 13 0"/><path stroke="#ff875e" strokeWidth="5" d="M29 54h6m29-1h6"/></>}
 </svg>
}
function Sky({weather,phase}){
 const night=phase==='night',wet=weather==='rain'||weather==='rain-wind'||weather==='snow'
 return <div className="wxScene" data-sky={weather} aria-hidden="true">
 {night&&Array.from({length:19},(_,i)=><i className="wxStar" key={i} style={{left:(3+i*37%95)+'%',top:(3+i*17%33)+'%',animationDelay:-.31*i+'s'}}/>)}
 {!wet&&<Sun night={night}/>}
 {(wet?[0,1,2,3,4]:[0,2]).map(i=><Cloud n={i} key={i} weather={weather}/>)}
 {!night&&!wet&&<svg className="wxBirds" viewBox="0 0 92 43" fill="none" stroke="currentColor" strokeLinecap="round" strokeWidth="2.8">
 <path d="M3 23q10-1 15 9 3-10 12-11m6-16Q47 5 52 14q4-11 14-11M66 28q6-2 12 5 4-8 10-8"/></svg>}
 </div>
}
export function Weather({phase,mode}){
 const surface=useRef(null),actual=useLocalWeather()
 const weather=mode||actual.mode
 const windy=weather==='wind'||weather==='rain-wind'
 // Cap gusts so strong winds never obscure the controls.
 const speed=windy?Math.min(80,Math.max(20,actual.speed)):0
 const strength=useRef(speed)
 useEffect(()=>{
  strength.current=speed
  if(!speed)return
  const hero=surface.current.parentElement
  // Preserve position on speed changes and reapply after returning from a hidden page.
  function tune(el){
   for(const animation of el.getAnimations?.()||[]){
    if(animation.animationName==='wxSail'||animation.animationName==='wxSpin'){
     animation.updatePlaybackRate(windRate(speed))
    }
   }
  }
  function started(e){
   if(e.animationName==='wxSail'||(e.animationName==='wxSpin'&&e.target.matches('.wxSpin')))tune(e.target)
  }
  hero.querySelectorAll('.wxCloud,.wxSpin').forEach(tune)
  hero.addEventListener('animationstart',started)
  return ()=>hero.removeEventListener('animationstart',started)
 },[speed,weather,phase])
 useEffect(()=>weatherSound(weather),[weather])
 useEffect(()=>animateWeather(surface.current,weather,phase,strength),[weather,phase])
 return <><style>{skyStyles}</style><Sky weather={weather} phase={phase}/><canvas className="wxAir" aria-hidden="true" ref={surface}/></>
}
