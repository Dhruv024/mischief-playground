import {extract} from './sketch-features.js'
import {labels,weights} from './sketch-model.js'
import {tickScore} from './sound.js'

let network
function classify(features){
 network??=weights.map(([scale,bias,bytes])=>({
  weights:Int8Array.from(atob(bytes),c=>c.charCodeAt(0)),scale,bias
 }))
 let input=features
 for(const [i,layer] of network.entries()){
  const {bias,weights,scale}=layer
  input=bias.map((b,j)=>{
   let sum=0,k=j*input.length
   for(let x=0;x<input.length;x++)sum+=input[x]*weights[k++]
   return i===network.length-1?sum*scale+b:Math.max(0,sum*scale+b)
  })
 }
 const max=Math.max(...input)
 const probabilities=input.map(x=>Math.exp((x-max)/1.35))
 const sum=probabilities.reduce((a,b)=>a+b,0)
 return {label:labels[input.indexOf(max)],confidence:1/sum}
}
const familiar=new Set(['apple','house','tree','heart','circle','square','triangle','star','sun','car','flower','clock','cup','ice cream','lollipop','umbrella','bread','cloud','bicycle','airplane','banana','pizza'])
const creatures=new Set(['octopus','dragon','bat','skull','frog','pig','angel','cat','dog','bear','mushroom','fish','butterfly'])
// Score only the player's marks. The automatic face never influences the score.
export function rateDrawing(lines){
 const {v,parts,length,straight,long,area,fold,size,aspect}=extract(lines)
 if(size<10||aspect<.07||length<1.25||long&&straight===long)return 1
 if((long>=5&&straight/long>.74)||area>230||length>25||fold>225)return 2
 const {label,confidence}=classify(v)
 // A narrow upright character on two big, uneven feet often looks like
 // a common object to the classifier. Look for a split, flared base.
 if(aspect<.85&&length<7&&parts.length<=6){
  const widthAt=y=>{
   let first=20,last=-1
   for(let x=0;x<20;x++)if(v[y*20+x]>.13){first=Math.min(x,first);last=x}
   return Math.max(0,last-first+1)
  }
  const mid=(widthAt(6)+widthAt(9)+widthAt(11))/3
  const base=Math.max(widthAt(15),widthAt(16),widthAt(17))
  const notch=[15,16,17,18].some(y=>v[y*20+9]>.3||v[y*20+10]>.3)
  if(mid>2&&base>mid*1.45&&widthAt(4)<base*.76&&notch)return 8
 }
 const eyes=parts.filter(p=>p.y<.07&&p.y>-.4&&p.span<.33&&Math.abs(p.x)<.42)
 let expression=0
 for(const l of eyes)for(const r of eyes){
  if(r.x-l.x<.13||r.x-l.x>.67||Math.abs(l.y-r.y)>.21)continue
  const mouth=parts.find(p=>p.y>Math.max(l.y,r.y)+.07&&p.y<.45&&p.w>.12&&p.w<.8&&Math.abs(p.x)<.22)
  if(!mouth)continue
  const quirky=Math.abs(l.y-r.y)>.064||Math.abs(l.span-r.span)>.066||mouth.h>.16||Math.abs(mouth.x)>.08
  expression=Math.max(expression,quirky?2:1)
 }
 if(expression&&parts.length<=22&&length<17)return Math.min(10,6+expression+(parts.length>=5?1:0)+(expression===2&&parts.length>=7?1:0))
 if(length>18||parts.length>34||fold>100)return 3
 if(label==='face'||label==='smiley face')return parts.length>3?8:6
 if(label==='skull'&&confidence>.45)return 9
 if(familiar.has(label)&&confidence>.42)return confidence>.8?3:4
 if(parts.length===1&&parts[0].closed&&length<3.5)return 3
 if(creatures.has(label)&&confidence>.36)return confidence>.8?6:7
 // Reward asymmetry and intentional contours in unfamiliar silhouettes.
 let asymmetry=0
 for(let y=0;y<20;y++)for(let x=0;x<10;x++)asymmetry+=Math.abs(v[20*y+x]-v[20*y+19-x])
 const quirky=asymmetry/Math.max(1,area)>.43
 const loops=parts.some(p=>p.closed)
 if(length<2||area<34)return 2
 if(confidence<.45&&(loops||parts.length>2)&&length>=3)return 7+Number(quirky)+Number(parts.length>4)
 return 4+Number(quirky)+Number(loops)+Number(length>4)
}

export function revealScore(element,score){
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 let timer
 const number=element.querySelector('b')
 element.hidden=false
 function finish(){
  number.textContent=score
  element.setAttribute('aria-label','Weirdness rating '+score+' out of 10')
  element.className='rating landed'
  tickScore(score,true)
 }
 if(reduced)finish()
 else{
  element.className='rating rolling'
  element.removeAttribute('aria-label')
  let n=0
  function advance(){
   if(!element.isConnected)return
   if(n===10){finish();return}
   number.textContent=++n
   tickScore(n)
   timer=setTimeout(advance,100)
  }
  advance()
 }
 return ()=>{clearTimeout(timer);element.hidden=true;element.className='rating'}
}
