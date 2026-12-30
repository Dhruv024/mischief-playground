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
// Phones can start upright and rotate without remounting the current round.
const upright=matchMedia('(orientation: portrait)')
function ExpandGame({host,chaos}){
 const [hint,explain]=useState(true),[expanded,show]=useState(false)
 const owned=useRef(false)
 useLayoutEffect(()=>{
  const hide=()=>explain(false)
  const timer=setTimeout(hide,2900)
  document.addEventListener('pointerdown',hide,{capture:true,once:true})
  const target=chaos?document.querySelector('.chaos'):host.current
  const sync=()=>{
   if(!owned.current)return
   if(!(document.fullscreenElement||document.webkitFullscreenElement)){
    owned.current=false;show(false)
   }
  }
  document.addEventListener('fullscreenchange',sync)
  document.addEventListener('webkitfullscreenchange',sync)
  return ()=>{
   clearTimeout(timer)
   document.removeEventListener('pointerdown',hide,true)
   document.removeEventListener('fullscreenchange',sync)
   document.removeEventListener('webkitfullscreenchange',sync)
   if(owned.current)leaveNative()
   target?.removeAttribute('data-expanded')
  }
 },[])
 async function leaveNative(){
  const leave=document.exitFullscreen||document.webkitExitFullscreen
  if((document.fullscreenElement||document.webkitFullscreenElement)&&leave){
   try{await leave.call(document)}catch{}
  }
 }
 useLayoutEffect(()=>{
  const el=chaos?document.querySelector('.chaos'):host.current
  el?.toggleAttribute('data-expanded',expanded)
 },[expanded])
 async function toggle(){
  explain(false)
  if(expanded){
   if(owned.current)await leaveNative()
   owned.current=false;show(false);return
  }
  // Browsers disallow fullscreen on a dialog itself. Keep it in the top layer.
  const root=document.documentElement
  const request=root.requestFullscreen||root.webkitRequestFullscreen
  show(true)
  if(!request||document.fullscreenElement||document.webkitFullscreenElement)return
  try{
   owned.current=true
   await request.call(root)
   if(!chaos&&!host.current)await leaveNative()
  }catch{owned.current=false} // Use the available viewport on browsers without native fullscreen.
 }
 return <div className={'gameExpand'+(chaos?' chaosExpand':'')+(hint?' pointHere':'')} data-no-lens="">
  {hint&&<span aria-hidden="true">Try fullscreen <b>↗</b></span>}
  <button type="button" aria-label={expanded?'Exit fullscreen':'Fullscreen'} aria-pressed={expanded} onClick={toggle}>
   <svg viewBox="0 0 24 24" width="22" height="22" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="none" aria-hidden="true">
    <path d={expanded?'M9 3v6H3m12-6v6h6M9 21v-6H3m12 6v-6h6':'M3 9V3h6m6 0h6v6M3 15v6h6m6 0h6v-6'}/>
   </svg>
  </button>
 </div>
}

// Measure only when the game, controls or viewport change. Never poll during play.
function useFitControls(enabled,host,version){
 useLayoutEffect(()=>{
  const el=host?.current,article=el?.querySelector(':scope > article')
  if(!enabled||!article||el.matches('.blinkDialog,.booDialog'))return
  let frame
  function fit(){
   if(!el.open)return
   const style=getComputedStyle(el)
   const h=parseFloat(style.maxHeight)||innerHeight
   const available=Math.min(h,window.visualViewport?.height||innerHeight)-8-parseFloat(style.paddingTop)-parseFloat(style.paddingBottom)
   const width=el.clientWidth
   const scale=Math.min(1,available/Math.max(1,article.offsetHeight))
   const zoom=scale<.997?Math.max(.45,Math.floor(scale*1000)/1000):1
   const w=zoom===1?'':width+'px'
   if(article.style.width!==w)article.style.width=w
   if(article.style.zoom!==(zoom===1?'':String(zoom)))article.style.zoom=zoom===1?'':String(zoom)
  }
  const queue=()=>{cancelAnimationFrame(frame);frame=requestAnimationFrame(fit)}
  const observer=new ResizeObserver(queue)
  observer.observe(el);observer.observe(article)
  window.addEventListener('resize',queue)
  window.visualViewport?.addEventListener('resize',queue)
  queue()
  return ()=>{
   observer.disconnect();cancelAnimationFrame(frame)
   window.removeEventListener('resize',queue)
   window.visualViewport?.removeEventListener('resize',queue)
   article.style.zoom='';article.style.width=''
  }
 },[enabled,host,version])
}

let desktopTipSeen=false
export function desktopTip(notify){
 if(!touchGames||desktopTipSeen)return
 const key='mischief:desktop-tip:v1'
 try{
  if(localStorage.getItem(key))return
  localStorage.setItem(key,'1')
 }catch{}
 desktopTipSeen=true
 notify('Use Desktop for best experience')
}

function TurnGuide({start,exit}){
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
  <h2>Ready to play<span>?</span></h2>
  <p>Play upright or turn your device for a wider view.</p>
  <button className="pill" autoFocus onClick={start}>Start ▶</button>
  <button className="turnDismiss" aria-label="Close" onClick={exit}>×</button>
 </div>
}
function TurnOverlay({children,exit}){
 const card=useRef()
 useLayoutEffect(()=>{const el=card.current;el.showModal();return()=>el.close()},[])
 return createPortal(<dialog className="turnFrame" aria-label="Start game" ref={card} onCancel={e=>{e.preventDefault();exit()}}>{children}</dialog>,document.body)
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

export const touchPlay=page=>touchGames&&playable.has(page)&&page!==5&&page!=='drawing'
export function GameDialog({page,host,exit,children,...props}){
 const [paused,setPaused]=useState(false)
 const [session,reset]=useState(makeClock)
 const [version,remount]=useState(0)
 const chaos=page==='chaos'
 const game=playable.has(page)&&page!=='drawing'&&page!==5
 const mobile=touchPlay(page)
 const [waiting,wait]=useState(()=>mobile&&upright.matches)
 const guide=waiting?<TurnGuide start={()=>wait(false)} exit={exit}/>:null
 useFitControls(mobile&&!waiting&&!chaos,host,version)
 const expand=mobile&&!waiting?<ExpandGame host={host} chaos={chaos}/>:null

 useLayoutEffect(()=>()=>session.dispose(),[session])
 function toggle(on){session.pause(on);setPaused(on)}
 function restart(){
  setPaused(false);reset(makeClock());remount(n=>n+1)
 }
 function menu(e){
  if(waiting){e.preventDefault();exit();return}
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
   // Let the topmost Settings or weather dialog handle its own Escape.
   if(page===5&&e.target.closest?.('dialog')!==host.current)return
   if(!chaos&&!host.current?.open)return
   if(e.repeat){e.preventDefault();return}
   if(waiting){e.preventDefault();e.stopPropagation();exit();return}
   if(paused){e.preventDefault();toggle(false)}
   else menu(e)
   if(e.defaultPrevented)e.stopPropagation()
  }
  window.addEventListener('keydown',key,true)
  return ()=>window.removeEventListener('keydown',key,true)
 },[page,paused,session,host,waiting])
 const content=<React.Fragment key={version}>{children}</React.Fragment>
 return <Time.Provider value={session}>
  {chaos?(waiting?<TurnOverlay exit={exit}>{guide}</TurnOverlay>:<>{content}{expand}</>):<dialog {...props}
   data-game={game?page:undefined} data-mobile-game={mobile&&!waiting?'':undefined}
   className={waiting?'turnFrame':props.className} ref={host} data-stopped={paused||undefined}
   onKeyDown={guardRepeat} onCancel={menu}>{waiting?guide:<>{content}{expand}
   {mobile&&page!==14&&<button className="gameDismiss" aria-label="Close" data-no-lens="" onClick={exit}>×</button>}</>}</dialog>}
  {paused&&!waiting&&<PauseCard resume={()=>toggle(false)} restart={page==='drawing'?null:restart} exit={exit}/>}
 </Time.Provider>
}
