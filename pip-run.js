// All distances are in painted scene units. Integrate at 120 Hz so
// a pointer and a spacebar get the same takeoff, even during a long frame.
export const stepTime=1/120
export const clamp=(n,l,h)=>Math.max(l,Math.min(h,n))
export function dice(seed){
 let a=seed>>>0
 return ()=>((a=Math.imul(a,1664525)+1013904223>>>0)/4294967296)
}
export const floorY=(p,t)=>p.y+(p.bob?Math.sin(t*2.78+p.i)*27:0)+p.dip
export const handX=59,handY=113,vineLength=426
export function course(seed){
 const random=dice(seed),ledges=[],notes=[],vines=[]
 const gaps=['hop','vine','spring','cabin','flight','snake','fragile','vine','bees','spring','coconut','flight',
  'crossing','flight','web','vine','fragile','spider','spring','flight','coconut','cabin','flight','bees','vine',
  'spider','snake','spring','flight','flight','vine','boss','spring','boss','vine','boss','hop','nest']
 for(const [a,b] of [[4,5],[8,10],[10,11],[13,14],[16,17],[19,20],[22,23],[25,26]])if(random()<.5)[gaps[a],gaps[b]]=[gaps[b],gaps[a]]
 let from=-400,y=639
 const widths={flight:1450,boss:1640,cabin:1100,crossing:1100,snake:1250,spider:1250,web:1270,coconut:1300,bees:1270,nest:1150}
 const bonus={2:'feather',4:'bubble',7:'chilli',13:'feather',16:'bubble',18:'chilli',24:'feather',27:'bubble'}
 for(const [i,kind] of gaps.entries()){
  const width=i===0?1480:widths[kind]||Math.round(607+random()*115)
  const end=from+width
  const p={i,from,end,y,kind,dip:0,v:0,bob:i>5&&kind==='hop',breakAt:Infinity,spring:-99}
  if(['snake','bees','coconut','web','spider'].includes(kind))p.trap={kind,x:from+648}
  if(kind==='flight'||kind==='boss')p.trigger=from+246+random()*(kind==='boss'?320:395)
  if(kind==='cabin')p.door=from+width*.56
  if([0,3,9,12,15,18,21,24,27,30].includes(i))p.bush=from+(i===0?1040:254)
  // Each cabin bypasses one diamond. The others stay on the shared trail.
  if([5,14,22].includes(i))p.gem=from+320
  if(bonus[i])p.power={kind:bonus[i],x:from+Math.min(width*.49,337)}
  if(kind==='vine'){
   p.rope={i,x:end+329,y:y-539,len:vineLength,a:0,v:0,free:0,lag:0,lock:0}
   vines.push(p.rope)
  }
  if(i===1)for(let n=0;n<3;n++)notes.push({x:end+432+n*113,y:y-218-n*90,i})
  else if(i%3===0&&kind!=='nest'||kind==='spring'||kind==='vine'){
   const spring=kind==='spring',vine=kind==='vine'
   notes.push({x:end+(spring?180:vine?325:103),y:y-(spring?333:vine?186:234),i})
  }
  ledges.push(p)
  from=end+(kind==='spring'?423:kind==='vine'?655:170+Math.round(random()*26))
  y=clamp(y+Math.round(random()*83-42),585,680)
 }
 const home=ledges.at(-1)
 home.y=603
 return {ledges,notes,vines,home,finish:home.from+511}
}
export function start(seed){
 const map=course(seed)
 return {...map,random:dice(seed+725),roll:dice(seed+3782),t:0,x:460,y:map.ledges[0].y,vx:0,vy:0,axis:0,face:1,duck:false,crouch:0,far:0,
  ticks:0,events:[],floor:map.ledges[0],lives:3,count:0,combo:0,score:0,held:false,buffer:0,coyote:0,
  attached:null,glide:0,flutter:0,since:-99,immune:0,recover:null,cam:460,
  hunt:{x:101,y:504},stolen:false,returned:false,hits:0,enemyTime:0,relief:0,still:0,
  damageTaken:0,impact:-1,feather:false,bubble:false,chilli:0,diamonds:0,hidden:false,hide:0,shade:0,
  state:'run',squeeze:0,bend:0,beat:0,flap:0,particles:[],call:'',until:0,flash:0,storm:0,wind:0}
}
export function doorway(s){
 const p=s.floor
 return s.state==='run'&&p?.kind==='cabin'&&!p.used
}
export function takeShortcut(s,play){
 if(!doorway(s))return false
 const p=s.floor,q=s.ledges[p.i+3]
 if(s.record)s.events.push([s.ticks,9])
 for(const skipped of s.ledges.slice(p.i+1,q.i))skipped.gem=0
 p.used=true
 s.attack=null;s.hide=0;s.hidden=false
 s.x=q.from+92;s.y=floorY(q,s.t);s.floor=q;s.cam=s.x
 s.vx=0;s.vy=0;s.buffer=0
 s.hunt={x:s.x-382,y:s.y-118};s.immune=s.t+.7
 s.call='Shortcut!';s.until=s.t+.74
 play('door')
 return true
}
export function drive(s,axis,duck){
 if(s.state!=='run')return
 if(s.record&&(Math.sign(axis)!==s.axis||duck!==s.duck))s.events.push([s.ticks,Math.sign(axis)+1+(duck?3:0)])
 s.axis=Math.sign(axis)
 s.duck=duck
}
export function input(s,down){
 if(s.state!=='run')return
 if(s.record&&down!==s.held)s.events.push([s.ticks,down?6:7])
 if(down&&!s.held)s.buffer=.124
 s.held=down
}
export function coconutHeight(age){
 // A rustle and a stationary shadow, then a quick drop past the runner.
 return Math.max(0,662-2400*Math.max(0,age-.73)**2)
}
export function hint(s){
 if(s.state!=='run'||s.recover)return ''
 if(s.hidden)return 'Hidden in the leaves'
 if(s.attack&&!s.attack.hit)return s.attack.kind==='crow'?'Duck! Crow ahead':s.attack.boss?'Duck! Break the branch':'Duck! Red eyes'
 if(s.attached)return s.attached.a*s.facingSwing>-.035?'Jump to let go early!':'Swing…'
 const trap=s.floor?.trap
 if(trap&&!trap.done&&trap.x-s.x<350&&trap.x-s.x> -98){
  if(trap.kind==='bees'||trap.kind==='spider')return 'Duck! Stay low'
  if(trap.kind==='coconut')return 'Look out! Run past the shadow!'
  return trap.x-s.x<250?'Jump!':'Watch your step'
 }
 if(s.floor?.kind==='boss'&&!s.floor.cleared&&s.floor.end-s.x<350)return 'Duck! Draw the eagle in'
 if(s.floor?.kind==='fragile'&&s.floor.end-s.x>=127)return 'Cracking! Keep moving'
 if(!s.attack&&!s.returned&&s.hunt.x>s.x-201&&!(s.hunt.comeback>s.enemyTime)&&s.floor?.end-s.x>245)return s.duck?'Stay low or run!':'Run!'
 if(s.floor&&s.duck&&s.floor.end-s.x>150)return 'Stay low'
 if(doorway(s)&&s.floor.end-s.x>328)return ''
 if(s.floor&&!s.axis)return 'Hold right to run'
 if(s.axis<0)return ''
 const p=s.floor
 if(p&&p.kind!=='nest'&&p.end-s.x<328){
  if(p.kind==='spring')return 'Spring ahead!'
  if(p.end-s.x<(p.kind==='vine'?127:151))return p.kind==='vine'?'Jump to swing!':'Jump!'
  if(p.i===0||p.kind==='vine')return p.kind==='vine'?'Catch the vine':'Get ready…'
 }
 if(s.until>s.t)return s.call
 if(s.t<1.05)return 'Watch the edge'
 return ''
}
const {sin,cos,abs,PI}=Math
export function update(s,h,play){
 if(s.state==='run')s.ticks++
 s.t+=h
 const {t}=s
 s.flash=Math.max(0,s.flash-h*4)
 s.bend*=Math.exp(-9*h)
 s.squeeze*=Math.exp(-10*h)
 s.flap+=h*(14+13*s.flutter)
 s.wind=sin(t*1.9)+sin(t*3.72)*.23
 for(const p of s.ledges){
  p.v+=(-150*p.dip-13*p.v)*h;p.dip+=p.v*h
 }
 for(const a of s.vines){
  // The loose end trails the motion of the load and settles after release.
  a.free+=(-19*a.lag-5*a.free-1.42*a.v+sin(t*3+a.i)*.42)*h
  a.lag+=a.free*h
  if(s.attached===a)continue
  const gap=a.x-s.x
  // The wind blows a waiting vine towards the approaching ledge.
  const near=clamp((640-abs(gap))/345,0,1)
  const rest=near*-.075*Math.sign(gap)
  a.v+=(-12*sin(a.a-rest)-(1.4+3.2*near)*a.v+.64*sin(t*2.27+a.i)*(1-near*.76))*h
  a.a+=a.v*h
  a.len+=(vineLength-a.len)*h*3
 }
 for(const p of s.particles){
  p.life-=h;p.x+=p.vx*h;p.y+=p.vy*h;p.vy+=p.g*h;p.a+=p.spin*h
 }
 if(s.particles.length)s.particles=s.particles.filter(p=>p.life>0)
 if(s.state!=='run')return
 const rnd=s.random
 function tell(label,duration){s.call=label;s.until=t+duration}
 function burst(x,y,kind,n){
  for(let j=0;j<n;j++){
   const life=.43+rnd()*.61
   s.particles.push({x,y,vx:rnd()*599-300,vy:-90-rnd()*394,g:kind==='wood'?1147:758,life,max:life,kind,a:rnd()*6,spin:9-18*rnd(),size:7+rnd()*15})
  }
 }
 function finish(won){
  s.state=won?'won':'lost';s.held=false;s.buffer=0;s.finished=t
  if(won){s.score+=1200;burst(s.x+87,s.y-150,'shine',45)}
  play(won?'rescue':'fail')
 }
 const progress=s.far=Math.max(s.far,clamp((s.x-460)/(s.finish-460),0,1))
 s.enemyTime+=h
 s.still=s.floor&&abs(s.vx)<25?s.still+h:0
 s.shade+=((s.floor?.kind==='spider'||s.floor?.kind==='web'?1:s.floor?0:s.shade)-s.shade)*h*3
 const storm=clamp((s.x-s.ledges[28].from)/1470,0,1)
 if(!s.storm&&storm>0){play('eagle');tell('Eagle pass!',1.3)}
 s.storm=storm
 if(storm>.47&&(!s.bolt||t>=s.bolt)){
  s.flash=.68;s.bolt=t+2.8+rnd()*3.2;play('thunder')
 }
 const speed=(353+53*progress+storm*21)*(s.chilli>t?1.22:1)
 const low=s.duck&&!!s.floor
 s.crouch+=((low?1:0)-s.crouch)*(1-Math.exp(-24*h))
 if(s.axis&&!s.attached&&!s.recover)s.face=s.axis
 s.cam+=(s.x-s.cam)*(1-Math.exp(-12*h))
 function hunterExit(s){
  // If Pip leaves cover while the hunter is overhead, complete the fly-by.
  const bird=s.hunt
  if(bird.x>s.x-155&&!(bird.comeback>s.enemyTime)){
   bird.pass=bird.x-s.x;bird.comeback=s.enemyTime+1.43
  }
  s.hide=0
 }
 function damage(fall){
  if(s.immune>t&&!fall)return
  if(s.bubble&&!fall){
   s.bubble=false;s.immune=t+.85;play('pop');burst(s.x,s.y-67,'shine',9);return
  }
  s.damageTaken++
  if(--s.lives<=0)return finish(false)
  s.since=t;s.immune=t+1.64;s.combo=0;s.bend=1
  play('ouch');burst(s.x,Math.min(763,s.y-64),'feather',12)
  if(!fall)return
  const next=s.ledges.find(p=>p.breakAt===Infinity&&p.end>s.x+135)||s.home
  s.recover={x:s.x,y:s.y,start:t,goal:Math.min(s.finish,Math.max(s.x+42,next.from+64)),p:next}
  s.attached=null;s.vy=0;s.attack=null;s.hunt.x=s.x-321
 }
 if(s.recover){
  const r=s.recover,k=clamp((t-r.start)/.626,0,1)
  s.x=r.x+(r.goal-r.x)*(k*k*(3-2*k))
  s.y=r.y+(floorY(r.p,t)-r.y)*k-391*sin(PI*k)
  s.hunt.x=s.x-320;s.hunt.y=s.y-160
  if(k>=1){s.floor=r.p;s.vx=s.axis*speed;s.recover=null;s.squeeze=1;play('land')}
  return
 }
 const before=s.y
 function jump(v){
  s.floor=null;s.vy=-v;s.coyote=0;s.buffer=0;s.glide=0;s.squeeze=-.82
  play(v>950?'spring':'jump')
 }
 if(s.buffer>0&&s.feather&&!s.floor&&!s.attached&&s.coyote<=0&&!s.usedFeather){
  s.feather=false;s.usedFeather=true
  jump(799);burst(s.x,s.y,'feather',10);play('feather')
 }
 if(s.buffer>0&&(s.floor||s.coyote>0)){
  // A jump pressed on a spring takes the stronger bounce.
  const spring=s.axis>=0&&s.floor?.kind==='spring'&&s.floor.end-s.x<180
  if(spring){s.floor.spring=t;s.vx=speed+254}
  else if(s.axis)s.vx=s.axis*speed
  const toVine=s.vines.some(a=>Math.abs(s.x-a.x)<480&&(a.x-s.x)*s.face>0)
  jump(spring?1116:toVine?885:855)
 }
 if(s.attached){
  const a=s.attached,d=s.facingSwing
  a.v+=(-1530*sin(a.a)/a.len-.066*a.v)*h
  a.a+=a.v*h
  s.x=a.x+sin(a.a)*a.len-d*handX;s.y=a.y+cos(a.a)*a.len+handY
  s.vx=cos(a.a)*a.v*a.len;s.vy=-sin(a.a)*a.v*a.len
  if((s.buffer>0&&d*a.a>-.07)||d*a.a>.705||t-a.grip>1.15){
   s.attached=null;s.buffer=0;s.vx=d*clamp(d*s.vx+119,485,671);a.lock=t+.55
   s.vy=clamp(s.vy-413,-826,-648);s.glide=0;s.squeeze=-.66
   a.free-=d*1.5;a.v*=.76;play('release');burst(s.x+d*52,s.y-handY,'leaf',5)
  }
 }else{
  const target=s.axis*speed*(low?.71:1)*(s.web>t?.48:1)
  const response=s.floor?(s.axis?20:28):s.vx*target<0?6.7:1.79
  // Releasing a key in the air keeps the takeoff momentum.
  if(s.floor||s.axis)s.vx+=(target-s.vx)*(1-Math.exp(-h*response))
  if(abs(s.vx)<1||(s.x<=34&&s.vx<0))s.vx=0
  s.x=clamp(s.x+h*s.vx,34,s.finish)
  if(!s.returned)for(const q of s.ledges)if(q.kind==='boss'&&!q.cleared){s.x=Math.min(s.x,q.end-245);break}
  if(s.floor){
   const p=s.floor
   if(p.kind==='fragile'){
    p.crack=(p.crack||0)+h
    if(p.crack>3.12){p.breakAt=t;play('crack');s.floor=null;s.coyote=.1}
   }
   if(p.kind==='boss'&&!p.cleared&&s.x>p.end-293){
    s.x=p.end-293;s.vx=0
   }
   const old=s.beat
   s.beat+=h*abs(s.vx)*.047
   if(Math.floor(s.beat/PI)!==Math.floor(old/PI))play('step')
   s.y=floorY(p,t)
   if(p.kind==='spring'&&s.vx>0&&s.x>=p.end-106){
    p.spring=t;s.vx=speed+254;jump(1120);burst(s.x,s.y,'shine',10)
   }else if(s.x>p.end+9||s.x<p.from-12){s.floor=null;s.coyote=.18;s.vy=0}
  }else{
   const flying=s.held&&s.vy>0&&s.glide<.395
   s.flutter+=(Number(flying)-s.flutter)*h*16
   if(flying)s.glide+=h
   s.vy=Math.min(flying?244:1185,s.vy+1780*h)
   s.y+=s.vy*h;s.coyote-=h
   for(const a of s.vines){
    const dir=s.face
    const dx=s.x+dir*handX-a.x,dy=s.y-handY-a.y
    // Test against the swinging stem itself. Grab at the hand's height
    // instead of teleporting the end of the plant to a nearby player.
    const radial=dx*sin(a.a)+dy*cos(a.a)
    const miss=dx*cos(a.a)-dy*sin(a.a)
    if(t<a.lock||abs(miss)>14||radial<90||radial>vineLength||s.vy< -485||dir*s.vx<80)continue
    a.grip=t;a.len=Math.hypot(dx,dy);a.a=Math.atan2(dx,dy)
    a.v=dir*clamp(dir*(s.vx*cos(a.a)-s.vy*sin(a.a))+123,531,700)/a.len
    s.facingSwing=dir
    s.attached=a;s.buffer=0;s.flutter=0;play('grab');break
   }
   if(!s.attached&&s.vy>=0)for(const p of s.ledges){
    if(Number.isFinite(p.breakAt)||s.x<p.from-23||s.x>p.end+6)continue
    const floor=floorY(p,t)
    if(before>floor+18||s.y<floor-1)continue
    p.v=clamp(s.vy*.253,79,263);s.y=floor;s.floor=p;s.vy=0;s.usedFeather=false
    s.squeeze=1;s.flutter=0
    if(!p.landed){p.landed=true;s.combo++;s.score+=10+Math.min(s.combo,10)}
    burst(s.x,floor,'leaf',5);play('land');break
   }
   if(s.y>894){damage(true);return}
  }
 }
 s.buffer=Math.max(0,s.buffer-h)
 for(const p of s.ledges){
  if(p.kind!=='nest'&&p.breakAt===Infinity&&s.floor&&s.floor.i>p.i+1){
   p.breakAt=t;burst(p.end,p.y,'wood',8);play('crack')
  }
 }
 const ground=s.floor
 if(ground){
  const gift=ground.power
  if(gift&&!gift.taken&&abs(s.x-gift.x)<77){
   gift.taken=true
   if(gift.kind==='chilli')s.chilli=t+3.9
   else s[gift.kind]=true
   tell(({bubble:'Bubble shield',feather:'Double jump ready',chilli:'Chilli rush!'})[gift.kind],1.06)
   burst(gift.x,s.y-92,'shine',7);play('power')
  }
 }
 for(const p of s.ledges){
  if(p.gem&&s.x>=p.gem-74&&s.x<=p.end){
   p.gem=0;s.diamonds++;s.score+=500;burst(s.x,s.y-65,'shine',14);tell('Diamond +500',1.12);play('power')
  }
 }
 const hiding=ground?.bush&&abs(s.x-ground.bush)<81&&s.duck
 if(hiding&&ground.cover===undefined){ground.cover=t+2.7;play('bush')}
 s.hidden=!!(hiding&&ground.cover>t)
 if(s.hidden){s.hide=t+.25;s.still=0}
 else if(s.hide>t){hunterExit(s)}
 for(const p of s.ledges){
  const o=p.trap
  if(!o||o.done||abs(o.x-s.x)>1190)continue
  const gap=o.x-s.x,height=floorY(p,t)-s.y
  if(o.kind==='coconut'){
   if(gap<283&&!o.fall){o.fall=t;play('rustle')}
   if(!o.fall)continue
   const dy=coconutHeight(t-o.fall)
   if(abs(gap)<50&&abs(dy-height-69)<76&&!o.hit){o.hit=true;damage(false)}
   if(dy<16){
    o.done=true;s.impact=t;play('thump');burst(o.x,p.y,'wood',12)
   }
  }else if(abs(gap)<67){
   const high=o.kind==='bees'||o.kind==='spider'
   if(!high&&height<100||high&&s.crouch<.64&&height<(o.kind==='bees'?231:211)){
    o.done=true
    if(o.kind==='web'){s.web=t+1.12;play('rustle');tell('Sticky web!',.9)}
    else damage(false)
   }
  }
  if(gap< -86&&!o.done&&o.kind!=='coconut'){o.done=true;s.relief=t+.48}
 }
 if(s.state!=='run')return
 const hunter=s.hunt,now=s.enemyTime
 const dt=h
 if(!s.attack&&!s.returned&&!(hunter.comeback>now)&&ground?.trigger&&s.x>=ground.trigger&&!ground.cleared&&!(ground.retry>now)){
  const boss=ground.kind==='boss'
  // Never stack an ambush with a forced jump. Vary both direction and timing.
  const front=s.lastBird==='crow'&&s.repeatBird>=2?false:s.lastBird==='dash'&&s.repeatBird>=2?true:s.roll()<.54
  const kind=boss?'dash':front?'crow':'dash'
  s.repeatBird=kind===s.lastBird?s.repeatBird+1:1
  s.lastBird=kind
  const warn=.64+s.roll()*.29
  s.attack={kind,boss,p:ground,fire:now+warn,y:ground.y-163,x:kind==='crow'?s.x+753:hunter.x}
  play(kind==='crow'?'crow':'alert')
 }
 const a=s.attack
 if(s.returned){
  hunter.x+=dt*488;hunter.y-=dt*529
 }else if((s.hidden||s.hide>t)&&!(hunter.comeback>now)){
  hunter.x+=dt*340;hunter.y+=(s.y-361-hunter.y)*dt*7
  if(hunter.x>s.x+224){hunter.pass=hunter.x-s.x;hunter.comeback=now+1.43}
 }else if(hunter.comeback>now){
  // Climb clear before circling back for another swoop.
  const f=1-(hunter.comeback-now)/1.43
  hunter.x=s.x+(hunter.pass||156)*(1-f)+163*sin(PI*f*2)-f*303
  hunter.y=s.y-174-287*sin(PI*f)
 }else if(!(a?.kind==='dash'&&now>=a.fire)){
  const distance=s.x-hunter.x
  const chase=clamp((distance-174)*2.72,storm?134:t<3?66:94,753)
  if(a?.kind==='dash'){
   // Stage the eyes above Pip's shoulder before the dive.
   // The hunter keeps flying if the player stops during the warning.
   const lineUp=(distance-211)*6.9+Math.max(s.vx,0)
   hunter.x+=h*clamp(lineUp,38,946)
   hunter.y+=(a.y-63-hunter.y)*(1-Math.exp(-h*6.4))
  }else{
   hunter.x+=dt*chase
   hunter.y+=(s.y-124+29*sin(t*3.14)-hunter.y)*(1-Math.exp(-h*5))
  }
  if(a?.kind!=='dash'&&distance<(storm?128:108)&&abs(s.y-76-hunter.y)<130){
   s.caught=true;s.lives=0;return finish(false)
  }
 }
 if(a){
  const dash=a.kind==='dash'
  if(now<a.fire){
   a.x=dash?hunter.x:Math.max(s.x+352,a.x-dt*305)
  }else{
   if(!a.fired){a.fired=true;play('rush')}
   a.x+=dt*(dash?1480:-892)
   if(dash){hunter.x=a.x;hunter.y+=(a.y-hunter.y)*Math.min(1,h*32)}
   const crossed=dash?a.x>=s.x-68:a.x<=s.x+68
   if(!a.hit&&crossed){
    a.hit=true
    a.dodged=(s.crouch>.62&&!!s.floor)||s.y<a.y-50||s.hidden
    if(!a.dodged)damage(false)
    else{s.relief=t+.58;s.score+=45;play('dodge')}
    if(a.boss&&!a.dodged)a.p.retry=now+1.49
   }
   if(a.hit&&(dash?a.x>(a.boss&&a.dodged?a.p.end-110:s.x+156):a.x<s.x-309)){
    if(dash){hunter.comeback=now+1.43;hunter.pass=a.x-s.x}
    if(a.boss&&a.dodged){
     s.hits++
     burst(a.x,a.y,'wood',24);play('crack')
     tell('Oak smashed! '+s.hits+'/3',1.1)
     if(s.hits===3){
      s.returned=true;s.count++;s.stolen=false;s.score+=450;s.returnAt=t
      burst(s.x,s.y-95,'shine',21);play('song');tell('Stolen note recovered!',1.6)
     }
    }
    a.p.cleared=!a.boss||!!a.dodged
    s.attack=null
   }
  }
 }
 if(s.state!=='run')return
 for(const o of s.notes){
  if(o.taken||abs(s.x-o.x)>90||abs(s.y-77-o.y)>123)continue
  o.taken=t;s.count++;s.score+=100;play('note',s.count);burst(o.x,o.y,'shine',11)
  if(!s.stolen&&!s.returned){
   s.stolen=true;s.count--;s.theft=t;s.source={x:o.x,y:o.y}
   tell('The owl stole a note!',1.53);play('theft')
  }else if(s.count===5&&!s.bonus){tell(s.lives<3?'5 notes! +1 heart':'5 notes! Find the stolen note',1.2);if(s.lives<3)s.lives++;s.bonus=true}
  else if(s.count>5)tell('Bonus +100',.61)
 }
 if(s.state==='run'&&s.x>=s.finish&&s.floor===s.home){
  s.x=s.finish
  if(s.count>=5&&s.returned)finish(true)
  else{s.missed=true;finish(false)}
 }
}

