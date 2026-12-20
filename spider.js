import {soundOut} from './sound'
import art from './spooderman-art'

const ink='#100c12',red='#ef373b',blue='#1172b9'
const clamp=x=>Math.max(0,Math.min(1,x))
function ease(x){x=clamp(x);return x*x*(3-2*x)}
const wave=(x,a,b)=>Math.sin(Math.PI*clamp((x-a)/(b-a)))
const head='M101 291C103 224 174 169 246 187C319 201 346 287 302 346C258 406 161 405 119 350Q96 321 101 291Z'

// Coordinates follow the supplied 512px illustration. The upper glove is the pivot.
const dropTime=.91/1.2,searchEnd=6.12,reveal=searchEnd+1,exitAt=8.8,exitTime=.62
// Short filtered noise sweeps for the rope, clustered softer strokes for cloth.
function foley(ctx){
 if(!ctx)return ()=>{}
 const sources=[]
 const noise=ctx.createBuffer(1,ctx.sampleRate,ctx.sampleRate)
 const samples=noise.getChannelData(0)
 for(let i=0;i<samples.length;i++)samples[i]=Math.random()*2-1
 const start=ctx.currentTime
 function sweep(at,len,from,to,volume){
  const src=ctx.createBufferSource(),filter=ctx.createBiquadFilter(),gain=ctx.createGain()
  const t=start+at
  src.buffer=noise
  filter.type='bandpass';filter.Q.value=.85
  filter.frequency.setValueAtTime(from,t)
  filter.frequency.exponentialRampToValueAtTime(to,t+len)
  gain.gain.setValueAtTime(0,t)
  gain.gain.linearRampToValueAtTime(volume,t+len*.34)
  gain.gain.exponentialRampToValueAtTime(.0001,t+len)
  src.connect(filter);filter.connect(gain);gain.connect(soundOut(ctx))
  src.start(t,Math.random()*(1-len),len);sources.push(src)
 }
 sweep(0,dropTime,3600,420,.28)
 sweep(.53,.28,1200,290,.16)
 for(const at of [3.34,4.94]){
  for(let j=0;j<7;j++){
   const high=j%2===0
   sweep(at+j*.127,.16,high?1050:3400,high?3900:850,.10+.06*Math.random())
  }
 }
 sweep(exitAt,exitTime,440,4300,.27)
 return ()=>sources.forEach(src=>src.stop())
}

export function makeSpider(canvas,getAudio){
 const p=canvas.getContext('2d'),img=new Image()
 img.src=art
 let frame,started,ratio=.5,stopAudio
 const compact=matchMedia("(max-width: 1024px), (max-width: 1366px) and (pointer: coarse)")
 const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
 function path(d,fill=null,width=5,stroke=ink){
  const a=new Path2D(d)
  if(fill){p.fillStyle=fill;p.fill(a)}
  if(width){p.strokeStyle=stroke;p.lineWidth=width;p.stroke(a)}
 }
 function joint(x,y,angle,draw){
  p.save();p.translate(x,y);p.rotate(angle);p.translate(-x,-y);draw();p.restore()
 }
 function arm(x,y,elbowX,elbowY){
  const d='M147 375 Q'+elbowX+' '+elbowY+' '+x+' '+y
  path(d,null,32);path(d,null,19,blue)
 }
 function glove(x,y,flip){
  p.save();p.translate(x,y);p.scale(flip*.62,flip*.65)
  if(flip>.1){
   path('M-35 20L-42 -6Q-44 -28 -27 -25Q-25 -44 -11 -38L-11 -87C-11 -109 14 -109 14 -87L14 -36Q36 -40 34 -20Q54 -18 41 14L30 36Q-8 49 -35 20Z',red,8)
   path('M-27 -25L-23 -5M-11 -38L-9 -12M14 -36L15 -12M34 -20L31 -5M-36 -9Q-14 -22 4 1L-7 10Q-22 17 -26 7M-10 -72Q1 -66 13 -72M-10 -53Q2 -47 14 -54M-28 23Q2 11 35 22M6 6L9 37',null,4)
  }
  p.restore()
 }
 function fist(x,y){
  p.save();p.translate(x,y);p.scale(.78,.78)
  path('M-23 0Q-28 -23 -3 -25Q24 -26 24 0Q20 27 -5 23Q-24 19 -23 0Z',red,7)
  path('M-20 -6L20 5M-10 -22L-14 15M7 -23L3 20',null,4)
  p.restore()
 }
 function body(t){
  const front=wave(t,3.07,4.55),back=wave(t,4.55,searchEnd)
  const since=t-reveal, pop=ease(since/.13),smile=ease((since-.06)/.18)
  // Keep the wrist fixed at the hip until the snap begins.
  const tuck=ease((t-4.58)/.46)*(1-pop)
  const rummage=Math.sin(t*19)*(front+back)
  const x=115+front*83+tuck*65-pop*77+3*rummage
  const y=430-front*15-tuck*35-pop*102+4*rummage
  // Keep the elbow on a continuous arc. Pass the wrist around the hip
  // before changing layers, while the glove is clear of the torso.
  const behind=t>=4.55&&pop<.45
  arm(x,y,97+front*24-tuck*21-pop*30,446-front*10-tuck*18-pop*56)
  if(behind)fist(x,y)
  path('M210 207Q219 153 240 129Q260 108 278 132L263 207Z',blue,9)
  path('M218 163Q244 98 275 126Q291 133 266 175Z',red,8)
  path('M233 163L254 124M249 168L270 126M233 141L274 158',null,4)
  joint(211,381,back*.24-front*.08,()=>{
   path('M136 360L251 347L305 382Q327 359 346 388Q354 404 338 417Q318 437 302 472Q327 511 282 506Q253 505 177 402Q143 422 136 398Z',blue,10)
   path('M303 383Q326 355 348 389Q353 400 344 408Z M277 504L301 469Q325 504 298 506Z',red,7)
   path('M322 393L333 375M335 401L343 384M286 492L307 501',null,4)
   path('M203 380L266 368L293 385L299 436L232 465L222 454L261 440Z',red,6)
   path('M237 389L291 433M249 378L297 413M254 414L281 393M266 430L293 414M262 441L295 429M244 446L254 455',null,4)
   path('M259 391l-27 20m6 -20l14 20m-18 -12l23 6m-13 -9l1 10',null,5)
  })
  if(!behind&&pop<.72)fist(x,y)
  joint(218,274,.29*front-.36*back+.1*smile+.025*rummage,()=>{
   p.save();p.clip(new Path2D(head));p.drawImage(img,0,0,512,512);p.restore()
   path(head,null,9)
   if(smile){
    p.save();p.translate(223,355);p.rotate(-.37);p.scale(.73*smile,.73*smile)
    path('M-53 -5Q-4 12 60 -9Q34 39 -11 29Q-39 25 -53 -5Z','#fff',6)
    path('M-24 4L-21 23M-3 6L0 29M20 2L23 24M39 -2L39 13M-57 2L-49 -12M55 -16L66 -5',null,3)
    p.restore()
   }
  })
  // Draw the raised glove in front of the mask.
  if(pop>.46)glove(x,y,1.08*ease((pop-.46)/.54)+.08*wave(since,.12,.31))
  if(since>.12&&since<.8){
   const a=wave(since,.12,.8)
   p.save();p.translate(38,225);p.scale(a,a)
   path('M-8 0L-20 -25M-24 13L-49 4M10 0L12 -20',null,7)
   p.restore()
  }
 }
 function stop(){cancelAnimationFrame(frame);stopAudio?.();stopAudio=null;canvas.hidden=true}
 function draw(now){
  const t=(now-started)/1000
  if(t>=exitAt+exitTime||document.hidden||document.querySelector('dialog[open],.chaos,#pocketPanel:not([hidden])')||document.body.classList.contains('brunoShow'))return stop()
  const w=document.documentElement.clientWidth,h=innerHeight,dpr=Math.min(2,devicePixelRatio)
  if(canvas.width!==Math.round(w*dpr)||canvas.height!==Math.round(h*dpr)){
   canvas.width=Math.round(w*dpr);canvas.height=Math.round(h*dpr)
  }
  p.setTransform(dpr,0,0,dpr,0,0);p.clearRect(0,0,w,h)
  p.lineJoin=p.lineCap='round'
  const s=Math.min(.62,w/950,h/940),margin=365*s
  const anchor=margin+ratio*(w-margin-199*s)
  const lift=ease((t-exitAt)/exitTime)
  const grip=(h*.68-362*s)*(w<=600 ? .32 : compact.matches ? .4 : .6)
  const bottom=grip+362*s
  const slide=ease((t-.93)/2.16)
  // A fixed top and a swinging lower tip keep the line taut throughout the slide.
  const sway=reduced?0:Math.sin(t*4.4)*s*(24+29*(1-slide))
  const travel=lift*(bottom+90*s)
  const handY=grip*slide-408*s*(1-slide)-travel+s*12*wave(t,3.04,3.42)
  const length=(grip+40*s)*ease(t/dropTime)
  const end=length-travel
  const ropeX=anchor+sway*clamp(handY/(grip+40*s))
  if(end>0){
   const rope='M'+anchor+' 0 L'+(anchor+sway*end/(grip+40*s))+' '+end
   path(rope,null,15*s,'#fff');path(rope,null,9*s)
  }
  if(t>.93){
   p.save();p.translate(ropeX,handY);p.scale(s,s)
   if(!reduced)p.rotate(.07*Math.sin(t*4)*(1-slide)+.04*Math.sin(t*3))
   p.translate(-258,-144)
   body(t)
   p.restore()
  }
  frame=requestAnimationFrame(draw)
 }
 function play(){
  if(!img.naturalWidth)return
  stop()
  ratio=(ratio+.27+Math.random()*.46)%1
  stopAudio=foley(getAudio());canvas.hidden=false;started=performance.now()
  frame=requestAnimationFrame(draw)
 }
 return {play,stop,get loaded(){return !!img.naturalWidth}}
}

