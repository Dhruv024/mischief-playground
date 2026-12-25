import React,{memo,useEffect,useRef,useState,useReducer} from 'react'
import {Tool,Critter,Bug,Scene} from './garden-art'
import {Icon,Foe,Creature} from './wild-art'
import {modes,supplies,storms,enemies,count,nameOf,how,create,tick,press,equip,ready,clock,instruction} from './wild-engine'
import {seeds,liquids} from './garden-game'
import {gardenAudio} from './garden-audio'
import {announceResult} from './result-banner'
import base from './garden-style'
import wild from './wild-style'

const Sky=memo(Scene),Pack=memo(Tool),Morel=memo(Critter)
const drinks=['Water','Milk','Cola','Toxic','Lava','Rainbow']
const modeTags=['Keep your garden alive','Grow, mix & discover','9 waves · 3 bosses']
const fmt=n=>Math.min(9999999,n||0).toLocaleString('en-US')
const cleanIds=(arr,max)=>Array.isArray(arr)?Array.from(new Set(arr.filter(x=>Number.isInteger(x)&&x>=0&&x<max))):[]
function Coin({n}){return <span className="wgCoin"><Icon type="coin"/>{fmt(n)}</span>}
function Adventure({i,record,play}){
 return <button className="wgAdventure" onClick={()=>play(i)}>
  <Icon type={['heart','lab','shield'][i]}/><span><b>{modes[i]}</b>{modeTags[i]}
   {i===0&&!!record.longest&&<small>Best {clock(record.longest)}</small>}
   {i===2&&!!record.defended&&<small>Best {record.defended}/9</small>}
  </span><i>→</i>
 </button>
}

function Intro({play,contract,record}){
 return <div className="wgIntro">
  <div className="wgPoster">
   <div className="wgHeading">Garden<br/><span>Gone Wild!</span></div>
   <div className="wgCast">
    <i><Icon type="butterfly"/></i><span><Creature id={96}/></span><span><Morel mascot mood="joy"/></span><span><Creature id={156}/></span>
    <b><Icon type="worm"/></b>
   </div>
  </div>
  <div className="wgModes">
   <strong>Pick an adventure</strong>
   {modes.map((m,i)=><Adventure key={m} {...{i,record,play}}/>)}
   <button className="wgClassic" onClick={contract}>90s Ink challenge ↗</button>
   <small>Disasters every minute in all 3 adventures</small>
  </div>
 </div>
}

const topics=['First fusion','Game modes','Trouble signs']
function Help({mode,close,play,ended}){
 const [chapter,setChapter]=useState(mode===0||mode===2?1:0)
 const body=useRef(null)
 const cards=[
  ['heart','Survival','Every 20 seconds, you earn 2 coins if you have a grown plant or lose a heart if you don’t. The round ends when all five hearts are gone.'],
  ['lab','Mutation Lab','Grow new plants and fill all 324 spots in your Book. No countdown or hearts. Give a sprout the same drink twice for a rare plant. A third dose makes it pop!'],
  ['shield','Garden Defence','Beat nine waves. Awake plants shoot automatically. Drag a plant onto an enemy or tap the plant, then the enemy. Bosses appear every third wave.'],
  ['coin','90s Ink challenge','Match all three orders in 90 seconds to earn Ink. Tap each plant when it says Pick! Spend garden coins on upgrades in the Shed.']
 ]
 const signs=[
  [<Bug/>,'A bug, a droplet or Zzz','Tap that plot to chase away a bug, water a thirsty plant or wake a sleepy sprout. Tap a fighting plant to calm it down.'],
  [<Icon type="roots"/>,'Red roots','Tap the red target before the roots strike. For a big hit, grow Mushroom + Cola and throw it at the enemy.'],
  [<Icon type="twister"/>,'Disaster warning','Every minute, you get 12 seconds to tap the marked plots. Tap a tornado 4 times or a UFO 5 times. Watch Morel’s message for the next move.'],
  [<Morel mascot mood="scared"/>,'Someone went missing?','Tap the bouncing hat to rescue Morel. If a plant runs away, catch it beside the Mischief logo.']
 ]
 function turn(i){setChapter(i);body.current.scrollTop=0}
 return <div className="wgWindow wgHelp" role="region" aria-label="Garden guide">
  <div className="wgGuideTitle"><Morel mascot mood="joy"/><strong>Garden guide</strong></div>
  <div className="wgTopics" role="group" aria-label="Guide pages">
   {topics.map((t,i)=><button key={t} aria-pressed={chapter===i} onClick={()=>turn(i)}>{t}</button>)}
  </div>
  <div className="wgGuideBody" ref={body} tabIndex={0}>
   {chapter===0?<div className="wgLesson">
    <div className="wgRecipe">
     <b>Make a Spiky Mushroom</b>
     <div aria-hidden="true"><Creature id={0}/><span>+</span><Creature id={12}/><span>→</span><Creature id={96}/></div>
     <span>Start in <b>Mutation Lab</b>. Your first goal is to grow two plants and combine them.</span>
    </div>
    <ol>
     <li><b>Plant a mushroom</b>Choose Mushroom, then tap a brown plot. Tap grass once to dig more soil.</li>
     <li><b>Add water</b>Choose Water and tap the same plot. Wait about 4 seconds for a face to appear.</li>
     <li><b>Grow a cactus</b>Pick Cactus, tap another brown plot and give it Water too.</li>
     <li><b>Fuse the two plants</b>Once both have faces, drag one onto the other or tap each once. Check your Book for the new plant!</li>
    </ol>
    <div className="wgGuideTip"><Icon type="coin"/><span>Tap a grown plant <b>twice</b> to pick it for coins. Use the shovel to clear a plot.</span></div>
   </div>:<div className="wgRows">
    {(chapter===1?cards:signs).map(([art,title,desc],i)=><div className="wgHelpLine" data-current={chapter===1&&mode===i} key={title}>
     {chapter===1?<Icon type={art}/>:art}<span><b>{title}</b>{desc}</span>
    </div>)}
   </div>}
  </div>
  <div className="wgFoot">
   {mode==null&&<button onClick={()=>play(1)}>Try Mutation Lab</button>}
   <button className="mgPrimary" onClick={close}>{mode==null?'Pick an adventure →':ended?'Back to results':'Resume game →'}</button>
  </div>
 </div>
}

function Album({known,close}){
 const [tab,set]=useState(known.at(-1)>=72?1:0),[id,select]=useState(known.at(-1)??0)
 const seen=known.includes(id)
 const all=Array.from({length:count},(_,i)=>i)
 const list=[all.slice(0,72),all.slice(72),known.slice().reverse()][tab]
 return <div className="mgBook wgBook">
  <div className="mgTabs">{['Plants','Fusions','Found '+known.length].map((s,i)=><button key={i} aria-pressed={tab===i} onClick={()=>{set(i);select(i===2?known.at(-1)??0:i===1?72:0)}}>{s}</button>)}
   <button onClick={close}>Done ✓</button></div>
  <div className="mgPages">
   <div className="mgSpecimen">
    <span className={seen?'':'mgUnknown'}><Creature id={id}/></span>
    <div><small>{id>=72?'Fusion':id>=36?'Rare':'Plant'} · {id+1}/{count}</small>
     <b>{seen?nameOf(id):'Undiscovered'}</b>{how(id)}
     <p>{id>=72?'Combine both grown plants.':'Try this recipe in Mutation Lab.'}</p></div>
   </div>
   <div className="mgGrid" key={tab}>
    {list.length===0&&<p>Grow a plant to start your collection!</p>}
    {list.map(n=><button key={n} className={known.includes(n)?'':'mgUnknown'} aria-pressed={n===id} onClick={()=>select(n)}>
     <Creature id={n}/>{known.includes(n)?nameOf(n):'???'}
    </button>)}
   </div>
  </div>
 </div>
}

function Shop({bank,gear,buy,close}){
 return <div className="wgWindow wgShop">
  <strong>Morel’s shed</strong>
  <p>Pick plants, fuse and beat foes to earn garden coins.</p>
  <div className="wgOffers">
   {supplies.map(([title,price,desc,icon],i)=><button key={title} disabled={gear.includes(i)||bank<price} onClick={()=>buy(i)}>
    <Icon type={icon} gold={i===0}/><span><b>{title}</b>{desc}</span>
    {gear.includes(i)?<em>✓ Active</em>:<Coin n={price}/>}
   </button>)}
  </div>
  <button className="mgPrimary" onClick={close}>Done ✓</button>
 </div>
}

const toolName=i=>i===12?'Shovel':i<6?seeds[i]:drinks[i-6]
function ToolArt({i,gold}){
 return i===12?<Icon type="dig"/>:i===6?<Icon type="can" gold={gold}/>:<Pack id={i}/>
}
const Tray=memo(function Tray({start,tool,gold,input}){
 return <div className={'wgTray '+(start?'wgDrinks':'wgSeeds')}>
  <b>{start?'Drinks':'Seeds'}</b>
  {Array.from({length:6},(_,j)=>{
   const i=j+start
   return <button key={i} aria-pressed={tool===i} data-tool={i} onPointerDown={e=>input(e,'tool',i)} onClick={e=>{if(e.detail===0)input(null,'tool',i)}}>
    <ToolArt i={i} gold={gold}/>{toolName(i)}
   </button>
  })}
 </div>
})

function coords(g,i){
 return i===-1?{left:'50%',top:'-11%'}:{left:(i%5*20+10)+'%',top:(Math.floor(i/5)+.5)*500/g.plots.length+'%'}
}
function Effect({g,f}){
 const {k,from,to,id}=f,origin=coords(g,from),target=coords(g,to)
 return <div className={'wgFx wgFx-'+k} style={{...origin,'--x':target.left,'--y':target.top,'--duration':f.life*.1+'s'}}>
  {k==='pour'?<><Icon type="can" gold={g.gear.includes(0)}/><i/><i/><i/></>:
   k==='defeat'?<Foe type={id}/>:k==='coin'?<Coin n={id}/>:k==='heart'?<Icon type="heart"/>:
   k==='steal'?<Icon type="drop"/>:k==='shot'?<b/>:
   ['chew','throw','fuse','run','beam','twirl'].includes(k)&&id>=0?<Creature id={id}/>:
   k==='poof'?'POOF!':k==='fight'?'BAM!':k==='gulp'?'GULP!':
   [0,1,2,3,4,5].map(n=><i style={{rotate:n*60+'deg'}} key={n}/>)}
 </div>
}
function Tile({g,p,i,input}){
 const state=p.stage,plant=state===4,d=g.disaster,hit=d?.tiles.includes(i)
 const flag=hit?storms[d.kind][3]:g.enemy?.warn===i?'roots':i===g.swallowed?'hat':p.bug?'bug':p.fight?'fight':p.sleep?'sleep':p.dry?'drop':''
 const info=plant?nameOf(p.id):state>=2?seeds[p.seed]+(state===3?' growing':' planted'):state?'Soil':'Grass'
 const life=p.due?Math.max(0,(g.t-p.born)/(p.due-p.born)):0
 const hazard=flag==='roots'||hit
 const worm=state===0&&(i===15||i===4)
 return <button className={'wgTile wgS'+state+(flag?' wgAlert':'')+(hazard?' wgHit':'')+(g.selected===i?' wgSelected':'')}
  data-cell={i} aria-label={'Plot '+(i+1)+' '+info+' '+flag} onPointerDown={e=>input(e,'plot',i)} onClick={e=>{if(!e.detail)input(null,'plot',i)}}>
  {worm&&<span className="wgWorm"><Icon type="worm"/></span>}
  {state===2&&<span className="wgSeed"><Pack id={p.seed}/></span>}
  {state===3&&<span className="wgSprout" style={{scale:.6+.4*life}}><svg viewBox="0 0 90 85" stroke="#261921" strokeWidth="4" fill="#92d951"><path d="M45 78Q39 59 49 33M44 55Q8 59 6 22Q43 23 44 55M46 37Q53 5 83 9Q81 41 46 37Z"/></svg><b style={{width:life*100+'%'}}/></span>}
  {plant&&<span className={'wgPlant'+(p.sleep?' wgAsleep':'')+(p.fight?' wgAngry':'')+(p.baby>g.t?' wgBaby':'')} key={p.id+'-'+p.born}>
   <Creature id={p.id} mood={p.fight?'angry':p.dry||p.bug?'scared':p.baby>g.t?'joy':undefined}/>
  </span>}
  {flag&&<span className={'wgFlag wgFlag-'+flag}>
   {flag==='hat'?<Morel mascot mood="scared"/>:flag==='bug'?<Bug/>:flag==='sleep'?'Zzz':flag==='fight'?'!':<Icon type={flag}/>}
   {hit&&[0,4].includes(d.kind)&&<b>×{d.hits}</b>}
  </span>}
 </button>
}

function Escape({g,action}){
 const [pos,locate]=useState(null)
 useEffect(()=>{
  function move(){
   const r=document.querySelector('header .logo')?.getBoundingClientRect()
   locate({left:r&&r.top>=0?r.left:8,top:r&&r.top>=0?r.top:8})
  }
  move();window.addEventListener('resize',move)
  return ()=>window.removeEventListener('resize',move)
 },[])
 return <button className="wgRun" style={pos} onClick={()=>action(-3)} aria-label="Catch runaway">
  <Creature id={g.escaped.id}/><b>mischief</b>
 </button>
}

function Field({g,action,input}){
 const e=g.enemy,night=g.t%1200>=500&&g.t%1200<1100
 const storm=g.disaster
 const msg=instruction(g)
 const mood=g.hit>g.t||storm||g.swallowed>=0||e?.warn>=0?'scared':g.t<g.until?'joy':'happy'
 return <div className={'wgWorld'+(night?' wgNight':'')+(g.hit>g.t?' wgOuch':'')}>
  <div className="wgSky"><Sky/></div>
  {night&&<div className="wgStars"><svg viewBox="0 0 80 80" stroke="#24172b" strokeWidth="3.5" strokeLinecap="round"><path d="M46 5C-7 1 -4 85 50 73Q70 68 75 49C43 64 26 27 46 5Z" fill="#ffe784"/><path d="M13 41q5 7 9 0M26 37q4 6 9 0m-12 9 4 1" fill="none"/></svg>{Array.from({length:20},(_,n)=><i key={n} style={{left:3+(n*37%95)+'%',top:n*53%80+'%',animationDelay:-n*.24+'s'}}>✦</i>)}</div>}
  <div className="wgButterfly"><Icon type="butterfly"/></div>
  <div className="wgHud">
   <div className="wgReadout">
    <b>{g.mode===2?'Wave '+Math.max(g.wave,1)+'/9':modes[g.mode]}</b>
    {g.mode===1?<small>+{g.score} coins</small>:<div className="wgHearts">{[1,2,3,4,5].map(n=><span key={n} data-empty={g.lives<n}><Icon type="heart"/></span>)}</div>}
   </div>
   <div className="wgTime"><b>{clock(g.t)}</b><small>{storm?'Act in '+Math.ceil((storm.until-g.t)/10)+'s':'Disaster in '+Math.ceil((600-g.t%600)/10)+'s'}</small></div>
   <button aria-label="Shovel" className="wgDig" aria-pressed={g.tool===12} onClick={()=>input(null,'tool',12)}><Icon type="dig"/></button>
  </div>
  <div className="wgMessage">
    <button aria-label="Help Morel" className={'wgHost'+(g.knock>g.t?' wgKnock':'')} onClick={()=>action(-2)}>{g.swallowed<0?<Morel mascot mood={mood}/>:<b>?!</b>}{g.knock>g.t&&<i>Tap!</i>}</button>
   <div role="status">{g.knock>g.t&&!storm&&!e&&!g.escaped&&g.swallowed<0?'Knock knock! Tap me and I’ll help.':msg}</div>
  </div>
  <div className="wgWork">
   <Tray start={0} tool={g.tool} input={input}/>
   <div className="wgPatch">
    {e?<button key={e.spawn} className={'wgEnemy'+(e.hit>g.t?' wgBonk':'')} data-cell="-1" aria-label={'Throw at '+enemies[e.type]} onClick={()=>action(-1)}>
      <Foe type={e.type}/><div><b>{enemies[e.type]}</b><span className="wgHP"><i style={{width:e.hp*100/e.max+'%'}}/>{e.hp}/{e.max}</span></div>
    </button>:<div className="wgSign">{storm?storms[storm.kind][0]:g.mode===1?'✦ '+g.found.length+' this visit':(g.wave?'Next wave':'First wave')+' in '+Math.ceil((g.enemyAt-g.t)/10)+'s'}</div>}
    <div className={'wgBeds'+(g.plots.length===25?' wgExtra':'')}>
     {g.plots.map((p,i)=><Tile key={i} {...{p,g,i,input}}/>)}
     {e?.warn>=0&&<svg className="wgRootPath" viewBox="0 0 100 100" preserveAspectRatio="none">
      {[4,2.6].map((w,j)=><path key={j} d={'M50 -3 Q28 11 52 19 T'+(e.warn%5*20+10)+' '+((Math.floor(e.warn/5)+.5)*500/g.plots.length)} pathLength="1" stroke={j?'#ff774e':'#281b24'} strokeWidth={w} fill="none" strokeLinecap="round"/>)}
     </svg>}
     {g.swallowed<0&&<div className="wgWalker" style={coords(g,g.morel)}><Morel mascot mood={mood}/></div>}
     {g.gear.includes(2)&&<span className="wgScare"><Icon type="crow"/></span>}
     {g.gear.includes(3)&&<span className="wgFence" style={{opacity:g.t<g.shield?.38:1}}><Icon type="fence"/></span>}
     {g.fx.map(f=><Effect key={f.key} g={g} f={f}/>)}
    </div>
   </div>
   <Tray start={6} tool={g.tool} gold={g.gear.includes(0)} input={input}/>
  </div>
  {storm&&<div className={'wgStorm wgWeather'+storm.kind}>{Array.from({length:18},(_,i)=><i key={i} style={{left:(i*37%100)+'%',animationDelay:-(i%7)*.28+'s'}}/>)}</div>}
  {g.spores>g.t&&<div className="wgSpores">{Array.from({length:38},(_,i)=><i key={i} style={{left:(i*57%100)+'%',top:(i*29%100)+'%',scale:.2+(i%7)*.13,animationDelay:(i%4)*.07+'s'}}/>)}</div>}
 </div>
}
function Outside({g,action}){
 return <>
  {g.escaped&&<Escape g={g} action={action}/>}
  {g.giant>g.t&&<div className="mgGiant"><Creature id={g.giantId} mood="joy"/></div>}
  {g.vines>g.t&&<div className="wgVines">{[0,1].map(x=><svg key={x} viewBox="0 0 165 700" preserveAspectRatio="none" stroke="#241a23" strokeWidth="4"><path d="M36 718Q132 650 44 534T46 350T46 110Q94 39 23-16" stroke="#365134" fill="none" strokeWidth="15"/><path d="M36 718Q132 650 44 534T46 350T46 110Q94 39 23-16" stroke="#81c854" fill="none" strokeWidth="9"/>
  {[64,195,319,457,587].map(y=><g key={y} transform={'translate(51 '+y+')'} fill="#89d551"><path d="M0 30Q17-36 102-37Q84 17 0 30M-5 37Q-61 17-49-26Q6-16-5 37"/></g>)}</svg>)}</div>}
 </>
}


export function Wild({showGuide,back,record={},save,contract,audio,muted,toggle}){
 const [g,newGame]=useState(null),[panel,setPanel]=useState(showGuide?'guide':''),[drag,carry]=useState(null)
 const [,update]=useReducer(x=>x+1,0)
 const known=cleanIds(record.known,72).concat(cleanIds(record.crossed,count).filter(id=>id>=72))
 const bank=Number.isSafeInteger(record.bank)&&record.bank>0?record.bank:0,gear=cleanIds(record.gear,6)
 const tracking=useRef(null),ghost=useRef(),current=useRef({}),last=useRef(0),remainder=useRef(0)
 const running=!!g&&!g.end&&!panel
 function resetDrag(){tracking.current=null;carry(null)}
 function flush(){
  if(g.events.length===0)return
  let delta=0,done=false,ids=[]
  for(const [k,id] of g.events.splice(0)){
   if(k==='coins'){delta+=id;continue}
   if(k==='record'){ids.push(id);continue}
   if(k==='won'||k==='lost'){done=true;announceResult(k==='won');resetDrag()}
   audio.play(k,id)
  }
  if(delta||ids.length||done){
   const t=g.t,kills=g.kills
   save(r=>({...r,bank:Math.max(0,Number.isSafeInteger(r.bank)?r.bank:0)+delta,
    known:cleanIds([...cleanIds(r.known,72),...ids],72),
    crossed:cleanIds([...cleanIds(r.crossed,count),...ids].filter(n=>n>=72),count),
    ...(g.mode===0?{longest:Math.max(t,r.longest||0)}:{}),
    ...(g.mode===2?{defended:Math.max(kills,r.defended||0)}:{})}))
  }
 }
 function advance(){
  if(!running||g.end)return
  const t=performance.now()
  remainder.current+=Math.max(0,t-last.current);last.current=t
  while(remainder.current>=100&&!g.end){tick(g);remainder.current-=100}
  flush()
 }
 function action(i,from=-1){
  if(!running)return
  advance();press(g,i,from);flush();update()
 }
 function panelTo(name){
  if(running)advance()
  if(g?.mode===0&&g.t>(record.longest||0)){
   const t=g.t
   save(r=>({...r,longest:Math.max(r.longest||0,t)}))
  }
  resetDrag();audio.play('select');setPanel(name)
 }
 function leave(){
  resetDrag()
  setPanel('');newGame(null)
 }
 function play(mode){
  resetDrag();audio.start();audio.play('select');setPanel('');remainder.current=0
  last.current=performance.now();newGame(create(mode,{gear}))
 }
 function buy(i){
  if(gear.includes(i)||bank<supplies[i][1])return
  save(r=>r.bank<supplies[i][1]||r.gear?.includes(i)?r:{...r,bank:r.bank-supplies[i][1],gear:[...(r.gear||[]),i]})
  if(g&&!g.gear.includes(i)){
   g.gear=[...g.gear,i]
   if(i===5)g.plots.push(...create(1).plots.slice(0,5))
  }
  audio.play('victory')
 }
 const input=React.useCallback((e,kind,n)=>{
  if(e&&(!e.isPrimary||e.button!==0))return
  const {g,running,action,flush,advance}=current.current
  if(!running)return
  if(!e&&kind==='plot'){action(n);return}
  advance()
  if(kind==='tool'){equip(g,n);flush();update()}
  if(!e||g.end)return
  e.currentTarget.setPointerCapture?.(e.pointerId)
  tracking.current={kind,n,x:e.clientX,y:e.clientY,pointer:e.pointerId,started:false,source:kind==='plot'?g.plots[n]:null}
 },[])
 current.current={g,running,action,flush,advance,panelTo}
 useEffect(()=>{
  function move(e){
   const d=tracking.current
   if(!d||e.pointerId!==d.pointer)return
   if(!d.started&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>7){
    if(d.kind==='plot'&&!ready(d.source))return
    d.started=true;carry({...d,x:e.clientX,y:e.clientY})
   }
   if(d.started&&ghost.current){ghost.current.style.left=e.clientX+'px';ghost.current.style.top=e.clientY+'px'}
  }
  function release(e){
   const d=tracking.current
   if(!d||e.pointerId!==d.pointer)return
   resetDrag()
   const {g,running,action}=current.current
   if(!running||!g||d.source&&d.source!==g.plots[d.n])return
   if(!d.started){if(d.kind==='plot'&&Math.hypot(e.clientX-d.x,e.clientY-d.y)<14)action(d.n);return}
   const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-cell]')
   if(!target)return
   const n=Number(target.dataset.cell)
   if(d.kind==='tool'&&n>=0)action(n)
   else if(d.kind==='plot'&&n!==d.n)action(n,d.n)
  }
  function hide(){if(document.hidden&&current.current.running)current.current.panelTo('pause')}
  document.addEventListener('visibilitychange',hide)
  window.addEventListener('pointermove',move);window.addEventListener('pointerup',release);window.addEventListener('pointercancel',resetDrag)
  return ()=>{
   document.removeEventListener('visibilitychange',hide)
   window.removeEventListener('pointermove',move);window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',resetDrag)
  }
 },[])
 useEffect(()=>{
  if(!running)return
  last.current=performance.now()
  const loop=setInterval(()=>{current.current.advance();update()},100)
  const tune=setInterval(()=>audio.play('theme'),435)
  return ()=>{clearInterval(loop);clearInterval(tune)}
 },[g,running,audio])
 const close=()=>panelTo('')
 return <div className="mgGame wgGame" data-finished={!!g?.end}>
  <style>{base+wild}</style>
  <div className="mgBar wgBar">
   <button onClick={panel?close:g?()=>panelTo('pause'):back}>← {panel==='guide'&&!g?'Modes':panel?'Back':g?'Menu':'Island'}</button>
   <b>Morel’s Garden</b><div/>
   <button aria-label="Garden guide" aria-pressed={panel==='guide'} onClick={()=>panelTo(panel==='guide'?'':'guide')}>?</button>
   <button aria-label="Upgrade shop" title="Upgrade shop" className="wgBuy" onClick={()=>panelTo('shop')}><Coin n={bank}/><span>Shed</span></button>
   <button className="mgBookButton" onClick={()=>panelTo('book')}>Book {known.length}<span>/{count}</span></button>
   <button onClick={toggle}>Sound {muted?'off':'on'}</button>
   {g&&!g.end&&<button data-game-pause className="mgPause" aria-label={panel?'Resume':'Pause'} onClick={()=>panelTo(panel?'':'pause')}>{panel?'▶':'Ⅱ'}</button>}
  </div>
  <div className="mgStage wgStage">
   <div inert={!!panel||!!g?.end}>
   {!g?<><Sky/>{panel==='guide'?<div className="wgIntro"/>:<Intro {...{play,record,contract}}/>}</>:<Field {...{g,action,input}}/>}
   </div>
   {(panel||g?.end)&&<div className="wgOverlay">
    {panel==='book'?<Album {...{known,close}}/>:panel==='shop'?<Shop {...{bank,gear,buy,close}}/>:panel==='guide'?<Help mode={g?.mode} close={close} play={play} ended={g?.end}/>:
    <div className="wgWindow wgPauseCard">
     <Morel mascot mood={g.end==='lost'?'scared':'joy'}/>
     <strong>{g.end==='won'?'Garden defended!':g.end?'Oh, compost!':'Garden paused'}</strong>
     <p>{clock(g.t)} · {g.kills} waves cleared · +{g.score} coins</p>
     {!g.end&&<button className="mgPrimary" onClick={close}>Resume</button>}
     <button className={g.end?'mgPrimary':'mgFree'} onClick={()=>play(g.mode)}>{g.end?'Play again':'Restart'}</button>
     <button className="mgFree" onClick={leave}>Home</button>
    </div>}
   </div>}
  </div>
  {running&&<Outside {...{g,action}}/>}
  {running&&drag&&<div className="wgGhost" ref={ghost} style={{left:drag.x,top:drag.y}}>
   {drag.kind==='tool'?<ToolArt i={drag.n} gold={gear.includes(0)}/>:<Creature id={drag.source.id}/>}
  </div>}
 </div>
}


