import React from 'react'
import Matter from 'matter-js'

const events=['Snack storm','Paperquake','Ink tsunami','Lightning strike','Eraser attack']
export function ChaosGauge({level,event,trigger}){
 return <div className="chaosGauge">
 <div role="meter" aria-label="Chaos meter" aria-valuemin={0} aria-valuemax={100} aria-valuenow={level} title="Fill this to summon the giant eraser!">
 <i style={{width:level+'%'}}/><b>Chaos {level}%</b>
 </div>
 <strong role="status">{event<0?(level>=75?'The eraser is watching…':'Fill the meter to summon the eraser!'):event===4?'Dodge the eraser!':events[event]+'!'}</strong>
 <button disabled={event>=0} onClick={trigger} title="Start a random disaster"><svg width="22" height="22" viewBox="0 0 30 30" stroke="#18151c" strokeWidth="2.3" strokeLinejoin="round"><path fill="#ffe267" d="M16 2L2 26L28 25Z"/><path d="M15 10L15 17M15 20V22" strokeWidth="3"/></svg>Disaster!</button>
 </div>
}
const hand=`<svg viewBox="0 0 240 195" stroke="#1b1720" stroke-width="4" stroke-linecap="round" stroke-linejoin="round">
<path fill="#ffbe91" d="M245 8L176 42Q142 24 115 41L64 79Q34 108 55 132Q67 146 91 140Q133 163 171 121L246 91"/>
<path fill="#8fcffc" d="M175 37L1470 -500L1470 -388L202 111Z"/><path fill="white" d="M174 36L189 32L216 108L200 115Z"/>
<g transform="rotate(-27 70 134)"><rect x="8" y="101" width="133" height="66" rx="11" fill="#ff8ba6"/><path fill="#fff8d9" d="M50 101H111V167H50Z"/><path d="M21 154H42M20 147H32M63 122L71 127L64 132M93 122L86 127L94 132M75 144Q79 135 84 144" fill="none"/></g>
<path fill="#ffbe91" d="M143 63Q114 48 95 61L55 89C39 105 57 120 76 111L109 95Q124 119 158 102"/>
<path fill="#ffbe91" d="M102 143Q91 152 100 166Q112 180 129 158Q145 169 158 140Q176 140 177 115M129 158L138 143M158 140L163 128"/>
<path d="M62 96Q68 88 75 95M147 75L156 80M155 71L164 75" stroke-width="2" fill="none"/></svg>`
export function disasterEngine({board,objects,launch,held,reduce,setLevel,setEvent}){
 let level=0,active=-1,time=0,next=18000,previous=-1,layer,beat=-1,target,tip
 const erased=new Set()
 const free=()=>objects.filter(b=>b!==held()&&!b.node.style.visibility)
 function add(n){
  if(active===4)return
  level=Math.min(100,level+n);setLevel(level)
  if(level===100&&active<0)start()
 }
 function start(){
  if(active>=0)return
  active=level===100?4:(previous+1+Math.floor(Math.random()*(previous<0?4:3)))%4
  if(active!==4)previous=active
  setEvent(active);time=0;beat=-1
  layer=document.createElement('div');layer.className='weather weather'+active;board.append(layer)
  if(active===4){
   layer.innerHTML=hand
   tip={x:board.clientWidth+50,y:0}
   target={x:board.clientWidth/2,y:board.clientHeight/2}
  }
  if(active===2)layer.innerHTML='<svg width="100%" height="100%" preserveAspectRatio="none" viewBox="0 0 600 100"><path stroke="#151322" stroke-width="3" fill="#689bff" d="M-4 20 Q30 -7 60 20T120 20T180 20T240 20T300 20T360 20T420 20T480 20T540 20T604 20V110H-4Z"/></svg>'
 }
 function finish(){
  for(const b of erased)b.node.classList.remove('rubbed')
  erased.clear();layer.remove()
  board.querySelectorAll(".rubbed").forEach(node=>node.classList.remove("rubbed"))
  if(active===4){level=0;setLevel(0)}
  active=-1;setEvent(-1);next=18000+Math.random()*12000
  if(level===100)start()
 }
 function tick(dt){
  const w=board.clientWidth,h=board.clientHeight
  if(active<0){next-=dt;if(!reduce&&next<=0)start();return}
  time+=dt
  const duration=[3900,3000,4500,3600,7200][active]
  if(time>=duration){finish();return}
  const phase=time/duration,step=Math.floor(time/[165,210,110,720,130][active])
  const pulse=step!==beat;beat=step
  if(active===0&&pulse){
   const snack=document.createElement('div')
   snack.innerHTML=board.querySelector('[data-part="icon-0"]').innerHTML
   snack.style.left=Math.random()*90+'%';layer.append(snack)
   snack.animate([{transform:'translateY(-65px)'},{transform:'translateY('+h+'px) rotate(400deg)'}],{duration:920,fill:'forwards'})
   const items=free(),b=items[Math.floor(Math.random()*items.length)]
   launch(b,Math.random()*12-6,-11)
  }else if(active===1&&pulse){
   if(!reduce)board.animate([{translate:'-5px 2px'},{translate:'5px -3px'},{translate:'0 0'}],190)
   for(const b of free())if(Math.random()<.45)launch(b,step%2?8:-8,-Math.random()*10)
  }else if(active===2){
   const depth=h*.72*Math.sin(phase*Math.PI)
   layer.style.height=depth+'px'
   if(pulse)for(const b of free())if(b.position.y>h-depth)launch(b,6*Math.cos(phase*7),-6)
  }else if(active===3&&pulse){
   const items=free(),b=items[Math.floor(Math.random()*items.length)],{x,y}=b.position
   layer.innerHTML='<svg width="100%" height="100%"><path transform="translate('+x+' 0)" stroke="#211623" stroke-width="3" fill="#ffdb46" d="M-12 0L-36 '+y*.58+'H-8L0 '+y+'L34 '+y*.41+'H7L23 0Z"/></svg>'
   layer.animate([{opacity:1},{opacity:0}],{duration:470,fill:'forwards'})
   launch(b,Math.random()*26-13,-17)
  }else if(active===4){
   const speed=Math.min(1,dt*.005)
   tip.x+=(target.x-tip.x)*speed;tip.y+=(target.y-tip.y)*speed
   const x=tip.x+Math.sin(time*.032)*14,y=tip.y
   layer.style.transform='translate('+x+'px,'+y+'px) translate(-10%,-84%)'
   if(pulse){
    for(const b of free())if(Math.hypot(b.position.x-x,b.position.y-y)<48+b.width*.35){
     b.node.classList.add('rubbed');erased.add(b)
    }
    for(const mark of board.querySelectorAll('.smashMark,.clawHole'))if(Math.hypot(mark.offsetLeft-x,mark.offsetTop-y)<90)mark.classList.add('rubbed')
   }
  }
 }
 return {tick,start,add,aim(e){if(active===4)target={x:e.clientX,y:e.clientY}}}
}
