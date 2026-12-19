import React,{useEffect,useRef,useState} from 'react'
import {announceResult} from './result-banner'
export function GravityLab({win}){
 const canvas=useRef(),balls=useRef([]),gravity=useRef(1),[flip,setFlip]=useState(false)
 useEffect(()=>{
  let raf,last=performance.now()
  function frame(t){
   const c=canvas.current;if(!c)return
   const ctx=c.getContext('2d'),dt=Math.min(2,(t-last)/16.67);last=t
   ctx.clearRect(0,0,400,260)
   for(const b of balls.current){
    b.v+=.35*gravity.current*dt;b.x+=b.u*dt;b.y+=b.v*dt
    if(b.x<12||b.x>388){b.x=Math.max(12,Math.min(388,b.x));b.u*=-.8}
    if(b.y<12||b.y>248){b.y=Math.max(12,Math.min(248,b.y));b.v*=-.77}
    ctx.fillStyle=b.color;ctx.strokeStyle='#19151a';ctx.lineWidth=2
    ctx.beginPath();ctx.arc(b.x,b.y,12,0,7);ctx.fill();ctx.stroke()
    ctx.fillStyle='#19151a';ctx.fillRect(b.x-5,b.y-4,2,4);ctx.fillRect(b.x+3,b.y-4,2,4)
   }
   raf=requestAnimationFrame(frame)
  }
  raf=requestAnimationFrame(frame);return()=>cancelAnimationFrame(raf)
 },[])
 return <><p>Tap the lab to drop five little friends.</p><canvas className="pad" ref={canvas} width="400" height="260" onPointerDown={e=>{
  const r=e.currentTarget.getBoundingClientRect()
  if(balls.current.length>=40)balls.current.shift()
  balls.current.push({x:(e.clientX-r.left)*400/r.width,y:(e.clientY-r.top)*260/r.height,u:Math.random()*6-3,v:0,color:['#ffb19e','#a8ddff','#ffdb63'][balls.current.length%3]})
  if(balls.current.length===5){announceResult(true);win()}
 }}/><div className="row"><button className="pill" onClick={()=>{gravity.current*=-1;setFlip(!flip)}}>Gravity {flip?'↑':'↓'}</button><button onClick={()=>balls.current=[]}>Clear</button></div></>
}
