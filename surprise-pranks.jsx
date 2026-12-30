import React,{useState,useRef,useLayoutEffect,useImperativeHandle} from 'react'
import {createPortal} from 'react-dom'
import {Cast} from './dc-art'
import {play,events} from './dc-evolution'

const persistent=`
html.dxMirrored main{scale:-1 1}
html.dxScattered .hero :is([data-actor],.dcf-hit,.dcf-bubbles,.hint,.dreams,.wxBrolly){visibility:hidden!important;pointer-events:none!important}
`
const css=`
/* This style mounts only during a prank. Contain the rotating page on phones. */
html{overflow:hidden}
body.brunoShow{overflow:hidden;overflow:clip;overscroll-behavior:none}
.dxStage{position:fixed;inset:0;z-index:2147483000;color:#201924;isolation:isolate;touch-action:none;user-select:none;overflow:hidden;--dcf-ink:#201924;--dcf-bg:#fffef6;--dcf-accent:#ff5c30}
.dxStage [hidden]{display:none!important}
.dxCanvas{position:absolute;inset:0;overflow:hidden;pointer-events:none}
.dxStage .dxItem{position:absolute;display:grid;place-items:center;line-height:1;pointer-events:none;transform-origin:center;translate:-50% -50%;font-weight:900}
.dxStage .dxItem>svg{display:block;width:100%;height:100%;overflow:visible}
.dxStage .dcf-art{animation:none!important}
.dxCaption{padding:10px 18px 12px;background:#fffbed;border:2.6px solid #201924;box-shadow:3px 4px #201924;border-radius:20px 18px 21px 17px;font-size:clamp(16px,2.1vw,27px);text-align:center;white-space:pre-line;width:max-content;max-width:84vw;text-wrap:balance;line-height:1.12!important}
.dxStage .dxControls{position:absolute;bottom:max(17px,env(safe-area-inset-bottom));right:max(16px,env(safe-area-inset-right));display:flex;align-items:center;gap:9px;pointer-events:auto}
.dxControls button{display:flex;align-items:center;gap:7px;min-height:42px;padding:7px 14px;border-radius:24px;border:2px solid #19151e;background:#fffaf0;color:#19151e;font:inherit;font-weight:800;font-size:15px;line-height:1;box-shadow:1px 3px #19151e;cursor:pointer}
.dxControls button:first-child{background:#ffdf4c}
.dxControls button:hover{background:#ffac87;translate:0 -2px}
.dxControls button:active{translate:0 2px;box-shadow:none}
.dxControls button:focus-visible{outline:3px solid #4095ff;outline-offset:4px}
.dxStage .dxScreen{width:100%;height:100%}
.dxStage .dxComic{text-shadow:2px 3px #201924;-webkit-text-stroke:1.6px #201924;color:#ffde44;font-size:clamp(36px,6vw,86px);white-space:nowrap}
.dxStage .dxActor{filter:drop-shadow(0 3px 0 #211a2425)}
.dxStage .dxActor svg{overflow:visible}
.dxStage [data-runner] .dcf-shadow{display:none}
.dxStage [data-runner] .dcf-art .dxWink,.dxStage [data-runner] .dcf-art .dxTongue{opacity:0}
.dxStage [data-runner] .dcf-art :is(.rightArm,.leftArm,.rightLeg,.leftLeg,.dxFootA,.dxFootB,.brunoRightArm,.dxTongue,.nearWing,.farWing){transform-box:fill-box;transform-origin:50% 0}
.dxStage [data-runner] .dcf-art .nearWing{transform-origin:100% 70%}
.dxStage [data-runner] .dcf-art .farWing{transform-origin:0% 70%}
.dxStage .dxTaunt{border:2px solid #201924;border-radius:48% 52% 44% 55% / 50% 58% 44% 54%;box-shadow:1px 2px #201924;font-size:clamp(13px,1.42vw,22px);padding:.56em .83em;white-space:nowrap}
.dxStage .dxTaunt:after{content:'';position:absolute;left:44%;bottom:-5px;height:8px;width:8px;background:inherit;border:solid #201924;border-width:0 2px 2px 0;transform:rotate(38deg)}
.dxStage .dxDust{border-radius:50% 60% 34% 48%;border:1.5px solid #403445;background:#fff9ea;box-shadow:6px -4px #fff9ea}
@media(max-height:420px){.dxControls button{min-height:34px;padding:5px 10px;font-size:13px}.dxStage .dxControls{bottom:10px;right:10px}.dxCaption{font-size:15px;padding:6px 11px}}
`
function shuffle(list){
 const result=[...list]
 for(let i=result.length-1;i>0;i--){
  const j=Math.floor(Math.random()*(i+1))
  ;[result[i],result[j]]=[result[j],result[i]]
 }
 return result
}
export function SurprisePranks({scene,children}){
 const [event,set]=useState(null),origin=useRef(),deck=useRef([]),last=useRef()
 const stage=useRef(),skip=useRef()
 function next(){
  if(!deck.current.length){
   const active=document.documentElement.classList
   deck.current=shuffle(events.filter(id=>!(id==='escape'&&active.contains('dxScattered')||id==='mirror'&&active.contains('dxMirrored'))))
   if(deck.current[0]===last.current)deck.current.push(deck.current.shift())
  }
  last.current=deck.current.shift()
  set({name:last.current})
 }
 function close(){set(null)}
 useImperativeHandle(scene,()=>({start(button){if(!document.body.classList.contains("brunoShow")){origin.current=button;next()}}}))
 useLayoutEffect(()=>{
  if(!event)return
  const main=document.querySelector('main'),before=main.inert,root=stage.current
  const y=scrollY,anchor=origin.current
  const key=e=>{if(e.key==='Escape'){e.preventDefault();close()}}
  const hide=()=>{if(document.hidden)close()}
  const nav=()=>close()
  // Keep the logo and both buttons in frame even when the page was scrolled.
  const art=main.querySelector('.hero .dcf-svg')?.getBoundingClientRect()
  if(art&&art.top<0)window.scrollTo({top:Math.max(0,y+art.top-28),behavior:'instant'})
  main.inert=true
  document.body.classList.add('brunoShow')
  if(!root.contains(document.activeElement))skip.current.focus({preventScroll:true})
  const reframe=()=>{if(Math.abs(root.clientWidth-startWidth)>30||Math.abs(root.clientHeight-startHeight)>150)close()}
  const startWidth=root.clientWidth,startHeight=root.clientHeight
  window.addEventListener('resize',reframe)
  window.addEventListener('keydown',key,true)
  window.addEventListener('pagechange',nav)
  window.addEventListener('pagehide',nav)
  document.addEventListener('visibilitychange',hide)
  const watch=new MutationObserver(()=>{if(document.querySelector('dialog[open]'))close()})
  watch.observe(main,{subtree:true,attributes:true,attributeFilter:['open']})
  let stop
  try{stop=play(root,event.name,close)}catch(err){console.error('Prank stopped',err);close()}
  return ()=>{
   watch.disconnect()
   window.removeEventListener('resize',reframe)
   window.removeEventListener('keydown',key,true)
   window.removeEventListener('pagechange',nav)
   window.removeEventListener('pagehide',nav)
   document.removeEventListener('visibilitychange',hide)
   stop?.()
   main.inert=before
   document.body.classList.remove('brunoShow')
   if(anchor?.isConnected&&scrollY!==y)window.scrollTo({top:y,behavior:'instant'})
   if(anchor?.isConnected&&!document.querySelector('dialog[open]'))anchor.focus({preventScroll:true})
  }
 },[event])
 return <><style>{persistent}</style>{!event?children:createPortal(<div className="dxStage" data-prank={event.name} ref={stage} role="dialog" aria-label="Surprise me" aria-modal="true" data-no-lens="">
  <style>{css}</style><Cast/>
  <div className="dxCanvas" aria-hidden="true"/>
  <div className="dxControls">
   <button onClick={next}>Next <svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2 10q8-1 15 0m-6-6 6 6-6 6"/></svg></button>
   <button ref={skip} onClick={close}>Skip ×</button>
  </div>
 </div>,document.body)}</>
}
