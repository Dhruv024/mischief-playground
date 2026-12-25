import * as T from 'three'

// A small independent pass for the cel-shaded cloth, composited between the projected guests and HUD.
export function ghostModel(){
 const canvas=document.createElement('canvas')
 canvas.width=canvas.height=384
 const gl=canvas.getContext('webgl2',{alpha:true,antialias:true,premultipliedAlpha:true})
 if(!gl)return null
 const renderer=new T.WebGLRenderer({canvas,context:gl,alpha:true,antialias:true})
 const scene=new T.Scene(),cam=new T.PerspectiveCamera(33,1,.1,20)
 cam.position.set(0,0,5.55)
 const boo=new T.Group();scene.add(boo)
 const ink=new T.MeshBasicMaterial({color:0x211527,side:T.BackSide})
 const white=new T.ShaderMaterial({
  vertexShader:'varying vec3 n;varying vec3 p;void main(){p=position;n=normalMatrix*normal;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}',
  fragmentShader:`varying vec3 n;varying vec3 p;void main(){
   vec3 normal=normalize(n);
   float light=dot(normal,normalize(vec3(.45,.7,.7)));
   vec3 color=mix(vec3(.49,.47,.73),vec3(.865,.817,.89),smoothstep(-.22,-.17,light));
   color=mix(color,vec3(1.,.973,.872),smoothstep(.59,.61,light)*.78);
   color=mix(color,vec3(.45,1.,.82),1.-smoothstep(.12,.32,normal.z));
   gl_FragColor=vec4(color,1.);
   #include <colorspace_fragment>
  }`})
 function solid(parent,geom,x=0,y=0,z=0,f=1.054){
  const mesh=new T.Mesh(geom,white)
  parent.add(mesh);mesh.position.set(x,y,z)
  const border=new T.Mesh(geom,ink);border.scale.setScalar(f);mesh.add(border)
  return mesh
 }
 const N=56,M=34,coords=[],idx=[]
 for(let j=0;j<=M;j++)for(let i=0;i<N;i++){
  coords.push(0,0,0)
  const a=j*N+i,b=j*N+(i+1)%N
  if(j<M)idx.push(a,a+N,b,b,a+N,b+N)
 }
 const fabric=new T.BufferGeometry()
 const data=new T.Float32BufferAttribute(coords,3);fabric.setAttribute('position',data);fabric.setIndex(idx)
 const body=solid(boo,fabric,0,0,0,1.04);body.frustumCulled=false;body.children[0].frustumCulled=false
 const ball=new T.SphereGeometry(1,28,18)
 const hands=[-1,1].map(side=>{
  const group=new T.Group();boo.add(group)
  solid(group,ball,0,0,0,1.14).scale.set(.195,.212,.185)
  solid(group,ball,-side*.13,.067,.008,1.12).scale.set(.103,.112,.134)
  return group
 })
 // A curved face panel follows the rounded crown of the sheet.
 const skin=document.createElement('canvas');skin.width=512;skin.height=416
 const ctx=skin.getContext('2d'),tex=new T.CanvasTexture(skin)
 tex.colorSpace=T.SRGBColorSpace;tex.generateMipmaps=false;tex.minFilter=T.LinearFilter
 const faceGeo=new T.PlaneGeometry(1,1,32,20),pos=faceGeo.getAttribute('position')
 for(let i=0;i<pos.count;i++){
  const a=pos.getX(i)*1.73,y=pos.getY(i)*1.14+.265,r=(y>.34?Math.sqrt(Math.max(.01,.81**2-(y-.34)**2)):.81)+.056
  pos.setXYZ(i,r*Math.sin(a),y,.91*r*Math.cos(a))
 }
 const face=new T.Mesh(faceGeo,new T.MeshBasicMaterial({map:tex,transparent:true,depthWrite:false,depthTest:false}))
 boo.add(face)
 const black='#191321'
 function oval(x,y,w,h,c,b=0){
  ctx.beginPath();ctx.ellipse(x,y,w,h,0,0,Math.PI*2);ctx.fillStyle=c;ctx.fill()
  if(b){ctx.strokeStyle=black;ctx.lineWidth=b;ctx.stroke()}
 }
 let last=''
 function draw(t,h,grin=false){
  if(gl.isContextLost())return null
  const speed=Math.min(1,Math.hypot(h.vx,h.vy)/470),scare=Math.sin(h.scare/.65*Math.PI),swing=Math.sin(3*t)
  const bend=Math.min(1,Math.max(-1,h.vx/485)),dir=h.dir
  boo.rotation.y=dir*(.44+.045*swing)+.18*bend
  boo.rotation.z=-bend*.16+.025*swing
  boo.rotation.x=h.vy*.00019+Math.cos(t*2)*.036
  boo.scale.set(1+.064*scare,1+.065*scare+.017*swing,1)
  for(let j=0;j<=M;j++){
   const u=Math.min(j,30)/30,roll=Math.max(0,(j-30)/4),bottom=Math.max(0,(u-.36)/.64),q=Math.min(1,u/.36)*Math.PI/2
   const hem=Math.pow(bottom,3)
   for(let i=0;i<N;i++){
    const a=i*Math.PI*2/N,wave=Math.sin(a*5+t*3.5),fold=Math.cos(a*4-t*2.2)
    const r=(.81*Math.sin(q)+bottom*bottom*(.143+.048*wave+.072*fold))*(1-.997*roll*roll)
    const x=r*Math.sin(a)-(.16*dir+.27*bend)*bottom**2
    const y=.34+.81*Math.cos(q)-1.26*bottom+hem*(wave*.124+fold*.045+.095*speed)*(1-roll)+roll*.48
    data.setXYZ(j*N+i,x,y,.91*r*Math.cos(a))
   }
  }
  data.needsUpdate=true;fabric.computeVertexNormals()
  for(let i=0;i<2;i++){
   const sign=i?1:-1,hand=hands[i]
   hand.position.set(sign*(.666+scare*.41+(grin?.08:0)),-.205+.068*Math.sin(4*t+i)+scare*.54,.745)
   hand.rotation.z=-sign*(.34+.31*scare)
  }
  const blink=t%4.6>4.45,smile=grin||scare>.06
  const look=[dir,blink,smile,Math.round(scare*6)].join()
  if(last!==look){
   last=look;ctx.clearRect(0,0,512,416)
   for(const side of [-1,1]){
    const x=256+side*78
    oval(x,145,71,blink?5:99,'#fffdf7',10)
    if(!blink){oval(x+dir*24,155,31,55,black);oval(x+dir*33,132,11,15,'white')}
    oval(256+side*169,250,35,13,'#ff999e')
   }
   ctx.beginPath();ctx.moveTo(199,261);ctx.quadraticCurveTo(256,smile?298:310,313,261)
   ctx.bezierCurveTo(315,smile?417:387,195,smile?417:387,199,261)
   ctx.fillStyle='#3e1934';ctx.fill();ctx.save();ctx.clip()
   oval(263,smile?376:360,56,43,'#ff8087');ctx.restore();ctx.strokeStyle=black;ctx.lineWidth=9
   ctx.beginPath();ctx.moveTo(199,261);ctx.quadraticCurveTo(256,smile?298:310,313,261);ctx.bezierCurveTo(315,smile?417:387,195,smile?417:387,199,261);ctx.stroke()
   tex.needsUpdate=true
  }
  renderer.render(scene,cam)
  return canvas
 }
 return {draw,dispose(){for(const r of [ball,fabric,faceGeo,tex,face.material,ink,white])r.dispose();renderer.dispose();renderer.forceContextLoss()}}
}
