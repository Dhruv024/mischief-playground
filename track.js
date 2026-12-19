import * as T from 'three'

// A full-width strip of painted road. Keep the angled pencil grain
// in world space so it follows the asphalt, including in reverse.
export function raceway({texture,plane,box,random}){
 const asphalt=texture(1536,2048,(c,w,h)=>{
  const wash=c.createLinearGradient(0,0,w,0)
  for(const [t,tint] of [[0,'#6379ad'],[.18,'#758bc1'],[.46,'#8197c5'],[.78,'#758bb9'],[1,'#697daf']])wash.addColorStop(t,tint)
  c.fillStyle=wash;c.fillRect(0,0,w,h)
  for(const u of [.14,.29,.42,.58,.71,.86]){
   const x=u*w,g=c.createLinearGradient(x-80,0,x+80,0)
   g.addColorStop(0,'#1a295b00');g.addColorStop(.5,'#20356619');g.addColorStop(1,'#1a295b00')
   c.fillStyle=g;c.fillRect(x-80,0,160,h)
  }
  for(let i=0;i<16000;i++){
   c.fillStyle=random()<.48?'#fff8ed0c':'#1a275b0a'
   c.fillRect(random()*w,random()*h,1+random()*7,1+random()*80)
  }
  for(const x of [425,1085,45,1465]){
   const edge=x===45||x===1465
   c.fillStyle='#fff4ee'
   if(edge)c.fillRect(x,0,26,h)
   else for(let i=0;i<3;i++)c.fillRect(x,i*h/3,26,292)
  }
  for(let i=0;i<24000;i++){
   c.fillStyle=random()<.5?'#ffffee17':'#10205018'
   c.fillRect(random()*w,random()*h,random()*4,random()*11)
  }
 })
 asphalt.wrapT=T.RepeatWrapping;asphalt.repeat.y=51
 plane(asphalt,0,0,-344,11.54,768,-Math.PI/2)
 const ink=0x171d33
 const stripe=texture(1024,96,c=>{
  for(let i=0;i<32;i++)for(let j=0;j<3;j++){
   c.fillStyle=(i+j)%2?'#fff9f4':'#1b2036';c.fillRect(i*32,j*32,32,32)
  }
 })
 // The two outer columns continue the checker pattern around each corner.
 const arch=texture(1536,768,c=>{
  const fill=(color,x,y,w,h)=>{c.fillStyle=color;c.fillRect(x,y,w,h)}
  const tile=64
  for(let i=0;i<24;i++)for(let j=0;j<12;j++){
   if(j>=3&&i>=2&&i<22)continue
   const white=(i+j)%2
   fill(white?'#fff9ef':'#1a2037',i*tile,j*tile,tile,tile)
   fill(white?'#f0e6e6':'#101426',i*tile,j*tile+59,tile,5)
  }
  c.strokeStyle='#12172b';c.lineWidth=12;c.lineJoin='round'
  const shape=new Path2D('M6 767V26Q6 6 26 6H1510Q1530 6 1530 26V767H1408V192H128V767Z')
  c.stroke(shape)
  c.lineWidth=5;c.strokeStyle='#fff8d6'
  c.stroke(new Path2D('M15 757V24Q15 16 28 16H1508M1417 199V762'))
  for(const x of [8,1416]){
   fill('#27345d54',x+92,16,19,751)
   for(const y of [28,167,716]){
    for(const cx of [x+18,x+92]){
     c.fillStyle='#11182c';c.beginPath();c.arc(cx,y,7,0,7);c.fill()
     c.fillStyle='#f4eeda';c.beginPath();c.arc(cx-1,y-2,4,0,7);c.fill()
    }
   }
  }
  c.save();c.clip(shape)
  c.fillStyle='#ffffff20'
  c.fill(new Path2D('M200 0H395L231 200H51ZM423 0H455L291 200H260ZM1192 0H1322L1152 200H1022Z'))
  c.restore()
 })
 function gate(z){
  plane(stripe,0,.012,z,11.28,1.055,-Math.PI/2)
  const front=plane(arch,0,3.25,z+.245,13,6.5)
  front.material.alphaTest=.5
  box(ink,0,5.683,z,12.982,1.62,.47)
  box(0x424d68,0,4.865,z,12.86,.04,.41)
  for(const s of [-1,1]){
   const x=s*5.96
   box(ink,x,2.46,z,1.063,4.91,.47)
   box(0x464c66,x-s*.534,2.44,z,.012,4.82,.4)
   for(let j=0;j<9;j++){
    box(j%2?0x232b44:0xb3bed6,x-s*.543,j*.541+.27,z,.018,.533,.385)
   }
   box(ink,x,.157,z,1.18,.31,.84)
   box(0xffad30,x,.191,z+.42,.92,.075,.029)
   box(ink,x,6.507,z,.38,.08,.36)
   box(0xffce45,x,6.588,z,.238,.12,.194)
  }
 }
 gate(0);gate(-600)
}
