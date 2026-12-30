import React,{useRef as ref,useState as state} from 'react'
import {createPortal} from 'react-dom'

export function AlarmClock({time}){
 const [hour,minute]=time.split(':').map(Number)
 return <svg width="34" height="34" viewBox="0 0 40 40" aria-hidden="true" fill="none" stroke="#201921" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
  <path d="M11 31l-3 5m21-5 3 5M8 9l5 5m19-5-5 5M20 7V4m-2 0h4" strokeWidth="2.8"/>
  <path d="M3 14C-1 7 8-1 14 5ZM26 5c6-6 15 2 11 9Z" fill="#ff694c"/>
  <path d="M5 8q.8-1.7 3-2.4m22-.4 2.5 1" stroke="#fff4db" strokeWidth="1.5"/>
  <path d="M19.8 7C39 6.6 39 36.1 20.1 36.2 1 37 0 7.9 19.8 7Z" fill="#ffcf39"/>
  <circle cx="20" cy="21.5" r="10.7" fill="#fffdf4" strokeWidth="1.5"/>
  <path d="M20 13v.6m0 15.8v.6m-8.5-8.5h.6m15.8 0h.6" strokeWidth="1.6"/>
  <path d="M20 21.5v-5" transform={'rotate('+((hour%12)*30+minute*.5)+' 20 21.5)'}/>
  <path d="M20 21.5v-7.2" transform={'rotate('+(minute*6)+' 20 21.5)'} strokeWidth="1.8"/>
  <circle cx="20" cy="21.5" r="1.7" fill="#ff6742" strokeWidth=".8"/>
 </svg>
}

export function AvatarSettings({button,children}){
 const panel=ref(null)
 const [shown,setShown]=state(false)
 React.useLayoutEffect(()=>{
  if(shown)panel.current.showModal()
 },[shown])
 return <>
  {button(()=>setShown(true))}
  {shown&&createPortal(<dialog className="prefDialog" aria-label="Settings" ref={panel} onCancel={e=>e.stopPropagation()} onClose={e=>{if(e.target===e.currentTarget)setShown(false)}}
   onClick={e=>{if(e.target===e.currentTarget)e.currentTarget.close()}}>
   <article><button type="button" className="close" aria-label="Close settings" onClick={()=>panel.current.close()}>×</button>
    <h2>Settings</h2>{children}
   </article>
  </dialog>,document.body)}
 </>
}




