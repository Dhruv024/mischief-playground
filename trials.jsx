import {useGameTime} from './game-menu'
import {soundOut} from './sound'
import {announceResult} from './result-banner'
import {navigation} from './navigation'
import {recordInk} from './economy'
import {budget,credit,packAvailable} from './economy'
import React,{useEffect,useState,useRef} from 'react'
import {Drop} from './island'
import {DoodleIcon as Icon} from './doodle-crew-footer'
import {run,levels} from './trial-engine'
export const trials=[
['Runaway Cookie','Catch the fleeing cookie 12 times in 20 seconds. Approach from the edge to corner it.'],
['Blink and Lose','Tap green in under 200 ms, five times in a row. An early tap ends the run.'],
['Invisible Cursor','Study the route for 3 seconds. Hit 12 hidden dots in order. Follow the arrows on the map.'],
['The Last Millisecond','Stop at exactly 10.00 seconds. Hide covers the clock after 3 seconds.'],
['Don’t Click Red','Hit 40 green faces in 25 seconds. One red face ends the run.'],
['Pixel Perfect','Tap when the needle crosses the yellow stripe. Land 10 in a row as it speeds up.'],
['Photographic Memory','Study 16 numbers for 10 seconds. Each correct pick reveals them all for 5 seconds. A miss reshuffles the board.'],
['Pip’s Nightmare','Watch 15 notes, then replay the melody from memory. Sound is optional.'],
['Find the Imposter','One of 150 drifting faces is frowning. Find it in 12 seconds. One guess.'],
['Reverse Brain','Tap the opposite arrow 25 times. You have one second per arrow.'],
['Missing Mischief','Find the three missing numbers.'],
['One Line Only','Drag through all 15 edges without lifting or retracing. Start on an odd-degree dot.'],
['Ink Flood','Survive 60 seconds. Drag sideways to dodge falling ink drops as the tide rises.'],
['Gravity Switch','Tap to flip or drag up and down to steer. Survive 35 seconds as the gap narrows.'],
['Don’t Wake Bruno','Take 15 snacks in 35 seconds. Only tap while Bruno sleeps. Each snack must refill.'],
['Boo’s Darkness','Find the yellow exit in 60 seconds. Hold the arrows or use your keyboard to explore by torchlight.'],
['Tower of Trouble','Tap to drop 25 blocks. Balance every piece on the stack. Keep the tower standing for two seconds.'],
['Paper Plane Panic','Hold to climb and release to dive. Fly through 40 bouncing hoops.'],
['Trust Issues','Only two friends tell the truth. Find the hidden number from their clues, five rounds in 60 seconds.'],
['Patience Test','Hold the paper for 20 seconds. Ignore every instruction that appears until the real result.'],
['Everything Is Backwards','Escape in 50 seconds. Hold an arrow or use the keyboard.'],
['Multitasking Madness','Survive 40 seconds. Move the tray with your pointer to catch 8 stars and balance the ball. Tap the right sum every 5 seconds.'],
['The Fake Finish','Tap only the flag matching the sample. Survive 12 changing decoys in 24 seconds.'],
['Controlled Chaos','Keep all three balls off the floor for 45 seconds. Tap each ball to bounce it up.']
]
export function schedule(day,origin=day,beaten=[],wallet=budget(day,{}),done=[]){
 const cycle=origin,slot=(day-origin)%6
 let seed=(cycle*937+7)>>>0
 const rand=n=>{seed=(Math.imul(1664525,seed)+1013904223)>>>0;return Math.floor(seed/4294967296*n)}
 const groups=Array.from({length:4},(_,g)=>{let a=[0,1,2,3,4,5].map(i=>i+g*6);for(let j=5;j>0;j--){let k=rand(j+1);[a[j],a[k]]=[a[k],a[j]]}return a})
  const ids=[]
 for(let k=0;k<6;k++)for(let a of groups){
   let id=a[(slot+k+6)%6]
   if(!beaten.includes(id)&&ids.length<4)ids.push(id)
 }
 const pending=ids.filter(id=>!done.includes(id))
 const left=wallet.limit-wallet.earned
 return ids.map(id=>({id,qty:done.includes(id)?wallet.paid[id]||0:Math.floor(left/pending.length)+Number(pending.indexOf(id)<left%pending.length)}))
}
export function dailySet(day,w){
 const same=w.trialDay===day
 const cleared=same?w.cleared:[]
 const reset=!same&&w.beaten?.length===24
 const beaten=reset?[]:w.beaten||[]
 const origin=reset?day:w.trialOrigin??day
 const list=schedule(day,origin,beaten.filter(x=>!cleared.includes(x)),budget(day,w),cleared)
 return {list,cleared,beaten,origin}
}
function Prize({qty}){return <><Drop/> +{qty}</>}
let audio
function beep(n){
 try{audio??=new AudioContext();audio.resume();const o=audio.createOscillator(),g=audio.createGain(),t=audio.currentTime
 o.frequency.value=[392,494,587,784,988,196][n];o.connect(g);g.connect(soundOut(audio));g.gain.setValueAtTime(.055,t);g.gain.exponentialRampToValueAtTime(.0001,t+.18);o.start();o.stop(t+.2)}catch{}
}
function Board({id,finish,sound,timer,level}){
 const playTime=useGameTime()
 const canvas=useRef()
 useEffect(()=>run(canvas.current,id,finish,n=>{if(sound)beep(n)},()=>timer.current,level,playTime),[])
 return <canvas width="800" height="640" className="trialCanvas" ref={canvas} aria-label={trials[id][0]}/>
}
export function Gauntlet({day,w,change,award,Pal,open}){
 const timer=useRef(false),[visible,show]=useState(false)
 const [choice,pick]=useState(null),[result,end]=useState(null),[attempt,tryAgain]=useState(0),[sound,toggle]=useState(false)
 const {list,cleared:done,beaten,origin}=dailySet(day,w)
 useEffect(()=>{if(w.trialDay!==day)change({trialOrigin:origin,trialDay:day,beaten,cleared:[]})},[day])
 const {limit:total,earned}=budget(day,w)
 const item=list[choice]
 const [level,setLevel]=useState(levels[0])
 const selectable=[3,10,20].includes(item?.id)
 const hint=item?.id===3?(level.stretch===1?'Normal speed throughout.':'At 9s, the clock runs at 1/'+level.stretch+' speed.'):
 item?.id===10?'Study '+level.numbers+' numbers for 6s. You get 7s to spot which three vanished, then tap them on the keypad.':
 item?.id===20?'Controls switch every '+level.interval+'s. Each button shows the key first, then where it moves you.':''
 function start(){if(sound)beep(1);tryAgain(n=>n+1);end(null)}
 function finish(ok,reason){announceResult(ok);
   if(sound)beep(ok?4:5)
   end({ok,reason,pack:ok&&!done.includes(item.id)&&packAvailable(w)})
   if(ok&&!done.includes(item.id)){
    const reward=credit(day,w,item.qty,item.id)
    const packs=Math.min(24-(w.stickerIds?.length||0),(w.packs||0)+1)
    change({...reward,...recordInk(w,reward.ink-w.ink,1,trials[item.id][0]),packs,trialOrigin:origin,beaten:[...beaten,item.id],trialDay:day,cleared:[...done,item.id]});award()
   }
 }
 if(item)return <div className="trial">
 <div className="trialTop"><button onClick={()=>{pick(null);end(null);tryAgain(0)}}>← Board</button><b>Attempt {attempt||1}</b><Prize qty={item.qty}/></div>
 <h3>{trials[item.id][0]}</h3><p>{item.id!==10&&trials[item.id][1]} {hint}</p>
 {selectable&&!result?.ok&&(!attempt||result)&&<div className="row tabs timerModes" role="group" aria-label="Difficulty">{levels.map(l=><button key={l.name} aria-pressed={level===l} onClick={()=>setLevel(l)}>{l.name}</button>)}</div>}
 {item.id===3&&<div className="row tabs timerModes">{["Show","Hide"].map((label,i)=><button key={label} aria-pressed={visible===(i===0)} onClick={()=>{timer.current=i===0;show(timer.current)}}>{label}</button>)}</div>}
 {attempt&&!result?<Board level={level} timer={timer} key={attempt} id={item.id} finish={finish} sound={sound}/>:<div className={result?.ok?"ready won":"ready"}>{result?.ok&&Array.from({length:9},(_,j)=><i key={j} style={{left:(6+j*11)+"%",animationDelay:(j%4)*.12+"s"}}><Icon size={21} kind={["heart","star","sparkle"][j%3]}/></i>)}<Pal i={item.id%6} w={98}/><strong>{result?result.ok?'Cleared! +'+item.qty+' Ink Drops'+(result.pack?' + 1 sticker pack!':''):result.reason:'Ready when you are.'}</strong>
 {result?.ok?<button className="pill dark" onClick={()=>{pick(null);end(null);tryAgain(0)}}>Back to challenges</button>:<button className="pill dark" onClick={start}>{result?'Retry':'Start'}</button>}</div>}
 {!attempt&&<button className="sound" onClick={()=>{if(!sound)beep(2);toggle(!sound)}}>♫ Sound {sound?'on':'off'}</button>}
 </div>
 return <div className="gauntlet"><div className="stash"><Drop/> {w.ink} Ink Drops</div>
 <p>{earned} / {total} Ink Drops earned today</p><small>Playground, island and challenges share today’s limit. Earn more today for a bigger allowance tomorrow.</small>
 {packAvailable(w)&&<small>Each win earns a sticker pack, too!</small>}
 {w.packs>0&&<button className="pill" onClick={()=>{open(null);navigation.path='/shop/stickers'}}>Open packs ({w.packs}) →</button>}
 <div className="sheets">{list.map(({id,qty},j)=><button key={id} disabled={done.includes(id)} onClick={()=>{setLevel(levels[0]);pick(j)}}>
 <span><Icon kind={['bolt','spiral','plane','flame'][Math.floor(id/6)]} size={23}/>{['Reflex','Puzzle','Arcade','Chaos'][Math.floor(id/6)]}</span>
 <Pal i={[1,3,5,2,4,0,2,1,4,5,3,2,4,3,0,4,0,1,5,0,3,2,5,1][id]} w={68}/><strong>{trials[id][0]}</strong>
 <b>{done.includes(id)?'Cleared ✓':<><Prize qty={qty}/> →</>}</b></button>)}</div>
 <small>{beaten.length} / 24 cleared · {beaten.length===24?"New cycle at midnight":"Refreshes at local midnight"}<br/>Unlimited retries. Beat all 24 to restart the cycle.</small>
 <div className="row"><button className="pill" onClick={()=>open(16)}>My Pet →</button></div></div>
}
