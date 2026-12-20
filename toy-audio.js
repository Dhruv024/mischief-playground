import {soundOut} from './sound'
﻿export function effects(){
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 let ctx
 try{ctx=new Audio()}catch{return}
 function note(at,f,to,len,volume=.06,type='sine'){
  const osc=ctx.createOscillator(),gain=ctx.createGain(),t=ctx.currentTime+at
  osc.type=type;osc.frequency.setValueAtTime(f,t);osc.frequency.exponentialRampToValueAtTime(to,t+len)
  gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(volume,t+.005)
  gain.gain.exponentialRampToValueAtTime(.0001,t+len)
  osc.connect(gain);gain.connect(soundOut(ctx));osc.start(t);osc.stop(t+len)
 }
 return {resume:()=>ctx.resume().catch(()=>{}),close:()=>ctx.close().catch(()=>{}),play(name,slots){
  if(name==='pull'){note(0,180,480,.28,.11,'triangle');note(.16,340,150,.16,.07)}
  if(name==='dodge'){note(0,510,1100,.09,.13,'triangle')}
  if(name==='slice'){note(0,2200,400,.09,.12,'triangle');note(.035,750,220,.13,.07)}
  if(name==='hop')note(0,340,880,.13)
  if(name==='cut'){note(0,1460,260,.11,.08,'triangle');note(.05,660,100,.55)}
  if(name==='crush'){
   note(0,190,36,.35,.23);note(.01,350,60,.16,.12,'triangle')
  }
  if(name==='win')[523,659,784,1047,1319].forEach((n,i)=>note(.09*i,n,n*1.01,.38,.09,'triangle'))
  if(name==='wheel'){
   // Map each passing wedge to the rotor's CSS cubic-bezier timing curve.
   const bez=(u,a,b)=>3*u*(1-u)**2*a+3*u*u*(1-u)*b+u**3
   for(let i=.5;i<slots;i++){
    let lo=0,hi=1
    for(let n=0;n<16;n++){
     const mid=(lo+hi)/2
     if(bez(mid,.69,1)<i/slots)lo=mid
     else hi=mid
    }
    note(3.45*bez(hi,.16,.13),1150,470,.044,.052,'triangle')
   }
   note(3.45,784,1047,.27)
  }
 }}
}

