import {group,ink,white} from './patch-models'
import {clamp,dolphinLeap} from './river'
import {spray} from './river-crew'
const {sin,cos,PI}=Math
const ease=x=>{x=clamp(x,0,1);return x*x*(3-2*x)}

// The simulation owns the lateral pursuit. Slow wake at first, speed up
// along the channel after the lock, meet the hit plane at the right time.
export function pursuit(o,age){
 const phase=clamp((age+49)/43,0,1)
 // Travel faster than a floating log. The visible nose arrives on the
 // simulated collision plane, then the croc shoots past the stern.
 const rush=ease((age+49)/8)*(1-ease((age-2)/11))
 const yaw=clamp(((o.target??o.x)-o.x)/430,-1,1)*.62
 return {
  z:-7.43*ease((age+94)/45)*(1-phase*phase)+Math.max(0,age)*.233,
  rush, yaw:yaw*rush*(1-ease((age+15)/12)),snap:Math.sin(PI*clamp((age+13)/18,0,1))
 }
}

// Bend the same continuous inked tube and all its suckers together.
// Each arm owns a small vertex buffer, with no geometry churn per frame.
function makeArm(world,b){
 const {curve,egg,batch}=b
 const shape=[[0,-1.22,0],[.03,.13,0],[.19,1.32,0],[.141,2.18,0],[-.176,2.698,0],[-.572,2.82,0],[-.818,2.623,0],[-.803,2.321,0]]
 const arm=batch(world,()=>{
  curve(0xdb85da,shape,.308,.032,12)
  egg(0xdb85da,-.803,2.321,0,.309,.309,.303,.025,[],13)
  for(let k=0;k<6;k++){
   const x=[.067,.112,.167,.193,.204,.135][k],y=.383+k*.357
   egg(0xffb2c6,x,y,.296,.127,.131,.069,.011,[],9)
   egg(0xdf779e,x,y,.359,.065,.064,.021,0,[],8)
  }
 })
 const pos=arm.geometry.attributes.position
 const base=pos.array.slice()
 const weights=new Float32Array(pos.count)
 const widths=new Float32Array(pos.count)
 for(let i=0;i<pos.count;i++){
  const y=base[3*i+1]
  weights[i]=ease((y-.07)/2.84)
  widths[i]=.986-.148*weights[i]
 }
 arm.frustumCulled=false
 function curl(phase,reach){
  for(let i=0,j=0;i<pos.count;i++,j+=3){
   const w=weights[i]
   pos.array[j]=base[j]*widths[i]+.318*w*sin(phase+1.94*w)
   pos.array[j+1]=base[j+1]+.191*w*cos(phase+2.24*w)
   pos.array[j+2]=base[j+2]+w*(.214*cos(phase-1.045*w)-reach)
  }
  pos.needsUpdate=true
 }
 return {arm,curl}
}

export function wildlife(world,b,shark,beast){
 const {batch,bar,egg,curve,cut}=b
 const arms=[makeArm(world,b),makeArm(world,b),makeArm(world,b)]
 const dolphin=group(world),tail=group(dolphin,-.796,.031,0)
 const blue=0x36a6d9,sky=0x72d7fa
 batch(dolphin,()=>{
  // Tapered beak, white belly, rounded forehead and a swept dorsal fin.
  cut(blue,[[-.431,.269],[-.669,.808],[-.342,.746],[.016,.532],[.14,.334]],-.096,.182,.024)
  egg(blue,.053,.034,0,1.012,.491,.449,.031,[0,0,.052],23)
  egg(white,.171,-.116,.012,.834,.373,.429,.01,[0,0,.033],21)
  egg(blue,.659,.128,.002,.492,.386,.425,.021,[],19)
  egg(sky,.949,.027,0,.632,.132,.255,.021,[0,0,.076])
  egg(white,1.149,-.056,.001,.397,.106,.222,.015,[0,0,.081])
  for(const s of [-1,1]){
   egg(blue,.004,-.251,s*.414,.415,.12,.187,.019,[0,s*.322,.548])
   egg(ink,.794,.126,s*.425,.077,.094,.051,0)
   egg(white,.815,.16,s*.472,.026,.029,.014,0)
   curve(ink,[[.866,-.004,s*.354],[.957,-.081,s*.292],[1.218,-.063,s*.216],[1.491,.007,s*.127]],.015)
   egg(0xffaa89,.663,-.006,s*.414,.073,.039,.024,0)
  }
  egg(0xb3edff,.696,.388,.263,.131,.038,.034,0,[0,0,-.284])
 })
 batch(tail,()=>{
  bar(blue,[.228,.027,0],[-.641,-.093,0],.322,.018,.088,14)
  for(const s of [-1,1])egg(blue,-.731,-.098,.248*s,.388,.072,.188,.021,[.256,-.759*s,0])
 })
 const plumes=[spray(world,b),spray(world,b)]
 const wake=[spray(world,b),spray(world,b)]
 const froth=group(world)
 const frothRings=[0,1].map(i=>batch(froth,()=>{
  for(let j=0;j<13;j++){
   const a=j*PI*2/13+i*.33
   const arc=[0,.13,.23,.344].map(k=>[2.327*cos(a+k),.056,1.36*sin(a+k)])
   curve(white,arc,.049)
   egg(white,2.37*cos(a),.062,1.38*sin(a),.104,.068,.091,0,[],7)
  }
 }))
 const crest=[spray(froth,b),spray(froth,b)]
 return function swim(s,n,x,air,aim,age,portrait,camera,yaw,roll){
  const t=n/30,attack=s.swings.at(-1)
  // First the red lane and sound. Only then may the shark break the surface.
  const chase=attack&&!attack.kraken&&age>=-23&&age<16
  shark.visible=!!chase
  const launch=clamp((age+23)/23,0,1)
  const exit=ease((age-4)/12)
  const rear=portrait?10.43:7.98
  const side=aim>0?1:-1
  if(chase){
   const z=rear-(rear-2.39)*launch**1.47-Math.max(0,age)*.36
   const breach=ease(launch*3.38)
   shark.position.set(aim+side*(1-launch)*.44,-2.386+2.436*breach+.22*sin(PI*launch)-2.81*exit,z)
   shark.rotation.set(0,-side*(.038+.123*launch),-side*(.032+.045*sin(PI*launch)))
   shark.scale.set(-side,1,1)
  }
  for(let j=0;j<2;j++){
   const p=wake[j],d=j?1:-1
   p.visible=!!chase&&launch>.11&&exit<1
   if(!p.visible)continue
   p.position.set(shark.position.x+d*1.053,.026,shark.position.z+.175)
   p.scale.set(d*.792,1.382*sin(PI*ease((age+21)/36)),1)
  }
  const kraken=n>=1499&&n<1795
  const entry=ease((n-1499)/24),exitDive=ease((n-1763)/26)
  const surface=entry*(1-exitDive)
  const attackArm=kraken&&attack?.kraken&&age>=-21&&age<18
  beast.visible=froth.visible=kraken
  if(kraken){
   // Anchor the chase in the stern's projected column, even at a bank.
   // Solve the ray through the desired waterline instead of guessing z.
   const c=camera.position,pitch=-camera.rotation.x
   const half=Math.tan(camera.fov*PI/360)
   const depth=(height,z)=>c.z-z+Math.tan(pitch)*(c.y-height)
   const waterline=(portrait?.786:.816)+.046*(1-surface)+.006*cos(t*4)
   const z=c.z-c.y/Math.tan(pitch+Math.atan(half*waterline))
   const scale=depth(0,z)*cos(pitch)*half*(portrait?.096:.11)
   const stern=x+.23+1.53*sin(yaw)-1.23*sin(roll)
   const center=c.x+(stern-c.x)*depth(1.58*scale,z)/depth(.89,2.08)
   const bounce=sin(PI*clamp((n-1516)/18,0,1))
   const y=scale*(-.339-3.75*(1-surface)+.127*bounce+.057*sin(5*t))
   beast.position.set(center,y,z)
   beast.scale.setScalar(scale)
   beast.rotation.set(.026*sin(3*t),0,.012*cos(4*t))
   froth.position.set(center,.048,z)
   froth.scale.setScalar(scale)
   const wash=sin(PI*surface)
   frothRings.forEach((ring,j)=>{
    const wave=(n-1499)/23+j*.5,progress=wave-Math.floor(wave)
    const radius=.64+.69*progress
    ring.scale.set(radius,1,radius)
    ring.position.y=-.109+.171*sin(PI*progress)
   })
   crest.forEach((p,j)=>{
    const d=j?1:-1
    p.position.set(d*(1.79+.49*surface),0,.609)
    p.scale.set(d*(.81+.56*wash),.52+.19*sin(t*6+j)+1.45*wash,1)
   })
   arms.forEach(({arm,curl},j)=>{
    if(j<2){
     arm.visible=true
     const d=j?1:-1
     const lift=ease((n-1501-3*j)/22)*(1-exitDive)
     curl(4.19*t+3*j,0)
     arm.position.set(center+d*2.33*scale,scale*(-.46-3.9*(1-lift)+.14*cos(4.72*t+j)),z-.59*scale)
     arm.rotation.set(-.139,-d*.15,-d*.344+.185*sin(t*5+j))
     arm.scale.set(-d*scale,scale,scale)
    }else{
     arm.visible=!!attackArm
     if(!attackArm)return
     // Only the attacking arm breaks the red lane. It rises from below
     // the water, sweeps forward, then retracts before the next warning.
     const lunge=ease((age+21)/21),sink=ease((age-5)/12)
     curl(t*5.17,.668*lunge)
     arm.position.set(aim,-3.57+4.017*lunge-4.16*sink,3.86-1.19*lunge)
     arm.rotation.set(-.426+.56*lunge,0,.131*sin(age*.177))
    }
   })
  }else for(const {arm} of arms)arm.visible=false
  // Cosmetic only. Neither the dolphin nor its two splash plumes have
  // colliders. Stagger these leaps between waves and timed attacks.
  dolphin.visible=false
  for(const plume of plumes)plume.visible=false
  const leap=dolphinLeap(s,n)
  if(!leap)return
  const {elapsed,sign}=leap
  const span=portrait?3.2:4.68
  const u=clamp(elapsed/39,0,1)
  const apex=4.94+Math.min(1.22,air*.838)
  dolphin.visible=elapsed<39
  dolphin.position.set(x+.23+sign*span*(2*u-1),-1.382+(apex+1.382)*4*u*(1-u),2.61+.38*sin(u*PI))
  dolphin.scale.set(sign*.806,.806,.806)
  dolphin.rotation.set(.169*cos(PI*u),0,sign*Math.atan2(2*(apex+1.382)*(1-2*u),span))
  tail.rotation.z=.214*sin(10*u+.116)
  plumes.forEach((p,i)=>{
   const q=(elapsed-(i?35:0))/14
   if(q<0||q>1)return
   const d=sign*(i?1:-1)
   p.visible=true;p.position.set(x+.23+d*span,.021,2.51)
   p.scale.set(d*1.13,1.74*sin(q*PI),1.4)
  })
 }
}


// The reticle locks the instant the cannon fires. The shell follows
// a ballistic arc to that exact patch of water, even if Patch jumps.
export function barrage(world,b){
 const {egg,batch,bar,curve,ring}=b
 const root=group(world)
 const shell=batch(root,()=>{
  egg(0x303146,0,0,0,.593,.593,.593,.046,[],22)
  egg(0x6a7092,-.207,.236,.454,.196,.087,.081,0,[0,-.38,.499])
  egg(white,-.253,.251,.467,.082,.051,.055,0)
  bar(0xc57d34,[0,.449,0],[0,.728,0],.17,.031)
  curve(0xffda84,[[.02,.669,0],[.059,.851,0],[.264,.937,0],[.437,.893,0]],.052,.017)
  // A tiny 'powder keg' skull stamp
  egg(white,0,-.058,.567,.218,.17,.039,0)
  for(const k of [-1,1]){
   egg(ink,.095*k,-.068,.606,.061,.063,.02,0)
   for(const j of [0,1])bar(white,[.3*k,-.254+j*.33,.439],[.38*k,.035-j*.231,.403],.023,0)
   egg(white,.055*k,-.212,.561,.04,.053,.033,0)
  }
 })
 const flame=batch(root,()=>{
  egg(0xff572e,0,0,0,.159,.156,.152,.021)
  for(let i=0;i<7;i++){
   const a=i*2*PI/7
   bar(0xffbe23,[.081*cos(a),.081*sin(a),0],[.434*cos(a),.434*sin(a),0],.062,0,.012)
  }
  egg(white,0,0,.103,.098,.098,.098,0)
 })
 const smoke=[]
 for(let i=0;i<7;i++){
  smoke.push(batch(root,()=>{
   egg(i<2?0xff9b35:i<4?0xffeea1:0xffedd6,0,0,0,.35,.35,.35,0,[],10)
  }))
 }
 const reticle=batch(root,()=>{
  ring(0xff4133,0,0,0,2.66,.113,.026,[PI/2,0,0])
  ring(0xfff1bc,0,.01,0,2.516,.048,0,[PI/2,0,0])
  for(let i=0;i<4;i++){
   const a=i*PI/2
   bar(0xffeeae,[3*cos(a),0,3*sin(a)],[1.91*cos(a),0,1.91*sin(a)],.118,.035,.048)
  }
 })
 const fuse=batch(root,()=>ring(white,0,0,0,2.41,.083,0,[PI/2,0,0]))
 const burst=batch(root,()=>{
  for(let i=0;i<22;i++){
   const a=i*2*PI/22,x=cos(a),z=sin(a),h=1.597+.793*sin(i*5)
   egg(i%4?white:0xa7edff,1.27*x,.15*h,1.27*z,.21,.511*h,.229,0,[.526*z,0,-.526*x],9)
   egg(white,2.42*x,h*1.1,2.42*z,.099,.166,.105,0,[.51*z,0,-.51*x],9)
   if(i%2)bar(i%3?0xff9021:0xffdb39,[.39*x,.11,.39*z],[1.349*x,1.02*h,1.349*z],.327,.025,.018)
  }
  ring(white,0,.12,0,2.05,.125,0,[PI/2,0,0])
 })
 return (shot,n,lane,portrait)=>{
  root.visible=shot?.x!=null
  if(!root.visible)return
  const age=n-shot.t,u=1+age/39,r=Math.min(1,age/13)
  const anchor=(shot.x-300)/lane
  root.position.set(anchor,0,0)
  const dx=shot.side*(portrait?7.8:17.3)-anchor*.81
  function flight(node,p){
   node.position.set(dx*(1-p),.337+4.08*(1-p)+18.6*p*(1-p),1.26-17.1*(1-p))
  }
  shell.visible=flame.visible=reticle.visible=fuse.visible=age<0
  if(age<0){
   flight(shell,u)
   shell.rotation.z=.253*sin(9*u)
   flame.position.set(.437,.893,0).applyQuaternion(shell.quaternion).add(shell.position)
   flame.rotation.z=n*.26
   flame.scale.setScalar(1+.26*sin(n*2.1))
   reticle.position.set(0,.199,1.26);reticle.rotation.y=u*PI*.5
   fuse.position.set(0,.202,1.26);fuse.scale.setScalar(1-u*.89)
  }
  for(let i=0;i<smoke.length;i++){
   const node=smoke[i],p=u-.053-.016*i
   node.visible=p>0&&p<1
   if(!node.visible)continue
   flight(node,p);node.position.y+=.126*sin(i*1.87+n*.37)
   node.scale.setScalar((1-i*.111)*(1+.13*sin(n*.78+i)))
  }
  burst.visible=age>=0
  if(age>=0){
   burst.position.set(0,-.45*r,1.26)
   burst.scale.set(.37+r*1.17,Math.sin(PI*(.093+.907*r)),.37+r*1.17)
  }
 }
}
