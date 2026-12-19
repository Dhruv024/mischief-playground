import {raceway} from './track'
import livery from './paint-reference.webp'
import {coast} from './coast'
import * as T from 'three'
import {supercar} from './motors'
import {mergeGeometries} from 'three/examples/jsm/utils/BufferGeometryUtils.js'

export function boulevard(canvas){
 const renderer=new T.WebGLRenderer({canvas,antialias:true,alpha:false,powerPreference:'high-performance'})
 const scene=new T.Scene(),camera=new T.PerspectiveCamera(48,1,.28,525)
 const textures=[]
 const manager=new T.LoadingManager()
 const ready=new Promise((resolve,reject)=>{
  manager.onLoad=resolve
  manager.onError=()=>reject(new Error('Palm Bay artwork could not be loaded'))
 })
 const loader=new T.TextureLoader(manager)
 function load(src){
  const tex=loader.load(src)
  tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)
  textures.push(tex)
  return tex
 }
 let seed=8102
 function random(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296}
 function texture(w,h,paint){
  const el=document.createElement('canvas');el.width=w;el.height=h
  paint(el.getContext('2d'),w,h)
  const tex=new T.CanvasTexture(el);tex.colorSpace=T.SRGBColorSpace;tex.anisotropy=Math.min(renderer.capabilities.getMaxAnisotropy(),8)
  textures.push(tex);return tex
 }
 scene.fog=new T.FogExp2(0xc6ecff,.0068)
 const sun=new T.DirectionalLight(0xfff4de,1.87);sun.position.set(-6,9,4)
 scene.add(new T.HemisphereLight(0xfffbff,0x959bd5,2.2),sun)
 const city=new T.Group();scene.add(city)
 const cube=new T.BoxGeometry()
 const batches=new Map(),temp=new T.Object3D()
 function put(geo,color,x,y,z,w,h,d,rz=0,ry=0,rx=0){
  if(!batches.has(geo))batches.set(geo,[])
  temp.position.set(x,y,z);temp.rotation.set(rx,ry,rz);temp.scale.set(w,h,d);temp.updateMatrix()
  batches.get(geo).push([temp.matrix.clone(),new T.Color(color)])
 }
 const box=(...args)=>put(cube,...args)
 function plane(tex,x,y,z,w,h,rx=0,ry=0,transparent=false){
  const m=new T.MeshBasicMaterial({map:tex,transparent,depthWrite:!transparent,side:T.DoubleSide})
  const o=new T.Mesh(new T.PlaneGeometry(w,h),m);o.position.set(x,y,z);o.rotation.set(rx,ry,0);city.add(o);return o
 }
 raceway({texture,plane,box,random})
 const sky=coast({scene,city,texture,load,box,random})
 // One instanced draw per shape and road section.
 for(const [geo,items] of batches){
  const mat=new T.MeshBasicMaterial({side:T.DoubleSide})
  for(let i=-1;i<10;i++){
   const group=items.filter(([m])=>Math.floor(-m.elements[14]/80)===i)
   if(!group.length)continue
   const mesh=new T.InstancedMesh(geo,mat,group.length)
   group.forEach(([m,color],n)=>{mesh.setMatrixAt(n,m);mesh.setColorAt(n,color)})
   city.add(mesh)
  }
 }
 const paint=load(livery)
 const player=supercar(false,texture,paint),bot=supercar(true,texture,paint)
 // Keep one coloured mesh per rigid assembly and batch the mapped paint separately.
 const inkMat=new T.MeshBasicMaterial({vertexColors:true,side:T.DoubleSide})
 function batch(group){
  const batches=new Map()
  for(const part of [...group.children]){
   if(!part.isMesh||part.material.transparent)continue
   part.updateMatrix()
   const g=part.geometry.index?part.geometry.toNonIndexed():part.geometry
   g.applyMatrix4(part.matrix);g.deleteAttribute('normal')
   let m=part.material
   if(!m.map){
    g.deleteAttribute('uv')
    const colors=new Float32Array(g.attributes.position.count*3)
    for(let i=0;i<colors.length;i+=3)m.color.toArray(colors,i)
    g.setAttribute('color',new T.BufferAttribute(colors,3));m=inkMat
   }
   if(!batches.has(m))batches.set(m,[])
   batches.get(m).push(g);group.remove(part)
  }
  for(const [mat,parts] of batches){
   group.add(new T.Mesh(mergeGeometries(parts),mat))
   parts.forEach(part=>part.dispose())
  }
 }
 for(const car of [player,bot]){
  batch(car.root)
  car.wheels.forEach(batch)
  scene.add(car.root)
 }
 const dust=new T.InstancedMesh(cube,new T.MeshBasicMaterial({color:0xfff4dc,transparent:true,opacity:.56}),75)
 scene.add(dust)
 const motion=matchMedia('(prefers-reduced-motion: reduce)').matches?0:1
 let width,height
 function render({distance,x,turn,elapsed,boost,other,clock,preview,running,side,speed}){
  const w=canvas.clientWidth,h=canvas.clientHeight
  if(!w||!h)return
  if(width!==w||height!==h){
   width=w;height=h;renderer.setPixelRatio(Math.min(devicePixelRatio,1.65));renderer.setSize(w,h,false)
   camera.aspect=w/h
  }
  city.position.z=distance
  const idle=preview
  const travel=running?Math.min(1,Math.abs(speed)/56):0
  const bob=motion*(travel*(.025*Math.sin(18*elapsed)+.009*Math.sin(33*elapsed))+(1-travel)*.004*Math.sin(clock*6))
  player.root.position.set(x,.008+bob*.3,0);player.root.rotation.set(bob*.09,-turn*.098,-turn*.034)
  player.update(distance,elapsed,speed>0?boost:0,running&&speed>4)
  bot.root.visible=elapsed>=7
  if(bot.root.visible){
   bot.root.position.set(side*3.28,0,distance-other)
   bot.update(other,elapsed,.65,running)
  }
  const portrait=Math.max(0,1.5-camera.aspect)
  camera.fov=48.5+boost*1.5+7*portrait
  camera.position.set(x*.95-idle*(.26+.063*Math.sin(clock*.86)*motion),1.664+portrait*.37+boost*.04+bob+idle*.078,4.98+idle*(.55+portrait*1.46)+portrait*2.29+boost*.02)
  camera.rotation.order='YXZ'
  camera.rotation.set(-.099-portrait*.079-bob*.04+idle*.036,-idle*(.041-.04*portrait)-turn*.021,turn*-.016*motion)
  // Anchor the painted sea horizon to the camera pitch, with overscan for turns.
  const skyW=Math.min(.94,camera.aspect*.374)
  sky.repeat.set(skyW,.91)
  sky.offset.set(.482-skyW*.5+idle*.015+turn*.009+x*.001,.205-.91*(.5-Math.tan(camera.rotation.x)/(2*Math.tan(camera.fov*Math.PI/360))))
  camera.updateProjectionMatrix()
  dust.visible=running&&speed>16&&motion>0
  if(dust.visible){
   dust.count=boost>.12?42:10
   for(let i=0;i<dust.count;i++){
    
    temp.position.set((i%2?1:-1)*(2.5+i%5),.35+(i%13)*.24,5-(i*78.7-distance*1.6+3000)%35)
    temp.scale.set(.013,.013,.56+boost*1.8)
    temp.updateMatrix();dust.setMatrixAt(i,temp.matrix)
   }
   dust.instanceMatrix.needsUpdate=true
  }
  renderer.render(scene,camera)
 }
 return {ready,render,dispose(){
  scene.traverse(o=>{o.geometry?.dispose();o.material?.dispose();if(o.isInstancedMesh)o.dispose()})
  textures.forEach(t=>t.dispose());renderer.dispose()
 }}
}
