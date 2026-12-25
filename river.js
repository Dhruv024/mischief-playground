// A 30 Hz deterministic river. Positions and lateral speed are in hundredths
// of a paper unit. The reward service replays steering changes and takeoffs.
export const difficulties=['Easy','Medium','Hard','Nightmare'],prizes=[3,7,12,20]
export const clamp=(x,a,b)=>Math.max(a,Math.min(x,b))
const div=Math.trunc
export function river(level,seq=Array.from({length:12},()=>Math.floor(Math.random()*12))){
 let seed=1
 for(const k of seq)seed=(seed*37+k)%1000003
 const random=n=>{seed=(seed*48271+1)%1000003;return seed%n}
 const currents=[260+random(160),930+random(160)]
 const waves=[195+random(115),680+random(85),1250+random(95),1590+random(55)]
 const stalk=[455+random(90),1060+random(110),1550,1645,1740]
 const rows=[]
 let safe=2
 const gap=[67,55,46,40][level]
 for(let t=105;t<=1740;t+=gap){
  safe=clamp(safe+random(5)-2,0,4)
  const lanes=[0,1,2,3,4].filter(i=>i!==safe)
  const count=1+random(2)+(level>=2?1:0)+(level===3&&t<1450?1:0)
  const attack=stalk.some(a=>Math.abs(t-a)<30)
  for(let i=0;i<(attack?1:count);i++){
   const lane=lanes.splice(random(lanes.length),1)[0]
   rows.push({t,x:90+lane*105,id:random(4),sign:random(2)?1:-1})
  }
 }
 return {level,seq,rows,currents,waves,stalk,frame:0,x:30000,v:0,lives:3,air:0,vz:0,nextJump:0,landed:-99,control:0,moves:[],immune:0,swings:[],current:false,end:null,hit:0}
}
export function hazardX(o,age){
 return o.x+(o.id===3?clamp(age,-40,40)*o.sign:0)
}
export const jumpDelay=45
export const canJump=s=>!s.end&&!s.air&&s.frame+1>=s.nextJump
// Version marker 0 cannot be a legacy move. Each frame packs steering and jump together.
export const voyageMoves=s=>[0,...s.moves.map(([t,k])=>3*t+k)]
export function step(s,input,emit=()=>{},jump=false){
 if(s.end)return
 const takeoff=jump&&canJump(s)
 const t=++s.frame
 if(input!==s.control||takeoff){s.control=input;s.moves.push([t,input+1+(takeoff?6000:0)])}
 const current=s.currents.findIndex(a=>t>=a&&t<a+205)
 s.current=current!==-1
 if(t===1500)emit('kraken')
 if(takeoff){s.nextJump=t+jumpDelay;s.vz=1310;emit('jump')}
 else if(!s.air&&s.waves.includes(t)){s.vz=1120;emit('jump')}
 if(s.air||s.vz){
  s.air+=s.vz;s.vz-=94
  if(s.air<=0){s.air=s.vz=0;s.landed=t;emit('splash')}
 }
 for(const a of s.stalk)if(a-43===t){
  s.swings.push({t:a,x:s.x/100,kraken:a>=1500});emit(a>=1500?'arm':'shark')
 }
 let flow=current===-1?0:current===0?38:-38
 for(const o of s.rows){
  if(o.id!==2||Math.abs(t-o.t)>16)continue
  const diff=o.x*100-s.x
  if(Math.abs(diff)<12500)flow+=clamp(div(diff/65),-92,92)
 }
 s.v=clamp(div((s.v*81+input*(s.air?10800:21800)+(s.air?0:flow*100))/100),-1260,1260)
 s.x+=s.v
 if(s.x<4600||s.x>55400){
  s.x=clamp(s.x,4600,55400);s.v=div(-s.v*34/100)
 }
 function hit(x){
  if(s.immune>t)return
  s.lives--;s.hit=t;s.immune=t+49;s.v=s.x<Math.round(x*100)?-810:810;emit('hit')
 }
 for(const o of s.rows){
  const age=t-o.t
  if(s.air>1450||Math.abs(age)>6)continue
  const dx=s.x-hazardX(o,age)*100,r=[4150,5550,3600,4100][o.id]
  if(dx*dx+(age*815)**2<r*r)hit(hazardX(o,age))
 }
 for(const a of s.swings)if(t>=a.t&&t<a.t+6&&Math.abs(s.x-Math.round(a.x*100))<(a.kraken?7400:5800))hit(a.x)
 if(s.lives===0)s.end='sunk'
 else if(t===1800)s.end='treasure'
}
