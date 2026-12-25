import React,{memo,useState,useEffect,useRef,useReducer} from 'react'
import {garden,act,advance,levels,prizes,species,seeds,liquids,hints,recipe,formula,danger,seconds,bugLife,threatTime} from './garden-game'
import {Tool,Critter,Bug,Scene,Pot} from './garden-art'
import {gardenAudio} from './garden-audio'
import {announceResult} from './result-banner'
import css from './garden-style'
import {Wild} from './wild'

const Sky=memo(Scene), Plant=memo(Critter), Pack=memo(Tool)
const tools=[...seeds,...liquids]
const recordTime=t=>(t/1000).toFixed(1)+'s'
const traitText={bite:'Eats the plant next door!',blast:'Explodes if you wait too long!',run:'Grows legs and runs away!',giant:'Too big for the garden!'}
const lines={seed:'Now pick a drink and tap this pot.',pour:'Growing! Pour the same drink twice for a rare one.',rare:'Two doses! One more and it’ll pop.',clear:'Fresh soil, fresh start!',clue:'Recipe revealed!',swat:'Shoo! Nice save.',pest:'A hungry bug! Tap its pot to shoo it.',eaten:'That bug ate my plant!',boom:'Kaboom! There goes the plant.',fled:'It ran away!',chomp:'Hey, that was your neighbour!',snap:'Look at those teeth!',bloom:'It’s ready! Tap to pick.',run:'Quick, pick it before it runs!',bite:'Pick it before it eats a neighbour!',blast:'Pick it before it blows!',giant:'Oh crumbs. That’s enormous!'}
const scares=['run','bite','blast','boom','giant','pest','chomp','eaten','fled','snap']

function Menu({start,best,level,setLevel,busy,error}){
 return <div className="mgMenu">
  <div className="mgPoster">
   <div className="mgTitle">Mutation<br/><span>Madness!</span></div>
   <div className="mgCast"><span><Critter id={13}/></span><span><Critter mascot mood="joy"/></span><span><Critter id={11}/></span><i><Bug bee/></i></div>
  </div>
  <div className="mgPaper">
   <strong>Morel’s Garden</strong>
   <p>Grow and pick all 3 requests in <b>90 seconds.</b> Mix seeds with drinks and watch out for bugs!</p>
   <div className="mgChoices">{levels.map((name,i)=>{
    const locked=i===3&&!best[2]
    return <button key={name} disabled={locked||busy} aria-pressed={i===level} onClick={()=>setLevel(i)}>
     <b>{name}</b><span>{locked?'Beat Hard to unlock':'+'+prizes[i]+' Ink'}</span>
     {!!best[i]&&<small>Best {recordTime(best[i])}</small>}
    </button>
   })}</div>
   <div className="mgTip">{['Recipes shown · gentle bugs','1 rare request · recipe clues','2 rare requests · hungry bugs','3 rare requests · bug frenzy'][level]}</div>
   <button className="mgPrimary" disabled={busy} onClick={()=>start(level)}>{busy?'Planting…':'Start growing →'}</button>
   <button className="mgFree" disabled={busy} onClick={()=>start(-1)}>Free grow · no timer</button>
   {error&&<div role="alert">{error}</div>}
  </div>
 </div>
}

function Book({known,close}){
 const [filter,choose]=useState(0),[id,select]=useState(known.at(-1)??0)
 const seen=known.includes(id),info=recipe(id)
 return <div className="mgBook">
  <div className="mgTabs">{['All 72','Found '+known.length,'Rare'].map((x,i)=><button key={i} aria-pressed={filter===i} onClick={()=>choose(i)}>{x}</button>)}<button onClick={close}>Done ✓</button></div>
  <div className="mgPages">
   <div className="mgSpecimen">
    <span className={seen?'':'mgUnknown'}><Plant id={id}/></span>
    <div><small>{info.dose===2?'✦ Rare mutation':'Regular mutation'}</small><b>{seen?species[id]:'Undiscovered'}</b>
    {seen?formula(id):seeds[info.seed]+' + ?'+(info.dose===2?' ×2':'')}
    <p>{seen?traitText[danger(id)]||'Safe to pick at any time.':'Pick this plant to save its recipe.'}</p></div>
   </div>
   <div className="mgGrid" key={filter}>
    {filter===1&&!known.length&&<p>Pick your first plant to fill this page.</p>}
    {species.map((name,n)=>{
     const found=known.includes(n)
     if(filter===1&&!found||filter===2&&n<36)return null
     return <button className={found?'':'mgUnknown'} key={n} aria-pressed={n===id} onClick={()=>select(n)}>
      <Plant id={n}/>{found?name:(n>=36?'✦ ':'')+'???'}
     </button>
    })}
   </div>
  </div>
 </div>
}

function Goal({g,id,i,known,use}){
 const done=g.found.includes(id),open=done||!g.level||known.includes(id)||g.clues.includes(i)
 const r=recipe(id)
 return <button className="mgGoal" disabled={open} data-done={done} onClick={()=>use(i,15)}>
  <Plant id={id} mood={done?'joy':undefined}/>
  <span><b>{done?'✓ ':''}{species[id]}</b>{open?formula(id):<>{seeds[r.seed]} + ?{r.dose===2?' ×2':''}<small>{hints[r.liquid]}</small><em>Reveal −{g.level*3}s</em></>}</span>
 </button>
}

function Plot({g,p,i,use,fx,tool}){
 const growing=p.due>0,empty=p.seed<0,ready=p.ripe,bug=p.pest>0
 const left=bug?p.pest-g.time:p.loss?p.loss-g.time:0
 const hurry=left>0,progress=hurry?left/(bug?bugLife(g):threatTime(g)):growing?(g.time-p.born)/(p.due-p.born):0
 const title=bug?'Shoo!':ready?'Pick!':empty?'Plant':growing?(p.id>=36?'✦ Rare':liquids[p.id%6]):'Add drink'
 const label=empty?'':ready?species[p.id]:seeds[p.seed]
 const event=fx?.i===i?fx.k:''
 const target=empty?tool>=0&&tool<6:tool>=6&&!ready&&(p.id===-1||p.id%6===tool-6)
 return <div className="mgPlot">
  <button data-plot={i} className="mgPot" aria-label={'Pot '+(i+1)+' · '+label+' '+title} onClick={()=>use(i)}>
   <span className="mgClay"><Pot seed={p.seed} stage={p.id<0?0:1}/>
    {growing&&<span className="mgGrowing" style={{scale:.45+.53*progress}}><svg viewBox="0 0 100 100" stroke="#281b24" strokeWidth="4" fill="#83da55"><path d="M50 96Q42 69 54 43M49 74Q8 78 8 38Q40 31 49 74M51 56Q45 9 94 12Q94 55 51 56Z"/></svg></span>}
    {ready&&<span className={'mgBloom '+(p.loss?'mgDanger':'')}><Plant id={p.id}/></span>}
    {bug&&<span className="mgPest"><Bug/></span>}
    {label&&<span className="mgName">{label}</span>}
    <b className="mgAction" data-lit={target||ready||bug} data-red={hurry}>{title}{hurry?' '+Math.ceil(left/1000):''}</b>
    {(growing||hurry)&&<span className="mgTrack"><i style={{width:Math.min(100,progress*100)+'%',background:hurry?'#ff674d':'#91e273'}}/></span>}
    {['pour','rare','boom','pick','seed','fled','swat','eaten','chomp'].includes(event)&&<span key={fx.key} className={'mgFx mgFx-'+event} style={{'--dir':fx.other>i?'135%':'-135%'}}>
     {['fled','chomp'].includes(event)&&fx.id>=0?<Plant id={fx.id}/>:event==='boom'?'POOF!':event==='pick'?'✓':event==='rare'?'★':event==='pour'?<svg viewBox="0 0 54 40"><path d="M22 3Q3 23 22 24Q37 24 22 3ZM36 21Q22 38 36 38Q47 38 36 21ZM11 26Q0 37 11 37Q21 37 11 26Z" fill="#75d9fc" stroke="#251c22" strokeWidth="2"/></svg>:event==='eaten'?'GULP!':'✦'}
    </span>}
    {['pick','rare','boom','swat'].includes(event)&&<span className={'mgBurst '+(event==='boom'?'mgSmoke':'')} key={'burst'+fx.key}>{Array.from({length:9},(_,j)=><i key={j} style={{'--angle':j*40+'deg','--reach':(j%2?55:76)+'px'}}/>)}</span>}
   </span>
  </button>
  {!empty&&!bug&&<button className="mgCompost" title="Clear pot" aria-label={'Clear pot '+(i+1)} onClick={()=>use(i,14)}>×</button>}
 </div>
}
const Belt=memo(function Belt({tool,choose}){
 return <div className="mgBelt">{tools.map((name,i)=><button key={i} data-tool={i} aria-pressed={i===tool}
  onPointerDown={e=>choose(i,e)} onClick={e=>{if(!e.detail)choose(i)}}><Pack id={i}/>{name}</button>)}</div>
})

export function Garden({back,begin,pay,record,save}){
 const [view,setView]=useState('intro')
 const known=Array.isArray(record?.known)?record.known:[],best=record?.best||{}
 const [level,setLevel]=useState(0),[g,setGame]=useState(null),[tool,setTool]=useState(-1)
 const [book,showBook]=useState(false),[paused,pause]=useState(false),[muted,mute]=useState(false)
 const [busy,wait]=useState(false),[error,setError]=useState(''),[fx,setFx]=useState(null),[giant,setGiant]=useState(null)
 const [,refresh]=useReducer(n=>n+1,0)
 const audio=useState(gardenAudio)[0],anchor=useRef(0),alive=useRef(true),drag=useRef(null),live=useRef({})
 const running=!!g&&!g.end&&!book&&!paused&&!busy
 const now=()=>performance.now()-anchor.current
 function feedback(k,i,id,other,text){
  audio.play(k,i)
  setFx({k,i,id,other,text:text||lines[k],key:performance.now()})
 }
 function event(k,i,id,other){
  if(k==='pick'){
   save(r=>({...r,known:Array.from(new Set([...(r.known||[]),id]))}))
   feedback(k,i,id,other,species[id]+(known.includes(id)?' picked!':' added to your book!'))
  }else if(k==='won'||k==='lost'){
   const won=k==='won'
   setGiant(null);audio.play(k);announceResult(won)
   if(won){
    const ms=90000-g.limit+g.time
    g.newBest=!best[g.level]||ms<best[g.level]
    if(g.newBest)save(r=>({...r,best:{...r.best,[g.level]:ms}}))
    pay(prizes[g.level],{ticket:g.ticket,moves:g.moves})
   }
  }else{
   if(k==='giant')setGiant({id,key:performance.now()})
   feedback(k,i,id,other)
  }
 }
 function use(i,override){
  if(!running||g.end)return
  const p=g.slots[i],toolId=override??(p.pest?13:p.ripe?12:tool)
  const ok=act(g,i,toolId,now(),event)
  if(!ok&&!g.end)feedback('oops',i,null,null,p.seed<0?'Select a seed, then tap an empty pot.':p.id>=0?'Only the same drink can go in twice.':'Select a drink, then tap the seed.')
  if(ok&&toolId<6)setTool(-1)
  refresh()
 }
 async function start(l){
  if(busy)return
  drag.current=null
  audio.start();audio.play('select');wait(true);setError('')
  try{
   const round=begin&&l>=0?await begin('garden:'+l):null
   if(!alive.current)return
   const game=garden(l,round?.seq)
   game.ticket=round?.ticket
   anchor.current=performance.now()
   setTool(-1);setFx(null);setGiant(null);pause(false);setGame(game)
  }catch(e){if(alive.current)setError(e.fair||'Couldn’t start. Check your connection and retry.')}
  finally{if(alive.current)wait(false)}
 }
 function menu(){
  drag.current=null
  setGame(null);setGiant(null);setFx(null);showBook(false);pause(false);setError('')
 }
 function freeze(){
  if(running){advance(g,now(),event);refresh()}
  drag.current=null
 }
 function resume(){
  if(g)anchor.current=performance.now()-g.time
  pause(false)
 }
 function toggleBook(){
  if(!book)freeze()
  else if(g&&!paused)resume()
  showBook(!book);audio.play('select')
 }
 const choose=React.useCallback((i,e)=>{
  if(e&&(!e.isPrimary||e.button!==0))return
  setTool(i);audio.play('select',i)
  if(e)drag.current={x:e.clientX,y:e.clientY,i,pointer:e.pointerId}
 },[audio])
 live.current={event,use,freeze}
 useEffect(()=>{
  alive.current=true
  function release(e){
   const d=drag.current
   if(!d||d.pointer!==e.pointerId)return
   drag.current=null
   const target=document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-plot]')
   if(target&&Math.hypot(e.clientX-d.x,e.clientY-d.y)>8)live.current.use(Number(target.dataset.plot),d.i)
  }
  const cancel=()=>{drag.current=null}
  window.addEventListener('pointerup',release)
  window.addEventListener('pointercancel',cancel)
  return ()=>{alive.current=false;audio.close();window.removeEventListener('pointerup',release);window.removeEventListener('pointercancel',cancel)}
 },[audio])
 useEffect(()=>{
  if(!running)return
  function hide(){if(document.hidden){live.current.freeze();pause(true)}}
  document.addEventListener('visibilitychange',hide)
  const music=setInterval(()=>audio.play('theme'),400)
  const tick=setInterval(()=>{
   const s=seconds(g)
   advance(g,performance.now()-anchor.current,live.current.event)
   if(!g.free&&s<=6&&seconds(g)!==s&&!g.end)audio.play('tick')
   refresh()
  },75)
  return ()=>{clearInterval(tick);clearInterval(music);document.removeEventListener('visibilitychange',hide)}
 },[running,g,audio])
 useEffect(()=>{if(fx){const t=setTimeout(()=>setFx(null),2700);return ()=>clearTimeout(t)}},[fx])
 useEffect(()=>{if(giant){const t=setTimeout(()=>setGiant(null),1780);return ()=>clearTimeout(t)}},[giant])
 const won=g?.end==='won',mood=scares.includes(fx?.k)?'scared':fx?.k==='pick'?'joy':'happy'
 if(view!=='classic')return <Wild {...{back,record,save,audio,muted}} showGuide={view==='intro'} contract={()=>setView('classic')} toggle={()=>{audio.start();audio.mute(!muted);mute(!muted);if(muted)audio.play('select')}}/>
 return <div className="mgGame"><style>{css}</style>
  <div className="mgBar">
   <button disabled={busy} onClick={book?toggleBook:g?menu:()=>setView('modes')}>← {book?'Back':g?'Garden':'Modes'}</button>
   <b>{book?'Mutation Book':'Morel’s Garden'}</b>
   <div/>
   {!book&&<button disabled={busy} className="mgBookButton" onClick={toggleBook}>Book {known.length}/72</button>}
   <button onClick={()=>{audio.start();audio.mute(!muted);mute(!muted);if(muted)audio.play('select')}}>Sound {muted?'off':'on'}</button>
   {g&&!g.end&&!book&&<button data-game-pause className="mgPause" aria-label={paused?'Resume':'Pause'} onClick={()=>{if(paused)resume();else{freeze();pause(true)}}}>{paused?'▶':'Ⅱ'}</button>}
  </div>
  <div className="mgStage">
   <Sky/>
   {book?<Book known={known} close={toggleBook}/>:!g?<Menu {...{start,level,setLevel,best,busy,error}}/>:
    <div className="mgPlay">
     <div className="mgStatus">
      <span data-mood={mood}><Plant mascot mood={mood}/></span>
      <div role="status" key={fx?.key}>{fx?.text||(tool<0?'Pick a seed below, then tap a pot.':tool<6?'Tap a pot to plant '+seeds[tool]+'.':'Tap a seeded pot. Two doses make a rare. Three go boom!')}</div>
      <b data-low={!g.free&&seconds(g)<=10}>{g.free?'∞':seconds(g)+'s'}<small>{g.free?'Free grow':levels[g.level]}</small></b>
     </div>
     <section className="mgControls" inert={!running}>
     <div className="mgGoals">{g.free?<b>Pick new creatures for your book · {g.harvested} picked</b>:g.goals.map((id,i)=><Goal key={id} {...{g,id,i,known,use}}/>)}</div>
     <div className="mgPlots">{g.slots.map((p,i)=><Plot key={i} {...{g,p,i,use,fx,tool}}/>)}</div>
     <Belt tool={tool} choose={choose}/>
     </section>
     {giant&&running&&<div key={giant.key} className="mgGiant"><Plant id={giant.id} mood="joy"/></div>}
     {(paused||g.end)&&<div className="mgOverlay">
      <div className="mgPaper">
       <Plant mascot mood={paused?'happy':won?'joy':'scared'}/>
       <strong>{paused?'Garden paused':won?'Blooming brilliant!':'Time’s up!'}</strong>
       <p>{paused?'Your plants can wait.':won?(g.newBest?'New best! ':'All three picked in ')+recordTime(90000-g.limit+g.time):'You picked '+g.goals.filter(x=>g.found.includes(x)).length+' out of 3. Try growing them together!'}</p>
       {paused&&<button className="mgPrimary" disabled={busy} onClick={resume}>Resume</button>}
       <button className={paused?'mgFree':'mgPrimary'} disabled={busy} onClick={()=>start(g.level)}>{busy?'Planting…':paused?'Restart':won?'Play again':'Try again'}</button>
       <button className="mgFree" disabled={busy} onClick={menu}>Home</button>
       {error&&<div role="alert">{error}</div>}
      </div>
     </div>}
    </div>}
  </div>
 </div>
}

