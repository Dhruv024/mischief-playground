import {skipper,rowing} from './river-crew'
import {shoreline} from './river-shore'
import {riverCast,shoal,timber,drain,fish,house,pennant,vessel} from './river-solid'
import * as T from 'three'
import original from './patch-postcard.webp'
import extras from './river-islands.webp'
import {group} from './patch-models'

// UV coordinates in pixels of the approved painting. The camera at the
// dock is the reference projection. Model depth makes the painted surfaces
// foreshorten and turn around their own joints while steering.
const curvePath=document.createElementNS('http://www.w3.org/2000/svg','path')
function surface(mat,d,origin,k,depth,atlas=1672){
 const outline=[]
 if(typeof d==='string'){
  curvePath.setAttribute('d',d)
  const len=curvePath.getTotalLength(),steps=Math.ceil(len/3.2)
  for(let i=0;i<steps;i++){
   const p=curvePath.getPointAtLength(len*i/steps)
   outline.push(new T.Vector2(p.x,p.y))
  }
 }else for(const [x,y] of d)outline.push(new T.Vector2(x,y))
 const points=[],uv=[],faces=[]
 function vertex(p){
  const z=depth(p.x,p.y)
  const x=(p.x-origin[0])*k,y=(origin[1]-p.y)*k
  const f=1-z*.084
  points.push(x*f,y*f,z)
  uv.push(p.x/atlas,1-p.y/(atlas===1672?941:atlas))
  return points.length/3-1
 }
 const indices=outline.map(vertex)
 const triangles=T.ShapeUtils.triangulateShape(outline,[])
 function split(a,b,c){
  const u=outline[a],v=outline[b],w=outline[c]
  const lengths=[u.distanceToSquared(v),v.distanceToSquared(w),w.distanceToSquared(u)]
  const biggest=Math.max(...lengths)
  if(biggest<1050){faces.push(indices[a],indices[b],indices[c]);return}
  if(lengths[0]!==biggest)return split(b,c,a)
  const midpoint=u.clone().lerp(v,.5),i=outline.length
  outline.push(midpoint);indices.push(vertex(midpoint))
  split(a,i,c);split(i,b,c)
 }
 triangles.forEach(tri=>split(...tri))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces)
 return new T.Mesh(g,mat)
}
export function paintKit(world,U,registry,turnRiver,finish,texture,b){
 const maps=new Map()
 function material(url,effect){
  if(!maps.has(url)){
   const sheet=texture(url)
   registry.push(sheet);maps.set(url,sheet)
  }
  const map=maps.get(url)
  const m=new T.ShaderMaterial({
   side:T.DoubleSide,defines:effect?{[effect]:1}:{},uniforms:{...U,sheet:{value:map}},
   vertexShader:turnRiver+`uniform float t;attribute float contour;varying float shade; varying vec2 coord; varying float z;
   void main(){
    coord=uv;shade=contour;
    vec4 p=modelMatrix*vec4(position,1.);
#ifdef FLAG
 p.z+=.22*sin(position.x*3.4-t*6.5)*smoothstep(.91,2.45,position.x);
#endif
    z=p.z;p.x+=bend(z);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:finish+`
    uniform sampler2D sheet;varying float shade;uniform float t; varying vec2 coord; varying float z;
    void main(){
     vec2 st=coord;
     #ifdef EDDY
      vec2 center=vec2(930./1672.,1.-369./941.);
      vec2 span=vec2(110./1672.,20./941.);
      vec2 p=(coord-center)/span;
      float radius=length(p);
      st.y+=.0014*sin(12.*p.x+6.*t)*smoothstep(.65,.84,radius);
     #endif
     vec4 texel=texture2D(sheet,st);texel.rgb=mix(texel.rgb,vec3(.082,.059,.103),shade);
     if(texel.a<.44)discard;
     #ifdef EDDY
      // Keep the painted outer foam steady, spin the inner current around the drain.
      float phase=atan(p.y,p.x+.0001)*2.+radius*21.+t*5.3;
      float curl=sin(phase)+.13*cos(phase*3.);
      vec3 ink=mix(vec3(.02,.27,.52),vec3(.16,.64,.82),radius+.09*curl);
      float line=smoothstep(.73,.955,curl+.13*sin(radius*53.-t*5.));
      ink=mix(ink,vec3(.84,.953,.952),line*smoothstep(.06,.24,radius));
      texel.rgb=mix(ink,texel.rgb,smoothstep(.66,.92,radius));
     #endif
     #ifdef FOAM
      if(texel.r<.4&&texel.g-texel.r>.27&&texel.g>texel.b-.06)discard;
     #endif
     #ifdef CASCADE
      vec2 p=vec2(st.x,1.-st.y)*vec2(1672.,941.);
      float gate=smoothstep(1395.,1442.,p.x)*(1.-smoothstep(1524.,1567.,p.x));
      float water=smoothstep(.106,.264,texel.b-texel.r)*smoothstep(.5,.78,texel.g)*gate;
      float ribbon=p.x+.193*p.y+sin(.029*p.y)*2.;
      float speed=p.y*.113-12.6*t+2.2*sin(ribbon*.204)+1.3*sin(ribbon*.35);
      texel.rgb=mix(texel.rgb,vec3(1.,.981,.927),water*smoothstep(.51,.994,sin(speed))*.46);
     #endif
     gl_FragColor=vec4(finish(texel.rgb,z),1.);
    }`
  })
  registry.push(m)
  return m
 }
 const art=material(original),extra=material(extras)
 const hero=group(world),pose=group(hero,.23,.046,2.58)
 pose.rotation.x=-.345
 const unit=.00826
 function part(parent,d,x,y,depth,ox=866,oy=887){
  const a=surface(art,d,[x,y],unit,depth)
  parent.add(a);a.position.set((x-ox)*unit,(oy-y)*unit,0)
  return a
 }
 const head=vessel(art,pose,b)
 const captain=skipper(pose,head,b)
 const paddle=rowing(world,hero,b)
 const alert=group(pose,head.position.x-.075,head.position.y,-.27)
 for(const d of ['M718 451 L733 437 752 463 745 472Z','M704 472 L737 484 734 493 701 487Z','M701 508 L733 506 738 515 706 527Z'])
  part(alert,d,868,604,()=>.12,868,604)
 const shark=fish(material(original,'FOAM'),world)
 const rock=shoal(art,b),log=timber(art,b),eddy=drain(material(original,'EDDY'))
 const objects=[rock,log,eddy]
 function sprite(col,row,w){
  const x=col*418,y=row*418
  const x1=x+1,x2=x+417,y1=y+1,y2=y+415
  const obj=surface(extra,[[x1,y1],[x2,y1],[x2,y2],[x1,y2]],[x+209,y+397],w/418,(u,v)=>w*(.115-((u-x-209)/418)**2*.34-((v-y-240)/418)**2*.21),1254)
  return obj
 }
 const bank=shoreline(b)
 const set={...bank.props,tree0:sprite(1,1,4.8),pier:sprite(1,0,5.86),beacon:sprite(0,0,6.4),island:sprite(2,2,10)}
 set.coconut=surface(extra,'M14 658 L13 433 294 433 307 560 Q271 539 241 557 L245 566 246 589 239 615 228 610 211 604 181 610 151 639 141 678 163 700 171 693 178 737 126 761 38 747 12 688Z',[106,740],.029,
   (x,y)=>.26*Math.sin((y-451)*.012)-.000025*(x-162)**2,1254)
 // Closed cliffs, palms and foam all use the original paint sheets.
 const cut=(path,ox,oy,k,depth)=>surface(extra,path,[ox,oy],k,depth,1254)
 set.flower=cut('M26 733Q53 705 69 718Q71 689 99 684Q121 676 137 704Q158 700 171 725Q191 727 196 752L222 771Q180 775 158 766L121 779L88 762L64 770Z',112,769,.017,(x,y)=>.26-.000022*(112-x)**2)
 const falls=set.falls
 const cliff=surface(material(original,'CASCADE'),
  'M1249 260L1257 239 1266 229 1264 208Q1275 192 1293 191L1299 198 1307 190 1312 195 1329 184 1345 193 1355 189 1368 196 1383 189 1412 181L1426 162L1469 158L1490 153L1557 149L1564 129L1599 121L1643 120L1668 134L1668 288L1595 347L1544 341L1501 349L1466 354L1405 345L1371 341L1322 326L1292 311L1258 291Z',
  [1473,347],.032,(x,y)=>.61+.0043*(y-182)-.000041*(x-1474)**2)
 falls.add(cliff)
 // A return bank behind each shoulder hides the edges even when passing close.
 const wall=surface(art,'M1407 196L1450 164L1450 196L1420 270L1389 298L1363 288L1387 221Z',[1413,293],.051,(x,y)=>-.72+.018*(x-1413))
 wall.position.set(4.47,1.62,-1.12)
 falls.add(wall)
 const base=cut('M884 367L938 348L988 355L1017 364L1052 365L1059 414L884 414Z',975,410,.029,()=>.08)
 base.position.set(-4.724,0,.527);falls.add(base)
 const mill=set.windmill
 const partAt=(path,z)=>cut(path,1045,397,.01533,()=>z)
 mill.add(partAt('M843 418L843 252H1248L1248 418Z',.107))
 // Fill the masked area behind the sails with clean masonry from the same tower.
 function facade(mat,size,points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flatMap(p=>p.slice(0,3)),3))
  g.setAttribute('uv',new T.Float32BufferAttribute(points.flatMap(p=>[p[3]/size,1-p[4]/(size===1254?1254:941)]),2))
  g.setIndex(points.length===3?[0,1,2]:[0,1,2,2,3,0])
  mill.add(new T.Mesh(g,mat))
 }
 facade(extra,1254,[[-1.077,2.162,.096,1010,261],[.855,2.162,.096,1089,261],[.737,2.891,.096,1089,254],[-.982,2.891,.096,1010,254]])
 mill.add(partAt('M1043 254L1044 235Q1044 223 1056 223Q1069 222 1069 236L1070 254Z',.153))
 facade(art,1672,[[-1.696,2.899,.221,220,208],[1.653,2.899,.221,277,208],[.384,4.618,.221,307,143]])
 b.batch(mill,()=>{
  for(const d of [-1,1]){
   const left=d===-1
   b.bar(0x311922,[left?-1.062:.859,2.161,.122],[left?-.982:.742,2.89,.122],.025,0)
  }
  b.bar(0xffda96,[0,.451,-1.35],[.032,2.998,-1.35],1.15,.025,.909,20)
  b.bar(0xc64427,[0,2.896,-1.61],[.076,4.695,-1.61],1.493,.029,.091,19)
  b.bar(0x693429,[-1.696,2.899,.228],[1.653,2.899,.228],.056,.031)
  for(const sx of [-1.696,1.653])b.bar(0x8a3629,[sx,2.901,.214],[.384,4.618,.214],.051,.029)
  b.egg(0xe7472c,.384,4.584,.061,.219,.215,.204,.033)
 })
 const blade=cut('M1053 135L961 74Q977 45 1009 32L1064 125Z',1067,144,.01533,(x,y)=>.0019*(1067-x))
 for(let i=0;i<4;i++){
  const piece=blade.clone()
  piece.rotation.z=i*Math.PI/2
  bank.rotor.add(piece)
 }
 bank.rotor.add(cut('M1048 144A19 19 0 1 0 1086 144A19 19 0 1 0 1048 144',1067,144,.01533,()=>.126))
 set.hut=house(art,b)
 set.hut.add(pennant(material(original,'FLAG')))
 set.bush=surface(extra,'M453 746L452 667 477 660 526 674 548 662 578 673 591 688 589 701 581 728 555 735 539 743 528 740 515 747 506 745 493 751 486 748 475 751 464 747Z',[523,743],.024,()=>.08,1254)
 const wing=set.bush.clone()
 wing.scale.set(-.83,.91,1);wing.position.set(2.04,.02,-.02);set.bush.add(wing)
 const cast=riverCast(extra,b,world)
 // Each bank gets its own silhouette. Use the same atlas as the dock.
 function add(root,object,x,y,z,k,mirror=1){
  const node=object.clone()
  node.scale.set(mirror*k,k,k);node.position.set(x,y,z);root.add(node)
 }
 const fruit=set.tree0,palm=set.coconut
 add(set.grove,fruit,-1.78,-.11,-1.41,1.39,-1)
 add(set.grove,palm,1.44,.02,-2.71,.96)
 add(set.grove,fruit,1.646,-.2,.1,1.17)
 add(set.grove,set.flower,-.562,.076,1.28,.89)
 const reefRock=shoal(art,b)
 add(set.reef,reefRock,.784,-.23,.08,2.31)
 add(set.reef,palm,-2.07,.45,-3.21,1.15,-1)
 add(set.reef,set.bush,-.8,.97,-3.72,1.22)
 add(set.reef,set.flower,-1.75,.882,-.66,1.04)
 add(set.cove,palm,.36,.92,-1.186,1.114,-1)
 add(set.cove,palm,-1.96,.96,-3.372,.963)
 add(set.cove,reefRock,-.93,-.144,.261,1.43,-1)
 add(set.cove,timber(art,b),1.164,.32,1.526,1.153)
 add(set.cove,set.bush,-.881,1.084,-2.84,1.23)
 const lifeRing=surface(art,'M246 281A35 35 0 1 0 316 281A35 35 0 1 0 246 281',[281,281],.019,()=>.04)
 lifeRing.position.set(.49,3.617,1.39);set.lookout.add(lifeRing)

 set.pebble=cast.pebble
 set.beacon.add(cast.lighthouse)
 set.island.add(cast.chest)
 set.beacon.add(bank.beaconBulb)
 objects[3]=cast.croc
 const beast=cast.kraken
 for(const root of [...Object.values(set),...objects.filter(Boolean)])root.traverse(o=>{if(o.geometry)registry.push(o.geometry)})
 return {hero,captain,paddle,bank,alert,shark,objects,set,beast}
}

