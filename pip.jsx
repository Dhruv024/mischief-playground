import React,{useEffect,useRef,useState} from 'react'
import {credit,recordInk} from './economy'
import {grove} from './pip-forest'
import {input,drive,start,stepTime,update,hint,doorway,takeShortcut} from './pip-run'
import {forestAudio} from './pip-sound'
import {useGameTime,touchGames} from './game-menu'
import {hasSound,watchSound} from './sound'
import groveArt from './pip-grove.webp'

function Hearts({lives}){
 return <div className="pipLives" aria-label={lives+' hearts'}>{[1,2,3].map(i=>
  <svg key={i} viewBox="0 0 88 79" aria-hidden="true" style={{opacity:lives>=i?1:.52}}>
   <path d="M44 75 Q20 57 9 43 C-10 18 20 -13 44 14 C65 -13 98 16 79 43 Q66 61 44 75Z" stroke="#160d0a" strokeWidth="6" fill={lives>=i?'#ff432c':'#463438'}/>
   <path d="M16 26Q18 20 24 19" stroke="#fff9e9" strokeWidth="8" strokeLinecap="round"/>
  </svg>)}</div>
}
function Trail({info}){
 return <>
  <div className="pipTrail" role="progressbar" aria-label="Journey to the nest" aria-valuemin={0} aria-valuemax={100} aria-valuenow={info.percent}>
   <i style={{width:info.percent+'%'}}/>
   <svg viewBox="0 0 60 64" aria-hidden="true" stroke="#241810" strokeWidth="5" strokeLinejoin="round">
    <path d="M12 59V6M13 10Q25 1 45 13L56 15L42 23L51 36Q24 24 13 33Z" fill="#ff654f"/><circle cx="12" cy="7" r="5" fill="#ffcc55"/>
   </svg>
  </div>
  {info.buff&&<b className="pipBuff">{info.buff}</b>}
  {info.storm&&<b className="pipQuest">{info.boss===3?'♫ Song saved!':'Oaks '+info.boss+'/3'}</b>}
 </>
}
function Score({info,pause,playing}){
 return <div className="pipHud">
  <Hearts lives={info.lives}/>
  <div className="pipSong" aria-label={info.count+' notes, goal 5'}><svg viewBox="0 0 60 54" aria-hidden="true"><path d="M20 7L54 9L49 39C47 49 30 51 31 41Q32 33 42 34L45 18L27 16L22 43C20 53 2 53 5 43Q7 35 16 36Z" fill="#ffb509" stroke="#1d1008" strokeWidth="4" strokeLinejoin="round"/></svg><b key={info.count} data-extra={info.count>5||undefined}>{info.count>5?'✓ '+info.count:info.count+'/5'}</b></div>
  <Trail info={info}/><b className="pipGems"><Gem/> {info.diamonds||0}</b>
  <button className="pipPause" data-game-pause="" aria-label={playing?'Pause':'Resume'} onClick={pause}><i/><i/></button>
 </div>
}
function display(s){
 const buff=[s.feather&&'2× jump',s.bubble&&'Shield',s.chilli>s.t&&'Rush',s.web>s.t&&'Sticky'].filter(Boolean).join(' · ')
 return {diamonds:s.diamonds,percent:Math.round(s.far*100),lives:s.lives,count:s.count,tip:hint(s),door:doorway(s)&&s.floor.end-s.x>180,boss:s.hits,storm:s.storm>.15,buff}
}
const startHud={percent:0,lives:3,count:0,tip:''}
const action={KeyW:'jump',ArrowUp:'jump',Space:'jump',KeyA:'left',ArrowLeft:'left',KeyD:'right',ArrowRight:'right',KeyS:'down',ArrowDown:'down'}
const commands=[['left','A','Back'],['right','D','Run'],['down','S','Duck'],['jump','W','Jump']]
function Arrow({dir}){
 return <svg aria-hidden="true" viewBox="0 0 36 36"><path d="M18 31L18 5M5 18Q12 11 18 5Q25 12 31 18" transform={'rotate('+({left:-90,right:90,down:180,jump:0}[dir])+' 18 18)'} fill="none" stroke="currentColor" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"/></svg>
}
function Gem(){
 return <svg viewBox="0 0 40 36" aria-hidden="true" stroke="#22130f" strokeLinejoin="round">
  <path d="M3 13L11 4H30L37 13L20 33Z" fill="#56dfff" strokeWidth="3.5"/>
  <path d="M5 13H35M12 5L15 13L20 31L26 13L30 5M15 13L20 5L26 13" strokeWidth="1.5" fill="#efffff"/>
 </svg>
}
function Hat(){
 return <svg className="pipHat" viewBox="0 0 88 84" aria-hidden="true" stroke="#24150d" strokeWidth="4" strokeLinejoin="round" strokeLinecap="round">
  <path fill="#fbbc20" d="M18 15Q30 41 17 73Q42 48 76 56Q53 21 18 15Z"/>
  <path fill="#ffec72" d="M28 27Q36 44 26 57L43 49Z" stroke="none"/>
  <path fill="#ffe572" d="M15 69Q39 42 75 52Q83 54 79 62Q43 54 21 78Q14 79 15 69Z"/>
  <path fill="#fff6df" d="M7 12Q2 6 12 7Q14 0 20 6Q31 3 27 13Q34 18 25 22Q19 30 14 22Q2 26 6 17Q0 14 7 12Z"/>
  <g transform="translate(19 39) rotate(-23) scale(.82)"><path d="M3 13L11 4H30L37 13L20 33Z" fill="#45d8f6"/><path d="M5 13H35M12 5L15 13L20 30L26 13L30 5" fill="white" strokeWidth="2"/></g>
  <path className="pipGlint" fill="#fff39b" strokeWidth="2.6" d="M67 4Q67 17 79 18Q68 19 67 31Q66 20 55 18Q66 17 67 4Z"/>
 </svg>
}
function Medal(){
 return <svg viewBox="0 0 72 82" aria-hidden="true" stroke="#291713" strokeWidth="4" strokeLinejoin="round">
  <path fill="#ef7047" d="M19 45L11 77L27 71L34 80L38 49L45 79L53 70L67 72L55 42Z"/>
  <circle cx="36" cy="33" r="29" fill="#ffca37"/><path fill="#ff594e" d="M36 49C-2 25 30 13 36 25C47 11 73 28 36 49Z"/>
  <path d="M17 21Q20 15 29 13" fill="none" stroke="#fffad2" strokeLinecap="round"/>
 </svg>
}
function Glasses(){
 return <svg viewBox="0 0 84 80" aria-hidden="true" stroke="#281812" strokeWidth="4" strokeLinecap="round">
  <path d="M5 37L10 20L17 20M78 37L74 20L68 21M35 38Q41 32 49 38" fill="none"/>
  {[22,62].map(x=><g key={x}><circle cx={x} cy="42" r="17" fill="#ffca37"/><circle cx={x} cy="42" r="13" fill="#7de9ff" strokeWidth="2"/>
   <path d={'M'+(x-8)+' 44l9 -10m-6 15 4 -4'} stroke="#fff"/></g>)}
 </svg>
}
function Kicks(){
 return <svg viewBox="0 0 84 80" aria-hidden="true" stroke="#281812" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round">
  <g transform="rotate(-14 44 43)">
   <path d="M17 55L20 19Q28 31 43 21L52 36Q74 35 74 55Z" fill="#5bd8fa"/>
   <path d="M15 49Q40 55 75 48V59Q42 66 14 58Z" fill="#fff9d7"/>
   <path d="M31 41Q18 49 5 29L21 33L18 26L34 32Z" fill="#ffcd27" strokeWidth="3"/>
   <path d="M43 31L39 37M51 36L47 42" stroke="#fffeef"/>
  </g>
 </svg>
}
function Scarf(){
 return <svg viewBox="0 0 84 80" aria-hidden="true" stroke="#281812" strokeWidth="4" strokeLinejoin="round">
  <path d="M43 33Q39 48 9 50L17 57L10 67Q42 62 50 39L49 71L59 65L67 69Q66 39 54 28Z" fill="#fb4859"/>
  <path d="M25 47L31 61M50 54L65 51" stroke="#ffdc51"/>
  <path d="M15 19Q44 3 71 20V36Q42 52 14 35Z" fill="#c72951"/>
  <path d="M15 19Q43 30 71 20V36Q42 52 14 35Z" fill="#ff6a59"/>
  <g transform="translate(41 23) scale(.63)"><path d="M3 13L11 4H30L37 13L20 33Z" fill="#56dfff"/><path d="M5 13H35" stroke="white"/></g>
 </svg>
}
const prizes=[
 [3,'Golden Hat',Hat],[6,'Crystal Glasses',Glasses],[8,'Wing Shoes',Kicks],[10,'Ruby Scarf',Scarf]
]
function Shelf({trail}){
 const next=prizes.find(([at])=>at>trail.gems)
 return <div className="pipShelf">
  <div className="pipMilestones">
   {prizes.map(([at,name,Icon])=><span key={at} className={trail.gems>=at?'pipWorn':''}>
    <Icon/><b>{name}</b><small><Gem/>{at}{trail.gems>=at?' ✓':''}</small>
   </span>)}
  </div>
  <div className="pipSummary"><span>{trail.gems}/10 diamonds{next?'':' · Full set!'}</span>
   <span><Medal/>{trail.flawless?'Flawless Victory ✓':'No hearts lost → badge'}</span>
  </div>
 </div>
}
function FlightGuide({ready,start,trail,message}){
 const [details,more]=useState(false)
 return <div className="pipShade pipGuideShade">
  <section className="pipGuide" role="region" aria-label="Controls and game guide">
   <div className="pipTape">Flight guide</div>
   <h3>{details?'Forest secrets':'Treetop Escape'}</h3>
   {details?<ul>
    <li>Hold Run past the coconut shadow and cracks. Jump over gaps, snakes and webs. Hold Jump to glide.</li>
    <li>Duck under bees, spiders and crows. Duck on red eyes to break all 3 striped branches in the storm.</li>
    <li>{touchGames?'Tap a house':'Click a house or press E'} to skip ahead. Use 0, 1 or 2 shortcuts for 3, 2 or 1 diamonds. Finish the run to save them.</li>
    <li>Notes give 100 points, diamonds 500 and a rescue 1,200. Five notes also heal a heart.</li>
    <li>Win for 6 Ink. Score 3,000 for 10, 5,000 for 16 or 6,000 for 20. Only your best tier pays each day, within the daily limit.</li>
   </ul>:<>
    <p>Bring <b>5 notes</b> home. Duck when eyes turn red!</p>
    <div className="pipKeys">
     {commands.map(([dir,key,name])=><div key={dir}><kbd>{touchGames?<Arrow dir={dir}/>:key}</kbd><b>{name}</b></div>)}
    </div>
    <p>Hold Run to move. Hold Jump to glide.</p>
    <Shelf trail={trail}/>
    {trail.best>0&&<small>Best rescue · {trail.best} points</small>}
   </>}
   {message&&<small role="status">{message}</small>}
   <div className="pipActions">
    <button className="pipMore" onClick={()=>more(!details)}>{details?'← Controls':'Forest tips'}</button>
    <button className="pipStart" disabled={ready!==true} onClick={start}>{ready==='error'?'Art unavailable':ready?'Start  ▶':'Loading…'}</button>
   </div>
  </section>
 </div>
}
const demoKey='pip-treetop-local'
function demoWorld(){
 try{return JSON.parse(localStorage.getItem(demoKey))||{ink:0}}catch{return {ink:0}}
}
function achievements(w){
 const a=w?.pipTrail
 return {gems:Math.max(0,Math.min(10,Number(a?.gems)||0)),best:Number(a?.best)||0,flawless:a?.flawless===true,day:a?.day,earned:Number(a?.earned)||0}
}
function prize(score){
 if(score>=6000)return ['Gold',20]
 if(score>=5000)return ['Silver',16]
 if(score>=3000)return ['Bronze',10]
 return ['Rescue',6]
}
function localAward(w,s){
 const now=new Date(),day=Date.UTC(now.getFullYear(),now.getMonth(),now.getDate())/86400000
 const a=achievements(w),won=s.state==='won',prior=a.day===day?a.earned:0
 const gain=credit(day,w,won?Math.max(0,prize(s.score)[1]-prior):0)
 const delta=gain.ink-w.ink
 return {...gain,...recordInk(w,delta,2,'Pip’s Treehouse'),pipTrail:{
  day,earned:prior+delta,gems:Math.min(10,a.gems+s.diamonds),best:Math.max(a.best,won?s.score:0),
  flawless:a.flawless||(won&&s.damageTaken===0)
 }}
}
export function Treehouse({back,melody,world,change:patchWorld,transact,begin}){
 const [demo,saveDemo]=useState(()=>world?null:demoWorld()),profile=useRef()
 profile.current=world||demo
 const trail=achievements(profile.current)
 const lock=useRef(false),[busy,waiting]=useState(false),[message,notify]=useState('')
 const [mode,setMode]=useState('home'),[ready,loaded]=useState(false),[info,hud]=useState(startHud)
 const [sound,toggleSound]=useState(true),[globalSound,globalToggle]=useState(hasSound)
 const clock=useGameTime(),canvas=useRef(),session=useRef(),status=useRef('home'),audio=useRef(null)
 const soundRef=useRef(true),runningKeys=useRef(new Set())
 const drawing=useRef(null),grip=useRef(new Map()),frame=useRef(0)
 if(!audio.current)audio.current=forestAudio()
 const mixer=audio.current
 function change(m){
  status.current=m;setMode(m)
  grip.current.clear()
  if(session.current){input(session.current,false);drive(session.current,0,false)}
  mixer.level(soundRef.current,m==='run'||m==='won'||m==='lost')
 }
 async function launch(){
  if(!drawing.current||lock.current)return
  lock.current=true;waiting(true);notify('');mixer.reset();mixer.level(soundRef.current,true)
  try{
   const ticket=begin?await begin('pip:1'):null
   if(!drawing.current)return
   if(transact&&(!ticket?.ticket||!Number.isInteger(ticket?.seq?.[0])))throw Error('Round unavailable')
   const seed=ticket?.seq[0]??Math.floor(Math.random()*1073741824)
   session.current=Object.assign(start(seed),{equipped:achievements(profile.current).gems,record:!!ticket,ticket:ticket?.ticket,seed})
   frame.current=0;hud(startHud);change('run');for(const key of runningKeys.current)press(key,'right')
   canvas.current.focus({preventScroll:true})
  }catch(e){mixer.level(false,false);notify(e.fair||'Couldn’t open this run. Check your connection and retry.')}
  finally{lock.current=false;waiting(false)}
 }
 async function settleRun(s){
  if(s.submitted||s.state!=='won'&&!s.diamonds)return
  s.submitted=true;lock.current=true;waiting(true);notify('Saving your flight…')
  const w=profile.current,old=achievements(w)
  try{
   let stats,delta
   if(transact){
    const {ticket,seed,ticks,events}=s
    const result=await transact('game','pip',{ticket,pip:{ticket,seed,ticks,events},moves:[]})
    stats=result.wallet.pipTrail;delta=result.delta
   }else{
    const patch=localAward(w,s)
    stats=patch.pipTrail;delta=patch.ink-w.ink
    if(patchWorld)patchWorld(patch)
    else{
     const next={...w,...patch}
     saveDemo(next)
     localStorage.setItem(demoKey,JSON.stringify(next))
    }
   }
   const lines=[]
   if(s.state==='won'){
    const [tier,amount]=prize(s.score)
    lines.push(tier+' · +'+delta+' Ink'+(delta<amount?(stats.earned<amount?' (daily limit)':' (daily best)'):''))
    if(!s.damageTaken)lines.push('♥ Flawless Victory')
   }
   for(const [at,name] of prizes)if(old.gems<at&&stats.gems>=at)lines.push(name+' unlocked!')
   if(s.diamonds&&old.gems<10)lines.push(stats.gems+'/10 diamonds')
   notify(lines.join('  ·  '))
  }catch(e){notify(e.fair||'Couldn’t save this run. Check your connection.')}
  finally{waiting(false);lock.current=false}
 }
 function enter(){
  if(status.current!=='run'||clock?.paused||!session.current)return
  if(takeShortcut(session.current,mixer.play)){
   hud(display(session.current))
   canvas.current.focus({preventScroll:true})
  }
 }
 function canvasDown(e){
  if(!playing||e.button!==0||clock?.paused)return
  const s=session.current
  if(doorway(s)&&drawing.current?.houseAt(s,e.clientX,e.clientY)){
   e.preventDefault()
   enter()
   return
  }
  hold(e,'jump')
 }
 function pause(){
  if(status.current==='run')change('pause')
  else if(status.current==='pause'){frame.current=0;change('run');canvas.current.focus({preventScroll:true})}
 }
 function home(){if(lock.current)return;notify('');session.current=null;change('home');hud(startHud)}
 function sync(){
  if(!session.current)return
  const keys=new Set(grip.current.values())
  drive(session.current,Number(keys.has('right'))-Number(keys.has('left')),keys.has('down'))
  input(session.current,keys.has('jump'))
 }
 function press(id,cmd='jump'){
  if(status.current!=='run'||clock?.paused||grip.current.has(id))return
  grip.current.set(id,cmd);sync()
 }
 function release(id){
  if(grip.current.delete(id))sync()
 }
 function hold(e,cmd){
  if(!playing||e.button!==0)return
  e.preventDefault()
  e.currentTarget.setPointerCapture(e.pointerId)
  canvas.current.focus({preventScroll:true})
  press(e.pointerId,cmd)
 }
 const up=e=>release(e.pointerId)
 useEffect(()=>watchSound(globalToggle),[])
 useEffect(()=>()=>mixer.close(),[mixer])
 const inPuzzle=mode==='melody'
 useEffect(()=>{
  if(inPuzzle)return
  let live=true,observer,request,elapsed=0,debt=0,last={}
  const sheet=new Image()
  sheet.src=groveArt
  sheet.decode().then(()=>{
   if(!live)return
   drawing.current=grove(canvas.current,sheet)
   observer=new ResizeObserver(()=>drawing.current?.resize())
   observer.observe(canvas.current)
   loaded(true);draw(performance.now())
  }).catch(()=>{if(live)loaded('error')})
  function draw(now){
   request=requestAnimationFrame(draw)
   const dt=frame.current?Math.min(.125,Math.max(0,(now-frame.current)/1000)):0
   frame.current=now
   if(clock?.paused||document.hidden)return
   if(status.current==='home'){elapsed+=dt;drawing.current.render(null,elapsed,achievements(profile.current).gems);return}
   const s=session.current
   if(!s)return
   if(status.current!=='pause'){
    debt+=dt
    while(debt>=stepTime){
     update(s,stepTime,mixer.play);debt-=stepTime
    }
    mixer.tick(s)
    const value=display(s)
    if(Object.keys(value).some(k=>last[k]!==value[k])){last=value;hud(value)}
    if(status.current==='run'&&s.state!=='run'){change(s.state);mixer.settle();settleRun(s)}
   }
   drawing.current.render(s)
  }
  function key(e){
   if(e.code==='KeyD'||e.code==='ArrowRight'){
    if(e.type==='keyup')runningKeys.current.delete(e.code)
    else if(!e.ctrlKey&&!e.metaKey&&!e.altKey)runningKeys.current.add(e.code)
   }
   if(e.code==='KeyE'&&e.type==='keydown'&&!e.repeat&&!clock?.paused&&!e.ctrlKey&&!e.metaKey&&!e.altKey){enter();return}
   const cmd=action[e.code]
   if(!cmd)return
   if(e.type==='keyup'){release(e.code);return}
   if(e.ctrlKey||e.metaKey||e.altKey||clock?.paused||e.target.closest?.('input,a,select,textarea'))return
   if(e.code==='Space'&&e.target.closest?.('button'))return
   if(status.current==='run'){
    e.preventDefault()
    if(!e.repeat)press(e.code,cmd)
   }else if(status.current==='home'&&cmd==='jump'&&!e.repeat&&drawing.current){
    e.preventDefault();canvas.current.closest('article').querySelector('.pipStart')?.click()
   }
  }
  function away(){runningKeys.current.clear();if(status.current==='run')change('pause')}
  function visibility(){if(document.hidden)away()}
  window.addEventListener('keydown',key);window.addEventListener('keyup',key)
  window.addEventListener('blur',away);document.addEventListener('visibilitychange',visibility)
  return ()=>{
   live=false;cancelAnimationFrame(request);observer?.disconnect()
   window.removeEventListener('keydown',key);window.removeEventListener('keyup',key)
   window.removeEventListener('blur',away);document.removeEventListener('visibilitychange',visibility)
   drawing.current=null
  }
 },[inPuzzle,clock])
 if(inPuzzle)return <><h2>Pip’s melody</h2>{melody}<button className="pill" onClick={()=>{loaded(false);home()}}>← Treetop Escape</button></>
 const s=session.current,playing=mode==='run',paused=mode==='pause',won=mode==='won',intro=mode==='home'
 return <section className="pipGame" data-no-lens="">
  <div className="pipBar">
   <button onClick={back}>{melody?'← Island':'← Back'}</button><strong>Pip’s Treehouse</strong>
   {intro&&melody&&<button disabled={busy} onClick={()=>change('melody')}>♫ Melody</button>}
   <button className="pipSound" disabled={!globalSound} aria-pressed={sound&&globalSound} onClick={()=>{
    soundRef.current=!sound;toggleSound(!sound);mixer.level(!sound,playing);if(playing)canvas.current.focus({preventScroll:true})
   }}>{!globalSound?'Muted':sound?'Sound on':'Sound off'}</button>
  </div>
  <div className="pipStage">
   <canvas ref={canvas} tabIndex={-1} aria-label="Hold D to run, A to back up and S to duck. Jump with W or Space. Hold to glide. Click a treehouse or press E to take a shortcut. Dodge red eyes and crows by ducking. Collect five notes and rescue the chicks."
    onContextMenu={e=>e.preventDefault()}
    onPointerDown={canvasDown} onPointerUp={up} onPointerCancel={up} onLostPointerCapture={up}/>
   {intro&&<FlightGuide ready={busy?false:ready} start={launch} trail={trail} message={message}/>}
   {playing&&touchGames&&<div className="pipPad" onContextMenu={e=>e.preventDefault()}>
    {commands.map(([dir,key,name])=><button key={dir} data-dir={dir} aria-label={name} onPointerDown={e=>hold(e,dir)} onPointerCancel={up} onLostPointerCapture={up} onPointerUp={up}>
     <Arrow dir={dir}/><small>{name}</small>
    </button>)}
   </div>}
   {(playing||paused)&&<Score info={info} pause={pause} playing={playing}/>}
   {playing&&info.tip&&<b className="pipTip" key={info.tip}>{info.tip}</b>}
   {playing&&info.door&&<button className="pipEnter" onClick={enter}>{touchGames?'':'E · '}Shortcut →</button>}
   {!intro&&!playing&&<div className="pipShade">
    <div className="pipPaper" role="status">
     <strong>{paused?'Flight paused':won?'Chicks rescued!':s.missed?'A few notes short!':s.caught?'Caught by the '+(s.storm>.15?'eagle!':'owl!'):'Tough landing!'}</strong>
     <b>{s.count} notes · {s.score} points · {Math.round(s.far*100)}% of the trail</b>
     {s.diamonds>0&&<small>Includes {s.diamonds*500} points from {s.diamonds} diamond{s.diamonds===1?'':'s'}</small>}
     <p>{message|| (paused?'Keep moving! Duck when eyes turn red or a crow flies in. Jump for vines and run onto springs.':won?'You brought the song home!':s.missed?'Bring five notes to the nest. Stay on the trail for more chances to collect them.':s.caught?'Keep running or duck in a leafy bush to hide for a moment.':'Jump over webs and snakes. Duck under flying birds, spiders and bees.')}</p>
     <button className="pipStart" disabled={busy} onClick={paused?pause:launch}>{paused?'Resume':won?'Play again':'Try again'}</button>
     <div>{paused&&<button disabled={busy} onClick={launch}>Restart</button>}<button disabled={busy} onClick={home}>{paused?'Home':'Flight guide'}</button></div>
    </div>
   </div>}
  </div>
 </section>
}
