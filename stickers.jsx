import {navigation} from './navigation'
import React,{useState,useRef,useEffect} from 'react'
import {Squiggle} from './island'
import {tiers} from './catalog'
import {DoodleIcon as Icon} from './doodle-crew-footer'

const cream='#fff4cf',red='#ff7864',pink='#ff97bc',sky='#83dcff',green='#83dc9c',gold='#ffda47',violet='#b99af8',ink='#191727'
const paper=['#fff1b6','#c6efda','#bce5ff','#e0ccff','#ffcb99','#ffbdd8']
// Name, rarity, face position, then the coloured layers of each paper cutout.
const designs=[
 ['Toastie',0,50,57, '#eb994d','M21 47C-8 19 42 7 67 15Q103 24 79 47L81 81Q49 88 20 81Z',cream,'M28 42Q3 22 50 21Q95 23 72 43L73 75H28Z',gold,'M43 27L60 30L57 41L40 37Z'],
 ['Pea Pod',0,50,55,green,'M12 37Q42 50 87 22Q92 82 38 76Q15 73 12 37Z','#baf490','M25 41a15 15 0 1 1 1 0M54 41a14 14 0 1 1 1 0',null,'M14 36Q56 63 88 23'],
 ['Sunny Side',0,50,50,'white','M16 37Q9 11 42 17Q62 6 71 29C101 31 97 75 71 74Q58 99 35 80Q-3 75 16 37Z',gold,'M26 51a24 23 0 1 0 48 0a24 23 0 1 0-48 0'],
 ['Bubble Bud',0,50,53,sky,'M14 53a36 35 0 1 0 72 0a36 35 0 1 0-72 0M75 14a7 7 0 1 0 14 0a7 7 0 1 0-14 0','white','M23 39Q29 23 43 25Q29 39 23 39'],
 ['Cloud Nine',0,49,54,'white','M28 72C3 74 3 40 24 39C26 8 61 8 66 32Q83 31 82 45C100 52 88 78 70 72Z',sky,'M29 78l-6 9M51 79l-6 9M73 78l-6 9'],
 ['Bean There',0,49,48,pink,'M30 21C74-6 104 71 68 85Q46 94 39 71C34 61-1 41 30 21Z',cream,'M24 35Q31 21 41 26Z'],
 ['Sprout Scout',1,50,62,green,'M49 42Q10 43 15 13Q47 10 49 42Q52 5 85 13Q88 41 49 42', '#ff9966','M22 43H78L70 86H30Z',gold,'M17 40H83V50H17Z'],
 ['Soda Pop',1,48,56,sky,'M24 29L72 26L68 87H31Z',red,'M49 32L57 8H81V16H62L58 32Z','white','M19 27L77 25V35L19 37ZM31 75L69 71V80L31 84Z'],
 ['Puddle Boots',1,46,61,gold,'M24 16H62L60 50Q93 52 84 81L23 83Z',red,'M20 15H66V26H20ZM20 78H86V86H20Z',sky,'M76 23Q60 44 77 43Q91 42 76 23Z'],
 ['Pocket Mail',1,50,57,cream,'M10 38L49 11L90 38V80H10Z',pink,'M10 38L50 71L90 38V80H10Z','white','M10 80L50 43L90 80Z'],
 ['Jelly Jam',1,50,56,pink,'M17 59Q15 14 50 15Q86 15 84 60L91 75Q80 89 65 78Q50 91 35 78Q19 90 9 75Z',cream,'M26 36Q29 21 42 25L36 34Z'],
 ['Moon Milk',1,50,58,'white','M32 13H68L81 35V86H19V35Z',sky,'M32 13H68V24H32ZM19 35H81V46H19ZM19 74H81V86H19Z',null,'M32 24L19 35M68 24L81 35'],
 ['Dino Daze',2,44,48,gold,'M51 28L65 8L73 32L89 24L79 53L94 55L72 73Z',green,'M12 52Q9 32 28 32Q49 6 67 32Q72 42 70 58L90 70Q83 86 30 83L29 67Q11 68 12 52Z',cream,'M37 82Q39 50 58 82Z'],
 ['Lunar Loaf',2,37,58,gold,'M62 12C-9 2 1 105 70 84Q82 80 88 64C52 77 32 30 62 12Z',pink,'M77 16L82 28L94 33L82 37L77 49L72 37L60 33L72 28Z'],
 ['Berry Bat',2,50,54,violet,'M39 39L6 25L17 66L35 56L49 75L68 54L85 65L94 25L56 40Z',pink,'M23 22L42 36H59L77 22L72 64Q50 99 28 64Z'],
 ['Rain Radio',2,50,58,null,'M32 35L66 10M24 30Q6 36 9 56M78 27Q95 32 92 48',red,'M16 30H84Q90 30 89 42L86 81H13L11 42Q11 31 16 30Z',cream,'M22 42H77V72H22Z',gold,'M63 11a5 5 0 1 0 10 0a5 5 0 1 0-10 0'],
 ['Comet Pup',2,41,57,gold,'M14 46L82 8L72 28L95 23L62 75Z',cream,'M12 58Q10 28 42 28Q74 29 70 60Q67 85 40 85Q10 83 12 58', '#b9754e','M28 32Q6 20 6 60Q20 60 28 32M55 33Q81 20 78 60Q63 59 55 33'],
 ['Spellbound',3,50,62,violet,'M32 16H68L62 37Q97 64 72 85H28Q3 64 38 37Z',green,'M22 53Q35 42 49 51T78 53Q87 72 70 84H29Q13 70 22 53',gold,'M30 12H70V24H30ZM35 31H65V39H35Z'],
 ['Disco Squid',3,50,49,pink,'M20 56C8 1 92 1 80 56Q99 81 74 78Q66 94 51 79Q31 94 25 78Q2 81 20 56Z',sky,'M24 30Q49 2 76 30Z',gold,'M42 24L50 6L58 24L50 34Z'],
 ['Cosmic Cactus',3,50,48,green,'M30 84L30 69Q4 69 8 38Q16 29 22 40V51H30V34C31 7 69 7 70 34V54H78V39Q85 29 92 39Q96 73 70 70V84Z',pink,'M26 75H74V88H26ZM54 20Q46 3 61 10Q80 5 69 22Z'],
 ['Golden Ticket',3,50,50,gold,'M8 25H92V39Q74 50 92 61V76H8V61Q26 50 8 39Z',cream,'M27 32H73V69H27Z',null,'M20 14L28 20M51 7V17M81 13L74 19'],
 ['Royal Ribbit',4,50,60,green,'M14 54Q11 19 40 36H60Q89 19 86 54Q101 85 50 85Q-1 85 14 54Z',gold,'M30 37L23 12L42 23L50 5L60 24L77 12L70 37Z',red,'M44 27L50 20L56 27L50 33Z'],
 ['Solar Flare',4,50,50,red,'M49 4L61 22L81 15L78 37L96 50L78 62L82 84L60 78L50 96L38 77L16 84L22 61L4 50L22 39L17 16L38 22Z',gold,'M20 50a30 30 0 1 0 60 0a30 30 0 1 0-60 0'],
 ['Wish Keeper',5,50,52,sky,'M44 47Q14 10 5 32Q10 68 44 69M56 47Q86 10 95 32Q90 68 56 69',pink,'M50 12L63 37L88 40L70 61L75 87L50 75L25 87L30 61L12 40L37 37Z',gold,'M29 11Q50 1 71 11Q50 20 29 11Z']
]
const pack=['Daily prize',1,null,0,null,23,'#d4b4ff']
export const stickerLabel=i=>designs[i].slice(0,2)
export function ownedStickers(w){return designs.flatMap((_,i)=>Array.isArray(w.stickerIds)&&w.stickerIds.includes(i)?[i]:[])}
export const total=designs.length+10
export function Art({i}){
 const [name,,x,y,...layers]=designs[i]
 return <svg className="cutout" viewBox="0 0 100 100" aria-label={name} stroke={ink} strokeWidth="3.25" strokeLinejoin="round" strokeLinecap="round">
 {layers.map((v,j)=>j%2?<path key={j} fill={layers[j-1]||'none'} d={v}/>:null)}
 <g transform={'translate('+x+' '+y+')'} stroke="none" fill={ink}>
 {[-1,1].map(k=><g key={k}><ellipse cx={11*k} cy="-2" rx="3" ry="4"/><circle cx={11*k+1} cy="-3" r="1" fill="white"/><ellipse cx={15*k} cy="4" rx="3.6" ry="2" fill="#ff6374"/></g>)}
 <path d="M-4 2Q0 8 4 2" fill="none" stroke={ink} strokeWidth="2.3"/></g></svg>
}
function Packet({pack}){
 const [name,n,,,,i,c]=pack
 return <div className="packet" style={{'--foil':c}}><div><b>mischief</b><Art i={i}/><strong>{name}</strong><small>✦ {n} sticker ✦</small></div></div>
}
function draw(pool,min){
 const weights=pool.map(i=>designs[i][1]>=min?[36,20,10,5,2,1][designs[i][1]]:0)
 let r=Math.random()*weights.reduce((a,b)=>a+b,0)
 return pool.find((_,j)=>(r-=weights[j])<0)
}
function Reveal({result,close,album}){
 const dialog=useRef()
 useEffect(()=>{dialog.current.showModal();return()=>dialog.current?.close()},[])
 return <dialog ref={dialog} className={'unwrap '+(result.pack?'tear':'')} onCancel={close}>
 {result.pack&&<div className="burst" aria-hidden="true"><Packet pack={result.pack}/>{Array.from({length:12},(_,k)=><i key={k} style={{"--angle":k*30+"deg",color:[gold,pink,sky][k%3]}}>✦</i>)}</div>}
 <div className="prizes"><h2>{result.pack?'Fresh out of the pack!':'It’s yours!'}</h2>
 <div>{result.ids.map((i,j)=><div key={i} style={{'--delay':j*.16+'s',background:paper[designs[i][1]]}}><Art i={i}/><strong>{designs[i][0]}</strong><small>{tiers[designs[i][1]]}</small></div>)}</div>
 <button className="pill" onClick={close}>Close</button> <button className="pill dark" onClick={album}>View collection →</button></div></dialog>
}
export function Stickers({store,w,change,bag,home,icons,hints,go,open}){
 const [filter,set]=useState(-1),[only,toggle]=useState(false),[result,reveal]=useState(null)
 const owned=ownedStickers(w),missing=designs.map((_,i)=>i).filter(i=>!owned.includes(i))
 const album=()=>navigation.path='/stickers'
 const count=bag.length+owned.length
 const packs=Math.min(w.packs||0,missing.length)
 function unpack(){
  if(result||!packs)return
  const id=draw(missing,0)
  change({packs:packs-1,stickerIds:[...owned,id]})
  reveal({pack,ids:[id]})
 }
 return <div className="wrap market stickerPage">
 <div className="shopTop"><button data-ink="yes" onClick={store?()=>navigation.path='/shop':home}>← {store?'Ink Shop':'Playground'}<Squiggle/></button>
 {store?<button data-ink="yes" onClick={()=>open(7)}>Daily challenges<Squiggle/></button>:<button data-ink="yes" onClick={()=>open(8)}>Secret room {bag.length<5?bag.length+'/5':'↗'}<Squiggle/></button>}
 </div>
 <div className="shopTitle"><h1>{store?'Earned packs':'Sticker collection'}</h1>
 <button className="pill dark" onClick={store?album:()=>navigation.path='/shop/stickers'}>{store?'Collection '+count+'/'+total:'Packs ('+(w.packs||0)+')'} →</button></div>
 {store?<div className="earnedShelf"><div className="packShelf"><div style={{'--tint':'#d4b4ff'}}><Packet pack={pack}/><div>
 <h2>{missing.length?packs+' pack'+(packs===1?'':'s')+' ready':'Set complete!'}</h2>
 <p>Win daily challenges or beat each Cookie Jar game once a day. Each pack holds one new sticker.</p>
 {packs>0?<button className="pill dark" onClick={unpack}>Open a pack ✦</button>:<button className="pill dark" onClick={()=>open(7)}>Daily challenges →</button>}
 </div></div></div></div>:<><div className="sheetLine"><span>Earn packs from daily challenges and Cookie Jar games. Find ten more stickers in the playground.</span></div><button className="pill" onClick={()=>open(19)}>Cookie Jar →</button><div className="albumProgress"><strong>{count} / {total} collected</strong><progress max={total} value={count}/>{count===total?<button className="pill dark" onClick={()=>open(20)}>Surprise! ✦</button>:<span>{total-count+' left to find'}</span>}</div></>}
 <div className="departments">{['All',...tiers,...(store?[]:['Playground'])].map((t,j)=><button key={t} aria-pressed={filter===j-1} onClick={()=>set(j-1)}>{t}</button>)}
 <button className="ownedOnly" aria-pressed={only} onClick={()=>toggle(!only)}>{only?'✓ ':''}{store?'Missing only':'Owned only'}</button></div>
 <div className="stickerGrid">{designs.map(([name,r],i)=>{
 const has=owned.includes(i)
 if((filter!==-1&&r!==filter)||(only&&(store?has:!has)))return null
 return <div key={name} className={'stickerTile '+(!store&&!has?'faded':'')} style={{'--tint':paper[r]}}>
 <div><small>{tiers[r]}</small><Art i={i}/></div>
 <strong>{name}</strong>
 {has?<span>✓ Collected</span>:<button onClick={()=>packs?navigation.path='/shop/stickers':open(19)}>{packs?'In a prize pack':'Earn packs →'}</button>}
 </div>})}
 {!store&&(filter===-1||filter===6)&&icons.map((k,i)=>only&&!bag.includes(i)?null:<button key={k} className={'stickerTile '+(!bag.includes(i)?'faded':'')} style={{'--tint':'#ffe9b7'}} onClick={()=>i<6?open(i):i===9?open(19):go(i===6?'crew':i===7?'foot':'top')}>
 <div><small>Playground</small><Icon kind={k} size={82}/></div><strong>{hints[i]}</strong><span>{bag.includes(i)?'✓ Collected':'Go find it →'}</span></button>)}</div>
 <p className="emptySheet">{store?'You’ve collected this set!':'No stickers here yet. Open a pack or explore the playground.'}</p>
 {result&&<Reveal result={result} close={()=>reveal(null)} album={album}/>}
 </div>
}
