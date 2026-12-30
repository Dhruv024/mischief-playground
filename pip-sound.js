import {soundOut} from './sound'

// Every cue runs through the same website mixer. No streaming or samples.
export function forestAudio(){
 let ctx,master,noise,breeze,wind,enabled=true,beat=0,wing=0,bird=0,flutter=0,bar=0
 function init(){
  if(ctx)return
  const Audio=window.AudioContext||window.webkitAudioContext
  if(!Audio)return
  ctx=new Audio()
  master=ctx.createGain()
  master.gain.value=0
  master.connect(soundOut(ctx))
  noise=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate)
  const samples=noise.getChannelData(0)
  for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
  const air=ctx.createBufferSource()
  air.buffer=noise;air.loop=true
  breeze=ctx.createBiquadFilter();breeze.type='bandpass';breeze.frequency.value=758
  wind=ctx.createGain();wind.gain.value=.045
  air.connect(breeze).connect(wind).connect(master);air.start()
 }
 function level(on,active){
  enabled=on&&active
  if(enabled){
   try{init();ctx?.resume().catch(()=>{})}catch{return}
  }
  if(!master)return
  master.gain.cancelScheduledValues(ctx.currentTime)
  master.gain.setTargetAtTime(enabled?.73:0,ctx.currentTime,.016)
 }
 function note(f,end,len,vol=.085,delay=0,type='sine',attack=.008){
  const n=type==='air',o=n?ctx.createBufferSource():ctx.createOscillator()
  const g=ctx.createGain(),t=ctx.currentTime+delay
  let tone=o
  if(n){
   o.buffer=noise;o.loop=true
   tone=ctx.createBiquadFilter();tone.type='bandpass';tone.Q.value=.85;o.connect(tone)
  }else o.type=type
  tone.frequency.setValueAtTime(f,t)
  tone.frequency.exponentialRampToValueAtTime(end,t+len*.89)
  g.gain.setValueAtTime(.0001,t)
  g.gain.exponentialRampToValueAtTime(vol,t+attack)
  g.gain.exponentialRampToValueAtTime(.0001,t+len)
  tone.connect(g).connect(master)
  o.start(t);o.stop(t+len+.01)
 }
 const air=(f,e,l,v,d=0,a=.012)=>note(f,e,l,v,d,'air',a)
 const bell=(f,d=0,v=.106)=>{note(f,f,.46,v,d);note(f*2.01,f*2,.25,v*.4,d)}
 function play(id,i){
  if(!master||!enabled)return
  switch(id){
   case 'crow':for(let j=0;j<2;j++){note(686,245,.24,.093,j*.255,'sawtooth',.032);air(1442,468,.25,.21,j*.255)}break
   case 'alert':note(650,1310,.149,.116,0,'triangle');note(890,1538,.154,.147,.162,'triangle');break
   case 'dodge':note(490,976,.17,.062);air(1440,433,.207,.091);break
   case 'rush':air(475,2930,.216,.38,0,.048);air(2402,347,.25,.33,.128);break
   case 'door':note(203,460,.248,.092,0,'triangle');air(334,90,.118,.19);bell(830,.18);break
   case 'thump':note(144,42,.24,.154,0,'triangle');air(870,86,.24,.234);note(310,111,.128,.07,.078);break
   case 'bush':case 'rustle':for(let j=0;j<4;j++)air(3670,1270,.124,.143,j*.054);break
   case 'pop':note(171,1427,.16,.15);break
   case 'feather':air(966,3710,.39,.16);bell(1350,.085);break
   case 'theft':note(821,306,.36,.145,.11,'triangle');note(447,227,.29,.089,.39);break
   case 'power':case 'song':(id==='power'?[658,830,1318]:[784,880,988,1175,1568]).forEach((n,j)=>bell(n,.075*j));break
   case 'step':air(890,330,.081,.09);note(270+Math.random()*95,136,.057,.044);break
   case 'jump':note(384,1120,.217,.114,0,'triangle');air(690,2450,.22,.108);break
   case 'grab':air(3400,820,.23,.142);note(610,440,.155,.09);note(515,824,.12,.062,.082);break
   case 'release':air(1100,2930,.35,.154,0,.048);note(640,1590,.22,.07);break
   case 'land':note(196,61,.176,.136);air(1320,290,.19,.15);break
   case 'crack':for(let j=0;j<4;j++){air(1340+199*j,422,.132,.192,j*.038);note(370-j*50,87,.089,.084,j*.035,'triangle')}break
   case 'note':{const f=[784,880,988,1175,1568][(i-1)%5];bell(f);bell(f*1.5,.061,.083);if(i===5)[1175,1568,1976].forEach((f,j)=>bell(f,.16+.095*j));break}
   case 'spring':for(let j=0;j<4;j++)note(137+j*156,605+j*248,.211,.128-j*.019,j*.047,'triangle');air(440,1520,.37,.126);break
   case 'eagle':note(1470,540,.73,.105,0,'triangle',.097);note(1510,513,.67,.061,.046,'sine',.081);air(2300,670,.86,.111);break
   case 'hoot':note(548,330,.265,.104);note(448,242,.469,.121,.187);break
   case 'thunder':air(1600,66,.56,.31);air(183,46,1.7,.69,.045,.067);note(73,35,1.28,.151,.105);air(285,48,1.4,.47,.37,.09);break
   case 'ouch':note(516,145,.42,.129,0,'triangle');air(1830,180,.24,.13);break
   case 'rescue':[523,659,784,1046,1318,1568,2093].forEach((n,j)=>bell(n,j*.108));break
   case 'fail':[523,440,392,247].forEach((f,j)=>note(f,f*.89,.56,.109,j*.14,'triangle'));break
  }
 }
 function tick(s){
  if(!master||!enabled||s.state!=='run')return
  const {t,storm}=s
  wind.gain.setTargetAtTime(.047+storm*.129+s.flutter*.08,ctx.currentTime,.118)
  breeze.frequency.setTargetAtTime(718+s.wind*150-storm*355,ctx.currentTime,.12)
  if(t>=bird&&!storm){
   bird=t+3.4+Math.random()*3.4
   note(1710,2630,.128,.042);note(2510,1604,.168,.035,.131);note(2090,2640,.129,.023,.27)
   air(3750,1230,.928,.048,.24,.24)
  }
  if(t>=wing){
   wing=t+(storm?.575:.411)
   air(storm?740:1050,174,.374,storm?.145:.092,0,.054)
  }
  if(s.flutter>.2&&t>=flutter){flutter=t+.207;air(1490,533,.176,.156,0,.024)}
  if(t>=beat){
   beat=t+(storm?.191:.234)
   const f=[392,494,587,659,784,659,587,494,330,392,494,587,659,587,494,392][bar%16]*(storm?.75:1)
   if(bar%2===0||storm)note(f,f,.208,.026,0,'triangle')
   if(bar%4===0)note(f/4,f/4,.48,.049)
   if(bar%2)air(4570,2080,.071,.028)
   bar++
  }
 }
 return {level,play,tick,settle(){
  if(master)master.gain.setTargetAtTime(0,ctx.currentTime+1.2,.16)
 },reset(){bar=beat=wing=flutter=0;bird=.65},close(){if(ctx&&ctx.state!=='closed')ctx.close().catch(()=>{})}}
}
