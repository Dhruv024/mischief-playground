import * as T from 'three'

// Batch each independently animated part into one inked mesh.
export const ink=0x211925,white=0xfff1d9,gold=0xffbd27,red=0xf54936,wood=0xbf6938,leaf=0x9adc44
export const V=(...a)=>new T.Vector3(...a)
export function group(parent,x=0,y=0,z=0){
 const a=new T.Group();parent.add(a);a.position.set(x,y,z);return a
}
const pi=Math.PI
export function kit(mat){
 let pos=[],norm=[],col=[],idx=[]
 const base=new Map()
 function geo(key,f){if(!base.has(key))base.set(key,f());return base.get(key)}
 function add(g,color,x,y,z,w,h,d,r,edge){
  const m=new T.Matrix4().compose(V(x,y,z),r instanceof T.Quaternion?r:new T.Quaternion().setFromEuler(new T.Euler(...r)),V(w,h,d))
  const normal=new T.Matrix3().getNormalMatrix(m)
  const a=g.attributes.position,b=g.attributes.normal,start=pos.length/3
  const p=V(),n=V(),k=[(color>>16)/255,((color>>8)&255)/255,(color&255)/255]
  for(let pass=0;pass<=(edge?1:0);pass++){
   const offset=start+a.count*pass
   for(let i=0;i<a.count;i++){
    p.fromBufferAttribute(a,i).applyMatrix4(m);n.fromBufferAttribute(b,i).applyMatrix3(normal).normalize()
    if(pass){
     if(g.type==='BoxGeometry')p.addScaledVector(V(Math.sign(a.getX(i)),Math.sign(a.getY(i)),Math.sign(a.getZ(i))).applyQuaternion(r instanceof T.Quaternion?r:new T.Quaternion().setFromEuler(new T.Euler(...r))),edge)
     else p.addScaledVector(n,edge)
     col.push(.099,.075,.12)
    }else col.push(...k)
    pos.push(p.x,p.y,p.z);norm.push(n.x,n.y,n.z)
   }
   const index=j=>offset+(g.index?g.index.array[j]:j)
   for(let j=0;j<(g.index?.count||a.count);j+=3)idx.push(index(j),index(j+(pass?2:1)),index(j+(pass?1:2)))
  }
 }
 function batch(parent,build){
  build()
  const g=new T.BufferGeometry()
  for(const [name,values] of [['position',pos],['normal',norm],['tint',col]])g.setAttribute(name,new T.Float32BufferAttribute(values,3))
  g.setIndex(idx);pos=[];norm=[];col=[];idx=[]
  const mesh=new T.Mesh(g,mat);parent.add(mesh);return mesh
 }
 function egg(k,x,y,z,w,h=w,d=w,e=.022,r=[],q=14){
  add(geo(q,()=>new T.SphereGeometry(1,q,Math.max(6,q*.68|0))),k,x,y,z,w,h,d,r,e)
 }
 function box(k,x,y,z,w,h,d,e=.024,r=[]){add(geo('box',()=>new T.BoxGeometry()),k,x,y,z,w,h,d,r,e)}
 function bar(k,a,b,r,e=.014,r2=r,q=10){
  const u=V(...a),v=V(...b),dir=v.clone().sub(u)
  const o=u.lerp(v,.5),rot=new T.Quaternion().setFromUnitVectors(V(0,1,0),dir.clone().normalize())
  add(geo('c'+q+':'+r2/r,()=>new T.CylinderGeometry(r2/r,1,1,q)),k,o.x,o.y,o.z,r,dir.length(),r,rot,e)
 }
 function curve(k,pts,r,e=0,q=6){
  const g=new T.TubeGeometry(new T.CatmullRomCurve3(pts.map(a=>V(...a))),pts.length*2,r,q,false)
  add(g,k,0,0,0,1,1,1,[],e)
 }
 function ring(k,x,y,z,r,s,e=.014,rot=[]){
  add(new T.TorusGeometry(r,s,8,24),k,x,y,z,1,1,1,rot,e)
 }
 function cut(k,pts,z,d,e=.02){
  const shape=new T.Shape(pts.map(([x,y])=>new T.Vector2(x,y)))
  const g=new T.ExtrudeGeometry(shape,{depth:d,bevelSize:.015,bevelThickness:.015,bevelSegments:1})
  add(g,k,0,0,z,1,1,1,[],0)
  if(e)curve(ink,[...pts,pts[0]].map(([x,y])=>[x,y,z+d+.016]),e)
 }
 return {batch,egg,box,bar,curve,ring,cut}
}
export function captain(scene,b){
 const {batch,egg,box,bar,curve,ring,cut}=b
 const boat=group(scene)
 batch(boat,()=>{
  // Tapered planked hull, curved gunwales and brass anchor.
  for(let j=0;j<5;j++){
   const y=-.16+j*.218,w=1.12+.082*j
   const rim=[[-w,y,1.46],[0,y+.085,1.57],[w,y,1.46]]
   for(const s of [-1,1]){
    const pts=[[s*w,y,1.46],[s*(w+.045),y,.3],[s*w*.76,y,-1.15],[s*.06,y+.22,-2.04]]
    curve(j===4?gold:wood,pts,j===4?.138:.122,.019,10)
    if(j===2)bar(0x934b26,[s*1.13,.04,1.38],[s*1.38,.66,1.51],.087,.016)
   }
   curve([wood,0xe47e32,0xfa933f,0xf9a443,gold][j],rim,j===4?.15:.13,.017,12)
  }
  box(0x754226,0,.14,0,2.18,.17,2.65)
  for(const s of [-1,1]){
   bar(wood,[s*1.08,-.04,1.64],[s*1.32,.64,1.66],.085,.02)
   egg(gold,s*1.31,.72,1.61,.043,.043,.043,.01)
   curve(0xad522c,[[s*.27,.35,1.69],[s*.65,.38,1.66],[s*.88,.34,1.63]],.009)
  }
  ring(gold,0,.9,1.756,.104,.05,.02)
  bar(gold,[0,.22,1.77],[0,.81,1.77],.063,.023)
  bar(gold,[-.24,.68,1.77],[.24,.68,1.77],.046,.022)
  curve(gold,[[-.43,.46,1.77],[-.32,.32,1.77],[0,.2,1.77],[.32,.32,1.77],[.43,.46,1.77]],.056,.022)
  for(const s of [-1,1])cut(gold,[[s*.34,.45],[s*.46,.58],[s*.51,.38]],1.72,.086,.017)
 })
 batch(boat,()=>{
  for(const [y,w] of [[.12,1.1],[.345,1.23],[.56,1.28],[.841,1.35]]){
   curve(0x6d321c,[[-w,y,1.66],[0,y+.085,1.722],[w,y,1.66]],.011)
  }
  for(const s of [-1,1]){
   egg(gold,s*1.22,.449,1.74,.041,.044,.033,.009)
   curve(0x883a1e,[[s*.42,.28,1.7],[s*.59,.271,1.69],[s*.92,.21,1.66]],.008)
   curve(0x914c28,[[s*.61,.494,1.701],[s*.76,.483,1.68],[s*1.04,.461,1.66]],.008)
  }
 })
 const body=group(boat,0,1.03,0)
 batch(body,()=>{
  egg(white,0,.02,0,.585,.72,.48,.028)
  curve(white,[[-.23,-.04,.46],[-.07,-.12,.49],[.1,-.05,.49],[.17,.095,.47]],.082,.019)
  egg(white,.17,.095,.47,.082,.086,.082,.016)
  egg(red,0,.52,0,.66,.17,.52,.026,[0,0,-.04])
  egg(red,.38,.455,.46,.13,.12,.11)
 })
 const scarf=batch(body,()=>{
  cut(red,[[0,0],[.32,.12],[.88,.21],[.75,.08],[.79,.01],[.4,-.1],[.04,-.11]],0,.055)
  cut(0xe2392a,[[0,0],[.39,-.16],[.57,-.4],[.24,-.32],[0,-.1]],-.06,.04)
 })
 scarf.position.set(.46,.48,.36)
 const head=group(body,0,1.16,.02)
 batch(head,()=>{
  egg(white,0,0,0,.89,.692,.71,.039,[],32)
  for(const s of [-1,1]){
   cut(white,[[s*.56,.56],[s*.988,1.245],[s*.851,.43]],-.135,.426)
   cut(0xff9a83,[[s*.684,.61],[s*.931,1.103],[s*.792,.589]],.312,.01,0)
   for(const j of [0,1])curve(ink,[[s*.63,-.09-j*.11,.49],[s*.89,-.04-j*.13,.41],[s*1.08,-.05-j*.17,.4]],.018)
  }
  egg(ink,0,-.025,.726,.056,.035,.035,0)
  egg(0x2a2529,.354,.039,.661,.263,.264,.062,.018,[0,.39,0],24)
  curve(ink,[[-.35,.53,.395],[-.14,.32,.63],[.24,.13,.719],[.59,.02,.55],[.81,-.17,.32]],.024)
  curve(ink,[[.14,.234,.683],[.38,.224,.625],[.605,.18,.5]],.022)
 })
 const eye=group(head,-.323,.083,.667)
 eye.rotation.y=-.31
 batch(eye,()=>egg(0xfffaf0,0,0,0,.177,.233,.042,.016,[],22))
 const pupil=batch(eye,()=>{egg(ink,0,0,.04,.071,.111,.026,0);egg(white,.02,.05,.065,.02,.025,.012,0)})
 const mouth=batch(head,()=>{
  egg(0x712636,0,0,0,.14,.16,.024,.018)
  egg(0xff8879,0,-.063,.023,.119,.095,.018,0)
 })
 mouth.position.set(0,-.262,.68);mouth.rotation.x=.38
 const cap=group(head,0,.485,.02)
 batch(cap,()=>{
  egg(0x302738,0,.015,0,1.285,.18,.86,.033,[],24)
  egg(0x302834,0,.19,0,.94,.56,.7,.026)
  const pts=[[-1.28,.07],[-1.26,.34],[-1.08,.42],[-.77,.46],[-.32,.836],[0,.9],[.32,.836],[.77,.46],[1.08,.42],[1.26,.34],[1.28,.07],[1.12,-.13],[.63,.055],[0,.173],[-.63,.055],[-1.12,-.13]]
  cut(0x302a31,pts,.12,.488,.026)
  curve(gold,pts.slice(0,11).map(([x,y])=>[x*.975,y-.007,.644]),.062,.024,10)
  egg(white,0,.52,.65,.157,.125,.04,0)
  for(const s of [-1,1]){
   egg(white,s*.122,.63,.655,.042,.08,.025,0,[0,0,-s*.53])
   egg(ink,s*.067,.518,.696,.022,.027,.01,0)
   bar(white,[-.195,s*.07+.319,.659],[.195,-s*.07+.319,.659],.018,0)
   for(const j of [-1,1])egg(white,s*.195,j*.07+.319,.659,.034,.03,.023,0)
  }
 })
 const oars=[-1,1].map(s=>{
  batch(boat,()=>egg(white,s*.583,1.312,.158,.264,.171,.166,.019))
  const pivot=group(boat,s*1.08,1.28,.18)
  batch(pivot,()=>{
   bar(0xf6ab50,[0,0,0],[s*1.81,-1.05,.34],.059,.021)
   egg(0xe88838,s*1.57,-.94,.31,.53,.169,.253,.024,[0,-s*.18,-s*.54])
   egg(white,0,0,0,.217,.184,.203,.025)
   curve(white,[[0,0,0],[-s*.28,.07,0],[-s*.64,.025,-.03]],.161,.024)
  })
  return pivot
 })
 return {boat,body,head,cap,scarf,eye,pupil,mouth,oars}
}

export function scenery(scene,b){
 const {batch,egg,box,bar,curve,ring,cut}=b, models={}
 function model(name,f){models[name]=batch(scene,f);scene.remove(models[name])}
 const rock=(x,y,z,r)=>egg(0xa298a1,x,y,z,r,r*.9,r,.03,[.3,.15,.46],7)
 const foliage=(x,y,z,k,r)=>egg(k,x,y,z,r,.8*r,r,.034,[],8)
 function palm(){
  curve(0xdda059,[[0,-.4,0],[.075,1,0],[.44,2.39,0],[1,3.6,0]],.18,.034)
  for(let i=0;i<6;i++)bar(wood,[.06+i*i*.019,i*.5+.66,0],[.07+i*i*.019,i*.5+.72,0],.194,0)
  for(let i=0;i<7;i++){
   const a=i*2*pi/7,dx=Math.cos(a),dz=Math.sin(a),h=4.34+.32*Math.cos(i*3)
   const pts=[[1,3.53,0],[1+dx*.81,h-.15,dz*.81],[1+dx*1.56,h-.3,dz*1.56],[1+dx*2.08,3.37,dz*2.08]]
   curve(i%2?0x64b945:leaf,pts,.233,.028)
   egg(i%2?0x69c450:leaf,1+1.4*dx,h-.39,1.4*dz,.865,.171,.451,.02,[0,-a,-.31])
   bar(leaf,pts[3],[1+dx*2.32,2.9,dz*2.32],.219,.018,.016)
   egg(0x8b5037,1+dx*.28,3.42,dz*.28,.229,.235,.22,.022,[],7)
  }
 }
 model('palm',palm)
 for(let i=0;i<3;i++)model('tree'+i,()=>{
  bar(wood,[0,-.45,0],[0,2,0],.2,.032,.136)
  const color=[0x54bc72,0xaade3d,0x138566][i]
  if(i===2)for(let j=0;j<3;j++)bar(color,[0,1+j,0],[0,3.27+j,0],1.41-j*.28,.036,.06)
  else{
   foliage(0,2.9,0,color,1.44)
   for(let j=0;j<6;j++)foliage(Math.cos(j*1.05),2.08+Math.sin(j*13)*.2,Math.sin(j*1.05),color,.83)
   if(i)for(let j=0;j<9;j++)egg(0xff872c,Math.cos(j*2.4)*1.52,2.66+j%2*.27,Math.sin(j*2.4)*1.52,.161,.18,.15,.019,[],7)
  }
 })
 model('bush',()=>{
  for(let j=0;j<5;j++)foliage(j*.55-1,.38+Math.cos(j*3)*.22,Math.sin(j*4)*.22,j%2?0x48a94a:0x83ce38,.78)
  for(let j=0;j<3;j++){
   const x=j-.8,y=.86+(j%2)*.29
   for(let k=0;k<5;k++)egg(red,x+.15*Math.cos(k*1.26),y+.15*Math.sin(k*1.26),.81,.14,.14,.12,.01,[],6)
   egg(gold,x,y,.94,.095,.095,.075,0)
  }
 })
 model('shore',()=>{
  for(let j=0;j<4;j++)rock(0,.03,j*.83-1.3,.69+Math.cos(j*2)*.21)
 })
 function dock(){
  for(let j=0;j<6;j++)box(0xd6934f,0,.68,2+j*.33,6,.25,.33)
  for(const x of [-2.73,0,2.73]){
   bar(wood,[x,-2.25,3.51],[x,1.31,3.51],.144,.032)
   for(let j=0;j<2;j++)ring(0xffd679,x,.79+.099*j,3.51,.166,.049,.013,[pi/2,0,0])
  }
  for(const x of [-2,2])bar(wood,[x,-2.25,.3],[x,1,.3],.24)
 }
 model('hut',()=>{
  dock()
  box(0xffd697,0,2,0,4.7,2.45,4)
  for(let i=0;i<12;i++)box(i%2?0xffe2ad:0xffd192,-2.15+i*.39,2,2.01,.386,2.4,.05,.008)
  box(0x643d35,0,1.89,2.062,2.18,2.19,.08)
  for(let j=0;j<7;j++)box(0x4d302d,-1+j*.33,1.84,2.107,.021,2.12,.01,0)
  for(const x of [-2.3,-1.14,1.14,2.3])box(0xc87c48,x,1.9,2.127,.106,2.33,.11,.015)
  for(let j=0;j<8;j++)box(0xb96029,(j-3.5)*.781,.618,3.865,.77,.029,.014,0)
  box(wood,0,3.01,2.137,2.56,.17,.17)
  cut(0xffd69a,[[-2.44,3.14],[0,4.92],[2.44,3.14]],-2,4,.039)
  for(const s of [-1,1]){
   box(0xdf5033,s*1.35,4.03,0,3.39,.186,4.97,.04,[0,0,-s*.628])
   for(let j=0;j<4;j++)box(0xfc6942,s*(.43+.676*j),4.84-j*.49,.03,.86,.131,5.04,.021,[0,0,-s*.628])
   box(wood,s*1.35,4.03,2.56,3.41,.223,.166,.032,[0,0,-s*.628])
   box(0x603a35,s*2.367,2,0,.081,1.4,1.46)
   box(0xffcb70,s*2.419,2,0,.069,1.41,.11)
  }
  ring(wood,0,3.86,2.134,.433,.061)
  egg(ink,0,3.86,2.084,.43,.43,.052,0)
  box(0xffc17a,0,3.86,2.187,.07,.81,.082,0);box(0xffc17a,0,3.86,2.187,.81,.07,.082,0)
  ring(white,-1.68,2.12,2.29,.441,.135,.029)
  for(let i=0;i<4;i++)egg(red,-1.68+.44*Math.sin(i*pi/2),2.12+.44*Math.cos(i*pi/2),2.29,.145,.152,.156,0)
  bar(wood,[0,4,0],[0,6.4,0],.055)
  cut(red,[[0,6.25],[1.3,5.99],[.81,5.86],[1.23,5.61],[0,5.57]],0,.03)
  box(wood,1.85,1.26,2.67,.86,.9,.86)
  box(0xf1aa63,1.85,1.26,3.12,.12,1.12,.06,.015,[0,0,.73])
 })
 model('beacon',()=>{
  for(let j=0;j<5;j++)bar(j%2?red:white,[0,j*1.4,0],[0,(j+1)*1.4,0],1.72-j*.16,.036,1.56-j*.16,16)
  bar(ink,[0,7,0],[0,7.24,0],1.38)
  bar(gold,[0,7.24,0],[0,8.55,0],.86)
  for(const d of [-.72,.72])box(ink,d,7.8,.49,.11,1.37,.11)
  bar(red,[0,8.55,0],[0,9.81,0],1.46,.036,.07)
  egg(ink,0,9.84,0,.16)
 })
 model('falls',()=>{
  for(let j=-2;j<=2;j++){
   egg(0xb08b70,j*2,1.23,0,2,3.6-j*j*.37,2,.026,[],9)
   foliage(j*2,4.53-j*j*.37,0,leaf,1.66)
  }
  for(let i=0;i<9;i++)curve(i%3===0?0xc7faff:0x5edbff,[[i*.32-1.24,4.6,1],[i*.32-1.24,4.25,1.96],[i*.35-1.32,.22,2.63]],.292,0)
 })
 model('pier',()=>{
  dock()
  for(const s of [-1,1]){
   bar(wood,[s*2,.3,2.5],[s*2,4.2,2.5],.08)
   bar(0xc06b32,[s*1.46,.72,3],[s*1.46,1.76,3],.4)
   ring(ink,s*1.46,1.57,3,.4,.044,0,[pi/2,0,0])
  }
  for(let j=0;j<9;j++)box(j%2?white:0xff6253,(j-4)*.61,3.87,2,.611,.18,3.46,.015,[.22,0,0])
 })
 model('windmill',()=>{
  bar(0xffe497,[0,.2,0],[0,5.3,0],1.89,.04,1.19)
  bar(red,[0,5.3,0],[0,6.75,0],1.59,.033,.1)
  box(wood,0,1,1.82,1,1.83,.14)
 })
 model('blades',()=>{
  for(let i=0;i<4;i++){
   let a=i*pi/2
   box(white,Math.cos(a)*1.77,Math.sin(a)*1.77,0,3.31,.48,.136,.029,[0,0,a])
  }
  egg(gold,0,0,.2,.38)
 })
 model('island',()=>{
  egg(0xffda91,0,-.54,0,7,1.31,4,.04)
  box(wood,0,1.49,1.36,3,1.5,1.7)
  bar(wood,[-1.51,2.28,1.36],[1.51,2.28,1.36],.86)
  for(const s of [-1,1]){box(gold,s*1.22,1.89,1.36,.23,2.28,1.79);rock(s*4,.24,1,.88)}
  box(gold,0,2.14,2.24,3.23,.26,.14)
  egg(gold,0,1.98,2.37,.36,.39,.11);egg(ink,0,2.03,2.48,.096)
  for(let j=0;j<9;j++)egg(gold,Math.sin(j*6)*3,.74,Math.cos(j*3)*.57+2.42,.23,.096,.23)
 })
 return models
}

export function marine(scene,b){
 const {batch,egg,box,bar,curve,ring,cut}=b,models=[]
 function model(i,f){models[i]=batch(scene,f);scene.remove(models[i])}
 model(0,()=>{
  egg(0x9495a9,0,-.15,0,1.09,1.19,.98,.032,[.1,.1,.44],8)
  egg(0xac9ea3,-.81,-.07,.32,.47,.49,.5,.019,[],7)
 })
 model(1,()=>{
  bar(wood,[-1.4,0,0],[1.4,0,0],.49,.039,.49,18)
  for(const s of [-1,1]){
   bar(0xffcf82,[s*1.397,0,0],[s*1.414,0,0],.43,0)
   for(const r of [.16,.31])ring(wood,s*1.418,0,0,r,.018,0,[0,pi/2,0])
  }
  for(let j=0;j<8;j++){
   const y=Math.cos(j*.75)*.49,z=Math.sin(j*.75)*.49
   curve(0x73391d,[[-1.32,y,z],[-.47,y+.021,z-.005],[.31,y,z],[1.36,y-.021,z]],.016)
  }
  bar(wood,[-.22,.25,0],[-.08,.83,0],.083,.018,.052)
  for(const s of [-1,1])egg(leaf,-.08+s*.2,.98,0,.267,.124,.109,.019,[0,0,s*.61])
 })
 model(2,()=>{
  egg(0x1667a8,0,0,0,1.12,.077,1.12,0)
  for(let i=0;i<4;i++){
   let pts=[]
   for(let j=0;j<16;j++){
    const a=i*pi/2+j*.26,r=.18+j*.079
    pts.push([Math.cos(a)*r,.081,Math.sin(a)*r])
   }
   curve(i%2?white:0x69eaff,pts,.058)
  }
 })
 function eye(x,y,z,r){
  egg(white,x,y,z,r,.125+r,r*.74,.024)
  egg(ink,x,y,z+r*.67,r*.386,r*.64,r*.22,0)
 }
 model(3,()=>{
  egg(0x69b743,0,.18,0,1.11,.36,.59)
  egg(0xb6d54e,0,.09,.4,.87,.21,.44)
  for(let j=-2;j<=2;j++)bar(white,[j*.286,.24,.73],[j*.286,.044,.8],.086,.01,.008)
  egg(0x83da48,0,.38,.37,.88,.22,.47)
  for(const s of [-1,1]){eye(s*.243,.63,.18,.216);egg(ink,s*.23,.555,.691,.045,.04,.045,0)}
 })
 model('shark',()=>{
  const blue=0x557cba
  egg(blue,-.14,0,-.04,1.47,.91,.74,.033,[0,0,.47],24)
  cut(blue,[[-1.26,.34],[-1.81,1.39],[-1.19,1.28],[-.43,.77]],-.23,.327,.033)
  egg(white,.22,-.207,.19,1.09,.607,.618,.013,[0,0,.63],22)
  egg(0x682537,.611,-.02,.612,.62,.347,.208,.029,[0,0,.87])
  egg(0xff8b82,.413,-.234,.742,.316,.112,.101,.013,[0,0,.67])
  for(let i=0;i<4;i++){
   let x=.254+i*.223,y=.062+i*.165
   bar(white,[x,y,.823],[x+.102,y-.202,.86],.11,.012,.007)
  }
  for(let j=0;j<3;j++)curve(ink,[[-.48-j*.16,.3,.659],[-.513-j*.15,.12,.682],[-.452-j*.16,-.054,.691]],.02)
  eye(.35,.68,.481,.193)
  curve(ink,[[.13,.962,.55],[.37,.853,.62],[.57,.77,.583]],.033)
 })
 model('octo',()=>{
  egg(0xd987da,0,0,0,2.43,2.07,1.7,.049)
  for(const s of [-1,1]){
   eye(s*.64,.34,1.46,.51)
   bar(ink,[s*.18,.77,1.95],[s*1.38,1.17,1.63],.067)
  }
  ring(0xff7da4,0,-.43,1.86,.456,.184)
  egg(ink,0,-.43,1.81,.42,.42,.06,0)
 })
 model('arm',()=>{
  curve(0xd788db,[[0,-2,0],[0,.16,0],[.18,1.41,0],[0,2.45,0],[-.45,2.7,0],[-.64,2.23,0]],.33,.033)
  for(let j=0;j<5;j++)egg(0xffbecb,Math.sin(j*.7)*.16,.42*j+.39,.31,.14,.153,.07)
 })
 return models
}

