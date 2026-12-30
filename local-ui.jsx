import {LocalWeather} from './weather-live'
import {desktopTip} from './game-menu'
import React,{useState,useEffect,useRef} from 'react'
import {getDraft,saveDraft,pathFor,palette} from './weird-draft'
import {hasSound,setSound,watchSound} from './sound'

export function Gear(){
 return <svg width="26" height="26" viewBox="0 0 32 32" stroke="currentColor" strokeWidth="2.3" fill="none" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
  <path d="M13 2.6l5.6-.3 1.1 3.8 2.4 1.2 3.4-1.5 3 4.3-2.3 3 .4 2.9 3.2 2.1-1.6 5-4-.2-2.1 2-1 3.9-5.2.7-1.8-3.4-2.9-.8-3.5 1.6-3.4-4 2-3.5-.8-2.7-3.2-2 1.1-5 4.1-.1 2.5-2.4Z"/>
  <path d="M11.1 15.7c.3-6.1 9.9-6.2 9.9.3s-10.2 6.3-9.9-.3Z"/>
 </svg>
}
function Cup(){
 return <svg className="wwCup" viewBox="0 0 150 134" fill="none" stroke="#141318" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
  <ellipse cx="78" cy="123" rx="50" ry="5" fill="#0002" stroke="none"/>
  <g transform="rotate(-7 73 77)">
   <path fill="#ffae22" d="M38 36H15Q12 74 53 76L48 65Q26 64 26 47H42M111 36H135Q138 74 97 76L103 65Q126 62 124 47H110"/>
   <path fill="#ffba30" d="M69 80h12v19l12 6v8H57v-8l12-6Z"/>
   <path fill="#ffdf4e" d="M33 29Q35 87 75 87Q115 87 117 29Z"/>
   <rect x="29" y="23" width="92" height="12" rx="6" fill="#ffed98"/>
   <path d="M47 44q1 13 7 17" stroke="white"/>
   <path d="M62 51v5m26-5v5" strokeWidth="6"/><path d="M67 63q8 11 16 0"/>
   <path d="M54 60h4m34 0h4" stroke="#f37953"/>
   <rect x="49" y="106" width="52" height="15" rx="5" fill="#ff865e"/>
  </g>
  <path d="M65 12 61 4M78 12l3-9M94 16l7-7M14 87v12m-6-6h12M126 83q1 12 12 13-11 1-12 13-2-12-12-13 10-1 12-13Z" strokeWidth="3" fill="#fff"/>
 </svg>
}
function Drawing({lines}){
 const xs=[],ys=[]
 for(const row of lines)for(let i=1;i<row.length;i+=2){xs.push(row[i]);ys.push(row[i+1])}
 const left=Math.min(...xs),top=Math.min(...ys),w=Math.max(...xs)-left,h=Math.max(...ys)-top
 const zoom=Math.min(2.5,296/(w+6),185/(h+6)),face=Math.max(.54,Math.min(1.32,Math.max(w,h)*zoom/194))
 return <svg className="wwDrawing" viewBox="0 0 400 270" aria-hidden="true" strokeLinecap="round" strokeLinejoin="round">
  <ellipse cx="200" cy="238" rx="86" ry="7" fill="#211a1817"/>
  <g className="wwWiggle">
   <g transform={'translate(200 133) scale('+zoom+') translate('+(-left-w/2)+' '+(-top-h/2)+')'} fill="none" strokeWidth="5.5">
    {lines.map((r,i)=><path d={pathFor(r)} stroke={palette[r[0]]} key={i}/>)}
   </g>
   <g transform={'translate(200 '+(133-7*face)+') scale('+face+')'} fill="#211a18">
    <g className="wwEyes">{[-1,1].map(i=><g key={i}><ellipse cx={i*23} rx="15" ry="18" stroke="#211a18" strokeWidth="4" fill="white"/><circle cx={i*21} r="10"/><circle cx={i*21+3} cy="-4" r="4" fill="white"/></g>)}</g>
    <path d="M-5 9Q0 5 5 9Q0 19-5 9ZM-16 21Q0 27 16 20Q13 39 0 39Q-13 39-16 21Z" stroke="white" strokeWidth="3" paintOrder="stroke"/>
    <path d="M-9 32Q0 27 9 32Q0 42-9 32Z" fill="#ff829c"/>
    <path d="M-39 18h8m62 0h8" stroke="#ff7c99" strokeWidth="7"/>
   </g>
  </g>
 </svg>
}
const papers=['#ffe486','#bce6ff','#ffc2ab','#c9edce','#e2ccff','#ffcee1']
export function LocalSettings(){
 const [on,update]=useState(hasSound)
 useEffect(()=>watchSound(update),[])
 return <div className="prefs">
  <div className="prefRow"><span className="prefMark" aria-hidden="true"><svg width="36" height="36" viewBox="0 0 44 44" fill="none" stroke="#17141c" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
  <path d="M5 16h7L23 7v29l-11-9H5Z" fill="#ffdf53"/>
  <path d={on?'M29 16q6 6 0 11m5-17q11 12 0 23':'M30 16l10 11m0-11L30 27'}/></svg></span>
  <div><strong>Website sound</strong><small>{on?'Music, games and sound effects':'All Mischief sounds are muted'}</small></div>
  <button className="prefSwitch" role="switch" aria-label="Website sound" aria-checked={on} onClick={()=>setSound(!on)}>{on?'On':'Off'}</button></div>
  <LocalWeather/>
  <div className="prefVersion">✦　Saved on this device　✦</div>
 </div>
}

export function visitBoard(tab){
 window.dispatchEvent(new CustomEvent('weird:board',{detail:tab}))
}

const weekLength=7*86400000
const offset=3*86400000+330*60000
function week(){return Math.floor((Date.now()+offset)/weekLength)}
const storageKey='mischief-playground:v1:weird'
function readBook(){
 try{
  const book=JSON.parse(localStorage.getItem(storageKey))
  if(book?.week===week()&&Array.isArray(book.entries))return book.entries
 }catch{}
 return []
}
export function LocalBoard(){
 const [tip,notify]=useState('')
 useEffect(()=>{
  if(!tip)return
  const timer=setTimeout(()=>notify(''),2200)
  return ()=>clearTimeout(timer)
 },[tip])
 const panel=useRef(null)
 const [tab,view]=useState(null),[name,rename]=useState(''),[items,set]=useState([]),[error,tell]=useState('')
 const [now,time]=useState(Date.now)
 const draft=getDraft()
 useEffect(()=>{
  function open(event){
   document.querySelector('dialog.launchPopup[open]')?.close()
   time(Date.now());tell('');set(readBook());rename(getDraft()?.name||'')
   view(event.detail==='enter'&&getDraft()?'enter':'top')
  }
  window.addEventListener('weird:board',open)
  return ()=>window.removeEventListener('weird:board',open)
 },[])
 useEffect(()=>{
  if(!tab)return
  const node=panel.current
  if(!node.open)node.showModal()
  const refresh=()=>{time(Date.now());set(readBook())}
  const timer=setInterval(refresh,15000)
  window.addEventListener('storage',refresh)
  return ()=>{clearInterval(timer);window.removeEventListener('storage',refresh)}
 },[tab])
 if(!tab)return tip?<aside role="status">{tip}</aside>:null
 const mins=Math.ceil((weekLength-(now+offset)%weekLength)/60000)
 function store(entries){
  try{localStorage.setItem(storageKey,JSON.stringify({week:week(),entries}));set(entries);tell('');return true}
  catch{tell('No room to save this doodle here. Check browser storage.');return false}
 }
 function add(e){
  e.preventDefault()
  const entries=readBook()
  if(!name.trim())return tell('Give your doodle a name first.')
  if(entries.length>=100)return tell('This week’s board is full.')
  if(store([...entries,{title:name.trim(),lines:draft.lines,liked:false}])){
   saveDraft(null);view('top');panel.current.scrollTop=0
  }
 }
 function heart(index){
  const entries=readBook()
  if(!entries[index])return set(entries)
  entries[index].liked=!entries[index].liked
  store(entries)
 }
 return <dialog ref={panel} className="localGallery" aria-label="Weird Week" onClose={()=>{view(null);desktopTip(notify)}}>
  <section className="ww wrap">
   <div className="wwLine"><span>Ends in {Math.floor(mins/60)}h {mins%60}m</span>
   <button className="pill" aria-label="Close leaderboard" onClick={()=>panel.current.close()}>Close ×</button></div>
   <div className="wwHero"><Cup/><div><span className="wwTag">ON THIS DEVICE</span>
   <h1>Weirdest doodles<span>!</span></h1>
   <p>Saved in this browser only. Heart a favourite to move it up. Resets Monday at midnight IST.</p></div>
   {draft&&<button className="pill dark" onClick={()=>view(tab==='enter'?'top':'enter')}>{tab==='enter'?'Top 100':'My saved doodle'}</button>}</div>
   {error&&<p className="wwMessage" role="alert">{error}</p>}
   {tab==='enter'&&draft?<div className="wwEntry"><form onSubmit={add}>
   <div className="wwPreview"><Drawing lines={draft.lines}/></div>
   <div><h2>Name your doodle</h2>
   <input required maxLength={32} aria-label="Drawing name" value={name} onChange={e=>{rename(e.target.value);saveDraft({...draft,name:e.target.value})}} placeholder="e.g. Spaghetti Steve"/>
   <button className="pill dark">Save on this device</button></div></form></div>:
   !items.length?<div className="wwEmpty"><Cup/><h2>No doodles yet</h2><p>Choose “Save &amp; enter” on the drawing pad to add one here.</p></div>:
   <div className="wwGallery">{items.map((item,index)=>({...item,index})).sort((a,b)=>Number(b.liked)-Number(a.liked)).map((item,i)=>
    <article key={item.index} className="wwCard" style={{'--paper':papers[i%papers.length]}}>
    <div className="wwPicture"><strong className="wwRank">#{i+1}</strong><Drawing lines={item.lines}/></div>
    <div className="wwBody"><h3>{item.title}</h3><button className="wwVote" aria-pressed={item.liked} onClick={()=>heart(item.index)}>{item.liked?'♥ Favourite':'♡ Favourite'}</button></div>
    </article>)}</div>}
  </section>
 </dialog>
}
