import {soundOut} from './sound'
import vacuumSound from './vacuum-sound'
import {swallow} from './vacuum'
import bigBurp from './burp'
import {StandingBruno,animateMouth} from './bruno'
import {createPortal} from 'react-dom'
import React,{useRef,useEffect,useState} from 'react'

import Hulk from './hulk'
function sound(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return {pull(){},finish(){},close(){}}
 const ctx=new Audio()
 ctx.resume().catch(()=>{})
 function note(at,hz,end,len,vol,type='sine'){
  const t=ctx.currentTime+at,o=ctx.createOscillator(),g=ctx.createGain()
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
  g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(.001,t+len)
  o.connect(g).connect(soundOut(ctx));o.start(t);o.stop(t+len)
 }
 note(0,1150,125,.72,.09)
 note(.68,168,33,.64,.52,'triangle')
 for(let i=0;i<6;i++){
  note(1.52+i*.28,175-i*6,48,.24,.36,'triangle')
  note(1.52+i*.28,340,80,.09,.11)
 }
 note(4.15,240,960,.41,.13);note(4.96,305,83,.28,.25,'triangle');note(5.31,630,890,.2,.08)
 for(let i=0;i<3;i++){
  note(5.96+i*.5,100+i*35,390+i*120,.34,.14,'triangle')
  note(6.32+i*.5,155,55,.16,.21)
 }
 note(9,170,650,.19,.11);note(9.2,240,38,.52,.48,'triangle')
 note(9.24,790,120,1.5,.1)
 note(11.44,440,88,.34,.18,'triangle')
 const recording=ctx.decodeAudioData(Uint8Array.from(atob(bigBurp),c=>c.charCodeAt(0)).buffer).catch(()=>null)
 const air=ctx.createBufferSource(),gain=ctx.createGain()
 const raw=atob(vacuumSound)
 air.buffer=ctx.createBuffer(1,raw.length/2,24000)
 const pcm=air.buffer.getChannelData(0)
 for(let i=0;i<pcm.length;i++)pcm[i]=((raw.charCodeAt(2*i)|raw.charCodeAt(2*i+1)<<8)<<16>>16)/32768
 air.connect(gain).connect(soundOut(ctx))
 function pull(){
  const now=ctx.currentTime
  gain.gain.setValueAtTime(0,now)
  gain.gain.linearRampToValueAtTime(1.25,now+.09)
  gain.gain.setValueAtTime(1.25,now+3.26)
  gain.gain.linearRampToValueAtTime(0,now+3.5)
  air.start(now)
 }
 function finish(){
  const now=ctx.currentTime
  note(.1,320,62,.31,.24,'triangle')
  recording.then(buffer=>{
   if(!buffer||ctx.state==='closed')return
   const source=ctx.createBufferSource(),level=ctx.createGain()
   level.gain.value=.78
   source.buffer=buffer;source.connect(level).connect(soundOut(ctx))
   source.start(now+.25)
  })
  note(3.14,110,420,.23,.16);note(3.81,510,710,.23,.1)
 }
 return {pull,finish,close:()=>ctx.close()}
}
export function Temp({scene}){
 const trigger=useRef(),stage=useRef(),stop=useRef(),[playing,set]=useState(false)
 useEffect(()=>()=>stop.current?.(),[])
 React.useImperativeHandle(scene,()=>({start}))
 function start(button){
  if(playing){stop.current();set(false);return}
  trigger.current=button
  const el=stage.current,dock=document.querySelector(".dock.wrap"),hit=document.querySelector('.dcf-hit[aria-label^="Bruno"]')
  if(!hit)return
  const originalY=scrollY
  if(dock.getBoundingClientRect().top>innerHeight-35||dock.getBoundingClientRect().top<255)dock.scrollIntoView({block:'center',behavior:'instant'})
  const audio=sound(),reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  const get=s=>el.querySelector(s),ape=get('.drummer'),pal=get('.brunoLeap')
  const poseMouth=animateMouth(pal)
  const arms=el.querySelectorAll('.apeArm'),hits=el.querySelectorAll('.apeHit')
  const main=document.querySelector("main"),reset=get(".brunoReset")
  let meals,finishedAt,frame,then=performance.now(),last=-1
  document.body.classList.add('brunoShow')
  reset.hidden=true;get('.resetSeed').hidden=true
  set(true);dock.classList.add('showtime')
  function shake(n){
   if(!reduced)dock.parentElement.animate([{translate:'0 0'},{translate:n+'px -'+n+'px'},{translate:-n+'px 4px'},{translate:'2px -2px'},{translate:'0 0'}],220)
  }
  function clear(){
   stop.current=null;poseMouth(0,0,0,0)
   meals?.cancel()
   main.inert=false
   document.body.classList.remove('brunoShow','brunoMeal','brunoEmpty')
   reset.hidden=true
   trigger.current?.focus({preventScroll:true})
   window.scrollTo({top:originalY,behavior:'instant'})
   cancelAnimationFrame(frame);dock.classList.remove('showtime','brunoGone');audio.close()
   window.removeEventListener('pagechange',finish);document.removeEventListener('keydown',key)
  }
  function finish(){clear();set(false)}
  function key(e){if(e.key==='Escape')finish()}
  stop.current=clear;window.addEventListener('pagechange',finish);document.addEventListener('keydown',key)
  const clip=x=>Math.min(1,Math.max(0,x))
  function draw(now){
   const elapsed=(now-then)/1000
   const t=finishedAt===undefined?Math.min(elapsed,15.25):15.25+elapsed-finishedAt
   const center=clip((t-10.64)/.81),floor=dock.getBoundingClientRect().top
   el.style.top=(floor*(1-center)+innerHeight*.63*center)+"px"
   const base=el.getBoundingClientRect(),r=hit.getBoundingClientRect()
   const room=Math.max(88,(floor-r.bottom-6)/1.5)
   el.style.setProperty('--ape','min(32vw,28vh,242px,'+room+'px)')
   const w=ape.clientWidth
   pal.classList.toggle('wideAwake',t>=5.96)
   const drop=clip(t/.68),land=Math.sin(Math.PI*clip((t-.68)/.32))
   const roar=t>1.22&&t<3.17
   const beat=Math.floor((t-1.38)/.28)
   const pulse=Math.max(0,1-Math.abs((t-1.52)/.28-Math.round((t-1.52)/.28))*2)
   if(t>=.68&&last<0){shake(9);last=0}
   if(beat>=0&&beat<6&&pulse>.82&&last===beat){shake(3);last++}
   if(t>=4.96&&last<7){shake(5);last=7}
   const g=clip((t-5.96)/1.5)
   const step=Math.floor(g*3),part=g*3-step
   const grow=reduced?g:(step+[0,.14,.33,.33,.57,.75,.75,.94,1.06,1][Math.floor(part*10)])/3
   if(g===1&&last===7){shake(6);last++}
   const shift=w*(.1*clip((t-3.9)/.9)+.23*grow)
   ape.style.transform='translate(-50%,0) translate('+shift+'px,'+((drop*drop-1)*(base.top+20))+'px) scale('+(1+.15*land)+','+(1-.23*land)+')'
   const flight=clip((t-9.2)/1.65)
   const speed=get('.exitStreak')
   speed.style.opacity=Math.min(1,flight*22)*clip((.8-flight)*4)
   speed.style.transform='translateX('+(shift+flight*(innerWidth*.52+w)-w*.4)+'px)'
   if(flight>0){
    if(last===8){shake(10);last++}
    ape.style.transform='translate(-50%,0) translate('+(shift+flight*(innerWidth*.52+w))+'px,'+(-Math.sin(flight*Math.PI)*w*.75)+'px) rotate('+(flight*385)+'deg)'
    ape.style.opacity=1-clip((flight-.88)*9)
   }else ape.style.opacity=1
   const gaze=clip((t-3.25)/.18)-2*clip((t-3.74)/.36)
   get('.apeFace').setAttribute('transform','translate('+gaze*9+' '+((roar?-5*pulse:0)-grow*7)+') rotate('+(gaze*4+grow*9)+' 285 199)')
   get('.apeMouth').style.opacity=+roar
   get('.apeMouth').setAttribute('transform','translate(288 180) scale(1 '+(1+pulse*.26)+') translate(-288 -180)')
   arms.forEach((a,i)=>{
    const swing=clip((t-1.04)/.32)*clip((3.46-t)/.34)
    const force=beat>=0&&beat<6&&beat%2===i?Math.sin(Math.PI*pulse/2):0
    const side=i?-1:1
    a.setAttribute('transform','rotate('+side*((1-drop)*28+swing*(-20+force*29))+' '+(i?390:175)+' 235)')
    a.querySelector('.forearm').setAttribute('transform','rotate('+(-side*swing*(72+force*54))+' '+(i?439:127)+' 310)')
    hits[i].style.opacity=+(force>.83)
   })
   const u=clip((t-4.15)/.81),jump=t>=4.15
   dock.classList.toggle('brunoGone',jump)
   const dx=r.left+r.width/2-base.left-base.width/2,dy=r.bottom-base.top
   pal.style.opacity=+jump
   const squash=Math.sin(Math.PI*clip((t-4.96)/.24))
   pal.style.transform='translate(-50%,0) translate('+(dx*(1-u)-w*(.59+.23*grow)*u*(1-center))+'px,'+(dy*(1-u)-4*u*(1-u)*Math.min(180,base.top*.34))+'px) rotate('+(-18*Math.sin(u*Math.PI))+'deg) scale('+((1-u)*r.width/pal.clientWidth+u+1.52*grow)+','+((1-u)*r.height/pal.clientHeight+u+1.52*grow-.22*squash)+')'
   get('.apeComic').textContent=t>9.67?'':t>9.2?'POW!':roar?'Hulk!':t>7.46?'?!':t>5.96?['PO!','POOF!','POOOF!'][step]:t>.68&&t<1.18?'THOOM!':''
   get('.apeComic').style.left='calc(50% + '+shift+'px)'
   get('.apeComic').style.rotate=(-7+3*pulse)+'deg'
   const punch=clip((t-8.96)/.24)*clip((9.91-t)/.25)
   get('.brunoPunch').setAttribute('transform','translate(43 -50) scale('+(1.27*punch)+' '+(1.4*punch)+') translate(-43 50)')
   const inhale=clip((t-15.65)/.25)*clip((16.3-t)/.16)
   const burp=clip((t-16.27)/.1)*clip((17.54-t)/.22)
   const open=clip((t-11.44)/.32)*clip((15.58-t)/.31)
   poseMouth(open?elapsed:t,open,inhale,burp)
   if(t>=11.73&&!meals){
    document.body.classList.add('brunoMeal')
    main.inert=true
    meals=swallow(reduced);audio.pull()
   }
   if(meals&&!document.body.classList.contains('brunoEmpty')){
    const target=get('.snackHole > .lipMask').getBoundingClientRect()
    if(meals.update(elapsed-11.73,target)){
     finishedAt=elapsed
     audio.finish()
     document.body.classList.add('brunoEmpty')
    }
   }
   if(burp>0){
    const label=get('.apeComic')
    label.textContent='BUUURP!'
    label.style.left='50%'
    label.style.bottom=(pal.clientHeight*2.98+8)+'px'
    label.style.transform='translateX(-50%) scale('+burp+')'
    if(!reduced)pal.style.transform+=' rotate('+(1.9*Math.sin(t*49))+'deg)'
   }else{
    get('.apeComic').style.bottom=''
    get('.apeComic').style.transform=''
   }
   if(t>=17.72){
    const squat=Math.sin(Math.PI*clip((t-17.72)/.79))
    const hop=Math.sin(Math.PI*clip((t-18.32)/.58))
    pal.style.transform+=' translateY('+(-hop*14)+'px) scale('+(1+.1*squat)+','+(1-.23*squat)+')'
    if(t>=18.36){
     const p=clip((t-18.36)/.71),seed=get('.resetSeed')
     const fall=Math.min(100,innerHeight*.3)
     seed.hidden=p===1
     seed.style.transform='translate(-50%,'+(-w*.24+(fall+w*.24)*p*p)+'px)'
     const pop=clip((t-19.07)/.19)
     reset.hidden=p<1
     reset.style.transform='translate(-50%,'+fall+'px) scale('+(reduced?1:.12+.88*pop+.46*Math.sin(pop*Math.PI))+')'
     if(pop===1){reset.focus({preventScroll:true});return}
    }
   }
   frame=requestAnimationFrame(draw)
  }
  draw(then)
 }
 return createPortal(<div className="tempStage" ref={stage}><svg className="exitStreak" viewBox="0 0 180 90" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><path d="M16 17L165 10M88 31L173 26M5 52L147 49M48 70L169 67M103 80L161 79"/></svg><Hulk/><span className="resetSeed" hidden/><button hidden className="brunoReset" onClick={start}>Reset ↻</button><div className="brunoLeap"><StandingBruno/></div><b className="apeComic"/></div>,document.body)
}
