import React,{useEffect,useState,useRef} from 'react'
export function announceResult(ok){
 window.dispatchEvent(new CustomEvent('game-result',{detail:ok}))
}
export function ResultBanner(){
 const [result,set]=useState(null),timer=useRef()
 useEffect(()=>{
  function show(e){
   clearTimeout(timer.current)
   set({ok:e.detail,id:performance.now()})
   timer.current=setTimeout(()=>set(null),1800)
  }
  window.addEventListener('game-result',show)
  return ()=>{window.removeEventListener('game-result',show);clearTimeout(timer.current)}
 },[])
 if(!result)return null
 return <div className="resultBanner" role="status" key={result.id}>
  <span className={result.ok?'resultGood':'resultBad'}>{result.ok?'Amazing!':'Try again!'}</span>
 </div>
}
