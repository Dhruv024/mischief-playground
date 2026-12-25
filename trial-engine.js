import Matter from 'matter-js'
export const levels=[
 {name:'Easy',numbers:10,stretch:20,interval:20,maps:['0123','0321']},
 {name:'Medium',numbers:15,stretch:4,interval:15,maps:['2301','3012','0123','1230']},
 {name:'Hard',numbers:20,stretch:1,interval:10,maps:['2301','2031','1320','3210','1032']}
]
export function run(canvas,id,finish,tone,showTimer=()=>false,level=levels[2],playTime={now:()=>performance.now(),at:t=>t}){
const c=canvas.getContext('2d'),pi=Math.PI,black='#17151a',red='#ff795c',green='#8ada94',gold='#ffda52',blue='#92d6ff',pink='#ff9fc1',white='#fff',colors=[red,green,gold,blue,pink]
c.scale(2,2);c.lineWidth=2.4;c.lineCap='round';c.lineJoin='round'
let now=playTime.now(),last=now,t=0,dt=0,stop=false,raf,x=200,y=160,held=false,score=0,deadline=0,ready=0,phase=0,step=0,target=0,press=()=>{},release=()=>{},move=()=>{},draw=()=>{},key=''
const R=Math.random,r=n=>Math.floor(R()*n),arr=(n,f)=>Array.from({length:n},(_,j)=>f(j)),shuffle=a=>{for(let i=a.length-1;i;i--){let j=r(i+1);[a[i],a[j]]=[a[j],a[i]]}return a}
const dist=(a,b)=>Math.hypot(a-x,b-y),clamp=(v,l,h)=>Math.max(l,Math.min(h,v))
function done(ok,msg){if(stop)return;stop=true;finish(ok,msg)}
const fail=(s='So close! Try again.')=>done(false,s),win=()=>done(true,''),tick=n=>{tone(score%4);if(++score>=n)win()}
function box(a,b,w,h,col,rad=9){c.beginPath();c.roundRect(a,b,w,h,rad);c.fillStyle=col;c.fill();c.strokeStyle=black;c.stroke()}
function line(a,b,u,v,col=black,width=2.5){c.beginPath();c.moveTo(a,b);c.lineTo(u,v);c.strokeStyle=col;c.lineWidth=width;c.stroke();c.lineWidth=2.4}
function dot(a,b,z,col=white,stroke=true){c.beginPath();c.arc(a,b,z,0,pi*2);c.fillStyle=col;c.fill();if(stroke){c.strokeStyle=black;c.stroke()}}
function text(s,a,b,z=18,col=black){c.fillStyle=col;c.font='700 '+z+'px "Balsamiq Sans", sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(s,a,b)}
function face(a,b,z,col,odd=false){dot(a,b,z,col);for(let d of [-1,1])dot(a+d*z*.32,b-z*.2,z*.11,black,false)
 c.beginPath();c.moveTo(a-z*.39,b+z*(odd?.49:.18));c.quadraticCurveTo(a,b+z*(odd?-.2:.85),a+z*.39,b+z*(odd?.49:.18));c.strokeStyle=black;c.stroke()}
function hud(s,time=deadline){text(s,200,19,16);if(time){if(t>=time)fail('Time’s up!');line(8,37,8+384*Math.max(0,1-t/time),37,red,4)}}
const grid=(n,cols,w,h,top=48)=>arr(n,j=>[200+(j%cols-(cols-1)/2)*w,top+(Math.floor(j/cols)+.5)*h])
const near=(a,z)=>a.findIndex(([u,v])=>dist(u,v)<=z)
if(id===0){
 deadline=20;let a=200,b=145,u=90,v=80
 draw=()=>{hud('Catch me!   '+score+' / 12');let d=Math.max(1,dist(a,b));if(d<105){u+=(a-x)/d*dt*1200;v+=(b-y)/d*dt*1200}
 let m=Math.max(1,Math.hypot(u,v)/(200+score*13));u/=m;v/=m;a+=u*dt;b+=v*dt;if(a<25||a>375)u*=-1;if(b<69||b>295)v*=-1;a=clamp(a,25,375);b=clamp(b,69,295)
 face(a,b,22,'#edb462');for(let k=0;k<6;k++)dot(a+16*Math.cos(k),b+16*Math.sin(k),2.6,'#673918',false)}
 press=()=>{if(dist(a,b)<24){tick(12);a=50+r(300);b=85+r(190);u=r(400)-200;v=180}}
}
if(id===1){
 ready=1+R()*2;let go=0,msg='Wait…'
 draw=()=>{if(t>=ready&&!go){go=playTime.now();tone(3)}
 box(7,7,386,306,go?green:pink,18);face(200,122,50,white,!go);text(go?'TAP!':msg,200,208,30);text(score+' / 5',200,263)}
 press=()=>{if(!go)return fail('Too soon!');let ms=playTime.now()-go;if(ms>=200)return fail(Math.round(ms)+' ms · Aim under 200');tick(5);msg=Math.floor(ms)+' ms · Wait…';go=0;ready=t+1+R()*2}
}
if(id===2||id===6||id===10){
 const N=id===2?12:id===6?16:level.numbers,cols=id===10?5:4,points=grid(N,cols,350/cols,260/(N/cols)),order=shuffle(arr(N,j=>j)),start=id===2?3:id===6?10:6,missing=shuffle([...order]).slice(0,3),found=[]
 if(id===2||id===6)shuffle(points);deadline=start+(id===10?24:30)
 let revealUntil=start,reviewTime=0,resetRound=false
 draw=()=>{let study=t<revealUntil
 if(id===6){
  const remaining=study?revealUntil-t:deadline+reviewTime-t
  text(study?(resetRound?"Wrong spot! Restart · ":score?"Correct! Study · ":"Memorise · ")+Math.ceil(remaining):"Find sticker "+(order[score]+1),200,19,16)
  line(8,37,8+384*clamp(remaining/(study?(score?5:10):30),0,1),37,study?green:red,4)
  if(!study&&remaining<=0)return fail("Time’s up!")
 }else
 hud(id===10&&t>=start&&t<start+7?'Study what’s left · '+Math.ceil(start+7-t):study?'Memorise · '+Math.ceil(start-t):id===10?'Which numbers vanished? '+score+'/3':id===2?'Hit dot '+(score+1):'Find sticker '+(order[score]+1))
 if(id===2&&study)points.slice(1).forEach(([a,b],j)=>{let [u,v]=points[j];line(u,v,a,b,'#d1b28c');const q=Math.atan2(b-v,a-u);for(let d of [-.45,.45])line((a+u)/2,(b+v)/2,(a+u)/2-10*Math.cos(q+d),(b+v)/2-10*Math.sin(q+d),'#a66c48')})
 if(id===2&& !study)canvas.style.cursor='none'
 points.forEach(([a,b],j)=>{
 
 if(id===2&&!study&&j>=score)return
 let num=id===10?order[j]:j
 if(id===10&&!study&&missing.includes(num))return
 dot(a,b,id===10?24:25,study||id!==6?colors[num%5]:white)
 if(id===6&&study){line(a-5,b+15,a+4,b+15,black,1.5);line(a+4,b+15,a+15,b+7,black,1.5)}
 text(id===6&&!study&&!found.includes(j)?'?':num+1,a,b,16)
 })
 if(id===10&&t>=start+7){box(5,39,390,276,'#fff9ef');points.forEach(([a,b],j)=>{dot(a,b,24,found.includes(j)?green:white);text(j+1,a,b,15)})}
 }
 press=()=>{if(t<revealUntil+(id===10?7:0))return;let k=near(points,29);if(k<0)return
 if(id===6){
  if(k!==order[score]){
   score=0;found.length=0;shuffle(points);shuffle(order);resetRound=true
   revealUntil=t+start;deadline=revealUntil+30;reviewTime=0
   return
  }
  found.push(k);tick(N)
  if(score<N){resetRound=false;revealUntil=t+5;reviewTime+=5}
  return
 }
 if(found.includes(k))return
 if(id===10?!missing.includes(k):id===2?k!==score:k!==order[score])return fail('Wrong spot · '+score+' correct')
 found.push(k);tick(id===10?3:N)}
}
if(id===3){
 const clock=s=>s<=9?s:9+(s-9)/level.stretch
 draw=()=>{box(9,10,382,300,gold);text(showTimer()||t<3?clock(t).toFixed(2):'??.??',200,120,68);text('Tap to stop at 10.00',200,222,23);if(t>9+level.stretch+3)fail('Too late!')}
 press=()=>{let n=clock((playTime.now()-now)/1000).toFixed(2);if(n==='10.00')win();else fail(n+' s · '+(n<10?'Too early':'Too late'))}
}
if(id===4){
 let spots=grid(12,4,89,86);target=r(12);deadline=25
 draw=()=>{hud('Green only · '+score+' / 40');spots.forEach(([a,b],j)=>face(a,b,30+Math.sin(t*7+j)*2,j===target?green:red,j!==target))}
 press=()=>{let j=near(spots,34);if(j===-1)return;if(j!==target)return fail('Red! '+score+' / 40');tick(40);target=(target+1+r(11))%12}
}
if(id===5){
 target=80+r(240)
 draw=()=>{hud('Stay in the stripe · '+score+' / 10');phase=200+171*Math.sin(t*(2+score*.33));box(18,110,364,100,white);box(target-10,110,20,100,gold,2);line(phase,95,phase,226,black,5);text('Tap anywhere',200,270)}
 press=()=>{if(Math.abs(phase-target)>10)return fail('Off by '+Math.ceil(Math.abs(phase-target)-10)+' px');tick(10);target=55+r(290)}
}
if(id===7){
 const seq=arr(15,()=>r(4)),pads=grid(4,2,146,125);step=-1;let light=-1
 draw=()=>{let j=Math.floor(t/.52);if(j!==step&&j<15){step=j;tone(seq[j])}
 hud(j<15?'Pip plays · '+(j+1)+' / 15':'Your turn · '+score+' / 15')
 pads.forEach(([a,b],k)=>{let hit=j<15?seq[j]===k&&t%.52<.36:light===k&&t<ready;box(a-63,b-48,126,96,hit?black:colors[k]);text(['Do','Mi','Sol','Ti'][k],a,b,24,hit?white:black)})}
 press=()=>{if(t<7.8)return;let k=near(pads,67);if(k<0)return;if(k!==seq[score])return fail('Missed note '+(score+1));tone(k);light=k;ready=t+.22;if(++score===15)win()}
}
if(id===8){
 target=r(150);deadline=12;const points=grid(150,15,26,26)
 const xy=j=>[points[j][0]+Math.sin(t*3+j)*3,points[j][1]+Math.cos(t*2+j)*3]
 draw=()=>{hud('Find the frown · one guess');points.forEach((_,j)=>face(...xy(j),10,colors[j%5],j===target))}
 press=()=>dist(...xy(target))<=13?win():fail('That one was smiling!')
}
if(id===9){
 const pts=grid(4,4,94,82,195),arrows=['↑','→','↓','←'];target=r(4);ready=1.2
 draw=()=>{hud('Pick the opposite · '+score+' / 25');text(arrows[target],200,115,94);line(42,180,42+316*Math.max(0,ready-t),180,red,5);pts.forEach(([a,b],j)=>{box(a-39,b-34,78,68,colors[j]);text(arrows[j],a,b,34)});if(t>ready)fail('Too slow!')}
 press=()=>{if(near(pts,46)!==(target+2)%4)return fail('Wrong direction!');tick(25);target=(target+1+r(3))%4;ready=t+1}
}
if(id===11){
 const pts=grid(12,4,96,88),edges=[]
 for(let j=0;j<12;j++){if(j%4<3)edges.push([j,j+1]);if(j<8)edges.push([j,j+4])}
 edges.splice(edges.findIndex(([a,b])=>a===1&&b===2),1)
 edges.splice(edges.findIndex(([a,b])=>a===9&&b===10),1)
 const used=[];step=-1;deadline=32
 draw=()=>{hud('One stroke · '+used.length+' / 15');edges.forEach(([a,b],j)=>line(...pts[a],...pts[b],used.includes(j)?red:black,used.includes(j)?6:2));if(step>=0)line(...pts[step],x,y,red);pts.forEach(([a,b],j)=>dot(a,b,14,j===step?gold:white))}
 press=()=>{const next=near(pts,24);if(step>=0&&next!==step)return fail('Start again from the last dot.');step=next}
 move=()=>{if(!held||step<0)return;let k=near(pts,21);if(k<0||k===step)return;let j=edges.findIndex(e=>e.includes(step)&&e.includes(k));if(j<0||used.includes(j))return fail('You crossed the line!');used.push(j);step=k;tick(15)}
 release=()=>{if(step>=0)fail('Pencil lifted!')}
}

if(id===12){
 let drops=[],a=200
 draw=()=>{if(t>=60)return win();let floor=305-t*1.8
 hud('Stay dry · '+Math.ceil(60-t)+'s');a+=clamp(x-a,-dt*480,dt*480)
 if(t>=ready){drops.push([25+r(350),-8,125+t*1.8+r(48)]);ready=t+.46-t*.004}
 box(-5,floor,410,130,black)
 drops=drops.filter(o=>o[1]<floor);for(let o of drops){o[1]+=dt*o[2];dot(o[0],o[1],10,black);if(Math.hypot(a-o[0],floor-16-o[1])<24)fail('Splashed at '+Math.floor(t)+'s')}
 face(a,floor-16,15,gold)}
}
if(id===13){
 const center=178, duration=35
 let a=center,g=1,speed=148,elapsed=0,anchor=0,started=null,flips=0
 const gap=seconds=>106-66*Math.min(1,seconds/duration)
 function advance(ms){
   if(started===null||stop)return
   const next=clamp((ms-started)/1000,elapsed,duration)
   const seconds=next-elapsed
   // Integrate between input events, including multiple reversals in one frame.
   const accel=Math.min(seconds,(260-speed)/420)
   a+=g*(speed*accel+210*accel*accel+260*(seconds-accel))
   speed+=420*accel
   elapsed=next
   if(Math.abs(a-center)+13>=gap(elapsed))return fail('Hit the wall at '+elapsed.toFixed(1)+'s')
   if(elapsed>=duration)win()
 }
 function turn(dir,ms){
   advance(ms)
   if(stop||dir===g)return
   g=dir;speed=148;flips++
 }
 press=e=>{
   const ms=playTime.at(e.timeStamp)
   if(started===null)started=ms
   anchor=y;turn(-g,ms)
 }
 move=e=>{
   if(!held||Math.abs(y-anchor)<2)return
   turn(y>anchor?1:-1,playTime.at(e.timeStamp));anchor=y
 }
 draw=()=>{
   advance(playTime.now())
   const half=gap(elapsed)
   hud('Gravity '+(g>0?'↓':'↑')+'   ·   '+(duration-elapsed).toFixed(1)+'s   ·   '+flips+' flips')
   for(const dir of [-1,1]){
     let edge=center+dir*half
     c.fillStyle='#242237';c.fillRect(0,edge,400,dir===1?320-edge:38-edge)
     line(0,edge,400,edge,red,3)
     for(let j=0;j<14;j++){
       let u=32*j-(elapsed*160)%32
       line(u,edge+dir*7,u+7,edge+dir*14,'#817da1',2)
     }
   }
   for(let j=0;j<11;j++){let u=j*40-elapsed*170%40;line(u,center,u+8,center,'#c9bc9d',2)}
   face(75,a,13,gold)
   if(started===null)text('Tap to launch',234,center-28,22)
 }
}
if(id===17){
 let a=168,v=0,hoops=[]
 draw=()=>{
 hud('Hoops · '+score+' / 40')
 if(t<.8){face(75,a,14,gold);text('Get ready…',225,160);return}
 v=clamp(v+dt*(held?-630:400),-235,235);a+=v*dt
 if(a<49||a>308)return fail('Off the page!')
 if(t>=ready){hoops.push({x:422,y:106+r(135),p:R()*6});ready=t+1.04}
 for(let h of hoops){h.x-=165*dt;let b=h.y+26*Math.sin(t*3+h.p)
 line(h.x,40,h.x,b-51,black,4);line(h.x,b+51,h.x,320,black,4)
 c.beginPath();c.ellipse(h.x,b,12,51,0,0,2*pi);c.strokeStyle=red;c.lineWidth=5;c.stroke();c.lineWidth=2.4
 if(Math.abs(h.x-75)<11&&Math.abs(b-a)>41)return fail('Clipped hoop '+(score+1))
 if(h.x<64&&!h.pass){h.pass=true;tick(40)}}
 hoops=hoops.filter(h=>h.x>0)
 line(56,a-11,91,a);line(91,a,56,a+11);line(56,a+11,66,a);line(66,a,56,a-11);line(66,a,91,a)
 }
}
if(id===14){
 deadline=35;ready=1.25;let alert=false
 draw=()=>{if(t>=ready){alert=!alert;ready=t+(alert?.55+R()*1.2:1.05+R()*1.25)}
 hud('Quietly… '+score+' / 15');for(let d of [-1,1]){c.beginPath();c.moveTo(200+68*d,102);c.lineTo(200+85*d,51);c.lineTo(200+40*d,78);c.fillStyle=white;c.fill();c.strokeStyle=black;c.stroke()}dot(200,132,81,white);for(let j of [-1,1]){let a=200+30*j;line(a-14,91,a+12,97);if(alert)dot(a,122,10,black);else line(a-10,122,a+10,122)}
 line(186,133,200,140);line(200,140,214,133);text(alert?'Hey!':ready-t<.35?'…?':'Zzz',200,160,22)
 if(t>=phase){box(124,236,152,60,gold);text('Take snack',200,266)}}
 press=()=>{if(t<phase||y<236||y>296||Math.abs(x-200)>76)return;if(alert)return fail('Bruno woke up!');tick(15);phase=t+.78}
}
if(id===15||id===20){
 const W=19,H=11,m=20,path=new Set([0]),stack=[0],dirs=[-W,1,W,-1],arrows=['↑','→','↓','←']
 while(stack.length){let a=stack.at(-1),b=shuffle([...dirs]).find(d=>{let k=a+2*d;return k>=0&&k<W*H&&Math.abs(k%W-a%W)<=2&&!path.has(k)})
 if(!b){stack.pop();continue}path.add(a+b);path.add(a+2*b);stack.push(a+2*b)}
 let pos=0;deadline=id===15?60:50
 const pts=grid(4,4,88,50,264)
 draw=()=>{const round=Math.floor(t/level.interval)
 const map=id===15?'0123':level.maps[round%level.maps.length]
 const next=(round+1)*level.interval
 hud(id===15?'Boo’s torch · '+Math.ceil(60-t)+'s':'Escape · '+Math.ceil(50-t)+'s   /   '+(next<deadline?'Switch in '+Math.ceil(next-t)+'s':'Final controls'))
 let d=key?['ArrowUp','ArrowRight','ArrowDown','ArrowLeft'].indexOf(key):held?near(pts,42):-1
 if(d!==-1&&t>=ready){let k=pos+dirs[map[d]];if(path.has(k)&&Math.abs(k%W-pos%W)<=1)pos=k;ready=t+.125}
 if(pos===W*H-1)return win()
 box(8,39,384,222,'#242036',4)
 path.forEach(j=>{let a=j%W,b=Math.floor(j/W)
 if(id===15&&Math.hypot(a-pos%W,b-Math.floor(pos/W))>2.65)return
 c.fillStyle=j===W*H-1?gold:white;c.fillRect(10+a*m,40+b*m,m,m)})
 face(20+pos%W*m,50+Math.floor(pos/W)*m,9,pink)
 pts.forEach(([a,b],j)=>{box(a-36,b-21,72,42,colors[j]);text(id===15?arrows[j]:arrows[j]+' : '+arrows[map[j]],a,b,id===15?23:19)})}
 press=()=>ready=0
}
if(id===16){
 const {Engine,Bodies,Composite}=Matter,engine=Engine.create(),blocks=[]
 Composite.add(engine.world,Bodies.rectangle(200,330,180,40,{isStatic:true}))
 let top=310,cam=0,span=90
 const arm=()=>200+114*Math.sin(t*(1.9+blocks.length*.044))
 press=()=>{if(t<ready||blocks.length>=25)return
 let b=Bodies.rectangle(arm(),70-cam,span,22,{friction:1,chamfer:{radius:3}})
 blocks.push(b);Composite.add(engine.world,b);span=65+r(38);ready=t+1.1}
 draw=()=>{Engine.update(engine,Math.min(16.6,dt*1000));hud('Balance · '+blocks.length+' / 25')
 top=Math.min(310,...blocks.filter(b=>b.speed<1).map(b=>b.position.y-11));cam+=((Math.max(0,210-top))-cam)*Math.min(1,dt*7)
 c.save();c.beginPath();c.rect(0,39,400,281);c.clip();box(110,310+cam,180,30,black)
 blocks.forEach((b,j)=>{let {x,y}=b.position;if(y>337||x<0||x>400||Math.abs(b.angle)>.85)fail('Timber! '+j+' blocks')
 c.save();c.translate(x,y+cam);c.rotate(b.angle);
 c.beginPath();b.vertices.forEach((v,k)=>{let dx=v.x-x,dy=v.y-y;c.lineTo(dx*Math.cos(b.angle)+dy*Math.sin(b.angle),dy*Math.cos(b.angle)-dx*Math.sin(b.angle))});c.closePath();c.fillStyle=colors[j%5];c.fill();c.strokeStyle=black;c.stroke();text('• ᴗ •',0,0,12);c.restore()})
 if(t>=ready&&blocks.length<25)box(arm()-span/2,59,span,22,colors[blocks.length%5])
 c.restore();if(blocks.length===25&&t>ready+1&&blocks.every(b=>b.speed<.5))win()}
}
if(id===18){
 let clues=[];deadline=60
 function round(){
 target=1+r(6);let ops=['>','<','=','≠','even','odd']
 for(;;){let a=arr(6,j=>{let op=ops[r(6)],v=1+r(6);return {label:['Bruno','Pip','Morel','Juno','Boo','Patch'][j]+'   '+op+(op.length===1?' '+v:''),test:k=>op==='>'?k>v:op==='<'?k<v:op==='='?k===v:op==='≠'?k!==v:op==='even'?k%2===0:k%2===1}})
 let matches=arr(6,j=>j+1).filter(n=>a.filter(q=>q.test(n)).length===2)
 if(matches.length===1&&matches[0]===target){clues=a;break}}
 }
 round();let pts=grid(6,6,62,56,246)
 draw=()=>{hud('Exactly two true clues · '+score+' / 5');clues.forEach((q,j)=>{let a=12+j%2*192,b=55+Math.floor(j/2)*60;box(a,b,181,48,colors[j%5]);text(q.label,a+90,b+24,16)})
 pts.forEach(([a,b],j)=>{dot(a,b,23);text(j+1,a,b)})}
 press=()=>{let k=near(pts,27);if(k<0)return;if(k+1!==target)return fail('It was '+target+'!');tick(5);round()}
}
if(id===19){
 press=()=>{if(!ready)ready=playTime.now()||.001}
 release=()=>playTime.now()-ready>=20000?win():fail('Released too soon!')
 draw=()=>{if(!ready){text('Press and hold here',200,160,26);return}
 let ms=playTime.now()-ready,j=Math.floor(ms/3000);if(ms>=20000)return win()
 box(8,8,384,304,colors[Math.abs(j)%5]);face(200,107,55,white,j%2===0);text(['Let go now!','You won! Release!','Tap twice to save','Oops. Try again!','Just kidding…'][Math.abs(j)%5],200,219,25)}
}
if(id===21){
 let a=200,b=200,v=0,sx=200,sy=40,sum=0,opt=[],answers=0,until=5
 function question(){let f=10+r(50),g=10+r(50);sum=f+g;phase=f+' + '+g;opt=shuffle([sum,sum-1-r(4),sum+1+r(4)])}
 question();const pts=grid(3,3,118,50,260)
 draw=()=>{if(t>=40){if(score>=8&&answers>=8)win();else fail('Need 8 stars and 8 sums!');return}
 if(t>=until)return fail('Missed a sum!')
 hud('★ '+score+'/8    '+phase+' = ?    '+Math.ceil(40-t)+'s')
 a+=clamp(x-a,-280*dt,280*dt);v+=((a-b)*2.1+Math.sin(t*3)*80)*dt;v*=Math.exp(-dt*2.6);b+=v*dt
 if(Math.abs(a-b)>87)return fail('Lost the ball!')
 box(a-87,218,174,12,blue);face(b,201,16,pink)
 sy+=dt*75;text('★',sx,sy,32,'#eb9213')
 if(sy>211){if(Math.abs(sx-a)<91)score++;sy=42;sx=64+r(272)}
 pts.forEach(([u,z],j)=>{box(u-50,z-22,100,44,colors[j]);text(opt[j],u,z)})}
 press=()=>{let k=near(pts,52);if(k<0)return;if(opt[k]!==sum)return fail('Check your maths!');answers++;until=t+5;question()}
}
if(id===22){
 deadline=24;let opts=[],pts=grid(12,4,94,74,88)
 function round(){opts=shuffle(arr(12,j=>j));target=r(12)}
 round()
 function flag(a,b,j){line(a-14,b-20,a-14,b+20);box(a-14,b-20,43,29,colors[j%4],3);text(['★','♥','✦'][Math.floor(j/4)],a+7,b-6)}
 draw=()=>{hud('Match the flag · '+score+' / 12');flag(194,65,target)
 pts.forEach(([a,b],j)=>{flag(a,b,opts[j]);text(j%3===0?'FINISH':'HERE!',a,b+23,11)})}
 press=()=>{let k=near(pts,36);if(k<0)return;if(opts[k]!==target)return fail('Decoy!');tick(12);round()}
}
if(id===23){
 let balls=arr(3,j=>({a:70+j*130,b:72+j*40,u:78+j*19,v:-100-j*80,g:306+j*47}))
 draw=()=>{hud('Keep them up · '+Math.ceil(45-t)+'s');if(t>=45)return win()
 balls.forEach((o,j)=>{o.a+=dt*o.u;o.b+=dt*(o.v+=dt*o.g)
 if(o.a<25||o.a>375)o.u*=-1;if(o.b<59){o.b=59;o.v=Math.abs(o.v)*.6}
 if(o.b>297)fail('Dropped one at '+Math.floor(t)+'s')
 face(o.a,o.b,23,colors[j],o.b>224)})}
 press=()=>{let o=balls.filter(o=>dist(o.a,o.b)<34).sort((a,b)=>b.b-a.b)[0];if(o){o.v=-Math.sqrt(2*o.g*Math.max(20,o.b-66));tone(1)}}
}
function update(e){let rect=canvas.getBoundingClientRect();x=(e.clientX-rect.left)*400/rect.width;y=(e.clientY-rect.top)*320/rect.height}
function down(e){if(playTime.paused)return;if(deadline&&playTime.now()-now>deadline*1000)return fail("Time’s up!");if(stop||!e.isPrimary||e.button!==0)return;update(e);held=true;canvas.setPointerCapture(e.pointerId);press(e)}
function up(e){if(!e.isPrimary||stop)return;held=false;if(playTime.paused){if(id===19){ready=0;}return}release()}
function drag(e){if(playTime.paused)return;if(!e.isPrimary||stop)return;if(id===13&&held){for(const sample of e.getCoalescedEvents?.()||[]){update(sample);move(sample)}}update(e);move(e)}
function keys(e){if(playTime.paused)return;if([15,20].includes(id)&&e.key.startsWith('Arrow')){e.preventDefault();key=e.type==='keydown'?e.key:''}}
function loop(stamp){
 const n=playTime.at(stamp)
 if(playTime.paused){key='';raf=requestAnimationFrame(loop);return}
 if(stop)return
 dt=Math.max(0,Math.min(.035,(n-last)/1000));last=n;t=Math.max(0,(n-now)/1000)
 c.clearRect(0,0,400,320);draw()
 if(!stop)raf=requestAnimationFrame(loop)
}
function hide(){if(!playTime.paused&&document.hidden)fail('Paused outside the game. Retry!')}
canvas.onpointerdown=down;canvas.onpointermove=drag;canvas.onpointerup=canvas.onpointercancel=up
document.addEventListener('visibilitychange',hide);window.addEventListener('keydown',keys);window.addEventListener('keyup',keys)
raf=requestAnimationFrame(loop)
return()=>{stop=true;cancelAnimationFrame(raf);document.removeEventListener('visibilitychange',hide);window.removeEventListener('keydown',keys);window.removeEventListener('keyup',keys)}
}

