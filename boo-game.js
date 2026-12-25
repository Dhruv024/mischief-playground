// All stage positions use a 1600 x 900 camera gate. Foot positions are projected onto the floors.
export const rooms=[
 {name:'Haunted House',short:'House',goal:5,seconds:120,help:'Scare five people out of the house. Float right through the floors.',color:'#ffd960'},
 {name:'Mirror Mischief',short:'Mirror',goal:3,seconds:100,help:'Scare three visitors. Haunt the mirror from the red carpet at least once per guest.',color:'#a1f2e0'},
 {name:'Ghost Hunter',short:'Hunter',goal:4,seconds:105,help:'Scare four people. Stay out of the torchlight or dash through it.',color:'#d8b7ff'},
 {name:'Free Haunt',short:'Free play',goal:0,seconds:0,help:'Try every trick with no timer or danger. Change rooms whenever you like.',color:'#ffd1ba'}
]
export const cast=[
 ['Riku','Mirror'],['Aunt May','Rocking horse'],['Chef Jo','Pans'],['Grandpa','Clock'],['Hana','Doll'],['Mr Lim','TV'],
 ['Mabel','Fridge'],['Ren','Wardrobe'],['Gran','Piano'],['Finn','Monkey'],['Detective Kit','Portrait'],['Hunter','Light']
]
// x, y = point of interaction on furniture. Final field is the type of animated scare.
export const fixtures=[
 [['Trunk',191,367,0,'lid'],['Mirror',460,242,7,'glass'],['Rocking horse',567,390,9,'horse'],['Lantern',895,319,8,'light'],['Wardrobe',1097,310,0,'lid'],['Bed',1385,372,4,'lift'],['Pans',143,684,11,'pan'],['Fridge',554,658,0,'lid'],['TV',1353,620,10,'tv'],['Gramophone',1444,551,12,'notes'],['Armchair',1115,723,1,'lift']],
 [['Monkey',163,378,9,'toy'],['Rocker',394,451,0,'horse'],['Lantern',798,401,8,'light'],['Mirror',1229,402,7,'glass'],['Clock',1480,247,12,'clock'],['Vase',1530,473,7,'lift']],
 [['Portrait',208,157,4,'glass'],['Toy chest',456,191,9,'lid'],['Rocker',646,170,0,'horse'],['Piano',1182,245,12,'notes'],['Clock',1370,235,12,'clock'],['Secret door',1516,515,0,'lid'],['Gramophone',443,508,12,'notes'],['Spirit jar',391,746,7,'light'],['Rug',1173,554,1,'lift']]
]
export const clamp=(x,l,h)=>Math.max(l,Math.min(h,x))
export const dist=(x,y)=>Math.hypot(x.x-y.x,x.y-y.y)
const zones=[
 [[141,450,453],[1000,1490,450],[147,568,839],[1012,1462,820],[510,727,449]],
 [[435,1210,731],[348,1258,650],[560,1210,791]],
 [[590,1260,664],[524,885,365],[765,1350,490],[592,1056,546]]
]
const order=[ [1,0,2,5,3], [0,4,9], [5,6,7,8] ]
const age=(s,obj)=>s.time-obj.at
export function newRound(mode,room=mode%3,number=0){
 const level=rooms[mode],free=mode===3
 const s={mode,room,number,free,time:0,left:level.seconds,goal:level.goal,score:0,lives:3,chain:0,combo:0,last:-10,lastItem:'',nextStorm:4,
  hero:{x:[795,543,691][room],y:[282,660,545][room],vx:0,vy:0,dir:1,dash:0,charge:0,lock:0,hit:0,scare:0},
  dark:0,flash:0,rumble:0,tip:'',until:0,people:[],fx:[],sounds:[],end:'',result:0,haunted:0,
  props:fixtures[room].map(([name,x,y,sound,kind])=>({name,x,y,sound,kind,at:-60})),
  hunter:room===2?{x:918,y:377,angle:1.32,alert:0,dir:1,step:0,caught:0,way:0}:null}
 const count=room===0?5:room===1?1:3
 for(let i=0;i<count;i++)spawn(s,i,i)
 return s
}
function spawn(s,i,index){
 const r=s.room,z=zones[r][i%zones[r].length]
 const id=(order[r][index%order[r].length]+s.number*3+Math.floor(index/order[r].length)*5)%11
 const x=r===1?1030:r===0?[323,1260,377,1140,653][i]:[786,596,1138,810][i]
 s.people.push({id,slot:i,name:cast[id][0],x,y:z[2],z,base:z[2],fear:0,dir:i%2?1:-1,vx:0,phase:i*1.7,walk:0,
  goal:x,hold:2+i*.7,shock:0,escape:0,out:false,hits:0,visited:[],mirrored:false,at:-10,lastSound:0})
}
export function tip(s,msg,d=1.55){s.tip=msg;s.until=s.time+d}
function sound(s,id,x=800,volume=1,rate=1){s.sounds.push([id,x,volume,rate])}
export function pulse(s,x,y,type,life=.9,options={}){s.fx.push({x,y,type,life,at:s.time,...options})}
export const height=(s,p)=>s.room===0?209:s.room===1?clamp(249+(p.y-543)*.8,217,480):clamp(170+(p.y-250)*.184,158,265)
export function near(s){
 const h=s.hero
 // A cast from the carpet leaves the apparition and its reflection in full view.
 if(s.room===1&&h.y>558&&h.x>337&&h.x<742)return s.props[3]
 const max=s.room===0?161:s.room===1?209:169
 const p=s.props.reduce((a,b)=>dist(a,h)<dist(b,h)?a:b)
 return dist(h,p)<max?p:null
}
export const body=(s,p)=>({x:p.x,y:p.y-height(s,p)*.50})
const sameRoom=(s,h,p)=>s.room!==0||((h.y<510)===(p.base<500))
const ghostRange=s=>[221,291,203][s.room]
export function targets(s,origin,prop){
 const radius=prop?[361,495,308][s.room]:ghostRange(s)
 return s.people.filter(p=>!p.out&&!p.escape&&sameRoom(s,origin,p)&&dist(origin,body(s,p))<radius)
}
export function action(s,key,dx=0,dy=0){
 if(s.end)return
 const h=s.hero
 if(key==='dash'){
  if(h.charge>0)return
  const len=Math.hypot(dx,dy)
  h.dx=len>.05?dx/len:h.dir;h.dy=len>.05?dy/len:0
  h.dash=.23;h.charge=s.free?.42:1.9
  sound(s,13,h.x,.83)
  return
 }
 if(h.lock>0||h.dash>0)return
 const obj=near(s)
 if(obj&&age(s,obj)<(s.free?.6:3.1)){tip(s,'Let it settle. Try another trick!',1);return}
 const origin=obj||h, name=obj?.name||'Boo'
 const crowd=targets(s,origin,obj)
 h.lock=s.free?.5:1.15;h.scare=.65
 if(obj){
  obj.at=s.time;s.haunted++
  sound(s,3,h.x,.65);sound(s,obj.sound,obj.x,1,.94+Math.random()*.13)
  pulse(s,obj.x,obj.y,'target',1.25,{fromX:h.x,fromY:h.y,kind:obj.kind,face:crowd[0]?.id??s.people[0]?.id??0})
  if(obj.name==='Rug')s.cat=s.time
  if(obj.kind==='light'){s.dark=5.6;tip(s,s.hunter?'Lights out! The hunter is blind.':'Lights out! Stronger scares.',1.8)}
 }else{sound(s,4,h.x,.78);pulse(s,h.x,h.y,'scream',.8)}
 s.rumble=.15
 if(!crowd.length){
  if(obj){
   let pick=s.people.filter(p=>!p.out&&!p.escape&&sameRoom(s,obj,p)).sort((a,b)=>dist(obj,body(s,a))-dist(obj,body(s,b)))[0]
   if(pick){pick.goal=clamp(obj.x,...pick.z);pick.hold=0;pick.lured=3;tip(s,pick.name+' heard that…')}
   else tip(s,'Try a different room')
  }else tip(s,'Get closer to a guest or a glowing object')
  return
 }
 s.chain=(s.time-s.last<5&&name!==s.lastItem)?Math.min(5,s.chain+1):1
 s.last=s.time;s.lastItem=name;s.combo=Math.max(s.combo,s.chain)
 for(const p of crowd){
  const repeat=p.visited.at(-1)===name
  const weak=cast[p.id][1]===name,mirror=s.room===1&&name==='Mirror'
  const force=(s.free?52:obj?(weak?59:[38,34,30][s.room]):[27,21,16][s.room])+(s.chain-1)*3+(s.dark>0?7:0)
  p.visited.push(name);p.hits++
  if(mirror)p.mirrored=true
  const cap=s.room===1&&!p.mirrored&&!s.free?90:100
  p.fear=Math.min(cap,p.fear+(repeat?(s.free?32:7):force))
  p.shock=1.15;p.at=s.time;p.dir=origin.x>p.x?1:-1;p.vx=-p.dir*96
  p.hold=1.55;p.goal=clamp(p.x-p.dir*115,...p.z)
  pulse(s,p.x,p.y-height(s,p)*.95,'burst',.85,{weak})
  if(p.fear>=100){
   p.escape=1.45;s.score++
   pulse(s,p.x,p.y-height(s,p),'word',1.24,{word:'Eek!'})
   sound(s,14,p.x,.72,.92+p.id*.025)
   tip(s,p.name+' ran away!'+(s.chain>1?'   ×'+s.chain:''))
  }else if(cap===90&&p.fear>=62)tip(s,'Lead '+p.name+' to the mirror!')
  else if(repeat)tip(s,'They know that trick. Switch it up!')
  else if(weak)tip(s,p.name+' hates the '+name.toLowerCase()+'!')
  else if(s.chain>1)tip(s,'Scare combo  ×'+s.chain,1.2)
 }
 const voice=crowd[0]
 sound(s,voice.hits===1||voice.escape?5:4,voice.x,voice.hits===1?.9:.65,.88+voice.id*.035)
 if(!s.hunter&&!s.dark&&s.chain===1&&!obj&&!voice.escape&&s.room!==1&&s.props.some(o=>o.name===cast[voice.id][1]))tip(s,voice.name+' fears the '+cast[voice.id][1].toLowerCase()+'!')
 if(s.hunter&&!s.dark){s.hunter.alert=1.92;s.hunter.tx=h.x;s.hunter.ty=h.y}
 if(s.score>=s.goal&&!s.free){s.finishTime=s.time;s.result=1.45;s.end='win'}
}
const patrol=[[1243,462],[890,655],[572,541],[740,333]]
function scan(s,dt){
 const g=s.hunter,h=s.hero,t=s.time
 if(!g)return
 g.alert=Math.max(0,g.alert-dt)
 let [x,y]=g.alert?[g.tx,g.ty]:patrol[g.way]
 let dx=x-g.x,dy=y-g.y,d=Math.max(1,Math.hypot(dx,dy))
 if(d<25&&!g.alert)g.way=(g.way+1)%patrol.length
 if(d>10){
  let speed=g.alert?196:99
  g.x=clamp(g.x+dx/d*speed*dt,300,1380);g.y=clamp(g.y+dy/d*speed*dt,314,720)
  g.step+=dt*speed*.07
  if(g.step>(g.lastStep||0)+Math.PI){g.lastStep=g.step;pulse(s,g.x-55*g.dir,g.y+83,'step',3.6,{angle:g.angle,side:Math.floor(g.step/Math.PI)%2});if(dist(h,g)<490)sound(s,2,g.x,.28,.68)}
 }
 const aim=Math.atan2(dy,dx)+Math.sin(t*2.3)*(g.alert?.05:.52)
 g.angle+=Math.atan2(Math.sin(aim-g.angle),Math.cos(aim-g.angle))*Math.min(1,dt*4.6)
 g.dir=Math.cos(g.angle)<0?-1:1
 const delta=Math.atan2(h.y-g.y,h.x-g.x)-g.angle
 const hit=!s.dark&&h.hit<=0&&h.dash<=0&&!s.free&&(dist(h,g)<78||(dist(h,g)<438&&Math.cos(delta)>.926))
 if(hit&&!g.caught)sound(s,15,h.x,.85)
 g.caught=clamp(g.caught+dt*(hit?1.19:-1.45),0,1)
 if(g.caught>=1){
  sound(s,16,h.x);g.caught=0;h.hit=2.65;s.rumble=.46;s.lives--
  pulse(s,h.x,h.y,'burst');tip(s,'Caught! Dash out of the light.')
  if(s.lives===0)s.end='lost'
 }
}
export function advance(s,dt,x=0,y=0){
 const h=s.hero
 if(s.end&&s.result<=0)return
 s.time+=dt
 if(s.result>0)s.result=Math.max(0,s.result-dt)
 if(!s.free&&!s.end){s.left=Math.max(0,s.left-dt);if(!s.left)s.end='lost'}
 for(const k of ['hit','lock','scare','charge','dash'])h[k]=Math.max(0,h[k]-dt)
 for(const k of ['dark','rumble','flash'])s[k]=Math.max(0,s[k]-dt)
 if(s.time>s.nextStorm){
  s.flash=.62;s.nextStorm=s.time+9+Math.random()*12
  sound(s,1,360,.34,.53)
  if(s.time>15&&s.room!==1&&Math.random()<.43){s.dark=3.6;sound(s,8);tip(s,'Power cut! Scares are stronger.')}
 }
 const pace=h.dash>0?1160:397
 if(h.dash){x=h.dx;y=h.dy}
 const len=Math.max(1,Math.hypot(x,y)),a=1-Math.exp(-(h.dash?32:13)*dt)
 h.vx+=(pace*x/len-h.vx)*a;h.vy+=(pace*y/len-h.vy)*a
 h.x=clamp(h.x+h.vx*dt,80,1520)
 h.y=clamp(h.y+h.vy*dt,s.room===0?157:s.room===1?206:129,s.room===1?705:790)
 if(Math.abs(h.vx)>30)h.dir=Math.sign(h.vx)
 if(h.dash&&Math.floor(s.time*40)!==Math.floor((s.time-dt)*40))pulse(s,h.x,h.y,'wisp',.39)
 for(const p of s.people){
  if(p.out)continue
  p.shock=Math.max(0,p.shock-dt);p.hold-=dt
  if(p.escape){
   p.escape=Math.max(0,p.escape-dt)
   if(p.escape<1.02){
    const to=s.room===2?866:p.x<800?-132:1732
    p.dir=Math.sign(to-p.x);p.x+=(to-p.x)*Math.min(1,dt*4.5)
    if(s.room===2)p.y+=(841-p.y)*dt*3
    p.walk+=dt*13
   }
   if(!p.escape)p.out=true
   continue
  }
  if(p.shock>0){p.x=clamp(p.x+p.vx*dt,...p.z);p.vx*=Math.exp(-dt*4);continue}
  if(p.hold<=0){
   if(Math.abs(p.goal-p.x)<7){
    p.goal=p.z[0]+Math.random()*(p.z[1]-p.z[0]);p.hold=p.lured?1.7:.65+Math.random()*1.7;p.lured=0
    if(s.room===1&&p.fear>45&&!p.mirrored)p.goal=1110
   }else{
    p.dir=Math.sign(p.goal-p.x);const v=(74+p.id%3*10)*(p.fear>50?1.38:1)
    p.x+=dt*v*p.dir;p.walk+=dt*v*.079
    if(s.time-p.lastSound>1.54&&dist(h,body(s,p))<405){sound(s,2,p.x,.26,.87+.02*p.id);p.lastSound=s.time}
   }
  }
  if(s.time-p.at>9&&!s.free)p.fear=Math.max(0,p.fear-1.85*dt)
 }
 if(!s.end)scan(s,dt)
 s.people=s.people.filter(p=>!p.out)
 if(!s.end&&s.people.length<(s.room===1?1:s.room===2?3:5)&&(s.free||s.score+s.people.filter(p=>!p.escape).length<s.goal)){
  const slot=zones[s.room].findIndex((_,i)=>!s.people.some(p=>p.slot===i))
  spawn(s,Math.max(0,slot),s.score+s.people.length)
 }
 s.fx=s.fx.filter(f=>age(s,f)<f.life)
}

