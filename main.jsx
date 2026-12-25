import {BooAttic} from './boo-attic'
import './lens'
import {GameDialog,useGameTime,touchGames} from './game-menu'
import {Garden} from "./garden"
import './mischief-hero'
import Race,{RaceArt} from './race'
import {Boathouse} from './boat'
import {Kitchen} from './kitchen'
import {GravityMachine} from './gravity'
import {ResultBanner,announceResult} from './result-banner'
import Impossible,{ButtonArt} from './impossible'
import Blink,{BlinkArt} from './blink'
import {navigation} from './navigation'
import {InkHistory,useInkArchive} from './history'
import {recordInk} from './economy'
import Cameo,{CameoSettings} from './cameo'
import {Temp} from './temp'
import {Wheel,SpinMark} from './wheel'
import {credit,budget} from './economy'
import {Nook} from './nook'
import {Celebration} from "./celebration"
import {Stickers,ownedStickers,total} from './stickers'
import {Wardrobe,Hanger} from './wardrobe'
import {Shop} from './shop'
import {initShop} from './catalog'
import {Figure,Studio} from './avatar'
import {Jar} from './cookies'
import {Gauntlet} from './trials'
import {store} from './store'
import {Lids} from './doodle-crew-footer'
import {useClock,Earth} from './clock'
import {Hut,Island,Drop,Squiggle,rooms} from './island'
import {Room} from './rooms'
import {Pet,Blob} from './pet'
import {Chaos} from './chaos'
import React,{useState as state,useEffect as effect,useRef as ref} from 'react'
import {createRoot} from 'react-dom/client'
import Hero,{ART,DoodleIcon as Icon,DEFAULT_CREW as crew} from './doodle-crew-footer'
// Keep a narrow browser or a touch-enabled laptop with a trackpad on desktop games.
// Slot 2 keeps the same sticker and progress on all devices.
const games=['Don\u2019t Blink','Quick Draw!',touchGames?'Gravity Machine':'The Impossible Button','Snack Attack','Excuse Machine','Avatar Maker'], cats=['Games','Games','Games','Games','Toys','Create'], colors=['#ffe58a','#ffb7aa','#afe0fa','#bceacc','#d8c6ff','#ffcdeb'], icons=['plane','bolt','sparkle','sandwich','flame','portrait','star','spiral','heart','cup'], hints=['Escape the invisible maze','Finish a reaction test',touchGames?'Solve a Gravity Machine puzzle':'Catch the impossible button','Catch eight snacks','Make an excuse','Save an avatar','Meet all six friends','Find the swirl below','Tap the pink heart on the right','Win a challenge or all three cookie games in a day']
const extraNames={23:'Beat Me',24:'Doodle Alive',25:'Gravity Machine',26:'Settings'}
// Local calendar days, independent of the playground's pretend clock.
function lineup(now){
 const date=new Date(now)
 const day=(Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())-Date.UTC(2026,11,19))/86400000
 const shuffle=(cards,key)=>{
  let seed=Math.imul(key+10000,2654435761)>>>0
  for(let i=cards.length-1;i>0;i--){
   seed=(Math.imul(seed,1664525)+1013904223)>>>0
   const j=Math.floor(seed/4294967296*(i+1));[cards[i],cards[j]]=[cards[j],cards[i]]
  }
  return cards
 }
 // Replay two small queues from launch day. A game goes to the back
 // after its turn, so even the last game in one draw rests the next day.
 const launch=[0,1,2,23,4,5]
 if(!day)return launch
 const core=[3,24,...(touchGames?[]:[25]),...shuffle(launch,1)]
 const island=shuffle([10,11,12,13,14,15],17)
 const draw=(queue,n,key)=>{
  const picked=queue.splice(0,n)
  queue.push(...shuffle(picked.slice(),key))
  return picked
 }
 const days=Math.abs(day)
 let cards
 for(let d=1;d<=days;d++){
  // Leave launch games out of the first refresh as well.
  const n=d===1?core.length-6:d===2?4:3+(Math.imul(d,2654435761)>>>31)
  cards=[...draw(core,n,d*37),...draw(island,6-n,d*73)]
 }
 // Bring the upgraded machine into the phone rotation on release day.
 // Swap the two game IDs consistently from then on so the queue still rests each card.
 if(touchGames&&day>=5)cards=cards.map(i=>i===24?2:i===2?24:i)
 return shuffle(cards,day*23)
}
const isHouse=i=>i>=10&&i<=15
const houseColors=['#ffcfac','#ffe58a','#c3efd2','#bfe3ff','#dfccff','#a8e6ea']
const bios=['Carries emergency toast in both pockets.','Tiny bird. Big birthday energy.','Writes terrible jokes in the soil.','Maps places that don’t exist yet.','Practising a very polite scare.','Sails the bathtub in a cereal bowl.']

function Pal({i=0,w=85,friend=false}){
 const gaze=ref()
 effect(()=>{
   if(!friend||i!==0)return
   const face=gaze.current
   function track(e){
     if(e.pointerType==="touch"||document.documentElement.dataset.phase==="night")return
     const m=face.getScreenCTM()
     if(!m)return
     const target=new DOMPoint(e.clientX,e.clientY).matrixTransform(m.inverse())
     face.querySelectorAll('.iris').forEach((el,j)=>{
       const eye=ART.yeti.eyes[j],dx=target.x-eye.x,dy=target.y-eye.y
       const scale=eye.max/Math.max(38,Math.hypot(dx,dy))
       el.setAttribute('transform','translate('+dx*scale+' '+dy*scale+')')
     })
   }
   window.addEventListener('pointermove',track)
   window.addEventListener('pointerdown',track)
   return ()=>{window.removeEventListener('pointermove',track);window.removeEventListener('pointerdown',track)}
 },[friend,i])
 let a=ART[crew[i].kind],{l,r,t,b}=a.box
 return <svg width={w} height={w} viewBox={[l-6,t-6,r-l+12,b-t+12].join(' ')}><g ref={gaze} className="dcf-art">{a.body('url(#stripes)',friend)}{friend&&crew[i].kind==='mushroom'&&<g className="blush" stroke="none">{[-6,6].map(x=><g key={x} transform={'translate('+x+' -10.7)'}><ellipse rx="3.15" ry="2.1" fill="#ff8caa"/><path d="M-1.6 .55l.65 -1.2M-.25 .7l.7 -1.4M1.15 .55l.65 -1.2" stroke="#ed4777" strokeWidth=".56"/></g>)}</g>}<Lids art={a}/><g className="awake">{a.eyes.map(({x,y,r,pupil:p},j)=><g key={j}>{!!r&&<circle cx={x} cy={y} r={r}/>}<g className="iris"><circle className="k" cx={x} cy={y} r={p}/><circle className="dcf-glint" cx={x+p*.3} cy={y-p*.35} r={p*.32}/></g></g>)}</g>{friend&&crew[i].kind==='ghost'&&<g className="tongue"><path fill="#ff6782" strokeWidth="1.6" d="M-4 -31 Q0 -33 5 -31 L6 -24 C7 -16 -3 -16 -4 -23Z"/><path className="n thin" d="M1 -31L1 -26"/></g>}{a.front?.()}</g></svg>
}
function Avatar({v,look}){return <span className="avatar" style={{width:42,height:42,background:colors[v[1]]}}><span className="headCrop"><Figure value={v} look={look} mini/></span>{v[2]!==6&&<b><Icon kind={icons[v[2]]} size={15}/></b>}</span>}
function GravityArt(){
 return <g strokeWidth="4">
  <path d="M81 138 Q99 10 131 77 T183 118 Q197 94 229 56 T276 119" strokeDasharray="3 9" strokeWidth="3"/>
  {[[118,62,33,'#ff8052'],[175,108,26,'#fff'],[218,46,22,'#ffdf48']].map(([x,y,r,fill],j)=>
   <g key={x} transform={`translate(${x} ${y}) rotate(${j*20-20})`}>
    <g className="gravityBob" style={{animationDelay:-j*.28+'s'}}><circle r={r} fill={fill}/><path d="M-8 -4v3M8 -4v3M-6 6q6 9 12 0"/></g>
   </g>)}
 </g>
}
const previewLooks=[
 [0,0,1,2,1,1,1,0,0,1,3,0],
 [1,1,6,5,0,2,0,0,1,0,0,0],
 [2,2,2,3,2,0,0,0,0,2,0,1],
 [3,3,6,1,3,1,2,2,3,0,1,0],
 [4,4,6,4,4,3,3,0,0,0,2,2],
 [5,5,2,0,0,0,4,3,0,1,0,3]
]
function AvatarArt(){
 const frame=ref(null)
 const [index,show]=state(0)
 effect(()=>{
  const motion=matchMedia('(prefers-reduced-motion: reduce)')
  let timer
  function run(){
   clearInterval(timer)
   if(!motion.matches)timer=setInterval(()=>{
    if(!document.hidden&&!document.querySelector('dialog[open]')&&visible)show(n=>(n+1)%previewLooks.length)
   },1000)
  }
  let visible=true
  const observer=window.IntersectionObserver?new IntersectionObserver(([e])=>{visible=e.isIntersecting}):null
  observer?.observe(frame.current)
  run()
  motion.addEventListener('change',run)
  return ()=>{observer?.disconnect();clearInterval(timer);motion.removeEventListener('change',run)}
 },[])
 return <>
  <path ref={frame} d="M91 62V33q0-7 7-7h21m102 0h21q7 0 7 7v29M91 110v18q0 7 7 7h21m102 0h21q7 0 7-7v-18" strokeWidth="4"/>
  <g className="lookPop" key={index} data-look={index}>
   <svg x="110" y="9" width="120" height="153" viewBox="0 0 132 168" overflow="visible"><Figure value={previewLooks[index]}/></svg>
  </g>
  <path fill="#ffdd4c" d="M240 61q2 15 14 16-12 2-14 17-2-15-14-17 12-1 14-16Z"/>
 </>
}
function FireArt(){
 return <g transform="translate(225 91) rotate(9)">
  {[-16,3,19].map((x,n)=><circle key={x} className="fireSpark" style={{animationDelay:(-n*.31)+'s'}} cx={x} cy="-30" r={n===2?3:4} fill="#ff9a28" strokeWidth="2"/>)}
  <g className="fireTip">
   <path fill="#ff612a" d="M0 0C-21 0-30-18-21-35Q-19-25-14-26C-18-47 5-48 0-66Q18-54 12-32Q20-35 20-43C35-18 21 0 0 0Z"/>
   <path className="fireCore" fill="#ffdc37" strokeWidth="2.5" d="M0-1C-12-1-18-13-8-23Q-9-17-5-16Q3-22 0-36C19-21 15-1 0-1Z"/>
  </g>
 </g>
}
function Art({i}){return <svg className="art" aria-hidden="true" viewBox="0 0 340 170" fill="none" stroke="#111" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
{isHouse(i)?<g className="float">
 <ellipse cx="172" cy="148" rx="96" ry="5" fill="#0002" stroke="none"/>
 <path d="M55 55v18m-9 -9h18M274 94l6 -14 5 13 13 5 -13 4 -5 14 -6 -14 -12 -4Z"/>
 <svg x="70" y="10" width="164" height="141"><Hut i={i-10}/></svg>
 <g transform="translate(186 73)"><Pal i={i-10} w={77}/></g>
 </g>:i===23?<RaceArt/>:<><ellipse cx="170" cy="148" rx="84" ry="5" fill="#0002" stroke="none"/>
<path d="M57 82l5 -12 4 11 11 4 -11 3 -4 12 -4 -12 -11 -3Z M289 45v17m-8 -9h16"/>{i!==0&&<path d="M271 122l8 8m-8 0 8 -8"/>}
<g className="float">
{i===24?<path fill="#ffb168" d="M110 115l20-42 71-43 20 21-60 64Z"/>:i===25||i===2&&touchGames?<GravityArt/>:i===0?<BlinkArt/>:i===1?<g transform="translate(169 92) rotate(12)"><path d="M-79 -22h26m-38 15h25m-17 17h22M0 -50v-15" strokeWidth="5"/><rect x="-14" y="-73" width="28" height="12" rx="3" fill="white"/><circle r="55" fill="#ff7045"/><circle r="46" fill="white"/>{Array.from({length:12},(_,j)=><path key={j} transform={'rotate('+j*30+')'} d="M0 -39v6"/>)}<path className="clockMinute" d="M0 0V-29" strokeWidth="4"/><path className="clockHour" d="M0 0l17 11" strokeWidth="6"/><circle r="4" fill="#ff7045"/><path fill="#ffe235" d="M55 -27l20 -38 0 25 17 -3 -28 42 6 -29Z"/></g>:i===2?<ButtonArt/>:i===5?<AvatarArt/>:<><g transform="translate(100 27)"><Pal i={i===4?3:0} w={118}/></g>{i===4?<FireArt/>:<g transform="translate(202 27) rotate(14)"><Icon kind={icons[i]} size={55}/></g>}</>}
</g></>}</svg>}
function Draw({win}){
 let svg=ref(),[lines,set]=state([]),[live,play]=state(false),[pen,color]=state('#111')
 function point(e){let b=svg.current.getBoundingClientRect();return [(e.clientX-b.left)*400/b.width,(e.clientY-b.top)*260/b.height].join(',')}
 let box=lines.length?lines.flatMap(l=>l.p.map(p=>p.split(',').map(Number))):[[0,0]]
 let mid=k=>(Math.max(...box.map(p=>p[k]))+Math.min(...box.map(p=>p[k])))/2
 return <><p>Sketch a creature, then give it a heartbeat.</p><svg ref={svg} viewBox="0 0 400 260" className="pad" onPointerDown={e=>{if(live)return;svg.current.setPointerCapture(e.pointerId);let p=point(e);set([...lines,{pen,p:[p,p]}])}} onPointerMove={e=>{if(!live&&svg.current.hasPointerCapture(e.pointerId)&&lines.length){let l=lines.at(-1);set([...lines.slice(0,-1),{...l,p:[...l.p,point(e)]}])}}}><g className={live?'dance':''}>{lines.map((l,i)=><polyline key={i} fill="none" stroke={l.pen} strokeWidth="5" strokeLinecap="round" strokeLinejoin="round" points={l.p.join(' ')}/>)}{live&&<g transform={'translate('+mid(0)+' '+mid(1)+')'}>{[-10,10].map(x=><g key={x}><circle cx={x} r="10" stroke="black" fill="white"/><circle cx={x+3} r="5"/></g>)}<path d="M-8 13q8 14 16 0" fill="none" strokeWidth="3" stroke="black"/></g>}</g></svg><div className="row">{['#111','#ff5431','#2286eb','#fa639e'].map(c=><button key={c} aria-label={'Ink '+c} className="dot" style={{background:c,borderColor:pen===c?'black':'white'}} onClick={()=>color(c)}/>)}<button onClick={()=>{set([]);play(false)}}>Clear</button><button className="pill dark" disabled={!lines.length} onClick={()=>{play(!live);win()}}>{live?'Edit':'Bring to life'}</button></div></>
}
function Fast({win,store}){
 const playTime=useGameTime()
 const {get,save}=store
 let [s,set]=state('Start'),t=ref(),start=ref(),[best,record]=state(get('best',0))
 effect(()=>()=>playTime.cancel(t.current),[])
 function hit(){if(s==='Wait…'){playTime.cancel(t.current);set('Too soon! Retry');announceResult(false)}else if(s==='TAP!'){let n=Math.round(playTime.now()-start.current);set(n+' ms · Retry');if(!best||best>n){record(n);save('best',n)}win(n)}else{set('Wait…');t.current=playTime.after(()=>{start.current=playTime.now();set('TAP!')},1200+Math.random()*3000)}}
 return <><p>Tap as soon as the paper turns green.</p><button className="pad big" style={{background:s==='TAP!'?'#95efa0':s==='Wait…'?colors[1]:colors[0]}} onClick={hit}>{s}</button><p>Personal best · {best?best+' ms':'—'}</p></>
}
function Snacks({win}){
 const playTime=useGameTime()
 const [level,select]=state(null),[caught,count]=state(0),[point,move]=state([50,50])
 const [left,show]=state(0),deadline=ref(0)
 const active=level&&caught<8&&left>0
 function start(choice){
  select(choice);count(0);move([50,50]);show(choice.seconds)
  deadline.current=playTime.now()+choice.seconds*1000
 }
 effect(()=>{
  if(!active)return
  const id=setInterval(()=>{const n=Math.max(0,Math.ceil((deadline.current-playTime.now())/1000));show(n);if(!n){clearInterval(id);announceResult(false)}},80)
  return ()=>clearInterval(id)
 },[active])
 function catchBurger(){
  if(playTime.now()>=deadline.current){show(0);announceResult(false);return}
  count(caught+1)
  if(caught===7){win(level.reward);return}
  move([12+Math.random()*76,17+Math.random()*66])
 }
 if(!level)return <><p>Catch 8 burgers! Choose your difficulty.</p>
 <div className="snackLevels">{['Easy','Medium','Hard'].map((name,i)=>{
  const seconds=15-i*5,reward=[2,5,10][i]
  return <div key={name}><button aria-describedby={"prize-"+i} onClick={()=>start({name,seconds,reward})}>
   <Icon kind={['sandwich','bolt','flame'][i]} size={34}/><b>{name}</b><span>{seconds}s</span>
  </button><strong id={"prize-"+i}><Drop/>+{reward} Ink</strong></div>
 })}</div></>
 return <><p>{level.name} · Catch 8 burgers in {level.seconds} seconds.</p>
 <div className="pad center">{active?
 <button className="snackTarget" aria-label="Catch burger" style={{left:point[0]+'%',top:point[1]+'%'}} onClick={catchBurger}><Icon kind="sandwich" size={54}/></button>:
 <div><p>{caught===8?'Amazing! You caught all 8!':'Time’s up! Try again!'}</p><button className="pill" onClick={()=>start(level)}>{caught===8?'Play again':'Retry'}</button></div>}</div>
 <strong>{caught} / 8 · {left}s</strong>
 <div><button className="snackChange" onClick={()=>select(null)}>Change difficulty</button></div></>
}
const compactHeader='(max-width: 1024px), (max-width: 1366px) and (pointer: coarse)'
function HeaderActions({children}){
 const [compact,size]=state(()=>matchMedia(compactHeader).matches)
 const [shown,show]=state(false),box=ref(),trigger=ref()
 effect(()=>{
  const mq=matchMedia(compactHeader)
  function update(){size(mq.matches);show(false)}
  mq.addEventListener('change',update)
  return ()=>mq.removeEventListener('change',update)
 },[])
 effect(()=>{
  if(!shown)return
  function outside(e){if(!box.current?.contains(e.target))show(false)}
  function escape(e){if(e.key==='Escape'){show(false);trigger.current?.focus()}}
  function close(){show(false)}
  document.addEventListener('pointerdown',outside)
  document.addEventListener('focusin',outside)
  document.addEventListener('keydown',escape)
  window.addEventListener('pagechange',close)
  return ()=>{
   document.removeEventListener('pointerdown',outside)
   document.removeEventListener('focusin',outside)
   document.removeEventListener('keydown',escape)
   window.removeEventListener('pagechange',close)
  }
 },[shown])
 if(!compact)return children
 return <div className="pocketNav" ref={box}>
 <button className="menuSwitch" ref={trigger} aria-expanded={shown} aria-controls="pocketPanel" onClick={()=>show(!shown)}>
 <svg viewBox="0 0 28 26" width="24" height="24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" aria-hidden="true"><path d={shown?'M5 4L23 22M23 4Q13 15 5 22':'M3 6Q12 4 25 5M4 13L24 12M3 20Q12 21 24 19'}/></svg>{shown?'Close':'Menu'}</button>
 <div id="pocketPanel" hidden={!shown} onClick={e=>{if(e.target.closest('button')){show(false);trigger.current?.focus()}}}>{children}</div>
 </div>
}
function App(){
 const {get,save}=store
 const clock=useClock()

 const [phone,setPhone]=state(()=>matchMedia('(max-width: 600px)').matches)
 effect(()=>{
  const media=matchMedia('(max-width: 600px)')
  const update=()=>setPhone(media.matches)
  media.addEventListener('change',update)
  return ()=>media.removeEventListener('change',update)
 },[])
 const clockButton=<button className="deviceClock" aria-label="Change time" data-ink="yes" onClick={()=>open(18)}>{clock.time}<Squiggle/></button>
 const [sheet,setSheet]=state(navigation.path)
 const [ward,setWard]=state(navigation.path.startsWith('/wardrobe'))
 function wardrobe(p=false){open(null);navigation.path=p?'/wardrobe/pet':'/wardrobe'}
 const [shop,showShop]=state(navigation.path==='/shop'),[petFirst,setPetFirst]=state(false)
 function shopPage(p=false){open(null);setPetFirst(p);if(shop){showShop(false);requestAnimationFrame(()=>showShop(true))}else navigation.path='/shop'}



 const [island,route]=state(navigation.path==='/island')
 effect(()=>{
   function navigate(){
     setSheet(navigation.path);setWard(navigation.path.startsWith("/wardrobe"));showShop(navigation.path==="/shop");const next=navigation.path==='/island'
     route(next);open(null);setChaos(false)
     document.title=navigation.path==="/shop/history"?"Ink history — Mischief":navigation.path==="/room"?"Pet room — Mischief":navigation.path.endsWith("/stickers")?"Stickers — Mischief":navigation.path.startsWith('/wardrobe')?'Wardrobe — Mischief':navigation.path==="/shop"?"Ink Shop — Mischief":next?'Mischief Island':'Mischief — Doodle Playground'
     requestAnimationFrame(()=>window.scrollTo({top:0,behavior:'instant'}))
   }
   navigate();window.addEventListener('pagechange',navigate)
   return()=>window.removeEventListener('pagechange',navigate)
 },[])
 function home(){if(navigation.path!=='/'&&navigation.path!=='')navigation.path='/';else window.scrollTo(0,0)}

 const [dailyCards,setDailyCards]=state(()=>lineup(Date.now()))
 effect(()=>{
  let timer,lastDay
  function refresh(){
   clearTimeout(timer)
   const now=new Date()
   if(lastDay!==now.toDateString()){
    lastDay=now.toDateString()
    setDailyCards(lineup(now));choose('All')
   }
   const next=new Date(now);next.setHours(24,0,0,50)
   timer=setTimeout(refresh,Math.max(50,next-Date.now()))
  }
  refresh()
  document.addEventListener('visibilitychange',refresh)
  window.addEventListener('pageshow',refresh)
  window.addEventListener('focus',refresh)
  return()=>{
   clearTimeout(timer)
   document.removeEventListener('visibilitychange',refresh)
   window.removeEventListener('pageshow',refresh)
   window.removeEventListener('focus',refresh)
  }
 },[])
 const [chaos,setChaos]=state(false)
 const [pendingInk,showPending]=state(0)
 const [world,setWorld]=state(()=>{
 const w=get('island',{visits:[],stamps:[],ink:0,treasure:false,gear:[],owned:[],name:'Inky',food:60,fun:70,rest:80,love:0,last:Date.now()})
 if(!Array.isArray(w.cookies)||w.cookies.length!==3)w.cookies=[1,1,1]
 if(!Array.isArray(w.earned)||!Array.isArray(w.cookieHouses))w.cookieDay=null
 w.love=Math.min(45,Math.max(0,w.love))
 const elapsed=Math.max(0,Math.floor((Date.now()-w.last)/3600000))
 if(elapsed){for(const k of ['food','fun','rest'])w[k]=Math.max(10,w[k]-elapsed*3);w.last+=elapsed*3600000}
 if(!w.earnedAlbum){
  const oldBag=get('bag',[])
  if(oldBag.length||w.stickerIds?.length)save('previousStickers',{bag:oldBag,stickerIds:w.stickerIds||[]})
  w.stickerIds=[];w.earnedAlbum=true;w.packs=0;w.wallPrint=0
  save('bag',[])
 }
 initShop(w);return w})
 function change(p){setWorld(w=>({...w,...(typeof p==='function'?p(w):p)}))}
 effect(()=>save('island',world),[world])
 function visit(n){const i=n-10;if(!world.visits.includes(i))change({visits:[...world.visits,i]});hello(i);open(n)}
 function pay(amount,extra,title,source){
 const reward=credit(day,world,amount)
 change({...extra,...reward,...recordInk(world,reward.ink-world.ink,source?0:2,source||title)})
 const qty=reward.ink-world.ink
 note(title+(qty?' +'+qty+' Ink Drops':' Daily Ink limit reached.'))
 }
 function complete(i){if(!world.stamps.includes(i)){pay(5,{stamps:[...world.stamps,i]},rooms[i]+(i===4?' · Haunt complete':' · Puzzle solved'))}}
 function bonus(){if(world.treasure)return note('Just a little love left here.');pay(3,{treasure:true},'Buried treasure!')}

 let [page,open]=state(null),[filter,choose]=state('All'),[bag,collect]=state(get('bag',[])),[met,meet]=state(get('met',[])),[av,put]=state(get('av',[5,0,1])),[msg,say]=state(''),[exc,make]=state(''),[line,talk]=state(-1),timer=ref(),dialog=ref()
 const archive=useInkArchive(world.inkHistory,typeof store==='undefined'?null:'local')
 const completed=bag.length+ownedStickers(world).length===total
 const wasComplete=ref(completed)
 effect(()=>{
  if(completed&&!wasComplete.current){say('');open(20)}
  wasComplete.current=completed
 },[completed])
 const date=new Date(),day=Date.UTC(date.getFullYear(),date.getMonth(),date.getDate())/86400000
 effect(()=>{if(world.dailyInk?.day!==day)change({dailyInk:budget(day,world)})},[day])
 function note(s){clearTimeout(timer.current);say(s);timer.current=setTimeout(()=>say(''),2200)}
 function earn(i){if(!bag.includes(i))note('Sticker found! '+(bag.length===4?'Secret room unlocked':(bag.length+1)+' / 10'));collect(a=>[...new Set([...a,i])])}
 function win(reward){if(page<=3||[23,24,25].includes(page))announceResult(true);if(page<6)earn(page);pay(page===3||page===25||page===2&&touchGames?reward:2,{},['Amazing work!','Great reflexes!','Brilliant!','Nice catching!'][page]||'Nicely done!',page===3?'Snack Attack · '+({2:'Easy',5:'Medium',10:'Hard'})[reward]:extraNames[page]||games[page])}
 function award(){save('day',day);if(!bag.includes(9))earn(9)}
 function hello(i){let a=[...new Set([...met,i])];meet(a);if(a.length===6)earn(6)}
 effect(()=>{save('met',met);save('bag',bag);let f=e=>hello(e.detail);window.addEventListener('meet',f);return()=>window.removeEventListener('meet',f)},[met,bag])
 effect(()=>{if(page!==null){dialog.current.showModal();document.body.style.overflow='hidden'}return()=>document.body.style.overflow=''},[page])
 effect(()=>{
  if(!('IntersectionObserver' in window))return
  const observer=new IntersectionObserver(entries=>{
   for(const entry of entries)entry.target.toggleAttribute('data-resting',!entry.isIntersecting)
  },{rootMargin:'64px'})
  for(const el of document.querySelectorAll('.hero,#crew,#play .card'))observer.observe(el)
  return ()=>observer.disconnect()
 },[filter,dailyCards])
 const playCard=i=>isHouse(i)?visit(i):open(i)
 let surprise=()=>playCard(dailyCards[Math.floor(Math.random()*dailyCards.length)]),go=id=>{if(id==='island'&&navigation.path!=='/island'){navigation.path='/island';return}if(id!=='island'&&navigation.path.startsWith("/")&&navigation.path!=="/"){navigation.path='/';setTimeout(()=>document.getElementById(id)?.scrollIntoView(),100);return}document.getElementById(id)?.scrollIntoView()},book=()=>{open(null);navigation.path='/stickers'},avatar=()=>{open(5)}
 const scene=React.useRef(null)
 const actions=[{label:"DON'T CLICK",icon:'bolt',onClick:e=>scene.current?.start(e.currentTarget)},{label:'Surprise me',variant:'outline',icon:'spiral',onClick:surprise}]
 return <><svg width="0" height="0" style={{position:'absolute'}}><pattern id="stripes" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(35)"><path stroke="black" d="M0 0v5"/></pattern></svg>

 <header><div className="wrap"><button className="logo" onClick={home}><Pal i={0} w={43}/>mischief</button>{phone&&clockButton}<HeaderActions><nav><button data-ink="yes" onClick={()=>shopPage()}><Drop/>Shop<Squiggle/></button><button data-ink="yes" onClick={()=>open(16)}><Blob kind={world.pet} look={world.petLook}/>My Pet<Squiggle/></button><button data-ink="yes" onClick={()=>open(7)}><Icon kind="star" size={20}/>Daily challenges<Squiggle/></button><button className="openSpin" data-ink="yes" onClick={()=>open(21)}><SpinMark free={world.spinDay!==day}/>Spin<Squiggle/></button></nav><div className="row"><button className="inkCount" data-ink="yes" aria-label={"Ink Shop, "+(world.ink-pendingInk)+" Ink Drops"} onClick={()=>shopPage()}><Drop/>{world.ink-pendingInk}<Squiggle/></button><div className="albumAnchor"><button className="pill" onClick={book}><Icon kind="sandwich" size={21}/>Stickers <strong>{bag.length+ownedStickers(world).length}/{total}</strong></button><span className="albumHint">{bag.length+ownedStickers(world).length===total?'Surprise unlocked!':'Collect all for a Surprise!'}<svg width="34" height="26" viewBox="0 0 34 26" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M3 21Q32 24 21 -4M15 6L21 -5L31 2"/></svg><svg className="phoneCue" viewBox="0 0 58 62" fill="none" stroke="currentColor" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2"><path d="M3 57C31 61 28 3 -22 3M-13 -3L-23 3L-14 10"/></svg></span></div>{!phone&&clockButton}<button aria-label="Edit avatar" onClick={avatar}><Avatar v={av} look={world.avatarLook}/></button><button className="settingsGear" aria-label="Settings" aria-haspopup="dialog" onClick={()=>open(26)}><Gear/></button></div></HeaderActions></div></header>
 {sheet==="/room"&&<Nook w={world} change={change} open={open} phase={clock.phase} home={home} wardrobe={wardrobe}/>} {["/stickers","/shop/stickers"].includes(sheet)&&<Stickers key={sheet} store={sheet==="/shop/stickers"} w={world} change={change} home={home} bag={bag} icons={icons} hints={hints} go={go} open={open}/>}{ward&&<Wardrobe key={navigation.path} w={world} av={av} change={change} saveAvatar={v=>{put(v);save('av',v)}} home={home} shopPage={shopPage} petFirst={navigation.path.endsWith('/pet')}/>}{sheet==="/shop/history"&&<InkHistory archive={archive} w={world} open={open}/>}{shop&&<Shop wardrobe={wardrobe} w={world} av={av} change={change} open={open} petFirst={petFirst} home={home}/>}<div hidden={sheet==="/shop/history"||sheet==="/room"||island||shop||ward||sheet.endsWith("/stickers")}><div className="hero"><div className="dreams" aria-hidden="true">{[10,27,36,59,77,92].map((x,i)=><i key={x} style={{left:x+"%",top:[44,22,53,21,28,46][i]+"%",animationDelay:-i*.57+"s"}}>zzZ</i>)}</div><h1 className="dcf-sr">Mischief</h1><Hero height="0px" preset={clock.phase==="night"?"night":"paper"} actions={actions} tagline="A little corner of the internet for playing around."/>
 <button className="hint" onClick={()=>go('crew')}>psst… tap us!<svg viewBox="0 0 90 45"><path d="M4 4Q15 39 55 21Q69 12 57 9Q38 6 44 24Q49 40 83 35M72 29L84 35 76 43"/></svg></button>
 {['star','heart','sparkle','plane'].map((k,i)=><button key={k} aria-label={'Find '+k} className={'deco d'+i} onClick={()=>i===1?earn(8):i===0?open(7):surprise()}><Icon kind={k} size={i===3?45:30}/></button>)}</div>
 <div className="dock wrap">
<button onClick={()=>go('island')}><Icon kind="plane" size={26}/>Explore island<Squiggle/></button>
<button onClick={()=>setChaos(true)}><Icon kind="flame" size={24}/>Chaos Mode<Squiggle/></button><button onClick={()=>wardrobe()}><Hanger/>Wardrobe<Squiggle/></button><button className="cameoOptions" aria-haspopup="dialog" onClick={()=>open(22)}>Turn Off Ronaldo/Spiderman<Squiggle/></button><Temp scene={scene}/></div>
<section className="wrap" id="play"><div className="sectionhead"><h2>Playground</h2><div className="row tabs">{['All','Games','Create','Toys'].filter(k=>k==='All'||dailyCards.some(i=>(cats[i]||(i===24?'Create':'Games'))===k)).map(k=><button key={k} aria-pressed={filter===k} onClick={()=>choose(k)}>{k}</button>)}</div></div>
 <div className="grid">{dailyCards.map(i=>{const g=isHouse(i)?rooms[i-10]:extraNames[i]||games[i];return (filter==='All'||(cats[i]||(i===24?'Create':'Games'))===filter)&&<button key={g} className="card" onClick={()=>playCard(i)}><div style={{background:houseColors[i-10]||colors[i]||'#ffd39f'}}><Art i={i}/></div><span>{g}<b>↗</b></span></button>})}</div></section>
 <section className="wrap" id="crew"><div className="sectionhead"><h2>Meet the crew</h2><strong>{met.length}/6 met</strong></div><div className="friends">{crew.map(({name},i)=><button className={crew[i].kind} key={name} onClick={e=>{if(clock.phase==="night"){hello(i);return}const b=e.currentTarget;b.classList.remove("perform");void b.offsetWidth;b.classList.add("perform");clearTimeout(b.timeout);b.timeout=setTimeout(()=>b.classList.remove("perform"),2100);hello(i);talk(i)}}><Pal friend i={i} w={108}/>{name}</button>)}</div><p className={line<0?"crewHint":""} aria-live="polite">{clock.phase==='night'?'Shhh… the crew is dreaming.':line<0?'Hover or tap a friend to say hi.':crew[line].says+' — '+bios[line]}</p></section>
 </div>{island&&<div className="islandPage"><div className="wrap"><button className="pill" onClick={home}>← Back to playground</button></div><Island world={world} open={visit} bonus={bonus}/></div>}<footer id="foot" className="wrap"><button data-ink="yes" className="logo" onClick={home}>mischief ↑<Squiggle/></button><button data-ink="yes" onClick={()=>earn(7)} aria-label="Swirl"><Icon kind="spiral" size={36}/><Squiggle/></button><button data-ink="yes" onClick={()=>visitBoard("top")}>Leaderboard<Squiggle/></button><button data-ink="yes" onClick={()=>open(7)}>Daily challenges<Squiggle/></button><button data-ink="yes" onClick={()=>open(8)}>Secret room {bag.length<5?'· '+bag.length+'/5':'↗'}<Squiggle/></button></footer>
 {chaos&&<GameDialog page="chaos" exit={()=>setChaos(false)}><Chaos Art={Art} games={games} colors={colors} Pal={Pal} exit={()=>setChaos(false)}/></GameDialog>}{page!==null&&<GameDialog key={page} page={page} host={dialog} exit={()=>open(null)} aria-label={page===14?'Boo’s Attic':page===12?'Morel’s Garden':page===15?'Patch’s Boathouse':page===10?'Bruno’s Kitchen':page===25||page===2&&touchGames?'Gravity Machine':page===26?'Settings':page===22?'Surprise visits':page===20?'Congratulations':undefined} className={page===14?'booDialog':page===12?'mgDialog':page===15?'peDialog':page===10?'bkDialog':page===25||page===2&&touchGames?'machineDialog':page===26?'prefDialog':page===23?'raceDialog':page===2&&!touchGames?'impDialog':page===0?'blinkDialog':page===21?'spinDialog':page===20?'albumFinal':page===5?'avatarDialog':page===7?'trialDialog':''} onClick={e=>{if(e.target===dialog.current)open(null)}}><article><button aria-label="Close" className="close" onClick={()=>open(null)}>×</button><h2>{(extraNames[page]||[...games,'Sticker book','Daily Gauntlet','Secret room','Island',...rooms,'My doodle pet','Ink Shop','World clock','Cookie jar',null,'Lucky spin','Surprise visits'][page])}</h2>
 {page===23?<Race win={win}/>:page===24?<Draw win={win}/>:page===25||page===2&&touchGames?<GravityMachine player="guest" win={win}/>:page===22?<CameoSettings close={()=>open(null)}/>:page===21?<Wheel store={store} showPending={showPending} w={world} change={change} day={day}/>:page===20?<Celebration world={world} bag={bag} change={change}/>:page===19?<Jar award={award} key={day} w={world} day={day} change={change} open={open}/>:page===7?<Gauntlet key={day} day={day} w={world} change={change} award={award} Pal={Pal} open={open}/>:page===18?<Earth clock={clock}/>:page>=16?<Pet wardrobe={()=>wardrobe(true)} world={world} open={open} enterShop={()=>shopPage(true)} change={change} note={note}/>:page===10?<Kitchen Pal={Pal} player="guest" back={()=>{open(null);go('island')}} pay={(amount,run)=>pay(amount,{stamps:[...new Set([...world.stamps,0])]},'Chef’s kiss!','Bruno’s Kitchen',run)}/>:page===12?<Garden record={world.morel} save={fn=>change(w=>({morel:fn(w.morel||{})}))} back={()=>{open(null);go('island')}} pay={(amount,run)=>pay(amount,{stamps:[...new Set([...world.stamps,2])]},'Garden complete!','Morel’s Garden',run)}/>:page===14?<BooAttic back={()=>{open(null);go('island')}} complete={()=>complete(4)}/>:page===15?<Boathouse player="guest" back={()=>{open(null);go('island')}} pay={(amount,run)=>pay(amount,{stamps:[...new Set([...world.stamps,5])]},'Treasure found!','Pirate Escape',run)}/>:page>=10?<Room key={page} i={page-10} paid={world.stamps.includes(page-10)} complete={complete} Pal={Pal} back={()=>{open(null);go('island')}}/>:page===0?<Blink win={win}/>:page===1?<Fast store={store} win={win}/>:page===2?<Impossible win={win}/>:page===3?<Snacks win={win}/>:page===4?<><Pal i={3} w={120}/><p>{exc||'Need a reason for being late?'}</p><button className="pill dark" onClick={()=>{let pick=a=>a[Math.floor(Math.random()*a.length)];make('Sorry, '+pick(['my sandwich','a tiny ghost','the moon','my left sock'])+pick([' challenged me to chess',' stole my knees',' needed a pep talk',' became sentient'])+pick([' on the bus.',' during breakfast.',' in a parallel universe.',' again.']));win()}}>Invent an excuse</button></>:page===5?<Studio wardrobe={()=>wardrobe()} initial={av} look={world.avatarLook} save={(v,look)=>{change({avatarLook:look});put(v);save('av',v);win();open(null)}}/>:page===6?<><p>{bag.length}/10 collected · {bag.length>=5?'Secret room unlocked!':'Five open the secret room.'}</p><div className="book">{icons.map((k,i)=><button key={i} onClick={()=>i<6?open(i):i===9?open(7):(open(null),go(i===6?'crew':i===7?'foot':'top'))}><span style={{opacity:bag.includes(i)?1:.23}}><Icon kind={k} size={40}/></span>{bag.includes(i)?'✓ ':''}{hints[i]}</button>)}</div><button className="pill" onClick={()=>open(8)}>Secret room →</button></>:bag.length<5?<><p>Collect five Playground stickers to start the secret dance party.</p><button className="pill" onClick={book}>Sticker book</button></>:<><p>Welcome to the extremely tiny disco.</p><div className="disco">{crew.map((_,i)=><button key={i} aria-label={crew[i].name} onClick={e=>e.currentTarget.classList.toggle('pause')}><Pal i={i}/></button>)}</div><p>Tap a dancer to freeze them.</p></>}
 {page===26&&typeof LocalSettings!=='undefined'&&<LocalSettings/>}
 {[1,3,11,13].includes(page)&&<button className="jarLink" onClick={()=>open(7)}>Daily Gauntlet →</button>}{msg&&<aside role="status">{msg}</aside>}{page<=3||page===7||page===19||page===23||page===24||page===25||page===10||page===12||page===15?<ResultBanner/>:null}</article></GameDialog>}{typeof LocalBoard!=='undefined'&&<LocalBoard/>}{page===null&&msg&&<aside role="status">{msg}</aside>}</>
}
import {InstallNotice} from './install'
function LaunchPopup(){
 const [promote,showInstall]=state(false),initial=ref(true)
 const popup=ref(null)
 const [visible,setVisible]=state(true)
 React.useLayoutEffect(()=>{
  if(!visible)return
  const dialog=popup.current
  dialog.showModal()
  return ()=>dialog.close()
 },[visible])
 if(!visible)return promote?<InstallNotice close={()=>showInstall(false)}/>:null
 return <GameDialog page="drawing" host={popup} exit={()=>popup.current?.close()} className="launchPopup" aria-label="Doodle Alive"
  onClickCapture={e=>{if(initial.current&&e.nativeEvent.composedPath().some(node=>node.classList?.contains('dismiss')))showInstall(true)}}
  onClose={()=>{initial.current=false;setVisible(false)}}>
  <mischief-hero/>
 </GameDialog>
}
createRoot(document.querySelector('main')).render(<><App/><Cameo/><LaunchPopup/></>)


