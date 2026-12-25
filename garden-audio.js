import {soundOut} from './sound'

export function gardenAudio(){
 let ctx,out,noise,muted=false,beat=0
 function start(){
  try{
   if(!ctx){
    ctx=new (window.AudioContext||window.webkitAudioContext)()
    out=ctx.createGain();out.gain.value=muted?0:1;out.connect(soundOut(ctx))
    noise=ctx.createBuffer(1,ctx.sampleRate*.6,ctx.sampleRate)
    const samples=noise.getChannelData(0)
    for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
   }
   if(ctx.state==='suspended')ctx.resume().catch(()=>{})
  }catch{}
 }
 function note(hz,end,len=.16,volume=.06,delay=0,type='sine'){
  if(!out||muted||ctx.state==='closed')return
  const t=ctx.currentTime+delay,gain=ctx.createGain()
  let node
  if(type==='noise'){
   node=ctx.createBufferSource();node.buffer=noise
   const filter=ctx.createBiquadFilter();filter.type='lowpass';filter.frequency.setValueAtTime(hz,t);filter.frequency.exponentialRampToValueAtTime(end,t+len)
   node.connect(filter).connect(gain)
  }else{
   node=ctx.createOscillator();node.type=type
   node.frequency.setValueAtTime(hz,t);node.frequency.exponentialRampToValueAtTime(end,t+len)
   node.connect(gain)
  }
  gain.gain.setValueAtTime(.0001,t);gain.gain.exponentialRampToValueAtTime(volume,t+.012);gain.gain.exponentialRampToValueAtTime(.0001,t+len)
  gain.connect(out);node.start(t);node.stop(t+len+.01)
 }
 function play(key,i=0){
  if(!out||muted)return
  const melody=(notes,vol=.07)=>notes.forEach((n,j)=>note(n,n*1.01,.31,vol,.092*j,'triangle'))
  if(key==='theme'){
   const k=[523,659,784,0,880,784,659,0,587,698,784,987,880,0,659,0][beat++%16]
   if(k)note(k,k,.48,.023,0,'triangle')
   if(beat%4===1)note(beat%8===1?131:175,130,.49,.032)
  }else if(key==='fusion'||key==='victory'){
   note(195,1175,.5,.09,0,'triangle')
   melody(key==='fusion'?[523,783,1046,988,1318]:[330,392,523,659,784,1046],.051)
  }else if(key==='twister'||key==='rain'||key==='heat'){
   for(let j=0;j<5;j++)note(key==='rain'?5400:900,260,.48,.073,j*.28,'noise')
   if(key==='heat')note(720,210,.8,.055)
  }else if(key==='meteor'||key==='boss'){
   note(830,41,.54,.08,0,'triangle');note(1600,99,.45,.2,.46,'noise')
   melody([196,147,130,98],.077)
  }else if(key==='ufo'){
   for(let j=0;j<6;j++)note(210,703,.25,.045,j*.19)
  }else if(key==='snail'||key==='sleep'||key==='love'){
   melody(key==='sleep'?[330,262,196]:key==='love'?[523,659,988,1318]:[220,275,220,275],.05)
  }else if(key==='shot'||key==='throw'){
   note(850,135,.14,key==='shot'?.015:.067)
   if(key==='throw')note(154,64,.22,.104,.42,'triangle')
  }else if(key==='knock'){
   for(let j=0;j<3;j++){note(370,153,.105,.12,j*.14,'triangle');note(880,120,.07,.13,j*.14,'noise')}
  }else if(key==='pour'||key==='rare'){
   note(4100,1900,.4,.047,0,'noise')
   for(let j=0;j<5;j++)note(370+70*j,920+76*j,.115,.058,.051*j)
   if(key==='rare')melody([990,1175,1580])
  }else if(key==='boom'||key==='eaten'||key==='chomp'){
   note(180,41,.35,.16);note(2850,175,.47,.17,0,'noise');note(330,90,.15,.1,.1,'triangle')
  }else if(key==='pest'){note(143,215,.31,.035,0,'sawtooth');note(225,170,.28,.025,.25,'sawtooth')}
  else if(key==='won')melody([523,659,784,1046,784,1175,1568])
  else if(key==='lost')melody([440,392,330,196])
  else if(key==='pick')melody([587,740,880])
  else if(key==='giant'){note(80,490,.54,.18,0,'triangle');melody([392,523,659,784,1046])}
  else if(key==='run'||key==='fled'){for(let k=0;k<5;k++)note(180+k*43,91,.09,.089,k*.065)}
  else if(key==='seed'||key==='clear'||key==='swat'){note(1200,210,.14,.1,0,'noise');note(184,380,.12,.1)}
  else if(key==='select')note(390+i*34,490+i*32,.11,.059)
  else if(key==='oops'||key==='bite'||key==='blast')note(220,80,.24,.075,0,'triangle')
  else if(key==='tick')note(670,522,.096,.059)
  else melody([600,900])
 }
 return {start,play,mute(v){muted=v;if(out)out.gain.setTargetAtTime(v?0:1,ctx.currentTime,.008)},
  close(){if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{});ctx=out=noise=null}}
}
