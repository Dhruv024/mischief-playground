import React,{useState,useEffect,useRef} from 'react'

const key='mischief.weather.v1'
const interval=15*60*1000
const automatic={auto:true,name:'local weather'}
let place=automatic,report={mode:'clear',speed:0,text:'Checking local weather…'}
try{
 const saved=JSON.parse(localStorage.getItem(key))
 if(saved?.off)place=null
 else if(saved?.device||(Number.isFinite(saved?.latitude)&&Number.isFinite(saved?.longitude)))place=saved
}catch{}
const subscribers=new Set()
function publish(mode,text,speed=0){
 report={mode,text,speed}
 subscribers.forEach(update=>update(report))
}
function useReport(){
 const [info,update]=useState(report)
 useEffect(()=>{subscribers.add(update);update(report);return ()=>subscribers.delete(update)},[])
 return info
}
let initial
function selectPlace(next,coords){
 initial=coords
 place=next
 try{if(next?.auto)localStorage.removeItem(key);else localStorage.setItem(key,JSON.stringify(next||{off:true}))}catch{}
 window.dispatchEvent(new Event('mischief-weather'))
}
export function condition(c){
 if(!Number.isFinite(c?.weather_code)||!Number.isFinite(c.wind_speed_10m))throw Error('Weather unavailable')
 const code=c.weather_code,windy=c.wind_speed_10m>=20
 if(c.snowfall>0||[71,73,75,77,85,86].includes(code))return 'snow'
 if(c.rain>0||c.showers>0||[51,53,55,56,57,61,63,65,66,67,80,81,82,95,96,99].includes(code))return windy?'rain-wind':'rain'
 return windy?'wind':'clear'
}
async function data(url,signal){
 const r=await fetch(url,{signal,credentials:'omit',referrerPolicy:'no-referrer',cache:'no-store'})
 if(!r.ok)throw Error('Weather unavailable')
 return r.json()
}
const locate=()=>new Promise((resolve,reject)=>{
 if(!navigator.geolocation){reject(Error('Location unavailable'));return}
 navigator.geolocation.getCurrentPosition(({coords})=>resolve(coords),reject,{timeout:10000,maximumAge:600000,enableHighAccuracy:false})
})
export function useLocalWeather(){
 const info=useReport()
 useEffect(()=>{
  let timer,request,next=0
  async function check(){
   clearTimeout(timer)
   if(!place||document.hidden)return
   if(next>Date.now()){timer=setTimeout(check,next-Date.now());return}
   request?.abort()
   const controller=request=new AbortController(),signal=controller.signal,p=place
   const limit=setTimeout(()=>controller.abort(),20000)
   try{
    let name=p.name,current
    if(p.auto&&location.protocol==='file:'){
     publish('clear','Choose a city for this offline copy.')
     next=Date.now()+interval
     return
    }
    if(p.auto){
     const result=await data('/api/local-weather',signal)
     if(signal.aborted)return
     if(result.unavailable){
      publish('clear','City unavailable. Choose a city instead.')
      next=Date.now()+interval
      return
     }
     name=result.city+' (auto)'
     current=result.current
    }else{
     const coords=p.device?(initial||await locate()):p
     initial=null
     if(signal.aborted)return
     const query=new URLSearchParams({latitude:coords.latitude.toFixed(2),longitude:coords.longitude.toFixed(2),
      current:'weather_code,wind_speed_10m,rain,showers,snowfall',wind_speed_unit:'kmh'})
     current=(await data('https://api.open-meteo.com/v1/forecast?'+query,signal)).current
    }
    if(signal.aborted)return
    const mode=condition(current)
    publish(mode,name+' · '+({clear:'Clear',snow:'Snow',rain:'Rain',wind:'Wind','rain-wind':'Rain + Wind'})[mode]+' · '+current.wind_speed_10m+' km/h',current.wind_speed_10m)
    next=Date.now()+interval
   }catch(err){
    if(request!==controller)return
    const denied=err.code===1
    publish('clear',denied?'Location blocked. Search for a city.':'Weather unavailable. Try again or choose a city.')
    next=Date.now()+(denied?interval:300000)
   }finally{
    clearTimeout(limit)
    if(request===controller){
     request=null
     if(place&&!document.hidden)timer=setTimeout(check,Math.max(100,next-Date.now()))
    }
   }
  }
  function start(){
   clearTimeout(timer);request?.abort();request=null;next=0
   publish('clear',place?'Checking '+place.name+'…':'Weather is off')
   check()
  }
  function resume(){if(!request)check()}
  window.addEventListener('mischief-weather',start)
  document.addEventListener('visibilitychange',resume)
  window.addEventListener('online',start)
  navigator.connection?.addEventListener?.('change',resume)
  start()
  return ()=>{request?.abort();request=null;clearTimeout(timer);window.removeEventListener('mischief-weather',start);window.removeEventListener('online',start);navigator.connection?.removeEventListener?.('change',resume);document.removeEventListener('visibilitychange',resume)}
 },[])
 return info
}

export function LocalWeather({preview=false,onLive}){
 const modal=useRef(),controller=useRef(),serial=useRef(0)
 const [search,type]=useState(''),[cities,list]=useState([]),[message,tell]=useState('')
 const info=useReport()
 function cancel(){serial.current++;controller.current?.abort();tell('');list([])}
 useEffect(()=>()=>{serial.current++;controller.current?.abort()},[])
 function apply(choice,coords){
  cancel();selectPlace(choice,coords);onLive?.();type('')
 }
 async function find(e){
  e.preventDefault();cancel()
  const id=serial.current,text=search.trim()
  if(text.length<2){tell('Type at least two letters.');return}
  const ctrl=controller.current=new AbortController(),timer=setTimeout(()=>ctrl.abort(),10000)
  tell('Looking for your city…')
  try{
   const res=await data('https://geocoding-api.open-meteo.com/v1/search?count=5&language=en&name='+encodeURIComponent(text),ctrl.signal)
   if(id!==serial.current)return
   const places=(res.results||[]).filter(p=>Number.isFinite(p.latitude)&&Number.isFinite(p.longitude))
   list(places);tell(places.length?'Choose a match':'No matches. Try a nearby city.')
  }catch{if(id===serial.current)tell('Search unavailable. Check your connection and retry.')}
  finally{clearTimeout(timer)}
 }
 async function gps(){
  cancel();const id=serial.current
  tell('Finding your local weather…')
  try{
   const coords=await locate()
   if(id===serial.current)apply({name:'Nearby',device:true},coords)
  }catch{if(id===serial.current)tell('Location unavailable. Search for your city instead.')}
 }
 const open=()=>modal.current.showModal()
 return <>
 {preview?<button data-wx="live" onClick={open} aria-haspopup="dialog"><svg viewBox="0 0 24 24" fill="#9edfff" stroke="#211a24" strokeWidth="2"><path d="M12 22S4 15 4 9a8 8 0 1 1 16 0q0 6-8 13Z"/><circle cx="12" cy="9" r="3" fill="white"/></svg>Local</button>:
 <div className="prefRow"><span className="prefMark" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 42 42" stroke="#211a24" strokeWidth="2.4"><circle cx="15" cy="15" r="10" fill="#ffda47"/><path d="M9 34C-2 33 2 19 11 22C12 9 31 10 31 22C41 18 44 35 31 34Z" fill="#b9e4ff"/></svg></span><div><strong>Local weather</strong><small>{info.text}</small></div><button className="prefButton" type="button" onClick={open}>{place?'Edit':'Set up'}</button></div>}
 <dialog ref={modal} className="wxLocal" data-no-lens="" aria-label="Local weather" onClose={cancel} onKeyDown={e=>e.stopPropagation()}>
 <div className="wxForm">
 <button className="wxX" aria-label="Close weather" onClick={()=>modal.current.close()}>×</button>
 <h2>Local weather</h2>
 <p aria-live="polite">{info.text}</p>
 <button type="button" className="wxHere" onClick={()=>apply(automatic)}>{place?.auto?'Refresh auto weather':'Auto-detect by IP'}</button>
 <button type="button" style={{marginTop:10}} onClick={gps}>Use device location</button>
 <form onSubmit={find}><input type="search" placeholder="Or enter a city" aria-label="City name" value={search} onChange={e=>{cancel();type(e.target.value)}} maxLength={72}/><button>Find</button></form>
 <div role="status">{message}</div>
 {cities.map(p=><button className="wxCity" key={p.id} onClick={()=>apply({name:p.name,latitude:p.latitude,longitude:p.longitude})}>{[p.name,p.admin1,p.country].filter(Boolean).join(', ')}</button>)}
 {place&&<div className="wxChoice">{!place.auto&&<button onClick={()=>apply(place)}>Refresh</button>}<button onClick={()=>apply(null)}>Turn off</button></div>}
 <small>Updates every 15 min. Auto uses your approximate IP city. VPNs can change it. Weather and city search by <a href="https://open-meteo.com/" target="_blank" rel="noopener noreferrer">Open-Meteo</a>. City names by GeoNames.</small>
 </div></dialog>
 </>
}
