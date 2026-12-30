import {makeFoley} from './crew-fx'

// Story time advances only inside the hero's existing frame loop. SVG props live in
// wordmark coordinates, so a font change or a phone rotation keeps the cast seated.
const names=['snack','nap','garden','repair','boo','fishing']
const lengths=[8.85,6.85,7.85,8.5,6.55,7.45]
const {sin,cos,PI,abs,max,min}=Math
const clamp=(x,l=0,h=1)=>max(l,min(h,x))
const mix=(a,b,t)=>a+(b-a)*t
const unit=(t,a,b)=>clamp((t-a)/(b-a))
const ease=(t,a,b)=>{const u=unit(t,a,b);return u*u*(3-2*u)}
const arc=(t,a,b)=>{const u=unit(t,a,b);return 4*u*(1-u)}
const gate=(t,a,b,d=.24)=>ease(t,a,a+d)*(1-ease(t,b-d,b))
function keys(t,...k){
 for(let i=2;i<k.length;i+=2)if(t<=k[i])return mix(k[i-1],k[i+1],ease(t,k[i-2],k[i]))
 return k[k.length-1]
}
const round=n=>Math.round(100*n)/100
const put=(n,k,v)=>{if(n.getAttribute(k)!==v)n.setAttribute(k,v)}
const move=(n,x,y,r=0,w=1,h=w)=>put(n,'transform','translate('+round(x)+' '+round(y)+') rotate('+round(r)+') scale('+round(w)+' '+round(h)+')')
const pivot=(n,x,y,r,dx=0,dy=0)=>put(n,'transform','translate('+round(dx)+' '+round(dy)+') rotate('+round(r)+' '+x+' '+y+')')

export function createStories(svg,placed,layout,cap,view){
 const [bruno,pip,morel,juno,boo,patch]=placed
 const all=s=>Array.from(svg.querySelectorAll(s))
 const letters=all('.cue-letter'),hits=all('.dcf-hit')
 const props=Object.fromEntries(all('[data-prop]').map(el=>[el.dataset.prop,el]))
 const bodies=placed.map(p=>all('[data-actor="'+p.m.name+'"]'))
 const roles=Object.fromEntries(all('[data-role]').map(n=>[n.dataset.role,n]))
 const parts={
  ...roles,arm:svg.querySelector('.brunoRightArm'),spool:svg.querySelector('.spool'),fin:svg.querySelector('.fin'),
  ...Object.fromEntries(['leftLeg','rightLeg','leftArm','rightArm','earLeft','earRight'].map(k=>[k,svg.querySelector('.'+k)]))
 }
 const center=i=>layout.x[i]+layout.w[i]*.5
 const a=makeFoley(),born=new Map(),used=new Set(),changed=new Map()
 const remember=el=>{if(!changed.has(el))changed.set(el,el.getAttribute('transform'))}
 const positions=[]
 const classes=['dozing','flying','floating','bare','gasp','performing']
 let id=-1,t=0,previous=-1,delay=4.1,pending=-1,focus=null,last=-1,bag=[]
 let lureX=0,lureY=0,aim=null,cycles=0
 const cue=(at,name,x=layout.width*.5)=>{
  if(previous<at&&t>=at)a.sound(name,(x/layout.width-.5)*1.3)
 }
 function pose(i,x,y,r=0,sx=1,sy=1,dir=1){
  const p=placed[i]
  positions[i]={x,y,flip:p.flip*dir}
  for(const g of bodies[i]){
   remember(g)
   move(g,x,y,r,p.scale*p.flip*sx*dir,p.scale*sy)
   if(!g.classList.contains('performing'))g.classList.add('performing')
  }
  if(hits[i]){
   // Hit boxes follow the moving cast without disturbing keyboard focus.
   remember(hits[i]);put(hits[i],'transform','translate('+round(x-p.x)+' '+round(y-p.y)+')')
  }
 }
 function face(i,name,on){
  for(const el of bodies[i])if(el.classList.contains(name)!==!!on)el.classList.toggle(name,!!on)
 }
 function joint(key,x,y,r,dx=0,dy=0){
  const el=parts[key]
  remember(el);pivot(el,x,y,r,dx,dy)
 }
 function prop(key,x,y,r=0,w=1,h=w){
  if(abs(w)<.01||abs(h)<.01)return
  const el=props[key]
  if(!born.has(key)){el.removeAttribute('display');born.set(key,el)}
  used.add(key);move(el,x,y,r,w,h)
 }
 function path(key,d){
  const node=props[key]
  prop(key,0,0)
  for(const el of node.children)put(el,'d',d)
 }
 function sparks(x,y,when,duration=.72,radius=53,n=6){
  const u=unit(t,when,when+duration)
  if(u===0||u===1)return
  for(let j=0;j<n;j++){
   const v=2*PI*j/n+.28,d=radius*(.34+.95*u)
   prop('spark'+j,x+cos(v)*d,y+sin(v)*d+26*u*u-14,u*119+j*24,sin(PI*u)*(.58+.29*(j%2)))
  }
 }
 function puff(x,y,at,dir=1,count=5){
  for(let j=0;j<count;j++){
   const v=unit(t,at+j*.046,at+j*.046+.56)
   if(v>0&&v<1)prop('dust'+j,x-(26+v*(52+j*4))*dir,y-(13+j%3*12)*v,dir*35*v,sin(PI*v)*(.64+j%2*.29))
  }
 }
 function bird(x,y,r,dir,flying,stretch=0){
  pose(1,x,y,r,1+stretch,1-stretch,dir)
  face(1,'flying',flying)
  const flap=Math.sin(t*28)
  joint('feathers',-4,-21,-24+flap*38)
  joint('farFeathers',5,-23,19-flap*32)
 }
 function ghost(x,y,up,open=0){
  pose(4,x,y,up*6*sin(5*t),1+open*.09,1+up*.045)
  face(4,'floating',up>.18)
  face(4,'gasp',open>.4)
  joint('booLeft',-13,-33,28*up,-10*up,up*(4+sin(11*t)*4))
  joint('booRight',13,-33,-28*up,10*up,up*(4-sin(11*t)*4))
 }
 function junoPose(y,lean,arms,kick){
  pose(3,juno.x,juno.y-y,lean)
  joint('leftLeg',-9,-5,34*kick)
  joint('rightLeg',8,-5,-47*kick)
  joint('leftArm',-17,-35,107*arms)
  joint('rightArm',17,-35,-107*arms)
 }
 function reset(){
  if(id<0)return
  for(const [node,value] of changed){
   if(value==null)node.removeAttribute('transform')
   else node.setAttribute('transform',value)
  }
  changed.clear();positions.length=0
  for(const el of bodies[4])el.style.visibility=""
  for(const group of bodies)for(const el of group)el.classList.remove(...classes)
  for(const el of born.values())el.setAttribute('display','none')
  born.clear();used.clear()
  svg.removeAttribute('data-story')
  focus=null;aim=null;id=-1
 }
 function start(which){
  id=which;last=id;t=0;previous=-1
  // Keep the entrance keyframes from replaying when the scene clears.
  svg.setAttribute('data-arrived','')
  svg.setAttribute('data-story',names[id])
  lureX=patch.x-85;lureY=-105
 }
 function next(){
  if(!bag.length)bag=[0,1,2,3,4,5]
  let pick=bag.filter(i=>i!==last)
  if(!pick.length){bag=names.map((_,i)=>i);pick=bag.filter(i=>i!==last)}
  // Start with a group story, then mix quick gags and bigger adventures.
  if(!cycles&&last<0)pick=[0,2,3]
  const chosen=pick[Math.floor(Math.random()*pick.length)]
  bag=bag.filter(n=>n!==chosen)
  return chosen
 }
 function request(which){
  if(which<0||which>5||(document.body.classList.contains('brunoShow')||document.documentElement.classList.contains('dxScattered')))return false
  reset()
  pending=which;delay=1
  a.sound(which===1?'tweet':'pop',(placed[which].x/layout.width-.5)*1.2)
  return true
 }
 function pause(){
  if(id>=0||pending!==-1){reset();pending=-1;delay=5}
  a.mute()
 }
 function step(dt,target){
  if((document.body.classList.contains('brunoShow')||document.documentElement.classList.contains('dxScattered'))){
   if(id>=0||pending!==-1)pause()
   delay=6
   return
  }
  if(id<0){
   delay-=dt
   if(delay>0)return
   start(pending>=0?pending:next())
   pending=-1
  }
  t+=dt
  if(t>=lengths[id]){
   reset();cycles++
   delay=cycles%3===0?72+Math.random()*36:22+Math.random()*16
   return
  }
  used.clear();focus=null
  switch(id){
   case 0:snack();break
   case 1:nap();break
   case 2:garden();break
   case 3:repair();break
   case 4:scare();break
   case 5:fishing(dt,target);break
  }
  for(const [key,el] of born)if(!used.has(key)){el.setAttribute('display','none');born.delete(key)}
  previous=t
  return focus
 }


 // Pip pinches lunch. The bun follows Pip's feet until the collision,
 // then travels on its own arc into Boo's mouth.
 function snack(){
  const handX=bruno.x+76,handY=-61,stop=boo.x-189
  const grab=1.92,crash=4.55
  const out=ease(t,1.05,grab),take=ease(t,grab,2.53)
  const flight=unit(t,2.42,crash)
  const flightPos=flight*(1.63-.63*flight)
  const home=ease(t,6.55,8.43),fall=unit(t,crash,5.24)
  const bx=keys(t,0,bruno.x,2.24,bruno.x,2.49,bruno.x-12,crash,stop-62,5.05,stop-115,6.57,stop-115,8.42,bruno.x)
  const run=gate(t,2.32,4.55,.19)+gate(t,6.44,8.48,.2)
  const pace=sin(t*18),boing=arc(t,4.55,5.06)
  const gasp=gate(t,1.95,2.75,.2)+gate(t,5.2,6.66,.18)
  const panic=arc(t,2.1,2.52)
  const lift=gate(t,.04,2.38,.36)
  const bodyY=bruno.y-abs(pace)*run*9-46*boing-panic*22
  const facing=t>6.58&&t<8.41?-1:1
  pose(0,bx,bodyY,run*9*facing-boing*14-gasp*5,1+.075*boing,1-.12*boing,facing)
  joint('brows',0,-98,0,0,-gasp*8)
  face(0,'gasp',gasp>.27||boing>.08)
  joint('paw',43,-52,-94*lift+run*pace*48)
  joint('arm',-42,-53,-pace*run*50+boing*92)
  for(const side of [-1,1]){
   const foot=side===1?'right':'left'
   for(const key of ['Foot','Toes'])joint(foot+key,side*26,-5,-18*run*pace*side,run*side*pace*12,run*(5-6*max(0,-pace*side)))
  }
  let px=mix(pip.x,handX,out),py=mix(pip.y,handY-19,out)-37*arc(t,1.05,grab)
  if(t>=grab){
   px=mix(handX,stop+1,flightPos)-fall*7
   py=handY-19-71*take-11*sin(flight*PI*4)+91*ease(t,3.23,3.94)-arc(t,crash,5.24)*43+fall*60
  }
  if(t>5.24)py=0
  px=mix(px,pip.x,home)
  py=mix(py,pip.y,home)-108*arc(t,6.55,8.43)
  const wing=t>1.03&&t<5.22||t>6.54&&t<8.45
  bird(px,py,keys(t,0,0,.6,-12,1.15,0,1.8,-23,2.3,5,4.4,13,4.86,77,5.25,-8,6.56,8,7,-10,8.46,0),
    t>.42&&t<2.09||t>5.16&&t<8.43?-1:1,wing,.12*arc(t,.83,1.08)+.19*arc(t,5.19,5.53))
  let foodX=t<grab?handX:px,foodY=t<grab?handY:py+19
  const waiting=gate(t,4.66,6.75,.62)
  const mouthY=boo.y-42-61*waiting
  ghost(boo.x,boo.y-61*waiting,waiting,gate(t,5.09,5.98,.17))
  const eat=ease(t,5.46,5.79)
  if(t>=crash){
   foodX=mix(stop,boo.x,unit(t,crash,5.57))
   foodY=mix(-42,mouthY,unit(t,crash,5.57))-110*arc(t,crash,5.57)
  }
  const appear=ease(t,.1,.52)
  prop('burger',foodX,foodY+(1-appear)*24,sin(t*5)*6+360*unit(t,crash,5.57),appear*(1-eat)*1.14)
  prop('shock',bruno.x-39,-158,-19,gate(t,2.01,2.63,.14))
  if(run>.25){
   prop('speed0',bx-37*facing,-54,0,facing*.94*run,run)
   for(let j=0;j<5;j++){
    const u=(t*3+j*.2)%1
    prop('dust'+j,bx-(41+69*u)*facing,-7-14*u-j%2*6,25*u,.63*sin(PI*u)*run)
   }
  }
  if(t>crash&&t<5.12)prop('pow',stop-23,-95,35*fall,1.28*arc(t,crash,5.12))
  sparks(stop-38,-96,crash,.83,92)
  // The spectators turn to see who got the last bite.
  const surprise=arc(t,3.42,5.19)
  junoPose(54*surprise,-12*surprise,gate(t,4.34,5.56),surprise)
  face(3,'gasp',t>4.45&&t<5.15)
  const chew=unit(t,5.59,6.35)
  for(let j=0;j<9;j++)prop('crumb'+j,boo.x+(j-4)*chew*25,mouthY+chew*47-arc(t,5.59,6.35)*(27+13*(j%3)),chew*263+j*51,sin(PI*chew))
  prop('heart',boo.x+53,mouthY-26-26*chew,12,gate(t,5.9,6.88,.24))
  focus=t<5.8?{x:foodX,y:foodY}:{x:boo.x,y:mouthY}
  cue(.27,'pop',handX);cue(.78,'tweet',pip.x);cue(1.31,'rush',pip.x)
  cue(grab,'pop',handX);cue(2.1,'gasp',bruno.x)
  for(let i=0;i<11;i++)cue(2.59+i*.18,'step',bx)
  cue(3.42,'tweet',px);cue(crash,'bonk',stop);cue(4.77,'rush',stop)
  cue(5.61,'crunch',boo.x);cue(6.13,'plink',boo.x);cue(6.66,'rush',px)
  for(let i=0;i<8;i++)cue(6.82+i*.195,'step',bx)
  cue(8.43,'bounce',pip.x)
 }
 function nap(){
  const x=bruno.x
  const sleep=gate(t,0,4.1,.45)
  const breath=sin(t*5.2)*sleep
  const squish=arc(t,1.98,2.36)+arc(t,2.85,3.21)+arc(t,3.77,4.04)
  const jump=arc(t,4.03,4.66)
  const tall=1-.08*sleep+.024*breath-.11*squish+.065*jump
  pose(0,x,-49*jump,-4*sleep+9*jump,1+.094*squish,tall)
  face(0,'dozing',t>.36&&t<3.91)
  face(0,'gasp',t>=3.91&&t<5.25)
  joint('brows',0,-90,0,0,-6*gate(t,3.92,5.37))
  joint('paw',43,-52,-115*jump)
  joint('arm',-43,-52,100*jump)
  const bubble=gate(t,.44,3.89,.33)*(.91+sin(t*5.2)*.22)
  prop('sleep',x-10,-66*tall,0,bubble)
  for(let i=0;i<3;i++){
   const u=(t*.59+i*.333)%1
   prop('z'+i,x+60+31*u,-105-80*u,-9+u*19,(.39+u)*sin(PI*u)*gate(t,0,2.12))
  }
  const from=ease(t,1.21,2.05),back=ease(t,4.01,5.54)
  const px=mix(mix(pip.x,x-3,from),pip.x,back)
  const py=mix(mix(pip.y,-122*tall,from),pip.y,back)
    -65*arc(t,1.21,2.05)-54*arc(t,2.24,2.94)-75*arc(t,3.12,3.85)-72*arc(t,4,5.54)
  bird(px,py,10*sin(t*10)*gate(t,1.14,5.61),t>.83&&t<4.02||t>5.93&&t<6.54?-1:1,t>1.17&&t<5.54,.13*squish)
  prop('shock',x-45,-167,-29,gate(t,3.93,4.99,.17))
  prop('heart',pip.x+52,-204-13*ease(t,5.8,6.7),14,gate(t,5.71,6.69))
  sparks(x,-121,3.84,.7,66)
  puff(x+40,0,4.65)
  focus={x:px,y:py-42}
  cue(.42,'snore',x);cue(1.17,'tweet',pip.x);cue(1.48,'rush',x)
  for(const at of [2.05,2.94,3.85])cue(at,'bounce',x)
  cue(2.43,'spring',x);cue(3.21,'spring',x)
  cue(3.93,'pop',x);cue(4.04,'gasp',x);cue(4.61,'bonk',x)
  cue(5.54,'bounce',pip.x);cue(5.82,'tweet',pip.x)
 }


 function scare(){
  // Boo drops below E, sneaks behind the word and springs up beside Juno.
  const ambush=juno.x+min(cap*.73,(boo.x-juno.x)*.49)
  const sneak=gate(t,.54,5.24,.76)
  const up=gate(t,1.71,4.46,.36)
  const gx=mix(boo.x,ambush,sneak)
  const drop=keys(t,0,0,.19,-11,.67,77,1.71,77,2.06,-69,2.34,-45,3.7,-39,4.48,79,5.17,79,5.62,-14,5.94,0)
  const gy=boo.y+drop+4*up*sin(t*8)
  ghost(gx,gy,up,gate(t,1.91,2.88))
  // Hide the entire figure during travel between two letterforms.
  for(const el of bodies[4])el.style.visibility=drop>68?'hidden':''
  const hop=arc(t,2.06,2.8)
  const nerves=gate(t,2.32,4.33)*sin(t*38)
  const reaction=gate(t,1.99,3.45,.16)
  junoPose(hop*46,-20*hop+3*nerves,reaction,.91*hop+.09*nerves)
  face(3,'gasp',t>2&&t<3.78)
  const hat=unit(t,2.1,3.38)
  face(3,'bare',hat>0&&hat<1)
  if(hat>0&&hat<1)prop('hat',juno.x-88*sin(PI*hat),juno.y-66*juno.scale-56*sin(PI*hat),-360*hat,juno.scale)
  prop('shock',juno.x-66,-232,-25,gate(t,2.08,2.91,.11))
  prop('heart',ambush+55,-208-24*ease(t,3.1,4),8,gate(t,3.03,4.05))
  sparks(juno.x,-224,3.38,.62,44)
  const echo=arc(t,2.29,2.82)
  bird(pip.x,pip.y-echo*24,-14*echo,1,echo>.01)
  pose(2,morel.x,0,15*echo,1+.2*echo,1-.21*echo)
  joint('earLeft',-15,-88,-32*echo)
  joint('earRight',15,-88,26*echo)
  focus={x:gx,y:gy-48}
  cue(.4,'swish',boo.x);cue(1.09,'step',ambush);cue(1.31,'step',ambush)
  cue(1.8,'boo',gx);cue(2.12,'spring',juno.x);cue(2.29,'gasp',juno.x)
  cue(2.8,'bounce',juno.x);cue(3.38,'tap',juno.x);cue(3.58,'squeak',ambush)
  cue(4.12,'swish',gx);cue(5.47,'pop',boo.x)
 }
 function repair(){
  const lx=center(5)
  const kick=arc(t,.56,1.03)
  const tug=ease(t,3.19,3.89)*.26+ease(t,4.1,4.75)*.28+ease(t,4.9,5.78)*.46
  const strain=gate(t,2.9,5.96)*sin(7.5*t)
  const lean=keys(t,0,0,.94,0,1.2,11,1.46,3,1.9,40,2.11,31,2.36,37,2.53,35)-35*tug+2*strain
  // Hinge the I at its base. The knot follows its upper end in world coordinates.
  const baseY=-23*sin(lean*PI/180)
  const theta=lean*PI/180
  const headX=lx+(cap-3)*sin(theta),headY=baseY-(cap-3)*cos(theta)
  remember(letters[5]);pivot(letters[5],lx,0,lean,0,baseY)
  const work=gate(t,2.36,6.32,.48)
  const alert=arc(t,1.19,1.77)
  junoPose(alert*26,12*kick-12*alert-9*work+strain*4,.61*work+alert,.6*alert+kick)
  face(3,'gasp',t>1.1&&t<2.4)
  joint('rightLeg',8,-5,-88*kick+22*strain)
  const handX=juno.x+58,handY=juno.y-55+strain*6
  const bob=gate(t,2.14,6.55,.54)
  ghost(boo.x+43*bob,boo.y-51*bob+strain*8,bob,work*.7)
  const pull=gate(t,2.11,6.47,.52)
  const px=mix(pip.x,headX-25,pull)
  const py=mix(pip.y,headY-11+sin(t*15)*6,pull)-49*arc(t,2.12,2.64)-47*arc(t,5.95,6.48)
  bird(px,py,-11*strain,t>5.92&&t<6.59?-1:1,pull>0)
  const tie=gate(t,2.51,6.02,.42)
  if(tie>.01){
   const knotX=mix(headX,handX,tie),knotY=mix(headY,handY,tie)
   path('cord','M'+knotX+' '+knotY+' Q'+(knotX+headX)*.5+' '+((knotY+headY)*.5+11+7*strain)+' '+headX+' '+headY+' q14-15 16-4 q-4 10-16 4 q3-20-7-15 q-11 8 7 15')
  }
  const hurry=gate(t,2,7.9,1.28)
  const running=abs(sin(t*19))*max(arc(t,2,3.3),arc(t,6.58,7.92))
  const mx=mix(morel.x,lx-53,hurry),my=-16*running
  pose(2,mx,my,9*strain+running*5)
  const bang=arc(t,5.82,6.16)+arc(t,6.18,6.5)
  joint('stemR',10,-15,-62*bang)
  prop('hammer',mx+18,my-15,16+47*bang,gate(t,3.26,6.78,.23)*1.23)
  prop('patch',lx,-cap*.56,-24,gate(t,6.1,8.38,.28))
  prop('shock',juno.x-59,-214,-18,gate(t,1.24,2.17,.19))
  prop('pow',headX+13,headY+37,5,arc(t,1.83,2.22)*.79)
  const cheer=arc(t,6.51,7.17)
  pose(0,bruno.x,-cheer*17,cheer*5)
  joint('paw',43,-53,-119*cheer)
  joint('arm',-43,-53,118*cheer)
  pose(5,patch.x,patch.y-18*cheer,7*cheer)
  sparks(lx,-cap*.5,6.32,.93,96)
  focus={x:headX,y:headY}
  cue(.79,'tap',juno.x);cue(1.14,'creak',lx);cue(1.89,'bonk',lx)
  cue(2.13,'tweet',pip.x);cue(2.74,'reel',lx)
  for(const beat of [3.2,4.13,4.94])cue(beat,'creak',lx)
  cue(5.74,'bounce',lx);cue(5.99,'tap',lx);cue(6.34,'tap',lx)
  cue(6.58,'plink',lx);cue(7.21,'swish',mx)
 }


 function garden(){
  // Eleven different sprouts on the solid shoulders of the letters.
  const beds=[[2,.55],[2,.25],[3,.51],[1,.47],[3,.73],[0,.78],[4,.18],[0,.25],[5,.5],[6,.72],[7,.52]]
  const begin=.75
  let newest=morel.x
  beds.forEach(([letter,f],i)=>{
   const x=layout.x[letter]+layout.w[letter]*f
   const at=begin+i*.24
   const age=t-at
   const u=keys(age,0,0,.28,1.14,.46,.93,.61,1)*(1-ease(t,5.26+i*.13,5.69+i*.13))
   const size=[1.55,.78,1.26,.86,.7,1.08,.94,1.5,1.04,.87,1.35][i]
   const y=-cap+4+(letter===3&&f>.68?7:0)
   const swell=sin(t*4+i*.82)
   if(age>0&&u>.01){
    prop('bud'+i,x,y,8*swell,size*u*(1+swell*.045),size*u)
    const v=unit(age,.1,.91),fade=unit(t,5.27+i*.13,6.01+i*.13)
    const fly=v===1?fade:v
    if(i<10)prop('spark'+i,x+cos(i*4.7)*fly*32,y-size*44-36*fly,i*60+80*fly,.74*sin(PI*fly))
    if(age<.7)newest=x
   }
   cue(at+.12,'sprout',x)
   if(i%2===0)cue(5.54+i*.13,'pop',x)
  })
  const dance=gate(t,.16,7.3,.52),bounce=abs(sin(t*5.8))*dance
  pose(2,morel.x,-23*bounce,10*dance*sin(t*5.8),1-.06*bounce,1+.12*bounce)
  joint('cap',0,-25,9*dance*sin(t*5.8-.8))
  joint('stemL',-10,-15,80*bounce)
  joint('stemR',10,-15,-80*bounce)
  const tilt=gate(t,1.8,5.83)
  junoPose(0,tilt*11,tilt*(.54+sin(t*6)*.25),tilt*sin(t*6)*.57)
  const hop=arc(t,1.17,1.91),stepAside=gate(t,1.22,6.2,.51)
  bird(pip.x+18*stepAside,pip.y-hop*25-46*stepAside-4*sin(t*9)*stepAside,hop*12,1,stepAside>0)
  const peek=gate(t,2.64,5.88,.63)
  ghost(boo.x-10*peek,boo.y-45*peek,peek)
  const love=gate(t,3.56,5.46,.32)
  prop('heart',morel.x+57,-90+sin(t*6)*6,10,love)
  focus={x:t<3.52?newest:morel.x,y:t<5?-cap-42:-75}
  cue(.37,'spring',morel.x);cue(3.75,'plink',morel.x);cue(7.04,'bounce',morel.x)
 }


 function fishing(dt,target){
  const active=gate(t,.01,7.38,.39)
  const flex=keys(t,0,48,.64,6,1.06,26,1.51,-22,2.1,-4,4.74,-4,5.15,19,5.49,-7,5.96,8,6.76,6,7.43,48)
  const lean=gate(t,.86,6.75,.43)
  const tug=sin(t*13)*gate(t,4.63,5.95)
  const hop=arc(t,5.79,6.41)
  pose(5,patch.x,patch.y-33*hop,-9*lean+4*tug+14*hop)
  joint('earLeft',-13,-94,-23*hop)
  joint('earRight',14,-94,28*hop)
  const x=patch.x-21,y=patch.y-39-32*hop
  const angle=flex*PI/180
  const tipX=x+(-107*cos(angle)+124*sin(angle))*active
  const tipY=y+(-107*sin(angle)-124*cos(angle))*active
  const cast=gate(t,1.13,5.98,.72)
  // Chase a real cursor, but let it slip away. A little fish steals the hook on touch.
  const inside=target&&target.x>view.x&&target.x<view.x+view.w&&target.y>=view.y&&target.y<0
  if(inside&&t<4.71)aim={x:target.x,y:target.y}
  const goalX=aim?clamp(aim.x,view.x+58,view.x+view.w-55):layout.width*.61+sin(3*t)*80
  const goalY=aim?clamp(aim.y,view.y+61,-27):-49+cos(3.8*t)*20
  const factor=1-Math.exp(-dt*7.9)
  lureX=mix(lureX,goalX,factor)
  lureY=mix(lureY,goalY,factor)
  const bobX=mix(tipX+11*sin(5*t),lureX,cast)
  const bobY=mix(tipY+46*active,lureY,cast)-58*arc(t,1.18,1.89)
  const duck=gate(t,.89,6.55,.47)
  pose(4,boo.x,boo.y+duck*75)
  for(const el of bodies[4])el.style.visibility=duck>.95?'hidden':''
  const sag=cast*(32+12*sin(4*t))
  if(active>.1)path('cord','M'+tipX+' '+tipY+' Q'+((tipX+bobX)*.5)+' '+((tipY+bobY)*.5+sag)+' '+bobX+' '+(bobY-9))
  prop('rod',x,y,flex,active)
  joint('spool',-19,-13,1030*cast)
  prop('bobber',bobX,bobY,cast*13*sin(t*8),active)
  const sign=goalX<layout.width/2?-1:1
  const chase=1-ease(t,3.24,4.92)
  const caught=gate(t,3.07,6.7,.46)
  const jump=arc(t,5.63,6.72)
  const fishX=bobX-sign*(12+chase*148)-jump*49
  const fishY=max(view.y+26,bobY+20+chase*(15*sin(t*11)-14)-jump*67)
  prop('fish',fishX,fishY,sin(t*9)*13-345*ease(t,5.63,6.74),sign*caught*1.17,caught*1.17)
  joint('fin',-22,0,sin(t*24)*24)
  prop('shock',patch.x+14,-166,24,gate(t,5.72,6.53,.15))
  sparks(fishX,fishY,5.76,.83,51)
  focus={x:bobX,y:bobY}
  cue(.28,'tap',x);cue(1.23,'rush',x);cue(1.41,'reel',bobX)
  cue(1.86,'pop',bobX);cue(3.26,'squeak',fishX)
  cue(4.84,'tap',fishX);cue(5.14,'reel',fishX);cue(5.57,'spring',fishX)
  cue(5.94,'gasp',patch.x);cue(6.42,'bounce',patch.x);cue(6.76,'swish',patch.x)
 }


 return {positions,step,request,pause,destroy(){reset();a.dispose()}}
}
