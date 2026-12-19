import React,{useState,useRef,useEffect} from 'react'
import {Sample,index,starters,tiers,categories} from './catalog'
import {Figure} from './avatar'
import {Blob} from './pet'
import {Squiggle} from './island'
import {DoodleIcon as Icon} from './doodle-crew-footer'

const tint=['#ffe798','#c6efd8','#bce5ff','#e5d8ff','#ffc69a','#ffbfd5']
const slotOrder=['hat','eyes','neck','top','wrist','bottom','shoe','back','aura','ink']
const signature=o=>JSON.stringify([o.base,slotOrder.map(k=>o.look[k])])
export function Hanger(){
 return <svg width="28" height="26" viewBox="0 0 40 36" stroke="currentColor" fill="none" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M14 10C12 1 28 0 25 10Q24 13 20 14V17"/><path fill="#ffba53" d="M20 16L37 27Q40 31 34 31H6Q0 31 4 27Z"/><path d="M12 27h16"/></svg>
}
function Model({pet,kind,item,pose='idle'}){
 return pet?<div className={'figure '+pose}><Blob kind={kind} look={item.look}/></div>:<Figure pose={pose} value={item.base} look={item.look}/>
}
export function Wardrobe({w,av,change,saveAvatar,home,shopPage,petFirst}){
 const [pet,setPet]=useState(petFirst),[pose,setPose]=useState('idle'),[favs,setFavs]=useState(false)
 const [cat,filter]=useState(-1),[q,search]=useState(''),[rarity,rank]=useState(-1)
 const [msg,notify]=useState(''),[name,type]=useState(''),[modal,ask]=useState(null)
 const model=useRef(),dialog=useRef(),timer=useRef()
 const saved=w.favourites||{avatar:[],pet:[]}
 const key=pet?'pet':'avatar',field=key+'Look'
 const active={base:pet?null:av,look:w[field]||{}}
 const [drafts,edit]=useState({})
 const item=drafts[key]||active,look=item.look
 const list=saved[key]||[],dirty=signature(item)!==signature(active)
 const inventory=[...w.closet.map(id=>index[id]),...starters]
 const pieces=inventory.filter(x=>(cat===-1||cat===x.k)&&(rarity===-1||x.rank===rarity)&&(x.name+' '+categories[x.k]).toLowerCase().includes(q.trim().toLowerCase()))
 const worn=slotOrder.map(k=>index[look[k]]).filter(Boolean)
 function say(s){notify(s);clearTimeout(timer.current);timer.current=setTimeout(()=>notify(''),2300)}
 useEffect(()=>()=>clearTimeout(timer.current),[])
 useEffect(()=>{if(modal)dialog.current.showModal()},[modal])
 function draft(next){edit(prev=>({...prev,[key]:next}));notify('')}
 function toggle(x){const copy={...look};if(copy[x.slot]===x.id)delete copy[x.slot];else copy[x.slot]=x.id;draft({...item,look:copy})}
 function shuffle(){
  const next={}
  for(const slot of slotOrder){
   const pool=inventory.filter(x=>x.slot===slot)
   if(pool.length&&(['top','bottom','shoe'].includes(slot)||Math.random()>.48))next[slot]=pool[Math.floor(Math.random()*pool.length)].id
  }
  draft({...item,look:next})
 }
 function wear(next){
  change({[field]:next.look});if(!pet)saveAvatar(next.base)
  draft(next);say('Outfit on!');setPose('wave')
 }
 function request(action,entry){type(entry?.name||'');ask({action,entry})}
 function submit(e){
  e.preventDefault()
  const {action,entry}=modal
  let next
  if(action==='Delete')next=list.filter(x=>x.id!==entry.id)
  else if(action==='Update')next=list.map(x=>x.id===entry.id?{...x,look:item.look,base:item.base}:x)
  else if(action==='Rename')next=list.map(x=>x.id===entry.id?{...x,name:name.trim()}:x)
  else next=[{id:Date.now(),name:name.trim(),base:item.base,look:item.look},...list]
  change({favourites:{...saved,[key]:next}})
  ask(null);say(action==='Delete'?'Favourite removed':'Favourite saved!');setFavs(true)
 }
 const duplicate=list.some(x=>x.id!==modal?.entry?.id&&x.name.toLowerCase()===name.trim().toLowerCase())
 async function download(){
  const svg=model.current.querySelector('svg'),copy=svg.cloneNode(true)
  const nodes=[...svg.querySelectorAll('*')]
  copy.querySelectorAll('*').forEach((node,i)=>{
   const css=getComputedStyle(nodes[i])
   for(const prop of ['stroke','stroke-width','stroke-linejoin','stroke-linecap','fill','opacity','display','font-size','font-weight'])node.style.setProperty(prop,css.getPropertyValue(prop))
  })
  copy.setAttribute('viewBox','-20 -25 240 288')
  copy.setAttribute('width','1200');copy.setAttribute('height','1440')
  const src=URL.createObjectURL(new window.Blob([new XMLSerializer().serializeToString(copy)],{type:'image/svg+xml'}))
  try{
   const img=new Image();img.src=src;await img.decode()
   const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=1440
   canvas.getContext('2d').drawImage(img,0,0)
   const link=document.createElement('a');link.download='Mischief-'+key+'.png';link.href=canvas.toDataURL();link.click()
  }catch{say('Couldn’t export this outfit.')}finally{URL.revokeObjectURL(src)}
 }
 function reset(){filter(-1);rank(-1);search('')}
 return <div className="market wardrobe wrap">
 <div className="shopTop"><button data-ink="yes" onClick={home}>← Playground<Squiggle/></button><button data-ink="yes" onClick={download}>Save PNG ↓<Squiggle/></button><button data-ink="yes" onClick={()=>shopPage(pet)}>Ink Shop <Icon kind="bolt"/><Squiggle/></button></div>
 <div className="shopTitle"><h1>Wardrobe<em>✳</em></h1><div className="shelfSwitch">
 <button aria-pressed={!favs} onClick={()=>setFavs(false)}>Items ({inventory.length})</button>
 <button aria-pressed={favs} onClick={()=>setFavs(true)}><Icon kind="heart"/> Favourites ({list.length})</button></div></div>
 <div className="shopLayout">
 <section className="fitting">
 <div className="dress" style={{backgroundColor:pet?'#c4ecdf':'#ffe89c'}}>
 <div className="shelfSwitch">{['Avatar','Pet'].map((x,i)=><button key={x} aria-pressed={pet===!!i} onClick={()=>{setPet(!!i);notify('')}}>{x}</button>)}</div>
 <button ref={model} className="shopModel" aria-label="Change pose" onClick={()=>setPose(pose==='idle'?'wave':pose==='wave'?'jump':'idle')}><Model pet={pet} kind={w.pet} item={item} pose={pose}/></button>
 <div className="poseRow">{['idle','wave','jump'].map(x=><button key={x} aria-pressed={pose===x} onClick={()=>setPose(x)}>{x}</button>)}</div>
 </div>
 <div className="wardActions">
 <div className="wardTools"><button onClick={shuffle}>Shuffle ↻</button><button onClick={()=>draft({...item,look:{}})}>Clear</button><button onClick={()=>draft(active)}>Reset</button></div>
 <div className="wardStatus" role="status">{msg||(dirty?'Trying on':'Wearing now')}</div>
 <button className="pill dark wearLook" disabled={!dirty} onClick={()=>wear(item)}>Wear outfit</button>
 <button className="pill saveLook" onClick={()=>request('Save')}><Icon kind="heart"/>Save favourite</button>
 </div></section>
 <section className="store">
 {favs?<><div className="lookHeading"><h2>{pet?'Pet':'Avatar'} outfits</h2><small>Tap a look to preview it.</small></div>
 {!list.length?<div className="noLooks"><Hanger/><p>Your first look is waiting for a name.</p><button className="pill" onClick={()=>request('Save')}>Save this outfit</button></div>:<div className="lookGrid">
 {list.map((f,i)=><div className="lookCard" key={f.id}>
 <button className="miniLook" aria-label={'Preview '+f.name} onClick={()=>draft(f)} style={{background:tint[i%6]}}><Model pet={pet} kind={w.pet} item={f}/></button>
 <strong>{f.name}</strong>
 <button className="pill wearSaved" disabled={signature(active)===signature(f)} onClick={()=>wear(f)}>{signature(active)===signature(f)?'Wearing ✓':'Wear now'}</button>
 <div className="manage">{['Rename','Update','Delete'].map(a=><button key={a} onClick={()=>request(a,f)}>{a}</button>)}</div></div>)}</div>}</>:
 <>
 <div className="worn"><b><Hanger/> On {pet?w.name:'your avatar'}</b>
 {worn.length?worn.map(x=><button key={x.id} onClick={()=>toggle(x)} aria-label={'Remove '+x.name}>{x.name} ×</button>):<small>Base outfit · Choose a piece below.</small>}</div>
 <div className="departments">{['All',...categories].map((x,i)=><button key={x} aria-pressed={cat===i-1} onClick={()=>filter(i-1)}>{x}</button>)}</div>
 <div className="filters"><input type="search" placeholder="Search your wardrobe…" aria-label="Search wardrobe" value={q} onChange={e=>search(e.target.value)}/><select aria-label="Rarity" value={rarity} onChange={e=>rank(+e.target.value)}>{['All rarities',...tiers,'Starter'].map((x,i)=><option value={i-1} key={x}>{x}</option>)}</select></div>
 <div className="resultCount"><strong>{pieces.length} pieces</strong><button onClick={reset}>Clear filters</button></div>
 <div className="shelves">{pieces.map(x=><button key={x.id} className="product" aria-pressed={look[x.slot]===x.id} onClick={()=>toggle(x)}>
 <div style={{background:x.rank===6?tint[x.k%6]:tint[x.rank]}}><small>{tiers[x.rank]||'Starter'}</small><Sample it={x}/></div>
 <strong>{x.name}</strong><span>{look[x.slot]===x.id?'Remove ×':categories[x.k]}</span></button>)}</div>
 {!pieces.length&&<div className="noLooks"><p>No matching pieces yet.</p><button className="pill" onClick={()=>shopPage(pet)}>Browse Ink Shop →</button></div>}
 </>}
 </section></div>
 {modal&&<dialog ref={dialog} onCancel={()=>ask(null)} className="wardDialog"><article>
 <h2>{modal.action} favourite</h2>
 <div className="swatch"><Model pet={pet} kind={w.pet} item={['Save','Update'].includes(modal.action)?item:modal.entry}/></div>
 <form onSubmit={submit}>
 {['Update','Delete'].includes(modal.action)?<p>{modal.action==='Delete'?'Delete “'+name+'”? You keep every item.':'Replace “'+name+'” with this outfit?'}</p>:<><input autoFocus aria-label="Outfit name" required placeholder="Name your outfit" maxLength={26} value={name} onChange={e=>type(e.target.value)}/>{duplicate&&<small>That name is taken.</small>}</>}
 <div className="row"><button type="button" onClick={()=>ask(null)}>Cancel</button><button className="pill dark" disabled={['Save','Rename'].includes(modal.action)&&(!name.trim()||duplicate)}>{modal.action}</button></div>
 </form></article></dialog>}
 </div>
}
