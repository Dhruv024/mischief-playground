import React from 'react'
import {food,names} from './kitchen-game'

// Draw the same drinks on the order slip and at the serving station.
function Drink({berry}){
 const body=berry?'M30 19Q31 29 35 36L38 51Q40 57 50 57T62 51L65 36Q69 29 70 19Z':'M33 20V24Q27 27 28 35L29 48Q29 56 39 56H61Q71 56 71 48L72 34Q72 28 67 24V20Z'
 const juice=berry?'M34 25Q41 22 50 25T66 25Q65 30 62 36L59 50Q58 53 50 53T41 50L38 36Z':'M35 27Q42 30 51 27T68 29Q70 38 68 48Q68 53 61 53H39Q32 53 32 47L31 34Q31 29 35 27'
 return <g strokeWidth="2.5" transform={berry?undefined:'translate(-5 0)'}>
  {berry?<ellipse cx="50" cy="55" rx="14" ry="3" fill="#a7d8e7"/>:<path fill="none" strokeWidth="8" d="M69 29C89 25 84 49 70 46"/>}
  {!berry&&<path stroke="#caf6ff" strokeWidth="3.4" fill="none" d="M69 29C89 25 84 49 70 46"/>}
  <path d={body} fill="#e5faff"/>
  <path fill={berry?'#ff7297':'#b3e561'} stroke="none" d={juice}/>
  <path fill="none" d={berry?'M41 44l3 6q5 4 13 0l3-7':'M35 46q-1 5 6 5h18q6 0 6-4'} stroke={berry?'#ea446d':'#82c638'} strokeWidth="4"/>
  <g transform={berry?'':'translate(100 0) scale(-1 1)'}>
   <path d="M56 21L62 7L73 4" fill="none" strokeWidth="7"/>
   <path d="M56 21L62 7L73 4" fill="none" stroke="white" strokeWidth="3.6"/>
   <path d="M66 5.9l1 1m-6 3.8 1 1m-3 3 1 1" stroke={berry?'#ff4d67':'#00b6a1'} strokeWidth="2.2"/>
  </g>
  {berry?<g>
   <path fill="#fff6db" d="M31 20Q26 13 36 12Q34 7 45 7Q51 2 57 9Q68 7 69 17Q73 22 66 23Q62 24 60 21C58 33 52 29 52 22Q44 25 40 21Q34 25 31 20Z"/>
   <path fill="#ff495f" d="M28 12C21 4 32 1 36 6C42 2 47 8 39 16Q32 20 28 12Z"/>
   <path d="M31 4l4 1 4-3" stroke="#428740" strokeWidth="3"/>
   <path d="M30 9l1 1m6 0-1 1" stroke="#fff3ae" strokeWidth="1.6"/>
  </g>:<g>
   <path d="M55 17Q49 6 55 5Q62 4 63 16" fill="#48b77c"/>
   <circle cx="68" cy="12" r="10" fill="#96d438"/>
   <circle cx="68" cy="12" r="6.5" fill="#ecff98" stroke="#fcffe1" strokeWidth="1.4"/>
   <path d="M62 12h12m-9-5 6 10m-6 0 6-10" fill="none" stroke="#76b234" strokeWidth="1.5"/>
   <g fill="white" opacity=".78" stroke="#61ad73" strokeWidth="1.3">
    <rect x="36" y="22" width="9" height="9" rx="2" transform="rotate(18 40 26)"/>
    <rect x="52" y="23" width="10" height="9" rx="2" transform="rotate(-16 57 27)"/>
   </g>
  </g>}
  <path fill="#fff" d="M31 16Q49 18 69 16Q73 19 69 21Q51 23 31 21Q27 19 31 16Z"/>
  <path d={berry?'M35 27l2 6m2 4v1':'M34 32v6m0 4v1'} stroke="white" fill="none"/>
  <g fill="#21191c" stroke="none">
   <ellipse cx="43" cy="36" rx="2" ry="2.7"/>
   {berry?<ellipse cx="57" cy="36" rx="2" ry="2.7"/>:<path d="M55 34l5 2-5 2" fill="none" stroke="#21191c"/>}
  </g>
  <path d="M47 40q3 5 6 0" fill="none" strokeWidth="2.2"/>
  <path d="M40 40h2m16 0h2" stroke={berry?'#e03061':'#ff8f75'}/>
  <g className="bkFizz" fill="white" stroke="none"><circle cx="62" cy="31" r="1.5"/><circle cx="50" cy="32" r="1"/><circle cx="54" cy="47" r="1.2"/></g>
 </g>
}

export function Ingredient({id}){
 return <svg className="bkFood" viewBox="0 0 100 60" aria-hidden="true" stroke="#201a1d" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
 {id===1?<><path fill="#e99040" d="M6 25Q3 44 17 46Q51 52 85 46Q97 44 94 25Z"/><ellipse cx="50" cy="25" rx="44" ry="10" fill="#ffcd7d"/><path d="M17 25l10-2m10 4 4-1m23-1 11 1" stroke="#e19747"/></>:
 id===8?<><path fill="#ffb955" d="M5 45C4 6 39 6 52 6C79 7 93 20 95 45Q62 54 5 45Z"/><path d="M13 37Q16 23 29 19M37 16l4-1" fill="none" stroke="#ffe6ac" strokeWidth="5"/><path d="M37 26l2 3m17-13 4 1m6 11 4-2m7 9 1 2m-28-3-3-1M26 33l-3 3" stroke="#fffada" strokeWidth="3.5"/></>:
 id===2?<><path fill="#86d660" d="M6 32Q-2 18 19 19Q23 7 39 16Q51 1 62 15Q83 5 82 22Q102 20 92 36Q95 48 77 43Q66 58 52 41Q35 55 27 42Q10 54 6 32Z"/><path d="M17 31l10 2 7-6m12 7 6-10 8 6m11-4 5 6 7-1" fill="none" stroke="#418742"/></>:
 id===3?<><path fill="#e74039" d="M8 27V39C8 55 92 54 92 38V27Z"/><ellipse cx="50" cy="27" rx="42" ry="15" fill="#ff796b"/><path d="M25 22l11 4-10 4m47-7-10 4 9 4M48 19l2 4" fill="none" stroke="#ffedac" strokeWidth="4"/></>:
 id===4?<><path fill="#ffcf32" d="M4 26L41 11L95 24V32L72 36Q60 54 54 39L42 42L5 32Z"/><path d="M9 26l34 8 48-10" fill="none" stroke="#e38d18"/><path d="M30 24l12-5 9 2" stroke="#fff197" fill="none"/></>:
 id===5?<><path fill="#99503b" d="M6 30Q6 12 46 12T94 29Q102 49 52 47Q3 50 6 30Z"/><path d="M10 29q31 15 79 0M27 25l8-6m10 9 11-9m7 9 10-8" stroke="#5b3025" fill="none"/></>:
 id===6?<>{[29,61].map((x,i)=><g key={x} transform={'translate('+x+' '+(i?35:26)+') rotate(-15)'}><ellipse rx="24" ry="14" fill="#a7d955"/><path d="M-9 2l4-5m14 4-5-3" stroke="#f7fcaf" strokeWidth="5"/></g>)}</>:
 id===7?<><path d="M10 32C10 5 89 4 90 31C95 55 8 56 10 32ZM37 29Q46 39 63 29Q52 18 37 29Z" fill="#d18145" fillRule="evenodd"/><path d="M11 30C6 5 89 1 90 29Q87 41 79 34Q74 49 62 38Q56 45 49 39Q44 52 32 37Q20 43 19 34ZM36 25Q49 36 63 25Q52 17 36 25Z" fill="#ff8eb4" fillRule="evenodd"/><path d="M27 22l4-4m13-3 5 1m21 6 5 2m-52 3 3 1" stroke="#fff38d"/></>:
 <Drink berry={id===11}/>}
 </svg>
}
export function Burger({stack,face=false}){
 return <div className="bkBurger" aria-label={stack.map(n=>food[n]).join(', ')}>
 {stack.map((id,j)=><span key={j+'-'+id} style={{bottom:(j*(stack.length>6?9:11))+'%',transform:'rotate('+(j%2?2:-2)+'deg)'}}><Ingredient id={id}/>{face&&id===8&&<svg className="bkSmile" viewBox="0 0 100 60" fill="none" stroke="#201a1d" strokeLinecap="round" strokeWidth="4"><path d="M35 32v5m26-4 4 1-4 3m-16 0q5 7 10 0"/><path d="M29 39h3m36 0h3" stroke="#fa7362"/></svg>}</span>)}
 </div>
}
export function Friend({Pal,i,mood}){
 return <div className={'bkFriend '+mood} aria-label={names[i]}>
 <Pal i={i} w={120}/>
 {!i&&<svg className="bkHat" viewBox="0 0 100 76" fill="white" stroke="#201a1d" strokeWidth="4" strokeLinecap="round"><path d="M20 46C-10 42 1 5 28 18C32 -2 66 -3 73 18C96 7 107 42 80 47L78 68Q48 74 21 68Z"/><path d="M21 52Q48 57 79 52M42 51l-4-15m20 16 3-13" fill="none"/></svg>}
 {mood==='cross'&&<span className="bkTemper">!</span>}{mood==='happy'&&<span className="bkHeart">♥</span>}
 </div>
}
export function Bug(){
 return <svg viewBox="0 0 70 50" stroke="#211a1a" strokeWidth="3" strokeLinecap="round" fill="none">
 <path d="M21 19l-6-9-7 5m14 14L8 28l-4 6m19 0-5 9m26-24 5-8m-2 24 5 8M50 19Q68 -4 68 10M52 25q18-8 14 6"/>
 <ellipse cx="31" cy="26" rx="21" ry="12" fill="#ac6741"/><path d="M14 21l29 8"/>
 <circle cx="44" cy="20" r="8" fill="white"/><circle cx="51" cy="25" r="7" fill="white"/><path d="M46 20v1m7 4v1"/></svg>
}
export function Pan({hot,burn}){
 return <svg className="bkPan" viewBox="0 0 146 85" fill="none" stroke="#201a1d" strokeWidth="3.5" strokeLinejoin="round" strokeLinecap="round">
 <ellipse cx="61" cy="60" rx="42" ry="17" fill={hot?'#ff7842':'#e4b399'}/>
 <path d="M99 42L134 27Q144 26 141 37L101 55Z" fill="#d77c52"/>
 <path d="M10 38Q8 66 58 65T111 38" fill="#5d6272"/>
 <ellipse cx="60" cy="38" rx="51" ry="20" fill="#383640"/>
 <path d="M21 34q7-7 25-9" stroke="#867687"/>
 {hot&&!burn&&<path className="bkSteam" d="M37 24q-6-6 0-12T37 2m23 18q6-4 1-9m19 15q9-5 3-12t0-10"/>}
 {burn&&<path className="bkFire" fill="#ff613c" d="M33 38Q25 26 37 11L46 23Q58 11 52 2Q79 10 73 24L85 14Q102 46 67 49Q41 52 33 38Z"/>}
 {burn&&<path fill="#ffe260" d="M49 44L58 26L73 44Z"/>}
 </svg>
}
