import React,{createContext,useContext,useLayoutEffect,useRef,useState} from 'react'
import {createPortal} from 'react-dom'

// A clock per open game. Unrelated UI, cloud saves and server tickets keep real time.
export function makeClock(){
 let pausedAt=null,offset=0
 const pending=new Set(),listeners=new Set()
 function now(){return (pausedAt??performance.now())-offset}
 function schedule(job){
  job.id=setTimeout(()=>{if(pending.delete(job))job.fn()},Math.max(0,job.due-now()))
 }
 function after(fn,delay){
  const job={fn,due:now()+delay}
  pending.add(job)
  if(pausedAt===null)schedule(job)
  return job
 }
 function cancel(job){if(pending.delete(job))clearTimeout(job.id)}
 function pause(on){
  if(on===(pausedAt!==null))return
  if(on){
   pausedAt=performance.now()
   for(const job of pending)clearTimeout(job.id)
  }else{
   offset+=performance.now()-pausedAt
   pausedAt=null
   for(const job of pending)schedule(job)
  }
  for(const listener of listeners)listener(on)
 }
 return {now,at:ms=>ms-offset,after,cancel,pause,
  get paused(){return pausedAt!==null},
  listen(fn){listeners.add(fn);return ()=>listeners.delete(fn)},
  dispose(){pending.forEach(cancel);listeners.clear()}
 }
}
const Time=createContext(null)
export const useGameTime=()=>useContext(Time)

export const touchGames = navigator.userAgentData?.mobile === true ||
 /Android|iPhone|iPad|iPod|Mobile|Silk\//i.test(navigator.userAgent) ||
 (navigator.platform==='MacIntel' && navigator.maxTouchPoints>1) ||
 (matchMedia('(pointer: coarse) and (hover: none)').matches && !matchMedia('(any-pointer: fine)').matches)
const upright=matchMedia('(orientation: portrait)')
function TurnGuide({exit,started}){
 return <div className="turnPaper">
  <svg viewBox="0 0 230 164" fill="none" stroke="#201921" strokeWidth="3.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
   <ellipse cx="115" cy="147" rx="51" ry="5" fill="#26182220" stroke="none"/>
   <path d="M35 84Q30 37 76 16m-19 2 20-3-4 19M195 78q6 45-41 66m20 0-21 2 4-19"/>
   <path fill="#ff7754" d="m185 17 2 11 12 2-11 4-3 11-4-11-11-3 12-3z"/>
   <path fill="#a7dfff" d="m37 105 4 14 14 3-14 4-3 13-4-13-14-4 13-3z"/>
   <g className="turnPhone">
    <rect x="81" y="20" width="72" height="126" rx="13" fill="#211924"/>
    <rect x="78" y="16" width="72" height="126" rx="13" fill="#ffcf43"/>
    <rect x="84" y="24" width="60" height="105" rx="9" fill="#fff8e6"/>
    <path d="M105 30h18m-14 105h10"/>
    <g className="turnFace">
     <path d="M99 73v6m30-6v6" strokeWidth="5"/><path d="M107 85q7 10 14 0"/>
     <path stroke="#fa826d" d="M94 84h5m30 0h5"/>
    </g>
   </g>
  </svg>
  <h2>Turn your device<span>!</span></h2>
  <p>{started?'Your game is paused. Rotate back to landscape to continue.':'Rotate to landscape to play.'}</p>
  <small>Stuck? Turn on auto-rotate or switch off rotation lock.</small>
  <button className="pill" onClick={exit}>← Leave game</button>
 </div>
}
function TurnOverlay({children,exit}){
 const card=useRef()
 useLayoutEffect(()=>{const el=card.current;el.showModal();return()=>el.close()},[])
 return createPortal(<dialog className="turnFrame" aria-label="Rotate to play" ref={card} onCancel={e=>{e.preventDefault();exit()}}>{children}</dialog>,document.body)
}

function PauseCard({resume,restart,exit}){
 const card=useRef(null)
 useLayoutEffect(()=>{
  const el=card.current
  el.showModal()
  return ()=>el.close()
 },[])
 return createPortal(<dialog className="playBreak" ref={card} aria-label="Game menu"
  onKeyDown={guardRepeat} onCancel={e=>{e.preventDefault();resume()}}>
  <svg width="88" height="73" viewBox="0 0 88 73" fill="none" stroke="#221922" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
   <path d="M15 40C11 1 69 -6 73 34Q76 62 49 64Q17 68 15 40Z" fill="#ffdf5b"/>
   <path d="M36 23v13m16-13v13" strokeWidth="7"/>
   <path d="M37 44q7 8 15 -1"/><path d="M24 40l6 1m29-2 5-1" stroke="#ff8668" strokeWidth="4"/>
   <path d="M4 16l6 4m68 32 5 4M78 13l6-5m-74 50-6 5"/>
  </svg>
  <strong>Game paused</strong>
  <button className="resumeRound" onClick={resume}>▶ Resume</button>
  {restart&&<button onClick={restart}>Restart</button>}
  <button className="leaveRound" onClick={exit}>Leave game</button>
 </dialog>,document.body)
}
function guardRepeat(e){if(e.key==='Escape'&&e.repeat)e.preventDefault()}
const playable=new Set([0,1,2,3,4,5,7,8,10,11,12,13,14,15,19,23,24,25,'chaos','drawing'])

export function GameDialog({page,host,exit,children,...props}){
 const [paused,setPaused]=useState(false)
 const [session,reset]=useState(makeClock)
 const [version,remount]=useState(0)
 const chaos=page==='chaos'
 const gated=touchGames&&playable.has(page)&&page!=='drawing'
 const [blocked,block]=useState(()=>gated&&upright.matches)
 const started=useRef(!blocked)
 const waiting=blocked&&!started.current
 useLayoutEffect(()=>{
  if(!gated)return
  const sync=()=>block(upright.matches)
  upright.addEventListener('change',sync)
  sync()
  return ()=>upright.removeEventListener('change',sync)
 },[gated])
 useLayoutEffect(()=>{
  if(!gated)return
  if(!blocked){started.current=true;session.pause(paused);return}
  if(!started.current)return
  session.pause(true)
  const native=host?.current?.querySelector('[data-game-pause]')
  if(native&&!native.disabled&&!/resume/i.test(native.getAttribute('aria-label')||native.textContent))native.click()
 },[blocked,gated,paused,session])
 const guide=blocked?<TurnGuide started={!waiting} exit={exit}/>:null

 useLayoutEffect(()=>()=>session.dispose(),[session])
 function toggle(on){session.pause(on);setPaused(on)}
 function restart(){
  setPaused(false);reset(makeClock());remount(n=>n+1)
 }
 function menu(e){
  if(blocked){e.preventDefault();exit();return}
  if(!playable.has(page)){exit();return}
  // The launch splash can still be dismissed until the player starts a drawing.
  if(page==='drawing'&&!host.current.querySelector('mischief-hero')?.shadowRoot?.querySelector('[data-mode="draw"],[data-mode="alive"]'))return
  e.preventDefault()
  if(paused||e.repeat)return
  const native=host?.current?.querySelector('[data-game-pause]')
  if(native&&!native.disabled){native.click();return}
  toggle(true)
 }
 // Consecutive Esc presses can cause a non-cancelable dialog close.
 // Handle the key before the browser starts that dismissal.
 useLayoutEffect(()=>{
  if(!playable.has(page))return
  function key(e){
   if(e.key!=='Escape'||e.isComposing)return
   if(!chaos&&!host.current?.open)return
   if(e.repeat){e.preventDefault();return}
   if(blocked){e.preventDefault();e.stopPropagation();exit();return}
   if(paused){e.preventDefault();toggle(false)}
   else menu(e)
   if(e.defaultPrevented)e.stopPropagation()
  }
  window.addEventListener('keydown',key,true)
  return ()=>window.removeEventListener('keydown',key,true)
 },[page,paused,session,host,blocked])
 const content=<React.Fragment key={version}>{children}</React.Fragment>
 return <Time.Provider value={session}>
  {chaos?(waiting?null:content):<dialog {...props} className={waiting?'turnFrame':props.className} ref={host} data-stopped={paused||undefined} onKeyDown={guardRepeat} onCancel={menu}>{waiting?guide:content}</dialog>}
  {blocked&&(chaos||!waiting)&&<TurnOverlay exit={exit}>{guide}</TurnOverlay>}
  {paused&&!blocked&&<PauseCard resume={()=>toggle(false)} restart={page==='drawing'?null:restart} exit={exit}/>}
 </Time.Provider>
}
