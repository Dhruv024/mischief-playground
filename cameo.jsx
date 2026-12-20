import {soundOut} from './sound'
import {makeSpider} from './spider'
import React,{useEffect,useRef} from 'react'
import {createPortal} from 'react-dom'
import jersey from './number-seven'
import siu from './siu'
import {ten,voice} from './number-ten'

const clamp=x=>Math.max(0,Math.min(1,x))
const pulse=x=>x>0&&x<1?Math.sin(Math.PI*x):0

// Remove only paper connected to the outside, preserving the white jersey and eyes.
function sprite(src,w,h,crop){
 const sheet=document.createElement('canvas')
 sheet.width=w;sheet.height=h
 const p=sheet.getContext('2d'),img=new Image()
 img.onload=()=>{
  if(crop){
   const s=img.width/736
   p.drawImage(img,105*s,420*s,460*s,540*s,0,0,w,h)
  }else p.drawImage(img,0,0,w,h)
  const pixels=p.getImageData(0,0,w,h),rgba=pixels.data,stack=[0]
  while(stack.length){
   const i=stack.pop(),k=i*4
   if(!rgba[k+3]||Math.min(rgba[k],rgba[k+1],rgba[k+2])<198)continue
   rgba[k+3]=0
   if(i%w)stack.push(i-1)
   if(i%w<w-1)stack.push(i+1)
   if(i>=w)stack.push(i-w)
   if(i<w*(h-1))stack.push(i+w)
  }
  p.putImageData(pixels,0,0)
  sheet.loaded=true
 }
 img.src=src
 return sheet
}
function shape(p,d,color,stroke='#190f0e',width=6){
 const path=new Path2D(d)
 if(color){p.fillStyle=color;p.fill(path)}
 if(stroke){p.strokeStyle=stroke;p.lineWidth=width;p.stroke(path)}
}
function oval(p,x,y,w,h,color){
 p.beginPath();p.ellipse(x,y,w,h,0,0,Math.PI*2);p.fillStyle=color;p.fill()
}
function grin(p,x,y,size,loud){
 p.save();p.translate(x,y);p.scale(size,size)
 const outline=new Path2D(loud?'M-23 0C-24 -45 24 -45 23 0C23 44 -23 44 -23 0Z':'M-34 -12Q0 -3 34 -12C26 39 -26 39 -34 -12Z')
 p.fillStyle='#2b121b';p.fill(outline)
 p.save();p.clip(outline)
 oval(p,0,loud?26:19,23,14,'#ff7287')
 oval(p,0,loud?-30:-15,32,14,'#fff')
 p.restore();p.lineWidth=4;p.strokeStyle='#160f12';p.stroke(outline);p.restore()
}
function sevenFace(p,laugh,gaze){
 if(!laugh){
  if(gaze){
   p.save();p.scale(.5,.5)
   for(const x of [286,412]){
    p.save();p.translate(x,263)
    if(x>350)p.scale(-1,1)
    const eye=new Path2D('M-29 8Q-13 -34 30 8Q4 13 -29 8Z')
    p.save();p.clip(eye)
    p.fillStyle='#fff';p.fillRect(-32,-24,64,40)
    const shift=gaze*(x>350?-1:1)*16
    oval(p,shift,0,12,13,'#140f10')
    oval(p,shift-3,-5,3,3,'#fff')
    p.restore()
    shape(p,'M-29 8Q-13 -34 30 8',null,'#1a1111',3)
    p.restore()
   }
   p.restore()
  }
  oval(p,174,200,19,19,"#f9bf8e")
  shape(p,"M159 196Q174 210 189 195",null,"#281611",3)
  return
 }
 p.save();p.scale(.5,.5)
 for(const x of [282,411]){
  oval(p,x,267,37,20,'#f8c392')
  shape(p,'M'+(x-25)+' 271q24 -31 51 0',null,'#211312',9)
 }
 oval(p,348,401,47,41,'#fac694')
 grin(p,348,395,1.26+Math.sin(laugh*23)*.12,false)
 p.restore()
}
// Pivot around the shoulders, leaving the jersey and ball attached during the peek.
function drawTen(p,img,u,side,laugh){
 const shout=pulse((u-.84)/.83),giggle=laugh?Math.sin(laugh*23):0
 p.save()
 p.translate(230,269-6*shout+3*giggle)
 p.rotate(-side*(.18+.045*shout)+.035*giggle)
 p.translate(-341,-690)
 p.drawImage(img,105,420)
 if(laugh){
  for(const x of [258,420]){
   oval(p,x,678,61,63,'#2d1e17')
   shape(p,'M'+(x-39)+' 690q37 -52 78 0',null,'#fff7de',11)
   oval(p,x,729,25,6,'#ff8b84')
  }
  grin(p,341,746,.9+.13*giggle,false)
 }else{
  const blink=pulse((u-.59)/.19)
  for(const x of [258,420]){
   if(blink)oval(p,x,678,62,64*blink,'#2e2019')
   if(!blink){oval(p,x-15*side,651-shout*17,10+6*shout,10+6*shout,'#fff');oval(p,x+18*side,688,4,4,'#fff')}
   else shape(p,'M'+(x-38)+' 675q38 22 76 0',null,'#fff',6)
  }
  if(shout)grin(p,341,741,.28+.86*shout,true)
  else shape(p,'M328 738q13 14 26 0',null,'#291413',5)
 }
 p.restore()
}

const visitKey='mischief:automaticVisits'
const visitors=[
 {id:'ronaldo',name:'Ronaldo',note:'With Messi',icon:<span aria-hidden="true">⚽</span>},
 {id:'spider',name:'Spiderman',note:'Rope drop',icon:<svg width="21" height="21" viewBox="0 0 24 24" stroke="currentColor" strokeWidth="1.8" fill="none" strokeLinecap="round"><path d="M12 0v8M10 12L5 8 2 11M14 12l5-4 3 3M9 14H4l-2 3M15 14h5l2 3M10 16l-5 2-1 4M14 16l5 2 1 4"/><ellipse cx="12" cy="14" rx="5" ry="6" fill="#ff5148"/><path d="M10 13v1m4-1v1"/></svg>}
]
function readVisits(){
 let saved
 try{saved=JSON.parse(localStorage.getItem(visitKey))}catch{}
 return {ronaldo:saved?.ronaldo!==false,spider:saved?.spider!==false}
}
let automatic=readVisits()

export function CameoSettings({close}){
 const [enabled,setEnabled]=React.useState(automatic)
 const [temporary,setTemporary]=React.useState(false)
 function toggle(id){
  automatic={...automatic,[id]:!automatic[id]}
  setEnabled(automatic)
  try{localStorage.setItem(visitKey,JSON.stringify(automatic));setTemporary(false)}
  catch{setTemporary(true)}
 }
 function call(id){
  close()
  document.dispatchEvent(new Event('call-'+id))
 }
 return <div className="visitOptions">
  <p>Choose who drops in automatically.</p>
  {visitors.map(({id,name,note,icon})=><button key={id} type="button" role="switch" aria-label={name} aria-checked={enabled[id]} onClick={()=>toggle(id)}>
   <span className="visitIcon">{icon}</span>
   <span>{name}<small>{note}</small></span>
   <strong>{enabled[id]?'On':'Off'}</strong><i aria-hidden="true"/>
  </button>)}
  {temporary&&<small role="status">Settings will last until you refresh.</small>}
  <div className="visitCalls">
   <small>Call once without changing your settings.</small>
   {visitors.map(({id,name})=><button key={id} className="pill" onClick={()=>call(id)}>Call {name}</button>)}
  </div>
 </div>
}

export default function Cameo(){
 const stage=useRef(),web=useRef()
 useEffect(()=>{
  const spider=makeSpider(web.current,()=>audio)

  const el=stage.current,[seven,messi]=el.children
  const pens=[seven,messi].map(actor=>actor.querySelector('canvas').getContext('2d'))
  const reduced=matchMedia('(prefers-reduced-motion:reduce)').matches
  const images=[sprite(jersey,368,552),sprite(ten,460,540,true)]
  let due=Date.now()+60000,audio,frame,started,side,manual=false
  const clips=[],sounds=[],blocks=Array.from({length:46*69},(_,i)=>i)
  const ready=()=>!document.hidden&&!document.body.classList.contains('brunoShow')&&!document.querySelector('dialog[open],.chaos,#pocketPanel:not([hidden])')
  function enable(){
   const Audio=window.AudioContext||window.webkitAudioContext
   if(!Audio)return
   if(!audio){
    audio=new Audio()
    ;[siu,voice].forEach((data,i)=>audio.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
     .then(buffer=>{clips[i]=buffer}).catch(()=>{}))
   }
   audio.resume().catch(()=>{})
  }
  function hide(){
   cancelAnimationFrame(frame)
   el.hidden=true
   for(const sound of sounds)sound?.stop()
   sounds.length=0
   for(const actor of [seven,messi])actor.classList.remove('shouting')
  }
  function play(){
   spider.stop()
   manual=false
   for(let i=blocks.length-1;i>0;i--){
    const j=Math.floor(Math.random()*(i+1))
    ;[blocks[i],blocks[j]]=[blocks[j],blocks[i]]
   }
   side=Math.random()<.5?-1:1
   messi.querySelector("b").style.left=side===1?"32%":"68%"
   el.hidden=false
   const y=60+Math.random()*22
   seven.style.top=messi.style.top=y+'vh'
   started=performance.now()
   draw(started)
  }
  function draw(now){
   if(!ready())return hide()
   const t=(now-started)/1000,u=t-2.43,laugh=Math.max(0,u-1.76)
   const dissolve=clamp((t-5.8)/.85)
   if(dissolve===1)return hide()
   // Second recording starts after the first clip, with laughter already in it.
   for(const [i,offset] of [[0,t-.45],[1,u-.64]]){
    if(!sounds[i]&&clips[i]&&audio.state==='running'&&offset>=0&&offset<clips[i].duration){
     const source=sounds[i]=audio.createBufferSource()
     source.buffer=clips[i];source.connect(soundOut(audio));source.start(0,offset)
    }
   }
   const step=clamp(u/.62)
   const jiggle=laugh?Math.abs(Math.sin(laugh*12)):0
   const fall=(clamp(t/.65)**2-1)*(seven.offsetTop+12)
   function pose(actor,x,y,angle,squash,shout){
    actor.classList.toggle('shouting',shout)
    actor.style.left='calc(50% + '+x+'px)'
    actor.style.transform='translate(-50%,-100%)'+(reduced?'':' translateY('+y+'px) rotate('+angle+'deg) scale('+(1+squash)+','+(1-squash)+')')
   }
   const first=t>=.85&&t<2.10
   pose(seven,0,fall-jiggle*10,first?Math.sin(t*63)*1.7:0,.15*pulse((t-.65)/.32)+.04*jiggle,first)
   messi.hidden=u<0
   const retreat=clamp((t-5.8)/.78)
   const peek=reduced?1:(1-(1-step)**3)*(1-retreat*retreat*(3-2*retreat))
   const inset=messi.offsetWidth*(.78*peek-.56)
   pose(messi,side*(document.documentElement.clientWidth/2-inset),-jiggle*6,0,0,u>=.86&&u<1.69)
   pens.forEach((p,i)=>{
    if(i&&u<0)return
    const {width:w,height:h}=p.canvas
    p.clearRect(0,0,w,h)
    if(i)drawTen(p,images[1],u,side,laugh)
    else{p.drawImage(images[0],0,0);if(t>2.15)sevenFace(p,laugh,side*clamp((u-.11)/.16))}
    if(i) return // Only Ronaldo dissolves.
    for(let k=0;k<blocks.length*dissolve;k++){
     const n=blocks[k]
     p.clearRect(Math.floor(n%46*w/46),Math.floor(Math.floor(n/46)*h/69),Math.ceil(w/46),Math.ceil(h/69))
    }
   })
   frame=requestAnimationFrame(draw)
  }
  function tick(){
   if(!el.hidden||!web.current.hidden||!ready())return
   if(manual){if(images.every(i=>i.loaded))play();return}
   if(Date.now()<due)return
   const football=automatic.ronaldo&&images.every(i=>i.loaded)
   const webReady=automatic.spider&&spider.loaded
   if(!automatic.ronaldo&&!automatic.spider){due=Date.now()+250000;return}
   if(!football&&!webReady)return
   due=Date.now()+250000
   if(football&&(!webReady||Math.random()<.5))play()
   else spider.play()
  }
  function test(){enable();spider.stop();hide();manual=true;tick()}
  function summon(){enable();hide();manual=false;requestAnimationFrame(()=>{if(ready())spider.play()})}
  function visibility(){if(document.hidden){hide();spider.stop()}else tick()}
  document.addEventListener("call-spider",summon)
  document.addEventListener('call-ronaldo',test)
  document.addEventListener('visibilitychange',visibility)
  document.addEventListener('pointerdown',enable)
  document.addEventListener('keydown',enable)
  const timer=setInterval(tick,200)
  return ()=>{
   clearInterval(timer);hide();spider.stop()
   document.removeEventListener("call-spider",summon)
   document.removeEventListener('call-ronaldo',test)
   document.removeEventListener('visibilitychange',visibility)
   document.removeEventListener('pointerdown',enable)
   document.removeEventListener('keydown',enable)
   audio?.close()
  }
 },[])
 return createPortal(<><canvas className="spiderScene" ref={web} hidden aria-hidden="true"/><div hidden ref={stage} aria-hidden="true">
  <div className="sevenScene"><b>SUIIIIII!</b><canvas width="368" height="552"/></div>
  <div className="sevenScene tenScene"><b>SIUU!</b><canvas width="460" height="540"/></div>
 </div></>,document.body)
}

