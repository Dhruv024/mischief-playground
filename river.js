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
 // Snapping jaws and cannon volleys are timed independently of the shoals.
 // Their windows leave room to recover before a shark or the boss arrives.
 const hunts=[105,342,597,817,1018,1466].map((t,i)=>{
  const sign=(seq[0]+i)%2?1:-1
  return {id:3,t,sign,x:300+sign*223}
 })
 const shots=[]
 for(const [from,count] of [[206,2],[657,level?3:2],[892,2],[1231,level>=2?4:3]]){
  for(let i=0;i<count;i++)shots.push({t:from+52*i,side:(i+seq[1])%2?1:-1,index:i,count})
 }
 const gap=[53,45,41,38][level]
 // Shuffle without replacement. No two identical piles in a row.
 for(let t=105;t<=1740;t+=gap){
  safe=clamp(safe+random(5)-2,0,4)
  const lanes=[0,1,2,3,4].filter(i=>i!==safe)
  const kinds=[0,1,2]
  let count=Math.min(3,1+random(2)+(level>=1?1:0)+(level>=2&&t>750?1:0))
  if(stalk.some(a=>Math.abs(t-a)<27)||shots.some(a=>Math.abs(t-a.t)<20))
   count=level===3?2:1
  if(hunts.some(a=>Math.abs(t-a.t)<38))count=0
  for(let i=0;i<count;i++){
   const lane=lanes.splice(random(lanes.length),1)[0]
   rows.push({t,x:90+lane*105,id:kinds.splice(random(kinds.length),1)[0]})
  }
 }
 rows.push(...hunts)
 rows.sort((a,b)=>a.t-b.t)
 return {level,seq,rows,shots,currents,waves,stalk,frame:0,x:30000,v:0,lives:3,air:0,vz:0,nextJump:0,landed:-99,control:0,moves:[],immune:0,swings:[],current:false,end:null,hit:0}
}
export function hazardX(o,age){
 if(o.id!==3)return o.x
 // Swim across the channel and accelerate into a committed final snap.
 const u=clamp((age+49)/43,0,1)
 const lunge=u*u*(1.44-.44*u)
 return o.x+((o.target??o.x)-o.x)*lunge
}
export const cannonRadius=70
export function activeShot(s,n=s.frame){
 return s.shots.find(o=>n>=o.t-39&&n<o.t+13)
}
function predators(s,t,emit){
 for(const o of s.rows){
  if(o.id!==3)continue
  const age=t-o.t
  if(age===-92){
   // Always enter from the opposite half, even if Patch hugs a bank.
   if(Math.abs(o.x*100-s.x)<14800){o.sign*=-1;o.x=300+o.sign*223}
  }
  if(age===-49){
   o.target=s.x/100
   emit('growl')
  }
  if(age> -49&&age<=-15)o.target=s.x/100
  if(age===-15)emit('snap')
 }
 for(const shot of s.shots){
  if(t===shot.t-39){
   shot.x=s.x/100
   shot.side=s.x>30000?-1:1
   emit('cannon')
  }
  if(t===shot.t)emit('boom')
 }
}
export const jumpDelay=38
export const canJump=s=>!s.end&&!s.air&&s.frame+1>=s.nextJump
// Marker 2 selects the pursuit and cannon rules. Legal legacy moves begin at 3.
export const voyageMoves=s=>[2,...s.moves.map(([t,k])=>3*t+k)]
export function step(s,input,emit=()=>{},jump=false){
 if(s.end)return
 const takeoff=jump&&canJump(s)
 const t=++s.frame
 if(input!==s.control||takeoff){s.control=input;s.moves.push([t,input+1+(takeoff?6000:0)])}
 predators(s,t,emit)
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
  s.lives--;s.hit=t;s.immune=t+38;s.v=s.x<Math.round(x*100)?-810:810;emit('hit')
 }
 for(const o of s.rows){
  const age=t-o.t
  if(s.air>1450||Math.abs(age)>6)continue
  const dx=s.x-Math.round(hazardX(o,age)*100),r=[4400,5550,3950,5260][o.id]
  if(dx*dx+(age*815)**2<r*r)hit(hazardX(o,age))
 }
 for(const shot of s.shots){
  if(t>=shot.t&&t<shot.t+4&&Math.abs(s.x-Math.round(shot.x*100))<cannonRadius*100)hit(shot.x)
 }
 for(const a of s.swings)if(t>=a.t&&t<a.t+6&&Math.abs(s.x-Math.round(a.x*100))<(a.kraken?7400:5800))hit(a.x)
 if(s.lives===0)s.end='sunk'
 else if(t===1800)s.end='treasure'
}

// Cosmetic only. Keep the apex between obstacle rows so it won't mask
// the boat's most important dodge cue. Alternate banks each time.
export function dolphinLeap(s,n){
 const j=n<659?0:n<1190?1:2
 const first=[368,845,1406][j]+s.seq[j]*.45
 if(n<first||n>first+87)return null
 const prev=s.rows.find(o=>o.t>=first)
 const next=prev&&s.rows.find(o=>o.t>prev.t)
 const start=next?clamp((prev.t+next.t)/2-19.5,first,first+7):first
 const elapsed=n-start
 return elapsed<0||elapsed>49?null:{elapsed,sign:(s.seq[3]+j)%2?1:-1}
}
