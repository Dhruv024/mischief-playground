import {hasSound,soundOut} from './sound'
const cards={
 torch:["boo","Lights out!"],
 tv:["Morel","We have absolutely no news."],
 airmail:["Pip","I ordered ONE plane."],
 flip:["Patch","This way up?"],
 heist:["Juno","Your Ink is safe."],
 mirror:null,
 escape:["Pip","SCATTER!"],
 ufo:["ufo","Juno has left the planet."]
}
export const events=Object.keys(cards)
const black='#201924',yellow='#ffdb43',red='#ff6d58',mint='#91eac1',blue='#80d7fb',pink='#ffa2c1',paper='#fff9ed'
const colors=[yellow,red,mint,blue,pink,'#af93ff']
const crew=['Bruno','Pip','Morel','Juno','Boo','Patch']
const rand=(a,b)=>a+(b-a)*Math.random(),clamp=(n,a,b)=>Math.min(b,Math.max(a,n))
const at=(x=0,y=0,angle=0,size=1)=>'translate('+x+'px,'+y+'px) rotate('+angle+'deg) scale('+size+')'
const small='scale(.001)',spring='cubic-bezier(.26,1.55,.47,1)',ease='cubic-bezier(.45,0,.23,1)'
const box=el=>{const b=el.getBoundingClientRect();return {x:b.left+b.width/2,y:b.top+b.height/2,w:b.width,h:b.height}}

function score(){
 let ctx
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(Audio&&hasSound()){ctx=new Audio();ctx.resume().catch(()=>{})}
 }catch{}
 function tone(ms,hz,end=hz,duration=155,type='sine',volume=.072){
  if(!ctx||ctx.state==='closed'||!hasSound())return
  const t=ctx.currentTime+ms/1000,len=duration/1000
  const o=ctx.createOscillator(),g=ctx.createGain()
  o.type=type;o.frequency.setValueAtTime(hz,t);o.frequency.exponentialRampToValueAtTime(end,t+len)
  g.gain.setValueAtTime(.0001,t);g.gain.linearRampToValueAtTime(volume,t+.012);g.gain.exponentialRampToValueAtTime(.0001,t+len)
  o.connect(g).connect(soundOut(ctx));o.start(t);o.stop(t+len+.02)
 }
 return {tone,close(){if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})}}
}

export function play(root,name,finish){
 const stage=root.querySelector('.dxCanvas'),main=document.querySelector('main')
 const W=innerWidth,H=innerHeight,X=W/2,Y=H/2,U=Math.min(W,H),unit=clamp(U*.19,59,146)
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 const actors=[...main.querySelectorAll('.hero [data-actor]')]
 const hero=box(main.querySelector('.hero .dcf-svg')),cy=clamp(hero.y,H*.23,H*.58)
 const source=crew.map((id,i)=>{
  const hit=main.querySelector('.hero .dcf-hit[aria-label^="'+id+'"]')
  return hit?box(hit):{x:W*(i+1)/7,y:cy,w:unit*.62,h:unit*.62}
 })
 const audio=score(),{tone}=audio,animations=[],timers=[],cleanups=[]
 let active=true
 const later=(ms,fn)=>timers.push(setTimeout(()=>{if(active)fn()},ms))
 function listen(el,type,fn){el.addEventListener(type,fn);cleanups.push(()=>el.removeEventListener(type,fn))}
 function end(){
  active=false
  timers.forEach(clearTimeout)
  for(const a of animations)a.cancel()
  cleanups.forEach(f=>f())
  stage.replaceChildren()
  audio.close()
 }
 function anim(el,frames,duration,delay=0,easing=ease,more={}){
  if(!el)return
  const a=el.animate(frames,{duration,delay,easing,fill:'both',...more})
  animations.push(a);return a
 }
 const move=(el,poses,...args)=>anim(el,poses.map(p=>typeof p==='string'?{transform:p}:p),...args)
 const fade=(el,opacity,ms=180,delay=0)=>anim(el,{opacity},ms,delay)
 function node(x,y,w,h=w,cls='',style={}){
  const el=document.createElement('div')
  el.className='dxItem '+cls
  Object.assign(el.style,{left:x+'px',top:y+'px',width:w==null?'':w+'px',height:h==null?'':h+'px'},style)
  stage.append(el);return el
 }
 function sprite(id,x,y,size,style){
  const el=node(x,y,size,size,'dxActor',style)
  const source=root.querySelector('[data-dx="'+id+'"]')
  el.append(source.firstElementChild.cloneNode(true))
  return el
 }
 const panel=(bg,style={})=>node(X,Y,null,null,'dxScreen',{background:bg,...style})
 function label(text,x=X,y=Y,style={},cls='dxCaption'){
  const el=node(x,y,null,null,cls,style);el.textContent=text;return el
 }
 function pop(el,delay=0,deg=-4,ms=370){
  move(el,[at(0,12,deg-11,.001),at(0,0,deg)],ms,delay,spring)
  return el
 }
 function caption(text,delay=0,y=H*.72,color=paper){
  return pop(label(text,X,y,{background:color}),delay)
 }
 function comic(text,x,y,delay=0,deg=-9){
  const el=pop(label(text,x,y,{},'dxComic'),delay,deg)
  fade(el,[1,0],235,delay+760)
 }
 function dots(x,y,delay=0,n=15,reach=unit){
  for(let i=0;i<n;i++){
   const a=Math.PI*2*i/n,d=rand(.55,1.35)*reach
   const dot=node(x,y,rand(4,11),rand(7,15),'',{background:colors[i%6],border:'1.6px solid '+black,borderRadius:i%2?'50%':'3px'})
   anim(dot,[{transform:small,opacity:0},{transform:at(0,0,0,1),opacity:1,offset:.08},{transform:at(Math.cos(a)*d,Math.sin(a)*d+28,i*94,.6),opacity:0}],rand(560,930),delay,'ease-out')
  }
 }
 function bob(el,ms=380,delay=0,px=12){
  anim(el,{translate:['-50% -50%','-50% calc(-50% - '+px+'px)']},ms,delay,'ease-in-out',{iterations:Infinity,direction:'alternate'})
 }
 function hide(els,ms=170,delay=0){els.forEach(el=>fade(el,[1,0],ms,delay))}
 function cover(id,x,y,size,delay=0){
  const el=sprite(id,x,y,size)
  pop(el,delay);bob(el,420,delay+320);return el
 }
 function whistle(t=0){tone(t,250,1000,230);tone(t+155,870,360,250)}
 function thump(t=0){tone(t,180,38,295,'triangle',.23);tone(t,460,90,114)}
 function sparkle(t=0){[523,659,784,1047].forEach((f,i)=>tone(t+i*86,f,f*1.02,280))}
 function focusPoint(el){
  const b=box(el);return {transformOrigin:(X-b.x+b.w/2)+'px '+(Y-b.y+b.h/2)+'px'}
 }
 function rotatePage(poses,duration=4250){
  const origin=focusPoint(main)
  anim(main,poses.map(([offset,transform])=>({...origin,offset,transform})),duration)
 }
 function reveal(text,t=0){
  const el=label(text,X,H*.18,{background:yellow})
  pop(el,t,3);return el
 }
 function underlay(color='#16132a59'){fade(panel(color),[0,1],260)}
 function pointer(handler){
  listen(root,'pointermove',e=>handler(e.clientX,e.clientY))
  listen(root,'pointerdown',e=>{if(!e.target.closest('button'))handler(e.clientX,e.clientY)})
 }
 function run(){
  switch(name){
   case 'flip':{
    rotatePage([[0,at()],[.1,at(0,0,-8,.91)],[.28,at(0,0,183,.96)],[.36,at(0,0,180)],[.78,at(0,0,180)],[.94,at(0,0,366,.95)],[1,at(0,0,360)]])
    whistle();thump(1160);whistle(3350)
    const sign=caption('Looks fine to me.',1250,H*.77,yellow)
    fade(sign,[1,0],200,3100)
    return 4400
   }
   case 'escape':{
    // Keep the original hit boxes measurable for the other pranks.
    const ground=box(main.querySelector('.dcf-ground .dcf-draw')).y
    const actions=box(main.querySelector('.hero .dcf-actions'))
    const floor=Math.min(H*.79,Math.max(ground+20,actions.y-actions.h/2-22))
    const mirrored=document.documentElement.classList.contains('dxMirrored')
    const size=Math.min(W*.162,H*.2,156)
    const title=reveal('SCATTER!')
    title.style.top=Math.max(36,Math.min(H*.14,hero.y-hero.h*.5-24))+'px'
    fade(title,[1,0],240,1410)
    hide([...main.querySelectorAll('.hero .hint,.hero .dreams,.hero .wxBrolly')],120)
    hide([main.querySelector('.hero .dcf-tagline')],260)
    whistle()
    const cast=[
     // Height, landing, exit start, travel time, taunt, speech delay
     [1,1100,3530,2050,'Too slow!',1660],
     [.82,1460,3850,2630,'Catch me!',2650],
     [.74,1130,4240,3110,'Hehe!',3450],
     [1.12,1220,4150,3150,'Missed me!',1850],
     [.88,1710,3770,2670,'Boo!',2840],
     [.94,1030,3340,2200,'Bye bye!',2200]
    ]
    crew.forEach((id,i)=>{
     const [ratio,land,start,travel,taunt,say]=cast[i]
     const b=source[i],dir=(i<3?-1:1)*(mirrored?-1:1)
     const x=W*(mirrored?5.5-i:i+.5)/6
     const w=ratio*size,y=floor-w*.45
     const top=['Pip','Juno','Boo'].includes(id)
     const delay=top?160+(land-1220)*.48:370
     const runner=sprite('run-'+id,x,y,w)
     runner.dataset.runner=id
     const svg=runner.firstElementChild
     if((id==='Patch'||id==='Pip')!==mirrored)svg.style.scale='-1 1'
     const shadow=node(x,floor+2,w*.53,Math.max(4,w*.065),'',{borderRadius:'50%',background:'#6a4d752d'})
     const initial=clamp(Math.max(b.h,b.w)/w,.26,1.4)
     const lift=top?(id==='Boo'?.32:.44):.25
     const arc=(fraction,up,turn,scale)=>at((b.x-x)*(1-fraction),(b.y-y)*(1-fraction)-up*w,turn,scale)
     move(runner,[
      {transform:arc(0,0,0,initial),offset:0},
      {transform:arc(.04,lift,dir*-12,initial*1.06),offset:.22},
      {transform:arc(.58,lift*.82,dir*9,.6+initial*.4),offset:.56},
      {transform:arc(1,0,0,1)+' scale(1.14,.85)',offset:.81},
      {transform:at(0,-w*.1,dir*-6,1.03),offset:.91},
      {transform:at(),offset:1}
     ],land-delay,delay,'linear')
     hide(actors.filter(a=>a.dataset.actor===id),95,delay-70)
     fade(runner,[0,1],95,delay-70)
     move(shadow,[small,at()],320,land-395)
     const hop=land-110
     tone(hop,230+i*30,95,150,'triangle',.105)
     // A look back and a raspberry before the dash.
     const face=runner.querySelector('.dcf-art')
     function part(sel,frames,duration,when,options={}){
      for(const el of face.querySelectorAll(sel))anim(el,frames,duration,when,'ease-in-out',{fill:'none',...options})
     }
     const cheek=say-165
     part('.dxBlink',{opacity:[1,0,0,1]},590,cheek)
     part('.dxWink',{opacity:[0,1,1,0]},590,cheek)
     part('.dxTongue',{opacity:[0,1,1,1,0],transform:['scale(.3)','scale(1.18)','scale(.93)','scale(1.15)','scale(.5)']},1020,cheek)
     part('.rightArm,.brunoRightArm',{transform:['rotate(0deg)','rotate(-122deg)','rotate(-88deg)','rotate(-138deg)','rotate(0deg)']},860,cheek)
     anim(svg,{rotate:['0deg','-9deg','10deg','-7deg','8deg','0deg']},910,cheek)
     const tip=label(taunt,clamp(x,60,W-60),y-w*.55-24,{background:[yellow,mint,pink,blue,paper,yellow][i]},'dxTaunt')
     pop(tip,say,dir*6,226);fade(tip,[1,0],155,say+625)
     for(let j=0;j<3;j++)tone(say+j*91,410+i*71+j*39,300+i*41,113,'triangle',.075)
     anim(runner,{translate:['-50% -50%','-50% -56%']},225+i*13,land,'ease-in-out',{direction:'alternate',iterations:Infinity})
     part('.nearWing,.farWing',{transform:['rotate(-26deg)','rotate(32deg)']},125,delay,{direction:'alternate',iterations:Infinity})
     const exit=dir<0?-x-w:W-x+w
     const stride=id==='Boo'?580:292+i*15
     const hops=Math.round(travel/stride)
     const frames=[{transform:at(),offset:0},{transform:at(-dir*w*.11,3,-dir*13),offset:.08}]
     const track=[{transform:at(),offset:0},{transform:at(-dir*w*.11,0),offset:.08}]
     for(let j=1;j<=hops*2;j++){
      const p=j/(hops*2),offset=.08+p*.92
      const dx=exit*p-dir*w*.11*(1-p)
      const dy=j%2?-w*(id==='Boo'?.26:.145):0
      frames.push({offset,transform:at(dx,dy,dir*(j%2?12:-3))})
      track.push({offset,transform:at(dx,0,0,j%2?.66:1)})
      if(j%2===0&&j<hops*2){
       const d=start+offset*travel
       const puff=node(x+dx-dir*w*.23,floor-2,w*.115,w*.08,'dxDust')
       move(puff,[small,at(-dir*w*.12,-8,0,1.6)],330,d)
       fade(puff,[0,1,0],340,d)
       if(id!=='Boo'&&id!=='Pip')tone(d,143+i*24,60,86,'triangle',.043)
      }
     }
     move(runner,frames,travel,start,'linear',{fill:'forwards'})
     move(shadow,track,travel,start,'linear',{fill:'forwards'})
     for(const side of [1,-1]){
      const roll=side*34
      const swing={transform:['rotate('+roll+'deg)','rotate('+(-roll)+'deg)']}
      part(side===1?'.leftLeg,.rightArm,.dxFootA':'.rightLeg,.leftArm,.dxFootB',swing,stride*.5,start,{direction:'alternate',iterations:Infinity})
     }
    })
    return 7650
   }
   case 'ufo':{
    const i=3,b=source[i],y=Math.max(65,b.y-unit*1.2)
    underlay('#22194e70')
    const beam=node(b.x,(y+b.y)/2+20,unit*1.24,b.y-y+30,'',{background:'linear-gradient(#a1ff9a,#adffd768)',clipPath:'polygon(35% 0,65% 0,100% 100%,0 100%)'})
    fade(beam,[0,.7,1,.6,1,0],2230,800)
    const ship=sprite('ufo',b.x,y,unit*1.4)
    move(ship,[{transform:at(-W,-80,-23)},{offset:.21,transform:at()},{offset:.72,transform:at(0,-8,-5)},{transform:at(W,-200,27)}],3900)
    hide(actors.filter(a=>a.dataset.actor==='Juno'),100,1090)
    const j=sprite('Juno',b.x,b.y,unit*.76)
    fade(j,[0,1],90,1090);move(j,[at(),at(0,-22,15),at(0,y-b.y,290,.04)],1640,1100);anim(j,{opacity:[1,0]},130,2580,ease,{fill:'forwards'})
    caption('Juno has left the planet.',2250);tone(0,62,780,900);tone(1090,270,1300,1770,'triangle');whistle(2860)
    return 4090
   }
   case 'heist':{
    const ink=main.querySelector('header .inkCount'),b=box(ink)
    const x=b.w?b.x:W*.84,y=b.w?b.y:70
    if(b.w)fade(ink,[1,0],140,1440)
    const thief=sprite('Juno',x,y+48,unit*.87)
    move(thief,[at(-W,Y),at(-125,175,16),at(0,34,-12)],1360)
    const bag=sprite('drop',x,y,unit*.46)
    fade(bag,[0,1],90,1410)
    for(const el of [bag,thief])move(el,[at(),at(X-x,cy-y,6),at(-W*.54-x,H*.72,-35)],1910,1460,'linear',{fill:'forwards'})
    bob(thief,128,0,13);whistle(1400);thump(3100)
    caption('Nice try, Juno. Your Ink is safe.',2740,H*.63,yellow)
    if(b.w)anim(ink,{opacity:[0,1]},180,3170,ease,{fill:'forwards'})
    dots(x,y,3160);sparkle(3150)
    return 4470
   }
   case 'torch':{
    const shade=panel(black)
    const boo=sprite('boo',X,Y,unit*1.6)
    move(boo,[at(0,0,0,.02),at(0,0,7,1.5),at()],490,3420,spring)
    let manual=false
    function torch(x,y){shade.style.background='radial-gradient(circle at '+x+'px '+y+'px, transparent '+unit*.53+'px, #141126f9 '+unit*1.14+'px)'}
    torch(X,Y);pointer((x,y)=>{manual=true;torch(x,y)})
    for(let i=0;i<32;i++)later(i*100,()=>{if(!manual)torch(X+W*.31*Math.sin(i*.19),Y+H*.23*Math.sin(i*.32))})
    reveal('Who turned the lights off?',190);tone(0,440,35,670)
    comic('BOO!',X,H*.76,3610);whistle(3440)
    return 4870
   }
   case 'mirror':{
    if(!reduced){
     anim(main,{scale:['1 1','-1 1']},710,0,'ease-in-out')
     whistle()
    }
    return reduced?120:790
   }
   case 'tv':{
    const bars=panel('linear-gradient(90deg,#fff 0 14%,#ffdd42 14% 28%,#68d9f4 28% 42%,#79efb4 42% 56%,#e484d8 56% 70%,#ff5a45 70% 84%,#6169d4 84%)')
    fade(bars,[0,.95],270)
    panel('repeating-linear-gradient(0deg,#13102021 0 2px,transparent 2px 6px)')
    const news=label('LIVE FROM THE PLAYGROUND',X,H*.75,{background:yellow,borderRadius:'5px'})
    move(news,[at(-W),at()],465,1350)
    const host=sprite('Morel',X,H*.42,unit*1.88);bob(host,270);pop(host,340,1)
    caption('We have absolutely no news.',2110,H*.19)
    tone(150,616,616,640);sparkle(1250);return 4500
   }
   case 'airmail':{
    for(let i=0;i<7;i++){
     const y=rand(.22,.82)*H,el=sprite('plane',0,y,rand(.4,1.1)*unit)
     move(el,[at(-unit,0,31),at(X,-89,10),at(W*.62,40,280),at(W+unit,-128,376)],2190,i*216,'linear')
     tone(i*215,220,880,760,'triangle',.035)
    }
    cover('Pip',X,Y,unit,2030);caption('I ordered ONE plane.',2310)
    return 4250
   }
  }
 }
 try{
  if(name==='escape'||name==='mirror'){
   // Document-only state. Skip, Next and cleanup must not undo it.
   const flag=name==='escape'?'dxScattered':'dxMirrored'
   cleanups.push(()=>document.documentElement.classList.add(flag))
  }
  if(reduced&&name!=='mirror'){
   underlay()
   const [icon,text]=cards[name]
   sprite(icon,X,H*.41,unit*1.65)
   label(text,X,H*.67)
   sparkle();later(2480,finish)
  }else{
   const duration=run()
   if(name!=='mirror')later(duration-180,()=>fade(stage,[1,0],175))
   later(duration,finish)
  }
 }catch(err){end();throw err}
 return end
}
