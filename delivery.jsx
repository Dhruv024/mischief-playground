import React,{useEffect,useState,useRef} from 'react'
import {Parcel,Courier,Prank} from './delivery-art'
import {postDay,postId,guestPost,postcardNames,OFFSET,DAY} from './delivery-rules'
import {Cookie} from './cookies'
import {Art,stickerLabel} from './stickers'
import {index,Sample,tiers} from './catalog'
import {effects} from './toy-audio'
import {hasSound} from './sound'
import {postStyles} from './delivery-style'

const pranks=[
 ['Boo!','Boo hid in the box. Again.','Got me!'],
 ['Special de-quack-ery','You’ve been pranked by a rubber duck.','Quack back!'],
 ['A pocket raincloud','One very local shower, courtesy of Pip.','Thanks, Pip.']
]
function Result({prize,close}){
 const {kind,id,amount}=prize
 let image,title,detail,action='Got it!'
 if(kind==='prank'){
  image=<Prank id={id}/>
  ;[title,detail,action]=pranks[id]
 }else if(kind==='style'){
  const it=index[id]
  image=<Sample it={it}/>
  title=it.name;detail=tiers[it.rank]+' · Added to your wardrobe'
 }else if(kind==='sticker'){
  const [name,rank]=stickerLabel(id)
  image=<Art i={id}/>
  title=name;detail=tiers[rank]+' sticker · Added to your album'
 }else if(kind==='ink'){
  image=<svg viewBox="0 0 100 100" fill="#241b25"><path d="M49 4C40 25 14 50 16 67C18 107 88 105 85 62Q84 51 49 4Z"/><path d="M33 49Q27 56 28 63M41 65q7 12 15 0" stroke="#fff8e9" strokeWidth="4" fill="none" strokeLinecap="round"/><circle fill="white" cx="41" cy="56" r="3"/><circle fill="white" cx="60" cy="56" r="3"/><path d="M31 65h5m26 0h5" stroke="#ff7b86" strokeWidth="5" strokeLinecap="round"/></svg>
  title='+'+amount+' Ink Drops';detail='Bonus Ink! Your daily game limit stays the same.'
 }else{
  image=<div className="mpBiscuits">{[0,1,2].map(n=><Cookie key={n} i={id} size={70}/>)}</div>
  title='+4 '+['Burger','Star','Heart'][id]+' cookies';detail='A little treat for your doodle pet.'
 }
 return <>
  <div className="mpBurst" aria-hidden="true">
   {Array.from({length:14},(_,i)=><i key={i} style={{'--twist':(i*360/14)+'deg','--paper':['#ff724f','#ffd040','#7bd8e1','#e7afff'][i%4]}}/>)}
   <div className="mpPrize">{image}</div>
  </div>
  <h2>{title}</h2><p>{detail}</p>
  <button className="mpDone" onClick={close}>{action}</button>
 </>
}
function canLand(){
 return !document.hidden&&!document.querySelector('dialog[open],.chaos,body.brunoShow,.menuSwitch[aria-expanded=true],.tryClose,.hero [data-story]')&&
  document.querySelector('.hero')?.getClientRects().length>0
}
function Envelope({post,open,finish}){
 const [landed,land]=useState(()=>matchMedia('(prefers-reduced-motion: reduce)').matches||!!post.waiting)
 const [compact,fold]=useState(!!post.waiting)
 const [state,set]=useState(null)
 const audio=useRef(),dialog=useRef(),busy=useRef(false),alive=useRef(true)
 function cue(name){
  if(!hasSound()||document.hidden)return
  if(!audio.current)audio.current=effects()
  audio.current?.resume()
  audio.current?.play(name)
 }
 useEffect(()=>{
  alive.current=true
  let timer
  if(!landed){
   if(navigator.userActivation?.hasBeenActive)cue(['dodge','pull','hop'][post.carrier])
   timer=setTimeout(()=>{
    land(true)
    if(canLand()&&navigator.userActivation?.hasBeenActive)cue('hop')
   },4550)
  }
  return ()=>{clearTimeout(timer);alive.current=false;audio.current?.close();audio.current=null}
 },[])
 const name=postcardNames[post.carrier]
 async function claim(){
  if(busy.current)return
  busy.current=true
  set({loading:true});cue('pull')
  dialog.current.showModal()
  let result
  try{
   ;[result]=await Promise.all([open(post),new Promise(done=>setTimeout(done,670))])
  }catch(e){
   result={error:e.code==='PT409'?'Your save changed in another tab. Refresh to sync it.':'Couldn’t check this delivery. Reconnect and refresh your save.'}
  }
  if(!alive.current)return
  if(!dialog.current.open){finish(result.next);return}
  if(!result.prize&&!result.error)result.error='This parcel was already opened or its delivery day ended.'
  set(result)
  if(result.prize)cue(result.prize.kind==='prank'?'cut':'hop')
 }
 return <div className="mpRoot" data-no-lens="">
  <div className={'mpDock mpMode'+post.carrier+(landed?' mpLanded':' mpFlying')+(compact?' mpFolded':'')} data-courier={name}>
   {!landed&&<div className="mpRoute" aria-hidden="true"><div className="mpDrift">
    <div className="mpFlyer"><Courier carrier={post.carrier}/></div>
    <div className="mpCargo"><Parcel/></div>
   </div></div>}
   {landed&&<>
    <button type="button" className="mpOpen" aria-label={'Open mystery delivery by '+name} aria-haspopup="dialog" onClick={claim}>
     <Parcel/>
     {!compact&&<span className="mpLabel"><b>Mystery delivery!</b><span>Tap to open <span aria-hidden="true">↗</span></span></span>}
    </button>
    {!compact&&<button type="button" className="mpFold" aria-label="Minimise delivery" onClick={()=>fold(true)}>−</button>}
   </>}
  </div>
  <dialog className="mpLetter" aria-label="Mystery delivery" ref={dialog} onClose={()=>{if(!state?.loading)finish(state?.next)}}>
   <div className="mpInner">
    <div className="mpPostmark"><span>★</span> Mischief Mail <span>★</span></div>
    <div className="mpStamp"><Courier carrier={post.carrier}/></div>
    <div className="mpFrom">By {name.toLowerCase()}</div>
    <div aria-live="polite" aria-atomic="true">
    {state?.prize?<Result prize={state.prize} close={()=>dialog.current.close()}/>:state?.error?
     <><h2>Mail check</h2><p>{state.error}</p><button className="mpDone" onClick={()=>dialog.current.close()}>Close</button></>:
     <div className="mpUnwrap"><Parcel/><h2>Opening…</h2></div>}
    </div>
   </div>
  </dialog>
 </div>
}

export function afterMail(fn){
 const mail=document.querySelector("dialog.mpLetter[open]")
 if(mail)mail.addEventListener("close",fn,{once:true})
 else fn()
}

export function Delivery({world,change,store}){
 const [present,show]=useState(null)
 const latest=useRef()
 latest.current=world
 const offset=useRef(0),seen=useRef(''),retry=useRef(0)
 const now=()=>Date.now()+offset.current
 async function request(post){
  if(!store.transact)return guestPost(store,post,latest.current,change)
  const result=await store.transact('post',post?postId(post):'schedule')
  offset.current=Date.parse(result.version)-Date.now()
  return {next:result.wallet.airPost,prize:result.receipt.airPrize}
 }
 useEffect(()=>{
  let stop=false,timer,checking=false
  function later(delay){
   clearTimeout(timer)
   if(!stop)timer=setTimeout(run,Math.max(100,delay))
  }
  async function run(){
   if(stop||checking||document.hidden)return
   checking=true
   try{
    let current=present
    const day=postDay(now())
    if(current&&current.day!==day){
     if(document.querySelector('.mpLetter[open]'))return
     show(null)
     return
    }
    if(current){later((day+1)*DAY-OFFSET-now()+50);return}
    if(!canLand()){later(1750);return}
    if(store.transact&&latest.current.airPost?.day===day)current=latest.current.airPost
    else current=(await request(null)).next
    if(stop)return
    const time=now()
    const midnight=(current.day+1)*DAY-OFFSET
    if(!current.slot||current.due>time){
     later((current.slot?Math.min(midnight,current.due):midnight)-time+100)
    }else if(canLand()){
     const key=postId(current)+'-'+current.due
     // Reopening the homepage keeps the box without replaying its entrance.
     let waiting=seen.current===key
     try{
      waiting ||= localStorage.getItem('mischief:last-flight')===key
      localStorage.setItem('mischief:last-flight',key)
     }catch{}
     show({...current,waiting})
     seen.current=key
    }else later(1200)
   }catch{later(120000)}
   finally{checking=false}
  }
  function sync(){
   if(!document.hidden)later(200)
  }
  later(Math.max(350,retry.current-Date.now()))
  document.addEventListener('visibilitychange',sync)
  window.addEventListener('online',sync)
  return ()=>{stop=true;clearTimeout(timer);document.removeEventListener('visibilitychange',sync);window.removeEventListener('online',sync)}
 },[present,store.get,store.transact])
 return <><style>{postStyles}</style>{present&&<Envelope post={present} open={request} finish={next=>{
  retry.current=next?0:Date.now()+120000
  show(null)
 }}/>}</>
}
