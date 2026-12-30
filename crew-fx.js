import {hasSound,soundOut} from './sound'

// Short foley cues. A user gesture wakes one audio graph, shared by all six vignettes.
export function makeFoley(){
 let audio,master,air
 function wake(){
  if(!hasSound())return
  try{
   const Audio=window.AudioContext||window.webkitAudioContext
   if(!Audio)return
   if(!audio){
    audio=new Audio()
    master=audio.createGain()
    master.gain.value=.64
    master.connect(soundOut(audio))
    air=audio.createBuffer(1,Math.ceil(audio.sampleRate*.56),audio.sampleRate)
    const sample=air.getChannelData(0)
    for(let i=0;i<sample.length;i++)sample[i]=2*Math.random()-1
   }
   if(audio.state==='suspended')audio.resume().catch(()=>{})
  }catch{}
 }
 const events=['pointerdown','keydown','click']
 for(const event of events)document.addEventListener(event,wake,true)
 function sound(name,pan=0){
  if(!master||!hasSound()||audio.state!=='running')return
  const at=audio.currentTime
  // Each envelope ends in silence, including when Settings mutes the master bus.
  function note(start,end,len,vol,type='sine',delay=0){
   const t=at+delay,env=audio.createGain()
   let src
   if(type==='noise'){
    src=audio.createBufferSource()
    src.buffer=air
    const f=audio.createBiquadFilter()
    f.type='bandpass';f.Q.value=.85
    f.frequency.setValueAtTime(start,t);f.frequency.exponentialRampToValueAtTime(end,t+len)
    src.connect(f).connect(env)
   }else{
    src=audio.createOscillator();src.type=type
    src.frequency.setValueAtTime(start,t)
    src.frequency.exponentialRampToValueAtTime(end,t+len)
    src.connect(env)
   }
   const peak=t+Math.min(type==='noise'?len*.33:.012,len*.3)
   env.gain.setValueAtTime(0,t)
   env.gain.linearRampToValueAtTime(vol,peak)
   env.gain.exponentialRampToValueAtTime(.0001,t+len)
   if(audio.createStereoPanner){
    const side=audio.createStereoPanner()
    side.pan.value=Math.max(-.66,Math.min(.66,pan))
    env.connect(side).connect(master)
   }else env.connect(master)
   src.start(t);src.stop(t+len+.01)
  }
  const puff=(a,b,d,v,l=0)=>note(a,b,d,v,'noise',l)
  switch(name){
   case 'tweet':note(970,1880,.102,.053);note(1530,1090,.108,.042,'sine',.105);break
   case 'spring':note(133,590,.21,.117,'triangle');note(570,292,.125,.062,'sine',.1);break
   case 'snore':puff(305,850,.48,.27);note(116,173,.43,.065,'triangle');break
   case 'pop':note(424,1130,.13,.069);break
   case 'bounce':note(261,91,.15,.137);puff(1100,460,.1,.105);break
   case 'rush':puff(910,3700,.27,.095);puff(2300,420,.23,.095,.1);break
   case 'gasp':note(337,820,.23,.064,'triangle');puff(1860,3200,.2,.1);break
   case 'boo':note(173,679,.42,.097);note(587,144,.4,.073,'sine',.26);break
   case 'crunch':for(let j=0;j<4;j++)puff(3600,820,.083,.18-j*.027,j*.054);note(242,109,.15,.075);break
   case 'step':puff(800,245,.067,.115);note(144,68,.08,.057);break
   case 'reel':for(let j=0;j<5;j++)puff(1730+j*155,970,.046,.131,j*.07);break
   case 'plink':note(776,830,.26,.059);note(1552,1630,.15,.026);break
   case 'creak':note(193,405,.27,.056,'triangle');puff(600,940,.28,.115);break
   case 'bonk':note(170,64,.27,.172,'triangle');puff(960,242,.14,.189);break
   case 'tap':note(580,190,.098,.093,'triangle');puff(2000,550,.076,.132);break
   case 'sprout':note(293+Math.random()*174,781,.14,.073);puff(1070,3800,.125,.042);break
   case 'swish':puff(2200,1140,.14,.057);break
   case 'squeak':note(624,295,.188,.066);break
  }
 }
 function mute(){
  if(!master)return
  const now=audio.currentTime
  master.gain.cancelScheduledValues(now)
  master.gain.setTargetAtTime(0,now,.012)
  master.gain.setTargetAtTime(.64,now+.65,.03)
 }
 function dispose(){
  for(const event of events)document.removeEventListener(event,wake,true)
  if(audio&&audio.state!=='closed')audio.close().catch(()=>{})
 }
 return {sound,mute,dispose}
}
