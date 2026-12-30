import React,{useState,useEffect,useRef} from 'react'

// Keep a stable order, including across midnight. The phone uses its existing
// Gravity slot so progress stays attached to the same game on each device.
export function catalog(touch){
 const cards=[12,14,11,15,10,touch?2:25,0,1,3,23,...(touch?[]:[2]),13,24,5,4,7,19,'chaos',8]
 return {cards,surprises:cards.filter(i=>i!==8)}
}
const category=i=>[5,24].includes(i)?'Create':[4,'chaos',8].includes(i)?'Toys':'Games'
function columns(){return innerWidth>=940?3:innerWidth>=620?2:1}

function Arrow({next,turn}){
 return <button type="button" className={'pgArrow '+(next?'pgNext':'pgPrev')} data-no-lens=""
  aria-label={next?'Next games':'Previous games'} aria-controls="pgViewport" onClick={()=>turn(next?1:-1)}>
  <svg viewBox="0 0 48 48" fill="none" stroke="currentColor" strokeWidth="5.3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
   <path d="M9 24Q20 23 38 24M25 11L39 24L25 37"/>
  </svg>
 </button>
}
function split(cards,cols){
 const result=[],size=cols*2,count=Math.ceil(cards.length/size)
 // Leave enough cards for two rows per page so the arrows stay put.
 for(let start=0;start<cards.length;){
  const left=count-result.length,rest=cards.length-start
  const take=rest>=left*(cols+1)?Math.min(size,rest-(left-1)*(cols+1)):Math.ceil(rest/left)
  result.push(cards.slice(start,start+take))
  start+=take
 }
 return result
}
export function Playground({cards,play,rooms,extraNames,games,Art}){
 const label=i=>(i>=10&&i<=15)?rooms[i-10]:({7:"Daily Gauntlet",19:"Cookie Jar",8:"Secret room",chaos:"Chaos Mode"})[i]||extraNames[i]||games[i]
 const [filter,choose]=useState('All'),[cols,resize]=useState(columns)
 const [position,setPosition]=useState({page:0})
 const touch=useRef(),skipClick=useRef(0),viewport=useRef()
 const pages=split(cards.filter(i=>filter==='All'||category(i)===filter),cols)
 const count=pages.length,page=Math.min(count-1,position.page)
 useEffect(()=>{
  function fit(){
   const next=columns()
   if(next===cols)return
   const first=pages[page][0]
   const resized=split(pages.flat(),next)
   setPosition({page:resized.findIndex(g=>g.includes(first))})
   resize(next)
  }
  window.addEventListener('resize',fit)
  return ()=>window.removeEventListener('resize',fit)
 },[cols,filter,page])
 useEffect(()=>{
  if(!position.out)return
  const timer=setTimeout(()=>setPosition({page}),330)
  return ()=>clearTimeout(timer)
 },[position])
 // Cancel just the horizontal gesture before a browser fling can eat the next tap.
 // Native listener because React delegates touchmove passively.
 useEffect(()=>{
  const node=viewport.current
  if(count<2)return
  function swipe(e){
   const from=touch.current
   if(!from||e.touches.length!==1||!e.cancelable)return
   const p=e.touches[0],dx=Math.abs(p.clientX-from[0]),dy=Math.abs(p.clientY-from[1])
   if(dx>7&&dx>1.35*dy)e.preventDefault()
  }
  node.addEventListener('touchmove',swipe,{passive:false})
  return ()=>node.removeEventListener('touchmove',swipe)
 },[count])
 function turn(dir,to=(page+dir+count)%count){
  if(count<2||to===page)return
  const focused=viewport.current?.contains(document.activeElement)
  setPosition({page:to,dir,out:pages[page]})
  if(focused)requestAnimationFrame(()=>viewport.current?.querySelector('.pgFront button')?.focus({preventScroll:true}))
 }
 function key(e){
  if(count<2||e.altKey||e.ctrlKey||e.metaKey||e.shiftKey)return
  if(!['ArrowLeft','ArrowRight','Home','End'].includes(e.key))return
  e.preventDefault()
  const dir=e.key==='ArrowLeft'||e.key==='Home'?-1:1
  turn(dir,e.key==='Home'?0:e.key==='End'?count-1:undefined)
 }
 function start(e){
  const p=e.touches[0]
  touch.current=e.touches.length===1?[p.clientX,p.clientY]:null
  skipClick.current=0
 }
 function finish(e){
  const from=touch.current
  touch.current=null
  if(!from||count<2||e.touches.length)return
  const dx=e.changedTouches[0].clientX-from[0],dy=e.changedTouches[0].clientY-from[1]
  if(Math.abs(dx)<38||Math.abs(dx)<1.35*Math.abs(dy))return
  skipClick.current=performance.now()+420
  turn(dx<0?1:-1)
 }
 function group(ids,out){
  return <div key={filter+'-'+ids[0]} className={'grid '+(out?'pgOut':'pgFront')+' pgCount'+ids.length} aria-hidden={out||undefined} inert={out||undefined}>
   {ids.map(i=><button type="button" className="card" key={i} onClick={()=>play(i)}><div><Art i={i}/></div><span>{label(i)}<b aria-hidden="true">↗</b></span></button>)}
  </div>
 }
 return <section className="wrap" id="play" aria-label="Playground" aria-roledescription="carousel">
  <div className="sectionhead"><h2>Playground</h2><div className="row tabs">
   {['All','Games','Create','Toys'].map(k=><button key={k} aria-pressed={filter===k} onClick={()=>{choose(k);setPosition({page:0})}}>{k}</button>)}
  </div></div>
  <div className={'pgRail'+(count>1?' pgPaged':'')} onKeyDown={key} style={{'--pgColumns':cols}}>
   {count>1&&<Arrow next={false} turn={turn}/>}
   <div id="pgViewport" ref={viewport} className={position.out?(position.dir>0?'pgRight':'pgLeft'):''}
    onTouchStart={start} onTouchEnd={finish} onTouchCancel={()=>touch.current=null}
    onClickCapture={e=>{if(e.detail&&performance.now()<skipClick.current){e.stopPropagation();e.preventDefault()}}}>
    {position.out&&group(position.out,true)}
    {group(pages[page],false)}
   </div>
   {count>1&&<Arrow next turn={turn}/>}
  </div>
  {count>1&&<div className="pgDots" data-no-lens="" onKeyDown={key}>
   {pages.map((g,n)=><button key={n} aria-label={'Show games page '+(n+1)+' of '+count} aria-current={n===page?'page':undefined}
    onClick={()=>turn(n>page?1:-1,n)}><i/></button>)}
   <span className="pgReadout" role="status" aria-atomic="true">{filter} · {page+1} of {count} · {pages[page].map(label).join(', ')}</span>
  </div>}
 </section>
}

