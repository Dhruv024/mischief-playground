import {hasSound,soundOut} from './sound'

// A short weather cue. Use the site's master mute and close the audio context after the tail.
function cue(kind){
 if(!hasSound()||!navigator.userActivation?.hasBeenActive||document.hidden)return
 const Audio=window.AudioContext||window.webkitAudioContext
 if(!Audio)return
 let ctx
 try{
  ctx=new Audio()
  const t=ctx.currentTime
  if(kind==='snow'){
   ;[988,1319,1480].forEach((f,i)=>{
    const o=ctx.createOscillator(),gain=ctx.createGain(),at=t+i*.135
    o.frequency.value=f
    gain.gain.setValueAtTime(.0001,at);gain.gain.linearRampToValueAtTime(.035,at+.016)
    gain.gain.exponentialRampToValueAtTime(.0001,at+.64)
    o.connect(gain).connect(soundOut(ctx));o.start(at);o.stop(at+.65)
   })
  }else{
   const rain=kind==='rain'||kind==='rain-wind'
   const clip=ctx.createBuffer(1,ctx.sampleRate*2,ctx.sampleRate),data=clip.getChannelData(0)
   for(let i=0;i<data.length;i++)data[i]=Math.random()*2-1
   const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),vol=ctx.createGain()
   src.buffer=clip;filter.type='bandpass'
   filter.frequency.setValueAtTime(rain?3600:295,t)
   filter.frequency.exponentialRampToValueAtTime(rain?1750:930,t+.9)
   if(kind==='wind')filter.frequency.linearRampToValueAtTime(280,t+1.75)
   vol.gain.setValueAtTime(.0001,t)
   vol.gain.linearRampToValueAtTime(rain?.075:.19,t+.48)
   vol.gain.exponentialRampToValueAtTime(.0001,t+2)
   src.connect(filter).connect(vol).connect(soundOut(ctx));src.start()
  }
 }catch{}
 if(!ctx)return
 const close=()=>{if(ctx.state!=='closed')ctx.close().catch(()=>{})}
 const timer=setTimeout(close,2250)
 return ()=>{clearTimeout(timer);close()}
}

const tau=2*Math.PI,rand=Math.random,mod=(a,n)=>(a%n+n)%n
const leaves=['#9bd666','#ffc356','#ff9366','#8edab6']
function leaf(c,x,y,s,t,i){
 c.save();c.translate(x,y);c.rotate(.8*Math.sin(t+i)+.19);c.scale(s,s*(.67+.33*Math.cos(t*1.45)))
 c.fillStyle=leaves[i%4];c.strokeStyle='#362535';c.lineWidth=1.7
 c.beginPath();c.moveTo(-10,0);c.quadraticCurveTo(-6,-13,13,1);c.quadraticCurveTo(-2,12,-10,0);c.fill();c.stroke()
 c.beginPath();c.moveTo(-14,2);c.quadraticCurveTo(-7,-2,5,0);c.stroke();c.restore()
}
function flake(c,x,y,r,crystal,t){
 c.save();c.translate(x,y);c.rotate(t*.5);c.fillStyle='#fff'
 c.strokeStyle='#83b8dd';c.lineWidth=1
 c.beginPath()
 if(!crystal){
  c.arc(0,0,r,0,tau);c.fill();c.stroke()
 }else{
  for(let k=0;k<6;k++){
   c.rotate(tau/6);c.moveTo(0,0);c.lineTo(r,0);c.moveTo(.55*r,0);c.lineTo(.75*r,-2)
  }
  c.lineWidth=3.6;c.stroke();c.strokeStyle='#fff';c.lineWidth=2;c.stroke()
 }
 c.restore()
}
export const windRate=speed=>1+(speed-20)/40

export function animateWeather(canvas,kind,phase,strength){
 if(kind==='clear')return
 const c=canvas.getContext('2d'),hero=canvas.parentElement,svg=hero.querySelector('.dcf-svg')
 if(!c)return
 const dark=phase==='night',snow=kind==='snow',mixed=kind==='rain-wind',wind=kind==='wind'||mixed
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let width,height,end,top,left,right,frame=0,last=0,elapsed=0,pieces=[],gusts=[]
 let speed=strength.current,drift=0,fall=0
 function drawWind(t){
  for(let i=0;i<gusts.length;i++){
   const {a,b,size,v}=gusts[i]
   const x=mod(a*(width+300)+t*v*(width*.17+96),width+300)-140
   const y=end*(.12+.73*b)+Math.sin(t*2+a*37)*Math.min(22,end*.1)
   c.globalAlpha=mixed ? .68 : .8
   if(i%4)leaf(c,x,y,size,t*3,i+Math.floor(i/4))
   else{
    c.strokeStyle=dark?'#cee5ff':'#6399a3';c.lineWidth=2*size
    c.beginPath();c.moveTo(x-54,y);c.bezierCurveTo(x+27,y+7,x+9,y-20,x-1,y-14);c.bezierCurveTo(x-13,y-5,x+17,y+11,x+66,y-12)
    c.moveTo(x-31,y+10);c.lineTo(x-9,y+11);c.stroke()
   }
  }
 }
 function draw(t){
  c.clearRect(0,0,width,height);c.lineCap='round'
  const slant=mixed ? .25+(speed-20)*.008 : .135
  for(let i=0;i<pieces.length;i++){
   const {a,b,size,v}=pieces[i]
   if(snow){
    const y=mod(b*end+t*(20+v*38),end)
    const x=mod(a*width+t*17+Math.sin(t*1.3+b*20)*17,width)
    c.globalAlpha=Math.min(1,(end-y)/20)*(.46+size*.42)
    flake(c,x,y,(i%8?2.8:7)*size,i%8===0,t)
   }else{
    const x0=a*width,hit=x0>left&&x0<right&&i%3===0?top:end
    const y=mod(b*(hit+58)+fall*450*v,hit+58)
    // Drift downwind and wrap the upstream edge to keep coverage across the hero.
    const x=mod(x0-slant*Math.max(0,hit-y),width)
    c.strokeStyle=dark?'#c7efff':'#428abc';c.lineWidth=size*1.8
    c.globalAlpha=.24+size*.26;c.beginPath()
    if(y<hit){c.moveTo(x,y);c.lineTo(x-slant*size*16,y-size*16)}
    else{
     const r=(y-hit)/58;c.globalAlpha=.65*(1-r)
     for(let d of [-1,1]){c.moveTo(x0+d*6*r,hit-4*r);c.lineTo(x0+d*(2+7*r),hit-3-6*r)}
    }
    c.stroke()
   }
  }
  if(wind)drawWind(drift)
  c.globalAlpha=1
 }
 function resize(){
  const box=hero.getBoundingClientRect(),logo=svg?.getBoundingClientRect(),ratio=Math.min(1.5,devicePixelRatio)
  width=box.width;height=box.height
  // Navigation hides the hero. Dialogs and menus leave its layout intact.
  sync()
  if(!width||!height)return
  canvas.width=Math.round(width*ratio);canvas.height=Math.round(height*ratio);c.setTransform(ratio,0,0,ratio,0,0)
  end=logo?.height?logo.top-box.top+logo.height*.84:height*.62
  top=end-(logo?.height||height*.48)*.43;left=width*.11;right=width*.89
  const density=Math.max(600,Math.min(width,1900))
  const particles=spacing=>Array.from({length:Math.round(density/spacing)},()=>({a:rand(),b:rand(),size:.45+rand()*.74,v:.65+rand()*.59}))
  pieces=wind&&!mixed?[]:particles(snow?12:8)
  gusts=wind?particles(mixed?90:59):[]
  draw(elapsed)
 }
 function tick(now){
  frame=requestAnimationFrame(tick)
  if(now-last<30)return
  const dt=Math.min(.055,(now-last)*.001)
  last=now
  speed+=(strength.current-speed)*(1-Math.exp(-2*dt))
  if(wind)drift+=dt*windRate(speed)
  fall+=dt*(1+speed*.005)
  elapsed+=dt
  draw(elapsed)
 }
 function sync(){
  if(!width||!height||document.hidden||reduced.matches){
   cancelAnimationFrame(frame)
   frame=0
  }else if(!frame){
   last=performance.now()
   frame=requestAnimationFrame(tick)
  }
 }
 const sizes=new ResizeObserver(resize)
 sizes.observe(hero);if(svg)sizes.observe(svg)
 document.addEventListener('visibilitychange',sync);reduced.addEventListener('change',sync)

 return ()=>{
  sizes.disconnect();cancelAnimationFrame(frame)
  document.removeEventListener('visibilitychange',sync);reduced.removeEventListener('change',sync)
  c.clearRect(0,0,width||0,height||0);canvas.width=1;canvas.height=1
 }
}

export function weatherSound(kind){
 if(kind==='clear')return
 let stop
 const timer=setTimeout(()=>{
  const el=document.querySelector('.wxScene')
  if(el?.getBoundingClientRect().bottom>0&&!document.querySelector('dialog[open],.chaos'))stop=cue(kind)
 },70)
 return ()=>{clearTimeout(timer);stop?.()}
}
