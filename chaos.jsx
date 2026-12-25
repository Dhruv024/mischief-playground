import {useGameTime} from './game-menu'
import {ChaosGauge,disasterEngine} from './disasters'
import {PowerBar,makePowers} from './powers'
import React,{useRef,useEffect,useState} from 'react'
import Matter from 'matter-js'
import {DoodleIcon as Icon,DEFAULT_CREW as crew} from './doodle-crew-footer'
const {Engine,Bodies,Body,Composite,Query}=Matter
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x))
export function Chaos({Pal,Art,games,colors,exit}){
 const playTime=useGameTime()
 const [level,setLevel]=useState(0),[event,setEvent]=useState(-1)
 const [mode,setMode]=useState(-1),stage=useRef(),control=useRef({}),[up,flip]=useState(false),[hits,setHits]=useState(0)
 useEffect(()=>{
 const board=stage.current,engine=Engine.create({enableSleeping:true})
 const world=engine.world,objects=[],els=Array.from(board.querySelectorAll('.piece'))
 let walls=[],held=null,id=0,last=performance.now(),width,height,impact=0
 let sim=last
 const start=last,reduce=matchMedia('(prefers-reduced-motion:reduce)').matches
 function resize(){
  width=board.clientWidth;height=board.clientHeight
  walls.forEach(b=>Composite.remove(world,b))
  walls=[[-50,height/2,100,height+200],[width+50,height/2,100,height+200],[width/2,-50,width,100],[width/2,height+50,width,100]].map(v=>Bodies.rectangle(...v,{isStatic:true}))
  Composite.add(world,walls)
  for(const b of objects){
   const size=b.node.offsetWidth
   Body.scale(b,size/b.width,b.node.offsetHeight/b.height)
   b.width=size;b.height=b.node.offsetHeight
   Body.setPosition(b,{x:clamp(b.position.x,b.width/2,width-b.width/2),y:clamp(b.position.y,b.height/2,height-b.height/2)})
  }
 }
 resize()
 for(const el of els){
  const [kind,num]=el.dataset.part.split('-'),i=+num,w=el.offsetWidth,h=el.offsetHeight
  const row=(n,spacing)=>width/2+(i-(n-1)/2)*Math.min(width/n,spacing)
  const [x,y,delay]={
   link:[row(4,w+18),Math.max(68,height*.1),380+i*140],
   letter:[row(8,w),height*.39,860+i*75],
   pal:[row(6,w*1.3),height*.25,580+i*130],
   icon:[row(8,w*2),height*.53,200+i*100],
   tile:[row(6,w*1.13),height*.78,1200+i*110]
  }[kind]
  const opts={restitution:.56,friction:.36,frictionAir:.009}
  const b=kind==='icon'||kind==='pal'?Bodies.circle(x,y,w*.46,opts):Bodies.rectangle(x,y,w,h,{...opts,chamfer:{radius:5}})
  Body.setStatic(b,true)
  Object.assign(b,{node:el,width:w,height:h,delay:reduce?Infinity:delay,kind})
  objects.push(b);Composite.add(world,b)
 }
 function wake(b){
  if(b.isStatic)Body.setStatic(b,false)
  Matter.Sleeping.set(b,false)
 }
 function launch(b,vx,vy){
  wake(b);Body.setVelocity(b,{x:clamp(vx,-17,17),y:clamp(vy,-17,17)})
  Body.setAngularVelocity(b,clamp(vx/55,-.24,.24))
 }
 function burst(x=width/2,y=height/2){
  if(powers.paused)return
  for(const b of objects)if(b!==held?.b){
   const a=Math.atan2(b.position.y-y,b.position.x-x)+Math.random()*.45
   launch(b,Math.cos(a)*13,Math.sin(a)*11-6*engine.gravity.y)
  }
 }
 const weather=disasterEngine({board,objects,launch,held:()=>held?.b,reduce,setLevel,setEvent})
 control.current={disaster(){if(!powers.paused)weather.start()},burst(){if(!powers.paused){weather.add(10);burst()}},gravity(){if(powers.paused)return;weather.add(8);engine.gravity.y*=-1;objects.forEach(wake);flip(engine.gravity.y<0)}}
 function crack(x,y){
  const mark=document.createElement('div')
  mark.className='smashMark';mark.style.cssText='left:'+x+'px;top:'+y+'px;rotate:'+Math.random()*90+'deg'
  mark.innerHTML='<svg viewBox="-85 -85 170 170">'+Array.from({length:7},(_,j)=>'<path transform="rotate('+j*51+')" d="M0 0L-5 -21L5 -32L-4 -42L4 -'+(47+Math.random()*34)+'M5 -32L18 -39L20 -50"/>').join('')+'</svg>'
  board.append(mark);if(board.querySelectorAll('.smashMark').length>8)board.querySelector('.smashMark').remove()
  const pop=document.createElement('strong');pop.className='crackPop';pop.textContent=['BONK!','oops.','POW!','my pixels!','CRACK!'][impact++%5]
  pop.style.cssText='left:'+clamp(x,60,width-60)+'px;top:'+clamp(y,60,height-30)+'px'
  board.append(pop);pop.onanimationend=()=>pop.remove();setHits(impact)
 }
 const pals=objects.filter(b=>b.kind==='pal')
 const later=new Map()
 function after(ms,fn){later.set(fn,sim+ms)}
 function sticker(x,y,text,cls='shout'){
  if(cls==='shout')board.querySelectorAll('.shout').forEach(n=>n.remove())
  const tag=document.createElement('div')
  tag.className='rogueNote '+cls;tag.textContent=text
  tag.style.left=clamp(x,65,width-65)+'px';tag.style.top=clamp(y,40,height-42)+'px'
  board.append(tag)
  const edge=tag.offsetWidth/2+6
  tag.style.left=clamp(x,edge,width-edge)+'px'
  after(cls==='clawHole'?6000:1500,()=>tag.remove())
  return tag
 }
 function removePiece(b){
  Composite.remove(world,b);objects.splice(objects.indexOf(b),1)
 }
 function cloneSpore(m,i){
  if(objects.filter(o=>o.kind==='spore').length>=12)return
  const node=m.node.cloneNode(true)
  node.className='piece littleMorel';node.dataset.part='spore-'+i;node.removeAttribute('style')
  board.append(node)
  const w=node.offsetWidth,b=Bodies.circle(m.position.x,m.position.y,w*.46,{restitution:.86})
  Object.assign(b,{node,width:w,height:w,kind:'spore'})
  objects.push(b);Composite.add(world,b);launch(b,(i%2?1:-1)*(3+i),-engine.gravity.y*(8+i))
  function fade(){
   if(held?.b===b)return after(500,fade)
   removePiece(b);node.remove()
  }
  after(7500+i*220,fade)
 }
 function rogue(i){
  const b=pals[i],{x,y}=b.position,sign=engine.gravity.y
  if(powers.paused||held?.b===b||b.busy)return
  wake(b);Body.setAngle(b,0);Body.setAngularVelocity(b,0)
  const above=y>height/2?-1:1
  const say=text=>sticker(x,y+above*(b.height*.55+28),text)
  const node=b.node
  function act(name,ms){
   b.busy=true;node.classList.add(name)
   after(ms,()=>{node.classList.remove(name);b.busy=false})
  }
  if(i===0){
   const food=objects.filter(o=>o.kind==='link'&&o!==held?.b).sort((a,c)=>Math.hypot(a.position.x-x,a.position.y-y)-Math.hypot(c.position.x-x,c.position.y-y))[0]
   if(!food)return say('Out of buttons!')
   say('Nom! '+food.node.textContent+'!');act('chomping',850)
   removePiece(food);food.node.style.pointerEvents='none'
   food.node.animate([{transform:food.node.style.transform},{transform:'translate('+(x-food.width/2)+'px,'+(y-food.height/2)+'px) rotate(240deg) scale(.02)'}],{duration:reduce?1:380,fill:'forwards'})
   after(380,()=>{
    food.node.style.visibility='hidden'
    if(b.node.offsetWidth<Math.min(width,height)*.36){
     const size=b.node.offsetWidth+Math.min(24,width*.04)
     b.node.style.width=size+'px';Body.scale(b,size/b.width,size/b.width);b.width=b.height=size
    }
   })
   after(5500,()=>{
    food.node.getAnimations().forEach(a=>a.cancel())
    food.node.style.visibility='';food.node.style.pointerEvents=''
    Body.setPosition(food,{x:width/2,y:height/2});objects.push(food);Composite.add(world,food);launch(food,5,-7*sign)
   })
  }else if(i===1){
   say('Mine now!');act('cursorThief',2100);board.classList.add('noCursor')
   b.flight={start:sim,x,y}
   after(2100,()=>{board.classList.remove('noCursor');b.flight=null})
  }else if(i===2){
   say('Room for Morel?');act('sporePop',1050)
   for(let j=0;j<6;j++)after(j*135,()=>cloneSpore(b,j))
  }else if(i===3){
   say('CANNONBALL!');act('jumper',1100)
   launch(b,0,-17*sign)
   after(410,()=>{if(b!==held?.b)launch(b,0,17*engine.gravity.y)})
   b.slam=sim+520
  }else if(i===4){
   const tiles=objects.filter(o=>o.kind==='tile'&&o!==held?.b)
   const tile=tiles[Math.floor(Math.random()*tiles.length)]
   act('peekaboo',1500);node.style.visibility='hidden'
   const ghost=node.cloneNode(true);ghost.removeAttribute('style');ghost.className='booPeek'
   const host=tile.node;host.classList.add('haunted');host.append(ghost)
   after(460,()=>sticker(tile.position.x,tile.position.y-45,'BOO! …sorry.'))
   after(1420,()=>{ghost.remove();host.classList.remove('haunted');node.style.visibility=''})
  }else{
   say('New wallpaper!');act('catScratch',780)
   const hole=sticker(x,y+above*60,'','clawHole')
   hole.innerHTML='<svg viewBox="0 0 140 116">'+[0,1,2].map(j=>'<path transform="translate('+j*23+' 0)" d="M77 4Q63 48 8 111L33 88L30 98Q72 52 77 4Z" fill="#211928" stroke="white" stroke-width="3"/>').join('')+'</svg>'
   launch(b,x<width/2?7:-7,-6*sign)
  }
 }
 function surprise(){
  if(!held&&!document.hidden&&!pals[4].busy)rogue(4)
  after(9500+Math.random()*7000,surprise)
 }
 if(!reduce)after(8500+Math.random()*3500,surprise)
 control.current.rogue=i=>{if(!powers.paused&&!pals[i].busy)weather.add(10);rogue(i)}
 function antics(t){
  const pip=pals[1],juno=pals[3]
  if(pip.flight&&held?.b!==pip){
   const phase=Math.min(1,(t-pip.flight.start)/2050)
   const targetX=width/2+(width*.36)*Math.sin(phase*7)
   const targetY=height*(.26+.12*Math.cos(phase*12))
   Body.setVelocity(pip,{x:clamp((targetX-pip.position.x)*.1,-16,16),y:clamp((targetY-pip.position.y)*.14,-14,14)})
   Body.setAngle(pip,0);Body.setAngularVelocity(pip,0)
  }
  if(juno.slam&&t>juno.slam&&(t>juno.slam+500||Math.abs(juno.velocity.y)<5||juno.position.y>height-juno.height||juno.position.y<juno.height)){
   juno.slam=0
   if(!reduce)board.animate([{transform:'translateY(0)'},{transform:'translateY(-8px)'},{transform:'translateY(5px)'},{transform:'translateY(-3px)'},{transform:'none'}],260)
   sticker(juno.position.x,juno.position.y,'KABOOM!')
   for(const o of objects)if(o!==held?.b&&o!==juno)launch(o,(o.position.x-juno.position.x)*.014,-engine.gravity.y*(5+Math.random()*8))
  }
 }
 const powers=makePowers({board,objects,world,launch,wake,removePiece,setMode,sticker})
 control.current.select=i=>{if(!held)powers.select(i)}
 function down(e){
  if(held||e.button!==0)return
  const x=e.clientX,y=e.clientY
  const b=objects.find(o=>o.node===e.target.closest('.piece'))||Query.point(objects,{x,y})[0]
  if(!powers.paused){weather.aim(e);weather.add(8)}
  if(powers.down(e,b))return
  if(b?.node.style.visibility==='hidden')return
  if(!b){crack(x,y);burst(x,y);return}
  wake(b);board.setPointerCapture(e.pointerId)
  held={b,sx:x,sy:y,id:e.pointerId,time:e.timeStamp,x,y,vx:0,vy:0,dx:b.position.x-x,dy:b.position.y-y}
  b.node.classList.add('grabbed');Body.setStatic(b,true)
 }
 function move(e){
  if(!powers.paused)weather.aim(e)
  powers.move(e)
  if(!held||e.pointerId!==held.id)return
  const {b,x,y,time,dx,dy}=held,t=Math.max(8,e.timeStamp-time)
  Object.assign(held,{vx:(e.clientX-x)*16/t,vy:(e.clientY-y)*16/t,x:e.clientX,y:e.clientY,time:e.timeStamp})
  Body.setPosition(b,{x:clamp(e.clientX+dx,b.width/2,width-b.width/2),y:clamp(e.clientY+dy,b.height/2,height-b.height/2)})
 }
 function release(e){
  powers.release(e)
  if(!held||e.pointerId!==held.id)return
  const {b,vx,vy,time,sx,sy}=held;held=null;b.node.classList.remove('grabbed')
  if(e.type==='pointerup'&&b.kind==='pal'&&Math.hypot(sx-e.clientX,sy-e.clientY)<9){
   wake(b);rogue(pals.indexOf(b));return
  }
  if(e.timeStamp-time>100)launch(b,0,-3*engine.gravity.y)
  else launch(b,vx,vy)
 }
 function step(t){
  if(playTime.paused){last=t;id=requestAnimationFrame(step);return}
  const dt=Math.max(0,t-last);last=t
  if(powers.paused)powers.tick(sim,dt)
  else{
  sim+=dt
  for(const [fn,due] of later)if(sim>=due){later.delete(fn);fn()}
  for(const b of objects)if(b.isStatic&&b!==held?.b&&sim-start>b.delay)launch(b,b.kind==='tile'?4:Math.random()*5-2.5,0)
  antics(sim)
  weather.tick(dt)
  powers.tick(sim,dt)
  Engine.update(engine,Math.min(16.66,dt))
  }
  for(const b of objects){
   const {x,y}=b.position
   if(x<0||x>width||y<0||y>height)Body.setPosition(b,{x:width/2,y:height/2})
   b.node.style.transform='translate('+ (x-b.width/2)+'px,'+(y-b.height/2)+'px) rotate('+b.angle+'rad)'
  }
  id=requestAnimationFrame(step)
 }
 const unlisten=playTime.listen(on=>board.closest('.chaos').toggleAttribute('data-stopped',on))
 board.onpointerdown=down;board.onpointermove=move;board.onpointerup=board.onpointercancel=board.onlostpointercapture=release
 window.addEventListener('resize',resize)
 document.body.style.overflow='hidden';step(last)
 return()=>{later.clear();cancelAnimationFrame(id);window.removeEventListener('resize',resize);unlisten();document.body.style.overflow='';Engine.clear(engine);Composite.clear(world,false)}
 },[])
 return <div className="chaos" role="dialog" aria-modal="true" aria-label="Chaos mode"><div className="board" ref={stage}>
 <div className="chaosTitle"><h2>Chaos Mode</h2><p>{hits?['Someone call Bruno!','Who needs a homepage?','The pixels are unionising.','Have you tried turning it off?'][Math.floor((hits-1)/3)%4]:'Tap a friend for trouble. Throw anything!'}</p></div>
 {['Shop','My Pet','Daily challenges','Spin'].map((name,i)=><div className="piece looseLink" data-part={'link-'+i} key={name}>{name}</div>)}
 {'MISCHIEF'.split('').map((l,i)=><div key={i} data-part={'letter-'+i} className="piece letter">{l}</div>)}
 {crew.map(({name},i)=><div key={name} data-part={'pal-'+i} className="piece"><Pal i={i} w={78}/></div>)}
 {['sandwich','heart','flame','star','bolt','plane','sparkle','spiral'].map((k,i)=><div key={k} data-part={'icon-'+i} className="piece mini"><Icon kind={k} size={45}/></div>)}
 {games.map((name,i)=><div key={name} data-part={'tile-'+i} className="piece looseCard"><div style={{background:colors[i]}}><Art i={i}/></div><span>{name} ↗</span></div>)}
 </div><ChaosGauge level={level} event={event} trigger={()=>control.current.disaster()}/><PowerBar mode={mode} pick={i=>control.current.select(i)}/><div className="controls"><button className="pill" onClick={()=>control.current.burst()}>Burst!</button><button className="pill" onClick={()=>control.current.gravity()}>Gravity {up?'↑':'↓'}</button><button autoFocus className="pill dark" onClick={exit}>Restore page</button><div className="rogueCrew">{crew.map(({name},i)=><button key={name} title={name} aria-label={name} onClick={()=>control.current.rogue(i)}><Pal i={i} w={32}/></button>)}</div></div></div>
}
