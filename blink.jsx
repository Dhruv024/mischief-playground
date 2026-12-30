import {useGameTime,touchGames} from './game-menu'
import {announceResult} from './result-banner'
﻿import React,{useEffect,useState,useRef} from 'react'

import {stormAudio} from './storm'

const duration=60000
// The same elapsed clock drives visibility and gameplay, including after a background pause.
function cycleLight(ms,reduced=false){
 const countdown=n=>Math.ceil(n/1000)+'s'
 if(ms<2000)return [false,'Memorise the path · '+countdown(2000-ms)]
 const blink=1200
 function flash(t,entering){
  const on=t%400<200
  return [reduced?!entering:entering?!on:on,entering?'Eyes open…':'Lights out…']
 }
 if(ms<2000+blink)return flash(ms-2000,false)
 const cycle=(ms-2000-blink)%(8000+blink+3000)
 if(cycle<8000)return [true,'In the dark · Next peek in '+countdown(8000-cycle)]
 if(cycle<8000+blink)return flash(cycle-8000,true)
 return [false,'Find your next turn · '+countdown(8000+blink+3000-cycle)]
}
// Schedule each storm once per round. Leave clearance around the three-blink transitions.
export function weather(){
 const events=[]
 for(let dark=3200;dark<duration;dark+=12200){
  const twice=Math.random()<.5
  function add(offset){
   const at=dark+Math.floor(offset)
   if(at+500<duration)events.push({at,pulses:2+Math.floor(Math.random()*3)})
  }
  add(850+Math.random()*(twice?2200:5600))
  if(twice)add(4950+Math.random()*1650)
 }
 return events
}
export function lighting(ms,reduced=false,events=[]){
 const [dark,text]=cycleLight(ms,reduced)
 const event=dark&&events.find(e=>ms>=e.at&&ms<e.at+500)
 return [dark&&!event,text,event?(reduced?1:event.pulses):0,event?.at]
}

const Rain=React.memo(function Rain(){
 return <g aria-hidden="true" strokeLinecap="round" stroke="#9cd6ff">
  {[0,1,2].map(i=>{
   const height=360,slant=[.16,.21,.24][i]
   let d=''
   for(let j=0;j<85-i*27;j++){
    const x=Math.floor(Math.random()*1240),y=Math.floor(Math.random()*height)
    d+='M'+x+' '+y+'v'+Math.floor(4+i*5+Math.random()*9)
   }
   return <g key={i} transform={'matrix(1 0 -'+slant+' 1 0 0)'} opacity={[.15,.26,.4][i]} strokeWidth={1+i*.42}>
    <g className="rainSheet" style={{animationDuration:[1.26,.82,.57][i]+'s'}}>
     {[-360,0,360,720].map(y=><path key={y} transform={'translate(0 '+y+')'} d={d}/>)}
    </g>
   </g>
  })}
 </g>
})
const dirs=[[-1,0,'Left','←','a'],[0,-1,'Up','↑','w'],[0,1,'Down','↓','s'],[1,0,'Right','→','d']]
function grid(size,rows){
const cell=(x,y)=>x<0||y<0||x>=size||y>=rows?-1:y*size+x
const neighbor=(n,[x,y])=>cell(n%size+x,Math.floor(n/size)+y)
const pos=n=>'translate('+(n%size*32+16)+' '+(Math.floor(n/size)*32+16)+')'

return {neighbor,pos}}
// Carve a spanning tree, rejecting trivial shortcuts and excessively long runs.
export function maze(tall=false,phone=false){
 const size=phone?(tall?10:18):(tall?16:30),rows=phone?(tall?14:8):(tall?30:16)
 const goal=size*rows-1,{neighbor,pos}=grid(size,rows),target=phone?48:155
 let best
 for(let attempt=0;attempt<80;attempt++){
  const paths=Array.from({length:goal+1},()=>[]),stack=[0]
  let length
  while(stack.length){
   const n=stack.at(-1)
   const options=dirs.map(d=>neighbor(n,d)).filter(k=>k>0&&!paths[k].length)
   if(!options.length){stack.pop();continue}
   const k=options[Math.floor(Math.random()*options.length)]
   if(k===goal)length=stack.length
   paths[n].push(k);paths[k].push(n);stack.push(k)
  }
  if(!best||Math.abs(length-target)<Math.abs(best.length-target))best={paths,length}
  if(Math.abs(length-target)<=(phone?6:9))break
 }
 let walls=''
 best.paths.forEach((edges,n)=>{
  const x=n%size*32,y=Math.floor(n/size)*32,bend=n%2?1.2:-1.2
  if(x&&!edges.includes(n-1))walls+='M'+x+' '+y+'q'+bend+' 16 0 32'
  if(y&&!edges.includes(n-size))walls+='M'+x+' '+y+'q16 '+bend+' 32 0'
 })
 return {...best,walls,size,rows,goal,phone,neighbor,pos,pace:phone?230:Math.ceil(50500/(best.length-1))}
}
export function BlinkArt(){
 return <g strokeWidth="4">
  <path d="M78 106V38H127V21H222V40H254V106H233V128H198M105 130H78M99 86V61H119M146 42V21M172 24V43H201V59H233V82M215 99V115M128 110V130H158"/>
  <g transform="translate(157 81) rotate(-12)">
   <g className="cardEyes"><path fill="white" d="M-63 0Q0 -74 63 0Q0 77 -63 0Z"/><circle r="31" fill="#80d9ff"/><circle cx="7" cy="-1" r="17" fill="#15131a"/><circle cx="14" cy="-9" r="6" stroke="none" fill="white"/><path d="M-30 -30l-6 -10M0 -38v-10M30 -30l6 -10"/></g>
   <path className="cardLids" d="M-62 0Q0 26 62 0M-33 10l-6 9M0 13v10M33 10l6 9"/>
  </g>
  <path fill="#ff794d" d="M244 93l7 15 17 2-13 12 3 17-15-9-16 8 4-17-12-12 17-1Z"/>
 </g>
}
export default function Blink({win}){
 const playTime=useGameTime()
 const generate=()=>{
  const phone=matchMedia('(max-width: 600px), (max-height: 520px) and (pointer: coarse)').matches
  return maze(phone?innerHeight>=innerWidth:matchMedia('(max-aspect-ratio: 4/5)').matches,phone)
 }
 const swipes=touchGames||matchMedia('(max-width: 600px), (max-width: 1366px) and (any-pointer: coarse)').matches
 const gesture=useRef(null)
 function begin(e){
  if(!swipes||!e.isPrimary||e.button!==0||!controls.current)return
  e.currentTarget.setPointerCapture(e.pointerId)
  gesture.current={id:e.pointerId,x:e.clientX,y:e.clientY}
 }
 function swipe(e){
  const start=gesture.current
  if(!start||start.id!==e.pointerId)return
  const dx=e.clientX-start.x,dy=e.clientY-start.y
  if(Math.max(Math.abs(dx),Math.abs(dy))<10)return
  gesture.current=null
  controls.current?.swipe(Math.abs(dx)>Math.abs(dy)?(dx<0?0:3):(dy<0?1:2))
 }
 function cancel(e){if(gesture.current?.id===e.pointerId)gesture.current=null}
 const [board,setBoard]=useState(generate),[phase,setPhase]=useState('ready')
 const [player,move]=useState(0),[hits,bump]=useState(0),[seconds,time]=useState(60)
 const [[hidden,message,bolt],light]=useState([true,""]),[pressed,mark]=useState(-1)
 const controls=useRef(null),award=useRef(win)
 const {neighbor,pos,size,rows,goal,phone}=board,tall=rows>size
 // Keep the round's original cell numbers, timing and server path after a turn.
 const [portrait,orient]=useState(()=>innerHeight>=innerWidth)
 const transpose=touchGames&&phase!=='ready'&&portrait!==tall
 const swap=useRef(false)
 swap.current=transpose
 const mapW=transpose?rows:size,mapH=transpose?size:rows
 useEffect(()=>{
  if(!touchGames)return
  const media=matchMedia('(orientation: portrait)')
  const sync=()=>{
   gesture.current=null
   controls.current?.release()
   orient(media.matches)
   if(phase==='ready'&&media.matches!==tall)setBoard(generate())
  }
  sync();media.addEventListener('change',sync)
  return ()=>media.removeEventListener('change',sync)
 },[phase,tall])
 const sound=useRef(),[muted,mute]=useState(false)
 useEffect(()=>()=>{sound.current?.close();sound.current=null},[])
 function toggle(){
  if(muted)sound.current??=stormAudio()
  sound.current?.mute(!muted);mute(!muted)
 }
 award.current=win
 const soundOff=useRef(muted);soundOff.current=muted
 useEffect(()=>playTime.listen(on=>sound.current?.mute(on||soundOff.current)),[playTime])
 function start(fresh){
  if(fresh)setBoard(generate())
  if(!muted&&!sound.current)sound.current=stormAudio()
  move(0);bump(0);time(60);light(lighting(0));mark(-1);setPhase('playing')
 }
 useEffect(()=>{
  if(phase!=='playing')return
  let nextStep=0,queued=-1,lastBolt=0,n=0,strikes=0,held=-1,repeat,finished=false
  const events=weather()
  let lastCue=-1
  const began=playTime.now(),end=began+duration
  const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
  function finish(reason){
   if(finished)return
   finished=true;playTime.cancel(repeat);clearInterval(clock)
   mark(-1);light([false,""]);setPhase(reason)
   if(reason==='won')award.current();else announceResult(false)
  }
  const clock=setInterval(()=>{
   if(playTime.paused)return
   const left=Math.max(0,Math.ceil((end-playTime.now())/1000))
   time(left)
   if(!left)return finish('timeout')
   const elapsed=playTime.now()-began,next=lighting(elapsed,reduced,events)
   if(next[3]&&next[3]!==lastBolt){
    lastBolt=next[3];sound.current?.thunder()
   }
   const cue=elapsed<3200?elapsed-2000:(elapsed-3200)%12200-8000
   if(cue>=0&&cue<1200){
    const index=Math.floor(cue/400),id=elapsed-cue+index
    if(Math.round(id)!==lastCue){
     lastCue=Math.round(id);sound.current?.blink(index,elapsed>=3200)
    }
   }
   light(prev=>prev[0]===next[0]&&prev[1]===next[1]&&prev[2]===next[2]?prev:next)
  },40)
  function release(){
   held=-1;mark(-1)
   if(queued<0)playTime.cancel(repeat)
  }
  // Buffer a tap until the next beat, so tapping and holding have the same top speed.
  function step(){
   const i=queued>=0?queued:held
   if(finished||i<0)return
   const now=playTime.now()
   if(now>=end)return finish('timeout')
   if(now<nextStep){repeat=playTime.after(step,Math.ceil(nextStep-now));return}
   queued=-1
   const k=neighbor(n,dirs[swap.current?[1,0,3,2][i]:i])
   if(!board.paths[n].includes(k)){
    bump(++strikes)
    if(strikes===3)return finish('lost')
    release();return
   }
   n=k;move(n);sound.current?.step(n)
   if(n===goal)return finish('won')
   nextStep=now+board.pace
   if(held>=0)repeat=playTime.after(step,board.pace)
  }
  function press(i){
   if(playTime.paused||finished||i===held)return
   playTime.cancel(repeat);held=queued=i;mark(i);step()
  }
  function blur(){queued=-1;release()}
  const direction=e=>dirs.findIndex(d=>e.key==='Arrow'+d[2]||e.key.toLowerCase()===d[4])
  function key(e){
   const i=direction(e)
   if(i<0||e.altKey||e.ctrlKey||e.metaKey)return
   e.preventDefault()
   if(e.type==='keyup'){if(held===i)release()}
   else if(!e.repeat)press(i)
  }
  controls.current={press,release,swipe(i){
   playTime.cancel(repeat);held=-1;queued=i;nextStep=0;step()
  }}
  const unlisten=playTime.listen(on=>{if(on){blur();gesture.current=null}})
  window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',blur)
  return ()=>{unlisten();finished=true;gesture.current=null;controls.current=null;playTime.cancel(repeat);clearInterval(clock)
   window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',blur)}
 },[phase,board])
 const playing=phase==='playing',ready=phase==='ready'
 return <div className="blinkGame" data-playing={playing||undefined}>
  <div className="blinkStats"><button onClick={toggle} aria-pressed={!muted}>Sound {muted?"off":"on"}</button><strong style={{color:seconds<=10?'#bb3022':undefined}}>{seconds}s</strong><span aria-label={3-hits+' lives'}>{[0,1,2].map(i=><span key={i} style={{color:i<3-hits?'#fc5972':'#ddd'}}>♥</span>)}</span></div>
  <p aria-live="polite">{ready?'Reach the star in 60s. Three wall hits end the run. Watch for lightning!':playing?message:phase==='won'?'Amazing! You made it through!':phase==='lost'?'Failed! Three wall hits. Try again!':'Time’s up! Try again!'}</p>
  <div className="blinkField" style={{'--map-ratio':mapW/mapH}}>
  <svg onPointerDown={begin} onPointerMove={swipe} onPointerUp={e=>{swipe(e);cancel(e)}} onPointerCancel={cancel} onLostPointerCapture={cancel} className={"blinkMap"+(swipes?" swipeMap":"")+(phone?" phoneMap":"")+(tall?" tall":"")+(bolt?" strike":"")} viewBox={`0 0 ${mapW*32} ${mapH*32}`} aria-label="Maze from the eye in the top left to the star in the bottom right">
   <defs><pattern id="blinkDots" width="32" height="32" patternUnits="userSpaceOnUse"><circle cx="16" cy="16" r="1.7" fill="#decdb3"/></pattern>
   <radialGradient id="stormSky" cx="42%" cy="0%" r="95%"><stop stopColor="#718faa"/><stop offset="1" stopColor="#223856"/></radialGradient></defs>
   {bolt>0&&<rect className="stormLight" width="100%" height="100%" fill="url(#stormSky)" style={{animationIterationCount:bolt,animationDuration:500/bolt+'ms'}}/>}
   <Rain/>
   <rect width="100%" height="100%" opacity={hidden?0:1} fill="url(#blinkDots)"/>
   <g transform={transpose?'matrix(0 1 1 0 0 0)':undefined}>
   <path className="blinkWalls" d={board.walls} stroke={bolt?"#bcf5ff":"#ffedb6"} strokeWidth="3.6" fill="none" strokeLinecap="round" opacity={hidden?0:1}/>
   {ready&&<g transform={phone?(tall?'translate(-42 103) scale(.7)':'translate(43 -2) scale(.85)'):tall?'translate(-32 300)':'translate(48 16) scale(1.5)'} textAnchor="middle" fontWeight="bold">
    <g transform="translate(285 120)" stroke="#ffedb6" fill="none" strokeWidth="5" strokeLinecap="round">
     <path d="M-66 0Q0 -76 66 0Q0 76 -66 0ZM0 -50v-15M-35 -42l-10 -13M35 -42l10 -13"/>
     <circle r="28" fill="#7cd7fc"/><circle r="13" fill="black" stroke="none"/><circle cx="6" cy="-6" r="5" fill="white" stroke="none"/>
    </g>
    <text x="288" y="210" fill="#ffdb52" fontSize="32">8s dark · 3s visible</text>
    <text x="288" y="248" fill="white" fontSize="23">Watch for random flashes</text>
   </g>}
   <path transform={pos(goal)} d="M0 -14L4 -5 14 -4 7 3 9 13 0 8 -9 13 -7 3 -14 -4 -4 -5Z" fill="#ffda39" stroke="#17151a" strokeWidth="2.2" strokeLinejoin="round"/>
   <g transform={pos(player)}><g key={hits} className={hits?'blinkBump':''}><circle r="12" fill="#fff" stroke="#17151a" strokeWidth="2.5"/><circle cx={(dirs[pressed]?.[0]||0)*3} cy={(dirs[pressed]?.[1]||0)*3} r="7" stroke="#17151a" strokeWidth="2" fill="#7cd7fc"/><circle r="4" fill="#17151a"/><circle cx="2" cy="-2" r="1.8" fill="white"/></g></g>
   </g>
  </svg></div>
  {playing?swipes?null:<div className="blinkKeys">{dirs.map((d,i)=><button key={d[2]} aria-label={d[2]} className={pressed===i?'held':''}
   onPointerDown={e=>{if(e.isPrimary&&e.button===0){e.currentTarget.setPointerCapture(e.pointerId);controls.current?.press(i)}}}
   onPointerUp={()=>controls.current?.release()} onLostPointerCapture={()=>controls.current?.release()} onContextMenu={e=>e.preventDefault()}
   onClick={e=>{if(!e.detail){controls.current?.press(i);controls.current?.release()}}}>{d[3]}</button>)}</div>:
   <div className="blinkKeys"><button className="pill dark" onClick={()=>start(phase==='won')}>{ready?'Start maze':phase==='won'?'New maze':'Retry'}</button>{!ready&&phase!=='won'&&<button className="pill" onClick={()=>start(true)}>New maze</button>}</div>}
  <small>{swipes?"Swipe on the maze · One swipe, one move":"Tap or hold an arrow · WASD works too"}</small>
 </div>
}

