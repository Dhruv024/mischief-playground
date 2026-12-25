import horizon from './horizon.webp'
import * as T from 'three'
import {paintKit} from './river-paint'
import {kit,group,marine,white,V} from './patch-models'
import {clamp,hazardX} from './river'
import skyURL from './lagoon.webp'
import original from './patch-postcard.webp'
import islands from './river-islands.webp'

// The dock waits for decoding before enabling Set sail. Reuse those same
// pixels on the first frame, including when a replay creates a new GL context.
const artwork=new Map()
export const prepareArt=()=>Promise.all([original,skyURL,islands,horizon].map(async src=>{
 if(artwork.has(src))return
 const image=new Image()
 image.src=src
 await image.decode()
 artwork.set(src,image)
}))
function texture(src){
 const image=artwork.get(src)
 if(!image)return new T.TextureLoader().load(src)
 const map=new T.Texture(image)
 map.needsUpdate=true
 return map
}

const {sin,cos,PI,abs}=Math
// The simulation's lanes are unchanged. Project the same positions for the
// hull, contacts, currents and danger indicators across the open channel.
const lane=23.5,reach=209,travel=.304
// Ease out from the dock over the first 52 frames. Contact times and
// steering stay on the same 30 Hz clock, including the first obstacle.
const along=n=>(n<52?n*n/104:n-26)*travel
const edge=(s,side)=>16.85+.97*sin(.122*s+side)+.58*cos(.354*s+side*2)+.28*sin(.87*s+side)
const turnRiver=`uniform float dist;
 float bend(float z){
  float a=max(0.,-z-6.);
  return a*a/(a+65.)*(.055+.058*sin(dist*.022+.46)+.031*sin(dist*.041+1.));
 }`
const finish=`
 vec3 finish(vec3 rgb,float z){
  float grain=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00583))))-.5;
  rgb=mix(rgb,vec3(.53,.804,.745),smoothstep(25.,213.,-z)*.69);
  return rgb+grain*.026;
 }`
// Only the distant mountains are projected at infinity. All near surfaces
// use the same upstream distance, camera and bend as the moving scenery.
function mapSky(world,U,registry){
 const tex=texture(skyURL),far=texture(horizon)
 registry.push(tex,far)
 const uniforms={...U,sky:{value:tex},farPaint:{value:far}}
 const sky=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  depthWrite:false,depthTest:false,uniforms,
  vertexShader:'varying vec2 v;void main(){v=uv;gl_Position=vec4(position.xy,1.,1.);}',
  fragmentShader:finish+turnRiver+`
  varying vec2 v;uniform float t,aspect;uniform sampler2D sky,farPaint;
  void main(){
   // Keep the summit locked to the reference framing. Only clouds drift.
   float span=min(1.,aspect*.5625);
   float x=.549+(v.x-.549)*span;
   float h=(1.-v.y)*(aspect<1.12?1.023:1.);
   vec3 rgb=texture2D(farPaint,vec2(.50+.89*(x-.549),.689-h*1.604)).rgb;
   vec3 mountain=texture2D(sky,vec2(x,1.-h)).rgb;
   float left=.396+.116*h;
   float right=.731-.193*h;
   float mask=smoothstep(left,left+.036,x)*(1.-smoothstep(right-.032,right,x));
   rgb=mix(rgb,mountain,mask*smoothstep(.133,.148,h)*(1.-smoothstep(.326,.335,h)));
   if(h<.154){
    float cx=x-.048*sin(.146*t);
    vec3 p=texture2D(sky,vec2(cx,1.-h)).rgb;
    float cloud=smoothstep(.58,.84,p.r)*smoothstep(.62,.76,p.b);
    float edge=smoothstep(.245,.262,cx)*(1.-smoothstep(.781,.793,cx));
    float base=.111+.043*smoothstep(.354,.402,cx);
    float lower=1.-smoothstep(base-.011,base,h);
    rgb=mix(rgb,p,cloud*edge*lower);
   }
   gl_FragColor=vec4(finish(rgb,0.),1.);
  }`
 }))
 sky.frustumCulled=false;sky.renderOrder=-20;world.add(sky)

 // Mesh cross-section. uv.x gives the distance past the waterline,
 // uv.y is the side. Keep shoreline highlights glued to the sand.
 function channel(profile,fragment,order){
  const vertices=[],uv=[],faces=[],cols=profile.length
  for(let i=0;i<=256;i++){
   const z=11-i*.5-1.1*Math.max(0,i-168)
   for(let j=0;j<cols;j++){
    const [side,offset,h]=profile[j],k=i*cols+j
    vertices.push(side*offset,h,z);uv.push(offset,side)
    if(i&&j)faces.push(k-1-cols,k-cols,k,k-1-cols,k,k-1)
   }
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(vertices,3))
  g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces)
  const m=new T.Mesh(g,new T.ShaderMaterial({
   side:T.DoubleSide,uniforms,depthWrite:order!==-10,
   vertexShader:turnRiver+`
   uniform float wave;
   varying vec4 pt;
   void main(){
    vec3 p=position;
    float s=p.z-dist,side=uv.y;
    float w=16.85+.97*sin(.122*s+side)+.58*cos(.354*s+side*2.)+.28*sin(.87*s+side);
    p.x+=w*side;
    // Lift the river surface itself. The crest dies out at the sand.
    float crest=p.z-wave+.21*sin(p.x*1.27)+.11*cos(p.x*2.51);
    p.y+=.59*smoothstep(-31.,-25.,wave)*smoothstep(0.,1.65,-uv.x)*exp(-crest*crest*1.12);
    pt=vec4(p.x,p.z,uv.x,side);
    p.x+=bend(p.z);
    gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
   }`,
   fragmentShader:finish+turnRiver+`
   varying vec4 pt;uniform float t,wave;uniform sampler2D sky;
   uniform vec3 wake,attack;
   void main(){
    float x=pt.x,z=pt.y,s=z-dist;
    vec3 rgb;
   `+fragment+`
    gl_FragColor=vec4(finish(rgb,z),1.);
   }`
  }))
  m.frustumCulled=false;m.renderOrder=order;world.add(m)
 }
 const waterProfile=[]
 for(const side of [-1,1])for(let j=0;j<=14;j++){
  waterProfile.push([side,side<0?-j:j-14,0])
 }
 channel(waterProfile,`
    float current=t+sin(x*.64+t)*.085;
    float phase=fract(-s*.053-current*.048+sin(.91*x+t)*.009);
    float u=.5+.447*sin(.112*x+sin(.77*z-t*.9)*.056+.035*cos(1.19*x+t));
    vec3 base=texture2D(sky,vec2(u,.019+phase*.36)).rgb;
    vec3 other=texture2D(sky,vec2(.965-u,.018+fract(phase+.5)*.36)).rgb;
    rgb=mix(other,base,smoothstep(.0,.30,min(phase,1.-phase)));
    rgb=rgb*vec3(.8,.973,.943)+vec3(.04,.006,.026);
    rgb=mix(rgb,vec3(.30,.76,.78),smoothstep(23.,142.,-z)*.55);
    float noise=sin(x*4.8+sin(z*5.+t*3.)+t)+sin(z*6.-t*11.);
    float a=-pt.z+.06*sin(3.5*s+t)+.026*noise;
    if(a<1.85+.27*noise)rgb*=vec3(.59,.84,.82);
    if(a<.23||abs(a-.59)<.063+.047*noise)rgb=vec3(1.,.972,.851);
    float dx=x-wake.x+z*wake.y+.056*sin(z*4.-t*7.);
    if(length(vec2(dx,z*.68))<1.51+noise*.071)rgb*=vec3(.52,.76,.82);
    if(z>.04&&z<9.){
     float r=abs(dx)-(1.12+z*.61);
     float streak=sin(8.*z-t*13.+dx*2.)+.68*cos(dx*14.+sin(z*7.)-t*5.);
     float froth=abs(r+.135*noise+.034*streak);
     float push=smoothstep(.04,.61,z)*(1.-smoothstep(.12,.55,wake.z-.24*z));
     vec3 cream=vec3(1.,.948,.843);
     float trail=1.-smoothstep(.53,.62,froth-.124*noise);
     rgb=mix(rgb,vec3(.39,.84,.88),push*trail*.78);
     float foam=1.-smoothstep(.195,.253,froth-.088*noise-.075*streak);
     if(abs(froth-.53)<.063+.044*streak&&noise>-.26)foam=.89;
     rgb=mix(rgb,cream,push*foam);
    }
    if(abs(z-wave)<3.){
     float crest=z-wave+.21*sin(x*1.27)+.11*cos(x*2.51);
     float face=smoothstep(-31.,-25.,wave)*smoothstep(0.,1.65,a)*(1.-smoothstep(.42,2.2,abs(crest)));
     float froth=abs(crest+.073*noise);
     float white=1.-smoothstep(.25,.39,froth);
     white+=.86*(1.-smoothstep(.025,.115,abs(froth-.61)))*smoothstep(.12,.6,noise);
     vec3 curl=mix(rgb*vec3(.66,.78,.91),vec3(.25,.85,.96),smoothstep(-.9,.36,crest));
     rgb=mix(rgb,mix(curl,vec3(1.,.969,.88),min(1.,white)),face);
    }
    if(attack.z>0.){
     float danger=smoothstep(-2.65,-1.9,z+.11*noise)*(1.-smoothstep(attack.y-.22,attack.y+.16,abs(x-attack.x)+.044*noise));
     rgb=mix(rgb,vec3(1.,.145,.07),danger*(.54+.16*sin(13.*t)));
    }
 `,-10)
 for(const side of [-1,1]){
  channel([[0,0],[.27,.53],[.78,.92],[1.09,1.1],[1.46,1.25],[4.1,1.39],[9,1.6],[16,3.6],[68,5]].map(([a,h])=>[side,a,h]),`
    float d=pt.z;
    float b=s+pt.w*5.;
    float near=1.-smoothstep(12.,74.,-z);
    float lip=.91+.096*sin(4.*b)+near*(.119*sin(7.*b)+.075*sin(12.*b));
    float vein=fract(.214*b+.143*d+.018*sin(b*2.)+.089*sin(b*.72));
    float scratch=fract(1.1*b+sin(2.*b)+d*1.8);
    vec3 grain=texture2D(sky,vec2(.5+.36*sin(b*.39),.06+.287*abs(sin(d*.69)))).rgb;
    rgb=mix(vec3(.96,.72,.48),vec3(1.,.856,.594),smoothstep(0.,.3,vein));
    float aa=min(.18,fwidth(b)*.34);
    float stripe=1.-smoothstep(.003,.012+aa,min(vein,1.-vein));
    rgb=mix(rgb,vec3(.193,.143,.1),stripe*(1.-aa*3.));
    if(d>lip-.056)rgb=vec3(.185,.138,.114);
    if(d>lip){
      rgb=mix(vec3(.137,.462,.232),vec3(.765,.886,.242),smoothstep(lip,lip+.33,d));
      rgb*=.92+.073*sin(1.91*d+.74*b)+.036*sin(5.*b);
      if(scratch<.128&&cos(3.*d+b)>.79)rgb*=vec3(1.-.21*near,1.-.12*near,1.-.26*near);
      if(d>6.3+.54*sin(b*.75))rgb*=vec3(.54,.82,.83);
    }
    rgb+=.44*(grain.g-.69);
  `,-9)
 }
}
function makeWorld(world,U,registry,trip){
 const mat=new T.ShaderMaterial({
  uniforms:U,
  vertexShader:turnRiver+`attribute vec3 tint;varying vec3 paint;varying float z;
   void main(){
    vec4 local=vec4(position,1.);
    #ifdef USE_INSTANCING
     local=instanceMatrix*local;
    #endif
    vec4 p=modelMatrix*local;
    vec3 n=normalize(mat3(modelMatrix)*normal);
    float light=dot(n,normalize(vec3(-.56,.93,.48)));
    vec3 shade=light<-.25?vec3(.62,.61,.72):light<.14?vec3(.81,.79,.86):light>.86?vec3(1.046,1.042,1.):vec3(1.);
    paint=tint*mix(vec3(1.),shade,tint.r>.97?.53:1.);z=p.z;p.x+=bend(z);gl_Position=projectionMatrix*viewMatrix*p;
   }`,
  fragmentShader:finish+'varying vec3 paint;varying float z;void main(){gl_FragColor=vec4(finish(paint,z),1.);}'
 })
 mapSky(world,U,registry)
 const b=kit(mat),art=paintKit(world,U,registry,turnRiver,finish,texture)
 const {hero:boat,head,blink,scarf,hat,alert,oars,splashes,shark,beast,set:props}=art
 const danger=marine(world,b)
 registry.push(...Object.values(danger).map(m=>m.geometry))
 for(const [id,obj] of art.objects.entries())danger[id]=obj
 const copy=(src,parent=world,x=0,y=0,z=0,k=1,angle=0)=>{
  const obj=src.clone();parent.add(obj);obj.position.set(x,y,z);obj.scale.setScalar(k);obj.rotation.y=angle;return obj
 }
 const {batch,egg,curve,bar}=b
 const groups=[]
 // Recycle well behind the camera. Both rows remain rooted in the berm.
 for(const side of [-1,1]){
  for(let i=0;i<16;i++){
   const j=i+trip+(side===1?3:0)
   const kinds=['coconut','coconut','palm','tree0','coconut','palm','coconut','tree2']
   function plant(name,offset,phase,k,y,back=false){
    const tree=copy(props[name],world,0,0,0,k)
    if(side===1)tree.scale.x=-k
    groups.push({side,phase:phase+i*15+side*3,offset,y,tree,back})
   }
   const kind=kinds[j%kinds.length]
   if(j%5!==3)plant(kind,4.86+1.4*cos(i),2.84*sin(i*2),1.13+.31*sin(i*4),1.22)
   if(j%4!==2)plant('bush',9.72,6,2.31+.37*sin(i*2),1.12,true)
   if(j%3)plant('bush',13.9,-1,2.63+.24*cos(i*3),1.85,true)
   if(j%2)plant('bush',5.61,9.1,1.97,1.04)
   if(j%3===1)plant('coconut',14.67,4,1.48+.27*sin(i*2),2.75,true)
   if(j%2===0)plant('pebble',1.98,5,1.77+.32*sin(i*2),1.17)
   if(j%3===1)plant('flower',2.87,3.8,.85,1.19)
   if(j%3!==1)plant('pebble',.17,7.7+2*sin(i),2.49+.51*cos(i),.045)
  }
 }
 const landmarks=[]
 function place(name,side,distance,k,offset){
  const a=copy(props[name],world,0,0,0,k)
  if(name==='hut'){
   copy(props.coconut,a,-7.56,.13,1.32,1.17)
   copy(props.bush,a,-6.44,.49,1.46,1.4)
   copy(props.flower,a,-6.16,.5,1.63,1.08)
  }
  if(name==='falls'){
   a.scale.x=k*side
   a.rotation.y=-side*.11
   copy(props.bush,a,-4.16,-.12,.56,1.28)
   copy(props.bush,a,5.32,.05,.56,1.85)
   copy(props.coconut,a,-1.13,5.03,-1.23,.84).scale.x=-.84
   copy(props.flower,a,4.71,.27,1.12,.9)
   copy(props.pebble,a,-2.61,-.09,1.22,.89)
   copy(props.bush,a,7.41,.69,1.3,2.67)
   copy(props.bush,a,7.18,3.71,.42,2.14)
  }
  landmarks.push({a,side,distance,courseDistance:distance,offset,name})
 }
 const route=['hut','pier','beacon','windmill','falls','pier','windmill','beacon','falls']
 // Swap the starting landmark for repeat trips. Pass the boathouse only once.
 const alt=[0,1,3,2][trip%4]
 const first=route[alt];route[alt]='hut'
 place(first,-1,33,first==='hut'?1.57:1.85,.04)
 place('falls',1,36,1.26,5.57)
 route.shift()
 for(let i=0;i<route.length;i++){
  const side=(i+trip)%3===1?-1:1,name=route[i]
  place(name,side,96+i*61,name==='falls'?1.38:1.68,name==='pier'?.8:name==='falls'?5.13:name==='beacon'?1.7:3.6)
 }
 const treasure=copy(props.island)
 // Low ribbons of whitewater wrap the hull and the moving hazards.
 function ripple(parent,w,h){
  return batch(parent,()=>{
   for(let j=0;j<12;j++){
    const a=j*.524
    const pts=[0,.21,.39,.56].map(f=>[w*cos(a+f),.021*sin(a*6+f*4),h*sin(a+f)])
    curve(white,pts,.025+.011*(1+sin(7*j)),0,5)
    if(j%2)egg(white,w*cos(a),.051,h*sin(a),.078,.064,.06,0,[],7)
   }
  })
 }
 for(const mark of landmarks){
  if(mark.name==='falls'){
   const ripples=ripple(mark.a,2.33,.75)
   ripples.position.set(-.26,.02,.39)
   mark.ripples=ripples
  }
 }
 const surf=ripple(boat,1.35,.78);surf.position.set(.2,-.492,1.42)
 const churn=ripple(shark,1.42,.644);churn.position.set(0,.225,.26)
 // Thin, broken pools of reflected colour follow the moving waterline.
 const shadow=new T.Mesh(new T.PlaneGeometry(4.8,3.2),new T.ShaderMaterial({
  uniforms:U,transparent:true,depthWrite:false,
  vertexShader:turnRiver+`varying vec2 st;void main(){
   st=uv;vec4 p=modelMatrix*vec4(position,1.);p.x+=bend(p.z);
   gl_Position=projectionMatrix*viewMatrix*p;
  }`,
  fragmentShader:`uniform float t;varying vec2 st;
   void main(){
    vec2 uv=st-.5;
    uv.x+=.049*sin(39.*uv.y+5.*t);
    float r=length(uv*vec2(2.3,2.42))+.064*sin(32.*uv.x+t)+.07*sin(17.*uv.y+5.*t);
    float a=(1.-smoothstep(.85,1.,r))*(.31+.108*sin(uv.y*26.+t*5.));
    gl_FragColor=vec4(.012,.214,.39,a);
   }`
 }))
 shadow.rotation.x=-PI/2;shadow.position.set(-.11,-.128,.77)
 const obstacles=Array.from({length:48},()=>{
  const a=group(world)
  const pool=shadow.clone();a.add(pool)
  return {a,pool,obj:null}
 })
 const tentacles=Array.from({length:4},()=>copy(danger.arm))
 const warning=batch(world,()=>{
  bar(0xff4423,[0,.9,0],[0,1.73,0],.124,.036,.2)
  egg(0xff4423,0,.529,0,.153,.151,.15,.029)
 })
 let turn=0,cameraX=0,heel=0,heelSpeed=0,prev=0,lastAspect=0
 return function draw(s,n,x,v,air,camera,aspect){
  const t=n/30,dt=clamp(t-prev,0,.12),dist=along(n)
  prev=t;const hit=s.hit?n-s.hit:99,portrait=aspect<1.12
  U.aspect.value=aspect;U.t.value=t;U.dist.value=dist
  if(aspect!==lastAspect){
   lastAspect=aspect
   // Let both landmarks fit the narrower horizontal field of a phone.
   // Move them along their own banks, keeping the collision course intact.
   for(let i=0;i<2;i++){
    const mark=landmarks[i]
    const fit=(i?48:40)/aspect-14.7
    mark.distance=portrait?clamp(fit,mark.courseDistance,i?73:62):mark.courseDistance
   }
  }
  for(const {side,phase,offset,tree,y,back} of groups){
   const z=11-((phase-dist+2400)%240)
   tree.visible=z>-reach&&(back||!landmarks.some(o=>{
    if(o.side!==side)return false
    const ahead=z-dist+o.distance
    if(portrait&&o===landmarks[1]&&ahead>0&&ahead<29)return true
    return abs(ahead)<(o.name==='hut'?8.9:o.name==='falls'?10.2:6.8)
   }))
   if(!tree.visible)continue
   tree.position.set(side*(edge(z-dist,side)+offset),y,z)
   tree.rotation.z=.014*sin(t*1.8+phase)
  }
  for(const {a,distance,side,offset,name,ripples} of landmarks){
   if(ripples)ripples.scale.set(1+.079*sin(t*6),1,1+.21*sin(t*8))
   a.position.x=(edge(-distance,side)+offset)*side
   a.position.z=dist-distance;a.visible=a.position.z<10&&a.position.z>-reach
   a.position.y=name==='windmill'?1.11:name==='falls'?1.39:name==='hut'?.06:.01
  }
  treasure.position.z=dist-along(1800)-6;treasure.visible=n>1220
  const surge=s.waves.find(f=>abs(f-n)<102)
  U.wave.value=surge===undefined?99:(n-surge)*travel
  let count=0,near=false
  function floatObject(id,u,z,size,seed){
   const h=obstacles[count++]
   if(h.id!==id){
    if(h.obj)h.a.remove(h.obj)
    h.id=id;h.obj=copy(danger[id],h.a)
   }
   h.a.visible=true
   h.a.scale.setScalar(size)
   const crest=z-U.wave.value+.21*sin(u*1.27)+.11*cos(u*2.51)
   const swell=.59*Math.exp(-crest*crest*1.12)*clamp((U.wave.value+31)/6,0,1)
   h.a.position.set(u,.018+swell,z)
   const oscillation=sin(t*3.8+seed)
   h.obj.position.y=id===2?.08:.029*oscillation
   h.obj.rotation.set(id===2?0:-.133,.036*sin(t*3+seed),id===1?.041*oscillation:0)
   h.pool.visible=id!==2
   h.pool.position.y=-.16-.082*oscillation
  }
  // Frame the dock with shoals outside the player's path. The eddy
  // behind the jetty dissipates as the timed obstacle course approaches.
  if(dist<15){
   const z=dist-10.5,spread=dist*.2+.98*Math.max(0,dist-3.)
   const front=portrait?.62:1
   floatObject(0,-7.51*front-spread,z,1.89*front,3)
   floatObject(1,8.23*front+spread,z+.84,1.43*front,1)
   const ebb=clamp((n-20)/19,0,1)
   if(ebb<1)floatObject(2,2.95*front,dist-49,3.08*front*(1-ebb*ebb*(3-2*ebb)),2)
  }
  for(const o of s.rows){
   const age=n-o.t
   if(age < -352||age>22)continue
   const u=(hazardX(o,age)-300)/lane
   const fade=clamp((age+352)/120,0,1)*clamp((n-29)/17,0,1)
   if(!fade)continue
   const scale=[1.39,1.44,1.09,1.28][o.id]
   floatObject(o.id,u,dist-along(o.t),fade*scale,o.x)
   if(abs(u-x)<3.1&&age>-17&&age<4)near=true
  }
  while(count<obstacles.length)obstacles[count++].a.visible=false
  const a=s.swings.at(-1),age=a?n-a.t:-100
  const panic=age>=-43&&age<9||near||air>.18||n>=1500
  const aim=a?(a.x-300)/lane:0
  const strike=age>=-43&&age<15
  warning.visible=strike&&age<0
  warning.position.set(aim,3.35+.13*sin(t*13),.89)
  U.attack.value.set(aim,(a?.kraken?74:58)/lane,strike&&age<6?1:0)
  // A curious shark paces the boat; attacks always target the marked water.
  const cameo=n<133
  const chase=strike&&!a.kraken
  shark.visible=cameo||chase
  const side=aim>0?1:-1
  const lunge=clamp(-age/32,0,1)
  if(cameo){
   shark.position.set(x-(portrait?3.93:5.34)-.17*sin(t*1.77),-.673+.068*sin(t*4)-Math.max(0,n-99)*.12,1.93+.21*sin(t*2.4))
   shark.rotation.set(-.17,.04*sin(t),.059*sin(t*3));shark.scale.x=1
  }else if(chase){
   shark.position.set(aim+side*3.5*lunge,.16-.17*Math.max(0,age-3)+.13*cos(t*7),lunge*1.8+.25)
   shark.rotation.set(-.17,.048*sin(5*t),.12*cos(6*t));shark.scale.x=-side
  }
  const kraken=n>=1499&&n<1795
  const bossX=x+((s.seq[2]%2?1:-1)*(portrait?3.21:4.7))
  beast.visible=kraken
  beast.position.set(bossX,.08+sin(t*3)*.19-Math.max(0,1524-n,n-1764)*.105,1.82)
  beast.rotation.y=x>bossX?.106:-.106;beast.position.y-=1.45
  tentacles.forEach((arm,j)=>{
   arm.visible=kraken
   arm.position.set(bossX-2.95+2*j,beast.position.y+.15,.96+.6*sin(t*2+j))
   arm.rotation.z=sin(t*4+j)*.44
   if(j===3){
    arm.visible=kraken&&strike
    arm.position.set(aim,.34-3.32*lunge-.17*Math.max(0,age),.61)
   }
  })
  turn+=(v-turn)*(1-Math.exp(-dt*7))
  const lift=sin(t*3.61)*.046+sin(t*6)*.029
  const since=n-s.landed
  const landing=since>=0&&since<15?-.17*sin(since*.43)*Math.exp(-since*.125):0
  boat.position.set(x,lift+air+landing,0)
  const heelTarget=turn*.1+(v-turn)*.29+.036*sin(t*3.44)
  for(let delta=dt;delta>0;delta-=.01){
   const h=Math.min(.01,delta)
   heelSpeed+=((heelTarget-heel)*104-11*heelSpeed)*h;heel+=heelSpeed*h
  }
  boat.rotation.set(.03*cos(t*3.6)+s.vz*.00013,-turn*.27,heel+(hit<15?.22*sin(hit*.79)*(1-hit/15):0),'YXZ')
  U.wake.value.set(x+.15,turn*.31,air)
  surf.visible=air<.15;surf.scale.x=1+.04*sin(t*9)
  churn.scale.x=1+.06*sin(t*6)
  head.rotation.z=.027*sin(t*3)+(panic?.026*sin(t*11):0)
  head.rotation.y=turn*.094+.043*sin(t*1.56)
  blink.visible=t%3.27>3.15
  alert.visible=(panic||cameo)&&sin(t*6)>-.3
  scarf.rotation.z=.084*sin(10*t);scarf.rotation.y=.073*sin(t*7)
  hat.position.y=.804+Math.max(0,hit*(23-hit))*.012
  hat.rotation.z=hit<23?hit/23*2*PI:0
  oars.forEach((o,i)=>{
   const side=i?1:-1
   o.rotation.y=side*.34*sin(t*6)+.11*turn
   o.rotation.z=side*.068*sin(t*6+1.74)+turn*.018
  })
  splashes.forEach((a,i)=>{
   const u=(t*1.88+i*.69)%1
   a.visible=air<.24
   a.position.copy(a.userData.home)
   if(i<2){a.position.y+=.094+.128*sin(t*6+1.74);a.rotation.z=.04*sin(t*6);a.position.x+=(i?-.095:.095)}
   else{
    a.position.y+=.12-1.64*(u-.5)**2
    a.position.x+=(i<5?-1:1)*(u-.45)*.31
    a.scale.setScalar(.24+.76*sin(u*PI))
   }
  })
  cameraX+=(x-cameraX)*(1-Math.exp(-7*dt))
  const gain=clamp((n-29)/64,0,1)*(1-clamp((n-1730)/53,0,1))
  const rise=gain*gain*(3-2*gain)
  const margin=portrait?1.75:Math.min(4.7,aspect*2.69)
  const follow=portrait?.93:.71
  camera.position.set(clamp(cameraX*follow,x-margin,x+margin),portrait?7.67+rise*.82:4.64+rise*.74,portrait?14.7:11.28+rise*1.67)
  camera.rotation.set(portrait?-.253:-.155,0,0)
 }
}

export function openLagoon(canvas,trip=0){
 const gl=canvas.getContext('webgl2',{antialias:true,alpha:false,powerPreference:'high-performance'})
 if(!gl)return null
 const renderer=new T.WebGLRenderer({canvas,context:gl,antialias:true,alpha:false})
 const world=new T.Scene(),camera=new T.PerspectiveCamera(44,16/9,.18,244)
 const registry=[]
 const U={aspect:{value:1},dist:{value:0},wave:{value:99},t:{value:0},wake:{value:V()},attack:{value:V()}}
 const scene=makeWorld(world,U,registry,trip)
 let width=0,height=0,px=Math.min(window.devicePixelRatio||1,1.65),samples=0,cost=0
 return {
  paint(s,alpha,last){
   const w=canvas.clientWidth,h=canvas.clientHeight
   if(!w||!h)return
   if(width!==w||height!==h){
    width=w;height=h
    const scale=Math.min(px,1600/w,1090/h)
    renderer.setSize(Math.round(w*scale),Math.round(h*scale),false)
    camera.aspect=w/h;camera.fov=w/h<1.12?62:44;camera.updateProjectionMatrix()
   }
   const mix=(a,b)=>a+(b-a)*alpha
   const n=s.end?s.frame:Math.max(0,s.frame-1+alpha)
   // Height, like lateral position, is stored in hundredths of a paper unit.
   scene(s,n,(mix(last.x,s.x)/100-300)/lane,mix(last.v,s.v)/1050,mix(last.air,s.air)/6600,camera,camera.aspect)
   const now=performance.now()
   renderer.render(world,camera)
   cost+=performance.now()-now
   if(++samples===80){
    if(cost>1350&&px>.82){px*=.8;width=0}
    samples=cost=0
   }
  },
  close(){
   const resources=new Set(registry)
   world.traverse(a=>{if(a.geometry)resources.add(a.geometry);if(a.material)resources.add(a.material);if(a.isInstancedMesh)a.dispose()})
   resources.forEach(r=>r.dispose());renderer.dispose();renderer.forceContextLoss()
  }
 }
}

