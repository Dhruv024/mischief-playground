import React,{useEffect,useRef,useState} from 'react'
function useRound(){return [async (_,ready)=>ready({}),null]}
import {announceResult} from './result-banner'
import {touchGames,useGameTime} from './game-menu'
import {activeShot,clamp,difficulties,prizes,river,step,jumpDelay,canJump,voyageMoves} from './river'
import {render} from './boat-art'
import postcard from './patch-postcard.webp'
import {openLagoon,prepareArt} from './lagoon'
import {riverSounds} from './boat-sound'

function UpArrow(){
 return <svg viewBox="0 0 42 38" width="38" height="34" aria-hidden="true" stroke="#231b25" strokeWidth="3.2" strokeLinejoin="round" strokeLinecap="round" fill="#fff9e6">
  <path d="M4 20 21 3l17 17-10-1v11H14V19Z"/><path d="M14 35h14"/>
 </svg>
}
function SailingGuide(){
 return <div className="peGuide">
  <div className="peHands" aria-hidden="true">
   <div><div className="peStick"><i/></div></div>
   <div><div className="peJump"><UpArrow/></div></div>
  </div>
  <div className="peLabels"><b>Slide to steer</b><b>Tap to jump</b></div>
  <p>Jump over rocks, logs, whirlpools and charging crocs. <strong>Steer out of red</strong> for cannonballs, sharks and tentacles!</p>
 </div>
}
function Helm({stick,leap,game}){
 const finger=useRef(null)
 function reset(e){
  if(e.pointerId!==finger.current)return
  finger.current=null
  stick.current=0
  e.currentTarget.style.removeProperty('--rudder')
 }
 function steer(e){
  if(e.type==='pointerdown'){
   if(finger.current!==null)return
   finger.current=e.pointerId
   e.currentTarget.setPointerCapture(e.pointerId)
  }
  if(e.pointerId!==finger.current)return
  const r=e.currentTarget.getBoundingClientRect()
  const offset=clamp((e.clientX-r.left-r.width/2)/(r.width*.32),-1,1)
  stick.current=Math.abs(offset)<.21?0:offset
  e.currentTarget.style.setProperty('--rudder',offset*61+'%')
 }
 useEffect(()=>()=>{stick.current=0;leap.current=false},[])
 const ready=canJump(game)
 const progress=clamp(1-(game.nextJump-game.frame-1)/jumpDelay,0,1)
 return <div className="peHelm">
  <div className="peStick" role="slider" aria-label="Steer boat left or right" aria-valuemin="-1" aria-valuemax="1" aria-valuenow={Math.sign(stick.current)} tabIndex={0}
   onPointerDown={steer} onPointerMove={steer} onLostPointerCapture={reset} onPointerCancel={reset} onPointerUp={reset}>
   <i/>
  </div>
  <button className="peJump" aria-label="Jump" aria-disabled={!ready} style={{'--charge':progress+'turn'}}
   onPointerDown={e=>{if(e.button===0&&canJump(game))leap.current=true}}
   onClick={e=>{if(!e.detail&&canJump(game))leap.current=true}}>
   <UpArrow/><b>{game.air?'Air!':ready?'Jump':'Wait'}</b>
  </button>
 </div>
}

function records(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
function alertFor(s){
 const n=s.frame,a=s.swings.at(-1)
 if(s.end)return s.end==='treasure'?'Land ahoy!':'Overboard!'
 if(a&&a.t>n)return a.kraken?'Tentacle! Dodge red!':'Shark! Dodge red!'
 const shell=activeShot(s,n)
 if(shell&&shell.t>n)return 'Cannon '+(shell.index+1)+'/'+shell.count+'! Dodge red!'
 const croc=s.rows.find(o=>o.id===3&&n>=o.t-49&&n<o.t)
 if(croc)return croc.t-n>19?'Croc chase!':s.air&&s.vz>0?'Hold tight!':!canJump(s)?'Dodge!':'Jump now!'
 if(n>=1500&&n<1507)return 'Kraken!'
 if(s.hit&&n-s.hit<32)return 'My hat!'
 if(s.air)return 'Wheeee!'
 if(s.waves.some(t=>t>n&&t-n<38))return 'Big wave!'
 if(s.current)return n<900?'Current →':'Current ←'
 return n>1500?'Kraken chase!':n<75?'Steer clear!':'Treasure Island'
}
export function Boathouse({begin,pay,player,back}){
 const playTime=useGameTime()
 const [launch,status]=useRound(begin),[audio]=useState(riverSounds)
 const key='mischief.pirate.best.'+player
 const [best,save]=useState(()=>records(key)),[level,pick]=useState(2)
 const [s,set]=useState(null),[paused,pause]=useState(false),[sound,toggle]=useState(true)
 const [done,finish]=useState(false),[,redraw]=useState(0)
 const [ready,load]=useState(false)
 useEffect(()=>{
  let here=true
  prepareArt().then(()=>{if(here)load(true)},()=>{if(here)load('fallback')})
  return ()=>{here=false}
 },[])
 const stick=useRef(0),leap=useRef(false)
 const trips=useRef(0),view=useRef(),last=useRef({}),field=useRef(),keys=useRef(new Set()),target=useRef(null)
 function reset(){
  audio.stop();audio.pause(false);pause(false);finish(false);set(null);keys.current.clear();target.current=null;stick.current=0;leap.current=false
 }
 function sail(){
  reset();audio.start()
  launch('river:'+level,run=>{
   const game=river(level,run.seq);game.id=performance.now();game.trip=trips.current++
   game.ticket=run.ticket
   audio.play('river');set(game)
  })
 }
 function result(){
  const win=s.end==='treasure'
  audio.stop();audio.play(s.end)
  const next={...best,[level]:Math.max(best[level]||0,s.frame)}
  save(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{}
  announceResult(win)
  if(win)pay(prizes[level],{ticket:s.ticket,moves:voyageMoves(s)})
 }
 useEffect(()=>()=>audio.close(),[])
 useEffect(()=>{
  if(!s)return
  const scene=view.current=ready===true?openLagoon(field.current,s.trip):null
  last.current={x:s.x,v:s.v,air:s.air}
  return ()=>{scene?.close();view.current=null}
 },[s])
 useEffect(()=>{
  if(!s)return
  let id,timer,prev=performance.now(),debt=0,pressure=0
  const held=keys.current
  const clear=()=>{held.clear();target.current=null;stick.current=0;leap.current=false}
  const stop=()=>{if(!s.end){clear();pause(true)}}
  const key=e=>{
   if(playTime.paused)return
   if(e.code==='KeyP'&&e.type==='keydown'&&!e.repeat&&!s.end){pause(p=>!p);return}
   if(!paused&&!s.end&&e.code==='Space'&&!e.target.closest?.('button:not(.peJump):focus-visible')&&!e.altKey&&!e.metaKey&&!e.ctrlKey){
    e.preventDefault()
    if(e.type==='keydown'&&!e.repeat&&canJump(s))leap.current=true
    return
   }
   if(paused||s.end||!['ArrowLeft','ArrowRight','KeyA','KeyD'].includes(e.code))return
   e.preventDefault()
   if(e.type==='keydown')held.add(e.code)
   else held.delete(e.code)
  }
  const visibility=()=>{if(document.hidden)stop()}
  function tick(now){
   debt+=clamp(now-prev,0,180);prev=now
   while(debt>=1000/30&&!s.end){
    const dist=target.current*100-s.x-4*s.v
    if(stick.current)pressure+=Math.abs(stick.current)
    else pressure=0
    const thrust=pressure>=1?Math.sign(stick.current):0
    if(thrust)pressure-=1
    const input=stick.current?thrust:target.current!=null?(Math.abs(dist)>570?Math.sign(dist):0):
     Number(held.has('KeyD')||held.has('ArrowRight'))-Number(held.has('KeyA')||held.has('ArrowLeft'))
    // Ease up on the rudder one stroke in five, preserving the server replay.
    const lastStep=last.current
    lastStep.x=s.x;lastStep.v=s.v;lastStep.air=s.air
    step(s,(s.frame%5===3&&Math.sign(s.v)===input)?0:input,audio.play,leap.current);leap.current=false;debt-=1000/30
    if(s.frame%3===0||s.end||s.frame===s.nextJump-jumpDelay||s.frame===s.nextJump-1)redraw(s.frame)
   }
   const canvas=field.current
   if(!canvas)return
   if(view.current)view.current.paint(s,s.end?1:debt*.03,last.current)
   else{
   const height=matchMedia('(max-width:620px) and (orientation:portrait)').matches?940:540
   if(canvas.height!==height)canvas.height=height
   render(canvas.getContext('2d'),s,height)
   }
   if(s.end){
    // Finish Patch's look back on the last lost heart. Freeze the river and
    // move log immediately, and settle the result exactly once.
    if(s.end==='sunk'&&view.current){
     const eventTime=now
     const startled=time=>{
      const reaction=Math.min(9,(time-eventTime)*.03)
      view.current?.paint(s,1,last.current,reaction)
      if(reaction<9)id=requestAnimationFrame(startled)
     }
     id=requestAnimationFrame(startled)
    }
    result();timer=setTimeout(()=>finish(true),1810)
   }else id=requestAnimationFrame(tick)
  }
  audio.pause(paused)
  if(!paused&&!s.end){if(document.hidden||playTime.paused)stop();else id=requestAnimationFrame(tick)}
  window.addEventListener('blur',stop);document.addEventListener('visibilitychange',visibility)
  window.addEventListener('keydown',key);window.addEventListener('keyup',key)
  return ()=>{
   cancelAnimationFrame(id);clearTimeout(timer);clear()
   window.removeEventListener('blur',stop);document.removeEventListener('visibilitychange',visibility)
   window.removeEventListener('keydown',key);window.removeEventListener('keyup',key)
  }
 },[s,paused])
 function drag(e){
  if(touchGames||!e.isPrimary||paused||s.end)return
  if(e.type==='pointerdown')e.currentTarget.setPointerCapture(e.pointerId)
  if(!e.currentTarget.hasPointerCapture(e.pointerId))return
  const box=e.currentTarget.getBoundingClientRect()
  target.current=clamp((e.clientX-box.left)/box.width*780-90,46,554)
 }
 const won=s?.end==='treasure',msg=s&&alertFor(s)
 return <div className={'pe'+(touchGames?' peTouch':'')+(s?' voyaging':'')}>
  <div className="peBar">
   <button onClick={s?reset:back}>{s?'← Dock':'← Island'}</button>
   <strong>Patch’s Boathouse</strong>
   <button aria-label="River sound" aria-pressed={sound} onClick={()=>{
    audio.mute(sound);toggle(!sound)
    if(!sound&&s&&!s.end)audio.play('river')
   }}>Sound {sound?'on':'off'}</button>

  </div>
  {!s?<section className="peDock">
   {touchGames?<SailingGuide/>:<div className="pePrint"><img src={postcard} alt="Patch and a shark by the boathouse" draggable="false"/><b>60 seconds at sea</b></div>}
   <div className="peMenu">
    <h3>Pirate Escape<em>!</em></h3>
    <p>{touchGames?'Stay afloat for 60 seconds. Keep at least one heart!':'Last 60 seconds. Jump over charging crocs and obstacles. Steer out of red to dodge cannonballs, sharks and tentacles!'}</p>
    <div className="peModes">{difficulties.map((name,i)=><button key={i} disabled={i===3&&best[2]!==1800} aria-pressed={level===i} onClick={()=>pick(i)}>
     {name}<small>{i===3&&best[2]!==1800?'Beat Hard first':'+'+prizes[i]+' Ink'}</small>
    </button>)}</div>
    {!touchGames&&<div className="peKeys">Drag or use <kbd>A</kbd> <kbd>D</kbd> to steer · <kbd>Space</kbd> to jump</div>}
    <button className="peGo" disabled={!ready||!!status&&status.props.children==='Getting ready…'} onClick={sail}>{ready?'Set sail →':'Loading artwork…'}</button>
    {status||<small>Best on {difficulties[level]} · {best[level]?(best[level]/30).toFixed(1)+'s':'No voyage yet'}</small>}
   </div>
  </section>:<>
   <div className="peSea">
    <canvas key={s.id} ref={field} width="780" height="540" className="peView" aria-label={touchGames?"Steer with the left joystick and jump on the right":"Drag or use the arrow keys to steer, Space to jump"}
     onPointerDown={drag} onPointerMove={drag} onLostPointerCapture={()=>target.current=null} />
    {touchGames&&!paused&&!s.end&&<Helm stick={stick} leap={leap} game={s}/>}
    <div className="peHud">
     <span aria-label={s.lives+' lives'}>{[1,2,3].map(i=><svg viewBox="0 0 50 48" key={i} aria-hidden="true">
      <path d="M25 45C14 38 2 27 3 16C3 2 18 0 25 10C32 -1 47 2 47 16C47 28 33 41 25 45Z" fill={s.lives>=i?'#ff4f3d':'#eee'} stroke="#141319" strokeWidth="4.4"/>
      <path d="M10 16Q11 12 15 11" fill="none" stroke="#fff7d7" strokeWidth="3" strokeLinecap="round"/>
     </svg>)}</span>
     <svg className="peWatch" viewBox="0 0 170 122" aria-hidden="true">
      <g stroke="#171519" strokeWidth="6.4" strokeLinejoin="round">
       <path fill="#fad384" d="M75 33V16h20v17M23 50 13 36q-4-5 5-11t12-2l8 14Z"/>
       <path fill="#ffdf9f" d="M66 21Q62 5 72 5L97 5Q108 4 104 21Z"/>
       <path fill="#fff1cf" d="M7 74Q5 26 77 22Q148 17 161 61C177 114 123 116 87 116Q5 118 7 74Z"/>
      </g>
      <path fill="#ffdfac" d="M14 66Q13 38 54 33Q20 46 21 66ZM37 99Q83 113 135 99Q99 123 37 99Z"/>
      <text x="85" y="89" textAnchor="middle" fontSize="57" fontWeight="bold" stroke="#171519" strokeWidth="1.8" fill="#171519">{Math.ceil((1800-s.frame)/30)}s</text>
     </svg>
     <button data-game-pause disabled={!!s.end} aria-label={paused?'Resume voyage':'Pause voyage'} onClick={()=>pause(!paused)}><svg viewBox="0 0 100 100" aria-hidden="true">
       <path d="M5 51C3 25 24 5 49 5C73 3 95 21 95 49C96 74 79 95 51 95C25 96 6 78 5 51Z" stroke="#151417" strokeWidth="7.5" fill="#ffdd39"/>
       <path d="M16 43Q18 31 30 23" stroke="#fff9bf" fill="none" strokeWidth="4" strokeLinecap="round"/>
       {paused?<path d="m39 30 33 20-33 20Z" fill="#151417"/>:<path d="M39 36v28m22-28v28" stroke="#151417" strokeWidth="13" strokeLinecap="round"/>}
      </svg></button>
     {!paused&&msg!=='Treasure Island'&&msg!=='Steer clear!'&&!s.end&&<strong key={msg}>{msg}</strong>}
    </div>
    {(paused||done)&&<div className="peShade"><div className="peSlip">
     <h3>{paused?'Anchors down!':won?'Treasure found!':'Overboard!'}</h3>
     <p>{difficulties[level]} · {(s.frame/30).toFixed(1)}s at sea</p>
     <p>{paused?'Patch is taking a catnap.':won?level===2?'Nightmare unlocked!':'Patch made it to the island!':'Start the turn early. The boat keeps drifting!'}</p>
     <button className="peGo" onClick={paused?()=>pause(false):sail}>{paused?'Keep sailing':'Sail again'}</button>
     <button onClick={paused?sail:reset}>{paused?'Restart':'Pick difficulty'}</button>
    </div></div>}
   </div>
  </>}
 </div>
}

