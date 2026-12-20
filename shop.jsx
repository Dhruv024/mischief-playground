import {recordInk} from './economy'
import {navigation} from './navigation'
import {LedgerIcon} from './history'
import React,{useState,useEffect,useRef} from 'react'
import {catalog,index,tiers,categories,Sample} from './catalog'
import {Figure} from './avatar'
import {Blob} from './pet'
import {Drop,Squiggle} from './island'
import {DoodleIcon as Icon} from './doodle-crew-footer'
const bg=['#ffeb9c','#c9efd7','#bde5ff','#e3d5ff','#ffc89e','#ffbbcc']
const pick=[0,11,22,33,44,55,66,77,88,95,2,14]
const featured=[...new Set([...pick.map(i=>catalog[i]),...catalog])]
export function Shop({wardrobe,w,av,change,home,petFirst,open}){
 const [pet,animal]=useState(petFirst),[id,select]=useState(()=>Object.values(w[petFirst?'petLook':'avatarLook']).find(v=>w.closet.includes(v))||'0-0'),[cat,filter]=useState(-1),[rank,rarity]=useState(-1),[query,search]=useState(''),[owned,collection]=useState(false),[sort,order]=useState('Picks'),[pose,move]=useState('idle'),[receipt,notify]=useState(''),[limit,more]=useState(24)
 const timer=useRef()
 useEffect(()=>()=>clearTimeout(timer.current),[])
 const all=featured.filter(x=>(cat===-1||x.k===cat)&&(rank===-1||x.rank===rank)&&(!owned||w.closet.includes(x.id))&&(x.name+' '+categories[x.k]).toLowerCase().includes(query.trim().toLowerCase()))
 if(sort!=='Picks')all.sort((a,b)=>sort==='Low price'?a.price-b.price:b.price-a.price)
 const item=index[id],key=pet?'petLook':'avatarLook',look=w[key]||{},has=w.closet.includes(id),wearing=item&&look[item.slot]===id
 const preview=item?{...look,[item.slot]:id}:look
 function choose(v){notify('');select(v)}
 function update(fn,v){fn(v);more(24);choose('')}
 function reset(){filter(-1);rarity(-1);search('');collection(false);order('Picks');more(24);choose('')}
 function apply(){
  if(!item||(!has&&item.price>w.ink))return
  const next={...look}
  if(wearing)delete next[item.slot];else next[item.slot]=id
  change({[key]:next,...(has?{}:{ink:w.ink-item.price,...recordInk(w,-item.price,6,item.name),closet:[...w.closet,id]})})
  notify(wearing?'Removed':has?'Equipped':'Yours! Both can wear it.')
  clearTimeout(timer.current);timer.current=setTimeout(()=>notify(''),2400)
  if(wearing)select('')
 }
 const label=pet?w.name:'Avatar'
 return <div className="market wrap">
 <div className="shopTop"><button data-ink="yes" onClick={home}>← Playground<Squiggle/></button>
 <button data-ink="yes" onClick={()=>wardrobe(pet)}>Wardrobe <Squiggle/></button><button data-ink="yes" onClick={()=>open(7)}>Earn Ink <Icon kind="bolt"/><Squiggle/></button></div>
 <div className="shopTitle"><h1>Ink Shop<em>✳</em></h1><div className="shelfSwitch"><button className="historyLink" aria-label="Ink history" title="Ink history" data-ink="yes" onClick={()=>navigation.path="/shop/history"}><LedgerIcon/><Squiggle/></button>{['Shop all','Owned'].map((v,j)=><button key={v} aria-pressed={owned===!!j} onClick={()=>update(collection,!!j)}>{v}{j===1?' ('+w.closet.length+')':''}</button>)}<button onClick={()=>navigation.path="/room"}>Pet room</button><button className="packLink" onClick={()=>navigation.path="/stickers"}>Stickers ✦</button></div></div>
 <div className="shopLayout">
 <section className="fitting">
 <div className="dress" style={{backgroundColor:item?bg[item.rank]:'#ffe89f'}}>
 <div className="shelfSwitch">{['Avatar','Pet'].map((v,j)=><button key={v} aria-pressed={pet===!!j} onClick={()=>{animal(!!j);notify('')}}>{v}</button>)}</div>
 <button className="shopModel" aria-label="Change pose" onClick={()=>move(pose==='idle'?'wave':pose==='wave'?'jump':'idle')}>
 {pet?<div className={'figure '+pose}><Blob kind={w.pet} look={preview}/></div>:<Figure value={av} pose={pose} look={preview}/>}
 </button>
 <div className="poseRow">{['idle','wave','jump'].map(p=><button key={p} aria-pressed={pose===p} onClick={()=>move(p)}>{p}</button>)}</div>
 </div>
 <div className="buyBox"><div className="shopMeta">{item?tiers[item.rank]+" · "+categories[item.k]:"Dressing room"} <b><Drop/>{w.ink}</b></div>
 <div className="itemHeading"><strong>{item?item.name:label+'’s outfit'}</strong>{item&&!wearing&&<button aria-label="Clear preview" onClick={()=>choose('')}>×</button>}</div>
 <small role="status">{receipt||(!item?'Pick something to try on.':wearing?'Wearing now':has?'Already yours':w.ink<item.price?'Need '+(item.price-w.ink)+' more Ink Drops':'Buy once for both.')}</small>
 {item?<button className="pill dark purchase" disabled={!has&&w.ink<item.price} onClick={apply}>{wearing?'Remove':has?'Equip on '+label:<>Buy & equip <Drop/>{item.price}</>}</button>:<button className="pill purchase" onClick={()=>update(collection,!owned)}>{owned?'Browse all':'See owned items'}</button>}
 </div></section>
 <section className="store">
 <div className="departments">{['All',...categories].map((name,j)=><button key={name} aria-pressed={cat===j-1} onClick={()=>update(filter,j-1)}>{name}</button>)}</div>
 <div className="filters"><input type="search" aria-label="Search the shop" placeholder="Search items…" value={query} onChange={e=>update(search,e.target.value)}/>
 <select aria-label="Rarity" value={rank} onChange={e=>update(rarity,+e.target.value)}>{['All rarities',...tiers].map((v,j)=><option key={v} value={j-1}>{v}</option>)}</select>
 <select aria-label="Order" value={sort} onChange={e=>update(order,e.target.value)}>{['Picks','Low price','High price'].map(v=><option key={v}>{v}</option>)}</select></div>
 <div className="resultCount"><strong>{all.length} {all.length===1?'item':'items'}</strong><button onClick={reset}>Clear filters</button></div>
 <div className="shelves">{all.slice(0,limit).map(x=><button className="product" key={x.id} aria-pressed={id===x.id} onClick={()=>choose(x.id)}>
 <div style={{background:bg[x.rank]}}><small>{tiers[x.rank]}</small><Sample it={x}/></div>
 <strong>{x.name}</strong>
 <span>{look[x.slot]===x.id?'Wearing ✓':w.closet.includes(x.id)?'Owned':<><Drop/>{x.price}</>}</span>
 </button>)}</div>
 {!all.length&&<p>{owned&&!w.closet.length?'Your first purchase will appear here.':'No matches. Try clearing your filters.'}</p>}
 {limit<all.length&&<button className="pill loadShelf" onClick={()=>more(limit+24)}>Show more ↓</button>}
 </section></div></div>
}

