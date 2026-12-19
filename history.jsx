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
export function InkHistory({w,open}){
 const [count,show]=useState(20)
 const rows=(w.inkHistory||[]).filter(r=>Array.isArray(r)&&Number.isFinite(r[0])&&r[1]>0&&typeof r[3]==='string')
 const date=t=>new Date(t).toLocaleDateString(undefined,{day:'numeric',month:'short',year:'numeric'})
 const today=date(Date.now())
 return <div className="wrap market inkLedger">
  <div className="shopTop"><button data-ink="yes" onClick={()=>navigation.path='/shop'}>← Ink Shop<Squiggle/></button>
  <button data-ink="yes" onClick={()=>open(7)}>Earn Ink <Icon kind="bolt"/><Squiggle/></button></div>
  <div className="shopTitle"><h1>Ink history<em>✳</em></h1><strong className="ledgerBalance"><Drop/>{w.ink} Ink left</strong></div>
  <p>Latest 200 rewards · Earnings only</p>
  {!rows.length?<div className="ledgerBlank"><Icon kind="star" size={66}/><h2>No Ink earned yet</h2>
   <p>New rewards will appear here as you play.</p><button className="pill dark" onClick={()=>open(7)}>Try a daily challenge →</button></div>:
  rows.slice(0,count).map(([stamp,amount,kind,label,fee],i)=>{
   const day=date(stamp)
   return <React.Fragment key={stamp+'-'+i}>
    {(!i||date(rows[i-1][0])!==day)&&<h3>{day===today?'Today':day}</h3>}
    <div className="inkEntry"><span style={{background:colors[kind]}}><Icon kind={art[kind]} size={27}/></span>
     <div><b>{label}</b><small>{kinds[kind]} · {new Date(stamp).toLocaleTimeString(undefined,{hour:'2-digit',minute:'2-digit'})}{fee?' · Entry fee '+fee+' Ink':''}</small></div>
     <strong>+{amount} Ink</strong></div>
   </React.Fragment>
  })}
  {count<rows.length&&<button className="pill" onClick={()=>show(count+20)}>Show older rewards ↓</button>}
 </div>
}
