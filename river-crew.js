import {group,ink,white,red,gold,V} from './patch-models'
import {clamp} from './river'
const {sin,cos,PI}=Math
const tau=PI*2,cream=0xffedd7
const ramp=u=>{u=clamp(u,0,1);return u*u*(3-2*u)}

// One continuous 3D head with an eye patch, hat and scarf. No face
// texture on the reverse, including on the frames halfway through a turn.
export function skipper(pose,pivot,b){
 const {batch,egg,curve,cut}=b
 const back=pivot
 const face=group(pivot)
 face.rotation.y=PI
 const torso=group(pose,0,1.83,-1.27)
 batch(torso,()=>{
  egg(cream,0,.015,0,.565,.714,.516,.024,[],24)
  curve(cream,[[-.11,-.34,.455],[.12,-.39,.535],[.318,-.274,.527],[.374,-.079,.474]],.098,.018,11)
  egg(cream,.373,-.081,.475,.102,.115,.104,.016)
  egg(0xec3c2b,0,.468,0,.62,.177,.478,.024,[0,0,-.092],21)
  egg(red,.405,.38,.385,.138,.126,.137,.022)
 })
 const sash=group(torso,.477,.411,.394)
 sash.scale.set(1.07,1.095,1)
 batch(sash,()=>{
  cut(0xf24230,[[0,.044],[.31,.144],[.619,.111],[.925,.205],[.799,.006],[.59,-.093],[.34,-.096],[.01,-.037]],0,.089,.021)
  cut(0xd93323,[[.02,.026],[.35,-.07],[.58,-.247],[.746,-.266],[.575,-.364],[.43,-.364],[.165,-.231]],-.08,.078,.021)
  curve(0x87251e,[[.036,-.01,.105],[.22,.009,.105],[.407,.043,.105]],.012)
 })
 batch(back,()=>{
  egg(cream,0,.487,0,.874,.638,.736,.028,[],32)
  for(const s of [-1,1]){
   cut(cream,[[.619*s,1.044],[1.232*s,1.739],[1.331*s,1.704],[1.182*s,.897],[.676*s,.426]],-.114,.228,.032)
   cut(0xff9786,[[.717*s,1.027],[1.224*s,1.605],[1.086*s,.973]],.128,.018,.01)
   for(let i=0;i<3;i++)curve(ink,[[s*.71,.26+i*.085,.133],[s*.882,.203+i*.12,.128],[s*1.121,.139+i*.163,.106]],.017)
  }
  // The eye patch strap wraps around the head and under the hat.
  const strap=Array.from({length:25},(_,i)=>{
   const theta=PI*(i/24-.5)
   return [.88*sin(theta),.59-.142*sin(theta),.737*cos(theta)]
  })
  curve(ink,strap,.036,0,9)
  egg(ink,.413,.523,.662,.071,.077,.057,0)
  curve(ink,[[.396,.525,.679],[.311,.463,.689],[.284,.392,.697]],.024)
  curve(ink,[[.417,.53,.677],[.471,.417,.652],[.529,.401,.606]],.023)
  for(const s of [-1,1])for(let j=0;j<2;j++){
   const y=.313+j*.078
   curve(0xb79276,[[s*.494,y,.559],[s*.567,y+.024,.532]],.012)
  }
 })
 batch(face,()=>{
  for(const s of [-1,1]){
   curve(ink,[[.619*s,1.044,.133],[1.232*s,1.739,.133],[1.331*s,1.704,.133],[1.182*s,.897,.133],[.676*s,.426,.133]],.024)
   cut(0xff9786,[[.717*s,1.027],[1.224*s,1.605],[1.086*s,.973]],.127,.022,.01)
  }
  egg(0x292533,.309,.491,.696,.261,.227,.064,.018,[.07,.32,-.197],23)
  curve(ink,[[-.891,.733,-.026],[-.744,.754,.384],[-.585,.822,.506],[-.209,.774,.666],[.297,.586,.763],[.663,.456,.487],[.893,.456,-.026]],.028)
  egg(white,-.319,.512,.697,.166,.225,.057,.024,[0,-.39,-.269],23)
  egg(ink,-.271,.492,.763,.062,.096,.017,0,[],17)
  egg(white,-.262,.533,.792,.021,.025,.009,0)
  egg(ink,-.071,.342,.728,.044,.031,.031,0)
  egg(0x922e31,-.055,.157,.627,.149,.162,.061,.017,[.39,0,.097],19)
  egg(0xff857c,-.059,.099,.676,.108,.079,.024,0,[.37,0,0])
  for(const s of [-1,1]){
   egg(0xffab97,s*.493,.321,.586,.073,.038,.032,0,[0,s*.522,0])
  }
 })
 const crown=group(back,0,1.034,0)
 // Two gold-bound flaps and a dome form one hat in all views.
 batch(crown,()=>{
  egg(0x302a31,0,.203,0,.831,.578,.665,.024,[],26)
  egg(0x312b33,0,-.023,0,1.239,.174,.677,.025,[],26)
 })
 const flap=group(crown)
 batch(flap,()=>{
  const line=[[-1.205,.044],[-1.125,.24],[-.837,.301],[-.588,.481],[-.29,.741],[0,.824],[.329,.695],[.585,.467],[.89,.314],[1.15,.264],[1.246,.091],[1.193,-.092],[1.032,-.237],[.763,-.216],[.34,-.101],[-.043,-.062],[-.455,-.108],[-.832,-.221],[-1.041,-.209],[-1.181,-.101]]
  // Rounded brim follows the head in depth.
  const edge=line.map(([x,y])=>[x,y,.634])
  curve(0x29242a,[...edge,edge[0]],.073,.022,10)
  cut(0x302b30,line,.485,.163,0)
  curve(0x282327,edge.slice(0,11).map(([x,y])=>[x,y,.671]),.094,.018,9)
  curve(gold,edge.slice(0,11).map(([x,y])=>[x,y,.746]),.055,.009,10)
  curve(ink,edge.slice(11).map(([x,y])=>[x,y,.674]),.023)
  // Tiny crossed oars and a cat skull stitched to the back.
  for(const side of [-1,1]){
   const x=side*.203
   curve(white,[[-x,.218,.798],[x,.039,.798]],.024)
   for(const y of [.038,.218])egg(white,x,y,.8,.031,.034,.026,0)
  }
  egg(white,0,.37,.79,.172,.135,.035,0,[],18)
  for(const s of [-1,1]){
   cut(white,[[s*.056,.451],[s*.15,.535],[s*.137,.402]],.772,.028,0)
   egg(ink,s*.068,.365,.822,.027,.035,.012,0)
  }
  egg(ink,0,.307,.824,.017,.01,.01,0)
 })
 // Taper the corners around the ears and close the brim in profile.
 const brim=flap.children[0].geometry
 const pts=brim.attributes.position
 for(let i=0;i<pts.count;i++){
  const x=pts.getX(i)
  pts.setZ(i,pts.getZ(i)*(1-.417*x*x))
 }
 const front=flap.clone()
 front.rotation.y=PI
 crown.add(front)
 const home=pivot.position.clone()
 return function row(t,turn,hit,sunk,beat){
  const look=ramp(hit/6)*(sunk?1:1-ramp((hit-19)/8))
  pivot.position.copy(home)
  pivot.position.y+=.031*cos(beat*2)+.044*sin(beat)
  pivot.position.z+=.132*sin(beat)
  pivot.rotation.set(.041*cos(beat),PI*look+turn*.146+.049*sin(t*1.91),.071*sin(beat*.5)+turn*.108+.168*look)
  crown.position.y=1.034+.164*sin(look*PI)+.024*cos(beat)
  crown.rotation.x=.094*sin(look*PI)
  sash.rotation.z=.168+.138*sin(t*11)
  sash.rotation.y=.221*sin(t*6)
  torso.rotation.x=.101*sin(beat)
  crown.rotation.z=.036*sin(beat-.9)-.085*look
 }
}

// A rigid shaft rocks in each rowlock. Hand, arm and water intersection all
// follow the same local axis through the catch, drive and feathered return.
export function rowing(world,boat,b){
 const {batch,bar,egg,cut,curve}=b
 const up=V(0,1,0)
 const rigs=[-1,1].map(side=>{
  const mount=group(boat,.23+side*1.402,1.473,1.28)
  mount.scale.x=side
  batch(mount,()=>{
   bar(0xb77933,[0,-.355,0],[0,-.01,0],.072,.017)
   egg(gold,0,0,0,.128,.133,.151,.023)
  })
  const shaft=group(mount)
  batch(shaft,()=>{
   bar(0xd87a34,[-.648,0,0],[1.63,0,0],.066,.021,.081,16)
   bar(0xfdb05b,[-.643,.028,.044],[1.374,.028,.056],.014,0)
   bar(0x995029,[-.652,0,0],[-.446,0,0],.087,.015)
   egg(white,-.476,.023,.013,.205,.163,.171,.023,[],17)
   egg(cream,-.38,.06,.126,.101,.076,.076,.015)
   curve(0x82533b,[[-.568,-.016,.161],[-.559,-.063,.162],[-.547,-.081,.155]],.009)
   bar(0xffbd42,[1.175,0,0],[1.296,0,0],.086,.015)
  })
  const blade=group(shaft)
  batch(blade,()=>{
   cut(0xd97834,[[1.31,.051],[1.55,.163],[1.883,.195],[2.371,.201],[2.503,.132],[2.542,.002],[2.5,-.135],[2.365,-.197],[1.849,-.189],[1.55,-.152],[1.31,-.055]],-.056,.112,.023)
   curve(0xffb864,[[1.426,.044,.077],[1.872,.139,.077],[2.36,.139,.077]],.017)
   curve(0x8f4225,[[1.56,-.02,.078],[1.956,-.041,.078],[2.271,.006,.078],[2.435,-.017,.078]],.011)
   curve(0xa84923,[[1.913,-.105,.08],[2.115,-.117,.08],[2.294,-.083,.08]],.012)
  })
  const arm=batch(boat,()=>egg(cream,0,0,0,.156,.5,.156,.019,[],17))
  const plume=spray(world,b)
  return {side,mount,shaft,blade,arm,plume,shoulder:V(.23+side*.425,1.681,.672),grip:V(),tip:V(),pivot:V(),axis:V()}
 })
 return (beat,turn,air,t,wave)=>{
  boat.updateWorldMatrix(true,false)
  for(const {side,mount,shaft,blade,arm,plume,shoulder,grip,tip,pivot,axis} of rigs){
   const phase=beat+side*.079+side*turn*.38
   const drive=sin(phase),reach=cos(phase)
   shaft.rotation.set(0,.63*reach-.128,-.54-.265*drive,'YZX')
   blade.rotation.x=.17+.78*Math.max(0,-drive)
   shaft.updateWorldMatrix(true,false)
   grip.set(-.463,.031,0).applyMatrix4(shaft.matrixWorld)
   boat.worldToLocal(grip)
   shoulder.z=.672+.123*sin(beat)
   axis.subVectors(grip,shoulder)
   arm.position.copy(shoulder).lerp(grip,.502)
   arm.scale.y=axis.length()+.232
   arm.quaternion.setFromUnitVectors(up,axis.normalize())
   tip.set(2.524,0,0).applyMatrix4(shaft.matrixWorld)
   pivot.setFromMatrixPosition(mount.matrixWorld)
   const swell=.59*Math.exp(-1.12*(tip.z-wave+.21*sin(tip.x*1.27)+.11*cos(tip.x*2.51))**2)
   const strength=clamp((swell+.09-tip.y)*2.9,0,1)
   plume.visible=strength>0&&air<.14
   if(!plume.visible)continue
   const depth=clamp((pivot.y-swell)/(pivot.y-tip.y),.79,1)
   plume.position.copy(pivot).lerp(tip,depth)
   plume.position.y=swell+.026
   plume.scale.set(side*(.52+.51*strength),strength*(.88+.16*sin(phase*2)),.83)
   plume.rotation.y=side*.13*sin(phase)
   plume.children[1].position.y=.139*sin(phase*2+t*3)
  }
 }
}

export function spray(parent,b){
 const {batch,egg}=b,a=group(parent)
 batch(a,()=>{
  for(let j=0;j<10;j++){
   const q=tau*j/10
   egg(j%3?0xfff5de:0xc2eeff,.435*cos(q),.014,.317*sin(q),.243,.074,.151,0,[0,q,.03],8)
  }
  for(let j=0;j<5;j++){
   const x=.207+j*.11,y=.255+.154*sin(j*2.7)
   egg(0xfff6dd,x,y*.59,.133*j-.28,.107,y*1.144,.096,0,[0,0,-.33-j*.223],11)
  }
 })
 batch(a,()=>{
  for(let j=0;j<8;j++){
   const x=.342+.139*j,y=.22+.538*(sin(j*2)+1)*.5
   egg(white,x,y,.22*cos(j*4),.048,.066+.077*(j%3)/2,.044,0,[0,0,-.37-j*.146],9)
  }
 })
 return a
}

