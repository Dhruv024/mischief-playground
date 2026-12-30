import {hasSound,soundOut} from './sound'
import clips from './river-clips'
export function riverSounds(){
 const sources=new Set()
 let ctx,buffers={},loop,active=true,volume
 const bytes=s=>Uint8Array.from(atob(s),x=>x.charCodeAt(0))
 function start(){
  try{
   if(!ctx){
    ctx=new AudioContext()
    volume=ctx.createGain();volume.connect(soundOut(ctx))
    for(const [id,clip] of Object.entries(clips)){
     const a=new Int16Array(bytes(clip).buffer),buf=ctx.createBuffer(1,a.length,24000)
     buf.copyToChannel(Float32Array.from(a,v=>v/32768),0);buffers[id]=buf
    }
   }
   ctx.resume().catch(()=>{})
  }catch{}
 }
 function play(id){
  if(!ctx||!active||!hasSound()||ctx.state==='closed')return
  const [name,rate,gain,duration]=({
   hit:['knock',1,.65],jump:['wave',1.3,.45],splash:['wave',1.82,.32],arm:['eddy',1.5,.31],
   shark:['eddy',.93,.31],kraken:['knock',.6,.65],treasure:['coin',1,.67],sunk:['eddy',.74,.36],
   river:['water',1,.18],
   growl:['eddy',.671,.55,.85],snap:['knock',1.27,.52,.19],
   cannon:['knock',.52,.77],boom:['wave',.72,.87,.58]
  })[id]||[]
  if(!buffers[name])return
  const source=ctx.createBufferSource(),node=ctx.createGain()
  sources.add(source);source.onended=()=>sources.delete(source)
  source.buffer=buffers[name];source.playbackRate.value=rate;node.gain.value=gain
  source.connect(node).connect(volume)
  if(id==='river'){loop?.stop();source.loop=true;loop=source}
  if(duration)source.start(0,0,Math.min(source.buffer.duration,duration))
  else source.start()
 }
 return {start,play,pause(v){if(!ctx)return;(v?ctx.suspend():ctx.resume()).catch(()=>{})},
  mute(v){active=!v;if(volume)volume.gain.value=v?0:1},
  stop(){for(const src of sources)src.stop();sources.clear();loop=null},close(){ctx?.close().catch(()=>{});ctx=null}}
}
