import {effects} from './toy-audio'
import {hasSound} from './sound'

const clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
const rand=(min,max)=>min+Math.random()*(max-min)
const weatherMood={rain:'wave',snow:'love',storm:'hi',wind:'wave'}
const pos=(el,x,y)=>{el.style.transform='translate3d('+x.toFixed(1)+'px,'+y.toFixed(1)+'px,0)'}

// Travel in hero coordinates. Keep the pet and its name clear of the two large actions.
export function walk(root,act,express,kind){
 const hero=root.parentElement,find=s=>root.querySelector(s)
 const friend=find('.roFriend'),sprite=find('.roSprite'),tag=find('.roTag'),pat=find('.roPat'),ball=find('.roBall')
 const paws=Array.from(root.querySelectorAll('.roPaw')),sky=hero.querySelector('.wxScene')
 const caption=hero.querySelector('.dcf-tagline')
 const quiet=matchMedia('(prefers-reduced-motion: reduce)')
 let x,y,base,w,h,size,edge,safe,tagWidth,target,dir=1,velocity=0,elapsed=0,next=2.2,mood='hi'
 let last=0,frame=0,visible=false,drag,skipTap=false,paw=0,steps=0,toss,turns=0,audio,focus=false
 let weather=sky?.dataset.sky,night=document.documentElement.dataset.phase==='night',restUntil=0
 const pace=[1,1.18,1.14,1,1.12,.78,.92,1][kind]
 function say(value,seconds){
  mood=value;express(value);next=elapsed+seconds
 }
 function ground(at){
  const side=Math.min(at,w-at)
  const v=clamp((safe-side)/(size*.85),0,1)
  return base+v*v*(3-2*v)*Math.min(size*.79,h-base-86)
 }
 function place(){
  y=ground(x)
  pos(friend,x-size/2,y-size*256/210)
  // The label faces inwards near an edge and outwards beside the tagline.
  const room=size*.38+tagWidth+10
  const toLeft=x>w-room||x>room&&x<w/2
  friend.toggleAttribute('data-left',toLeft)
 }
 function clearTrail(){
  paws.forEach(el=>{el.getAnimations().forEach(a=>a.cancel())})
 }
 function cancelBall(){
  toss=null;ball.style.visibility='hidden'
 }
 function measure(){
  const r=root.getBoundingClientRect()
  if(!r.width)return
  const ratio=w?x/w:.21
  w=r.width;h=r.height;size=friend.offsetWidth
  tagWidth=tag.offsetWidth
  edge=size*.58+9
  const line=caption.getBoundingClientRect()
  base=line.top-r.top-5
  safe=Math.max(0,line.left-r.left-size*.52)
  x=clamp(ratio*w,edge,w-edge)
  target=clamp(target??x,edge,w-edge)
  clearTrail();cancelBall();place()
 }
 function stop(){
  target=x;velocity=0;cancelBall()
  friend.removeAttribute('data-run')
 }
 function react(value,duration){
  stop();say(value,duration)
 }
 function play(){
  if(!hasSound()||document.hidden)return
  if(!audio)audio=effects()
  audio?.resume();audio?.play('hop')
 }
 act.current=e=>{
  if(skipTap&&e.detail){skipTap=false;return}
  react('love',1.45);play()
  if(!quiet.matches){
   sprite.animate([{translate:'0 0'},{translate:'0 -19%',rotate:'-7deg',offset:.38},{translate:'0 0',rotate:'4deg',offset:.76},{translate:'0 -3%',offset:.9},{translate:'0 0'}],{duration:530,easing:'ease-out'})
  }
 }
 function go(to,fetch){
  dir=to>x?1:-1
  target=clamp(to,edge,w-edge)
  friend.style.setProperty('--way',dir)
  if(fetch){
   toss={from:x,at:elapsed,span:Math.min(1.9,Math.abs(target-x)/320+.35)}
   ball.style.visibility='visible'
  }
  say('run',Infinity)
 }
 function sprinkle(){
  const el=paws[paw++%paws.length]
  const ink=size*.16
  pos(el,x-dir*size*.26-ink/2,y-ink*(paw%2?1:.52))
  el.style.transform+=' rotate('+(dir*78+(paw%2?14:-14))+'deg)'
  el.getAnimations().forEach(a=>a.cancel())
  el.animate([{opacity:.34},{opacity:0}],{duration:1300})
 }
 function step(dt){
  elapsed+=dt
  if(drag||focus||elapsed<restUntil||quiet.matches)return
  if(mood==='run'){
   const dx=target-x,dist=Math.abs(dx)
   const speed=clamp(w*.17,103,253)*pace*(weather==='wind'?1.14:1)
   velocity=Math.min(velocity+dt*speed*4,Math.sqrt(7*speed*dist),speed)
   const walk=Math.min(dist,velocity*dt)
   x+=Math.sign(dx)*walk;steps+=walk
   friend.dataset.run=''
   place()
   if(steps>size*.47){steps=0;sprinkle()}
   if(toss){
    const f=clamp((elapsed-toss.at)/toss.span,0,1),u=1-(1-f)**2
    const bx=toss.from+(target-toss.from)*u
    const bounce=Math.abs(Math.sin(Math.PI*3*f))*(1-f)*size*.81
    pos(ball,bx-(size*.33)/2,ground(bx)-(size*.33)-bounce)
    ball.style.transform+=' rotate('+dir*f*530+'deg)'
   }
   if(dist<=walk+1){
    x=target;place()
    react(toss?'caught':night?'nap':Math.random()<.5?'wave':'idle',night?rand(3,5):rand(1.55,3.25))
   }
  }else if(elapsed>next){
   if(quiet.matches){say(night?'nap':'idle',Infinity);return}
   turns++
   const to=x<w/2?rand(.69,.86):rand(.14,.31)
   const side=clamp(to*w,edge,w-edge)
   go(side,!night&&turns%3===1)
  }
 }
 function tick(now){
  frame=requestAnimationFrame(tick)
  if(now-last<15)return
  const dt=Math.min(.055,(now-last)*.001)
  last=now;step(dt)
 }
 function sync(){
  cancelAnimationFrame(frame)
  const paused=!visible||document.hidden||document.querySelector('dialog[open],.tryClose,.chaos,.menuSwitch[aria-expanded=true],body.brunoShow')
  root.toggleAttribute('data-hold',!!paused)
  if(paused)return
  if(quiet.matches)react(night?'nap':'idle',Infinity)
  else if(mood!=='run'&&next===Infinity)say('hi',1.7)
  last=performance.now();frame=requestAnimationFrame(tick)
 }
 function forecast(){
  const dark=document.documentElement.dataset.phase==='night',mode=sky?.dataset.sky
  if(!drag&&(night!==dark||weather!==mode))react(dark?'nap':weatherMood[mode]||'hi',dark?3.6:1.55)
  weather=mode;night=dark
 }
 function fetchHere(e){
  if(quiet.matches||drag||focus||e.defaultPrevented||e.target.closest('button,a,input,[role=button],.dcf-doodle,.dcf-bubble'))return
  const r=root.getBoundingClientRect(),to=e.clientX-r.left
  if(Math.abs(e.clientY-r.top-ground(to)+size*.46)>size*.52||Math.abs(x-to)<size*.75)return
  stop();restUntil=0;go(to,true);play()
 }
 function grab(e){
  if(e.button!==0||drag)return
  skipTap=false;drag={id:e.pointerId,from:e.clientX,origin:x}
  pat.setPointerCapture(e.pointerId);react('wave',1.3)
 }
 function move(e){
  if(drag?.id!==e.pointerId)return
  const dx=e.clientX-drag.from
  if(!skipTap&&Math.abs(dx)<6)return
  skipTap=true
  friend.dataset.held=''
  x=clamp(drag.origin+dx,edge,w-edge);place()
 }
 function drop(e){
  if(drag?.id!==e.pointerId)return
  drag=null;friend.removeAttribute('data-held')
  if(skipTap){react('caught',1.45);play()}
 }
 function hover(e){
  if(e.pointerType==='mouse'&&!drag){restUntil=elapsed+1.35;if(mood==='run')react('wave',1.35)}
 }
 function lock(){if(friend.matches(':focus-within')&&document.activeElement.matches(':focus-visible')){focus=true;react('wave',1)}}
 function release(){focus=false}
 const listeners=[[hero,'click',fetchHere],[pat,'pointerdown',grab],[pat,'pointermove',move],[pat,'lostpointercapture',drop],[friend,'pointerenter',hover],[friend,'focusin',lock],[friend,'focusout',release],[document,'visibilitychange',sync],[quiet,'change',sync]]
 for(const [el,type,fn] of listeners)el.addEventListener(type,fn)
 const sizeWatch=new ResizeObserver(measure),viewport=new IntersectionObserver(([e])=>{visible=e.isIntersecting;sync()})
 const skyWatch=new MutationObserver(forecast),modalWatch=new MutationObserver(sync)
 sizeWatch.observe(hero);sizeWatch.observe(caption);sizeWatch.observe(tag);viewport.observe(hero)
 skyWatch.observe(document.documentElement,{attributes:true,attributeFilter:['data-phase']})
 if(sky)skyWatch.observe(sky,{attributes:true,attributeFilter:['data-sky']})
 modalWatch.observe(document.body,{subtree:true,attributes:true,attributeFilter:['open','aria-expanded']})
 measure();say('hi',2.2)
 return ()=>{
  act.current=null;cancelAnimationFrame(frame)
  for(const [el,type,fn] of listeners)el.removeEventListener(type,fn)
  sizeWatch.disconnect();viewport.disconnect();skyWatch.disconnect();modalWatch.disconnect();audio?.close()
 }
}

