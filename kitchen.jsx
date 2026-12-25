import React,{useEffect,useRef,useState} from 'react'
import {announceResult} from './result-banner'
function useRound(){return [async (_,ready)=>ready({}),null]}
import {machineAudio} from './machine-audio'
import {Ingredient,Burger,Friend,Bug,Pan} from './kitchen-art'
import {shift,tick,act,burnTime,remaining,ready,poured,food,names,ranks,rewards,cookTime} from './kitchen-game'

const target=id=>id===5?'grill':id===2||id===3?'board':'plate'
const phrases=['','Can I get a donut in that?','Veggies only, please!','I’m on the clock!','Boo! I might vanish…','I might change my drink.']
const chatter=[
 ['My tummy’s tweeting!','Hurry up, chef!','I’m about to fly!'],
 ['Smells good over here.','Any minute now…','My leaves are wilting!'],
 ['Tick, tock!','Time’s running out!','My bus is here!'],
 ['I can smell the fries!','Boo! Still waiting…','I’m fading away!'],
 ['Make it snappy, mate!','The tide’s turning!','My ship’s leaving!']
]
function banter(s,age){
 const {who,limit}=s.order
 if(s.fire)return 'Whoa! Tap the flames!'
 if(s.steal)return 'Quick, stop Bruno!'
 if(s.gone)return 'Poof! Back in a sec…'
 if(s.now<s.until)return s.said
 if(who===5&&s.changed&&age<4400)return 'Actually, make that '+food[s.order.drink]+'!'
 if(age<2000)return phrases[who]
 return chatter[who-1][age>limit*.78?2:age>limit*.48?1:0]
}
const events={swap:'flip',yum:'serve',late:'fire',toss:'fire',rush:'serve',swat:'pick'}
function readBest(key){try{return JSON.parse(localStorage.getItem(key))||{}}catch{return {}}}
export function Kitchen({begin,pay,Pal,player,back}){
 const key='bruno:shifts:'+player
 const [best,record]=useState(()=>readBest(key)),[level,difficulty]=useState(1),[paused,pause]=useState(false)
 const [launch,status]=useRound(begin),[audio]=useState(machineAudio),[sound,mute]=useState(true)
 const [,paint]=useState(0),refresh=()=>paint(x=>x+1)
 const game=useRef(null),clock=useRef(0),drag=useRef(null),[held,hold]=useState(null)
 const s=game.current,open=s?.status==='playing'
 function fx(id){if(sound)audio.play(events[id]||id)}
 function start(){
  audio.start()
  launch('kitchen:'+level,run=>{
   const round=shift(level,run.seq)
   round.ticket=run.ticket
   game.current=round;clock.current=performance.now()
   hold(null);pause(false);refresh();fx('serve')
  })
 }
 function finish(){
  if(s.reported||s.status==='playing')return
  s.reported=true
  const won=s.status==='won'
  announceResult(won)
  const old=best[level]||{},next={...best,[level]:{score:Math.max(old.score||0,s.served),time:won?Math.min(old.time||90000,s.now):old.time,combo:Math.max(old.combo||0,s.best)}}
  record(next);try{localStorage.setItem(key,JSON.stringify(next))}catch{}
  if(won)pay(rewards[level],{ticket:s.ticket,moves:s.moves})
 }
 function advance(){
  if(!open||paused||game.current!==s)return
  tick(s,performance.now()-clock.current,fx);finish()
 }
 function press(id){
  if(!open||paused)return
  advance()
  if(s.status!=='playing')return
  act(s,id,fx);finish();refresh()
 }
 function toggle(){
  if(!paused)advance()
  else clock.current=performance.now()-s.now
  drag.current=null;hold(null);pause(!paused)
 }
 function menu(){game.current=null;hold(null);pause(false);refresh()}
 useEffect(()=>()=>audio.close(),[])
 useEffect(()=>{
  if(!open||paused)return
  const timer=setInterval(()=>{advance();refresh()},50)
  const hide=()=>{if(document.hidden)toggle()}
  document.addEventListener('visibilitychange',hide)
  return()=>{clearInterval(timer);document.removeEventListener('visibilitychange',hide)}
 },[open,paused,s,sound])
 function move(e){
  const d=drag.current
  if(!d||d.pointer!==e.pointerId)return
  if(Math.hypot(e.clientX-d.x,e.clientY-d.y)>7)d.moved=true
  if(!d.moved)return
  const box=e.currentTarget.closest('.bk').getBoundingClientRect()
  hold({id:d.id,x:e.clientX-box.x,y:e.clientY-box.y})
 }
 function up(e){
  const d=drag.current
  if(!d||d.pointer!==e.pointerId)return
  drag.current=null;hold(null)
  if(!d.moved||document.elementFromPoint(e.clientX,e.clientY)?.closest('[data-zone]')?.dataset.zone===target(d.id))press(d.id)
  else{s.said='Drop '+food[d.id].toLowerCase()+' on the '+target(d.id)+'.';s.until=s.now+1300;refresh()}
 }
 const high=best[level]
 const order=s?.order,who=order?.who,age=s?s.now-s.start:0
 const left=s?remaining(s):0,low=left<3500
 const response=s&&(age<0||!open)?s.result:null
 const heat=s?.grill==null?0:s.now-s.grill
 const phase=!!s&&s.fire?'burn':s&&ready(s)?'ready':s?.grill!=null?'cooking':'empty'
 const message=s&&banter(s,age)
 const chef=s?.steal?'sneaking':s?.fire?'panicking':s?.now-s?.biteAt<800?'munching':s?.now-s?.resultAt<900&&s.result==='yum'?'cheering':Math.floor((s?.now||0)/2800)%2?'seasoning':'waving'
 return <div className="bk" onPointerDown={audio.start}>
 <div className="bkNav">
  <button onClick={s?menu:back}>‹ {s?'Menu':'Island'}</button>
  <strong>Bruno’s Kitchen</strong>
  <button aria-label="Kitchen sound" aria-pressed={sound} onClick={()=>mute(!sound)}>Sound {sound?'on':'off'}</button>
  {open&&<button data-game-pause onClick={toggle}>{paused?'Resume':'Ⅱ Pause'}</button>}
 </div>
 <div className="bkAwning"/>
 {!s?<div className="bkHome">
  <div className="bkPoster"><div className="bkSign">OPEN</div><Friend Pal={Pal} i={0} mood="happy"/><Burger stack={[1,2,5,4,3,8]} face/><span>✦</span><b>✦</b></div>
  <div className="bkIntro">
   <div className="bkSticker">90 seconds · 8 orders</div>
   <h3>Kitchen <i>Chaos!</i></h3>
   <p>Build each order from left to right. Three angry customers and Bruno takes your apron.</p>
   <div className="bkRanks">{ranks.map((name,i)=><button key={name} aria-pressed={level===i} disabled={i===3&&!best[2]?.time} onClick={()=>difficulty(i)}>{name}<small>{i===3&&!best[2]?.time?'Win Hard':rewards[i]+' Ink'}</small></button>)}</div>
   <div className="bkStart"><button className="bkPrimary" disabled={!!status&&status.props.children==='Getting ready…'} onClick={start}>Start shift →</button>
   <span>{status||(high?'Best · '+high.score+'/8'+(high.time?' in '+(high.time/1000).toFixed(1)+'s':''):'Final 15s · Rush hour!')}</span></div>
  </div>
  <div className="bkGuide"><span><b>1</b> Tap or drag ingredients</span><span><b>2</b> Chop twice · Grill until green</span><span><b>3</b> Pour a drink and serve</span></div>
 </div>:<>
 <div className={'bkStats'+(s.rush?' rushing':'')}>
  <strong>{s.rush?'RUSH! ':''}{Math.ceil((90000-s.now)/1000)}s</strong><span>{s.served} / 8 served</span><span>Angry {s.mad}/3</span><span>{s.combo?'×'+s.combo+' combo':ranks[level]}</span>
 </div>
 <div className={'bkKitchen'+(paused?' resting':'')} inert={paused||!open}>
 <div className={'bkWindow'+(s.fire?' flaming':'')}>
  <div className="bkCloud"/><div className="bkCloud right"/>
  <div className="bkTiles"/>
  <div className={'bkCustomer guest'+who+(s.gone?' vanished':'')+(low?' impatient':'')} key={s.index}><Friend Pal={Pal} i={who} mood={low?'cross':''}/><i key={message} className="bkGesture" aria-hidden="true">{low?'!!':who===1?'♪':who===2?'✿':who===3?'…':who===4?'?':'!'}</i></div>
  <div className={'bkBubble'+(low?' low':'')} key={'order'+s.index}>
   <div className="bkSay"><strong>{names[who]}</strong><span aria-live="polite" key={message}>{message}</span></div>
   <div className="bkTicket">{[...order.recipe,order.drink].map((id,j)=><div key={j+'-'+id} className={(j===order.recipe.length?(poured(s)&&s.drink===id):s.stack[j]===id)?'done':j<s.stack.length?'miss':''}>
   <Ingredient id={id}/><small>{food[id]}</small></div>)}</div>
   <div className="bkPatience" aria-label="Patience"><div style={{width:Math.min(100,left/order.limit*100)+'%'}}/></div>
  </div>
  <button className={'bkChef '+chef} onClick={()=>press(15)} aria-label="Stop Bruno" disabled={!s.steal}>
   <Friend Pal={Pal} i={0} mood={s.steal?'happy':''}/><svg viewBox="0 0 48 68" className="bkPaw" aria-hidden="true" stroke="#201a1d" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
    {chef==='seasoning'&&<g transform="rotate(-30 20 24)"><rect x="12" y="6" width="19" height="28" rx="6" fill="#fff"/><path fill="#ff8267" d="M11 26h21v8H11Z"/><path className="bkSalt" d="M12 41l-1 1m10 3v2m-8 5v1" stroke="white" strokeWidth="4"/></g>}
    <path fill="white" d="M42 61Q25 70 9 42C-1 21 22 18 26 24Q31 25 31 36L42 45Z"/><path d="M14 26l2 5m5-6 1 4"/>
   </svg>{chef==='panicking'&&<i className="bkSweat"/>}
  </button>
 </div>
 <div className="bkCounter">
  <button className="bkStation" data-zone="board" aria-label="Chop" data-lit={held&&target(held.id)==='board'} onClick={()=>press(9)}>
   <span className="bkBoard">
    {s.board!==0?<Ingredient id={s.board}/>:<i/>}
    <svg key={s.chops} className={'bkKnife'+(s.chops?' chopping':'')} viewBox="0 0 94 50" fill="#eee" stroke="#211b1d" strokeWidth="3.5" strokeLinejoin="round"><path d="M5 9h53v26H30Q7 35 5 9Z"/><path fill="#b97551" d="M56 8h29q11 5 0 13H56Z"/></svg>
   </span>
   <strong>{s.board?'Chop '+s.chops+'/2':'Board'}</strong>
  </button>
  <button data-zone="grill" data-lit={held&&target(held.id)==='grill'} className={'bkStation '+phase} aria-label="Grill" onClick={()=>press(10)}>
   <span className="bkGrill"><Pan hot={phase!=='empty'} burn={s.fire}/>{(phase==='cooking'||phase==='ready')&&<Ingredient id={5}/>}</span>
   <strong>{s.fire?'Put out!':phase==='ready'?'Take it!':phase==='cooking'?'Cooking…':'Grill'}</strong>
   {phase!=='empty'&&<div className="bkHeat"><i style={{left:Math.min(100,heat/burnTime(s)*100)+'%'}}/><span style={{left:cookTime/burnTime(s)*100+'%'}}/></div>}
  </button>
  <div className="bkStation bkPlate" data-zone="plate" data-lit={held&&target(held.id)==='plate'}>
   <div className="bkDish"/><Burger stack={s.stack}/>
   <button onClick={()=>press(14)} disabled={!s.stack.length&&!s.board}>↶ Undo</button>
  </div>
  <div className="bkDrinks" role="group" aria-label="Drink station">
   {[11,12].map(id=><button aria-label={food[id]} aria-pressed={id===s.drink} key={id} className={id===s.drink?'chosen':''} onClick={()=>press(id)}>
   <span className="bkGlass"><Ingredient id={id}/>{id===s.drink&&!poured(s)&&<i className="bkPour"/>}</span>
   <small>{food[id]}</small>
   {id===s.drink&&<><i style={{width:Math.min(100,(s.now-s.poured)/9)+'%'}}/>{!!poured(s)&&<b className="bkCheck">✓</b>}</>}</button>)}
  </div>
  {s.stolen&&s.now-s.biteAt<570&&<span className="bkSnack"><Ingredient id={s.stolen}/></span>}
  {s.bug&&<button className="bkBug" aria-label="Shoo bug" onClick={()=>press(18)}><Bug/></button>}
 </div>
 <div className="bkPantry">
  {[1,2,3,4,5,6,7,8].map(id=><button key={id} aria-label={food[id]} onPointerDown={e=>{if(drag.current||e.button!==0)return;e.currentTarget.setPointerCapture(e.pointerId);drag.current={id,pointer:e.pointerId,x:e.clientX,y:e.clientY}}} onPointerMove={move} onPointerUp={up} onPointerCancel={()=>{drag.current=null;hold(null)}} onClick={e=>{if(!e.detail)press(id)}}><Ingredient id={id}/>{food[id]}</button>)}
  <button className="bkPrimary" disabled={s.gone||age<0} onClick={()=>press(13)}>Serve ↗</button>
 </div>
 {response&&<div className={'bkReaction '+response} key={s.index+'-'+s.resultAt}>{response==='toss'&&<Burger stack={[1,2,5,4,8]}/>}<b>{response==='yum'?'Yum!':response==='late'?'Too slow!':'Wrong order!'}</b></div>}
 {s.rush&&s.now<76250&&<b className="bkRush">RUSH HOUR!</b>}
 {held&&<div className="bkDrag" style={{left:held.x,top:held.y}}><Ingredient id={held.id}/></div>}
 </div>
 {(paused||!open)&&<div className="bkCover"><div className="bkSlip">
  <Friend Pal={Pal} i={0} mood={paused?'':s.status==='won'?'happy':'cross'}/>
  <h3>{paused?'On a break':s.status==='won'?'Chef’s kiss!':s.status==='fired'?'You’re fired!':'Time’s up!'}</h3>
  <p>{s.served}/8 served · Best combo ×{s.best}</p>
  {status}
  <div>{paused&&<button className="bkPrimary" onClick={toggle}>Resume</button>}<button onClick={start}>{paused?'Restart':'Play again'}</button><button onClick={menu}>Menu</button></div>
 </div></div>}
 </>}
 </div>
}
