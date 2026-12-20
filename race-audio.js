import {soundOut} from './sound'
export function ignition(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 const ctx=new Audio(),output=ctx.createGain(),limiter=ctx.createDynamicsCompressor()
 output.gain.value=.56;output.connect(limiter);limiter.connect(soundOut(ctx))
 const ramp=(param,n,t=.042)=>param.setTargetAtTime(n,ctx.currentTime,t)
 function voice(type,frequency,volume){
  const node=ctx.createOscillator(),gain=ctx.createGain()
  node.type=type;node.frequency.value=frequency;gain.gain.value=volume
  node.connect(gain);gain.connect(output);node.start()
  return {node,gain:gain.gain}
 }
 const exhaust=voice('triangle',48,0),valves=voice('sawtooth',110,0),turbine=voice('sine',500,0),rival=voice('triangle',110,0)
 const wind=ctx.createBufferSource(),buf=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),samples=buf.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 wind.buffer=buf;wind.loop=true
 const filter=ctx.createBiquadFilter(),noise=ctx.createGain()
 filter.type='bandpass';filter.frequency.value=410;noise.gain.value=0
 wind.connect(filter);filter.connect(noise);noise.connect(output);wind.start()
 function chime(freq,len=.2,delay=0){
  const t=ctx.currentTime+delay,o=ctx.createOscillator(),g=ctx.createGain()
  o.frequency.value=freq;g.gain.setValueAtTime(.001,t);g.gain.linearRampToValueAtTime(.19,t+.008);g.gain.exponentialRampToValueAtTime(.001,t+len)
  o.connect(g);g.connect(output);o.start(t);o.stop(t+len)
 }
 return {
  resume(){ctx.resume().catch(()=>{})},
  mute(m){ramp(output.gain,m?0:.56,.01)},
  light(n){chime(n?460:940,n?.22:.59)},
  update(t,speed,boost,gap){
   const travel=Math.abs(speed)
   const throttle=t<0?.18+.54*Math.sin(t*Math.PI)**2:Math.min(1,travel/(speed<0?24:60))
   const rpm=39+throttle*49+boost*29+(speed>0?throttle*(Math.min(t,5.6)%1.4)*18:0)+Math.sin(t*52)*2
   ramp(exhaust.node.frequency,rpm);ramp(exhaust.gain,.21+throttle*.07)
   ramp(valves.node.frequency,rpm*2.005);ramp(valves.gain,.026+throttle*.034)
   ramp(turbine.node.frequency,460+boost*590);ramp(turbine.gain,boost*.044)
   ramp(filter.frequency,220+travel*6+boost*1570);ramp(noise.gain,throttle*.102+boost*.13)
   ramp(rival.node.frequency,Math.max(65,183-gap*3));ramp(rival.gain,t>=7?.35/(1+Math.abs(gap)*.16):0)
  },
  finish(won){
   for(const g of [exhaust.gain,valves.gain,turbine.gain,noise.gain,rival.gain])ramp(g,0,.12)
   ;(won?[523,659,784,1047]:[294,220,147]).forEach((n,i)=>chime(n,.38,i*.115))
  },
  close(){ctx.close().catch(()=>{})}
 }
}
