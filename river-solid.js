import * as T from 'three'
import {group} from './patch-models'

// Pixel coordinates are UV landmarks from the original cel. Each part has
// its own local axes, thickness and centre of rotation. Positions in metres.
const {sin,cos,PI,abs,sqrt,max,min}=Math
const blend=(a,b,t)=>a+(b-a)*t
function mesh(mat,point,atlas=1672){
 const pos=[],uv=[],index=[],contour=[]
 function vertex(p){
  pos.push(...point(...p))
  uv.push((p[3]??p[0])/atlas,1-(p[4]??p[1])/(atlas===1672?941:atlas))
  contour.push(p[5]||0)
 }
 function grid(nx,ny,at){
  const off=pos.length/3
  for(let j=0;j<=ny;j++)for(let i=0;i<=nx;i++){
   vertex(at(i/nx,j/ny))
   if(i&&j){
    const d=off+j*(nx+1)+i,c=d-1,b=d-nx-1,a=b-1
    index.push(a,b,d,a,d,c)
   }
  }
 }
 function quad(a,b,c,d,n=3,m=2){
  grid(n,m,(u,v)=>a.map((_,i)=>blend(blend(a[i],b[i],u),blend(d[i],c[i],u),v)))
 }
 function build(parent){
  const g=new T.BufferGeometry()
  for(const [k,values,n] of [['position',pos,3],['uv',uv,2],['contour',contour,1]])
   g.setAttribute(k,new T.Float32BufferAttribute(values,n))
  g.setIndex(index)
  const o=new T.Mesh(g,mat)
  parent?.add(o)
  return o
 }
 return {grid,quad,build}
}

// Loft closed rings through the silhouette, including the far side. A
// narrow ink band runs around the perimeter in the artist's line colour.
function loft(builder,sections,segments=32,edge=.07){
 const at=(i,t)=>{
  const [y,l,r,z,thick]=sections[i],a=t*PI*2
  const x=blend(l,r,.5+.5*cos(a)),f=sin(a)
  return [x,y,z+thick*f,x,y,abs(f)<.01?edge:f<0?.13:0]
 }
 const end=sections.length-1
 builder.grid(segments,end,(u,v)=>at(Math.round(end*v),u))
 for(const i of [0,end])builder.grid(segments,1,(u,v)=>at(i,v?u:1-u))
}
function foundation(x,y,k,sx,sy){
 return (u,v,z)=>[(u-x)*k+sx*z,(y-v)*k+sy*z,z]
}
export function shoal(art,b){
 const stone=mesh(art,foundation(435,542,.00894,.28,.155))
 // Separate boulders. The smaller stones overlap the big rock in depth.
 for(const [cx,base,rx,ry,cz,rz,phase] of [[597,482,44,44,-2.16,.42,1],[464,529,100,125,-.24,1.01,3],[341,559,91,82,.86,.78,5]]){
  stone.grid(36,13,(u,v)=>{
   const a=2*PI*u,h=v*1.17-.17,r=sqrt(max(0,1-h*h))
   const f=r*(.986+.014*sin(5*a+phase)+.01*sin(7*a))
   const x=cx+rx*f*cos(a)+h*phase*.81,y=base-ry*h
   const strip=base-ry+ry*(1-h)*(cx===464?.84:cx===341?.87:.798)
   const paintX=cx===464?max(396,x):cx===341?min(426,x):max(565,x)
   const embed=(1-v)*(cx===597?24:cx===464?15:10)
   return [x,y+embed,cz+rz*f*sin(a),paintX,strip,abs(sin(a))<.02&&v<.98?.95:sin(a)<0?.09:0]
  })
 }
 const obj=stone.build()
 b.batch(obj,()=>{
  for(const [xx,zz,w,d] of [[.843,-2.16,.45,.466],[.187,-.24,.978,1.035],[-.565,.86,.83,.84]]){
   for(let j=0;j<5;j++){
    const pts=Array.from({length:6},(_,i)=>{
     const a=j*1.256+i*.236
     return [xx+w*1.19*cos(a),.116+.021*sin(a*8),zz+d*1.23*sin(a)]
    })
    b.curve(0xfff5db,pts,j%2?.042:.026,0,5)
   }
  }
 })
 return obj
}
export function timber(art,b){
 const log=mesh(art,(x,y,z)=>[x,y,z])
 const axis=new T.Vector3(.65,-.012,.76).normalize()
 const up=new T.Vector3(0,1,0)
 const across=new T.Vector3().crossVectors(axis,up).normalize()
 up.crossVectors(across,axis)
 function plank(t,a,r){
  return axis.clone().multiplyScalar(t).addScaledVector(up,r*cos(a)).addScaledVector(across,r*sin(a)).toArray()
 }
 log.grid(16,40,(u,v)=>{
  const a=2*PI*v-.77,r=.534+.008*sin(a*5+u*7)
  const px=blend(1186,1367,u),py=blend(505,549,u)
  return [...plank(3.75*(u-.5),a,r),px-25*sin(a),py-36*cos(a)-12*sin(a),u===0||u===1?.52:sin(a)<-.22?.24:0]
 })
 for(const sign of [-1,1])log.grid(40,6,(u,v)=>{
  const a=u*2*PI
  return [...plank(sign*1.88,a,v*.537),1378-35*v*sin(a),544-v*34*cos(a),v===1?.93:0]
 })
 const obj=log.build()
 b.batch(obj,()=>{
  for(let j=0;j<4;j++){
   const a=.82+j*.6
   const pts=Array.from({length:7},(_,i)=>plank(-1.85+i*.608,a+.022*sin(i*3+j),.539))
   b.curve(j===0||j===3?0x2b2021:0x7b3619,pts,j===0?.019:.01)
  }
  for(const s of [-1,1])b.curve(0x221c20,Array.from({length:23},(_,i)=>plank(s*1.884,i*PI/11,.534)),.021)
  for(let j=0;j<4;j++){
   const pts=Array.from({length:10},(_,i)=>{const a=j*PI/2+.145*i;return axis.clone().multiplyScalar(2.45*cos(a)).addScaledVector(across,.78*sin(a)).toArray()})
   for(const p of pts)p[1]=-.168
   b.curve(0xfff6df,pts,.024)
  }
 })
 const stem=plank(.63,.08,.49)
 b.batch(obj,()=>{
  const [x,y,z]=stem
  b.curve(0x593521,[stem,[x+.021,y+.28,z],[x+.149,y+.46,z]],.038,.014)
  b.egg(0x92bb23,x-.019,y+.48,z,.115,.24,.068,.021,[0,-.15,.69])
  b.egg(0xa4c734,x+.24,y+.387,z,.127,.263,.072,.022,[-.1,0,-1.08])
  b.curve(0x5b701e,[[x+.05,y+.36,z+.054],[x-.067,y+.531,z+.067]],.009)
  b.curve(0x5b701e,[[x+.085,y+.326,z+.064],[x+.32,y+.425,z+.07]],.009)
 })
 return obj
}
export function drain(mat){
 // A rotational surface with a rolled foam rim, shallow funnel and open throat.
 const swirl=mesh(mat,(x,y,z)=>[x,y,z])
 swirl.grid(72,22,(u,r)=>{
  const a=u*2*PI,lip=Math.exp(-((r-.79)**2)*115)
  const w=r*2.24*(1+.01*sin(6*a)+.018*cos(3*a))
  return [cos(a)*w,.018+.111*lip+.177*(1-r*sin(a))-.079*(1-r)**3,sin(a)*w,
   930+129*r*cos(a),370+23.8*r*sin(a)]
 })
 return swirl.build()
}
// The gable, front doorway, side wall, twin pitched roof and working jetty
// have independent faces. Piles extend through the deck into the water.
export function house(art,b){
 const at=foundation(346,406,.0227,.53,.102)
 const house=mesh(art,at),{quad}=house
 const A=[302,226,.24],B=[463,230,.24],C=[462,339,.24],D=[301,343,.24]
 const E=[103,226,-4.24],F=[108,339,-4.24],G=[272,208,-4.24],H=[272,333,-4.24]
 quad(A,B,C,D,9)
 quad(E,A,D,F,10)
 quad(G,E,F,H);quad(B,G,H,C)
 const ridge=[391,105,.31],rear=[193,132,-4.46],eave=[83,222,.0],tip=[493,229,.5]
 quad([283,224,.45],tip,ridge,ridge,6,6)
 // Lay roof tiles from the unoccluded stretch of the picture, under the palms.
 house.grid(16,6,(u,v)=>{
  const x=blend(blend(192,391,u),blend(84,286,u),v)
  const y=blend(blend(130,106,u),blend(224,226,u),v)
  const sx=x+max(0,343-x)*.445
  return [x,y,blend(-4.56,.49,u),sx,y-(sx-x)*.1*(1-v)]
 })
 quad([84,222,-4.56],[286,224,.49],[286,234,.49],[84,232,-4.56])
 quad(ridge,tip,[281,218,-4.57],rear)
 quad([105,339,-4.5],[460,337,-.12],[580,338,1.43],[193,349,1.43],10,2)
 quad([161,342,1.43],[580,335,1.43],[580,353,1.43],[161,367,1.43],18)
 quad([580,335,1.43],[481,329,-.34],[480,351,-.34],[580,353,1.43])
 const body=house.build()
 const timber=0xab5d33
 b.batch(body,()=>{
  function beam(a,c,r,color=timber){b.bar(color,at(...a),at(...c),r,.028)}
  for(const [x,z,w] of [[380,1.64,.54],[555,1.64,.51],[445,-.46,.417],[494,.19,.374]]){
    const X=at(x,320,z)[0]
    for(const r of [w,w+.37]){
     const pts=Array.from({length:13},(_,j)=>[X+r*cos(j*.52),.056,z+.66*r*sin(j*.52)])
     b.curve(0xfff2d7,pts,r===w?.052:.017,0)
    }
   }
  beam([283,222,.55],[391,108,.55],.097,0xd56034)
  beam([391,108,.55],[490,229,.55],.099,0xdc5f34)
  beam([193,131,-4.53],[391,108,.53],.074,0xf16d37)
  beam([385,122,-.02],[383,34,-.02],.06,0xffc95f)
  b.egg(0xffbb32,...at(383,33,-.02),.16,.16,.16,.039)
  for(const [x,z,y,r] of [[219,-1,362,.18],[326,-2,372,.18],[445,-.46,370,.19],[494,.19,356,.165],[277,1.62,316,.238],[380,1.62,307,.325],[555,1.61,300,.248]]){
   const [u,h]=at(x,y,z)
   b.bar(timber,[u,-.27,z],[u,h,z],r,.032,r,12)
   b.egg(0xe9a554,u,h,z,r,.058,r,.022)
   b.bar(0x74442e,[u-r*.41,.04,z+r*.919],[u-r*.41,h-.06,z+r*.919],.014,0)
   if(z>1)for(let k=0;k<3;k++)b.ring(0xffc467,u,at(x,360-(x-280)*.02,z)[1]+.105*k,z,r+.018,.059,.018,[PI/2,0,.045*sin(k)])
  }
  for(let j=0;j<3;j++){
   const x=485+j*24
   const [u,h,z]=at(x,320,.13)
   b.box(0xb76b34,u,h,z,.46,.77,.48,.024)
   b.box(0xe5984f,u,h+.206,z,.482,.063,.51,.014)
  }
 })
 return body
}
export function pennant(art){
 const flag=mesh(art,foundation(346,406,.0227,.53,.102))
 flag.grid(16,4,(u,v)=>[387+72*u,blend(42+15*u-3*sin(u*PI*2),72+4*u,v),.07+.113*sin(u*PI*2)])
 return flag.build()
}

export function fish(art,world){
 // Main body, open jaw and dorsal fin are separate cross sections.
 const maker=mesh(art,(x,y,z)=>{const scale=1-z/9.86
   return [(x-190)*.00925*scale+.575*z,(894-y)*.00925*scale+.49*z,z]
 })
 loft(maker,[[699,298,339,0,0],[705,255,359,0,.25],[722,202,369,0,.39],[756,147,367,0,.58],[781,108,359,0,.64],[790,95,360,0,.64],[800,85,357,0,.65],[810,71,351,0,.65],[817,66,345,0,.64],[822,61,324,0,.63],[835,54,318,0,.62],[839,49,339,0,.61],[854,37,342,0,.58],[875,21,335,0,.55],[893,17,319,0,.44],[906,149,254,0,.01]])
 loft(maker,[[655,62,75,-.136,.012],[664,50,107,-.136,.064],[682,56,149,-.136,.112],[703,69,183,-.136,.123],[721,76,201,-.136,.164],[756,85,147,-.136,.177],[800,89,111,-.136,.09]],20)
 return maker.build(world)
}
export function vessel(art,pose,b){
 const unit=.00826
 const project=(x,y,z)=>{
  const u=(x-866)*unit,v=(887-y)*unit
  return [u-(u+.23)*z/9.74,v+(1.43-v)*z/9.74,z]
 }
 const hull=mesh(art,project)
 // Curved transom with a shallow V keel. The stern, gunwale and inside of
 // the boat share the same rail curve. The second half continues out of sight.
 const rail=u=>[blend(682,1051,u),710+44*(2*u-1)**2,.57-1.1*(2*u-1)**2]
 const foot=u=>[blend(731,1014,u),887-10*(2*u-1)**2,.49-1.15*(2*u-1)**2]
 hull.grid(40,20,(u,v)=>{
  const [x,y,z]=rail(u),[a,h,d]=foot(u),lip=.061*sin(min(1,v*3.5)*PI)
  return [blend(x,a,v)+lip*112*(2*u-1),blend(y,h,v),blend(z,d,v)+lip]
 })
 for(const s of [-1,1]){
  function rim(v){
   const x=blend(s<0?682:1051,865,v)+s*17*sin(PI*v)
   return [x,754-158*sqrt(v),-.53-2.88*sqrt(v)]
  }
  hull.grid(22,10,(u,v)=>{
   const [x,y,z]=rim(u)
   return [x-s*v*(42-8*u),blend(y,878-u*66,v),z-.13*v,743+u*62,794+v*67,.13]
  })
 }
 const shell=hull.build(pose)
 // Continuous planked inner wall. A return rail closes the top corners.
 const well=mesh(art,project)
 const ring=u=>{
  const a=(u-.5)*PI
  return [866+181*sin(a),753-157*cos(a),-.51-2.31*cos(a)]
 }
 well.grid(42,10,(u,v)=>{
  const [x,y,z]=ring(u)
  const px=blend(x,866,v*.29)
  return [px,blend(y,770,v),blend(z,.05,v),770+21*sin(6*PI*u),657+52*v,.12]
 })
 well.build(pose)
 b.batch(shell,()=>{
  function band(v){
   return Array.from({length:25},(_,i)=>{
    const [x,y,z]=ring(i/24)
    return project(blend(x,866,v*.29),blend(y,770,v),blend(z,.05,v))
   })
  }
  b.curve(0xffb736,band(0),.079,.024)
  for(const v of [.16,.42,.68,.93])b.curve(0x5e311c,band(v),.009)
 })
 const head=group(pose,...project(868,604,-1.23))
 return head
}

// Paint across deep, rounded cross sections using the secondary atlas.
// Projecting through the same UVs preserves the eyes and hand-drawn details.
export function riverCast(mat,b,world){
 function form(ox,oy,k,depth,build){
  const obj=mesh(mat,(x,y,z)=>[(x-ox)*k,(oy-y)*k+z*depth,z],1254)
  build(obj)
  return obj.build()
 }
 const croc=form(209,1172,3.09/418,.19,g=>{
  loft(g,[[951,120,155,-1.37,.023],[963,109,173,-1.3,.102],[985,126,201,-1.12,.212],[1031,122,270,-.71,.525],[1050,92,311,-.58,.664],[1080,65,347,-.42,.686],[1118,53,354,-.27,.623],[1136,114,294,-.24,.563],[1170,160,249,-.15,.06]])
  loft(g,[[1019,168,259,.23,.049],[1034,149,272,.23,.212],[1046,146,279,.23,.285],[1063,124,301,.25,.39],[1096,111,312,.29,.494],[1130,120,302,.29,.488],[1159,142,280,.29,.381],[1175,193,230,.3,.113]],36)
 })
 b.batch(croc,()=>{
  for(let i=0;i<8;i++){
   const pts=Array.from({length:6},(_,j)=>{
    const a=(i+j*.156)*PI/4
    return [1.21*cos(a),.052+.023*sin(a*5),.06+1.024*sin(a)]
   })
   b.curve(0xfff2df,pts,i%2?.026:.019,0)
   b.egg(0xfff2df,...pts[0],.095,.042,.071,0,[],7)
  }
 })
 const kraken=form(627,1162,5.45/418,.29,g=>{
  loft(g,[[894,609,640,0,.039],[900,578,671,0,.349],[914,552,699,0,.67],[936,527,720,0,.93],[965,511,736,0,1.09],[996,503,741,0,1.18],[1026,507,735,0,1.24],[1056,524,723,0,1.24],[1086,521,720,0,1.11],[1118,539,710,0,.903],[1154,556,694,0,.74],[1166,573,672,0,.451]],44)
  for(const s of [-1,1]){
   function arm(rows){loft(g,rows.map(([h,l,r,z,w])=>[h,...(s<0?[l,r]:[1249-r,1249-l]),z,w]),16)}
   arm([[982,451,471,-.39,.05],[998,434,499,-.37,.21],[1011,430,505,-.34,.322],[1024,452,514,-.27,.304],[1046,473,517,-.2,.299],[1090,473,530,-.09,.22]])
   arm([[1053,470,493,.69,.056],[1061,443,517,.69,.224],[1082,426,529,.73,.36],[1100,422,537,.76,.407],[1128,422,547,.79,.411],[1137,464,554,.808,.317],[1162,480,558,.787,.184]])
  }
 })
 world.add(kraken)
 b.batch(kraken,()=>{
  b.egg(0xca74c7,0,.79,-.136,1.79,.678,.78,.028,[],23)
  for(let j=0;j<19;j++){
   const a=PI*j/18
   b.egg(0xfff1d7,2.65*cos(a),.42+.044*sin(j*3),1.44*sin(a),.242,.078+.065*sin(a*3)**2,.29,0,[],8)
  }
 })
 // Closed stone banks under the palms and a tapered tower under the beacon.
 const pebble=form(999,405,.015,.1,g=>{
  loft(g,[[369,993,1006,0,.05],[374,978,1022,0,.25],[385,968,1033,0,.385],[401,959,1042,0,.449],[406,963,1031,0,.27]],14)
 })
 const lighthouse=form(209,397,6.4/418,.115,g=>{
  loft(g,[[35,219,225,.12,.045],[42,209,232,.12,.135],[56,206,237,.12,.17],[87,167,274,.12,.787],[95,174,269,.12,.752],[100,186,255,.12,.529],[118,184,257,.12,.524],[127,154,284,.12,.911],[166,155,282,.12,.93],[171,177,266,.12,.667],[306,155,286,.12,.985],[318,163,281,.12,.95]],24)
 })
 const chest=form(1045,1233,10/418,.218,g=>{
  const {quad}=g
  const p=[951,1077,1.01],q=[1120,1063,1.01],r=[1114,1137,1.01],s=[958,1148,1.01]
  quad(p,q,r,s,10,6)
  quad([951,1077,1.01],[1001,1089,1.7],[1006,1160,1.7],[956,1148,1.01])
  quad([1001,1089,1.7],[1120,1063,1.7],[1114,1136,1.7],[1006,1160,1.7],7,5)
  quad([951,1077,1.01],[1076,1050,.26],[1120,1063,1.7],[1001,1089,1.7],6)
 })
 b.batch(chest,()=>{
  for(let j=0;j<12;j++){
   const x=(j%4)*.542-.98,z=.71+Math.floor(j/4)*.35
   const h=4.22+.053*sin(1.65*j)+.046*(j%3)+z*.07
   b.egg(0xffc637,x,h,z,.36,.16,.313,.018,[.23,.28,.078*sin(j*9)],14)
   if(j===1||j===6)b.egg(0xffc637,x-.08,h+.22,z,.35,.153,.32,.019,[.23,.1,-.15],14)
  }
 })
 return {croc,kraken,pebble,lighthouse,chest}
}

