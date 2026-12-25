import {hasSound,soundOut} from './sound'
import clips from './counter-clips'
import vacuum from './vacuum-sound'
import {thunderWAV,rainMP3} from './storm-clips'
import gulp from './burp'

// Short cuts of the playground's existing recordings. Share the master mute.
export function machineAudio(){
 let ctx,cache={},last=0
 const bytes=s=>Uint8Array.from(atob(s),v=>v.charCodeAt(0))
 function start(){
  if(!hasSound()||!window.AudioContext)return
  if(!ctx){
   ctx=new AudioContext()
   const pcm=new Int16Array(bytes(vacuum).buffer),buf=ctx.createBuffer(1,pcm.length,24000)
   buf.copyToChannel(Float32Array.from(pcm,x=>x/32768),0);cache.air=buf
   for(const [id,clip] of Object.entries(clips)){
    const a=new Int16Array(bytes(clip).buffer),sound=ctx.createBuffer(1,a.length,24000)
    sound.copyToChannel(Float32Array.from(a,x=>x/32768),0);cache[id]=sound
   }
   for(const [name,s] of Object.entries({rumble:thunderWAV,rain:rainMP3,gulp}))
    ctx.decodeAudioData(bytes(s).buffer).then(b=>{cache[name]=b}).catch(()=>{})
  }
  if(ctx.state==='suspended')ctx.resume().catch(()=>{})
 }
 function play(key){
  const cuts={
   'Catch!':['catch',0,.72,1,.52],pick:['pick',0,.31,1.12,.41],chop:['chop',0,.28,1,.54],
   flip:['flip',0,.35,1,.44],sizzle:['sizzle',0,1.48,1,.32],serve:['serve',0,.49,1.25,.6],
   fire:['fire',0,.52,.72,.55],bite:['chop',0,.65,.75,.45],pour:['sizzle',0,.82,1.4,.25],
   'Pop!':['rumble',.31,.23,3.5,.38],'Boom!':['rumble',.1,1,1.65,.55],
   'Ping!':['rain',.55,.51,2.2,.55],'Flip!':['air',.31,.42,1.9,.35],
   'Zip!':['air',.1,.65,2,.44],'Slurp!':['gulp',.53,1.1,1.8,.48],
   'Eek!':['gulp',.04,.43,1.65,.38],'Boing!':['gulp',.57,.48,3.1,.4],
   'Stuck!':['rumble',.45,.31,2.4,.38],win:['gulp',.5,1,2.5,.34]
  }
  if(!ctx||!hasSound()||ctx.state!=='running'||!cuts[key])return
  const [id,offset,duration,rate,volume]=cuts[key],now=ctx.currentTime
  if(!cache[id]||key==='Pop!'&&now-last<.1)return
  last=now
  const src=ctx.createBufferSource(),gain=ctx.createGain()
  src.buffer=cache[id];src.playbackRate.value=rate
  gain.gain.setValueAtTime(0,now);gain.gain.linearRampToValueAtTime(volume,now+.008)
  gain.gain.setTargetAtTime(0,now+duration/rate*.58,.01)
  src.connect(gain).connect(soundOut(ctx));src.start(now,offset,duration)
 }
 return {start,play,close:()=>{ctx?.close().catch(()=>{});ctx=null;cache={}}}
}
