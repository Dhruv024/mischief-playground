import {useGameTime} from './game-menu'
import {announceResult} from './result-banner'
﻿import React,{useEffect,useRef,useState} from 'react'
import {effects} from './toy-audio'

function Rock(){
 return <svg className="impRock" viewBox="0 0 100 90" stroke="#19151a" strokeWidth="4" fill="none" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
  <path d="M44 14Q38 0 51 3T55 16" fill="#ffd670"/>
  <path fill="#a4a6bc" d="M6 57L19 26 40 12 69 16 90 37 96 65 74 83 26 81 7 71Z"/>
  <path fill="#777b98" stroke="none" d="M8 58L26 67 58 70 78 62 89 42 94 64 73 81 26 79 9 70Z"/>
  <path stroke="white" d="M23 35L39 20 54 21"/>
  <path d="M32 44v6m32-6v6" strokeWidth="7"/><path d="M42 55q6 7 12 0M73 29l5 5m-8 0 4 4" strokeWidth="3"/>
  <path stroke="#ffac98" d="M23 55h6m38 0h6"/>
 </svg>
}
export function ButtonArt(){
 return <g>
  <path d="M173 4v22M98 82l-10 -7m11 19H80m157-19 10-9m-6 22h13"/>
  <g transform="translate(137 16) rotate(9 35 32)"><svg width="72" height="65"><Rock/></svg></g>
  <g transform="rotate(-7 170 112)"><rect x="108" y="94" width="124" height="46" rx="21" fill="#181318"/><rect x="108" y="87" width="124" height="46" rx="21" fill="#ff6851"/>
  <g transform="translate(149 105)" className="buttonGaze">
   <path className="cardEyes" d="M0 -4v7m41-7v7" strokeWidth="6"/>
   <path className="cardLids" d="M-6 0q6 5 12 0m29 0q6 5 12 0" strokeWidth="4"/>
  </g>
  <path d="M160 113q10 14 21 0M119 107q1-9 12-11" strokeWidth="4"/>
  <path stroke="#ffc0a9" d="M136 114h8m50 0h8" strokeWidth="5"/></g>
 </g>
}

const needed=12
const taunts=["Damn, you missed by a mile!","Your aim is cursed.","Hell no, you missed again!","What the hell was that?","Even Bruno is laughing.","Try harder, butterfingers!"]
const limit=(v,a,b)=>Math.max(a,Math.min(b,v))
function PullCord({release}){
 const drag=useRef(null),[pull,setPull]=useState(0)
 function cancel(){drag.current=null;setPull(0)}
 return <button className="impPull" aria-label="Hanging ring" style={{'--tug':pull+'px'}}
  onPointerDown={e=>{
   if(!e.isPrimary||e.button!==0)return
   e.stopPropagation();e.currentTarget.setPointerCapture(e.pointerId)
   drag.current={id:e.pointerId,y:e.clientY}
  }}
  onPointerMove={e=>{
   if(drag.current?.id!==e.pointerId)return
   e.stopPropagation()
   const dy=Math.max(0,e.clientY-drag.current.y)
   if(dy>=100){cancel();release()}else setPull(dy)
  }}
  onLostPointerCapture={cancel} onPointerUp={cancel} onPointerCancel={cancel}
  onClick={e=>{if(e.detail===0)release()}}>
  <span className="impCord"/><span className="impRing"/>
 </button>
}

function Slash({at}){
 return <svg className="impSlash" viewBox="-70 -35 140 70" style={{top:at.y+'%',scale:at.dir+' 1'}} aria-hidden="true">
  <path d="M-66 17Q-10 -9 64 -16Q35 -3 -66 17Z" fill="white" stroke="#22202b" strokeWidth="2"/>
  <g stroke="#452523" strokeWidth="2" fill="#ffca45" strokeLinejoin="round">
   <path d="M-5 -4L-15 -22 -4 -14 2 -30 5 -10 20 -19 10 -4M-9 7L-13 21 -3 14 4 26 6 10 16 16 11 3"/>
   <path d="M-30 -6l-8 -6m65 21 8 6m-67 4 -6 7m69 -47 5 -6"/>
  </g>
 </svg>
}
export default function Impossible({win}){
 const playTime=useGameTime()
 const area=useRef(),target=useRef(),game=useRef(),audio=useRef(),reward=useRef(win)
 reward.current=win
 const [phase,setPhase]=useState('free'),[dodges,count]=useState(0),[tip,hint]=useState('Catch me if you can, dammit!')
 const [lowered,lower]=useState(false),[slash,hit]=useState(null)
 const [used,setUsed]=useState(false)
 const [cuts,setCuts]=useState(0)
 const [round,reset]=useState(0),[sound,mute]=useState(true)
 function unlock(){if(sound){audio.current??=effects();audio.current?.resume()}}
 useEffect(()=>()=>audio.current?.close(),[])
 useEffect(()=>{
  const field=area.current,button=target.current
  const timers=new Set()
  let ready=false,hits=0,lastHit=-Infinity,mode='free',until=0,misses=0,lastDodge=-Infinity,track=[],direction=0,vertical=0,speed=0,previous=null
  function after(fn,ms){const id=playTime.after(()=>{timers.delete(id);fn()},ms);timers.add(id)}
  function state(next){mode=next;setPhase(next)}
  function place(x,y){
   button.style.left=x+'%';button.style.top=y+'%'
  }
  function reveal(){
   unlock();lower(true);hint('Oh crap. Who put that there?')
   audio.current?.play('pull')
   ready=true;track=[]
  }
  function dodge(x,y){
   if(mode!=='free'||playTime.now()-lastDodge<70)return
   lastDodge=playTime.now()
   const w=field.clientWidth,h=field.clientHeight,margin=button.offsetWidth/2+12
   const dx=direction*Math.min(w*.36,100*speed),dy=vertical*Math.min(h*.36,100*speed)
   let best=-Infinity,next
   // Prefer open space away from both the pointer and its predicted approach.
   const radius=Math.min(118,w*.23,w/2-margin)
   const rise=Math.min(160,Math.max(48,h*.57-120))
   const oldX=button.offsetLeft,oldY=button.offsetTop
   // Sample a fresh patch of the dodge area, keeping away from the last landing.
   for(let i=0;i<24;i++){
    const a=w/2+(Math.random()*2-1)*radius
    const b=h-58-Math.random()*rise
    const travel=Math.hypot(a-oldX,b-oldY)
    const score=Math.hypot(x-a,y-b)+.45*Math.hypot(x+dx-a,y+dy-b)
      +Math.random()*65-(travel<Math.min(75,radius)?500:0)
    if(score>best){best=score;next=[a/w*100,b/h*100]}
   }
   place(...next);count(++misses)
   hint(taunts[(misses-1)%taunts.length])
   audio.current?.play('dodge')
  }
  function cut(){
   state('fall');place(50,100-58/field.clientHeight*100)
   hint('Oh, hell.');audio.current?.play('cut')
  }
  function impact(){
   if(mode!=='fall')return
   state('dizzy');until=playTime.now()+2000
    hint('Who spun the damn room?')
    audio.current?.play('crush')
    after(()=>{
     if(mode!=='dizzy')return
     announceResult(false);state('free');ready=false;lower(false);hit(null);hits=0;setCuts(0);track=[];previous=null;hint('Ha! Still here, sucker!')
     lastDodge=playTime.now()
    },2000)
  }
  function move(e){
   if(mode!=='free'||!e.isPrimary)return
   const r=field.getBoundingClientRect(),x=e.clientX-r.left-field.clientLeft,y=e.clientY-r.top-field.clientTop
   const now=e.timeStamp,center=field.clientWidth/2
   if(previous&&now>previous.t){
    const vx=(x-previous.x)/(now-previous.t),vy=(y-previous.y)/(now-previous.t)
    vertical=.75*vertical+.25*limit(vy,-1,1)
    direction=.75*direction+.25*limit(vx,-1,1)
    speed=.8*speed+.2*Math.min(3,Math.hypot(vx,vy))
   }
   previous={x,y,t:now}
   track=track.filter(pt=>now-pt.t<65)
   if(ready)for(const pt of track){
    const distance=Math.abs(x-pt.x)
    if(distance<40||Math.abs(pt.x-center)<15||(x-center)*(pt.x-center)>0)continue
    const cross=pt.y+(y-pt.y)*(center-pt.x)/(x-pt.x)
    if(cross<0||cross>field.clientHeight*.18)continue
    if(now-lastHit<85)continue
    // Scale the desktop speed threshold for short touch travel.
    const required=9.4*(e.pointerType==='touch'?Math.min(1,field.clientWidth/640):1)
    // Impact scales with squared swipe velocity at constant stopping distance.
    const velocity=distance/Math.max(1,now-pt.t)
    if(velocity**2>=12*required**2){
     hit({y:100*cross/field.clientHeight,dir:Math.sign(x-pt.x)})
     lastHit=now;track=[previous];setCuts(++hits)
     if(hits===needed)cut()
     else{audio.current?.play('hop');hint(hits%2?'Hey! That was expensive!':'Damn, that tickles!')}
     return
    }
    hint('Was that a breeze?')
   }
   track.push(previous)
   const box=button.getBoundingClientRect()
   if(Math.abs(e.clientX-box.left-box.width/2)<box.width/2+16+speed*4&&Math.abs(e.clientY-box.top-box.height/2)<45)dodge(x,y)
  }
  function click(){
   if(mode==='free'){dodge(button.offsetLeft,button.offsetTop);return}
   if(mode!=='dizzy'||playTime.now()>=until)return
   state('won');audio.current?.play('win');reward.current()
  }
  game.current={move,click,reveal,impact,clear:()=>{track=[];previous=null}}
  function resize(){if(mode!=='won')place(50,100-58/field.clientHeight*100)}
  const unlisten=playTime.listen(()=>game.current?.clear())
  resize();window.addEventListener('resize',resize)
  return ()=>{unlisten();window.removeEventListener('resize',resize);timers.forEach(playTime.cancel);game.current=null}
 },[round])
 return <div className="impGame">
  <div className="impBar"><strong>Dodges · {dodges}</strong><strong>Cuts {cuts}/{needed}</strong><button className="impBulb" disabled={used} aria-label="Reveal hint" onClick={()=>{unlock();setUsed(true)}}><svg width="22" height="22" viewBox="0 0 24 24" fill="#ffdb56" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M8 17c0-3-4-5-4-9a8 8 0 0 1 16 0c0 4-4 6-4 9zM9 20h6m-5 3h4"/></svg></button><button className="impSound" aria-pressed={sound} onClick={()=>{if(sound){audio.current?.close();audio.current=null}mute(!sound)}}>♫ Sound {sound?'on':'off'}</button></div>
  {used&&<div className="impHintBox" role="status">{Array.from('Hint is already in front of you').map((c,i)=><span key={i} style={{animationDelay:i*45+'ms'}}>{c===' '?'\u00a0':c}</span>)}</div>}
  <div key={round} ref={area} className={'impArea imp-'+phase}
   onPointerEnter={()=>game.current?.clear()} onPointerDown={e=>{unlock();game.current?.clear();game.current?.move(e)}}
   onPointerMove={e=>{if(sound&&navigator.userActivation?.hasBeenActive&&!audio.current)unlock();const samples=e.nativeEvent.getCoalescedEvents?.()
    if(samples?.length){for(const pt of samples)game.current?.move(pt)}
    else game.current?.move(e)}} onPointerLeave={()=>game.current?.clear()} onContextMenu={e=>e.preventDefault()}>
   <div className="impForce" aria-hidden="true">FORCE</div>
   {!lowered?<PullCord release={()=>game.current?.reveal()}/>:<>
    <div className="impRig">
     <div key={cuts} className={'impCord'+(cuts?' nicked':'')} style={{'--nick':(slash?.y||9)/18*100+'%'}}/>
     <div className="impStone" onAnimationEnd={e=>{if(e.target===e.currentTarget&&e.animationName==="impFall")game.current?.impact()}}><Rock/></div>
    </div>
    {slash&&<Slash key={cuts} at={slash}/>}
   </>}
   <div className="impFloor"/>
   {phase==='dizzy'&&<svg aria-hidden="true" className="impSmash" viewBox="0 0 280 120" stroke="#19151a" strokeWidth="3" strokeLinejoin="round" fill="#ffdb37">
    <path d="M50 98L10 87 32 79 9 46 48 65 41 26 86 75 181 72 230 28 227 62 269 46 248 77 273 85 230 98Z"/>
    <path d="M63 21l-7 -13m21 18 5 -15m117 5 7 -10M18 107l18 -4m209-1 16 6" strokeLinecap="round"/>
   </svg>}
   <button className="impTarget" ref={target} onPointerDown={e=>{if(e.isPrimary&&e.button===0&&phase==="dizzy"){e.stopPropagation();unlock();game.current?.click()}}} onClick={()=>{unlock();game.current?.click()}} aria-label="Click me">
    {phase==='free'&&<span className="impNote" aria-hidden="true">You can&rsquo;t click me<svg width="38" height="30" viewBox="0 0 38 30" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round"><path d="M32 2Q35 25 5 24M12 17L4 24L14 28"/></svg></span>}
    <span className="impStars" aria-hidden="true">★ ✦ ★</span>
    <span className="impFace" aria-hidden="true"><i/><em/><i/></span>
    Click me
   </button>
   {phase==='dizzy'&&<div className="impFuse"/>}
   {phase==='won'&&<div className="impWin" role="status">
    {Array.from({length:22},(_,i)=><i key={i} style={{left:(i*43%100)+'%',animationDelay:(i%6)*.08+'s',background:['#ff6949','#ffd64d','#8a79ff','#4edca4'][i%4]}}/>)}
    <div><b>★ ★ ★</b><h3>You caught me!</h3><p>{dodges?'After '+dodges+(dodges===1?' dodge':' dodges')+'. Well played!':'First try? Show-off!'}</p>
    <button className="pill dark" onClick={()=>{count(0);setUsed(false);setCuts(0);hit(null);lower(false);hint('Back for more, huh?');setPhase('free');reset(n=>n+1)}}>Play again</button></div>
   </div>}
  </div>
  <p className="impHint" aria-live="polite">{phase==='won'?'Bruno wants your autograph.':tip}</p>
 </div>
}

