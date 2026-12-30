// The characters are jointed, with separate eyes, lids, brows, beaks,
// wing bones, primary feathers and legs. Positions here are local to the torso.
const {sin,cos,PI}=Math
const ink='#1e110e',milk='#fff8e9'
export function kit(c,sheet){
 const paths=new Map()
 function draw(p,f,w=4,k=ink){
  if(typeof p==='string'){
   if(!paths.has(p))paths.set(p,new Path2D(p))
   p=paths.get(p)
  }
  if(f){c.fillStyle=f;c.fill(p)}
  if(w){c.strokeStyle=k;c.lineWidth=w;c.stroke(p)}
 }
 function oval(x,y,a,b,f,w=4,k=ink,r=0){
  const p=new Path2D();p.ellipse(x,y,Math.max(.01,a),Math.max(.01,b),r,0,2*PI);draw(p,f,w,k)
 }
 function line(x,y,u,v,k,w){c.beginPath();c.moveTo(x,y);c.lineTo(u,v);c.strokeStyle=k;c.lineWidth=w;c.stroke()}
 function at(x,y,a,k,l,fn){
  c.save();c.translate(x,y);if(a)c.rotate(a);c.scale(k,l);fn();c.restore()
 }
 // Cache immutable texture regions once. Animation uses their own pivots.
 function tile(x,y,w,h,path){
  const sprite=document.createElement('canvas')
  sprite.width=w;sprite.height=h
  const g=sprite.getContext('2d')
  g.translate(-x,-y);g.clip(new Path2D(path));g.drawImage(sheet,0,0)
  return sprite
 }
 function color(x,y,h,top,low){
  const g=c.createLinearGradient(x,y,x,y+h);g.addColorStop(0,top);g.addColorStop(1,low);return g
 }
 return {draw,oval,line,at,tile,color,c}
}
export function cast(api){
 const {draw,oval,line,at,tile,color,c}=api
 const owlWing=tile(35,441,146,151,'M174 536L153 579Q126 592 82 573L85 569Q51 563 60 548Q32 533 42 505L55 508Q35 470 48 465L64 471Q57 446 74 442Q87 441 101 465L154 515Z')
 function paw(x,y){
  at(x,y,0,1,1,()=>{
   draw('M-13 -4Q-9 -25 7 -17Q23 -11 14 10Q7 23 -5 15Q-21 13 -13 -4Z',milk,4.2)
   draw('M-11 -5Q-6 -12 2 -8M-11 4Q-8 -1 1 2',null,2.7)
  })
 }
 function pip(x,y,t,pose){
  const {velocity:vy,swing,run,blink,beat,flap,squash,hurt,win}=pose
  const gems=pose.gems||0
  const low=pose.crouch||0,idle=pose.ground&&!run&&!win
  if(pose.fear&&!swing)x+=sin(t*57)*2.45
  const bob=run?Math.abs(sin(beat))*6:cos(t*5)*1.8
  const angle=run?.094+.036*sin(beat*2):swing?.076*sin(t*5):win?-.12:Math.max(-.24,Math.min(.31,vy*.000328))
  const yy=y-73-bob+squash*6+low*30
  // Silk trails behind Pip. Two independent tails follow the shoulders.
  if(gems>=10)at(x-28,yy+17-low*8,angle*.45,1,1,()=>{
   const breeze=t*(run?14:6)
   for(const i of [1,0]){
    const h=14+i*12+sin(breeze+i)*7,reach=(run||swing?109:78)-i*15
    const edge=new Path2D()
    edge.moveTo(0,-6)
    edge.bezierCurveTo(-38,3,-55,-h,-reach,-h+11)
    edge.lineTo(-reach+11,-h+17)
    edge.lineTo(-reach+1,-h+27)
    edge.bezierCurveTo(-60,-h+14,-44,22,0,11)
    draw(edge,i?'#aa2857':'#ff5157',3.7)
    c.save();c.clip(edge)
    line(-reach+20,-h+3,-reach+23,-h+34,'#ffdf63',5)
    line(-reach+27,-h+5,-reach+30,-h+31,milk,2)
    c.restore()
   }
  })
  if(swing){
   const grip=pose.grip
   const elbowX=x+41+12*cos(t*5),elbowY=yy-2
   for(const [col,w] of [[ink,21],[milk,13]]){
    const p=new Path2D();p.moveTo(x+38,yy+7);p.quadraticCurveTo(elbowX,elbowY,grip.x,grip.y);draw(p,null,w,col)
   }
  }else at(x+46,yy+1,low>.55?.22:idle?.72:run?.8*sin(beat):.4+.71*sin(flap),1,1,()=>{
   draw('M-10 -9Q38 -46 42 -32Q51 -25 35 -13Q47 -9 26 3Q39 9 10 15L-7 7Z','#f5e7ce',4.4)
  })
  for(const d of [-1,1]){
   const stride=run?sin(beat)*d:0
   const xx=x+12*d,dx=run?stride*33:swing?(d===1?66:-22):d*21+sin(flap)*6-14
   const fy=idle?y-5:run?y-3-18*Math.max(0,d*cos(beat)):y+(d>0?-32:0)+6*sin(t*8+d)
   const footX=xx+(idle?d*5:dx*(1-low*.46))
   const leg=new Path2D()
   leg.moveTo(xx,yy+41-22*low)
   leg.quadraticCurveTo(idle?xx:xx+.62*dx+11,run?yy+66-30*low:idle?fy-12:fy+(d<0?6:-10),footX,fy)
   if(gems<8)leg.lineTo(footX+(pose.ground?13:d>0?8:-3),fy+(pose.ground?-1:-14*d))
   draw(leg,null,7.8,'#100e0e')
   if(gems>=8)at(footX,fy-4,idle?0:run?-.28*stride:.38*d,.94,1,()=>{
    draw('M-11 5L-10 -10Q-5 -5 4 -10L10 -4Q23 -5 21 7L-10 8Z',color(0,-7,15,'#95f7ff','#1295cd'),3.4)
    draw('M-11 3Q2 5 21 2L22 8Q6 11 -11 9Z','#fff4c8',3)
    draw('M-8 -6L-18 -10Q-15 -1 -6 0L0 -4Z','#ffd340',2.3)
    line(4,-5,2,-1,milk,2.7);line(9,-4,7,0,milk,2.7)
   })
  }
  at(x,yy,angle*(1-.67*low)+.024*low,1+squash*.102+.12*low,1-squash*.117-.343*low,()=>{
   draw('M-53 26C-65 -7 -37 -49 -9 -55C23 -65 60 -42 62 -13C70 26 38 58 -6 59C-31 59 -48 47 -53 26Z',color(0,-20,80,'#fff9ec','#f3dcc6'),5.6,'#0f1115')
   // The brim follows the skull. Only the tip bends in the wind.
   at(-25,-47,-.04-.035*low+.026*sin(beat),1,1,()=>{
    const tip=-31-3*low+3.8*sin(t*7)+4*cos(beat)-vy*.006
    const height=-51+3*low+3*sin(t*6)
    const fabric=new Path2D()
    fabric.moveTo(-26,21);fabric.quadraticCurveTo(-23,-19,tip,height)
    fabric.quadraticCurveTo(7,-40,37,-10);fabric.quadraticCurveTo(-3,-16,-26,21);fabric.closePath()
    draw(fabric,gems>=3?color(0,-45,53,'#fff292','#ff9e06'):color(0,-44,60,'#ffb524','#fa6113'),0)
    c.save();c.clip(fabric)
    draw('M-62 -15Q-37 -39 12 -38L21 -30Q-20 -35 -57 5ZM-43 19Q-22 -23 29 -23L36 -16Q-2 -22 -35 28Z',gems>=3?'#ffdc44':milk,0)
    draw('M-55 -58L-16 -11L-31 27Z','#c3441935',0)
    if(gems>=3){
     // A moving reflection stays inside the fabric, including while ducking.
     const sweep=(t*72)%164-66
     line(sweep-32,24,sweep,-58,'#fffee1',11)
     line(sweep-21,24,sweep+11,-58,'#fffffd',4)
     draw('M-26 19Q-5 -21 37 -10L30 -18Q1 -29 -26 6Z','#fff4a1',0)
    }
    c.restore();draw(fabric,null,4.5)
    if(gems>=3){
     const glitter=.7+.37*cos(5.1*t)
     at(-39,2+4*cos(t*4),-.19,glitter,glitter,()=>draw('M0 -14Q2 -1 10 0Q1 1 0 14Q-2 2 -10 0Q-1 -1 0 -14','#fff790',2.1))
     at(12,-40,-.06,1.2-glitter*.7,1.2-glitter*.7,()=>draw('M0 -16Q2 -2 12 0Q1 1 0 16Q-2 2 -12 0Q-1 -1 0 -16','#fffde1',2.2))
     at(-3,-17,-.4,1,1,()=>{
      draw('M-16 -2L-9 -10H9L16 -2L0 14Z','#44d6f5',3.4)
      draw('M-14 -2H14M-9 -9L-5 -2L0 12L6 -2L9 -9','#f2ffff',1.4)
      const glint=.98+.42*sin(6*t)
      at(13,-9,t*.6,glint,glint,()=>draw('M0 -10Q1 -1 9 0Q1 1 0 10Q-1 1 -9 0Q-1 -1 0 -10','#fffdd7',1.35))
     })
    }
    at(tip,height,.25*sin(t*7),1,1+.34*low,()=>{
     draw('M-14 -4Q-15 -13 -6 -10Q-4 -20 3 -12Q10 -16 11 -7Q21 -5 13 2Q18 11 8 10Q5 19 -1 12Q-7 18 -9 9Q-20 10 -13 2Q-22 -3 -14 -4Z',milk,3.7)
     draw('M-8 6Q1 10 9 4',null,2.3,'#ebcfad')
    })
   })
   if(gems>=10){
    draw('M-48 9Q-3 36 57 10L53 25Q0 54 -47 24Z','#f54457',3.6)
    draw('M-31 24Q4 39 45 23',null,3,'#ffb274')
    draw('M-9 30L-2 22L10 23L15 30L2 43Z','#43dcec',3.3)
    draw('M-6 30H12L3 25Z','#f4ffff',0)
   }
   const a=pose.preen?.63+.3*sin(t*11):low>.55?-.49+.08*sin(t*4):idle?-.55+.11*sin(t*4):run?.115+.24*sin(beat):swing?.31+.24*sin(t*5):.86*sin(flap)-.12
   at(-38,4,a,1,1,()=>{
    draw('M4 -16Q-32 -27 -52 -23Q-71 -20 -49 -5Q-63 11 -33 13Q-36 31 6 18',milk,4.3)
    for(let i=0;i<3;i++)at(-26+i*8,-12+i*12,a*.13+i*-.176,1,1,()=>{
     draw('M1 -7C-41 -18 -49 2 -21 9Q-10 11 0 8',milk,3.9)
    })
    draw('M12 -7Q-4 5 -7 7Q5 7 12 2','#eddbc5',0)
   })
   const look=hurt||pose.fear?-6:3+2.3*cos(t*2.6),tilt=pose.fear||pose.fall?-.42:win?.5:hurt?-.21:.23+.093*sin(t*4)
   for(let i=1;i>=0;i--){
    const ex=i?43:2,ey=i?-22:-15
    at(ex,ey,-.28,1,1,()=>{
     const rx=i?12:20,ry=i?18:22
     if(blink||win||pose.preen||pose.relief)draw('M-12 2Q0 -13 12 2',null,4)
     else{
      oval(0,0,rx,ry,'#fffdf8',3.1)
      oval(look+(i?0:5),-1+Math.max(-4,Math.min(5,vy*.006))+3,rx*.48,ry*.66,'#101018',0)
      oval(look+(i?1:6),-4,2.4,2.9,'#fff',0)
     }
    })
    at(ex-2,ey-ryOffset(i)-3*sin(t*5),i?-tilt:tilt,1,1,()=>line(-15,0,15,0,ink,4.7))
   }
   if(gems>=6){
    line(-22,-22,-42,-25,ink,5);line(20,-20,29,-22,ink,6)
    for(const [gx,gy,r,h] of [[43,-21,15,19],[1,-15,23,24]])at(gx,gy,-.21,1,1,()=>{
     oval(0,0,r,h,'#4de8ff38',5.5)
     oval(0,0,r-1,h-1,null,2.1,'#ffc641')
     line(-r*.64,-3,-r*.17,-h*.69,'#ffffffdc',3.4)
     line(-r*.59,4,-r*.4,-1,'#ffffffba',2.6)
    })
   }
   const gap=hurt||win||pose.fear||pose.fall?9:Math.max(0,5*sin(t*7)-1)
   at(40,-8,0,1,1,()=>{
    oval(0,2,11,5+gap,'#ec8131',2.8)
    if(gap>1)oval(0,3,8,gap,'#7d3723',0)
    draw('M-12 0Q-5 -15 9 -6Q19 8 3 5L-10 4Z','#ffb42c',2.5)
    line(-6,2,8,2,'#ab5117',1.7)
   })
   if(hurt||pose.relief)oval(-12,12,12,6,'#ffa98b',0)
  })
  if(swing)paw(pose.grip.x,pose.grip.y)
  function ryOffset(i){return i?16:20}
 }
 function raptor(x,y,t,eagle,k,direction,attack=false,red=false){
  const phase=t*(attack?12:eagle?6.8:8.63)
  const flap=sin(phase)
  at(x,y+flap*7,attack?.28:-.08,k*direction,k,()=>{
   const dark=eagle?'#432d33':'#803c17'
   for(let i=-1;i<=1;i++)oval(-82,41+i*16,39,11,dark,4,ink,-.24-i*.24)
   function wing(d){
    at(d===1?-38:37,-11,d*(.04+.53*flap),d,1,()=>{
     if(eagle){
      for(let j=0;j<6;j++){
       at(-63+j*6,j*9-17,-.191*j+.168*sin(phase-j*.18),1,1,()=>{
        draw('M-2 -21Q-65 -45 -134 -93Q-152 -45 -80 -7Q-42 11 2 9Z',j<3?'#462e33':'#6c4130',4)
        draw('M-29 -19L-108 -59L-76 -34Z','#e9ad64',0)
       })
      }
      draw('M6 22Q-66 34 -103 -11L-80 -15Q-148 -84 -102 -66L-22 -42Q9 -16 6 22Z','#9a562f')
     }else c.drawImage(owlWing,-134,-112,151,152)
    })
   }
   wing(-1)
   if(!eagle){
    oval(1,12,90,71,color(0,-42,118,'#bd7141','#8d4729'),4.9,ink,-.32)
    oval(24,38,65,36,color(0,16,68,'#ffdf9b','#ffe6bb'),0,ink,-.43)
    for(const [u,v] of [[-7,46],[18,49],[3,64],[42,42],[28,62]])at(u,v,-.32,1,1,()=>draw('M-9 -4Q-8 10 9 1',null,2.4,'#995323'))
   }
   if(eagle){
    oval(-6,10,93,69,color(0,-42,118,'#884428','#422931'),5,ink,-.23)
    draw('M-24 -29Q10 -93 75 -66Q103 -55 106 -23L97 16L105 27L87 23L73 47L62 37L46 57L38 39L18 51L16 30L-17 24L-8 7L-32 4Z',milk,5)
   }else{
    draw('M-59 28L-49 -57L-21 -81L1 -68Q25 -74 59 -59L78 -76L85 -43L87 -17L71 16Z','#a95d33',0)
    draw('M-52 -49L-25 -68L-29 -80Q-12 -79 2 -69Q28 -75 55 -59L77 -76L84 -43',null,4)
    oval(38,3,54,47,'#ffe8b1',3)
   }
   for(const d of [1,-1]){
    const ex=52+23*d,ey=-9-5*d
    if(red){
     const glow=c.createRadialGradient(ex,ey,8,ex,ey,60+6*flap)
     glow.addColorStop(0,'#ff2524');glow.addColorStop(1,'#ff240000')
     oval(ex,ey,70,70,glow,0)
     draw('M-62 -35L60 -21L44 -9Z','#ff3838aa',0)
    }
    oval(ex,ey,d>0?15:23,23,red?'#ff3026':'#ffed92',3)
    oval(ex+6,ey+2,10,15,red?'#730606':'#130e0f',0)
    oval(ex+9,ey-5,3.4,3.4,'#fff',0)
    at(ex,ey-16,-d*(.53+.1*sin(phase)),1,1,()=>{
     line(-23,0,20,0,ink,14);line(-23,0,20,0,dark,8)
    })
   }
   oval(58,16,11,10+Math.max(0,8*sin(phase*.59)),'#e7772a',3)
   draw('M39 1Q61 -21 80 6Q65 2 50 19Z','#ffb51f',3.5)
   for(const d of [1,-1])at(-32+d*16,78+6*sin(phase+d),.14,1,1,()=>{
    draw('M-9 1Q-12 -14 1 -6Q11 -17 13 -1L20 5L9 11L0 7Q-19 19 -9 1Z','#ffba27',3.4)
   })
   wing(1)
  })
 }
 return {pip,raptor}
}

