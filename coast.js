import gardenArt from './garden.webp'
import * as T from 'three'
import shopArt from './shops.webp'
import skyArt from './seaside.webp'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

// Paint the horizon separately from the street. Nothing in the foreground scrolls
// with the camera, so lateral steering and reversing keep the same perspective.
export function coast({scene,city,texture,load,box:place,random}){
 const verge=x=>x-Math.sign(x)*2.23
 const box=(color,x,...args)=>place(color,verge(x),...args)
 const sky=load(skyArt),shops=load(shopArt)
 scene.background=sky
 // Combine textured surfaces by block so only nearby blocks need drawing.
 const blocks=new Map()
 function panel(map,x,y,z,w,h,angle=0,index=-1,floor=false){
  const g=new T.PlaneGeometry(w,h)
  if(index>=0){
   const uv=g.attributes.uv
   for(let i=0;i<4;i++)uv.setX(i,(index+.013+uv.getX(i)*.974)/4)
  }
  if(floor)g.rotateX(-Math.PI/2)
  else g.rotateY(angle)
  g.translate(verge(x),y,z)
  add(map,z,g)
 }
 function add(map,z,g){
  const key=map.id+'-'+Math.floor(z/120)
  if(!blocks.has(key))blocks.set(key,{map,parts:[]})
  blocks.get(key).parts.push(g)
 }
 // The atlas has irregular gutters. Fit each stand of foliage to its own outline.
 const garden=load(gardenArt)
 const plants={
  palm:[[0,0],[574,0],[574,219],[540,219],[540,385],[447,485],[307,492],[307,1005],[0,1005]],
  tree:[[452,514],[586,364],[649,266],[1046,266],[1046,750],[980,792],[940,1002],[450,1002]],
  flowers:[[1000,810],[1124,642],[1532,642],[1532,1015],[1000,1015]]
 }
 function plant(type,x,z,width,height,angle=0){
  const hull=plants[type],xs=hull.map(p=>p[0]),ys=hull.map(p=>p[1])
  const top=Math.min(...ys),bottom=Math.max(...ys),left=Math.min(...xs),right=Math.max(...xs)
  const center=type==='palm'?188:(left+right)/2
  const g=new T.ShapeGeometry(new T.Shape(hull.map(([u,v])=>new T.Vector2(u,v))))
  const a=g.attributes.position,b=g.attributes.uv
  for(let i=0;i<a.count;i++){
   const u=a.getX(i),v=a.getY(i)
   b.setXY(i,u/1536,1-v/1024)
   a.setXYZ(i,(u-center)*width/(right-left),(bottom-v)*height/(bottom-top),0)
  }
  g.rotateY(angle);g.translate(verge(x),.04,z)
  add(garden,z,g)
 }
 const shade=texture(384,216,c=>{
  c.fillStyle='#293867'
  c.fillRect(160,99,240,12)
  for(let i=0;i<11;i++){
   c.beginPath();c.ellipse(120+Math.cos(i*2.3)*52,105+Math.sin(i*2.3)*43,56,10,i*2.3,0,7);c.fill()
  }
 })
 // Two-tone curbs, a raised walk on the town side and a low guardrail by the sea.
 box(0xffdfcb,-12,.025,-342,8,.19,764)
 box(0x77819b,-8.45,.093,-342,.12,.19,764)
 box(0xefdfbb,8.76,.03,-342,1.6,.16,764)
 for(let i=-18;i<364;i++){
  for(const s of [-1,1])box(i%2?0xff6666:0xfff8f5,7.89*s,.031,-2*i,.55,.062,2)
  if(i%2===0){
   box(0x667ba1,8.52,.43,-2*i,.2,.86,.21)
   box(0xfff9e5,8.48,.43,-2*i+.08,.16,.86,.11)
   box(0xc7b499,-10.4,.125,-2*i,4.1,.014,.036)
  }
 }
 for(const side of [-1,1]){
  box(0x313c60,7.61*side,.031,-342,.02,.065,764)
  box(0x545579,8.165*side,.079,-342,.032,.104,764)
 }
 box(0x4d6586,8.36,.61,-342,.14,.25,764)
 box(0xfff9ee,8.31,.67,-342,.13,.18,764)
 box(0xa5c6ec,8.24,.626,-342,.02,.04,764)
 for(let i=-2;i<47;i++){
  const z=-16*i,style=Math.floor(random()*4),h=6+random()*2.5,x=-11.35-random()
  // Two perpendicular elevations on a solid house, with projecting tile eaves.
  box(0xf7dbc3,x-4.1,h/2,z,8.2,h,9.7)
  panel(shops,x+.011,h/2+.08,z,9.75,h,Math.PI/2,style)
  panel(shops,x-4.08,h/2+.08,z+4.87,8.2,h,0,(style+1)%4)
  box(0x28304a,x-4.05,h+.08,z,8.64,.17,10.29)
  box([0x6c7283,0x457bd3,0x575e72,0xd9693d][style],x-4.08,h+.25,z,8.6,.23,10.25)
  if(style%2===0)for(let j=0;j<16;j++){
   const color=j%2?0xfff5dc:style===0?0xf4553e:0xffbf28
   box(color,x+.63,h*.485,z-4.54+j*.605,1.59,.1,.605,-.39)
   box(color,x+1.35,h*.416,z-4.54+j*.605,.09,.4,.605)
  }
  plant('tree',-13.65,z+7.6,6.4,7.4+(i%3)*1.17,.5)
  plant('flowers',-10.94,z+6.9,3.51,2.13,.95)
  box(0xffedcf,-10.3,.53,z+7.34,.29,1,5.22)
  box(0xaf977d,-10.3,1.06,z+7.34,.36,.072,5.25)
  box(0x856d5c,-10.125,.998,z+7.34,.016,.046,5.24)
  for(let j=0;j<5;j++)box(0xd2b8a3,-10.154,.56,z+5.36+j,.016,.86,.016)
  if(i%3===0||i%5===2){
   const ht=5.2+random()*2.8
   plant('palm',9.3,z,ht*.69,ht,-.53)
   panel(shade,6.58,.023,z+1,5.8,3.2,0,-1,true)
  }
  if(i%4===1)plant('flowers',9.07,z+5,3.5,1.19,-.75)
 }
 for(const {map,parts} of blocks.values()){
  const mat=new T.MeshBasicMaterial({map,alphaTest:.45,side:T.DoubleSide})
  if(map===shade){mat.transparent=true;mat.depthWrite=false;mat.opacity=.42}
  city.add(new T.Mesh(mergeGeometries(parts),mat))
  parts.forEach(g=>g.dispose())
 }
 const wire=[]
 for(let i=-1;i<24;i++){
  const z=-32*i+3
  box(0x352638,-9.12,4,z,.246,8,.274)
  box(0xa57363,-9.12,4,z+.009,.228,8,.271)
  for(const y of [2.8,5.65,6.25,7.36])box(0x2b2939,-9.12,y,z,.294,.066,.33)
  box(0xcf9466,-9,4,z,.085,8,.24)
  for(const y of [6.45,7.53]){
   box(0x363048,-9.1,y,z,2.6,.126,.14)
   for(const x of [-10.24,-8.12]){
    box(0x44455e,x,y+.15,z,.13,.24,.13)
    const height=u=>y+.26-4.6*u*(1-u)
    for(let n=0;n<12;n++)wire.push(verge(x),height(n/12),z-n/12*32,verge(x),height((n+1)/12),z-(n+1)/12*32)
   }
  }
 }
 const lines=new T.BufferGeometry()
 lines.setAttribute('position',new T.Float32BufferAttribute(wire,3))
 city.add(new T.LineSegments(lines,new T.LineBasicMaterial({color:0x303147})))
 return sky
}
