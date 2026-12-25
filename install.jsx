import React,{useState,useEffect} from 'react'
const portableURL=location.href.split(/[?#]/)[0]
export function InstallNotice({close}){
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
