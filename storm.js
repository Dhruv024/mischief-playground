import {soundOut} from './sound'
import {rainMP3,thunderWAV} from './storm-clips'
let rain,thunder
function decode(ctx,data){
 return ctx.decodeAudioData(Uint8Array.from(atob(data),c=>c.charCodeAt(0)).buffer)
}
function loopRain(buffer){
 // Crossfade the recording's ends to remove the quiet gap between showers.
 const fade=Math.round(buffer.sampleRate*.25)
 for(let i=0;i<buffer.numberOfChannels;i++){
  const ch=buffer.getChannelData(i)
  for(let n=0;n<fade;n++){
   const j=ch.length-fade+n,t=n*Math.PI/(2*fade)
   ch[j]=ch[j]*Math.cos(t)+ch[n]*Math.sin(t)
  }
 }
 return buffer
}
export function stormAudio(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 const ctx=new Audio(),master=ctx.createGain()
 master.gain.value=.65
 master.connect(soundOut(ctx))
 rain??=decode(ctx,rainMP3).then(loopRain)
 thunder??=decode(ctx,thunderWAV)
 let closed=false,muted=false,clip,active
 thunder.then(buffer=>{clip=buffer})
 rain.then(buffer=>{
  if(closed)return
  const bed=ctx.createBufferSource()
  bed.buffer=buffer;bed.loop=true;bed.loopStart=.25;bed.connect(master);bed.start(0,.25)
 })
 const noise=ctx.createBuffer(1,ctx.sampleRate*4,ctx.sampleRate)
 const data=noise.getChannelData(0)
 for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
 function envelope(source,node,delay,attack,length,level){
  const t=ctx.currentTime+delay,g=ctx.createGain()
  g.gain.setValueAtTime(0,t)
  g.gain.linearRampToValueAtTime(level,t+attack)
  g.gain.exponentialRampToValueAtTime(.0001,t+length)
  node.connect(g);g.connect(master)
  source.start(t);source.stop(t+length)
 }
 function rumble(freq,level,delay,attack,length){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter()
  src.buffer=noise;src.playbackRate.value=.8+Math.random()*.3
  filter.type='lowpass';filter.frequency.value=freq
  src.connect(filter);envelope(src,filter,delay,attack,length,level)
 }
 function tone(from,to,length,level,delay=0){
  const o=ctx.createOscillator(),t=ctx.currentTime+delay
  o.frequency.setValueAtTime(from,t)
  o.frequency.exponentialRampToValueAtTime(to,t+length)
  envelope(o,o,delay,.006,length,level)
 }
 let foot=0
 return {
  thunder(){
   if(closed||muted||!clip)return
   active?.stop()
   active=ctx.createBufferSource()
   const volume=ctx.createGain()
   volume.gain.value=.52
   active.buffer=clip;active.connect(volume);volume.connect(master);active.start()
  },
  step(){
   tone(++foot%2?235:200,74,.105,.2)
   tone(510+Math.random()*110,840,.066,.053,.023)
   rumble(2400,.15,.01,.006,.09)
  },
  blink(index,opening){
   const f=[430,545,660][opening?index:2-index]
   tone(f,f*1.18,.13,.117);tone(f*2,f*2.12,.095,.03)
  },
  mute(off){muted=off;if(off)active?.stop();master.gain.setTargetAtTime(off?0:.65,ctx.currentTime,.02)},
  close(){closed=true;ctx.close().catch(()=>{})}
 }
}
