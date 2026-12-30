import {useGameTime} from './game-menu'
import {soundOut} from './sound'
import React,{useState,useEffect,useRef} from 'react'
import {DEFAULT_CREW as crew,DoodleIcon as Icon} from './doodle-crew-footer'
let audio
function chime(i){
 try{audio??=new AudioContext();audio.resume();let o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime;o.frequency.value=[392,494,587,784][i];o.connect(g);g.connect(soundOut(audio));g.gain.setValueAtTime(.08,t);g.gain.exponentialRampToValueAtTime(.0001,t+.34);o.start();o.stop(t+.36)}catch{}
}
const intros=['Stack my lunch from the bottom up.','Listen, then tap the notes in order.','Water each sprout twice to grow mushrooms.','Connect the stars in number order.','Find me under one of the sheets!','Pick three stepping stones. Watch the tide!']
const finished=['That belongs in a sandwich museum.','You speak fluent bird!','Three more fun guys for the garden.','A new constellation! I call it The Sock.','Eek! You found my hiding spot.','Dry paws all the way home.']
const Treehouse=React.lazy(()=>import('./pip').then(mod=>({default:mod.Treehouse})))
export function Room(props){
 if(props.i===1)return <React.Suspense fallback={<p>Climbing the tree…</p>}><Treehouse {...props} melody={<RoomPuzzle {...props}/>}/></React.Suspense>
 return <RoomPuzzle {...props}/>
}
function RoomPuzzle({i,Pal,back,complete,paid}){
 const playTime=useGameTime()
 const [n,set]=useState(0),[garden,grow]=useState([0,0,0]),[lit,flash]=useState(-1),[text,say]=useState(''),[end,finish]=useState(false),[pattern,shuffle]=useState(()=>Array.from({length:4},()=>Math.floor(Math.random()*3))),[playing,play]=useState(false)
 const timers=useRef([])
 useEffect(()=>()=>timers.current.forEach(playTime.cancel),[])
 function advance(last){set(n+1);say('');if(last){finish(true);complete(i)}}
 function song(){
   play(true);set(0);say('Pip’s turn…')
   pattern.forEach((k,j)=>{let f=()=>{chime(k);flash(k)};if(!j)f();else timers.current.push(playTime.after(f,j*600));timers.current.push(playTime.after(()=>flash(-1),j*600+365))})
   timers.current.push(playTime.after(()=>{play(false);say('Your turn!')},2400))
 }
 const stars=[[12,71],[28,27],[52,49],[70,16],[87,48],[47,82]]
 const layers=['Toast','Lettuce','Cheese','Tomato','Toast']
 return <><div className={'room r'+i}><div className="host"><Pal i={i} w={72}/><span aria-live="polite">{end?finished[i]:text||intros[i]}</span></div>
 <div className="gamebox" inert={end}>
 {i===0?<><div className="stack">{layers.slice(0,n).map((x,j)=><b key={j} className={x}/>)}</div><strong>Next up · {layers[n]}</strong><div className="choices">{['Toast','Cheese','Tomato','Lettuce'].map(x=><button key={x} onClick={()=>x===layers[n]?advance(n===4):say('That goes in later!')}>{x}</button>)}</div></>:i===1?<><button className="pill" disabled={playing} onClick={song}>♫ Play melody</button><div className="choices">{['Do','Mi','Sol'].map((x,j)=><button className={'note '+(lit===j?'lit':'')} disabled={playing} key={x} onClick={()=>{chime(j);if(j===pattern[n])advance(n===3);else{set(0);say('Oops! Start from the first note.')}}}>{x}</button>)}</div><strong>{n} / 4 notes</strong></>:i===2?<div className="choices">{garden.map((v,j)=><button className="pot" key={j} disabled={v===2} aria-label={'Water plant '+(j+1)} onClick={()=>{grow(garden.map((x,k)=>x+(k===j?1:0)));advance(n===5)}}>{v===2?<Pal i={2} w={57}/>:<svg viewBox="0 0 60 65" width="55"><path stroke="black" fill="#86da81" strokeWidth="3" d={v?'M30 62V32Q3 37 6 12Q32 10 30 32Q30 8 55 5Q60 32 30 32Z':'M30 62V46Q13 47 13 33Q30 32 30 46Z'}/></svg>}<b/></button>)}</div>:i===3?<div className="sky"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><polyline points={stars.slice(0,n).join(' ')} fill="none" stroke="white" strokeWidth="1"/></svg>{stars.map(([x,y],k)=><button key={k} style={{left:x+'%',top:y+'%'}} onClick={()=>k===n?advance(n===5):say('Look for star '+(n+1))}>{k<n?<Icon kind="star" size={30}/>:k+1}</button>)}</div>:i===4?<div className="choices">{[0,1,2].map(j=><button key={j} aria-label={'Lift sheet '+(j+1)} className="sheet" onClick={()=>{if(j===pattern[0])advance(true);else{flash(j);say('Just laundry. Try another sheet!')}}}>{end&&j===pattern[0]?<Pal i={4} w={62}/>:lit===j?<Icon kind="heart" size={36}/>:<svg viewBox="0 0 60 70" width="56"><path d="M4 60Q6 8 29 7Q55 5 56 61Q44 51 40 63Q29 52 20 63Q12 52 4 60Z" fill="white" stroke="#111" strokeWidth="3"/></svg>}</button>)}</div>:<><p>{end?'Land!':'Step '+(n+1)+' · Find the dry stone'}</p><div className="choices">{[0,1,2].map(j=><button key={j} className="stone" aria-label={'Stone '+(j+1)} onClick={()=>{if(j===pattern[n])advance(n===2);else{set(0);say('Splash! Back to shore.')}}}>{j===pattern[n]?'•':'≈'}</button>)}</div></>}
 </div></div>
 <div className="row"><button className="pill" onClick={back}>← Island</button>{end?<button className="pill dark" onClick={()=>{set(0);grow([0,0,0]);flash(-1);finish(false);say('');shuffle(pattern.map(()=>Math.floor(Math.random()*3)))}}>Play again</button>:<strong>{paid?'House stamp earned ✓':'First win · up to 5 Ink Drops'}</strong>}</div></>
}

