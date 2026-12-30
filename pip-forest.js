import {woodland} from './pip-wild'
import {cast,kit} from './pip-cast'
import {dice,clamp,floorY,handX,handY,vineLength} from './pip-run'
const {sin,cos,PI,min,max}=Math, ink='#25170d'
// Screen-space framing is independent of world physics and device pixels.
export function grove(canvas,sheet){
 const c=canvas.getContext('2d',{alpha:false})
 const api=kit(c,sheet),{at,tile,draw,line,color,oval}=api
 const {pip,raptor}=cast(api)
 const wild=woodland(api)
 const rnd=dice(5003)
 const img=(g,x,y,w=g.width,h=g.height)=>c.drawImage(g,x,y,w,h)
 const frame=tile(0,0,448,941,'M0 93H285L308 133L386 114L371 163Q339 177 302 200Q223 239 163 318Q127 354 99 469L42 696L88 770L165 863L135 941H0Z')
 const bank=tile(0,648,313,293,'M0 708L43 677L72 707L95 706L114 715L141 697L168 685L201 684L232 676L264 657L256 674L279 664L291 680L312 679L301 704L310 738L307 751L246 766L216 773Q127 794 133 873L79 941H0Z')
 // One continuous silhouette for a platform; the tip is its spring joint.
 const bough=tile(726,550,644,200,'M728 641L730 622Q729 614 744 607Q749 591 771 581L784 570L806 567L820 576L850 580L882 562L893 552L907 554L904 568L929 582L951 568L967 588L1039 588L1064 580L1082 577L1101 563L1123 560L1137 577L1161 557L1183 566L1195 557L1212 566L1237 558L1282 570L1338 582L1368 641L1330 723L1212 746L1146 738L1096 714L1021 705L962 718L849 709Q807 671 767 673Q737 672 738 644L731 650Z')
 const house=tile(1130,0,542,941,'M1400 132L1430 128L1440 159L1542 158L1672 180V941H1136L1177 900L1201 852L1217 797L1193 752L1231 637L1272 571L1266 541L1231 534L1235 502L1264 501L1265 474L1236 471L1236 454L1266 452L1261 348L1208 352L1203 334L1212 319L1241 316L1276 299L1336 280L1406 231L1421 208L1467 172L1466 153L1488 153L1601 188L1445 135L1379 213L1324 250L1308 208L1272 150L1290 125Z')
 const roof=tile(1202,143,470,234,'M1203 336L1219 319L1335 278L1402 234L1461 155L1480 147L1544 165L1619 174L1672 204V368L1598 326L1275 357L1206 354Z')
 const mushroom=tile(923,464,160,84,'M924 521Q920 483 995 465Q1054 464 1080 506Q1090 538 1047 543L981 538Q940 552 924 521Z')
 const flower=tile(852,558,63,50,'M858 582L857 570L869 573L879 565L887 570L898 568L901 575L909 577L906 588L898 601L882 603L876 596L862 596Z')
 const fungus=tile(1076,633,102,51,'M1079 651Q1104 627 1149 640L1175 649L1170 658L1149 678L1127 680L1108 666L1082 660Z')
 const river=tile(433,624,322,317,'M433 677L493 656L530 642L555 646L601 639L663 650L705 667L755 677V941H433Z')
 const hill=tile(433,624,322,158,'M433 677L493 656L530 642L555 646L601 639L663 650L705 667L755 677V782H433Z')
 const cloud=tile(470,546,254,90,'M472 622Q479 613 492 616Q497 607 509 613Q524 620 530 611Q541 610 548 598Q556 595 568 601Q568 580 588 581Q600 566 621 578Q637 537 671 555Q684 560 690 578Q703 572 710 587Q722 601 701 610L720 618Q696 625 675 620Q656 631 640 624Q603 632 576 623Q540 639 526 624Q506 634 487 629Z')
 const cluster=tile(228,104,304,243,'M313 110L419 108L434 166Q468 153 483 159Q509 146 502 170Q529 176 526 197Q519 209 503 201Q533 245 495 246L465 215Q451 248 439 216L430 192L401 214Q438 242 405 245Q411 277 384 261Q416 287 416 306Q410 332 380 314Q403 354 367 338Q336 325 351 298Q329 319 324 291Q286 349 273 298L286 257Q235 308 231 254L251 200L304 173Z')
 const sprout=tile(866,606,60,64,'M891 621Q906 591 922 633Q907 620 897 641Q922 619 924 660Q903 663 892 642Q870 668 871 642Q877 631 890 635Z')
 const foliageEdge=tile(51,849,115,85,'M55 907Q52 855 92 850L103 859Q142 838 164 900Q129 884 131 929Q103 924 100 896Z')
 const paper=document.createElement('canvas');paper.width=paper.height=160
 const grain=paper.getContext('2d'),g=grain.createImageData(160,160)
 for(let i=0;i<g.data.length;i+=4){
  const value=rnd()*255
  g.data[i]=g.data[i+1]=g.data[i+2]=value;g.data[i+3]=14
 }
 grain.putImageData(g,0,0)
 const wash=c.createPattern(paper,'repeat')
 const note=tile(658,444,76,73,'M662 485L688 478L695 448Q745 450 723 481L710 477L704 499Q676 533 662 502Z')
 const sprig=tile(424,844,120,96,'M424 940L438 899L448 878L475 863L498 865L515 854L544 867L534 925L526 940Z')
 const nut=tile(1277,773,101,92,'M1280 850L1294 819L1310 811L1306 795L1331 774L1350 789L1374 811L1369 833L1320 847Z')
 const floatLeaf=tile(386,750,45,56,'M389 754L404 754L423 769L430 803L402 795L391 786Z')
 const leafColors=['#8cc633','#b6d846','#75b546','#42873a','#dae459','#4a9e42']
 // A canopy built from overlapping masses of sun, shade and torn leaf edges.
 const crowns=Array.from({length:9},(_,n)=>{
  const random=dice(n*78+3601)
  const node=document.createElement('canvas')
  node.width=423;node.height=319
  const g=node.getContext('2d'),k=kit(g,sheet)
  g.scale(1.4,1.4);g.translate(151,106)
  g.lineCap=g.lineJoin='round'
  const colors=['#184937','#2b6a37','#428529','#68a92a','#91bb23','#b7d52b','#dce833','#fff367']
  const dark=n%3===0
  const outline='M-110 -7Q-130 -32 -92 -46Q-88 -78 -43 -69Q-26 -115 18 -84Q74 -103 92 -50Q134 -51 111 -16Q146 5 108 29Q120 60 72 53Q57 90 17 71Q-13 106 -43 68Q-97 94 -91 39Q-146 34 -110 -7Z'
  k.draw(outline,k.color(0,-66,148,colors[dark?2:5],colors[dark?0:1]),4,'#1c300e')
  const shape='M0 1Q-20 -11 -22 4Q-23 13 -15 19L-21 19Q-13 32 -7 32L-10 35Q-4 39 6 55Q11 38 23 30L16 30Q29 17 22 14Q33 -6 16 -9Q4 -9 0 1Z'
  for(let i=0;i<48;i++){
   const a=i*2.399,r=Math.sqrt(1-i/52),x=101*r*cos(a),y=60*r*sin(a)-13
   const v=.45+random()*.59
   const z=Math.min(5,Math.max(0,Math.floor(2.6-y*.025+random()*1.65)-(dark?2:0)))
   k.at(x,y,-x*.011+random()*1.7-.82,v*(.76+.46*random()),v,()=>{
    k.draw(shape,colors[z],i<14?3.3:1.7,i<14?'#173416':'#2030099a')
    k.draw('M0 1Q-9 12 -1 27L-3 23L5 47Q9 25 18 21L11 23L20 7L10 11L16 -4Q7 -5 0 1Z',colors[z+1],0)
    k.draw('M-3 2L5 41M1 25L15 12M-1 17L-15 8',null,1.6,'#23451999')
    if(random()>.29)k.draw('M4 4Q8 -5 15 -4L11 3L14 3L6 12Z',colors[z+2],0)
   })
  }
  for(let i=0;i<66;i++){
   const x=random()*191-98,y=random()*70-45
   k.oval(x,y,random()*3,random()*4,i%3?'#fffa733f':'#33551a5e',0)
  }
  return node
 })
 function spray(x,y,a,k,id,t){
  const stamp=crowns[Math.abs(id)%9]
  at(x,y,a+.045*sin(t*1.43+id),k*(id%2?1:-1),k,()=>img(stamp,-151,-106,302,228))
 }
 const motes=Array.from({length:85},(_,i)=>({x:rnd()*3600,y:rnd()*2610,s:4+rnd()*12,a:rnd()*7,i}))
 function leaf(x,y,r,k,hue,fold=1){
  at(x,y,r,k*fold,k,()=>{
   draw('M0 0Q-25 11 0 42Q24 14 0 0Z',leafColors[hue%6],2.5)
   draw('M0 3Q3 14 -1 33',null,1.5,'#394517')
  })
 }
 function sky(t,scroll,W,H,weather){
  c.fillStyle=color(0,-110,870,'#2198ee','#bdecff');c.fillRect(-4,-390,W+8,H+800)
  for(let i=0;i<7;i++){
   const k=i%3*.44+.77
   const x=(i*424+t*(20+4*k)-scroll*.052+16960)%2820-498
   const y=226+(i*129)%342+12*sin(t*.61+i)
   img(cloud,x,y,273*k,92*k)
  }
  for(let i=-1;i<7;i++){
   const x=i*458-(scroll*.092%916)
   at(x+(i%2?458:0),580+5*sin(t*.8),0,i%2?-1:1,1,()=>img(hill,0,0,460,190))
  }
  for(let i=-1;i<5;i++){
   const x=i*753-scroll*.144%1506
   at(x+(i%2?753:0),601,0,i%2?-1:1,1,()=>img(river,0,0,755,381))
  }
  c.fillStyle=color(0,894,540,'#75b062','#164f39')
  c.fillRect(-5,958,W+10,1750)
  for(let row=0;row<=Math.max(0,Math.ceil((H-904)/152));row++){
   const d=scroll*(.24+.041*row)
   for(let i=-1;i*148<W+170;i++){
    const x=i*148-d%148,id=i+Math.floor(d/148)+31*row
    const y=963+129*row+21*cos(id*72.51)+14*sin(id+t*.63)
    at(x,y,.06*cos(t+id),id%2?1:-1,1,()=>img(sprig,-161,-112,330,301))
    at(x+92,y+136,.07*sin(t+id),id%2?-1:1,1,()=>img(sprig,-173,-142,368,323))
   }
  }
  // Atmospheric light shafts and distant crowns sit between two parallax planes.
  c.save()
  for(let i=0;i<3;i++){
   const a=W*.681+i*68+28*sin(t*.65+i*.2)+184*cos(scroll*.00053)
   c.beginPath();c.moveTo(a,-24);c.lineTo(a+54,0);c.lineTo(a-291,517);c.lineTo(a-437,535);c.closePath()
   c.fillStyle=color(0,63,434,'rgba(255,248,175,.43)','rgba(255,248,192,0)');c.fill()
  }
  c.globalAlpha=.94
  const off=scroll*.203
  for(let i=-1;i*362<W+510;i++){
   const x=i*362-(off%362),id=i+Math.floor(off/362)
   at(x,-18+32*cos(id*8),.094*sin(t*1.35+id),id%2?-1:1,1,()=>img(cluster,-175,-122,350,294+48*sin(id*41)))
  }
  c.restore()
  if(weather){c.fillStyle='rgba(40,38,105,'+weather*.35+')';c.fillRect(-5,-500,W+10,H+900)}
 }
 function overhead(t,scroll,W){
  const d=scroll*.38
  c.fillStyle=color(0,-oy-220,282,'#12392d','#28521b')
  c.fillRect(-4,-oy-410,W+8,oy+390)
  for(let r=0;r<Math.max(1,Math.ceil(oy/94)+1);r++){
   const step=176,off=d*(1-r*.08),origin=Math.floor(off/step)
   for(let i=-2;i*step<W+260;i++){
    const id=i+origin+r*15,x=(id-r*15)*step-off
    const y=-r*94-48+23*sin(id*1.77)+28*cos(id*3.19)
    spray(x,y,.18*sin(id*21),1.32+.16*cos(id),id,t)
   }
  }
  const start=Math.floor(d/612)
  for(let i=-1;i*612<W+700;i++){
   const id=start+i,x=612*id-d
   const y=-16+33*cos(id*5.59)
   at(x,y,.024*sin(t*.89+id),1,1,()=>{
    draw('M-83 -62Q126 37 257 -10Q452 -57 720 -16L714 14Q461 -19 239 40Q97 78 -85 -28Z',color(0,-42,80,'#61301e','#b86c2f'),5)
    draw('M-41 -30Q54 32 204 12T444 -18M379 3Q405 -10 601 2M35 23Q100 53 186 32',null,3,'#4c2919')
    draw('M116 20Q155 1 197 6L163 13ZM356 -13Q403 -22 438 -8L401 -11Z','#e39a44',0)
    const dx=135+58*sin(5*id)
    at(dx,31,.09*sin(t*1.5+id),1,.66+.3*cos(id*7),()=>{
     draw('M0 -8C-18 51 45 84 20 133Q7 151 4 134Q3 122 16 130',null,6,'#223918')
     for(let b=0;b<6;b++){
      const a=b*18
      wild.leaf(11-12*cos(a*.034),a,-(b%2?1:-1)*(.97+.22*sin(t*2-b*.3)),1-b*.09,b%3)
     }
    })
    for(let j=0;j<4;j++){
     const n=id*4+j
     spray(j*166,3+34*sin(n*4.25),.18*sin(n*43),.96+.24*cos(n*2.59),n+13,t)
    }
   })
  }
 }
 function trunk(x,y,t,j,width){
  at(x,y,0,width/311,1,()=>{
   const outline='M-117 -1090Q-139 -545 -177 -360Q-130 -215 -177 165L-234 1102L227 1097Q131 226 151 -79Q134 -386 226 -1075Z'
   draw(outline,color(0,-500,884,'#895130','#af6a39'),6)
   c.save();c.clip(new Path2D(outline))
   c.globalAlpha=.87
   for(let row=0;row<6;row++)for(let cell=0;cell<3;cell++){
    const x=-256+cell*171,y=-1047+row*376
    at(x+(cell%2?172:0),y+(row%2?378:0),0,cell%2?-1:1,row%2?-1:1,()=>c.drawImage(sheet,9,105,78,157,0,0,173,379))
   }
   c.globalAlpha=1
   const seed=dice(j+315)
   for(let i=0;i<64;i++){
    const u=(seed()-.5)*272,v=seed()*1340-846
    const p=new Path2D()
    p.moveTo(u,v);p.bezierCurveTo(u+36,v+64,u-32,v+147,u-37,v+236)
    draw(p,null,4+seed()*26,i%3?'#73362038':'#ffb65047')
    draw(p,null,1.55,i%3?'#542f22aa':'#804327')
   }
   for(let i=0;i<3;i++){
    const u=seed()*167-102,v=seed()*275-372+i*187
    at(u,v,.278,.77,1,()=>{
     oval(0,0,19,49,'#9f562c',2.8)
     oval(0,0,9,32,'#6a351b',2)
     oval(1,0,3,12,'#2e1a12',1)
    })
   }
   for(let i=0;i<12;i++){
    const u=seed()*235-136,v=seed()*934-577
    at(u,v,.41,.9,1,()=>{
     oval(0,0,7+seed()*14,11+seed()*51,'#ffca6f99',0)
     oval(-4,-11,9,18,'#ffdf89b7',0)
    })
   }
   c.restore()
   at(j%2?142:-155,-242+65*sin(j*3.41),.12*cos(j),j%2?-1:1,1,()=>{
    img(fungus,-34,0,105,49);if(j%3)img(fungus,0,43,70,32)
   })
   for(let i=0;i<3;i++)spray(i*134-139,-559-31*cos(j*2+i),.12*sin(i),.96,i+8*j,t)
  })
 }
 function vine(a,t,attached){
  const ang=a.a,span=a.len
  const lag=a.lag||0
  const sway=sin(t*2.48+(a.i||0))
  const bend=attached?0:11*sway
  const pos=u=>{
   const f=clamp(u/span,0,1)
   const k=max(0,u-span),theta=ang+lag-.34*ang
   return [a.x+sin(ang)*span*f+sin(theta)*k+sin(t*4-k*.015)*k*.07+bend*sin(PI*f),
    a.y+cos(ang)*span*f+cos(theta)*k]
  }
  const x=a.x,y=a.y
  // A real anchor under the canopy. The grip is exactly on the taut section.
  at(x,y,0,1,1,()=>{
   draw('M-8 4Q-33 -102 -6 -230L12 -230Q-10 -89 9 4Z','#829522',4)
   draw('M-3 -6Q-22 -104 1 -208',null,3,'#d3dd42')
   draw('M-158 -40Q-91 -37 -14 -26Q44 -28 125 -65L132 -35Q78 -4 -1 4Q-44 4 -161 -15Z','#965027',4.5)
   draw('M-152 -28Q-95 -22 -50 -19M-107 -13L-33 -9M24 -14Q76 -26 112 -48',null,2,'#492715')
   draw('M-19 -30C-52 -10 -12 18 6 5Q-24 3 -3 -28Z','#bbcd2b',3.4)
   draw('M-3 -29C28 -38 23 -1 -4 9L-10 1Q12 -15 -3 -29Z','#c0cd31',3.4)
   spray(-112,-46,.1,.61,3,t);spray(92,-50,-.6,.63,4,t)
  })
  const path=new Path2D()
  path.moveTo(x,y)
  for(let i=1;i<=32;i++)path.lineTo(...pos(i*vineLength/32))
  draw(path,null,24,'#1e290e');draw(path,null,17,'#397327');draw(path,null,8,'#6c9c19')
  for(let i=0;i<13;i++){
   const u=i*vineLength/13
   const [x,y]=pos(u),[nx,ny]=pos(u+vineLength/13)
   at(x,y,-Math.atan2(nx-x,ny-y),1,1,()=>{
    draw('M-7 -5Q-14 8 2 21Q10 30 6 38C20 25 -2 11 -7 -5Z','#b2cd26',2.76,'#2a370e')
    draw('M-6 1Q-6 8 4 18',null,3,'#f4ea61')
    if(attached&&Math.abs(span-u)<40)return
    const d=i%2?-1:1
    const wind=.18*sin(t*3.28-i*.46)+(a.v||0)*.08
    if(i===3||i===8)at(6,7,.12+wind,d,1,()=>{
     const strand='M0 0C49 19 31 69 62 59C81 54 70 33 59 41Q53 48 61 50'
     draw(strand,null,7,'#293713');draw(strand,null,3.8,'#a6c22d')
    })
    if(i<5||i%3!==0){
     const k=1.14-i*.042+.16*sin(i*27)
     wild.leaf(7*d,9,wind-d*(1.13+.19*cos(i*18)),k,i%3!==1)
     if(i%3===1)wild.leaf(-7*d,15,wind+d*.86,k*.72,true)
    }
   })
  }
  const [ex,ey]=pos(vineLength)
  wild.leaf(ex,ey,-ang+.22*sway,.69,true)
 }
 function hut(x,y,t){
  at(x,y,0,1,1,()=>{
   trunk(803,0,t,99,441)
   img(house,400,-581)
   at(567,-471,.053*sin(t*2),1,1,()=>img(cluster,-133,-125,229,215))
   img(roof,472,-438)
   // Flag is tethered to a fixed pole, while the pennant trails the wind.
   line(747,-417,747,-499,ink,11);line(747,-418,747,-495,'#ffc247',6)
   oval(747,-498,9,9,'#ffcc49',3)
   at(752,-487,.08*sin(t*4),1,.9+.09*cos(t*5),()=>{
    draw('M0 0Q23 -6 43 6T89 12L69 27L88 42Q70 49 42 38T0 44Z','#f73c28',3.7)
    draw('M5 4Q34 2 51 14',null,3,'#ffae57')
   })
   const lx=836+3*sin(t*2.68)
   const halo=c.createRadialGradient(lx,-211,4,lx,-211,67+8*cos(t*5))
   halo.addColorStop(0,'#fff09acf');halo.addColorStop(1,'#ffb21a00')
   oval(lx,-211,88,88,halo,0)
   for(const d of [-1,1]){
    at(696+d*23,-147-7*Math.max(0,sin(t*5+d)),.12*sin(t*4+d),.96,.96,()=>{
     oval(0,0,26,23,'#ffdf38',3.3)
     for(let j of [-1,1]){
      draw(j<0?'M-14 -4Q-8 -12 -3 -5':'M5 -5Q11 -13 15 -5',null,2.6)
      at(j*21,5,j*(.52+.47*cos(9*t+d)),j,1,()=>draw('M0 0Q13 -18 17 -13Q23 -5 6 8','#ffdc25',2.6))
     }
     oval(1,4,6,4+3*cos(t*9+d),'#f57018',2)
    })
   }
   c.drawImage(sheet,1357,454,141,24,627,-127,141,24)
  })
 }
 // A waystation tucked into the trunk, with its own pennant, lamp and window.
 function platformTop(p,t,preview=false){
  const w=p.end-p.from
  const since=t-p.breakAt
  if(since>1.5)return
  const y=floorY(p,t),x=p.from
  if(p.kind==='nest')hut(x,y,t)
  const falling=max(0,since)
  c.save()
  c.translate(x,y+886*falling*falling);c.rotate(.52*falling)
  if(preview||p.kind==='nest')img(bough,0,-35,644,200)
  else {
   const mid=w*.526
   const u=mid<420?310:540
   c.drawImage(bough,0,0,u,198,0,-35,mid+.8,196)
   at(w,0,0,-1,1,()=>c.drawImage(bough,0,0,u,198,0,-35,w-mid+.7,196))
   at(mid-27,57,.024*sin(t+p.i),1,1,()=>img(fungus,-51,-4,116,58))
   at(mid+29,91,.025*sin(t+p.i),1,1,()=>img(fungus,-51,-4,76,38))
  }
  for(let j=1;j<=4;j++){
   const u=(preview?w:min(w,625))*(.13+.19*j)
   at(u,8,.215*sin(2.2*t+j),.55+.11*(j%3),.55+.11*(j%3),()=>img(flower,-26,-46))
  }
  for(let j=0;j<(preview||p.kind==='nest'?2:3);j++){
   const xx=j===0?83:j===1?163:w-117
   let a=xx,b=61
   for(let i=0;i<(j===1?6:4);i++){
    const f=.25*sin(t*2.6+j*2+p.i-i*.47)+.11*cos(i*1.5+j*2)
    const nx=a+sin(f)*28,ny=b+cos(f)*28
    line(a,b,nx,ny,ink,6);line(a,b,nx,ny,'#96b322',3.4)
    wild.leaf(a,b,-f+(i%2?1:-1)*(.85+.17*sin(t*2-i)),.95-i*.058,i%3)
    a=nx;b=ny
   }
   leaf(a,b,.2*sin(t*3+j),.63,j)
  }
  for(let j=0;j<14;j++){
   const z=2.7*j+p.i
   leaf(w*(.16+j*.052),2+sin(j)*6,PI+cos(z)*.97+.28*sin(t*2+z),.48+.14*cos(z),j)
  }
  if(p.kind==='spring'){
   const x=w-106,d=t-p.spring,b=d<.75?sin(20*d)*Math.exp(-6*d):0
   at(x,-1,0,1,1,()=>{
    const h=47+16*b+2*sin(t*5)
    oval(0,-3,44,7,'#b9864a',4)
    for(let i=0;i<4;i++)oval(0,-5-i*h*.265,31,h*.18,'#fff4da',5,ink,-.096)
    at(0,-h,.028*cos(t*5),1+.13*b,1-.22*b,()=>img(mushroom,-80,-73))
    for(let i=0;i<3;i++)at(50+i*22,-118+i*8+6*cos(t*6+i),i*.37+.12,1,1,()=>draw('M0 0L-4 -23H7L5 0Z','#ffe347',3))
   })
  }
  c.restore()
 }
 function streaks(x,y,t,k,dir=1){
  at(x,y,0,k*dir,k,()=>{
   for(let i=0;i<4;i++){
    const tick=(t*2.2+i*.33)%1
    c.globalAlpha=Math.max(0,sin(PI*tick))*.85
    at(-39-98*tick,i*28-30,.14-i*.102,1,.63+i*.14,()=>{
     draw('M0 0Q-45 9 -125 -3Q-60 16 0 0Z','#fffef2',0)
    })
   }
  })
 }
 function token(x,y,t,k){
  at(x,y+.14*43*sin(t*4),.14*sin(t*4),k,k,()=>{
   const light=c.createRadialGradient(0,0,9,0,0,53)
   light.addColorStop(0,'#ffdf33fd');light.addColorStop(.55,'#ffe7749e');light.addColorStop(1,'#fffacf00')
   oval(0,0,57,57,light,0)
   img(note,-36,-38)
   for(let i=0;i<5;i++){
    const a=t*1.43+1.2566*i,r=48+7*sin(t*5+i)
    line(r*cos(a),r*sin(a),(r+9)*cos(a),(r+9)*sin(a),'#fffc9a',4)
   }
  })
 }
 function litter(t,scroll,W,H,front,weather){
  for(const q of motes){
   const close=q.i%4===0
   if(close!==front)continue
   const y=(q.y+t*(49+q.s*4+weather*101))%(H+204)-118
   const x=(q.x+112000-scroll*(close?1.24:.66)-t*(q.s*7+weather*95)+57*cos(y*.01+q.i))%(W+120)-60
   if(q.i%3)at(x,y,q.a+1.72*t,.34*(close?2.5:1.19)*sin(t*3.12+q.i),q.s*(close?.054:.033),()=>img(floatLeaf,-25,-25))
   else oval(x,y,q.s*.24,q.s*.237,'rgba(255,250,184,'+(.51+.4*sin(t*4+q.i))+')',0)
  }
 }
 let W=1672,H=941,scale=1,ox=0,oy=0
 function resize(){
  const cw=canvas.clientWidth,ch=canvas.clientHeight
  if(!cw||!ch)return
  const ratio=min(1.7,window.devicePixelRatio||1,1850/cw,1290/ch)
   const w=Math.round(cw*ratio),h=Math.round(ch*ratio)
   if(canvas.width!==w||canvas.height!==h){canvas.width=w;canvas.height=h}
  const a=cw/ch
  H=a>1.6?min(941,max(827,1672/a)):min(1651,1125/a+235)
  W=max(925,H*a)
  H=W/a
  scale=canvas.width/W
  ox=W*.297;oy=(H-941)*.39
 }
 const cameraX=s=>min(s.cam-ox,s.home.from+940-W)
 // Match the drawn cabin in world space, independent of pixel ratio and orientation.
 const cabinOutline=new Path2D('M-255 -241L-97 -398L44 -388L192 -238L150 -208L158 -77L44 3H-88L-224 -77L-204 -223Z')
 function houseAt(s,clientX,clientY){
  const box=canvas.getBoundingClientRect()
  const x=(clientX-box.left)*canvas.width/(box.width*scale)+cameraX(s)-s.floor.door
  const y=(clientY-box.top)*canvas.height/(box.height*scale)-oy-floorY(s.floor,s.t)
  c.save();c.resetTransform()
  const inside=c.isPointInPath(cabinOutline,x/.96,y/.96)
  c.restore()
  return inside
 }
 function render(s,menuTime,menuGems=0){
  const intro=!s,t=intro?menuTime:s.t,storm=s?.storm||0
  const cam=intro?0:cameraX(s)
  c.setTransform(scale,0,0,scale,0,oy*scale)
  c.lineJoin=c.lineCap='round'
  sky(t,cam,W,H,storm)
  if(storm){
   for(let k=0;k<44;k++){
    const x=(k*53+160000-t*965)%2290,y=(k*151+t*212)%(H+395)-175
    line(x,y,x-62,y+14,'rgba(253,253,246,'+.41*storm+')',2.7)
   }
  }
  if(s?.shade>.001){
   c.save();c.globalAlpha=s.shade
   c.fillStyle='#141545b9';c.fillRect(-4,-oy-12,W+8,H+24)
   for(let i=0;i<22;i++)wild.shine((i*347-cam*.25+49000)%1867,137+i*119%718+22*sin(t+i),8+5*sin(t*4+i),'#fff765e0')
   c.restore()
  }
  litter(t,cam,W,H,false,storm)
  c.save()
  if(intro){
   const k=W/1672
   c.translate(0,(1-k)*510);c.scale(k,k)
   if(k<.97){
    for(let i=0;i<10;i++)at(i*186,925+50*sin(i),.18*cos(i+t),1,1,()=>img(sprig,-112,-76,318,256))
    for(let i=0;i<12;i++)at(i*158,4+17*sin(i*12),.13*sin(t+i),1,1,()=>img(cluster,-147,-158,330,242))
    line(610,38,619,-524,ink,18);line(610,38,619,-524,'#8eae28',11)
   }
   trunk(-96,569,t,41,213)
   img(frame,0,0)
   at(133,55,.07*sin(1.2*t),1,1,()=>img(cluster,-145,-108,303,199))
   img(bank,0,648)
   if(k<.97)at(63,883,.08*sin(t),1,1,()=>img(foliageEdge,-176,-89,380,296))
   hut(730,581,t)
   if(k<.97)for(let j=0;j<4;j++)at(1250+j*160,975+34*cos(j),.11*sin(t+j),1,1,()=>img(foliageEdge,-191,-146,396,275))
   at(1322,97,.08*sin(1.2*t),1,1,()=>img(cluster,-152,-135,309,228))
   platformTop({from:729,end:1109,y:585,kind:'spring',dip:0,breakAt:Infinity,spring:-10,i:0},t,true)
   at(400,95,.06*sin(t*1.4),1,1,()=>img(cluster,-152,-100,337,228))
   for(let i=0;i<3;i++)token(695+i*109,481-i*34,t+.42*i,.98)
   img(nut,1270,770)
   const a={x:611,y:39,a:-.14+.14*sin(2.59*t),len:388}
   vine(a,t,true)
   const x=a.x+sin(a.a)*a.len,y=a.y+cos(a.a)*a.len
   streaks(422,502,t,1);streaks(120,523,t,.68)
   raptor(195,555+21*cos(t*3),t,false,1,1)
   pip(x-handX,y+handY,t,{gems:menuGems,velocity:0,run:false,flap:t*6,blink:t%2.65<.112,beat:t*3,swing:true,grip:{x,y},squash:0})
  }else{
   c.translate(-cam,6*Math.max(0,1-(t-s.impact)/.19)*sin(84*(t-s.impact)))
   const visible=s.ledges.filter(p=>p.end>cam-145&&p.from<cam+W+205)
   for(const p of visible){
    const w=p.end-p.from
    if(p.kind!=='nest')trunk(p.from+w*.526+47*sin(p.i*5.15),p.y,t,p.i,min(278,w*.34))
    if(p.door&&p.breakAt===Infinity)wild.lodge(p,floorY(p,t),t)

   }
   for(const a of s.vines)if(a.x>cam-522&&a.x<cam+W+512)vine(a,t,s.attached===a)
   for(const p of visible)platformTop(p,t)
   for(const p of visible)if(p.breakAt===Infinity)wild.props(p,s,floorY(p,t))
   for(const o of s.notes)if(!o.taken&&o.x>cam-70&&o.x<cam+W+100)token(o.x,o.y,t+o.x,.96)
   const hurt=t-s.since<.55,attack=s.attack,red=attack?.kind==='dash'
   const {x:bx,y:by}=s.hunt
   const f=clamp((storm-.15)*2.6,0,1)
   if(f<1)raptor(bx-221*f,by+f*590,s.enemyTime,false,.83,1,red&&attack.fired,red)
   if(f>0)raptor(bx,by-(1-f)*640,s.enemyTime,true,1.02,1,red&&attack.fired,red)
   streaks(bx-64,by+14,t,red?1.35:.65)
   if(attack?.kind==='crow'){
    const x=attack.x,y=attack.y-clamp((attack.fire-s.enemyTime)*166,0,165)
    streaks(x+67,y,t,1,-1);wild.crow(x,y,s.enemyTime,attack.fired)
    if(!attack.fired)at(min(x-97,cam+W-79),y-67,0,1,1,()=>{
     oval(0,0,31,31,'#fe5035',4)
     line(0,-18,0,5,milkColor,9);oval(0,16,5,5,milkColor,0)
    })
   }
   if(s.stolen){
    const u=clamp((t-s.theft)*1.75,0,1)
    token(s.source.x*(1-u)+bx*u,s.source.y*(1-u)+(by-102)*u-104*sin(PI*u),t,.61)
   }else if(s.returned&&t-s.returnAt<.64){
    const u=(t-s.returnAt)/.64
    token(s.x+(1-u)*238,s.y-126-125*sin(PI*u),t,1)
   }
   if(s.chilli>t)for(let j=0;j<8;j++){
    const l=(j*.126+t*2.74)%1
    at(s.x-s.face*(46+179*l),s.y-18-50*l+12*sin(j+t*16),0,s.face*(1-l),1-l,()=>{
     draw('M0 0Q-14 -39 -67 -27L-50 -11L-92 -14Q-44 32 0 0Z','#ff6422',3,'#cc3813')
     draw('M0 0L-59 -7L-22 8Z','#ffeb40',0)
    })
   }
   const win=s.state==='won'
   const py=s.y-(win?36*max(0,sin((t-s.finished)*8)):0)
   if(s.floor)oval(s.x,s.y+2,53,8,'#44251366',0)
   if(s.state==='run'&&Math.abs(s.vx)>125)streaks(s.x-s.face*50,py-50,t,clamp(Math.abs(s.vx)/476,.56,1.37),s.face)
   const grip=s.attached?{x:s.x+handX,y:s.y-handY}:null
   c.save()
   if(s.hidden)c.globalAlpha=.33;else if(s.immune>t&&!s.recover)c.globalAlpha=.79+.21*sin(t*29)
   c.translate(s.x,0);c.scale(s.face,1);c.translate(-s.x,0)
   pip(s.x,py,t,{gems:s.equipped,ground:!!s.floor,fear:!s.returned&&!s.hidden&&(!attack?.hit&&(!!attack||s.x-bx<214)),preen:s.still>.92&&s.still<2.48&&!s.duck,relief:s.relief>t,fall:s.vy>760,crouch:s.crouch,run:!!s.floor&&Math.abs(s.vx)>28&&!win,velocity:s.vy,swing:!!grip,grip,flap:s.flap,beat:s.beat,squash:s.squeeze,hurt,win,blink:hurt||t%2.76<.089||s.squeeze>.7})
   c.restore()
   if(s.bubble)wild.bubble(s.x,py-78,1+.028*sin(t*5))
   if(s.hidden)for(let j=0;j<4;j++)wild.tuft(s.x-64+j*41,s.y-30-8*sin(j),t,j,.76)
   for(const p of s.particles){
    c.save();c.globalAlpha=clamp(p.life*3,0,1)
    at(p.x,p.y,p.a,p.size/18,p.size/18,()=>{
     if(p.kind==='leaf')img(floatLeaf,-10,-10,17,24)
     else if(p.kind==='shine')draw('M0 -13L4 -4L12 0L4 3L0 15L-4 2L-13 0L-4 -3Z','#ffed5a',1.8)
     else draw('M-6 -16L8 -5L7 12L-3 15Z',p.kind==='wood'?'#ffc066':'#fff6e2',2.5)
    });c.restore()
   }
  }
  c.restore()
  overhead(t,cam,W)
  if(H>952){
   for(let i=-1;i*162<W+280;i++){
    const d=cam*1.24,id=i+Math.floor(d/162)
    at(i*162-d%162,H-oy-34+22*cos(id),.18*sin(t+id),id%2?-1:1,1,()=>img(foliageEdge,-142,-106,310,213))
   }
  }
  c.fillStyle=wash;c.fillRect(-2,-420,W+4,H+880)
  litter(t,cam,W,H,true,storm)
  if(s?.flash){
   c.fillStyle='rgba(255,253,218,'+s.flash*.66+')';c.fillRect(-5,-400,W+10,H+800)
  }
 }
 const milkColor='#fff9db'
 resize()
 return {resize,render,houseAt}
}

