import {clamp,hazardX,dolphinLeap,activeShot,cannonRadius} from './river'
const ink='#20202e',paper='#fffdf4',gold='#ffda55',coral='#ff674e',leaf='#68cf87'
const tau=Math.PI*2
function draw(c,f,w=3.3){
 if(f){c.fillStyle=f;c.fill()}
 if(w){c.strokeStyle=ink;c.lineWidth=w;c.stroke()}
}
const cache=new Map()
function path(c,d,f,w=3.3){
 if(!cache.has(d))cache.set(d,new Path2D(d))
 const p=cache.get(d)
 if(f){c.fillStyle=f;c.fill(p)}
 if(w){c.lineWidth=w;c.strokeStyle=ink;c.stroke(p)}
}
function oval(c,x,y,rx,ry,f,w=3.3){
 c.beginPath();c.ellipse(x,y,rx,ry,0,0,tau);draw(c,f,w)
}
function line(c,xy,color=ink,w=3){
 c.beginPath();c.moveTo(xy[0],xy[1])
 for(let i=2;i<xy.length;i+=2)c.lineTo(xy[i],xy[i+1])
 c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function at(c,x,y,k,r,paint){
 c.save();c.translate(x,y);c.rotate(r);c.scale(k,k);paint();c.restore()
}
function eyes(c,y,pupil=0){
 for(const x of [-11,11]){
  oval(c,x,y,7,9,paper,2.6);oval(c,x+pupil,y+1,3.8,5,ink,0)
  oval(c,x+pupil+1,y-1,1.5,1.5,paper,0)
 }
}
function hat(c){
 path(c,'M-33 4 Q-43 -15 -24 -11 Q-6 -45 17 -15 Q40 -22 34 4 Q7 -3 -33 4Z',ink)
 path(c,'M-31 -3 Q0 -10 32 -4',null,2)
 line(c,[-29,-3,-9,-6,12,-7,29,-5],gold,2.6)
 oval(c,-2,-16,7,6,paper,0);oval(c,-4,-16,1.5,2,ink,0);oval(c,1,-16,1.5,2,ink,0)
 line(c,[-6,-11,3,-9],paper,1.5)
}
function patch(c,t,panic,hit,steer=0,air=0){
 for(const side of [-1,1]){
  const phase=t*9.553+.89+side*.22*steer
  at(c,side*34,3,1,side*(.23+.48*Math.sin(phase)),()=>{
   c.scale(side,1)
   line(c,[-6,-11,17,26],ink,7);line(c,[-6,-11,17,26],'#ecad59',3.2)
   path(c,'M10 19Q9 25 22 41Q31 48 33 36L18 18Z','#db8843',2.5)
   line(c,[18,24,27,36],'#944721',1.6)
   oval(c,-6,-10,7,6,paper,2.4)
   if(!air&&Math.sin(phase)>.21){
    oval(c,28,38,15,4,paper,0)
    for(let i=0;i<4;i++)oval(c,29+i*3,31-9*Math.cos(phase+i*.7),2,4,paper,0)
   }
  })
 }
 path(c,'M-39 0 Q-42 44 -12 48 Q37 57 39 1Z','#ae5634')
 path(c,'M-35 25 Q2 38 36 25M-30 36Q5 48 28 36',null,2)
 oval(c,0,2,40,17,'#f3aa59')
 oval(c,0,1,33,12,'#693a2e',2.4)
 at(c,0,-18+Math.sin(6*t)*1.4,1,panic?.09*Math.sin(t*19):steer*.08,()=>{
  path(c,'M-23 16L-17 3H18L23 20Q-1 28 -23 16Z',coral)
  path(c,'M-24 -8L-25 -32L-8 -23Q1 -26 10 -22L25 -32L24 -9C36 25 -33 23 -24 -8Z',paper)
  if(!hit){
   path(c,'M-24 -10Q-5 -12 23 -4',null,2.6)
   for(const d of [-1,1]){line(c,[16*d,3,30*d,1],ink,1.9);line(c,[17*d,6,27*d,9],ink,1.9)}
   at(c,0,-22,1,-.1,()=>hat(c))
   return
  }
  path(c,'M-26 -22L15 2M-22 -22L18 0',null,2.5)
  oval(c,10,-5,9,8,ink,2)
  if(hit)line(c,[-17,-9,-9,-4,-17,0])
  else if(t%3.4>.11){
   oval(c,-11,-5,7,panic?10:8,paper,2.5)
   oval(c,-11+steer*2,-5,4,5,ink,0);oval(c,-10+steer*2,-7,1.5,1.5,paper,0)
  }else line(c,[-16,-5,-6,-5])
  path(c,'M-3 1H3L0 4Z',ink,1)
  if(panic||hit)oval(c,0,9,4,5,ink,1)
  else path(c,'M-6 6Q-2 10 0 5Q4 10 7 6',null,2)
  for(const d of [-1,1]){line(c,[16*d,3,30*d,1],ink,1.9);line(c,[17*d,6,27*d,9],ink,1.9)}
  if(!hit)at(c,0,-22,1,-.1,()=>hat(c))
  if(panic)path(c,'M30 -16Q25 -7 32 -6Q39 -8 30 -16Z','#69d7ff',2)
 })
 path(c,'M-41 6Q0 20 41 6L38 17Q0 29 -38 17Z','#fcbe6c')
 for(const d of [-1,1])oval(c,23*d,10,7,5,paper,2.3)
 oval(c,0,31,9,9,gold,2.5);path(c,'M0 26V35M-5 31Q0 39 5 31',null,2)
}
function leaves(c,t){
 path(c,'M-6 14Q-15 -12 12 -34L20 -30Q-5 -8 5 19Z','#cc8b50')
 line(c,[-4,2,1,5,5,3],ink,2)
 at(c,14,-29,1,Math.sin(t)*.12,()=>{
  for(let i=0;i<6;i++)at(c,0,0,1,i*tau/6,()=>{
   path(c,'M0 1 Q13 -22 37 -6L24 -3L30 2Q9 -1 0 7Z',i%2?leaf:'#b3e56b',2.8)
  })
  oval(c,0,0,6,6,'#aa633b',2)
 })
}
function beach(c,h,f,t){
 for(let side=0;side<2;side++){
  c.save();if(side){c.translate(780,0);c.scale(-1,1)}
  for(const [n,col,width] of [[37,'#abefe2',0],[19,'#fff6d9',0],[11,'#ffe097',3],[-15,'#8fd67b',2.5]]){
   c.beginPath();c.moveTo(-20,-20)
   for(let y=-20;y<h+25;y+=5){
    const dy=y-f-side*350
    c.lineTo(55+n+14*Math.sin(dy*.013)+6*Math.cos(dy*.03)+Math.sin(dy*.09)*2,y)
   }
   c.lineTo(-20,h+20);draw(c,col,width)
  }
  for(let i=-1;i<h/166+1;i++){
   const y=i*166+(f+side*70)%166
   oval(c,47,y+24,6,4,'#dfad63',1.8);oval(c,57,y+19,2.6,2.3,'#dfad63',1.5)
   at(c,18,y,1.1,-.18,()=>leaves(c,t+y))
   oval(c,16,y+84,17,11,'#92a8bb',3);oval(c,34,y+90,11,8,'#bbcad3',2.5)
  }
  c.restore()
 }
}
function water(c,h,t,f){
 c.fillStyle='#68d5dd';c.fillRect(0,0,780,h)
 for(let j=0;j<6;j++){
  c.beginPath();c.moveTo(30,-10)
  for(let y=-10;y<h+20;y+=14)c.lineTo(120+j*110+25*Math.sin((y-f)*.017+j)+30*Math.cos((y-f)*.009),y)
  c.lineTo(30,h+30);draw(c,j%2?'#b5fbef24':'#0089bb11',0)
 }
 for(let j=0;j<82;j++){
  let x=80+j*163%623,y=(j*193+f*(1+j%3*.1))%(h+80)-40
  if(j%4===1)oval(c,x,y,3,4,'#c2fcf4',0)
  else if(j%4===0)line(c,[x,y,x+4,y+3,x+9,y,x+15,y+3,x+20,y],'#319ab894',2.4)
  else line(c,[x,y,x+2*Math.sin(t+j),y+10+j%13],j%2?'#fff9':'#37a6c369',2.6)
 }
 beach(c,h,f,t)
}
function hazard(c,id,t){
 oval(c,2,12,id===1?43:30,12,'#14758160',0)
 if(id===0){
  path(c,'M-30 7L-18 -17L-2 -25L18 -20L30 3L20 14L-20 15Z','#8492a8')
  path(c,'M-30 7L-5 1L3 -11L18 -20M-5 1L-1 13',null,2.3)
  line(c,[-17,-10,-13,-15,-4,-19],'#d8e8f7',4)
 }else if(id===1){
  path(c,'M-33 -13L-8 -13L-1 -26L9 -21L7 -12L34 -12V13H-32Q-46 1 -33 -13Z','#b56b41')
  oval(c,32,0,9,13,'#ffcf92');oval(c,32,0,4,6,'#cb8550',2)
  path(c,'M-28 -5H-11M-14 4L-1 3L11 6M7 -5H18',null,2.4)
 }else if(id===2){
  oval(c,0,0,34,25,'#3c9fc3',2);oval(c,0,0,15,10,'#244985',2)
  at(c,0,0,1,t*4,()=>{for(let i=0;i<3;i++){
   c.rotate(tau/3);c.beginPath();c.arc(4,0,20,0,1.7);c.strokeStyle='#eefcff';c.lineWidth=4;c.stroke()
  }})
 }else{
  path(c,'M-27 3Q-46 2 -44 -14Q-35 -8 -22 -13L-18 -20L-10 -14L-2 -18L3 -10Q30 -16 37 5Q25 19 -14 14Z','#7dce59')
  eyes(c,-10,2);path(c,'M6 6L10 17L15 6L21 15L25 5',paper,2)
  line(c,[3,6,32,4],ink,2.5);oval(c,24,-2,2,2,ink,0)
 }
 if(id!==2)line(c,[-27,15,-20,17,-10,15,-5,18],'white',3)
}
function shark(c,t){
 path(c,'M-26 28L-50 29L-31 4Q-27 -35 0 -43Q26 -38 32 4L49 30L26 25L17 44H-18Z','#7b9cc2')
 path(c,'M-22 14Q0 -4 22 14Q8 43 -22 14Z',paper)
 line(c,[-14,11,-8,19,0,10,7,20,13,11],ink,2)
 eyes(c,-11);path(c,'M-20 -23L-4 -15M19 -23L4 -15')
 for(let j=0;j<4;j++)oval(c,Math.cos(j*4)*46,Math.sin(t*9+j)*19,3,6,paper,0)
}
function octo(c,t){
 for(const d of [-1,1]){
  c.save();c.scale(d,1)
  at(c,60,22,1,.09*Math.cos(t*6),()=>{
   path(c,'M0 4Q84 33 102 -39Q116 -77 134 -55Q142 -42 126 -43C123 43 41 56 0 47Z','#cc86d5')
   for(let j=0;j<4;j++)oval(c,48+j*20,32-j*j*5,6,5,'#ffbfde',2)
  });c.restore()
 }
 oval(c,0,10,85,69,'#e09ee7',4)
 at(c,0,-13,2,0,()=>eyes(c,0))
 path(c,'M-47 -35L-10 -26M46 -35L10 -26',null,5)
 oval(c,0,19,16,14,'#f18aaa');oval(c,0,18,8,7,ink,0)
 for(let j=0;j<4;j++)oval(c,-56+j*36,49+Math.sin(t*7+j)*7,20,15,'#df94e6')
}
function treasure(c,t){
 oval(c,0,0,173,61,'#d6fff1',0);oval(c,0,-5,158,55,'#ffe5a3')
 for(const x of [-105,100])at(c,x,-21,1.2,.13,()=>leaves(c,t))
 path(c,'M-41 -2V-41Q-41 -58 -24 -58H30Q41 -58 41 -41V1Z','#cb7540')
 path(c,'M-44 -38H44V-28H-44ZM-32 -56H-23V-2H-32ZM22 -56H31V-2H22Z',gold)
 oval(c,0,-29,9,9,gold);oval(c,0,-29,3,4,ink,0)
 for(let j=0;j<7;j++)oval(c,(j*47)%125-55,5+j%3*5,7,4,gold,2)
}
function foam(c,t){
 for(const d of [-1,1])for(let i=0;i<14;i++){
  const p=(t*1.65+i/14)%1
  oval(c,d*(29+30*p+Math.sin(5*i)*6),11+p*98,7-5*p,9-6*p,'#e2fffdcd',0)
 }
}
function breaker(c,y,t){
 for(let j=2;j>=0;j--){
  c.beginPath();c.moveTo(71,y+18*j)
  for(let x=71;x<700;x+=44)c.quadraticCurveTo(x+22,y+44+j*14+Math.sin(x+t*7)*9,x+44,y+18*j)
  c.lineWidth=j===2?8:j===1?33:13;c.strokeStyle=['white','#2584b880','#e1fffe'][j];c.stroke()
 }
 for(let i=0;i<30;i++)oval(c,90+i*20,y+10*Math.cos(t*8+i),4,6,paper,0)
}
function attack(c,a,n,y,h,t){
 const dt=n-a.t, x=a.x+90, w=a.kraken?74:58
 if(dt>24)return
 if(dt<6){
  c.fillStyle='rgba(255,50,52,'+(.27+.11*Math.sin(t*16))+')'
  c.fillRect(x-w,y-45,2*w,h-y+45)
  if(dt<-3){
   oval(c,x,y-105+4*Math.sin(12*t),24,24,coral)
   line(c,[x,y-117,x,y-103],paper,7);oval(c,x,y-92,3.5,3.5,paper,0)
  }
 }
 if(dt< -22)return
 const top=dt<=0?y+(-dt/22)*(h-y+57):y-7*dt
 at(c,x,top,1,0,()=>{
  if(!a.kraken)shark(c,t)
  else{
   path(c,'M-39 510 Q-8 184 -46 69 C-86 -72 77 -78 53 0 C43 23 20 21 18 1 Q12 -5 23 32 Q68 171 37 510Z','#e696e6',5)
   for(let i=0;i<7;i++)oval(c,-21+i*6,6+32*i,11,9,'#ffc8e3',2.8)
  }
 })
}
export function cover(c,t){
 c.lineCap=c.lineJoin='round';water(c,630,t,t*49)

 at(c,561,504,1.6,-.15,()=>hazard(c,1,t))
 at(c,406,347+7*Math.sin(t*3),3.35,Math.sin(t*2)*.065,()=>{foam(c,t);patch(c,t,false,false,Math.sin(t*2))})
 at(c,585,136,1.85,Math.sin(t)*.12,()=>{
  path(c,'M0 -31L8 -8L34 0L9 7L0 33L-7 9L-29 0L-7 -7Z',gold)
 })
}
export function render(c,s,h){
 const n=s.frame,t=n/30,x=90+s.x/100,y=.643*h,dy=h*.013
 const hit=s.hit?n-s.hit:Infinity,win=s.end==='treasure'
 c.lineJoin=c.lineCap='round'
 water(c,h,t,n*dy)
 for(const a of s.waves)if(Math.abs(a-n)<62)breaker(c,y+(n-a)*dy,t)
 if(n>1735)at(c,390,y-91+(n-1800)*dy,1.25,0,()=>treasure(c,t))
 for(const o of s.rows){
  const age=n-o.t
  if(age<-60||age>32)continue
  const chase=o.id===3&&age>=-49
  const z=age-(o.id===3?8*clamp((-age-5)/11,0,1)*clamp((age+41)/25,0,1):0)
  at(c,90+hazardX(o,age),y+z*dy,1,Math.sin(t*(chase?17:3)+o.x)*.09,()=>hazard(c,o.id,t))
 }
 if(n>=1499&&n<1795){
  const u=clamp(Math.min((n-1499)/24,(1792-n)/26),0,1)
  const rise=u*u*(3-2*u)
  at(c,x,h-72+Math.cos(t*5)*3+161*(1-rise),.81,0,()=>octo(c,t))
 }
 const shot=activeShot(s)
 if(shot?.x!=null){
  const k=90+shot.x,age=n-shot.t,u=1+age/39
  if(age<4){
   c.fillStyle='#ff372980';c.fillRect(k-cannonRadius,y-49,cannonRadius*2,h-y+49)
   oval(c,k,y,65,43,null,3)
  }
  if(age<0){
   oval(c,k,y,64*(1-u),42*(1-u),null,2)
   at(c,k+(390+shot.side*366-k)*(1-u),y*u-138*Math.sin(Math.PI*u),.61+.45*u,0,()=>{
    oval(c,0,0,18,18,'#34344a')
    oval(c,-6,-7,5,3,paper,0)
    line(c,[0,-17,2,-24,11,-26],ink,4)
    oval(c,12,-26,5,5,gold,1)
   })
  }else at(c,k,y,1-age/13,0,()=>foam(c,t))
 }
 for(const a of s.swings)attack(c,a,n,y,h,t)
 oval(c,x,y+16,41,21,'#143e5860',0)
 if(!s.air)at(c,x,y,1,s.v/4200,()=>foam(c,t))
 at(c,x,y+Math.sin(6*t)*2-s.air/100,1+s.air/46000,s.v/4600+(hit<13?Math.sin(hit)*.23:0),()=>{
  if(n<s.immune&&hit>13&&n%8<3)c.globalAlpha=.53
  patch(c,t,s.swings.some(a=>Math.abs(n-a.t)<45)||s.air>0,hit<23,s.v/1260,s.air)
 })
 const leap=dolphinLeap(s,n)
 if(leap&&leap.elapsed<39){
  const u=leap.elapsed/39,d=leap.sign
  at(c,x+d*158*(2*u-1),y+66-851*u*(1-u),1,d*(2*u-1)*1.16,()=>{
   c.scale(d,1)
   path(c,'M-37 0L-51 -13L-53 12L-37 5Q-19 21 18 11Q50 7 39 2L28 0Q24 -19 -3 -14L-22 -20L-17 -9Z','#59bce8',2.5)
   oval(c,15,-4,3,3,ink,0)
   path(c,'M14 2Q22 8 27 3',null,1.7)
  })
 }
 if(hit<23){
  at(c,x+hit*4,y-40-18*hit+.68*hit*hit,1-hit/33,.35*hit,()=>hat(c))
  for(let j=0;j<8;j++){
   const r=43+hit*3,a=j*tau/8
   oval(c,x+Math.cos(a)*r,y+Math.sin(a)*r,7-hit/4,7-hit/4,gold,1.7)
  }
 }
}

