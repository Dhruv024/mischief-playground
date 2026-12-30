import {coconutHeight} from './pip-run.js'
// Forest set pieces. All movement is sampled from the simulation clock.
const {sin,cos,PI,abs}=Math,ink='#261711',cream='#fff7ce'
export function woodland({at,c,draw,oval,line,color}){
 function plank(x,y,X,Y,w,fill='#df8835'){
  line(x,y,X,Y,ink,w+6);line(x,y,X,Y,fill,w)
  line(x+1,y-w*.19,X-1,Y-w*.19,'#ffdd858a',w*.23)
 }
 function shine(x,y,r,col){
  const g=c.createRadialGradient(x,y,0,x,y,r)
  g.addColorStop(0,col);g.addColorStop(1,col.slice(0,7)+'00')
  oval(x,y,r,r,g,0)
 }
 function leaf(x,y,a,k,lit){
  at(x,y,a,k,k,()=>{
   draw('M0 1Q-22 -17 -28 6C-32 23 -8 31 -4 49Q28 23 24 8Q20 -11 0 1Z',lit?'#bcd731':'#609636',2.9,'#263712')
   draw('M0 1Q-8 26 -4 46C8 36 19 16 17 4Q8 11 0 1Z',lit?'#82b62d':'#367736',0)
   draw('M0 0Q-6 15 -4 42M-4 25L9 13M-5 18L-16 9',null,1.75,'#324714')
   draw('M-23 7Q-22 -6 -9 1L-19 4L-16 12Z','#f1ff918a',0)
  })
 }
 function tuft(x,y,t,n,k){
  at(x,y,.062*sin(t*2+n),k,k,()=>{
   for(let i=0;i<8;i++){
    const a=(i-3.5)*.58+.16*sin(t*2+i+n)
    leaf(sin(a)*20,cos(a)*13,-a,.61+.25*cos(78*n+i*43),i%3)
   }
  })
 }
 function lodge(p,y,t){
  // Build the entire gable, eaves, deck and cabin in local door coordinates.
  at(p.door,y,0,.96,.96,()=>{
   oval(-15,0,212,18,'#54291b60',0)
   plank(-94,4,-193,-90,20,'#945231');plank(84,-2,142,-104,21,'#945231')
   plank(-183,-100,122,-99,34,'#844420')
   draw('M-207 -251L-87 -368L137 -259L141 -91L-206 -83Z',color(0,-272,184,'#be6525','#ffce78'),5)
   draw('M68 -273L136 -253L141 -91L68 -93Z','#944823',4)
   for(let j=0;j<7;j++){
    const y=-247+j*23
    line(-203,y+5,133,y,'#653516',2.8);line(-201,y+8,63,y+4,'#ffe598',2)
    for(let i=0;i<4;i++)line(i*70-197,y+13,i*70-166+16*cos(i*7+j*52),y+11,'#77331188',2)
   }
   for(const x of [-204,-68,68,137])plank(x,-250,x+1,-87,13,'#aa5a25')
   draw('M-200 -241L-94 -362L58 -245L-97 -228Z','#ffc462',4)
   oval(-89,-284,35,35,'#9c4721',4)
   oval(-89,-284,28,28,'#305360',3)
   for(const i of [0,1])at(-89,-284,i*PI/2,1,1,()=>line(-28,0,28,0,'#ffdc81',6))
   // Cloth pennant and rows of individually scalloped clay tiles.
   plank(-97,-337,-97,-456,6)
   at(-94,-453,.075*sin(t*3),1+.12*sin(t*4),1,()=>{
    draw('M0 1C27 -17 44 14 82 6L57 18L72 35C36 39 23 17 0 33Z','#2dc8bd',4)
    draw('M2 6Q20 -4 57 12L33 10L13 16Z','#93fee5',0)
   })
   oval(-97,-459,8,8,'#ffcf44',3)
   draw('M-255 -242Q-182 -280 -94 -389L35 -380L187 -241L59 -242L-93 -362Q-192 -233 -251 -225Z','#894026',6)
   for(let j=0;j<6;j++)for(let i=0;i<4;i++){
    at(-91+j*25+i*33,-387+j*22+i*2,.07,.98,1,()=>{
     draw('M-4 -3L32 -2L60 22Q55 32 28 27L20 24Z',['#d45121','#f57a20','#ec601b','#ff9228'][(i*2+j)%4],2.65,'#562412')
     draw('M1 1L31 1L47 15L23 6L10 7Z','#ffce52',0)
    })
   }
   draw('M-260 -244Q-170 -300 -99 -394Q-9 -325 71 -245L66 -227Q-17 -307 -94 -367Q-193 -252 -256 -225Z','#ee8c28',5)
   draw('M-255 -240Q-169 -293 -97 -385L56 -250',null,4.6,'#ffdd71')
   draw('M-50 -86V-180C-50 -241 49 -239 49 -178V-86Z','#6b381e',5)
   draw('M-39 -86V-175C-39 -229 38 -222 38 -177V-86Z',p.used?'#754025':'#273641',3)
   for(let i=0;i<3;i++)line(-25+i*22,-188,-25+i*22,-105,'#120d164e',4)
   oval(28,-141,6,6,'#ffc54a',2)
   draw('M-180 -205H-86V-126H-180Z','#6e391f',4)
   draw('M-172 -197H-94V-135H-172Z',color(0,-197,60,'#154c68','#8eceb8'),2)
   draw('M-166 -138L-129 -195H-114L-153 -138ZM-129 -140L-102 -183V-168L-117 -140Z','#dcfcff78',0)
   plank(-133,-196,-133,-137,4);plank(-173,-167,-94,-168,4)
   plank(-179,-119,-88,-119,15);tuft(-168,-124,t,2,.52);tuft(-130,-117,t,8,.68);tuft(-100,-120,t,4,.45)
   plank(-223,-86,161,-91,23);plank(-223,-84,158,-90,6,'#ffba49')
   for(const x of [-48,37])plank(x,-81,x+5,1,8,'#9d5d30')
   for(let i=0;i<4;i++)plank(-56,-80+i*23,50,-81+i*23,10,'#e6a658')
   at(88,-232,.146*sin(t*2),1,1,()=>{
    line(0,0,0,34,ink,5)
    draw('M-17 36L0 20L17 36L14 69L-12 69Z','#ffbd30',4)
    draw('M-21 37L0 19L20 37ZM-16 69H16L0 78Z','#9e431f',3)
    line(0,37,0,64,cream,6)
    shine(0,52,61+5*sin(t*7),'#ffd66cbb')
   })
   for(let j=0;j<5;j++)tuft(148+9*sin(j+t),-222+j*29,t,j,.67-j*.038)
   tuft(-205,-267,t,5,.84);tuft(-180,-276,t,8,.71)
  })
 }
 function crow(x,y,t,dive){
  const flap=sin(12*t)
  at(x,y+flap*4,dive?-.06:-.24,-1,1,()=>{
   function wing(d){
    at(34*d,-12,-d*(.68*flap+.095),-d,1,()=>{
     for(let i=0;i<5;i++)at(-33,i*10,-.17*i+.097*sin(t*12-i),1,1,()=>{
      draw('M6 7Q-76 -27 -118 -91Q-130 -24 -27 24Z','#25233e',4)
      draw('M-102 -60L-47 -10L-66 -21Z','#6765a0',0)
     })
     draw('M15 9Q-28 32 -76 -15L-54 -12Q-89 -37 -89 -62Q-51 -38 -21 -40Q18 -38 15 9Z',color(0,-51,70,'#555689','#25283e'),4)
     draw('M-63 -31Q-48 -14 -34 -23Q-22 -10 -6 -16',null,3,'#8890ce')
    })
   }
   wing(1)
   for(let i=-1;i<=1;i++)oval(-85,28+i*11,51,10,'#29273f',3,ink,-.22-i*.19)
   oval(0,7,79,54,color(0,-54,114,'#5c6092','#211b32'),5)
   draw('M2 -13Q1 -57 38 -64L18 -83L61 -69L56 -83Q103 -53 93 -16L84 10L76 29L59 20L50 32L38 17L24 26Z','#393750',4)
   oval(62,-26,19,20,'#ffe99a',4);oval(70,-25,9,14,ink,0);oval(72,-30,3.3,3.3,'white',0)
   line(32,-51,80,-37,ink,9)
   at(86,-7,dive?.27:.12,1,1,()=>draw('M-10 0L49 8Q5 41 -10 0Z','#f49125',4))
   draw('M75 -9Q99 -38 141 3L97 6Z','#ffbd37',4)
   draw('M91 -18Q111 -24 129 -3Z','#fff184',0)
   for(let i=0;i<2;i++)at(-32+26*i,59,.32,1,1,()=>draw('M0 -6Q22 -2 15 15Q6 8 -5 12L-12 3Z','#ee812d',3))
   wing(-1)
  })
 }
 function reward(x,y,t,kind){
  at(x,y-99+8*sin(4*t),.14*sin(t*4),1,1,()=>{
   shine(0,0,85,'#fff4a1ec')
   for(let j=0;j<4;j++)at(48*cos(j*1.57+t*1.8),48*sin(j*1.57+t*1.8),0,.9,.9,()=>draw('M0 -13L3 -2L12 0L2 4L0 13L-3 2L-12 0L-3 -3Z',cream,1.8,'#b6730e'))
   if(kind==='feather'){
    draw('M-26 24Q-40 6 -11 -22Q-5 -31 32 -40L28 -6L16 -3L24 2Q10 30 -26 24Z','#ffb51d',4)
    draw('M-25 17Q-19 -18 24 -35L7 -12L2 -15L4 -7Z','#ffed60',0)
    draw('M-34 36Q-11 5 15 -16',null,5)
   }else if(kind==='chilli'){
    draw('M6 -20Q20 -32 33 -12Q36 30 -38 32Q-9 17 6 -20Z','#f43318',4)
    draw('M4 -14Q-6 -34 16 -29L24 -39L27 -27Q44 -21 32 -9L19 -19Z','#8bc738',3)
    draw('M20 -8Q17 8 -6 15',null,5,'#ffbb59')
   }else if(kind==='gem'){
    draw('M-40 -10L-22 -30H23L40 -11L0 35Z','#aa68f7',4)
    draw('M-40 -10H40M-22 -30L0 35L23 -30L-12 -10Z',null,3,'#633b92')
    draw('M-29 -15L-18 -26L-14 -15Z','#fff',0)
   }else bubble(0,0,.4)
  })
 }
 function bubble(x,y,k){
  at(x,y,0,k,k,()=>{
   oval(0,0,99,99,color(0,-98,200,'#e6ffff66','#68dfff29'),6,'#145680')
   draw('M-93 5Q-88 80 -19 89M83 -28Q99 20 58 65',null,9,'#54dfff')
   draw('M-70 -37Q-56 -70 -21 -76M59 62L43 73',null,13,'#fffef4')
   oval(14,-80,10,6,'white',0)
  })
 }
 function props(p,s,y){
  const t=s.t
  if(p.bush)at(p.bush,y,0,1,1,()=>{
   draw('M-95 0Q-130 -54 -77 -52Q-88 -97 -38 -83Q-2 -155 43 -90Q84 -107 85 -58Q125 -49 106 -2Z',color(0,-99,93,'#a5cf32','#285e2d'),4)
   for(let i=0;i<6;i++)tuft(-74+31*i,-37-36*sin(i*.66),t,i,.69+.15*cos(i*33))
   if(!p.cover)for(const i of [-1,1])oval(i*38,-54,8,9,'#ff6136',2)
  })
  if(p.power&&!p.power.taken)reward(p.power.x,y,t,p.power.kind)
  if(p.gem)reward(p.gem,y,t,'gem')
  if(p.kind==='fragile'){
   for(let i=0;i<3;i++)at(p.from+(p.end-p.from)*(.23+.28*i),y+6,.04*sin(t*31),1,1+(p.crack||0)*.27,()=>{
    draw('M-27 -12L9 14L-9 31L26 58L-3 85L12 44L-27 30L-7 17Z','#5c3215',3)
   })
  }
  if(p.kind==='boss'&&!p.cleared)at(p.end-110,y-153,.018*sin(t*7),1,1,()=>{
   draw('M-34 -743L53 -751L31 -249L85 -323L116 -291L39 -181L27 -9L-14 15L-45 -15L-43 -124L-135 -200L-104 -226L-32 -175Z',color(0,-385,402,'#763c24','#dc9047'),6)
   draw('M14 -377L-3 -65L9 -98L11 -9M-27 -32L-19 -247M-110 -193L-21 -130',null,4,'#804526')
   oval(-1,-4,39,15,'#ffbf69',4)
   draw('M-32 -112L32 -138M-33 -75L31 -100',null,19,'#ffe259')
   tuft(-105,-216,t,2,1.23);tuft(86,-302,t,4,1.3)
  })
  const o=p.trap
  if(!o||o.done)return
  const x=o.x
  if(o.kind==='snake'){
   at(x,y-22,.032*sin(t*6),1,1,()=>{
    for(let j=0;j<3;j++)oval(9-3*j,-13*j,55-j*10,18,'#719d2c',4)
    const sleep=x-s.x>393
    at(-18,-35+4*sin(5*t)+(sleep?11:0),.071*sin(t*4),1,1,()=>{
     draw('M15 5Q25 24 35 35',null,25,ink);draw('M15 5Q25 24 35 35',null,17,'#85bc35')
     oval(-13,-2,43,25,'#b6d73c',4)
     oval(-17,9,32,9,'#ffde71',0)
     if(sleep)draw('M-26 -6Q-13 6 0 -6',null,4)
     else{oval(-14,-9,11,13,cream,3);oval(-18,-10,4,9,ink,0);at(-52,8,.23*sin(t*14),1,1,()=>draw('M0 0L-24 3L-34 0M-24 3L-29 10',null,4,'#e84236'))}
    })
    for(let j=0;j<5;j++)oval(j*17-27,0,5,6,'#cae448',0)
   })
  }else if(o.kind==='bees'){
   for(let i=0;i<3;i++)at(x+(i-1)*48+9*sin(5*t),y-168-40*(i%2)+9*sin(t*7+i*2),.24*sin(t*6+i),.96,.96,()=>{
    for(const d of [-1,1])oval(d*8,-22,11,23,'#effaffdb',3,ink,d*(.72+.54*sin(t*42)))
    draw('M21 -5L38 4L20 8Z',ink,2)
    oval(0,0,26,19,'#ffca1b',4);draw('M0 -17Q-5 2 0 17M13 -14L12 13',null,6)
    oval(-15,-2,3,6,ink,2)
   })
  }else if(o.kind==='coconut'){
   const age=o.fall?t-o.fall:0,h=coconutHeight(age)
   oval(x,y,48,8,'#43231b52',0)
   if(o.fall){
    const r=58+7*sin(t*22)
    oval(x,y-7,r,12,'#ff663444',4,'#ff4826')
    if(h>455)at(x,y-138+9*cos(21*t),0,1,1,()=>{
     draw('M-35 -21Q-36 -54 0 -54Q35 -55 35 -21Q35 3 12 10L0 27L-13 10Q-35 5 -35 -21Z','#ff5a3b',4)
     line(0,-40,0,-19,cream,8);oval(0,-6,5,5,cream,0)
    })
    if(age>.8)for(const side of [-1,1])line(x+side*33,y-h-107,x+side*34,y-h-23,'#fff5b5',4)
   }
   at(x+5*cos(t*56),y-h,.13*sin(31*t),1,1,()=>{
    oval(0,0,42,47,'#a3552a',4)
    draw('M-28 -30Q-46 8 -21 33M-22 -39Q-8 -46 20 -40',null,5,'#f39f50')
    for(const d of [-1,1]){
     oval(d*16,-7,12,14,cream,3)
     oval(d*14,-3,6,9,ink,0)
     line(d*5,-17,d*29,-28,ink,6)
    }
    oval(0,21,14,8,ink,3);line(-7,24,3,24,'#fb6862',4)
   })
  }else if(o.kind==='web'){
   at(x,y-61,.025*sin(t*4),1,1,()=>{
    for(let j=0;j<8;j++)at(0,0,j*PI/4,1,1,()=>{
     line(0,0,0,80,'#faffff',3)
     for(let i=1;i<4;i++)at(0,0,0,i,i,()=>draw('M0 20Q7 13 14 14',null,2.5/i,'white'))
    })
    oval(0,0,13,15,ink);oval(-4,-2,3,6,'white',0)
   })
  }else at(x,y-157+8*sin(6*t),.13*cos(t*6),1,1,()=>{
   line(0,-810,0,0,'#fffbf0',3)
   for(const d of [-1,1])for(let i=0;i<4;i++)at(d*13,i*9-16,.26*sin(t*8+i),d,1,()=>draw('M0 0Q34 -29 43 9',null,5))
   oval(0,0,35,34,'#39263e',4)
   for(const d of [-1,1]){oval(12*d,1,12,14,cream,2);oval(12*d-3,3,6,9,ink,0)}
   draw('M-5 21L2 27L7 19Z','#f66960',2)
  })
 }
 return {lodge,props,crow,bubble,shine,tuft,leaf}
}

