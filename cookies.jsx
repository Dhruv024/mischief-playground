import {useGameTime} from './game-menu'
import {announceResult} from './result-banner'
import {packAvailable} from './economy'
import React from 'react'
import {DEFAULT_CREW as crew,DoodleIcon} from './doodle-crew-footer'
export function Cookie({i,size=27}){
 if(i)return <DoodleIcon kind={i===1?'star':'heart'} size={size}/>
 return <svg width={size} height={size} viewBox="0 0 40 40" stroke="#111" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
 <path fill="#fcb65f" d="M4 25H36Q37 35 30 35H10Q3 35 4 25Z"/>
 <rect x="3" y="21" width="34" height="7" rx="3.5" fill="#975139"/>
 <path fill="#ffda39" d="M4 19H36L27 26 20 21H4Z"/>
 <path fill="#95dd67" d="M5 15H35Q42 22 32 21Q28 18 23 21T13 21Q0 24 5 15Z"/>
 <path fill="#ffbf65" d="M3 16C4 1 35 1 37 16Z"/><path d="M12 11l2 -1m5 -1h1m6 2 2 1" strokeWidth="1.6"/>
 </svg>
}
const names=['Burger','Star','Heart']
const games=['Burger Dash','Quick Spark','Heart Pairs']
const rules=['Catch 10 burgers in 12 seconds. Skip the decoy!','Tap green within 425 ms three times in a row.','Match all 6 pairs in 25 seconds.']
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
function Bake({i,end}){
 const playTime=useGameTime()
 const [count,set]=React.useState(0),[left,time]=React.useState(i===0?12:25),[green,light]=React.useState(false)
 const [deck]=React.useState(()=>shuffle([0,1,2,3,4,5,0,1,2,3,4,5]))
 const [flips,flip]=React.useState([]),[pairs,keep]=React.useState([]),[spot,place]=React.useState(()=>Math.floor(Math.random()*12))
 const start=React.useRef(playTime.now()),go=React.useRef(0)
 React.useEffect(()=>{
   if(i===1){
    const id=playTime.after(()=>{go.current=playTime.now();light(true)},950+Math.random()*1750)
    return()=>playTime.cancel(id)
   }
   const id=setInterval(()=>{const v=(i===0?12:25)-(playTime.now()-start.current)/1000;if(v<=0)end(false,'Time’s up!');else time(Math.ceil(v))},80)
   return()=>clearInterval(id)
 },[count])
 React.useEffect(()=>{
   if(flips.length!==2)return
   const id=playTime.after(()=>flip([]),520)
   return()=>playTime.cancel(id)
 },[flips])
 function tap(j){
   if(i!==1&&playTime.now()-start.current>=(i===0?12000:25000))return end(false,'Time’s up!')
   if(i===0){
     if(j!==spot)return end(false,'That was a flame!')
     if(count===9)return end(true)
     place((spot+1+Math.floor(Math.random()*11))%12);set(count+1)
   }else if(i===1){
     if(!green)return end(false,'Too soon!')
     const ms=Math.round(playTime.now()-go.current)
     if(ms>425)return end(false,ms+' ms · Try for 425 or less.')
     if(count===2)return end(true)
     light(false);set(count+1)
   }else{
     if(pairs.includes(j)||flips.includes(j)||flips.length===2)return
     const a=flips[0]
     if(a!==undefined&&deck[a]===deck[j]){
       if(pairs.length===10)return end(true)
       keep([...pairs,a,j]);flip([]);set(count+1)
     }else flip([...flips,j])
   }
 }
 return <><strong>{count} / {[10,3,6][i]} {i!==1&&' · '+left+'s'}</strong>
 {i===1?<button className="sparkPad" style={{background:green?'#99ec9f':'#ffccc3'}} onClick={()=>tap(0)}>{green?'Tap!':'Wait…'}</button>:
 <div className="bakeGrid">{deck.map((n,j)=>{
 const seen=pairs.includes(j)||flips.includes(j),fire=j===(spot+5)%12
 return <button key={j} disabled={i===0&&j!==spot&&!fire} aria-label={i===0?j===spot?'Catch burger':fire?'Flame':'Empty':'Card '+(j+1)} onClick={()=>tap(j)} style={{background:pairs.includes(j)?'#ccf8bf':seen?'#fff':i===2?'#ffe08a':'#fff8ed'}}>
 {i===0?j===spot?<Cookie i={0} size={45}/>:fire?<DoodleIcon kind="flame" size={37}/>:null:seen?<DoodleIcon kind={['star','heart','flame','plane','bolt','sandwich'][n]} size={37}/>: '?'}</button>
 })}</div>}</>
}
export function Jar({w,day,change,open,award}){
 const [game,pick]=React.useState(null),[result,show]=React.useState(null)
 const total=12+(day*7)%11
 const limits=names.map((_,i)=>Math.floor(total/3)+Number((i+day)%3<total%3))
 const earned=w.cookieDay===day?w.earned:[0,0,0]
 const prize=i=>Math.min(2,Math.max(0,limits[i]-earned[i]))
 function end(ok,why){announceResult(ok);
   if(result)return
   if(!ok)return show({why})
   const qty=prize(game),cookies=w.cookies.slice(),next=earned.slice()
   cookies[game]+=qty;next[game]+=qty
   const pack=earned[game]===0&&packAvailable(w)
   change({cookies,cookieDay:day,earned:next,cookieHouses:[],packs:(w.packs||0)+Number(pack)})
   if(next.every(n=>n>0))award?.()
   show({ok,why:'+'+qty+' '+names[game]+(qty===1?' cookie!':' cookies!')+(pack?' + 1 sticker pack!':'')})
 }
 if(game!==null)return <div className="jar"><button onClick={()=>{pick(null);show(null)}}>← Cookie jar</button>
 <h3>{games[game]}</h3><p>{rules[game]}</p>
 {result?<><strong>{result.why}</strong><div className="row">{prize(game)>0&&<button className="pill" onClick={()=>show(null)}>{result.ok?'Play again':'Retry'}</button>}<button className="pill dark" onClick={()=>open(16)}>My Pet</button></div></>:<Bake i={game} end={end}/>}</div>
 return <div className="jar"><strong>{earned.reduce((a,b)=>a+b,0)} / {total} cookies earned today</strong>
 <p>Win up to two cookies per round. Each game’s first win today also earns a pack until your set is full.</p>
 {names.map((name,i)=><div className="recipe" key={name}>
 <div><Cookie i={i}/><b>{name} × {w.cookies[i]}</b><small>{earned[i]}/{limits[i]} today</small></div>
 <span>{['Feed','Play','Nap'][i]} · {rules[i]}</span>
 <button disabled={!prize(i)} onClick={()=>pick(i)}>{games[i]} · {prize(i)?'+'+prize(i)+' cookies →':'Done ✓'}</button></div>)}
 <small>Daily limits reset at local midnight.</small>
 <div className="row"><button className="pill dark" onClick={()=>open(16)}>Back to My Pet</button></div></div>
}
