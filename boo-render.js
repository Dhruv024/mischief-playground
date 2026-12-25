import house from './boo-0.webp'
import mirror from './boo-1.webp'
import hunter from './boo-2.webp'
import cast from './boo-3.webp'
import {ghostModel} from './boo-ghost'
import {height,clamp,near,targets} from './boo-game'

const PI=Math.PI,tau=2*PI,{sin,cos}=Math,ink='#18111e',cream='#fff0cd',mint='#8ffff0',gold='#ffcb23'
const lamps=[[[900,313],[375,543],[1247,697],[1565,330]],[[621,140],[774,371]],[[221,669],[1212,87],[1007,815],[1530,444]]]
const panes=[[[114,226,78,202],[258,575,118,120],[1075,577,195,118]],[[393,249,392,343]],[[930,76,292,148]]]
const load=url=>new Promise((resolve,reject)=>{const img=new Image();img.onload=()=>resolve(img);img.onerror=()=>reject(new Error('The attic artwork did not load.'));img.src=url})
function atlas(image){
 const scratch=document.createElement('canvas');scratch.width=256;scratch.height=268
 const ctx=scratch.getContext('2d',{willReadFrequently:true}),edges=[0,268,526,780,1024]
 return Array.from({length:24},(_,i)=>{
  const row=Math.floor(i/6),h=edges[row+1]-edges[row]
  ctx.clearRect(0,0,256,268)
  ctx.drawImage(image,256*(i%6),edges[row],256,h,0,0,256,h)
  const rgba=ctx.getImageData(0,0,256,h).data
  let l=256,r=0,t=h,b=0
  for(let y=0;y<h;y++)for(let x=0;x<256;x++)if(rgba[(y*256+x)*4+3]>105){
   l=Math.min(l,x);r=Math.max(r,x);t=Math.min(t,y);b=Math.max(b,y)
  }
  const cell=document.createElement('canvas');cell.width=r-l+5;cell.height=b-t+5
  cell.getContext('2d').drawImage(scratch,2-l,2-t)
  return cell
 })
}
export async function paintAttic(screen){
 const [a,b,c,d]=await Promise.all([house,mirror,hunter,cast].map(load))
 const bg=[a,b,c],people=atlas(d)
 let model
 try{model=ghostModel()}catch{}
 const ctx=screen.getContext('2d',{alpha:false})
 const C=ctx
 C.lineJoin='round';C.lineCap='round'
 let t=0,s,h,focus,lit,shift=0,drift=0,zoom=1,menu=false
 const shake=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1
 function fill(f,b,w=3){
  if(f){C.fillStyle=f;C.fill()}
  if(b){C.lineWidth=w;C.strokeStyle=b;C.stroke()}
 }
 function ellipse(x,y,rx,ry,f,b,w){C.beginPath();C.ellipse(x,y,rx,ry,0,0,tau);fill(f,b,w)}
 function box(x,y,w,h,r,f,b,sw){C.beginPath();C.roundRect(x,y,w,h,r);fill(f,b,sw)}
 function path(d,f,b,w){const p=new Path2D(d);if(f){C.fillStyle=f;C.fill(p)}if(b){C.lineWidth=w;C.strokeStyle=b;C.stroke(p)}}
 function at(x,y,fn,a=0,scale=1){C.save();C.translate(x,y);C.rotate(a);C.scale(scale,scale);fn();C.restore()}
 function label(str,x,y,size,col=cream,edge=0){
  C.font='bold '+size+'px "Balsamiq Sans", "Comic Sans MS", sans-serif';C.textAlign='center';C.textBaseline='middle'
  if(edge){C.lineWidth=edge;C.strokeStyle=ink;C.strokeText(str,x,y)}
  C.fillStyle=col;C.fillText(str,x,y)
 }
 function glow(x,y,r,color,opacity=1){
  const g=C.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,color);g.addColorStop(1,color+'00')
  C.save();C.globalCompositeOperation='screen';C.globalAlpha*=opacity
  C.fillStyle=g;C.fillRect(x-r,y-r,r*2,r*2);C.restore()
 }
 function star(x,y,z,color=cream){at(x,y,()=>path('M0 -1 Q.12 -.12 .75 0 Q.11 .09 0 1 Q-.12 .12 -.75 0 Q-.1 -.12 0 -1',color),0,z)}
 function spark(x,y,ang,sz){
  at(x,y,()=>{
   C.shadowBlur=13;C.shadowColor='#32ffdf'
   path('M0 0 C-9 -20 24 -32 5 -46 Q-17 -61 4 -79 C-8 -60 24 -61 18 -35 Q14 -22 0 0','#9bffe1')
  },ang,sz)
 }
 function trails(x,y,dir,sz){
  at(x,y,()=>{
   C.scale(dir,1)
   for(let k=0;k<3;k++){
    C.beginPath();const off=k*1.86
    for(let j=0;j<=28;j++){
     const u=j/28,wave=sin(t*6-u*11+off)
     C.lineTo(-49-u*(90+23*cos(off+t*3)),k*27-32+u*(wave*18+15))
    }
    C.shadowBlur=11;C.shadowColor='#45ffe0';fill(null,'#9bffe8',4-k)
   }
  },0,sz)
 }
 // Guest billboards and their shadows sit at different depths along the sight line.
 function project(x,y,z=0){const f=1250/(1250-z);return [x+shift*(f-1),y+drift*(f-1)]}
 function room(){
  C.drawImage(bg[s.room],0,0,1600,900)
  const flash=s.flash>0?(s.flash>.49?.62:s.flash>.38?.09:s.flash*1.6):0
  for(const [x,y,w,q] of panes[s.room]){
   C.save()
   C.beginPath()
   if(s.room===1)C.ellipse(x,y,w/2,q/2,-.15,0,tau)
   else C.rect(x-w/2,y-q/2,w,q)
   C.clip();C.beginPath()
   for(let i=0;i<47;i++){
    const yy=(i*33.175+t*470)%(q+48)-q*.5-24,xx=((i*39.39+2700-yy*.18)%(w+12))-w*.5
    C.moveTo(x+xx,y+yy);C.lineTo(x+xx-4,y+yy+20)
   }
   fill(null,'#c0deff5c',1.75)
   if(flash&&shake){C.globalAlpha=Math.min(1,flash*1.3);path('M'+x+' '+(y-q/2)+' l-26 68 18 -7 -45 65 29 -10 -20 59',null,'#e7faff',5)}
   C.restore()
   glow(x,y,w*1.1,'#72beff',.08+flash*.68*shake)
  }
  if(s.room===0){
   C.save();C.globalAlpha=.3;C.fillStyle='#e7faff'
   for(let i=0;i<13;i++)C.fillRect(1313+(i*29)%53,608+((i*7+t*122)%44),4+12*sin(i)**2,2)
   C.restore()
  }
  if(s.room!==0){
   const [x,y]=s.room===1?[1476,211]:[1369,182]
   at(x,y,()=>{path('M0 0 V84',null,'#5a3426',5);ellipse(0,84,10,13,'#ffc75b',ink,3)},sin(3*t)*.21)
  }
  if(s.dark){
   C.fillStyle='rgba(4,7,45,'+Math.min(.63,s.dark*1.22)+')';C.fillRect(-40,-40,1680,980)
  }else for(const [x,y] of lamps[s.room]){
   const flick=.045*sin(11*t+x)+.04*cos(18*t+y)
   glow(x,y,143+98*flick,'#ff9546',.38+flick);glow(x,y,44,'#ffdd8a',.54+flick)
  }
  if(flash&&shake){C.fillStyle='rgba(167,199,255,'+flash*.38+')';C.fillRect(-30,-30,1660,960)}
  for(let i=0;i<62;i++){
   const x=(i*361.83+26*sin(i+1.24*t)+t*9)%1610,y=909-((i*81.68+t*(8+i%13))%922)
   C.globalAlpha=.13+.43*sin(t+i)**2
   ellipse(x,y,i%3+1,i%3+1,i%5?'#fff0c9':mint)
  }
  C.globalAlpha=1
 }
 function mirrorGuest(){
  const p=s.people[0];if(!p)return
  C.save();C.beginPath();C.ellipse(1228,326,75,189,.037,0,tau);C.clip()
  const haunted=t-s.props[3].at<2.4||p.shock||menu
  const img=people[p.id*2+(haunted?0:1)]
  const size=350,w=img.width/img.height*size
  C.globalAlpha=haunted?.86:.51
  C.translate(1232+(1030-p.x)*.095,576+sin(t*2)*4);C.scale(-1,1)
  C.drawImage(img,-w*.5,-size,w,size)
  C.fillStyle='#9fbeff45';C.fillRect(-128,-520,256,560)
  path('M-101 -108 L92 -396 M-107 -63 L90 -348',null,'#bdd9ff80',5)
  C.restore()
  if(haunted)for(let i=0;i<7;i++)spark(1228+96*sin(i*1.01),322+206*cos(i*1.01),PI-i*1.01,.64+.22*sin(t*6+i))
  if(p.x>830&&p.x<1290&&!p.escape&&!p.shock){
   C.save();C.globalAlpha=.4;glow(p.x,p.y,200,'#ffd875');C.restore()
  }
 }
 // The mirror visitor swings a small brass torch. A projected ellipse aims the light at the floor.
 function brass(p,x,y,size,walk){
  if(s.dark||menu||p.escape)return
  const side=p.dir
  at(x+size*side*(p.shock?-.2:.138),y-size*(p.shock?.43:.42),()=>{
   C.scale(side,1)
   const a=.67+.13*cos(3*t)+.03*walk+(p.shock?-.21:0)
   const reach=Math.min(725,Math.max(160,(p.y-y+size*.42)/Math.sin(a)))
   at(0,0,()=>{
    const light=C.createLinearGradient(0,0,reach,0)
    light.addColorStop(0,'#fff9c5ec');light.addColorStop(.5,'#ffcb5e78');light.addColorStop(1,'#ffae3218')
    C.beginPath();C.moveTo(16,-12);C.lineTo(reach-17,-reach*.184);C.quadraticCurveTo(reach+76,0,reach-17,reach*.184);C.lineTo(16,12);C.closePath();fill(light)
    for(let i=1;i<42;i++){
     const d=(i*23+t*12)%reach
     ellipse(d,d*.14*sin(i*23),1.65,1.65,'#fff6b0b0')
    }
    at(reach-15,0,()=>{ellipse(0,0,98,26,'#ffcd6685');glow(0,0,125,'#ffc346',.29)},-a)
    box(-13,-10,29,20,4,'#a56730',ink,3)
    path('M8 -11L24 -17V17L8 11Z','#f3b955',ink,3)
    ellipse(26,0,8,17,'#fffbc2',ink,3);glow(28,0,38,'#ffdb75',.8)
   },a)
  })
 }
 function atticCat(){
  const age=t-(s.cat??-10),jump=age<2?sin(age*PI/2):0
  const x=1172+jump*201,y=542-65*jump
  const alert=jump||Math.hypot(h.x-x,h.y-y)<242
  ellipse(x,y,65,13,'#120c2999')
  at(x,y-9*Math.abs(sin(10*age))*jump,()=>{
   at(42,-28,()=>path('M0 0 Q44 -20 32 -53 Q27 -77 39 -76 Q57 -73 53 -42 Q51 -3 6 14Z','#1b1426',ink,3),sin(4*t)*.35)
   path('M-35 -33 Q-8 -78 31 -53 Q55 -41 48 -21 L49 2 H34 L27 -19 Q1 -11 -13 -16 L-22 0 H-40 L-32 -24Z','#21172f',ink,4)
   at(-32,-42+sin(t*2.4)*3,()=>{
    path('M-25 -1 L-33 -28 L-9 -16 Q-4 -19 9 -16 L33 -29 L24 -1 Q31 23 0 23 Q-32 23 -25 -1Z','#21182f',ink,4)
    for(const x of [-11,11]){ellipse(x,0,7,t%4>3.8?1:7,gold);ellipse(x-1,0,2,5,ink)}
    if(alert){ellipse(0,12,6,6,'#fc7994');label('!',-21,-50,38,gold,5)}
    else ellipse(0,9,3,2,'#f88ba4')
   },-.16)
  },0,.94)
 }
 function littleSecrets(){
  if(s.room===2){
   for(const f of s.fx)if(f.type==='step'){
    at(f.x,f.y,()=>{
     C.globalAlpha=.48*(1-(t-f.at)/f.life)
     const y=f.side?9:-9
     ellipse(0,y,9,6,'#160e1c');ellipse(-13,y,4,5,'#160e1c')
    },f.angle)
   }
   atticCat()
   if(t-s.props[3].at<2.7){
    for(let i=0;i<4;i++)at(1128+i*51,183-57*(t-s.props[3].at)+sin(t*7+i)*15,()=>{
     box(-23,-18,46,36,4,'#d5ffe4','#4eb99a',2)
     for(let y=-10;y<12;y+=5)box(-14,y,28,2,1,'#529978')
     label('♪',0,0,32,ink)
    },.45*sin(i+t*4))
   }
  }
  if(s.room===1){
   const blink=t%7
   if(blink>2&&blink<6)for(const x of [1509,1541])at(x,609,()=>ellipse(0,0,10,5,gold),x===1509?.56:-.56)
  }
  if(s.room!==1){
   const wide=s.room===0,age=t-s.props[wide?0:1].at
   at(wide?512:442,wide?19:206,()=>{
    if(wide)path('M0 0V61',null,ink,2)
    at(0,wide?80:6+22*cos(t),()=>{
     path('M-17 20 L-26 63 H26 L17 20Z','#c33545',ink,3)
     path('M-14 29L13 52M-18 45L17 34',null,'#f6a85a',4)
     ellipse(0,0,28,29,'#25172d',ink,3)
     ellipse(0,8,19,17,'#ffdbbf',ink,2)
     path('M-22 1L-10 -12L14 -14L20 0Z','#25172d')
     for(const x of [-9,9])ellipse(x,8,3,5,age<2?'#fb242a':ink)
     path('M-4 17Q0 20 4 17',null,'#a32b4b',2)
     if(!wide)box(-36,30,72,38,4,'#875037',ink,3)
    },0,wide?.96:.9)
   },.13*sin(2.3*t)+(age<2?.45*sin(12*t):0))
  }
 }
 function furniture(){
  for(const [i,o] of s.props.entries()){
   const dt=t-o.at,r=clamp(1-dt/(s.free?.6:3.1),0,1),active=focus===o&&!r
   if(active||dt<1.22){
    glow(o.x,o.y,130,mint,.49)
    for(let k=0;k<4;k++){
     const a=k*PI*.5+.2*sin(3*t)
     spark(o.x+75*sin(a),o.y-72*cos(a),a,.58+.13*sin(4*t+k))
    }
    if(active&&!menu){
     const w=28+o.name.length*15
     const x=clamp(o.x,46+w/2,1554-w/2),y=o.y<260?o.y+105:o.y-109
     box(x-w/2,y-21,w,42,20,'#1c172eeb',mint,3);label(o.name,x,y+2,25,mint)
    }
   }else if(!r&&!menu){
    const y=o.y-26+sin(t*2+i)*7
    glow(o.x,y,25,mint,.44)
    star(o.x,y,9+sin(3*t+i)*3,mint)
   }
   if(r&&!menu){
    C.beginPath();C.arc(o.x,o.y,18,-PI/2,tau*r-PI/2);fill(null,'#fff5db',5)
   }
   if(dt>=0&&dt<1.4){
    const u=dt/1.4,j=sin(u*PI)
    at(o.x,o.y-65*j,()=>{
     if(o.kind==='notes'){
      for(let k=0;k<4;k++)label(k%2?'♫':'♪',k*60-100,-k*17-70*u+22*sin(t*9+k),55,mint,6)
     }else if(o.kind==='pan'){
      for(let k=0;k<2;k++)at(k*80-26,-34*k,()=>{path('M0 0L0 108',null,ink,17);ellipse(0,0,37,42,'#423947',ink,6);ellipse(0,0,29,32,'#292637','#807975',3)},dt*4+k*1.7)
     }else if(o.kind==='clock')label('TICK!',0,0,40,gold,8)
     else if(o.kind==='tv'){box(-42,-30,84,60,8,ink);for(const x of [-18,18])ellipse(x,0,7,15,'#ff645c')}
     else if(o.kind==='lid'||o.kind==='toy'){
      ellipse(0,0,54,30,'#0d091e')
      for(const x of [-19,19])at(x,0,()=>ellipse(0,0,12,6,gold),-Math.sign(x)*.47)
     }else if(o.kind==='horse'||o.kind==='lift'){
      for(let k=0;k<6;k++)star(81*cos(k+dt*4),53*sin(k+dt*4),21,mint)
     }
    },.13*sin(t*17),Math.max(.02,j))
   }
  }
 }
 function torch(g){
  if(s.dark)return
  at(g.x,g.y,()=>{
   const grad=C.createLinearGradient(0,0,438,0)
   grad.addColorStop(0,'#fffbc4e0');grad.addColorStop(.58,g.caught?'#ff73518c':'#ffda7180');grad.addColorStop(1,'#fae19912')
   C.beginPath();C.moveTo(0,0);C.arc(0,0,438,-.387,.387);C.closePath()
   fill(grad);glow(0,0,71,'#ffe68c',.68)
   for(let i=0;i<28;i++){const x=(i*53+t*23)%416;ellipse(x,x*.32*sin(i*47),2,2,'#fff8c59a')}
  },g.angle)
 }
 function guest(p){
  const guard=p===s.hunter
  const H=guard?192:height(s,p),z=s.room===1?p.y*.53:140+p.y*.16
  const [x,y]=project(guard?p.x-64*p.dir:p.x,guard?p.y+H*.53:p.y,z)
  const scared=!guard&&(p.shock>0||p.escape>0),pic=people[guard?22:p.id*2+Number(scared)]
  const walk=guard?sin(p.step):p.hold<=0||p.escape?sin(p.walk):0
  const lift=scared?Math.max(0,sin(Math.min(PI,(t-p.at)*6.7)))*H*.22:0
  const size=(menu?H*1.26:H)*(p.escape?Math.min(1,p.escape*2.5):1)
  const w=size*pic.width/pic.height
  const Y=y-lift-Math.abs(walk)*7+sin(t*2.4+x)*2
  ellipse(x,y,size*.32,size*.061,'#0b082979')
  at(x,Y,()=>{
   C.scale(p.dir,1)
   C.drawImage(pic,-w/2,-size,w,size)
  },walk*.048+(scared?.04*sin(32*t):.006*sin(t+x)))
  if(s.room===1)brass(p,x,Y,size,walk)
  if(guard){
   at(p.x,p.y,()=>{box(-33,-9,37,18,5,'#443651',ink,4);ellipse(-2,0,8,14,s.dark?'#98838a':'#fff3a9',ink,4)},p.angle)
   if(p.alert>0)label('!',x,y-H-30,66,'#ff6852',7)
   return
  }
  if(p.escape)return
  const selected=lit.includes(p)
  if(p.fear||selected||menu){
   const bw=clamp(size*.61,94,158),by=Math.max(142,Y-size-26)
   box(x-bw/2-3,by-3,bw+6,22,11,cream,ink,4)
   box(x-bw/2,by,bw,16,8,'#291d30')
   if(p.fear)box(x-bw/2,by,bw*p.fear/100,16,8,p.fear>72?'#ff4c25':'#ff982e')
   if(selected&&!p.shock)star(x+bw/2+19,by+8,13,mint)
   if(scared)at(x+bw/2+35,by,()=>label('!',0,0,size*.26,'#ff583a',8),.23)
  }
 }
 function flatBoo(x,y,size,dir){
  at(x,y,()=>{
   C.scale(dir,1)
   path('M-52 11Q-46 -59 4 -53Q47 -54 48 6Q68 57 39 42 Q23 55 5 43Q-17 61 -31 44Q-89 54 -52 11Z','#fffaf0',ink,3)
   for(const i of [-1,1]){ellipse(i*13+14,-14,12,17,'#fff',ink,2);ellipse(i*13+19,-14,5,8,ink)}
   ellipse(16,15,8,12,'#f78398',ink,3)
   ellipse(-18,12,10,12,'#fffaf0',ink,2)
  },0,size/100)
 }
 function ghost(){
  const [x,y0]=project(h.x,h.y,s.room===1?h.y*.59:330),y=y0+7*sin(t*3.12)
  const size=(menu?288:s.room===1?clamp(142+(h.y-270)*.32,149,296):s.room===2?154:151)*(1+.06*sin(h.scare*5))
  const a=size/150
  if(s.room!==0)ellipse(x,Math.min(883,y+size*.54),size*.39,size*.066,'#0c0b283c')
  glow(x,y,size*.83,h.hit?'#ff6056':mint,.54)
  trails(x,y,h.dir,a*(h.dash?1.6:.78))
  C.save()
  if(h.hit)C.globalAlpha=.45+.5*sin(t*19)**2
  const mesh=model?.draw(t,h,menu)
  if(mesh)C.drawImage(mesh,x-size*.714,y-size*.714,size*1.428,size*1.428)
  else flatBoo(x,y,size,h.dir)
  C.restore()
  if(!menu){
   at(x,Math.max(35,y-size*.62-14+5*sin(t*5)),()=>path('M-20 -11L20 -11L0 18Z',gold,ink,5))
   if(s.hunter?.caught>0){
    C.beginPath();C.arc(x,y,size*.63,-PI/2,s.hunter.caught*tau-PI/2);fill(null,'#ff5743',10)
    label('Dash!',x,y-128,42,'#ffb785',7)
   }
  }
 }
 function effects(){
  for(const f of s.fx){
   const u=(t-f.at)/f.life,q=1-u
   C.save();C.globalAlpha=Math.min(1,q*3)
   if(f.type==='wisp')glow(f.x,f.y,80*q,mint,.86)
   if(f.type==='target'){
    for(let k=0;k<3;k++){
     C.beginPath()
     for(let j=0;j<=20;j++){
      const v=j/20,amp=sin(v*PI)*25
      C.lineTo(f.fromX*(1-v)+f.x*v+amp*sin(j*.65+t*8+k*3),f.fromY*(1-v)+f.y*v+amp*cos(.46*j+k+t*8))
     }
     C.shadowBlur=9;C.shadowColor=mint;fill(null,mint,4*q)
    }
   }else if(f.type==='burst'){
    for(let i=0;i<9;i++)at(f.x+cos(i*.698)*(70+u*103),f.y+sin(i*.698)*(51+u*89),()=>path('M0 0L33 -9L32 9Z',i%2?gold:cream,ink,3),i*.698,q)
   }else if(f.type==='word'||f.type==='scream'){
    at(f.x,Math.max(68,f.y-67*u),()=>label(f.word||'BOO!',0,0,70,gold,12),-.16,1+.16*sin(PI*u))
    if(!f.word)ellipse(f.x,f.y,200*u,172*u,null,'#a1ffe5',9*q)
   }
   C.restore()
  }
 }
 function hud(){
  const timer=s.free?'∞':String(Math.floor(Math.ceil(s.left)/60)).padStart(2,'0')+':'+String(Math.ceil(s.left)%60).padStart(2,'0')
  box(24,21,216,72,39,cream,ink,7)
  C.save();C.beginPath();C.ellipse(78,54,39,36,0,0,tau);C.clip();C.drawImage(people[1],28,15,118,171);C.restore()
  label(s.free?String(s.score):s.score+'/'+s.goal,169,62,49,ink)
  box(686,20,225,70,38,cream,ink,7)
  box(706,10,23,11,5,cream,ink,5);ellipse(718,55,30,30,cream,ink,5)
  for(let i=0;i<12;i++)ellipse(718+22*sin(i*PI/6),55-22*cos(i*PI/6),1.8,1.8,ink)
  at(718,55,()=>path('M0 -17 L0 0 L-9 -4',null,ink,4),t*.6)
  label(timer,824,62,s.free?60:46,s.left<=15&&!s.free?'#d53a36':ink)
  if(s.hunter&&!s.free)for(let i=0;i<3;i++)at(51+i*48,125,()=>path('M0 16C-32 -5 -10 -25 0 -11 C10 -25 32 -5 0 16Z',i<s.lives?'#ff5e66':'#483145',ink,4))
  if(t<s.until&&s.tip){
   C.globalAlpha=clamp((s.until-t)*4,0,1)
   C.font='bold 29px "Balsamiq Sans",sans-serif'
   const w=Math.min(924,C.measureText(s.tip).width+68)
   const top=h.y>582&&h.x>340&&h.x<1260?110:815
   box(800-w/2,top,w,56,28,'#140e28dd','#fff2d58a',2)
   label(s.tip,800,top+31,29,'#fff2d5')
   C.globalAlpha=1
  }
 }
 function frame(state,preview=false){
  s=state;h=s.hero;t=s.time;menu=preview;focus=near(s);lit=targets(s,focus||h,focus)
  const k=screen.width/1600
  C.setTransform(k,0,0,k,0,0)
  C.lineJoin='round';C.lineCap='round'
  shift=menu?0:(800-h.x)*.029*shake
  drift=menu?0:(450-h.y)*.03*shake
  zoom=1.024+(h.scare*.029+s.rumble*.04)*shake
  if(!menu&&s.room===1){
   const forward=clamp((665-h.y)/439,0,1)
   zoom+=forward*.108*shake
   shift+=(800-h.x)*forward*.094*shake
   drift+=(450-h.y)*forward*.11*shake
  }
  const shakeX=sin(99*t)*s.rumble*17*shake
  C.save();C.translate(800+shift*.79+shakeX,450+drift*.6+shakeX*.57);C.scale(zoom,zoom);C.translate(-800,-450)
  room()
  if(s.room===1)mirrorGuest()
  littleSecrets();furniture()
  if(s.hunter)torch(s.hunter)
  const actors=[...s.people];if(s.hunter)actors.push(s.hunter)
  for(const p of actors.sort((u,v)=>u.y-v.y))guest(p)
  effects();ghost();C.restore()
  const edge=C.createRadialGradient(800,439,367,800,451,967)
  edge.addColorStop(0,'#0c061a00');edge.addColorStop(1,h.hit?'#ba344997':'#0c061a6b')
  C.fillStyle=edge;C.fillRect(0,0,1600,900)
  if(!preview)hud()
 }
 return {frame,dispose(){model?.dispose()}}
}
