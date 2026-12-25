import {useGameTime} from './game-menu'
import React,{useState,useEffect,useRef} from 'react'
import {announceResult} from './result-banner'
function useRound(){return [async (_,ready)=>ready({}),null]}
import {levels} from './levels'
import {world,step,ball,part,rad,clamp,tools,tips,colors,ink,tiers,tier,starts,lengthOf} from './machine'
import {cover,render,drawPart} from './machine-art'
import {machineAudio} from './machine-audio'

const stars=n=>'★'.repeat(n)+'☆'.repeat(3-n)
function Sketch({id}){
 const ref=useRef()
 useEffect(()=>{
  let frame
  const c=ref.current.getContext('2d')
  c.scale(2,2);c.lineJoin=c.lineCap='round'
  if(id==null){
   function show(t){cover(c,t/1000);frame=requestAnimationFrame(show)}
   show(0)
  }else{
   c.translate(25,18);c.scale(.63,.63)
   drawPart(c,part(id,0,0,id===0?-17:0),1,0,true)
  }
  return()=>cancelAnimationFrame(frame)
 },[id])
 return <canvas aria-hidden="true" ref={ref} width={id==null?720:100} height={id==null?570:72}/>
}
function Prof({children}){
 return <div className="gmProf"><svg viewBox="0 0 78 76" aria-hidden="true" fill="white" stroke="#201d26" strokeWidth="3" strokeLinejoin="round" strokeLinecap="round">
  <path d="M14 53Q1 46 9 34L3 21L18 22L16 6L31 15L40 2L45 16L64 6L61 25L74 24L66 40Q76 55 58 56" fill="#bcddff"/>
  <path d="M17 72Q18 50 38 50Q60 49 61 72Z"/><path d="M29 59L37 70L47 59" fill="#ff796a"/>
  <path d="M13 41Q13 20 37 20T63 42Q62 60 39 60T13 41" fill="#ffdd9c"/>
  <path d="M4 36L70 34"/>{[25,51].map(x=><g key={x}><circle cx={x} cy="36" r="12"/><circle cx={x+2} cy="37" r="3" fill="#201d26"/></g>)}
  <path d="M32 51q5 7 11 0M56 26l-10 -3M19 25l8 -3" fill="none"/>
 </svg><span>{children}</span></div>
}
export function GravityMachine({begin,win,player,activity}){
 const storage='machine:v1:'+player
 const [best,record]=useState(()=>{try{return JSON.parse(localStorage.getItem(storage))||{}}catch{return {}}})
 const [page,setPage]=useState('home'),[tab,setTab]=useState(0)
 const [audio]=useState(machineAudio)
 useEffect(()=>()=>audio.close(),[])
 const count=j=>levels.slice(starts[j],starts[j+1]).filter((_,i)=>best[starts[j]+i]).length
 const open=j=>!j||count(j-1)>=4
 const total=levels.reduce((n,_,i)=>n+(best[i]||0),0)
 function save(i,n){
  const next={...best,[i]:Math.max(best[i]||0,n)}
  record(next);try{localStorage.setItem(storage,JSON.stringify(next))}catch{}
 }
 const board=typeof page==='number'
 return <div className="gm" onPointerDown={audio.start}>
 <div className="gmHead">
 {page!=='home'&&<button className="gmBack" onClick={()=>setPage(board&&page>=0?'levels':'home')}>‹ {board&&page>=0?'Levels':'Menu'}</button>}
 <strong>{board?page<0?'Sandbox':(page+1)+'. '+levels[page].name:page==='home'?'Mischief Science Club':'Puzzle book'}</strong>
 <span>{!board?'★ '+total+'/90':page>=0?tiers[tier(page)]+' · '+ink[tier(page)]+' Ink':'Free play'}</span></div>
 {page==='home'?<div className="gmHome gmPaper">
 <div className="gmPoster"><Sketch/><span>Fig. 01 &nbsp; The bounce test</span></div>
 <div className="gmTitle"><div className="gmTape">30 puzzles · infinite builds</div><h3>Gravity<br/>Machine<span>!</span></h3>
 <p>One tiny ball. A box of strange parts.<br/>What could possibly go wrong?</p>
 <div className="gmActions"><button className="gmBtn sunshine" onClick={()=>setPage('levels')}>Puzzle mode ↗</button><button className="gmBtn sea" onClick={()=>setPage(-1)}>Sandbox ↗</button></div></div></div>
 :page==='levels'?<div className="gmBook gmPaper">
 <div className="gmTabs">{tiers.map((s,j)=><button key={s} aria-pressed={tab===j} onClick={()=>setTab(j)}>{s}<small>{count(j)}/{starts[j+1]-starts[j]}</small></button>)}</div>
 <div className="gmGrid">{levels.map(({name},i)=>tier(i)===tab&&<button key={i} disabled={!open(tab)} onClick={()=>setPage(i)}><b>{String(i+1).padStart(2,'0')}</b>{name}<span>{open(tab)?stars(best[i]||0):'Locked'}</span></button>)}</div>
 <Prof>{!open(tab)?'Solve any four '+tiers[tab-1]+' puzzles to unlock this page.':ink[tab]+' Ink per win, up to your daily limit. '+(tab<3?'Solve four here to open '+tiers[tab+1]+'.':'Make me proud!')}</Prof></div>
 :<Bench storage={storage+':build'} key={page} i={page} best={best[page]} save={save} next={()=>{const j=page+1;if(j<30&&open(tier(j))){setTab(tier(j));setPage(j)}else setPage('levels')}} audio={audio} begin={begin} activity={activity} win={win}/>}
 </div>
}
const starter=()=>[part(0,168,166,27),part(1,319,328,25),part(8,525,298),part(8,668,82,90),part(10,655,330),part(10,535,363),part(11,160,48)]
function Bench({storage,i,best,save,next,audio,begin,activity,win}){
 const playTime=useGameTime()
 const L=levels[i],free=!L
 const [saved]=useState(()=>{try{return free&&JSON.parse(localStorage.getItem(storage))}catch{return null}})
 const [pieces,put]=useState(()=>{
  if(!free)return []
  try{
   const items=saved?.parts
   if(Array.isArray(items)&&items.every(p=>Array.isArray(p)&&p.length>=5&&p.every(n=>Number.isFinite(n)&&Math.abs(n)<5000)&&Number.isInteger(p[0])&&p[0]>=0&&p[0]<=12))return items
  }catch{}
  return starter()
 })
 const [tool,choose]=useState(free?11:L.hint[0]),[sel,select]=useState(-1)
 const [mode,setMode]=useState('edit'),[speed,setSpeed]=useState(saved?.slow ? .25 : 1),[g,setG]=useState(L?.g??(Number.isInteger(saved?.g)?clamp(saved.g,-100,100):40))
 const [score,setScore]=useState(0),[say,talk]=useState(''),[hint,setHint]=useState(false),[rev,refresh]=useState(0)
 const [start,status]=useRound(begin)
 const canvas=useRef(),drag=useRef(),preview=useRef(),sim=useRef(),ticket=useRef(),logs=useRef([]),trace=useRef([]),aim=useRef(),wait=useRef(false)
 const active=mode!=='edit',running=mode==='run',selected=pieces[sel],type=selected?.[0]??tool
 const available=id=>free?Infinity:L.kit.filter(n=>n===id).length-pieces.filter(p=>p[0]===id).length
 const palette=free?[11,12,13,...tools.slice(0,11).map((_,n)=>n)]:[...new Set(L.kit)]
 const message=say||(free?tips[type]:i===0&&!pieces.length?'Tap the dotted ramp, then Run. Catch the ball in the mint cup!':L.rings.length?'Collect the numbered stars in order and land in the cup.':'Guide the '+(L.start[2]?'metal ':'')+'ball into the cup.')
 function snapshot(){logs.current.push(pieces);if(logs.current.length>70)logs.current.shift()}
 function reset(){
  wait.current=false;drag.current=null;sim.current=null;aim.current=null;setMode('edit');talk('');setScore(0);refresh(v=>v+1)
 }
 function update(next,id=sel){setHint(false);put(next);select(id);talk('');if(id>=0)choose(next[id][0])}
 function edit(k,v){
  const next=pieces.slice();next[sel]=[...selected];next[sel][k]=v;update(next)
 }
 function run(){
  audio.start()
  if(active){setMode(running?'pause':'run');return}
  if(wait.current)return
  if(!free&&!pieces.length)return talk('Choose a part and tap the paper to place it.')
  if(!free&&pieces.filter(p=>p[0]===8).length%2)return talk('A portal needs its partner!')
  const launch=r=>{
   wait.current=false;ticket.current=r;sim.current=world(L,pieces,g);trace.current=[];select(-1)
   talk(free?'Flick a ball onto the paper. Tap Edit to rebuild.':'');setMode('run')
   if(free)choose(11)
  }
  if(free)launch(null)
  else{
   wait.current=true
   start('game:'+activity+':'+i,launch).finally(()=>{wait.current=false;refresh(v=>v+1)})
  }
 }
 function finish(w){
  setMode('end')
  if(w.end==='win'){
   const n=Math.max(1,3-Math.max(0,pieces.length-L.par))
   setScore(n);save(i,n);audio.play('win')
   talk(['Newton wants your autograph.','That’s going in my notebook!','Pure genius. Probably.'][Math.floor(Math.random()*3)])
   win(ink[tier(i)],{...ticket.current,moves:pieces})
  }else{
   announceResult(false)
   talk(w.end==='Swallowed!'?'The vortex ate your homework.':w.end==='Glued!'?'Sticky situation! Try a different angle.':w.stars<L.rings.length?'Missed star '+(w.stars+1)+'. Follow the dotted trail.':'So close! Adjust your parts and try again.')
  }
 }
 const current=useRef()
 current.current={finish,mode,g,speed,sel,tool,hint}
 useEffect(()=>{
  if(!active)sim.current=world(L,pieces,g)
 },[active,pieces,rev,g])
 useEffect(()=>{
  let frame,last=playTime.now(),debt=0
  const c=canvas.current.getContext('2d');c.setTransform(2,0,0,2,0,0)
  function draw(stamp){
   if(playTime.paused){frame=requestAnimationFrame(draw);return}
   const now=playTime.at(stamp)
   const w=sim.current,o=current.current,sec=now/1000,delta=Math.max(0,Math.min(100,now-last))
   last=now
   if(w){
    if(o.mode==='run'&&!w.end){
     debt+=delta*.12*o.speed
     while(debt>=1&&!w.end){
      debt--
      step(w,(s,x,y)=>{
       if(w.effects.length<52)w.effects.push({s,x,y,t:sec})
       audio.play(s)
      })
      if(free&&w.gravity!==o.g){o.g=w.gravity;setG(w.gravity)}
      if(!free&&w.t%5===0&&w.balls[0])trace.current.push([w.balls[0].x,w.balls[0].y])
      if(w.end)o.finish(w)
     }
    }else debt=0
    w.effects=w.effects.filter(e=>sec-e.t<.6)
    const edit=o.mode==='edit'
    render(c,w,{preview:preview.current,active:!edit,select:o.sel,trace:edit?trace.current:null,aim:aim.current,ghost:edit&&((!piecesRef.current.length&&i===0)||o.hint)?L?.hint:null},sec)
   }
   frame=requestAnimationFrame(draw)
  }
  frame=requestAnimationFrame(draw)
  const pause=()=>{if(document.hidden)setMode(m=>m==='run'?'pause':m)}
  document.addEventListener('visibilitychange',pause)
  return()=>{cancelAnimationFrame(frame);document.removeEventListener('visibilitychange',pause)}
 },[])
 const piecesRef=useRef(pieces);piecesRef.current=pieces
 const point=e=>{
  const r=canvas.current.getBoundingClientRect()
  return [clamp(Math.round(800*(e.clientX-r.left)/r.width),20,780),clamp(Math.round(440*(e.clientY-r.top)/r.height),20,420)]
 }
 const hit=(p,x,y)=>{
  const [id,px,py,a]=p,dx=x-px,dy=y-py,c=Math.cos(rad*a),s=Math.sin(rad*a)
  return id<5?Math.abs(dx*c+dy*s)<=lengthOf(p)/2+9&&Math.abs(dy*c-dx*s)<23:Math.hypot(dx,dy)<30
 }
 function snap(id,x,y){
  return L&&(hint||i===0)&&!pieces.length&&id===L.hint[0]&&hit(L.hint,x,y)?L.hint.slice():part(id,x,y)
 }
 function down(e,from=null){
  if(drag.current||wait.current||mode==='end'||active&&!free)return
  e.currentTarget.setPointerCapture(e.pointerId)
  const [x,y]=point(e)
  if(from!==null){
   choose(from);select(-1);talk(tips[from]);drag.current={from,id:e.pointerId};return
  }
  if(active&&tool!==11&&tool!==12)return
  let index=active||tool===13?-1:pieces.findLastIndex(p=>hit(p,x,y))
  if(index>=0){
   const p=pieces[index]
   snapshot();choose(p[0]);select(index);talk(tips[p[0]])
   drag.current={index,id:e.pointerId,dx:p[1]-x,dy:p[2]-y};return
  }
  if(!available(tool))return talk('All used! Drag the one on the board or pick another part.')
  drag.current={id:e.pointerId,x,y,draw:tool===13,throw:tool===11||tool===12}
  if(!active)snapshot()
  if(!drag.current.draw&&!drag.current.throw){
   const p=snap(tool,x,y)
   drag.current.index=pieces.length;drag.current.dx=p[1]-x;drag.current.dy=p[2]-y
   update([...pieces,p],pieces.length);audio.play('Pop!')
  }
 }
 function move(e,end=false){
  if(playTime.paused){drag.current=preview.current=null;return}
  const d=drag.current;if(!d||d.id!==e.pointerId)return
  const [x,y]=point(e)
  if(end){drag.current=null;aim.current=null;preview.current=null}
  if(d.from!=null){
   const r=canvas.current.getBoundingClientRect()
   if(!end&&d.from!==13)preview.current=snap(d.from,x,y)
   if(end&&e.clientX>=r.left&&e.clientX<=r.right&&e.clientY>=r.top&&e.clientY<=r.bottom){
    if(active){if(d.from===11||d.from===12)sim.current.balls.push(ball(x,y,d.from===12));return}
    if(d.from===13)return
    snapshot();update([...pieces,snap(d.from,x,y)],pieces.length);audio.play('Pop!')
   }
  }else if(d.throw){
   if(!end){aim.current=[d.x,d.y,x,y];return}
   const u=(x-d.x)*4,v=(y-d.y)*4
   if(active)sim.current.balls.push(ball(d.x,d.y,tool===12,u,v))
   else update([...pieces,[tool,d.x,d.y,0,2,0,u,v]],pieces.length)
   audio.play('Pop!')
  }else if(d.draw){
   const dx=x-d.x,dy=y-d.y,len=Math.hypot(dx,dy)
   if(len>=(end?3:22)){
    const p=[0,d.x+dx/2,d.y+dy/2,Math.atan2(dy,dx)/rad,2,len+12]
    put(prev=>[...prev,p]);d.x=x;d.y=y;select(-1)
   }
  }else{
   const next=pieces.slice(),p=next[d.index]?.slice();if(!p)return
   p[1]=clamp(x+d.dx,20,780);p[2]=clamp(y+d.dy,20,420);next[d.index]=p;put(next)
  }
 }
 const locked=!!status&&wait.current
 return <div className={'gmBench'+(free?' gmFree':'')}>
  <div className="gmControls">
   <button className="gmBtn sunshine" disabled={locked||mode==='end'} onClick={run}>{mode==='end'?'Done':running?'Ⅱ Pause':active?'▶ Resume':'▶ Run'}</button>
   <button className="gmBtn" disabled={locked} onClick={()=>{if(!active){snapshot();update([],-1);trace.current=[]}reset()}}>{active?'↺ Edit':'Clear'}</button>
   <button className="gmBtn" disabled={locked||active||!logs.current.length} onClick={()=>update(logs.current.pop(),-1)}>↶ Undo</button>
   {free?<><button className="gmBtn" disabled={active} onClick={()=>{try{localStorage.setItem(storage,JSON.stringify({parts:pieces,g,slow:speed<1}));talk('Saved on this device. Your build will open next time.')}catch{talk('Couldn’t save on this device.')}}}>Save</button><label>Gravity <input type="range" min="-100" max="100" value={g} onChange={e=>{const v=+e.target.value;setG(v);if(sim.current)sim.current.gravity=v}}/>{g}</label><button className="gmBtn" onClick={()=>{setG(0);sim.current.gravity=0}}>Zero G</button><button className="gmBtn" aria-pressed={speed<1} onClick={()=>setSpeed(speed===1?.25:1)}>¼ speed</button></>:<><span className="gmPar">★★★ in {L.par} {L.par===1?'part':'parts'} · Best {best||0}/3</span><button className="gmBtn" disabled={active} onClick={()=>{setHint(true);choose(L.hint[0]);select(-1);talk('Try the faded '+tools[L.hint[0]].toLowerCase()+' first. '+L.hint[3]+'° · Power '+L.hint[4])}}>Hint</button></>}
  </div>
  <div className="gmLayout">
   <div className="gmField gmPaper">
    <canvas ref={canvas} aria-label="Gravity Machine build area" width="1600" height="880" onPointerDown={e=>down(e)} onPointerMove={e=>move(e)} onPointerUp={e=>move(e,true)} onPointerCancel={()=>{drag.current=null;aim.current=null}}/>
    {mode==='pause'&&<button className="gmBtn gmPaused" onClick={run}>▶ Resume</button>}
    {mode==='end'&&<div className="gmFinish"><strong>{score?stars(score):'One more go?'}</strong><button className="gmBtn" onClick={reset}>↺ Edit</button>{!!score&&<button className="gmBtn sea" onClick={next}>{i===29?'Levels':'Next'} →</button>}</div>}
   </div>
   <div className="gmTray">
    <div className="gmLabel">{free?'Parts · ∞':'Parts · '+(L.kit.length-pieces.length)+' left'}</div>
    <div className="gmParts">{palette.map(id=><button key={id} title={tips[id]} aria-label={tools[id]} aria-pressed={id===tool} style={{'--tint':colors[id]}} disabled={locked||active&&(!free||id!==11&&id!==12)||!available(id)} onPointerDown={e=>down(e,id)} onPointerMove={e=>move(e)} onPointerUp={e=>move(e,true)} onPointerCancel={()=>{drag.current=null;preview.current=null}} onClick={e=>{if(!e.detail){choose(id);select(-1);talk(tips[id])}}}><Sketch id={id}/>{tools[id]}{!free&&<sup>{available(id)}</sup>}</button>)}</div>
    {!active&&selected&&<div className="gmTune">
     {![6,7,9,10,11,12].includes(type)&&<label>Angle {Math.round(selected[3])}°<input type="range" min="-180" max="180" step="5" value={selected[3]} onPointerDown={snapshot} onChange={e=>edit(3,+e.target.value)}/></label>}
     {[1,2,3,5,6,7,8,10].includes(type)&&<label>Power {selected[4]}<input type="range" min="1" max="4" value={selected[4]} onPointerDown={snapshot} onChange={e=>edit(4,+e.target.value)}/></label>}
     <button className="gmBtn" onClick={()=>{snapshot();update(pieces.filter((_,k)=>k!==sel),-1)}}>Remove</button>
    </div>}
   </div>
  </div>
  <Prof>{status||message}</Prof>
 </div>
}
