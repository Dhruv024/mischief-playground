import {useGameTime} from './game-menu'
import React,{useEffect,useRef,useState} from 'react'
import {announceResult} from './result-banner'
import {boulevard} from './boulevard'
import {ignition} from './race-audio'

export function RaceArt(){
 return <g stroke="#171522">
  <ellipse cx="181" cy="141" rx="116" ry="7" fill="#331820" opacity=".16" stroke="none"/>
  <g className="raceRush">
   <path d="M14 84h39M31 95h48M40 106h16M247 124h56M286 134h29" strokeWidth="3.5"/>
   <path d="M68 73H36M11 113h15M245 134h27M285 62h30" stroke="white" strokeWidth="5"/>
  </g>
  <path fill="#fff7b0" d="M296 21q1 14 12 15-11 2-12 15-2-13-13-15 11-1 13-15ZM25 29v14m-7-7h14"/>
  <g transform="rotate(-17 113 74)">
   <path d="M113 84V16" strokeWidth="4"/>
   <path fill="white" d="M113 17C96 5 77 26 55 14v39c22 12 41-9 58 3Z"/>
   <path fill="#171522" stroke="none" d="M55 14q7 4 15 3v13q-8 1-15-3ZM84 15l15-2v13l-15 2ZM70 30l14-2v13l-14 2ZM99 26q7-1 14 4v13q-7-5-14-4ZM55 40q7 4 15 3v13q-8 1-15-3ZM84 41l15-2v13l-15 2Z"/>
   <circle cx="113" cy="15" r="3.6" fill="#ffd84a"/>
  </g>
  <g transform="rotate(-5 177 90)">
   <path d="M72 101l192-23 24 24-73 28H79Z" fill="#171522"/>
   <rect x="77" y="108" width="32" height="26" rx="7" fill="#2f2b40"/>
   {[[216,119,24],[279,100,17]].map(([x,y,r])=><g key={x} transform={'translate('+x+' '+y+') scale('+(r/24)+') skewY(-12)'}>
    <rect x="-27" y="-24" width="44" height="48" rx="16" fill="#232332"/>
    <ellipse rx="17" ry="24" fill="#3b3949"/><ellipse rx="11.5" ry="17.5" fill="#e8f6fc"/>
    <g className="raceRim" strokeWidth="3"><path d="M0-14v28M-8-7 8 7M-8 7 8-7"/><circle r="4" fill="#ffbc23"/></g>
   </g>)}
   <g className="raceRide">
    <path fill="#ff4134" d="M68 81l37-15 40-26q6-5 19-5h54q13 0 25 14l15 16 31 11 10 11 1 13-6 2q0-27-16-23-13 4-16 31l-26 10q-2-35-23-29-16 5-18 38l-124-7Z"/>
    <path fill="#263449" d="M108 66l43-24h47l-22 24ZM208 43l-1 23 43 2-20-21q-3-4-9-4Z"/>
    <path fill="#95e4ff" stroke="none" d="M212 46h8q5 0 8 4l13 14-29-1ZM124 61l28-16h31l-14 16Z"/>
    <path d="M215 48l12 13m-80-10h36m-44 6h38" stroke="white" strokeWidth="3"/>
    <path d="M207 76l56-3 22 5M252 66l3-6h10q5 5-4 9Z" fill="#ff5c3b"/>
    <path d="M233 86l28-7-12 23-10 4Z" fill="#251e33"/>
    <path d="M69 78l118 4 20-12-104-4Z" fill="#ff8562"/>
    <path d="M69 77l122 4-2 47-118-6Z" fill="#f93227"/>
    <path d="M68 83l124 4-1 21-122-6Z" fill="#302b3c"/>
    {[82,100,159,177].map((x,n)=><g key={x} transform={'translate('+x+' '+(92+n*1.65)+')'}>
     <circle r="8" fill={n===0||n===3?'#ff5344':'#ffb62f'} strokeWidth="2.5"/><circle cx="-2" cy="-2" r="2.6" fill="#fff9c9" stroke="none"/>
    </g>)}
    <path fill="#fff6cd" d="M115 87l29 1-1 14-29-1Z" strokeWidth="2"/>
    <path d="M132 89l-8 6 8-1-7 5" stroke="#ea4425" strokeWidth="2.5"/>
    <path d="M68 109l121 6 12-6m37-2 19-8" strokeWidth="4"/>
    <path fill="#b2202e" d="M75 74V56h12l6 19Zm94 4V60h14l3 16Z"/>
    <path fill="#ff432b" d="M62 52l17-6 126 5-15 13-128-5Z"/>
    <path d="M71 53l115 5 9-5" stroke="#ffae83" strokeWidth="3"/>
    <path fill="#30283c" d="M89 123l10-10 58 3 11 11Z"/>
    {[0,1,2].map(n=><g key={n} transform={'translate('+(108+19*n)+' '+(119+n)+') rotate(-22)'}>
     <ellipse rx="8.5" ry="7" fill="#ccc9d8"/>
     <g className="raceJet" style={{animationDelay:(-.11*n)+'s'}}>
      <path fill="#38ceff" strokeWidth="2.2" d="M4 0Q0-10-19-6l4 3-24 3 18 3-3 4Q-1 10 4 0Z"/>
      <path fill="white" stroke="none" d="M1 0Q-2-5-12-3l2 2-14 1 12 2-1 1Q-1 5 1 0Z"/>
     </g>
    </g>)}
   </g>
  </g>
 </g>
}
const clamp=(v,a,b)=>Math.max(a,Math.min(v,b))
const controls=['a','w','s','d']
const labels=['Steer left','Accelerate','Brake and reverse','Steer right']
const chargeTime=.26,tapWindow=300,backLimit=-29
const blank=()=>({a:false,w:false,s:false,d:false})
const parked=()=>({distance:-10,x:0,elapsed:0,turn:0,other:0,side:1,preview:1,boost:0,speed:0,held:0,running:false})

export default function Race({win}){
 const playTime=useGameTime()
 const canvas=useRef(),audio=useRef(),input=useRef(),controller=useRef(),latest=useRef(win)
 const gauge=useRef(),timer=useRef(),bar=useRef(),place=useRef()
 const [phase,phaseUI]=useState('loading'),[count,light]=useState(3),[hint,show]=useState(false),[silent,mute]=useState(false)
 latest.current=win
 const soundOff=useRef(silent);soundOff.current=silent
 useEffect(()=>{
  let track
  try{track=boulevard(canvas.current)}catch(error){console.error(error);phaseUI('error');return}
  let car=parked(),mode='ready',startTime=0,previous=0,raf,approach=null,tick=4,ended=0
  const set=p=>{mode=p;phaseUI(p)}
  const keycaps=[...canvas.current.closest('.raceGame').querySelectorAll('.raceControls button')]
  let keys=blank(),pressAt=-Infinity,tapUntil=-Infinity,armed=false
  const cancelBoost=()=>{pressAt=tapUntil=-Infinity;armed=false;car.held=0}
  const release=()=>{keys=blank();cancelBoost();keycaps.forEach(b=>b.classList.remove('pushed'))}
  // Integrate up to the input change, even for a quick tap between two frames.
  input.current=(k,down,cancelled=false)=>{
   if(playTime.paused||(mode!=='count'&&mode!=='race')||keys[k]===down)return
   const now=playTime.now()
   advance((now-startTime)*.001)
   keys[k]=down
   if(keys.s||cancelled&&k==='w')cancelBoost()
   else if(k==='w'){
    if(down){
     armed=now<=tapUntil
     tapUntil=-Infinity
     pressAt=now
    }else{
     tapUntil=now-pressAt<=tapWindow&&car.held<chargeTime?now+tapWindow:-Infinity
     car.held=0;armed=false
    }
   }
   keycaps[controls.indexOf(k)].classList.toggle('pushed',down)
  }
  const key=e=>{
   const k=e.key.toLowerCase()
   if(!controls.includes(k)||e.type==='keydown'&&(e.ctrlKey||e.metaKey||e.altKey))return
   if(mode==='count'||mode==='race'){e.preventDefault();if(!e.repeat)input.current(k,e.type==='keydown')}
  }
  controller.current=()=>{
   car=parked();release();tick=4;approach=null;ended=0
   startTime=playTime.now()+3000
   light(3);set('count');show(false)
  }
  function step(t,dt){
   const drive=Number(keys.w)-Number(keys.s)
   car.held=armed&&drive>0&&car.speed>=0?car.held+dt:0
   const boosting=car.held>=chargeTime
   car.boost+=(Number(boosting)-car.boost)*(1-Math.exp(-dt*13))
   // Ordinary throttle tops out below the speed needed to cover the course in 10s.
   const target=drive<0?-12:drive>0?56+(boosting?12:0):0
   const response=drive*car.speed<0||keys.w&&keys.s?9:drive?5:3.8
   car.speed+=(target-car.speed)*(1-Math.exp(-dt*response))
   if(!drive&&Math.abs(car.speed)<.1)car.speed=0
   car.distance+=car.speed*dt
   if(car.distance<=backLimit){car.distance=backLimit;car.speed=0}
   const steering=(Number(keys.d)-Number(keys.a))*clamp(car.speed/12,-1,1)
   car.turn+=(steering-car.turn)*(1-Math.exp(-dt*9))
   if(!car.speed)car.turn=0
   const nextX=clamp(car.x+car.turn*dt*6.4,-4.03,4.03)
   if(t<7||Math.abs(car.other-car.distance)>15||Math.abs(nextX-car.side*3.28)>2.81)car.x=nextX
   car.elapsed=t
   if(t>=7){
    if(approach===null){approach=car.distance;car.side=car.x>0?-1:1}
    // The rival enters behind the camera, slingshots past, then races to 600 m.
    const u=t-7,pass=1.12,burst=91,lead=approach-12+pass*burst
    car.other=u<pass?approach-12+u*burst:lead+(600-lead)*(u-pass)/(3-pass)

   }
  }
  function advance(t){
   const until=Math.min(t,10)
   while(car.elapsed<until&&car.distance<600){
    const next=Math.min(until,car.elapsed+1/120)
    step(next,next-car.elapsed)
   }
  }
  function frame(stamp){
   if(playTime.paused){raf=requestAnimationFrame(frame);return}
   const now=playTime.at(stamp)
   const dt=Math.max(0,Math.min(.08,(now-previous)*.001));previous=now
   const t=(now-startTime)*.001
   if(mode==='count'||mode==='race'){
    car.preview=1-clamp((t+3)/1.6,0,1)**2*(3-2*clamp((t+3)/1.6,0,1))
    const n=clamp(Math.ceil(-t),0,3)
    if(n!==tick){tick=n;light(n);audio.current?.light(n)}
    if(t>=0){
     if(mode==='count'){set('race');car.running=true}
     advance(t)
    }
    audio.current?.update(t,car.speed,car.boost,car.other-car.distance)
    if(car.distance>=600||t>=10){
     const won=car.distance>=600
     ended=now;car.running=false;release();set(won?'won':'lost');audio.current?.finish(won)
     if(won)latest.current();else announceResult(false)
    }
   }else if(ended){
    const coast=(now-ended)*.001
    car.distance=Math.max(backLimit,car.distance+dt*car.speed*Math.exp(-coast*2.1));car.other+=dt*56*Math.exp(-coast*2.1)
    car.boost=0;car.turn*=.8
   }
   car.clock=now*.001
   track.render(car)
   if(gauge.current){
    gauge.current.textContent=(car.speed<0?'R ':'')+Math.round(Math.abs(car.speed)*3.6)
    timer.current.textContent=car.elapsed.toFixed(2)+' s'
    bar.current.style.width=clamp(Math.abs(car.speed)/68*100,0,100)+'%'
    place.current.textContent=car.elapsed>=7&&car.other>car.distance?'2 / 2':'1 / 2'
   }
   canvas.current.parentNode.classList.toggle('boosting',mode==='race'&&car.held>=chargeTime)
   raf=requestAnimationFrame(frame)
  }
  window.addEventListener('keydown',key);window.addEventListener('keyup',key);window.addEventListener('blur',release)
  const unlisten=playTime.listen(on=>{if(on)release();audio.current?.mute(on||soundOff.current)})
  let closed=false
  track.ready.then(()=>{
   if(closed)return
   raf=requestAnimationFrame(frame);set('ready')
  },()=>{if(!closed)set('artError')})
  return ()=>{
   closed=true;unlisten()
   cancelAnimationFrame(raf);track.dispose();audio.current?.close()
   window.removeEventListener('keydown',key);window.removeEventListener('keyup',key);window.removeEventListener('blur',release)
  }
 },[])
 function start(){
  audio.current??=ignition();audio.current?.resume();audio.current?.mute(silent);controller.current?.()
 }
 function touch(k,down,e){
  e.preventDefault();if(down)e.currentTarget.setPointerCapture(e.pointerId)
  input.current?.(k,down,!down&&e.type!=='pointerup')
 }
 const done=phase==='won'||phase==='lost'
 return <div className="raceGame">
  <div className="raceTools">
   <button disabled={hint} onClick={()=>show(true)} aria-label="Show hint"><svg viewBox="0 0 24 24" width="19" height="19" fill="#ffda37" stroke="currentColor" strokeWidth="2"><path d="M9 17C9 14 5 13 5 8a7 7 0 0114 0c0 5-4 6-4 9ZM9 20h6m-5 3h4"/></svg>Hint</button>
   <button aria-pressed={!silent} onClick={()=>{mute(!silent);audio.current?.mute(!silent)}}>♫ Sound {silent?'off':'on'}</button>
  </div>
  <div className="raceView">
   <canvas ref={canvas} aria-label="Beat Me, a 600 metre street race"/>
   {phase==='loading'&&<strong role="status" className="raceCount">Painting Palm Bay…</strong>}
   {phase==='artError'&&<strong role="alert" className="raceCount">Couldn’t load the track. Reopen Beat Me to retry.</strong>}
   {phase==='error'&&<div className="raceCount">Enable WebGL 2 to race.</div>}
   {phase==='ready'&&<div className="trackBadge">PALM BAY <i/> 600 M</div>}
   {(phase==='count'||phase==='race'&&count===0)&&<div key={count} className={'raceCount'+(!count?' go':'')}>
    <div className="raceLights">{['#ff4531','#ffce23','#5efe7a'].map((c,i)=><i key={i} style={{color:count===0?i===2?c:'#363446':i===(count===1?1:0)?c:'#363446'}}/>)}</div>
    <b>{count||'GO!'}</b>
   </div>}
   {phase==='race'&&<>
    <div className="dashTime"><b ref={place}/> <span ref={timer}/></div>
    <div className="dashSpeed"><b ref={gauge}/> km/h<div><i ref={bar}/></div></div>
    <div className="nitro">BOOST!</div>
   </>}
   {hint&&!done&&<strong className="raceHint">Tap W, release, then quickly hold W!</strong>}
   {done&&<div className="raceFinish">{phase==='won'?'1st place · You beat the bot!':'2nd place · The bot took it!'}</div>}
  </div>
  <div className="raceBottom">
   <div className="raceControls">{controls.map((k,i)=><button key={k} aria-label={k.toUpperCase()+' · '+labels[i]} title={labels[i]} onPointerDown={e=>touch(k,true,e)} onLostPointerCapture={e=>touch(k,false,e)} onPointerUp={e=>touch(k,false,e)} onPointerCancel={e=>touch(k,false,e)}>{k.toUpperCase()}</button>)}</div>
   <small>W to accelerate · S to reverse · A / D to steer</small>
   {done||phase==='ready'?<button className="pill dark" onClick={start}>{done?'Race again':'Start race'} ↗</button>:<strong>{phase==='count'?'Get ready…':'Palm Bay'}</strong>}
  </div>
 </div>
}
