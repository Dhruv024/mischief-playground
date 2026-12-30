import {navigation} from './navigation'
import React,{useState} from 'react'
import {Drop,Squiggle} from './island'
import {DoodleIcon as Icon} from './doodle-crew-footer'

export function LedgerIcon(){
 return <svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M3 10a9 9 0 1 1 1 7M2 5l1 6 6-2M12 6v7l4 2"/></svg>
}
const kinds=['Games','Daily challenges','Island','Lucky spin','Stickers']
const art=['bolt','star','plane','spiral','heart']
const colors=['#ffea94','#aedfff','#b8f0cc','#e2ceff','#ffb9bf']
export function InkHistory({w,open,archive}){
 const [count,show]=useState(20),[filter,select]=useState('All')
 const [older,setOlder]=useState([]),[failed,setFailed]=useState(false)
 const owner=archive.owner
 React.useEffect(()=>{
  let active=true
  if(owner)ledgerStore(owner).then(list=>{if(active)setOlder(list.reverse())}).catch(()=>{if(active)setFailed(true)})
  return()=>{active=false}
 },[owner])
 const entries=React.useMemo(()=>{
  const recent=Array.isArray(w.inkHistory)?w.inkHistory.filter(valid):[]
  const seen=new Set(recent.map(rowKey))
  const all=[...recent,...older.filter(r=>valid(r)&&!seen.has(rowKey(r)))]
  return all.sort((a,b)=>b[0]-a[0]).flatMap(([stamp,amount,kind,label,fee])=>{
   const rows=amount?[[stamp,amount,kind,label]]:[]
   // Older paid spins already saved the gross prize and fee in one receipt.
   if(kind===3&&Number.isFinite(fee)&&fee>0)rows.push([stamp,-fee,3,'Spin entry fee'])
   return rows
  })
 },[w.inkHistory,older])
 const rows=entries.filter(r=>filter==='All'||(filter==='Earned'?r[1]>0:r[1]<0))
 const date=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})
 const today=date(Date.now())
 return <div className="wrap market inkLedger">
  <div className="shopTop"><button data-ink="yes" onClick={()=>navigation.path='/shop'}>← Ink Shop<Squiggle/></button>
  <button data-ink="yes" onClick={()=>open(7)}>Earn Ink <Icon kind="bolt"/><Squiggle/></button></div>
  <div className="shopTitle"><h1>Ink history</h1><strong className="ledgerBalance"><Drop/>{w.ink} Ink left</strong></div>
  <div className="ledgerTabs" role="group" aria-label="Filter Ink history">
   {['All','Earned','Spent'].map(key=><button key={key} aria-pressed={filter===key} onClick={()=>{select(key);show(20)}}>{key}</button>)}
  </div>
  {(failed||archive.failed)?<p className="ledgerNote" role="status">Device archive unavailable. Showing recent activity.</p>:
   owner&&older.length>=200&&<p className="ledgerNote">Older transactions are kept on this device.</p>}
  {!rows.length?<div className="ledgerBlank"><Icon kind="star" size={66}/><h2>{filter==='Spent'?'No Ink spent yet':filter==='Earned'?'No Ink earned yet':'No Ink activity yet'}</h2>
   <p>Rewards, purchases and spin fees will show up here.</p>
   {filter==='Spent'?<button className="pill dark" onClick={()=>navigation.path='/shop'}>Visit Ink Shop →</button>:<button className="pill dark" onClick={()=>open(7)}>Try a daily challenge →</button>}</div>:
  rows.slice(0,count).map(([stamp,amount,kind,label],i)=>{
   const day=date(stamp)
   return <React.Fragment key={stamp+'-'+i}>
    {(!i||date(rows[i-1][0])!==day)&&<h3>{day===today?'Today':day}</h3>}
    <div className="inkEntry"><span style={{background:colors[kind]}}><Icon kind={art[kind]||'star'} size={27}/></span>
     <div><b>{label}</b><small>{kinds[kind]||'Reward'} · {new Date(stamp).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}</small></div>
     <strong className={amount<0?'spent':'earned'}>{amount<0?'−':'+'}{Math.abs(amount)} Ink</strong></div>
   </React.Fragment>
  })}
  {count<rows.length&&<button className="pill" onClick={()=>show(count+20)}>Show older activity ↓</button>}
 </div>
}
kinds[6]='Ink Shop';kinds[7]='Pet room'
kinds[8]='Mystery delivery';art[8]='plane';colors[8]='#fff0a9'
art[6]='sparkle';art[7]='heart'
colors[6]='#ffd1af';colors[7]='#d9c7ff'

const valid=r=>Array.isArray(r)&&Number.isFinite(r[0])&&Number.isFinite(r[1])&&typeof r[3]==='string'
const rowKey=r=>JSON.stringify(r.slice(0,5))
// The shared save has a 200-event window. Keep earlier events on this device
// separately, so a long history never increases the size of a player save.
function ledgerStore(owner,rows){
 return new Promise((resolve,reject)=>{
  const request=indexedDB.open('mischief-ink-archive',1)
  request.onupgradeneeded=()=>request.result.createObjectStore('events')
  request.onerror=()=>reject(request.error)
  request.onsuccess=()=>{
   const db=request.result
   const tx=db.transaction('events',rows?'readwrite':'readonly')
   const events=tx.objectStore('events')
   let read
   if(rows){
    for(const row of rows)if(valid(row))events.put(row,[owner,row[0],rowKey(row)])
   }else read=events.getAll(IDBKeyRange.bound([owner],[owner,[]]))
   tx.oncomplete=()=>resolve(read?.result||[])
   tx.onabort=()=>reject(tx.error)
   db.close()
  }
 })
}
export function useInkArchive(history,owner){
 const previous=React.useRef()
 const [failed,setFailed]=useState(false)
 React.useEffect(()=>{
  if(!owner||!Array.isArray(history)||!history.length)return
  const before=previous.current
  previous.current=history
  // Immutable prepends preserve the previous row object until a reload.
  const offset=before?history.indexOf(before[0]):-1
  const added=offset<0?history:history.slice(0,offset)
  if(added.length)ledgerStore(owner,added).catch(()=>{previous.current=null;setFailed(true)})
 },[history,owner])
 return {owner,failed}
}
