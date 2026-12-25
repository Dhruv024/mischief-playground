import {colors,rad,lengthOf,clamp} from './machine'
const ink='#201d26',cream='#fffcf2',pink='#ff817e',yellow='#ffdc50',aqua='#82e3c3'
function shape(c,fill,width=3){
 if(fill){c.fillStyle=fill;c.fill()}
 if(width){c.lineWidth=width;c.strokeStyle=ink;c.stroke()}
}
function oval(c,x,y,r,fill,h=r,w=3){
 c.beginPath();c.ellipse(x,y,r,h,0,0,7);shape(c,fill,w)
}
function box(c,x,y,w,h,r,fill,stroke=3){
 c.beginPath();c.roundRect(x,y,w,h,r);shape(c,fill,stroke)
}
function line(c,coords,w=3,color=ink){
 c.beginPath();c.moveTo(coords[0],coords[1])
 for(let i=2;i<coords.length;i+=2)c.lineTo(coords[i],coords[i+1])
 c.strokeStyle=color;c.lineWidth=w;c.stroke()
}
function text(c,s,x,y,n=16,col=ink){
 c.fillStyle=col;c.textAlign='center';c.font='bold '+n+'px "Balsamiq Sans",sans-serif';c.fillText(s,x,y)
}
function star(c,x,y,r,fill=yellow){
 c.beginPath()
 for(let i=0;i<10;i++){
  const a=i*Math.PI/5-1.57,b=i%2?.51*r:r;c.lineTo(x+b*Math.cos(a),y+b*Math.sin(a))
 }
 c.closePath();shape(c,fill,2.5)
}
function face(c,t,scared=false,dizzy=false){
 for(const k of [-1,1]){
  if(dizzy){
   c.beginPath();for(let i=0;i<28;i++){const a=i*.44+t*6;c.lineTo(k*5+i*.11*Math.cos(a),-2+i*.11*Math.sin(a))}shape(c,null,1.35)
  }else if(t%3>.14)oval(c,k*5,-2,1.6,ink,2.8,0)
  else line(c,[k*5-2,-2,k*5+2,-2],1.7)
  oval(c,k*8,2,2.1,pink,1.25,0)
 }
 if(scared)oval(c,0,4,3,ink,4,0)
 else {c.beginPath();c.arc(0,1,3.6,.3,2.84);shape(c,null,1.8)}
}
export function orb(c,b,t,tick=0){
 c.save();c.translate(b.x,b.y)
 const squash=Math.max(0,(b.squish-tick)/16)*.27
 c.scale(1+squash,1-squash)
 c.rotate(Math.sin(b.roll)*.32)
 oval(c,0,0,14,b.metal?'#b5c3da':yellow)
 if(b.metal){line(c,[-11,-4,-5,-10],3,'white');line(c,[-10,0,-3,-8],1.6,'#fff')}
 else oval(c,-5,-9,3.6,'#fff6c7',1.5,0)
 face(c,t,Math.abs(b.v)>545,b.dizzy>tick);c.restore()
}
export function drawPart(c,p,t,run=0,icon=false){
 const [id,x,y,a,power]=p
 c.save();c.translate(x,y);c.rotate((a+(id===3?power*run*.5:0))*rad);const fill=colors[id]
 if(id<=4){
  const w=icon?53:lengthOf(p),h=w/2
  if(id===1||id===2){
   for(const s of [-1,1]){
    const b=s*(h-11)
    if(id===1)line(c,[b,3,b+s*6,15,b+s*1,15])
    else line(c,[b,-3,b-6,3,b+6,7,b-6,11,b+6,15,b,20],3)
   }
   if(id===2)box(c,-h,17,w,6,3,ink)
  }
  box(c,-h,-6,w,13,6,fill)
  if(id===4){for(let j=11;j<w-5;j+=17)box(c,j-h,0,6,9+3*Math.sin(j),3,fill,0)}
  if(id===0||id===3){
   for(let i=-h+11;i<h-6;i+=15)line(c,[i,4,i+5,-3],1.5,'#784624')
  }else line(c,[-h+7,-2,h-8,-2],2,cream)
  if(id===3){oval(c,0,0,10,cream);line(c,[-3,3,3,-3],2)}
 }else if(id===5){
  box(c,-18,-20,33,40,10,fill);line(c,[-8,-14,-8,14],3)
  c.save();c.rotate(t*5)
  for(let i=0;i<3;i++){c.rotate(Math.PI*2/3);oval(c,0,-10,6,cream,9,2)}
  oval(c,0,0,4,yellow,4,2);c.restore()
  const d=icon?22:24+(t*25%15)
  line(c,[d,0,d+14,0,d+9,-5,d+14,0,d+9,5],2.6)
  for(const j of [-1,1])line(c,[d-2,10*j,d+5,10*j],2,'#3699c2')
 }else if(id===6){
  c.beginPath();c.moveTo(18,-18);c.lineTo(-2,-18);c.bezierCurveTo(-31,-18,-31,18,-2,18);c.lineTo(18,18);c.lineTo(18,6);c.lineTo(-2,6);c.bezierCurveTo(-13,6,-13,-6,-2,-6);c.lineTo(18,-6);c.closePath();shape(c,fill)
  for(const j of [-12,12])box(c,10,j-6,9,12,2,cream,2)
  line(c,[25,-8,21,0,28,0,24,8],2)
 }else if(id===7||id===8){
  c.save();c.rotate(t*2);oval(c,0,0,23,fill);oval(c,0,0,16,ink)
  for(let i=0;i<3;i++){c.rotate(2.094);line(c,[19,-3,19,3],3,cream)}
  if(id===7){c.beginPath();for(let i=1;i<54;i++)c.lineTo(i*.26*Math.cos(i*.22),i*.26*Math.sin(i*.22));shape(c,null,1);c.strokeStyle=fill;c.stroke()}
  c.restore()
  if(id===8)line(c,[-7,0,8,0,2,-6,8,0,2,6],3,cream)
 }else if(id===9){
  box(c,-19,-19,38,38,10,yellow)
  line(c,[-7,10,-7,-10,-12,-4,-7,-10,-2,-4]);line(c,[7,-10,7,10,2,4,7,10,12,4])
 }else if(id===10){
  line(c,[3,-11,4,-21,13,-24])
  oval(c,0,1,18,'#38334d');oval(c,-7,-7,4,cream,2,0)
  star(c,15,-21,8+Math.sin(t*15)*2,pink);text(c,'!',2,10,20,cream)
 }else if(id===13){
  c.rotate(-.78);box(c,-22,-6,38,12,2,yellow);box(c,-24,-6,9,12,2,pink);line(c,[15,-6,25,0,15,6])
 }else{c.scale(1.38,1.38);orb(c,{x:0,y:0,metal:id===12,squish:0,roll:0},t)}
 c.restore()
}
export function render(c,w,opts,t){
 const {level:L}=w,{active,select,trace,aim,ghost}=opts
 c.clearRect(0,0,800,440);c.lineCap=c.lineJoin='round'
 if(L){
  const [gx,gy]=L.goal
  c.save();c.translate(gx,gy)
  oval(c,0,44,56,'#2119331c',5,0)
  box(c,-53,-2,106,39,12,'#66c6ad')
  oval(c,0,1,53,'#286453',9,2.7)
  oval(c,0,3,44,'#183f40',5,0)
  if(!active){c.translate(0,-25+4*Math.sin(t*3));line(c,[-7,-4,0,3,7,-4]);line(c,[0,-13,0,3])}
  c.restore()
  L.rings.forEach(([x,y],i)=>{
   c.save();c.globalAlpha=i<w.stars?.25:1;c.setLineDash([4,5]);oval(c,x,y,25,'#fffdec',25,2);c.setLineDash([])
   star(c,x,y,17+Math.sin(t*3+i),i<w.stars?aqua:yellow);text(c,i+1,x,y+4,12);c.restore()
  })
  if(!active){const [x,y]=L.start;line(c,[x,y+Math.sign(L.g)*20,x,y+Math.sign(L.g)*26],2);oval(c,x,y+Math.sign(L.g)*33,2,ink,2,0)}
 }
 for(const [x,y,when] of w.cracks){
  c.save();c.globalAlpha=clamp(1-(w.t-when)/260,0,1);c.translate(x,y)
  for(let i=0;i<7;i++){c.rotate(.91);line(c,[0,0,14,3,19,-3,36,1,45,-6],1.8)}
  c.restore()
 }
 if(trace?.length){c.save();c.setLineDash([3,8]);line(c,trace.flat(),3,'#957e64aa');c.restore()}
 if(ghost){c.save();c.translate(ghost[1],ghost[2]);c.rotate(ghost[3]*rad)
  const h=ghost[0]<5?lengthOf(ghost)/2+8:36
  c.setLineDash([4,5]);box(c,-h,-28,2*h,56,14,'#ffdb5540',2);c.restore()
  c.save();c.globalAlpha=.55+.13*Math.sin(t*4);drawPart(c,ghost,t);c.restore()}
 if(!active)for(let i=1;i<w.doors.length;i+=2){
  c.save();c.setLineDash([4,9]);line(c,[...w.doors[i-1].slice(1,3),...w.doors[i].slice(1,3)],2,'#519989');c.restore()
 }
 w.pieces.forEach((p,i)=>{
  if(p.dead||p[0]===11||p[0]===12)return
  if(!active&&i===select+(L?.fixed.length||0)&&select>=0){
   c.save();c.translate(p[1],p[2]);c.rotate(p[3]*rad)
   const h=p[0]<5?lengthOf(p)/2+8:36
   c.setLineDash([5,4]);box(c,-h,-29,h*2,58,14,'#ffda552a',1.6);c.restore()
  }
  drawPart(c,p,t,w.t)
  if(p[0]===8&&w.doors.length>2)text(c,String.fromCharCode(65+Math.floor(w.doors.indexOf(p)/2)%26),p[1],p[2]-26,15)
  if(!active&&L&&i<L.fixed.length)oval(c,p[1],p[2],4,cream,4,2)
 })
 for(const b of w.balls){
  if(active)b.trail.forEach(([x,y],i)=>oval(c,x,y,1+i*.7,'#ea94664a',1+i*.7,0))
  orb(c,b,t,w.t)
 }
 if(L){
  const [gx,gy]=L.goal
  const elapsed=w.catch?.hit?(w.t-w.catch.hit)/120:0
  const k=elapsed?Math.sin(elapsed*31)*Math.exp(-elapsed*8)*w.catch.force:0
  c.save();c.translate(gx,gy+39);c.scale(1+k*.12,1-k*.21);c.translate(0,-39)
  // Translucent glass and an opaque near lip sit in front of the caught ball.
  box(c,-51,4,102,35,9,'#97f4cf4a',2.5)
  box(c,-54,25,108,16,7,aqua)
  if(!w.catch){
   text(c,'GOAL',0,38,15)
   for(const x of [-38,38])star(c,x,33,6)
  }else{
   for(let i=-1;i<=1;i++)star(c,i*20,33,7)
  }
  box(c,-57,-3,114,10,5,'#b7f4d9')
  line(c,[-47,1,-22,1],2,'white');line(c,[44,13,44,19],3,'#fff')
  c.restore()
  if(elapsed>0&&elapsed<.62){
   const p=elapsed/.62
   for(let i=0;i<12;i++){
    const side=i%2?1:-1
    c.save();c.globalAlpha=1-p*p
    c.translate(gx+side*(15+(35+i*4)*p),gy-4-(60+i%4*16)*4*p*(1-p)+24*p)
    c.rotate(side*p*5)
    if(i%3)box(c,-3,-5,6,10,2,i%2?pink:aqua,1.5)
    else star(c,0,0,8)
    c.restore()
   }
  }
 }
 if(opts.preview){c.save();c.globalAlpha=.72;drawPart(c,opts.preview,t);c.restore()}
 if(aim){c.save();c.setLineDash([4,6]);line(c,aim,3);c.restore()}
 for(const e of w.effects){
  let k=(t-e.t)/.6
  if(k>=1)continue
  c.save();c.globalAlpha=clamp(1.6-1.6*k,0,1);c.translate(e.x,e.y)
  for(let i=0;i<7;i++){
   const a=i*.898,d=14+35*k
   oval(c,d*Math.cos(a),d*Math.sin(a)+9*k,3,i%2?pink:yellow,3,1)
  }
  if(e.s!=='Pop!'){c.rotate(-.15);text(c,e.s,0,-18-k*28,21)}
  c.restore()
 }
}
// The moving title illustration uses the same drawing primitives as the playable pieces.
export function cover(c,t){
 c.clearRect(0,0,360,285);c.lineCap=c.lineJoin='round'
 oval(c,173,258,142,'#2321241a',9,0)
 const k=(t*.47)%1
 c.setLineDash([4,9]);c.beginPath();c.moveTo(68,210);c.bezierCurveTo(120,1,222,10,286,198);shape(c,null,2);c.setLineDash([])
 drawPart(c,[1,68,221,9,2],t);drawPart(c,[3,182,193,0,2],t,t*46)
 drawPart(c,[5,292,218,-100,2],t)
 c.save();c.translate(68+k*218,200-605*k*(1-k));c.scale(2.45,2.45)
 orb(c,{x:0,y:0,v:0,roll:k*7,squish:0},t);c.restore()
 star(c,57,68+5*Math.sin(t*3),14);star(c,268,54,19,pink)
 line(c,[310,101,310,123,310,112,300,112,320,112]);line(c,[29,135,43,135,36,135,36,127,36,143])
}
