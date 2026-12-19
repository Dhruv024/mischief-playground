import React from 'react'
import Matter from 'matter-js'
const {Body,Bodies,Composite}=Matter
const tools=[
 ['Black hole','Hold to pull everything in. Release to blast off!','#cbb2ff','M4 15Q0 4 14 3Q30 5 24 18Q18 29 9 21Q2 13 12 9Q21 6 20 15Q19 21 13 17Q10 14 15 13'],
 ['Tornado','Drag a twister across the page.','#91defe','M2 5Q12 0 26 5L22 10L5 11ZM6 15L21 13L16 18L9 19ZM11 22L16 21L12 26Z'],
 ['Magnet','Hold to attract. Tap Magnet again to repel.','#ff8774','M4 4H10V16Q14 23 18 16V4H24V16Q23 25 14 25Q4 24 4 16ZM4 10H10M18 10H24'],
 ['Freeze','Time out! Tap Freeze again to thaw.','#9ce7fa','M14 2V26M3 8L25 20M3 20L25 8M10 4L14 8L18 4M10 24L14 20L18 24M4 13L8 11L7 6M21 22L20 17L25 15M3 15L8 17L7 22M21 6L20 11L25 13'],
 ['Magic pencil','Draw a doodle. Let go to drop it!','#ffd356','M3 25L5 17L19 3Q23 0 26 9L12 23ZM5 17L12 23M16 6L23 12M4 22L7 24'],
 ['Bubble gun','Tap near a friend to float them. Tap their bubble to pop it!','#ffacdf','M2 14A9 9 0 1 0 20 14A9 9 0 1 0 2 14M6 13Q6 10 10 9M19 5A3 3 0 1 0 25 5A3 3 0 1 0 19 5M22 23a2 2 0 1 0 4 0a2 2 0 1 0-4 0'],
 ['Rewind','Rolling back the last 10 seconds of motion…','#ff9968','M2 14L13 5V23ZM13 14L25 5V23Z'],
 ['Mutation','Tap a doodle to scramble its shape.','#a2ea99','M10 3H18M11 4V11L3 22Q2 25 7 25H22Q27 25 24 21L17 11V4M8 16Q13 13 21 17M11 20H12M17 21H18']
]
export function PowerBar({mode,pick}){
 const active=mode===8?2:mode
 return <div className="powerBar" role="group" aria-label="Superpowers">
 {tools.map(([name,hint,color,path],i)=><button type="button" key={name} style={{'--paint':color}} title={name} aria-label={name} aria-pressed={active===i} onClick={()=>pick(i)}>
 <svg viewBox="0 0 28 28" fill={i===0?'none':color} stroke="#17131b" strokeWidth="2.1" strokeLinecap="round" strokeLinejoin="round"><path d={path}/></svg><span>{name}</span></button>)}
 {active>=0&&<strong role="status">{mode===8?'Repel! Hold to push. Tap Magnet to put it away.':tools[active][1]}</strong>}
 </div>
}

export function makePowers({board,objects,world,launch,wake,removePiece,setMode,sticker}){
 let mode=-1,drag,history=[],next=0,clock=0,until=0
 const distance=(b,x,y)=>Math.hypot(b.position.x-x,b.position.y-y)
 function select(i){
  if(drag)return
  if(mode===6)history=[]
  mode=i===mode?(i===2?8:-1):i
  if(mode===6&&!history.length){mode=-1;sticker(board.clientWidth/2,70,'Make some trouble first!')}
  if(mode===6)until=history.at(-1).time
  board.classList.toggle('iced',mode===3)
  board.classList.toggle('casting',mode>=0)
  for(const animation of board.getAnimations({subtree:true})){
   if(mode===3||mode===6)animation.pause()
   else if(animation.playState==='paused')animation.play()
  }
  setMode(mode)
 }
 function pop(b){
  b.float=0;b.node.classList.remove('soap')
  sticker(b.position.x,b.position.y,'plip!')
  launch(b,Math.random()*8-4,5)
 }
 function mutate(b){
  wake(b)
  if(!b.original)b.original=b.width
  const factor=Math.min(b.original*(b.width>b.original?.64:1.25+Math.random()*.6),board.clientWidth*.33,board.clientHeight*.36)/b.width
  const sx=factor*(Math.random()>.5?1.18:.81),sy=factor*b.width/b.height
  Body.scale(b,sx,sy)
  b.width*=sx;b.height*=sy
  b.node.style.width=b.width+'px';b.node.style.height=b.height+'px'
  if(b.kind==='letter')b.node.style.fontSize=b.height+'px'
  else b.node.querySelector('svg').setAttribute('preserveAspectRatio','none')
  b.node.classList.add('mutant')
  b.node.style.filter='hue-rotate('+Math.random()*360+'deg) drop-shadow(2px 3px #a2ea99)'
  sticker(b.position.x,b.position.y-36,factor>1?'BIG-ish!':'smol.')
  launch(b,Math.random()*10-5,-7)
 }
 function down(e,b){
  if(mode<0)return false
  if(drag||mode===3||mode===6)return true
  const x=e.clientX,y=e.clientY
  if(mode===5||mode===7){
   const targets=objects.filter(o=>!o.node.style.visibility&&(mode===5?o.kind==='pal':['pal','icon','letter'].includes(o.kind)))
   const target=targets.includes(b)?b:targets.sort((a,c)=>distance(a,x,y)-distance(c,x,y))[0]
   if(mode===7)mutate(target)
   else if(target.float)pop(target)
   else{wake(target);target.float=clock+5400;target.node.classList.add('soap')}
   return true
  }
  board.setPointerCapture(e.pointerId)
  const node=document.createElement('div')
  node.className='spell '+(['sink','twister','pull','','sketch'][mode]||'push')
  if(mode===4)node.innerHTML='<svg width="100%" height="100%"><polyline/></svg>'
  board.append(node);drag={id:e.pointerId,node,points:[],x,y};move(e)
  return true
 }
 function move(e){
  if(!drag||drag.id!==e.pointerId)return
  const {node,points}=drag
  const x=drag.x=Math.max(0,Math.min(board.clientWidth,e.clientX)),y=drag.y=Math.max(0,Math.min(board.clientHeight,e.clientY))
  if(mode!==4){node.style.left=x+'px';node.style.top=y+'px';return}
  const p=points.at(-1)
  if(points.length<90&&(!p||Math.hypot(p.x-x,p.y-y)>7)){
   points.push({x,y});node.querySelector('polyline').setAttribute('points',points.map(p=>p.x+','+p.y).join(' '))
  }
 }
 function drop(points,node){
  if(points.length<2)return
  const parts=points.slice(1).map(({x,y},i)=>{
   const p=points[i]
   return Bodies.rectangle((p.x+x)/2,(p.y+y)/2,Math.hypot(x-p.x,y-p.y)+2,8,{angle:Math.atan2(y-p.y,x-p.x)})
  })
  const b=Body.create({parts,restitution:.67}),{x,y}=b.position
  const w=2*Math.max(...points.map(p=>Math.abs(p.x-x)))+10,h=2*Math.max(...points.map(p=>Math.abs(p.y-y)))+10
  node.className='piece sketch'
  node.style.width=w+'px';node.style.height=h+'px'
  node.firstChild.setAttribute('viewBox',[x-w/2,y-h/2,w,h].join(' '))
  Object.assign(b,{kind:'drawing',width:w,height:h,node})
  const drawings=objects.filter(o=>o.kind==='drawing')
  if(drawings.length>=8){drawings[0].node.remove();removePiece(drawings[0])}
  objects.push(b);Composite.add(world,b);board.append(node);launch(b,2,-3)
 }
 function release(e){
  if(!drag||drag.id!==e.pointerId)return
  const {node,x,y,points}=drag;drag=null;node.remove()
  if(e.type!=='pointerup')return
  if(mode===4)drop(points,node)
  if(mode===0)for(const b of objects){
   const a=Math.atan2(b.position.y-y,b.position.x-x)
   launch(b,16*Math.cos(a),16*Math.sin(a))
  }
 }
 function tick(t,dt){
  clock=t
  if(mode===6){
   until-=dt*3
   let frame
   while(history.length&&history.at(-1).time>=until)frame=history.pop()
   if(frame)for(const [b,x,y,a,vx,vy,r] of frame.list)if(objects.includes(b)){
    wake(b);Body.setPosition(b,{x,y});Body.setAngle(b,a);Body.setVelocity(b,{x:vx,y:vy});Body.setAngularVelocity(b,r)
   }
   if(!history.length)select(-1)
   return
  }
  if(mode===3)return
  if(t>=next){
   next=t+40
   history.push({time:t,list:objects.map(b=>[b,b.position.x,b.position.y,b.angle,b.velocity.x,b.velocity.y,b.angularVelocity])})
   while(history[0].time<t-10000)history.shift()
  }
  for(const b of objects){
   if(b.float){
    if(t>=b.float)pop(b)
    else{
     wake(b);Body.setAngularVelocity(b,0);Body.setAngle(b,0)
     Body.setVelocity(b,{x:2*Math.sin(t*.004+b.id),y:b.position.y>b.height*.9?-3:-.4})
    }
   }
   if(!drag||mode===4)continue
   const d=Math.max(1,distance(b,drag.x,drag.y)),u=(drag.x-b.position.x)/d,v=(drag.y-b.position.y)/d
   const speed=mode===8?-Math.max(0,17-d/24):mode===1?Math.min(12,(d-100)*.09):Math.min(mode===0?17:8,d*.16)
   const swirl=mode===1?13:mode===0?4:0
   if(speed||swirl)launch(b,u*speed-v*swirl,v*speed+u*swirl)
  }
 }
 return {select,down,move,release,tick,get paused(){return mode===3||mode===6}}
}
