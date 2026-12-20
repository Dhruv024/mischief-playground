const key='mischief:sound-off'
function read(){try{return localStorage.getItem(key)!=='1'}catch{return true}}
let enabled=read()
const channels=new Map()
const listeners=new Set()
export const hasSound=()=>enabled
export function watchSound(fn){listeners.add(fn);return ()=>listeners.delete(fn)}
function apply(on){
 enabled=on
 for(const [ctx,node] of channels){
  if(ctx.state==='closed'){channels.delete(ctx);continue}
  node.gain.cancelScheduledValues(ctx.currentTime)
  node.gain.setTargetAtTime(on?1:0,ctx.currentTime,.006)
 }
 listeners.forEach(fn=>fn(on))
}
export function setSound(on){
 apply(on)
 try{localStorage.setItem(key,on?'0':'1')}catch{}
}
window.addEventListener('storage',e=>{if(e.key===key||!e.key)apply(read())})
// A final gain node per context keeps each game's own volume and mute independent.
export function soundOut(ctx){
 if(channels.has(ctx))return channels.get(ctx)
 const gain=ctx.createGain()
 gain.gain.value=enabled?1:0
 gain.connect(ctx.destination)
 channels.set(ctx,gain)
 function cleanup(){
  if(ctx.state!=='closed')return
  channels.delete(ctx)
  ctx.removeEventListener('statechange',cleanup)
 }
 ctx.addEventListener('statechange',cleanup)
 return gain
}
let chimes
export function tickScore(n,done=false){
 if(!enabled)return
 try{
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  const ctx=chimes??=new Audio()
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  const t=ctx.currentTime
  const notes=done?[660,880,1320]:[370*2**((n-1)/12)]
  notes.forEach((freq,i)=>{
   const o=ctx.createOscillator(),g=ctx.createGain(),time=t+i*.055
   o.type=done?'sine':'triangle'
   o.frequency.setValueAtTime(freq,time)
   o.frequency.exponentialRampToValueAtTime(freq*(done?1.02:1.28),time+.035)
   g.gain.setValueAtTime(0,time)
   g.gain.linearRampToValueAtTime(done?.068:.1,time+.004)
   g.gain.exponentialRampToValueAtTime(.0001,time+(done?.28:.072))
   o.connect(g).connect(soundOut(ctx));o.start(time);o.stop(time+(done?.3:.08))
  })
 }catch{}
}
