import {effects} from './toy-audio'
import {recordInk} from './economy'
import {wheelOdds,drawSlot} from './wheel-odds'
import React,{useState,useRef,useEffect} from 'react'
import {catalog} from './catalog'
import {Cookie} from './cookies'
import {Drop} from './island'
const colors=['#ffdb57','#ffaea1','#96ddff','#e0c1ff','#ffa767','#a3e7b8','#ffb9dc','#99e6ee']
const prizes=[1000,'Burger',10,'Star',200,'Heart',50,'Style']
const paint='#1b1722'
export function SpinMark({free}){
 return <svg width="24" height="24" viewBox="0 0 40 40" stroke={paint} strokeWidth="2.6" strokeLinejoin="round" aria-hidden="true">
 <circle cx="20" cy="21" r="17" fill="#ffdc52"/>
 {[0,1,2,3].map(i=><path key={i} transform={'rotate('+90*i+' 20 21)'} d="M20 21V4A17 17 0 0 1 32 9Z" fill={colors[2*i+1]}/>)}
 <circle cx="20" cy="21" r="5" fill="white"/><path d="M14 2H26L20 12Z" fill="#ff6544"/>
 {free&&<circle cx="34" cy="6" r="5" fill="#ff5838" stroke="white" strokeWidth="2"/>}</svg>
}
function Shirt(){
 return <path d="M-6 -13Q0 -5 6 -13L17 -7L12 1L9 -1L10 13H-10L-9 -1L-12 1L-17 -7Z" fill="white" stroke={paint} strokeWidth="2.5" strokeLinejoin="round"/>
}
function Dial({angle,moving,full}){
 return <svg className="spinDial" viewBox="-189 -205 378 397" aria-hidden="true">
 <circle r="181" cy="5" fill={paint}/>
 <circle r="180" fill="#fff7e4" stroke={paint} strokeWidth="4"/>
 <g className="wheelRotor" style={{transform:'rotate('+angle+'deg)'}}>
 {prizes.map((v,i)=><g key={i} transform={'rotate('+45*i+')'}>
 <path d="M0 0L-63.53 -153.37A166 166 0 0 1 63.53 -153.37Z" fill={colors[i]} stroke={paint} strokeWidth="3" strokeLinejoin="round"/>
 <circle cy="-173" r="3.5" fill={paint}/>
 <g transform="translate(0 -123)">
 {typeof v==='number'||i===7&&full?<text y="10" className="dialNumber" style={v===1000?{fontSize:26}:undefined}>{i===7?50:v}</text>:i===7?<Shirt/>:<g transform="translate(-17 -17)"><Cookie i={(i-1)/2} size={34}/></g>}
 </g>
 <text y="-87">{typeof v==='number'||i===7&&full?'Ink':i===7?'Style':'+4'}</text>
 </g>)}</g>
 <g className={moving?'pinTick':''}><path d="M-17 -192Q0 -204 17 -192L0 -150Z" fill="#ff5946" stroke={paint} strokeWidth="4" strokeLinejoin="round"/><circle cy="-186" r="4" fill="white"/></g>
 <circle r="44" fill="#fffdf6" stroke={paint} strokeWidth="4"/>
 <g stroke={paint} strokeLinecap="round" fill="none" strokeWidth="5">
 <path d={moving?'M-20 -14L-10 -8L-20 -3M20 -14L10 -8L20 -3':'M-15 -12V-5M15 -12V-5'}/>
 <path d="M-12 6Q0 25 12 6"/><path d="M-28 3h6M22 3h6" stroke="#ff8069"/></g>
 </svg>
}
export function Wheel({store,w,change,day,showPending}){
 const [angle,turn]=useState(-(w.lastSpin?.slot||0)*45),[spinning,setSpin]=useState(false),[error,tell]=useState('')
 const sound=useRef(),timer=useRef(),lock=useRef(false)
 useEffect(()=>()=>{clearTimeout(timer.current);sound.current?.close();showPending(0)},[])
 const receipt=w.lastSpin
 const hasReceipt=Number.isFinite(receipt?.before)
 const balance=spinning&&hasReceipt?receipt.before-receipt.cost:w.ink
 const free=w.spinDay!==day,price=free?0:50
 const options=catalog.filter(x=>!w.closet.includes(x.id))
 const full=!options.length&&!(spinning&&w.lastSpin?.item)
 const streak=w.spinStreak??0
 const odds=wheelOdds(streak,!options.length)
 function spin(){
  if(lock.current||w.ink<price)return
  lock.current=true
  try{
   const saved=store.get('island')
   if(saved.spinCount!==w.spinCount||saved.ink!==w.ink||saved.spinDay!==w.spinDay)throw Error()
   const slot=drawSlot(odds),v=prizes[slot],item=slot===7&&options.length?options[Math.floor(Math.random()*options.length)]:null
   const patch={spinDay:day,spinCount:(w.spinCount||0)+1,ink:w.ink-price}
   let name
   if(item){patch.closet=[...w.closet,item.id];name=item.name+' · Added to wardrobe'}
   else if(typeof v==='number'||slot===7){const qty=slot===7?50:v;patch.ink+=qty;name='+'+qty+' Ink'}
   else{patch.cookies=w.cookies.slice();patch.cookies[(slot-1)/2]+=4;name='+4 '+v+' cookies'}
   patch.spinStreak=slot===0||slot===4||item?0:streak+1
   // Persist fee and prize together so closing the wheel mid-spin cannot lose a reward.
   const payout=patch.ink-w.ink+price
   Object.assign(patch,recordInk(saved,payout,3,price?'Paid spin':'Free spin',price))
   patch.lastSpin={slot,name,item:item?.id,before:w.ink,cost:price,payout,after:patch.ink}
   store.save('island',{...saved,...patch})
   showPending(payout);change(patch)
   setSpin(true)
   const travel=1800+((360-slot*45-angle%360)%360)
   turn(angle+travel)
   const reduced=matchMedia('(prefers-reduced-motion: reduce)').matches
   sound.current??=effects()
   sound.current?.resume()
   sound.current?.play(reduced?'hop':'wheel',travel/45)
   timer.current=setTimeout(()=>{lock.current=false;showPending(0);setSpin(false)},reduced?120:3500)
  }catch{lock.current=false;tell('Reload your latest save before spinning.')}
 }
 return <div className="wheelGame">
 <div className="wheelInfo"><span>{free?'Free spin ready!':'Free spin at midnight'}</span><b><Drop/> {balance} Ink</b></div>
 <Dial angle={angle} moving={spinning} full={full}/>
 {error&&<p role="alert">{error}</p>}
 <button className="pill dark spinNow" onClick={spin} disabled={spinning||w.ink<price||!!error}>{spinning?'Spinning…':free?'Spin for free':'Spin for 50 Ink'}</button>
 <small>{!free&&w.ink<price?'Need '+(price-w.ink)+' more Ink. ':''}One free spin per day. Extra spins cost 50 Ink.</small>

 </div>
}
