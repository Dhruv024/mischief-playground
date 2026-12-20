import {recordInk} from './economy'
import {soundOut} from './sound'
import React,{useState,useEffect} from 'react'
import {Blob} from './pet'
import {Art} from './stickers'
import {Drop,Squiggle} from './island'
const ink='#231e25',cream='#fff8e7',honey='#ffca52',rose='#ff8e8b',mint='#78cda5',blue='#80c3ff',lilac='#bb9cf9'
const groups=['Walls','Rug','Bed','Lamp','Plant','Toy']
const names=[
 ['Vanilla dots','Mint stripes','Peach hearts','Twilight stars'],
 ['Sunny oval','Berry check','Ocean rings','Daisy field'],
 ['Toast bunk','Cloud nine','Melon slice','Midnight den'],
 ['Buttercup','Toadstool','Reading light','Starbeam'],
 ['Little sprout','Prickles','Blossom','Lemon tree'],
 ['Beach ball','Lucky dice','Rubber duck','Planet Pop']]
const tones=[['#fff1cf','#c8efdf','#ffdbce','#ccc8fa'],[honey,rose,blue,mint],['#e79553',blue,mint,lilac],[honey,rose,mint,lilac],[mint,'#69ba80',rose,honey],[rose,blue,honey,lilac]]
const costs=[0,4,8,14]
function Face({x,y}){
 return <g transform={'translate('+x+' '+y+')'}><path d="M-12 -3v4M12 -3v4M-5 2q5 8 10 0" fill="none"/><path stroke={rose} d="M-17 4h3M14 4h3"/></g>
}
const star="M0 -21L6 -7L22 -5L10 6L14 21L0 13L-14 21L-10 6L-22 -5L-6 -7Z"
function Piece({g,v,on=false}){
 const c=tones[g][v]
 const a=[0,1,2,3,4]
 return <g stroke={ink} fill={c} strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round">
 {g===0?<><path d="M0 0H120V110H0Z"/><Marks v={v}/></>:g===1?<g transform="translate(60 54) scale(1 .65)">
 {v===3?Array.from({length:10},(_,i)=><ellipse key={i} rx="19" ry="35" transform={'rotate('+i*36+') translate(0 -28)'} fill={cream}/>):<ellipse rx="58" ry="57"/>}
 <ellipse rx={v===3?31:49} ry={v===3?31:47} strokeDasharray={v===2?'none':'3 5'} fill={v===3?honey:'none'} strokeWidth="1.5"/>
 {v===1&&<path d="M-18 -41V41M18 -41V41M-42 -17H42M-42 17H42" stroke="#fff5" strokeWidth="12"/>}
 {v===2&&<circle r="34" fill={cream}/>}</g>:g===2?<>
 <path d="M10 92v12h12l4-12M96 92v12h12V90" fill="#99613e"/>
 {v===1?<path d="M12 80Q-7 45 17 38Q16 16 42 20Q61-10 84 20Q108 15 106 43Q125 56 106 80" fill="white"/>:<path d="M10 80V35Q-2 10 26 9Q60 1 94 9Q122 12 110 35V80Z"/>}
 {v===3?<><path d="M21 78Q25 -12 98 38L104 78Z" fill="#403965"/><path transform="translate(60 19) scale(.42)" fill={honey} d={star}/></>:<Face x={60} y={28}/>}
 <path d="M12 76L18 49Q23 39 52 45L104 47L112 78" fill={v===2?'#ff7972':cream}/>
 <path d="M20 59Q13 39 32 42Q60 40 55 59Q40 65 20 59Z" fill="white"/>
 <path d="M54 49Q81 44 105 49L114 81H48Z" fill={v===0?rose:c}/>
 <path d="M54 49L48 81M72 50L68 80M92 51L96 80M53 59L107 60M53 70H110" stroke="#fff9" strokeWidth="3"/>
 <path d="M6 74Q51 79 114 74L115 96Q60 99 5 96Z"/>
 </>:g===3?<>
 {on&&<circle cx="60" cy="43" r="60" fill="#ffed8290" stroke="none"/>}
 <path d="M57 45H64V93H57ZM33 102Q34 87 60 88Q87 86 88 102Z" fill="#d98750"/>
 <path d="M84 47V73" fill="none"/><circle cx="84" cy="74" r="5"/>
 <path fill={on?'#fffcc9':c} d={['M37 12L82 10L102 60Q60 65 17 60Z','M11 57Q18 -5 66 7Q104 11 109 58Q58 68 11 57Z','M14 56Q18 2 60 7Q100 7 105 52L100 60H18Z','M60 2L75 25L106 27L85 48L90 78L60 63L30 78L34 48L14 27L45 25Z'][v]}/>
 {v===1&&<g fill={cream}><circle cx="37" cy="30" r="9"/><circle cx="82" cy="22" r="7"/></g>}<Face x="60" y="42"/>
 </>:g===4?<>
 <path d="M60 78L59 26M59 64L34 41M58 52L86 29" fill="none"/>
 {v===1?<path d="M48 74V58Q14 58 21 31Q29 22 34 34V42H47V23Q60 -7 73 23V46H85V33Q97 21 100 36Q104 61 73 60V74Z"/>:
 <g fill={mint}><path d="M56 57Q14 65 11 31Q41 22 56 57ZM61 45Q67 9 109 16Q108 44 61 45ZM59 38Q27 32 36 4Q64 5 59 38ZM62 66Q89 40 105 53Q92 76 62 66Z"/>
 {v===2&&<g transform="translate(57 27)">{a.map(i=><circle key={i} transform={'rotate('+72*i+') translate(0 -15)'} r="12" fill={rose}/>)}<circle r="10" fill={honey}/></g>}
 {v===3&&<g fill={honey}><circle cx="29" cy="43" r="11"/><circle cx="79" cy="26" r="12"/><circle cx="68" cy="57" r="10"/></g>}</g>}
 <path fill="#e69368" d="M30 68H90L83 104H38Z"/><Face x="60" y="86"/>
 </>:v===1?<><rect x="16" y="9" width="87" height="89" rx="15"/>{[30,86].flatMap(x=>[24,83].map(y=><circle key={x+y*100} cx={x} cy={y} r="6" fill={cream}/>))}<Face x="60" y="51"/></>:v===2?<><path d="M22 53Q8 -5 59 10Q87 17 72 53Q87 56 107 42Q115 99 55 99Q-3 96 22 53Z"/><path d="M11 30L38 37L12 47Z" fill="#ff7948"/><circle cx="48" cy="28" r="4" fill={ink}/><path d="M44 68Q56 86 81 64" fill="none"/></>:<>
 <circle cx="60" cy="55" r="47"/>
 {v===3?<path fill={honey} d="M15 52Q-15 86 109 37Q137 50 49 81Q-16 101 15 52Z"/>:<path fill={cream} d="M17 35Q70 40 77 11Q108 46 60 78Q43 90 43 98Q18 87 17 35Z"/>}
 <Face x="56" y={v===3?36:51}/></>}
 </g>
}
function Marks({v}){
 return <g stroke="none" fill="#39263a26">{[0,1,2,3].map(i=><g key={i} transform={'translate('+(i%2*60+15)+' '+(Math.floor(i/2)*50+15)+')'}>
 {[<circle r="3"/>,<rect x="-8" y="-15" width="18" height="51" fill="#fff6"/>,<path d="M0 9Q-17-4-7-7Q-4-9 0-4Q7-12 10-4Q11 1 0 9"/>,<path transform="scale(.52)" d={star}/>][v]}</g>)}</g>
}
function Scene({w,look,phase,change}){
 const night=phase==='night'
 const [lamp,light]=useState(false),[weather,sky]=useState(0),[music,play]=useState(false),[grow,water]=useState(0),[nap,sleep]=useState(false),[event,tell]=useState({}),frame=w.wallPrint||0
 const ids=w.stickerIds?.length?w.stickerIds:[6,13,0]
 function react(text,type){tell({text,type})}
 useEffect(()=>{if(event.text){const t=setTimeout(()=>tell({}),2700);return()=>clearTimeout(t)}},[event])
 useEffect(()=>{
  if(!music)return
  const step=night ? .42 : .23,notes=night?[523,392,330,392,294,330,262,0]:[523,659,784,0,659,587,523,392,440,523,659,0,587,494,523,0]
  const audio=window.AudioContext?new AudioContext():null
  if(audio)notes.forEach((hz,i)=>{
   if(!hz)return
   const t=audio.currentTime+.04+i*step,o=audio.createOscillator(),gain=audio.createGain()
   o.type='sine';o.frequency.value=hz
   gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.045,t+.02);gain.gain.exponentialRampToValueAtTime(.0001,t+step*1.6)
   o.connect(gain).connect(soundOut(audio));o.start(t);o.stop(t+step*1.7)
  })
  const timer=setTimeout(()=>play(false),1000*step*(notes.length+1))
  return ()=>{clearTimeout(timer);audio?.close()}
 },[music,night])
 const actions=[
 ['Change weather',()=>{sky((weather+1)%3);react(['Pitter patter…','Snow day!','Hello, sky!'][weather])}],
 ['Change picture',()=>{change({wallPrint:(frame+1)%ids.length});react(w.stickerIds?.length?'From my collection!':'Little prints for my wall.') }],
 ['Water plant',()=>{water((grow+1)%4);react(['A tiny sip!','Growing up…','Look, flowers!','Fresh start.'][grow],'water')}],
 ['Toggle lamp',()=>{light(!lamp);react(lamp?'Lights out!':'Nice and cosy.') }],
 ['Play or stop music',()=>{play(!music);react(music?'Quiet time.':night?'My lullaby…':'Do the noodle!')}],
 ['Use bed',()=>{sleep(!nap);react(nap?'Stretch…':'Five more minutes…')}],
 ['Play with toy',()=>{sleep(false);react(night?'A midnight roll…':'Catch!','toss')}],
 ['Pet your friend',()=>{sleep(false);react(night?'zzz…':['I love it here!','You found my tickle spot!','One more cuddle?'][Math.floor(Math.random()*3)],'hop')}]
 ]
 function target(i,x,y,width,height,children,cls=''){
 return <button className={'nookHit '+cls} aria-label={actions[i][0]} title={actions[i][0]} onClick={actions[i][1]} style={{left:x/9+'%',top:y/5.4+'%',width:width/9+'%',height:height/5.4+'%'}}>{children}</button>
 }
 function item(g){return <svg viewBox="0 0 120 110"><Piece g={g} v={look[g]} on={lamp}/></svg>}
 return <div className={'nookScene '+phase+(lamp?' lit':'')}>
 <svg className="interior" viewBox="0 0 900 540" fill="none" stroke={ink} strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">
 <defs><pattern id="roomDots" width="120" height="100" patternUnits="userSpaceOnUse"><Marks v={look[0]}/></pattern></defs>
 <path fill={tones[0][look[0]]} d="M-4 -4H904V360H-4Z"/><path fill="url(#roomDots)" d="M-4 -4H904V360H-4Z"/>
 <path fill="#eeb37d" d="M-4 349H904V544H-4Z"/><path fill={cream} d="M-4 333H904V354H-4Z"/>
 <g stroke="#985735" strokeWidth="2" opacity=".58">
 {[382,422,476].map((y,i)=><path key={y} d={'M0 '+y+'q410 -3 900 0m-830 12h45m480 11h51m-405 -17h69'}/>)}
 {Array.from({length:7},(_,i)=><path key={i} d={'M'+(i*145+15)+' 355l'+((i-3)*43)+' 190'}/>)}</g>
 <path d="M0 15Q220 108 441 13Q675 127 900 14" />
 {Array.from({length:17},(_,i)=>{const x=i*53+23,t=x<441?x/441:(x-441)/459
 return <path key={i} transform={'translate('+x+' '+(15+(x<441?181:220)*t*(1-t))+') rotate('+((t-.5)*-52)+')'} fill={[rose,blue,honey,mint,cream][i%5]} d="M-17 0L1 31L17 0Z"/>})}
 <ellipse cx="174" cy="420" rx="132" ry="18" fill="#66392733" stroke="none"/>
 <g transform="translate(241 301) scale(3.7 2.44)"><Piece g={1} v={look[1]}/></g>
 <path fill="#a46147" d="M697 360L693 407H711L720 360M842 360L851 407H867L864 360Z"/>
 <path fill="#d99263" d="M676 270L874 268V379L677 377Z"/><path fill="#ffce87" d="M666 256H881V275H666ZM687 286H861V320H687ZM687 329H861V367H687Z"/>
 <circle cx="774" cy="303" r="6" fill={cream}/><circle cx="774" cy="348" r="6" fill={cream}/>
 </svg>
 {target(0,89,91,236,180,<svg viewBox="0 0 236 180" stroke={ink} strokeWidth="4" fill={cream} strokeLinejoin="round">
 <rect x="6" y="3" width="223" height="170" rx="11"/><rect x="17" y="14" width="201" height="148" fill={night?'#434887':phase==='day'?'#95dafa':'#ffa992'}/>
 <circle cx="65" cy="53" r="24" fill={night?cream:honey}/><Face x="65" y="53"/>
 <path fill="white" d="M133 70Q117 49 144 48Q149 23 172 39Q200 36 199 61Q201 75 133 70"/>
 <path fill={night?'#42756c':mint} d="M17 115Q74 78 156 129L218 108V163H17Z"/><path fill={night?'#315655':'#96cd71'} d="M67 162Q138 98 218 101V162Z"/>
 {!!weather&&Array.from({length:18},(_,i)=><path key={i} className="skySpeck" style={{animationDelay:-i*.23+'s'}} stroke="white" strokeLinecap="round" d={'M'+(32+i*57%180)+' '+(24+i*23%91)+(weather===1?'l-4 12':'v1')}/>)}
 <path d="M114 13H124V161H114ZM16 84H219V94H16ZM2 158H234V177H2Z"/></svg>)}
 {target(1,554,100,112,126,<div className="nookFrame"><Art i={ids[frame%ids.length]}/></div>)}
 {target(2,757,126-grow*9,137+grow*5,150+grow*9,<>{item(4)}{grow===3&&<b>✿</b>}{event.type==='water'&&<i>•••</i>}</>,'housePlant')}
 {target(3,651,151,114,120,item(3),'houseLamp')}
 {target(4,720,291,110,62,<svg viewBox="0 0 110 62" stroke={ink} strokeWidth="3.5"><rect x="2" y="3" rx="9" width="106" height="56" fill={rose}/><circle cx="32" cy="31" r="21" fill={ink}/><circle cx="32" cy="31" r="8" fill={honey}/><path d="M64 21H94M64 30H94M64 39H94" strokeLinecap="round"/>{music&&<text x="19" y="-9" fontSize="37" strokeWidth="1">♫ ♪</text>}</svg>)}
 {target(5,40,201,257,234,item(2))}
 {target(6,617,391,89,84,<div key={event.type} className={event.type==='toss'?'tossToy':''}>{item(5)}</div>)}
 {target(7,nap?106:344,nap?228:175,nap?134:205,nap?150:253,<div className={'figure '+(night||nap?'idle':music||['toss','hop'].includes(event.type)?'jump':'idle')}><Blob kind={w.pet??0} look={w.petLook} sleep={night||nap}/>{(night||nap)&&<i>zzZ</i>}</div>,'homePet')}
 {event.text&&<div role="status" className="nookSpeech">{event.text}</div>}
 </div>
}
export function Nook({w,home,change,open,phase,wardrobe}){
 const [g,category]=useState(0),[v,preview]=useState(null)
 const room=w.room||{owned:[],look:[0,0,0,0,0,0]}
 const current=room.look[g],selected=v??current,id=g+'-'+selected
 const owned=!selected||room.owned.includes(id),price=owned?0:costs[selected]
 const look=room.look.map((x,j)=>j===g?selected:x)
 function apply(){
 if(price>w.ink||selected===current)return
 change({ink:w.ink-price,...recordInk(w,-price,7,groups[g]+' · '+names[g][selected]),room:{look,owned:owned?room.owned:[...room.owned,id]}})
 preview(null)
 }
 return <div className="market wrap petNook">
 <div className="shopTop"><button data-ink="yes" onClick={home}>← Playground<Squiggle/></button><button data-ink="yes" onClick={()=>wardrobe(true)}>Wardrobe<Squiggle/></button><button data-ink="yes" onClick={()=>open(7)}>Earn Ink <Drop/><Squiggle/></button></div>
 <div className="shopTitle"><h1>Pet room <em>✳</em></h1><button className="pill" onClick={()=>open(16)}>{w.adopted||w.pet!=null?'Care for '+w.name:'Choose your pet'} →</button></div>
 <div className="nookLayout"><div><Scene w={w} look={look} phase={phase} change={change}/>
 <div className="nookTip"><strong>{w.name}’s place</strong> <span>Try the lamp, window or toy!</span></div></div>
 <section className="nookShop"><div className="nookTip"><strong>Decorate</strong><b><Drop/> {w.ink} Ink</b></div>
 <div className="departments">{groups.map((name,i)=><button key={i} aria-pressed={g===i} onClick={()=>{category(i);preview(null)}}>{name}</button>)}</div>
 <div className="nookChoices">{names[g].map((name,j)=><button key={j} aria-pressed={selected===j} className="product" onClick={()=>preview(j)}>
 <div style={{background:['#fff2c7','#d8f6e7','#ffe1dc','#ede1ff'][j]}}><svg viewBox="-4 -4 128 118"><Piece v={j} g={g}/></svg></div><strong>{name}</strong><span>{current===j?'In room ✓':!j||room.owned.includes(g+'-'+j)?'Owned':<><Drop/>{costs[j]}</>}</span></button>)}</div>
 {selected===current?<p>Tap a piece to try it in your room.</p>:<div className="nookBuy"><button className="pill" onClick={()=>preview(null)}>Undo</button><button className="pill dark" disabled={w.ink<price} onClick={apply}>{price>w.ink?'Need '+(price-w.ink)+' more Ink':owned?'Place in room':'Buy & place · '+price+' Ink'}</button></div>}
 </section></div></div>
}
