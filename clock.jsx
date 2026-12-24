import React,{useRef,useState,useEffect,useLayoutEffect} from 'react'
import land from './land.json'

// Natural Earth 1:110m land. Map the flat artwork onto the visible hemisphere.
function globe(canvas){
 const map=document.createElement('canvas'),w=map.width=1440,h=map.height=720
 const pen=map.getContext('2d')
 pen.fillStyle='#78cff5';pen.fillRect(0,0,w,h)
 pen.strokeStyle='#161616';pen.lineJoin='round';pen.lineWidth=3
 for(const {geometry} of land.features){
   pen.beginPath()
   for(const ring of geometry.coordinates){
    ring.forEach(([x,y],j)=>pen[j?'lineTo':'moveTo']((180+x)*4,(90-y)*4))
    pen.closePath()
   }
   pen.fillStyle='#b0df84';pen.fill('evenodd');pen.stroke()
 }
 const texture=new Uint32Array(pen.getImageData(0,0,w,h).data.buffer)
 const ctx=canvas.getContext('2d'),n=canvas.width,frame=ctx.createImageData(n,n),pixels=new Uint32Array(frame.data.buffer)
 const index=new Int32Array(n*n),angle=new Int32Array(n*n)
 let last
 return (offset,pitch)=>{
 if(last!==pitch){last=pitch;const tilt=.23+pitch,c=Math.cos(tilt),s=Math.sin(tilt)
 for(let i=0;i<n*n;i++){
  const x=(i%n+.5)*2/n-1,y=1-(Math.floor(i/n)+.5)*2/n,z=Math.sqrt(1-x*x-y*y)
  if(!Number.isFinite(z)){index[i]=-1;continue}
  index[i]=Math.min(h-1,Math.floor((.5-Math.asin(Math.max(-1,Math.min(1,y*c+z*s)))/Math.PI)*h))*w
  angle[i]=Math.round(w*(1.5+Math.atan2(x,z*c-y*s)/(2*Math.PI)))
 }
 }
   const shift=(Math.round(offset)+w)%w
   for(let i=0;i<index.length;i++)if(index[i]>=0)pixels[i]=texture[index[i]+(angle[i]+shift)%w]
   ctx.putImageData(frame,0,0)
 }
}
export function useClock(){
 const [now,tick]=useState(Date.now),[delta,update]=useState(()=>{try{return Number(localStorage['mischief-playground:v1:clock'])||0}catch{return 0}})
 useEffect(()=>{
  // The header shows minutes. Align to the next minute, even after waking from sleep.
  let timer
  function sync(){
   clearTimeout(timer)
   if(document.hidden)return
   const t=Date.now()
   tick(old=>Math.floor(t/60000)===Math.floor(old/60000)?old:t)
   timer=setTimeout(sync,60000-t%60000+10)
  }
  sync()
  document.addEventListener('visibilitychange',sync)
  return()=>{clearTimeout(timer);document.removeEventListener('visibilitychange',sync)}
 },[])
 const d=new Date(now),mins=(d.getHours()*60+d.getMinutes()+delta+1440)%1440
 const time=[Math.floor(mins/60),mins%60].map(v=>String(v).padStart(2,'0')).join(':')
 const phase=mins<330||mins>=1140?'night':mins<420?'sunrise':mins>=1050?'sunset':'day'
 useLayoutEffect(()=>{document.documentElement.dataset.phase=phase},[phase])
 function set(t){let v=((Math.round(t)%1440)+1440)%1440;update(v);try{localStorage['mischief-playground:v1:clock']=v}catch{}}
 return {time,phase,delta,set,zone:-d.getTimezoneOffset()}
}
export function Earth({clock:{time,phase,delta,set,zone}}){
 const [pitch,tilt]=useState(0)
 const surface=useRef(),drag=useRef(),paint=useRef()
 useLayoutEffect(()=>{paint.current=globe(surface.current)},[])
 useLayoutEffect(()=>{paint.current(zone+delta,pitch)},[delta,zone,pitch])
 function change(e){
  let start=drag.current
  if(!start||e.pointerId!==start.id)return
  tilt(start.pitch+(e.clientY-start.y)*Math.PI/start.width)
  set(start.offset-(e.clientX-start.x)*720/start.width)
 }
 return <div className="timepiece">
 <time>{time}</time><strong>{phase} · {delta?'Island time':'Device time'}</strong>
 <div className="orbit"><canvas width="480" height="480" ref={surface} tabIndex={0} role="slider" aria-label="Rotate Earth to change time" aria-valuemin="0" aria-valuemax="1439" aria-valuenow={delta} aria-valuetext={time}
 onPointerDown={e=>{e.currentTarget.setPointerCapture(e.pointerId);drag.current={pitch,y:e.clientY,x:e.clientX,id:e.pointerId,offset:delta,width:e.currentTarget.clientWidth}}}
 onPointerMove={change} onLostPointerCapture={()=>drag.current=null}
 onKeyDown={e=>{if(['ArrowUp','ArrowDown'].includes(e.key)){e.preventDefault();tilt(pitch+(e.key==='ArrowDown'?1:-1)*Math.PI/8)}if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();set(delta+(e.key==='ArrowRight'?60:-60))}}}/>
 </div>
 <p>Drag in any direction. Spin sideways to change time.</p>
 <div className="row"><button className="pill" onClick={()=>set(delta-60)}>−1h</button><button className="pill dark" onClick={()=>{set(0);tilt(0)}}>Reset to local</button><button className="pill" onClick={()=>set(delta+60)}>+1h</button></div>
 </div>
}

