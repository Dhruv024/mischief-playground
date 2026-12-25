// Fixed-step world. Coordinates are paper units, velocities are units per second.
export const tools=['Ramp','Trampoline','Spring','Spinner','Glue','Fan','Magnet','Vortex','Portal','Flip','Bomb','Ball','Metal','Pencil']
export const tips=['Roll down the slope.','Bounce off the rubber.','Kick away from the coil.','A moving paddle transfers speed.','Stops a ball on contact.','The arrow points downwind.','Only metal balls feel the pull.','Swallows nearby balls and loose parts.','Pair two doors. Rotate the exit to aim.','Touch the switch to reverse gravity.','Touch to blast nearby balls and bombs.','Drag and release to throw.','Heavy and magnetic. Flick to throw.','Drag to sketch a solid track.']
export const colors=['#ffbe82','#91e2bf','#ffd95e','#ff9584','#f49bcc','#9cddff','#ff776e','#bba6fa','#91e5db','#ffdb6d','#ff9871','#ffdc57','#b5cff0','#f8ca83']
export const rad=Math.PI/180,clamp=(x,a,b)=>Math.max(a,Math.min(x,b)),dt=1/120
export const lengthOf=p=>p[5]||[144,106,72,130,120][p[0]]
export const part=(id,x,y,a=id===0?30:0,p=2)=>[id,x,y,a,p]
export const tiers=['Easy','Medium','Hard','Nightmare'],ink=[3,7,12,20],starts=[0,8,16,24,30]
export const tier=i=>starts.findIndex(n=>n>i)-1
export function ball(x,y,metal=false,u=0,v=0){
 return {x,y,u,v,metal,m:metal?2:1,roll:0,spin:0,port:0,flip:0,trail:[],squish:0,dizzy:0}
}
export function world(level,build,gravity=40){
 const pieces=[...(level?.fixed||[]),...build].map(p=>p.slice()),balls=[]
 if(level)balls.push(ball(...level.start))
 for(const p of pieces)if(p[0]===11||p[0]===12)balls.push(ball(p[1],p[2],p[0]===12,p[6],p[7]))
 return {level,pieces,balls,gravity,t:0,stars:0,cracks:[],effects:[],doors:pieces.filter(p=>p[0]===8)}
}
const round=x=>Math.floor(x*10000+.5)/10000
// Once the centre crosses the verified goal, the cup catches the ball.
// Keep its incoming momentum and use a damped, concave liner to settle it.
function settle(w,emit){
 const b=w.balls[0],cup=w.catch,[gx,gy]=w.level.goal
 const x=b.x-gx
 cup.age++
 b.u+=(-125*x-11*b.u)*dt
 b.v+=1030*dt
 b.x+=b.u*dt;b.y+=b.v*dt
 if(Math.abs(b.x-gx)>32){b.x=gx+Math.sign(b.x-gx)*32;b.u*=-.32}
 const floor=gy+14-(b.x-gx)**2*.005
 if(b.y>=floor){
  b.y=floor
  if(b.v>53){
   if(!cup.hit){
    cup.hit=w.t
    cup.force=clamp(.45+b.v/950,.52,1.25)
    emit('Catch!',gx,gy)
   }
   b.squish=w.t+14
   b.v=-Math.min(118,b.v*.28)
  }else b.v=0
 }
 b.roll+=b.u*dt/14;b.dizzy=0;b.trail.shift()
 if(cup.age>=84){
  b.u=b.v=b.spin=b.roll=0;w.end='win'
 }
}
export function step(w,emit=()=>{}){
 if(w.end)return
 if(w.catch){w.t++;settle(w,emit);return}
 const {pieces,level:L,balls,doors}=w
 const t=++w.t
 const blast=first=>{
  const queue=[first];first.dead=true
  for(const bomb of queue){
   const [,x,y,,s]=bomb
   emit('Boom!',x,y)
   for(const b of balls){
    const d=Math.hypot(b.x-x,b.y-y)
    if(d<155){b.stuck=false;const f=(400+s*180)*(1-d/155)/Math.max(1,d);b.u+=(b.x-x)*f;b.v+=(b.y-y)*f}
   }
   for(const p of pieces)if(p[0]===10&&!p.dead&&Math.hypot(p[1]-x,p[2]-y)<155){p.dead=true;queue.push(p)}
  }
 }
 // Physical cup walls are also obstacles if approached from the side.
 const rails=L?L.rails:[]
 const surfaces=[]
 for(const p of [...pieces,...rails]){
  if(p.dead)continue
  const [id,x,y,a,s]=p
  if(id===7&&!L)for(const item of pieces){
   if(item!==p&&!item.dead&&item[0]<11&&Math.hypot(item[1]-x,item[2]-y)<28){item.dead=true;emit('Slurp!',x,y)}
  }
  const speed=id===3?60*s:0,angle=(a+speed*t/120)*rad
  surfaces.push({p,id,x,y,s,c:Math.cos(angle),sn:Math.sin(angle),omega:speed*rad})
 }
 for(const b of balls){
  if(b.dead||b.stuck)continue
  b.v+=w.gravity*20*dt
  for(const {p,id,x,y,s,c,sn} of surfaces){
   if(id<5||id>7||p.dead)continue
   const dx=b.x-x,dy=b.y-y,d=Math.hypot(dx,dy),along=dx*c+dy*sn
   if(id===5&&along>0&&along<230&&Math.abs(dx*sn-dy*c)<51){
    const f=s*930*(1-along/300)*dt/b.m;b.u+=c*f;b.v+=sn*f
   }
   if(id===7&&d<24){b.dead=true;emit('Slurp!',x,y);break}
   if((id===7||id===6&&b.metal)&&d<200){
    const f=s*900*(1-d/200)*dt/Math.max(12,d);b.u-=dx*f;b.v-=dy*f
   }
  }
  if(b.dead)continue
  const limit=Math.max(1,Math.hypot(b.u,b.v)/1100)
  b.u/=limit;b.v/=limit;b.x+=b.u*dt;b.y+=b.v*dt
  if(b.x<14||b.x>786){b.x=clamp(b.x,14,786);b.u*=-.67;impact(b,Math.abs(b.u))}
  if(b.y<14||!L&&b.y>426){b.y=clamp(b.y,14,426);b.v*=-.67;b.u*=.98;impact(b,Math.abs(b.v))}
  for(const {p,id,x,y,s,c,sn,omega} of surfaces){
   if(p.dead||id>=11)continue
   const dx=b.x-x,dy=b.y-y
   if(id>=5){
    if(dx*dx+dy*dy>31*31)continue
    if(id===8&&b.port<=t){
     const out=doors[doors.indexOf(p)^1]
     if(out&&!out.dead){
      const a=out[3]*rad,speed=Math.max(170,Math.hypot(b.u,b.v))*(.6+.2*out[4])
      b.x=out[1];b.y=out[2];b.u=Math.cos(a)*speed;b.v=Math.sin(a)*speed;b.port=t+30;emit('Zip!',x,y)
     }
    }
    if(id===9&&b.flip<=t){w.gravity=-w.gravity;b.flip=t+60;emit('Flip!',x,y)}
    if(id===10)blast(p)
    continue
   }
   // Capsule contact, evaluated relative to the point on the rotating beam.
   const h=lengthOf(p)/2-6,k=clamp(dx*c+dy*sn,-h,h)
   const rx=dx-c*k,ry=dy-sn*k,d=Math.hypot(rx,ry)
   if(d>=20||d<.00001)continue
   const nx=rx/d,ny=ry/d
   b.x+=nx*(20-d);b.y+=ny*(20-d)
   if(id===4){b.stuck=true;b.u=b.v=0;emit('Stuck!',b.x,b.y);break}
   const vn=(b.u+sn*k*omega)*nx+(b.v-c*k*omega)*ny
   if(vn<0){
    const rebound=id===1?.78+.16*s:id===2?.5:.28
    const push=-(1+rebound)*vn+(id===2?245*s:0)
    const friction=clamp((b.v*nx-b.u*ny-b.spin*14)*.28,-.24*push,.24*push)
    b.u+=push*nx+friction*ny;b.v+=push*ny-friction*nx;b.spin+=friction/7
    impact(b,-vn,id)
   }
  }
  b.x=round(b.x);b.y=round(b.y);b.u=round(b.u);b.v=round(b.v);b.spin=round(b.spin*.998)
  b.roll+=b.spin*dt
  if(Math.abs(b.spin)>16)b.dizzy=t+80
  if(Math.abs(b.v)>640&&!b.shout){emit('Eek!',b.x,b.y);b.shout=true}
  if(Math.abs(b.v)<100)b.shout=false
  if(t%4===0){b.trail.push([b.x,b.y]);if(b.trail.length>8)b.trail.shift()}
  if(L){
   const star=L.rings[w.stars]
   if(star&&Math.hypot(b.x-star[0],b.y-star[1])<33){w.stars++;emit('Ping!',...star)}
   const [gx,gy]=L.goal
   if(!b.stuck&&w.stars===L.rings.length&&Math.abs(b.x-gx)<=24&&b.y>=gy&&b.y<=gy+20){
    w.catch={age:0,hit:0,force:0};b.v=clamp(b.v,100,750);b.u=clamp(b.u,-450,450)
   }
   if(!w.catch&&(b.y>456||b.stuck||t>=1440))w.end=b.stuck?'Glued!':'Try again'
  }
 }
 if(!L){
  // Equal radii, different masses. Only test neighbouring grid cells.
  const cells=new Map()
  for(const b of balls)if(!b.dead){
   const key=Math.floor(b.x/32)+Math.floor(b.y/32)*40
   for(const i of [-41,-40,-39,-1,0,1,39,40,41])for(const a of cells.get(key+i)||[]){
    const dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy)
    if(d>=28)continue
    const u=a.stuck?0:1/a.m,v=b.stuck?0:1/b.m
    if(!u&&!v)continue
    const nx=d?dx/d:1,ny=d?dy/d:0,fix=(28-d)/(u+v)
    a.x-=nx*fix*u;a.y-=ny*fix*u;b.x+=nx*fix*v;b.y+=ny*fix*v
    const impulse=-1.81*Math.min(0,(b.u-a.u)*nx+(b.v-a.v)*ny)/(u+v)
    a.u-=nx*impulse*u;a.v-=ny*impulse*u;b.u+=nx*impulse*v;b.v+=ny*impulse*v
    if(impulse>90)impact(b,impulse)
   }
   if(!cells.has(key))cells.set(key,[])
   cells.get(key).push(b)
  }
 }
 w.balls=balls.filter(b=>!b.dead)
 if(L&&!w.balls.length)w.end='Swallowed!'
 function impact(b,force,id){
  if(force<75)return
  b.squish=t+16
  if(force>440&&Math.abs(w.gravity)>=75){w.cracks.push([b.x,b.y,t]);if(w.cracks.length>7)w.cracks.shift()}
  emit(id===1||id===2?'Boing!':'Pop!',b.x,b.y)
 }
}
