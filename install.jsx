import {touchGames} from './game-menu'
import React,{useState,useEffect} from 'react'
const portableURL=location.href.split(/[?#]/)[0]

function PcTip({close}){
 const popup=React.useRef(null)
 React.useLayoutEffect(()=>{
  const dialog=popup.current
  dialog.showModal()
  return ()=>dialog.close()
 },[])
 return <dialog ref={popup} className="turnFrame pcTip" aria-labelledby="pcTipMessage" data-no-lens="" onClose={close}>
  <div className="turnPaper">
   <svg viewBox="0 0 126 86" aria-hidden="true" style={{height:'min(82px,24dvh)',width:'auto'}} fill="none" stroke="#211925" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
    <ellipse cx="63" cy="79" rx="34" ry="4" fill="#ebdbbc" stroke="none"/>
    <path fill="#fff" d="M55 59h16l3 14 10 2v4H42v-4l10-2z"/>
    <rect x="20" y="9" width="86" height="54" rx="8" fill="#fff"/>
    <rect x="26" y="15" width="74" height="41" rx="4" fill="#a5e5fc"/>
    <path stroke="#fff" d="m33 27 6-6m-5 13 5-5"/>
    <path strokeWidth="4" d="M52 32v4m22-4v4"/>
    <path d="M58 40q5 7 10 0"/>
    <path stroke="#ff8982" strokeWidth="4" d="M45 41h5m26 0h5"/>
    <path fill="#ffda44" strokeWidth="2.4" d="m106 2 4 10 11 4-11 4-4 11-4-11-11-4 11-4zM15 42l3 8 8 3-8 3-3 8-3-8-8-3 8-3z"/>
   </svg>
   <h2 id="pcTipMessage" style={{fontSize:'clamp(21px,6vw,25px)',lineHeight:1.14,textWrap:'balance',margin:'7px auto 18px'}}>Use PC for better experience.</h2>
   <button type="button" className="pill" style={{minWidth:132,minHeight:44}} onClick={()=>popup.current.close()}>gotcha</button>
  </div>
 </dialog>
}

export function InstallNotice({close}){
 if(touchGames)return <PcTip close={close}/>
 return <InstallBanner close={close}/>
}
function InstallBanner({close}){
 const [pinned,pin]=useState(false)
 useEffect(()=>{
  function outside(e){if(!e.target.closest?.('.tryApp'))close()}
  const timer=pinned?null:setTimeout(close,11000)
  document.addEventListener('pointerdown',outside,true)
  return ()=>{clearTimeout(timer);document.removeEventListener('pointerdown',outside,true)}
 },[pinned])
 return <section className="tryApp" aria-label="Install Mischief" onFocus={()=>pin(true)} onPointerEnter={e=>{if(e.pointerType==='mouse')pin(true)}} onPointerLeave={()=>pin(false)} onBlur={()=>pin(false)}>
  <div className="tryLine">
   <img src={document.querySelector('link[rel=icon]').href} width="42" height="42" alt=""/>
   <div role="status"><b>Install Mischief</b><span>for a better experience</span></div>
   <a className="pill tryDownload" href={portableURL} download="Mischief.html" onClick={close}>Download ↓</a>
   <button className="tryClose" aria-label="Dismiss install suggestion" onClick={close}>×</button>
  </div>
  
 </section>
}
