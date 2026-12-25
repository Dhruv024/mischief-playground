import React,{useEffect,useRef,useState} from 'react'
import {rooms,newRound,advance,action,near,tip} from './boo-game'
import {paintAttic} from './boo-render'
import {hauntSound} from './boo-sound'
import {hasSound,setSound,watchSound} from './sound'
import style from './boo-style'

function Icon({name}){
 const art={
  House:<><path d="M7 27 31 5 57 27 52 26v28H12V26Z" fill="#fca56a"/><path d="M24 54V35Q31 26 39 35V54ZM17 8v9l5-5V8Z" fill="#3b2843"/><circle cx="31" cy="21" r="5" fill="#ffecb0"/></>,
  Mirror:<><ellipse cx="32" cy="30" rx="20" ry="26" fill="#ffc667"/><ellipse cx="32" cy="30" rx="14" ry="20" fill="#aba8ff"/><path d="M24 33 36 18M29 39l10-14" stroke="#fff"/><path d="M20 51l-5 7m29-7 5 7"/></>,
  Hunter:<><path d="M5 55 10 61 37 36 30 29Z" fill="#9973b0"/><path d="M23 29 32 13 52 33 37 41Z" fill="#957ed0"/><ellipse cx="42" cy="23" rx="7" ry="15" transform="rotate(-45 42 23)" fill="#ffe591"/><path d="M51 10l4-5m1 13 6-1"/></>,
  'Free play':<path fill="#ffc44e" d="M30 5 37 23 57 24 42 37 47 57 30 46 13 57 18 37 4 24 24 23Z"/>,
  dash:<path fill="#ffde28" d="M33 6H50L37 25H51L17 59L27 35H13Z"/>,
  ghost:<><path fill="#fff5e1" d="M7 42C17 37 8 8 33 7C59 6 50 35 57 46Q58 58 46 52Q39 59 30 53Q22 60 16 51Q0 52 7 42Z"/><ellipse cx="29" cy="24" rx="5" ry="7" fill="white" strokeWidth="2.5"/><ellipse cx="41" cy="24" rx="5" ry="7" fill="white" strokeWidth="2.5"/><path d="M31 23v3m12-3v3"/><path d="M31 34Q35 36 40 33Q36 48 31 34Z" fill="#fd6481" strokeWidth="2"/></>,
  pause:<path d="M23 18v28m18-28v28" strokeWidth="10"/>,
  back:<path d="M29 14 10 32l19 18M10 32h43" strokeWidth="6"/>,
  sound:<><path fill="#ffd353" d="M7 24h11l15-13v42L18 40H7Z"/><path d="M41 22q10 10 0 20M49 14q17 18 0 36"/></>,
  muted:<><path fill="#d6cbda" d="M7 24h11l15-13v42L18 40H7Z"/><path d="M42 23l15 18m0-18L42 41"/></>,
  play:<path d="M17 9 53 32 17 55Z" fill="#27192b"/>
 }
 return <svg aria-hidden="true" viewBox="0 0 64 64" fill="none" stroke="#21172b" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">{art[name]}</svg>
}
function titleRound(){
 const s=newRound(1)
 s.hero.x=886;s.hero.y=683;s.hero.dir=1
 Object.assign(s.people[0],{x:1048,y:573,dir:1,fear:79,shock:1,at:-1})
 return s
}
const moves=['KeyA','KeyD','KeyW','KeyS','ArrowRight','ArrowLeft','ArrowDown','ArrowUp']
const fresh=()=>({keys:new Set(),x:0,y:0,stick:null,dest:null})
function axes(i){
 const down=(a,b)=>Number(i.keys.has(a)||i.keys.has(b))
 const x=i.x+down('KeyD','ArrowRight')-down('KeyA','ArrowLeft')
 const y=i.y+down('KeyS','ArrowDown')-down('KeyW','ArrowUp')
 return [x,y]
}
export function BooAttic({back,complete}){
 const view=useRef(),phase=useRef('title'),current=useRef(),input=useRef(fresh()),sound=useRef(),stick=useRef(),dash=useRef(),scare=useRef(),onDone=useRef()
 const [ready,loaded]=useState(false),[err,fail]=useState(false),[ui,screen]=useState('title'),[mode,pick]=useState(0),[aud,toggle]=useState(hasSound)
 const [best,setBest]=useState(()=>{try{return JSON.parse(localStorage.getItem('boo.best.v1'))||{}}catch{return {}}})
 if(!current.current)current.current=titleRound()
 onDone.current=complete
 const s=current.current,level=rooms[mode]
 function change(to){
  input.current=fresh();phase.current=to;screen(to)
  if(stick.current)stick.current.style.transform=''
  sound.current?.ambient(to==='game')
 }
 function start(which=mode,room=which%3,count=0){
  sound.current?.open()
  const r=current.current=newRound(which,room,count)
  pick(which);change('game')
  sound.current?.fx(0,690,.73)
  tip(r,room===1?'Cast from the red carpet!':room===2?'Avoid the beam. Dash through light!':'Float to a sparkle. Tap Boo to haunt it!',3.1)
  view.current?.focus({preventScroll:true})
 }
 function pause(){
  if(phase.current==='game')change('pause')
  else if(phase.current==='pause'){sound.current?.open();change('game');view.current?.focus({preventScroll:true})}
 }
 function home(){current.current=titleRound();change('title')}
 function press(which){
  if(phase.current!=='game')return
  const i=input.current
  action(current.current,which,...axes(i))
 }
 function drag(e){
  const i=input.current;if(e.pointerId!==i.stick)return
  const r=e.currentTarget.getBoundingClientRect(),x=e.clientX-(r.x+r.width/2),y=e.clientY-(r.y+r.height/2)
  const rad=r.width*.29,div=Math.max(Math.hypot(x,y),rad)
  i.x=x/div;i.y=y/div;i.dest=null
  stick.current.style.transform='translate('+i.x*rad+'px,'+i.y*rad+'px)'
 }
 function release(e){
  const i=input.current;if(i.stick!==e.pointerId)return
  i.x=i.y=0;i.stick=null;stick.current.style.transform=''
 }
 function tap(e){
  if(phase.current!=='game')return
  const r=e.currentTarget.getBoundingClientRect()
  const dest={x:(e.clientX-r.x)/r.width*1600,y:(e.clientY-r.y)/r.height*900}
  const mirror=current.current.room===1&&Math.abs(dest.x-1229)<92&&dest.y<546
  input.current.dest=mirror?{x:540,y:655}:dest
 }
 function flip(){
  sound.current?.open()
  const on=!hasSound();setSound(on);if(on)sound.current?.fx(14,800,.65)
 }
 useEffect(()=>{
  let raf=0,done=false,draw,last=0,prevScreen='',rendered=0
  const audio=sound.current=hauntSound(),el=view.current
  const unwatch=watchSound(toggle)
  function onKey(e){
   if(e.isComposing||e.ctrlKey||e.metaKey||e.altKey)return
   if(!['game','pause'].includes(phase.current))return
   if(e.code==='KeyP'){e.preventDefault();if(!e.repeat)pause();return}
   if(phase.current!=='game')return
   if(moves.includes(e.code)){
    e.preventDefault();input.current.keys.add(e.code);input.current.dest=null
   }else if(['Space','KeyE','ShiftLeft','ShiftRight','KeyQ'].includes(e.code)){
    if(e.target.closest?.('button')&&e.code==='Space'&&e.target.matches(':focus-visible'))return
    e.preventDefault();if(!e.repeat)press(['Space','KeyE'].includes(e.code)?'boo':'dash')
   }
  }
  function up(e){input.current.keys.delete(e.code)}
  function blur(){if(phase.current==='game')pause()}
  function hidden(){if(document.hidden)blur()}
  function resize(){
   const width=el.getBoundingClientRect().width||1100
   const w=Math.max(864,Math.min(1664,Math.round(width*Math.min(devicePixelRatio,1.65)/16)*16))
   if(el.width!==w){el.width=w;el.height=w*9/16;prevScreen=''}
  }
  const observer=new ResizeObserver(resize);observer.observe(el);resize()
  function frame(now){
   if(done)return
   raf=requestAnimationFrame(frame)
   const dt=last?Math.min(.12,(now-last)/1000):0;last=now
   const state=phase.current,r=current.current,i=input.current
   if(state==='game'){
    let [x,y]=axes(i)
    if(i.dest){
     const dx=i.dest.x-r.hero.x,dy=i.dest.y-r.hero.y,d=Math.hypot(dx,dy)
     if(d<22)i.dest=null
     else {x=dx/Math.max(77,d);y=dy/Math.max(77,d)}
    }
    for(let left=dt;left>0;left-=1/60)advance(r,Math.min(left,1/60),x,y)
    for(const args of r.sounds.splice(0))audio.fx(...args)
    if(dash.current){
     dash.current.style.setProperty('--cool',360*r.hero.charge/(r.free?.42:1.9)+'deg')
     scare.current.style.setProperty('--cool',360*r.hero.lock/(r.free?.5:1.15)+'deg')
     scare.current.classList.toggle('lit',!!near(r))
    }
    if(r.end&&!r.result){
     change(r.end);audio.fx(r.end==='win'?17:15)
     if(r.end==='win'){
      setBest(old=>{
       const next={...old,[r.mode]:Math.min(Math.round(r.finishTime??r.time),old[r.mode]??Infinity)}
       try{localStorage.setItem('boo.best.v1',JSON.stringify(next))}catch{}
       return next
      })
      onDone.current?.()
     }
    }
   }else if(state==='title'||state==='help'){
    r.time+=dt
    if(now-rendered<40&&state===prevScreen)return
   }else if(state===prevScreen)return
   draw.frame(r,state==='title'||state==='help');prevScreen=state;rendered=now
  }
  window.addEventListener('keydown',onKey);window.addEventListener('keyup',up)
  window.addEventListener('blur',blur);document.addEventListener('visibilitychange',hidden)
  paintAttic(el).then(p=>{
   if(done){p.dispose();return}
   draw=p;loaded(true);raf=requestAnimationFrame(frame)
  }).catch(e=>{if(!done){console.error(e);fail(true)}})
  return ()=>{
   done=true;cancelAnimationFrame(raf);observer.disconnect();draw?.dispose();audio.dispose();unwatch()
   window.removeEventListener('keydown',onKey);window.removeEventListener('keyup',up)
   window.removeEventListener('blur',blur);document.removeEventListener('visibilitychange',hidden)
  }
 },[])
 const audioButton=<button type="button" className="ba-round ba-mute" aria-label={aud?'Mute sound':'Turn sound on'} onClick={flip}><Icon name={aud?'sound':'muted'}/></button>
 const actionBtn=(name,ref,fn,title)=><button ref={ref} className={'ba-round ba-'+name} title={title} aria-label={title}
  onPointerDown={e=>{e.preventDefault();press(fn)}} onClick={e=>{if(!e.detail)press(fn)}}><Icon name={name}/></button>
 const win=ui==='win'
 return <section className="ba-scene" aria-label="Boo’s Attic" data-no-lens="">
  <style>{style}</style>
  <canvas ref={view} tabIndex="-1" onPointerDown={tap} aria-label="Haunted rooms. Move with WASD or arrows. Space scares. Shift dashes."/>
  {ui==='title'&&<>
   <div className="ba-fade"/>
   <button className="ba-round ba-back" aria-label="Back to island" data-game-pause="" onClick={back}><Icon name="back"/></button>
   {audioButton}
   <button className="ba-round ba-help" aria-label="How to play" onClick={()=>change('help')}>?</button>
   <div className="ba-cover">
    <h1><span>Boo’s</span> <em>Attic</em></h1>
    <div className="ba-levels" aria-label="Choose your haunt">
     {rooms.map((r,n)=><button key={n} style={{'--paper-color':r.color}} aria-pressed={mode===n} onClick={()=>{pick(n);sound.current?.open();sound.current?.fx(12,800,.36,1+n*.11)}}><Icon name={r.short}/>{r.name}{best[n]!=null&&<b>✓</b>}</button>)}
    </div>
    <p>{level.help}</p>
    <button className="ba-go" disabled={!ready} onClick={()=>change('help')}><Icon name="play"/>{err?'Artwork unavailable':ready?'Start haunting':'Waking Boo…'}</button>
   </div>
  </>}
  {ui==='help'&&<div className="ba-shade">
   <div className="ba-paper">
    <button className="ba-round ba-return" aria-label="Back" data-game-pause="" onClick={home}><Icon name="back"/></button>
    <div className="ba-sign"><Icon name={level.short}/></div>
    <h2>{level.name}</h2>
    <p>{level.help}</p>
    <div className="ba-lesson">
     <div><b>✥</b><span><strong>Float</strong>Drag the stick, tap a spot or use WASD.</span></div>
     <div><Icon name="ghost"/><span><strong>Scare</strong>Get near a sparkle or guest. Tap the ghost button or press Space.</span></div>
     <div><Icon name="dash"/><span><strong>Dash</strong>Tap the bolt or press Shift for a burst of speed.</span></div>
    </div>
    <p className="ba-tip">Switch tricks to fill a guest’s fear bar faster.</p>
    <button className="ba-go" onClick={()=>start()}><Icon name="play"/>Let’s go!</button>
   </div>
  </div>}
  {ui==='game'&&<>
   <button className="ba-round ba-pause" data-game-pause="" aria-label="Pause" onClick={pause}><Icon name="pause"/></button>
   <div className="ba-stick" role="group" aria-label="Move Boo" onPointerDown={e=>{e.preventDefault();e.currentTarget.setPointerCapture(e.pointerId);input.current.stick=e.pointerId;drag(e)}} onPointerMove={drag} onPointerUp={release} onLostPointerCapture={release} onPointerCancel={release}><i ref={stick}/></div>
   {actionBtn('ghost',scare,'boo','Scare (Space)')}
   {actionBtn('dash',dash,'dash','Dash (Shift)')}
  </>}
  {ui==='pause'&&<div className="ba-shade">
   {audioButton}
   <div className="ba-paper ba-small">
    <div className="ba-sign"><Icon name="ghost"/></div>
    <h2>Haunt paused</h2>
    <p>{s.free?rooms[s.room].name:level.name} · {s.score} scared</p>
    <button className="ba-go" data-game-pause="" onClick={pause}><Icon name="play"/>Resume</button>
    {s.free&&<button onClick={()=>start(3,(s.room+1)%3,s.number+1)}>Next room →</button>}
    <button onClick={()=>start(mode,s.room,s.number)}>Restart</button>
    <button onClick={home}>Choose a haunt</button>
    <button onClick={back}>Back to island</button>
   </div>
  </div>}
  {(win||ui==='lost')&&<div className="ba-shade">
   <div className="ba-paper ba-small">
    <div className="ba-sign"><Icon name={win?'Free play':'ghost'}/></div>
    <h2 style={{color:win?'#12704f':'#b73148'}}>{win?'Spooktacular!':s.lives?'Time’s up!':'Caught!'}</h2>
    <p>{s.score}/{s.goal} scared · Best combo ×{s.combo}</p>
    <p className="ba-tip">{win?'Personal best · '+best[mode]+'s':s.room===2?'Haunt the spirit jar to blind the hunter.':'Try two different objects in a row.'}</p>
    <button className="ba-go" onClick={()=>start(win?(mode+1)%3:mode)}><Icon name="play"/>{win?'Next haunt':'Try again'}</button>
    {win&&<button onClick={()=>start(mode,s.room,s.number+1)}>Remix guests</button>}
    <button data-game-pause="" onClick={home}>Choose a haunt</button>
    <button onClick={back}>Back to island</button>
   </div>
  </div>}
 </section>
}

