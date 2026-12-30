import {navigation} from './navigation'
import {clothes} from './catalog'
import {Body} from './pet-body'
import {Cookie} from './cookies'
import React,{useState} from 'react'
import {DoodleIcon as Icon} from './doodle-crew-footer'
import {Drop} from './island'
const pets=[
 ['Inky','Ink drop','#fff3bd','I collect stray dots.'],
 ['Mochi','Bunny','#ffdfe6','Hop, skip, snack!'],
 ['Biscuit','Puppy','#ffdfba','I heard a wrapper.'],
 ['Bubbles','Axolotl','#f6dbff','Let’s blow bubbles!'],
 ['Honey','Bumblebee','#fff0a2','Buzzing to meet you!'],
 ['Pebble','Turtle','#c7efd5','Slow walks, big plans.'],
 ['Nori','Octopus','#d8e9ff','Eight arms for hugs!'],
 ['Bao','Panda','#e5e1ff','Bamboo for two?']
]
function Shape({kind:i,ink}){
 const fill=ink||['white','white','#ffcf8e','#ffbfd1','#ffda4d','#a0e186','#c5abff','white'][i]
 const oval=<path fill={fill} d="M40 110C37 67 66 48 100 48C137 47 162 70 160 107C161 152 42 159 40 110Z"/>
 const pair=draw=>[1,-1].map(k=><g key={k} transform={k===1?'':'translate(200 0) scale(-1 1)'}>{draw}</g>)
 switch(i){
 case 1:return <>{pair(<><path fill={fill} d="M61 72C28 43 36 1 54 6C72 9 81 42 80 64Z"/><path stroke="#ff9bab" strokeWidth="10" d="M54 22Q53 34 65 51"/></>)}{oval}<path d="M95 113v10h10v-10M100 115v7"/></>
 case 2:return <>{oval}{pair(<path fill="#b16d43" d="M73 55C46 33 12 83 21 109C29 129 48 99 51 85Z"/>)}<ellipse cx="100" cy="110" rx="20" ry="17" fill="#fff2dc" stroke="none"/><path d="M92 113Q92 134 103 129Q111 125 108 111Z" fill="#ff869e"/><path fill="#111" d="M94 102Q100 99 106 102Q100 113 94 102Z"/></>
 case 3:return <>{pair(<><path fill="#ff7297" d="M50 117C13 140 2 109 31 103C-6 96 8 66 34 83C5 47 37 33 51 65L58 95Z"/><path fill="none" strokeWidth="2" d="M43 80L31 62M40 94L19 88M42 107L24 115"/></>)}<path fill={fill} d="M33 103C34 39 154 27 167 96C183 161 26 162 33 103Z"/>{pair(<path d="M56 88l3 -3m1 7 4 -4" stroke="#d75c7c"/>)}</>
 case 4:return <>{pair(<><path d="M80 63Q80 32 60 25" fill="none"/><circle cx="59" cy="24" r="6" fill="#111"/></>)}<path fill={fill} d="M43 105C43 29 155 29 157 99C160 167 47 175 43 105Z"/><path fill="#111" d="M58 65Q97 30 142 65Q103 74 58 65Z"/></>
 case 5:return <>{oval}{pair(<path d="M50 98l2 -2m1 6 2 -2" stroke="#498c48"/>)}</>
 case 6:return <><path fill={fill} d="M38 104C33 20 164 21 162 100Q164 132 140 127Q130 145 110 135Q95 149 79 134Q58 140 54 125Q35 126 38 104Z"/><path fill="none" strokeWidth="2" d="M58 69l7 -6m3 7 4 -5"/></>
 case 7:return <>{pair(<circle fill="#171717" cx="48" cy="55" r="25"/>)}{oval}{pair(<ellipse fill="#222" cx="74" cy="94" rx="16" ry="20" transform="rotate(32 74 94)"/>)}<path fill="#111" d="M94 104Q100 100 106 104L100 110Z"/></>
 default:return <><path fill={fill} d="M38 118C29 78 53 66 73 56Q98 45 91 30Q109 33 110 50C154 56 166 87 161 116C154 155 45 154 38 118Z"/><path fill="none" strokeWidth="2" d="M45 92l8 -13m-9 21 5 -9m96 31 6 -12"/></>
 }
}
const maxLove=45
function Bond({love}){
 const full=love>=maxLove,level=full?10:1+Math.floor(love/5),count=full?5:love%5
 return <div className="bond" aria-live="polite"><div><strong>Bond level {level} / 10</strong><b>{['New friends','Playmates','Pals','Good friends','Close pals','Best friends','Kindred spirits','Sidekicks','Inseparable','Soulmates'][level-1]}</b></div>
 <div className="hearts" aria-label={count+' of 5 hearts'}>{Array.from({length:5},(_,j)=>{
 const part=Math.min(1,Math.max(0,count-j))
 return <span key={j} className="heartSlot"><Icon kind="heart" size={27}/><i style={{clipPath:'inset(0 '+(part===0?100:part===1?0:50+(0.5-part)*81.25)+'% 0 0)'}}><Icon kind="heart" size={27}/></i></span>
 })}</div>
 <small>{full?'Maximum bond reached!':count===4.75?'One more cookie to level up!':'1 cookie = ¼ heart · 4 cookies = 1 heart'}</small></div>
}
export function Blob({gear=[],kind=0,sleep=false,awake=false,action=-1,look={},outfit={}}){
 outfit={...outfit,...clothes(look)}
 const on=i=>gear.includes(i)
 return <svg className="blob" viewBox="-5 -10 210 256" fill="white" stroke="#111" strokeWidth="3.4" strokeLinejoin="round" strokeLinecap="round">
 <ellipse cx="100" cy="233" rx="58" ry="7" fill="#1112" stroke="none"/>
 <Body i={kind} outfit={outfit} ink={outfit.skin||(on(4)?'#ff9ca5':on(5)?'#83d4ff':null)} bow={on(2)} meal={action===0&&<g className="snackMotion"><g transform="translate(75 86)"><Cookie i={0} size={50}/></g></g>}>
 <Shape kind={kind} ink={outfit.skin||(on(4)?'#ff9ca5':on(5)?'#83d4ff':null)}/>
 <path fill="none" stroke="#ff7155" strokeWidth="7" d="M57 111h8m68 0h8"/>
 {[76,124].map(x=><g key={x}>{(sleep||!awake&&document.documentElement.dataset.phase==="night")?<path d={'M'+(x-8)+' 94q8 8 16 0'} fill="none"/>:<g className="blink"><ellipse cx={x} cy="94" rx="7" ry="9" fill="#111"/><circle cx={x+2} cy="91" r="3" stroke="none"/></g>}</g>)}
 {action===0?<g className="chomp"><ellipse cx="100" cy="111" rx="10" ry="7" fill="#181615"/><path fill="#ff7497" stroke="none" d="M93 115Q100 108 107 115Q100 120 93 115Z"/></g>:action===1?<path fill="#ff829b" d="M87 106Q100 110 113 106Q100 134 87 106Z"/>:<path d="M89 107Q100 123 111 107" fill="none"/>}
 <g data-slot="hat" transform={kind===0?"translate(0 -5)":"translate(0 3)"}>{outfit.hat}{on(0)&&<g transform="rotate(13 100 50)"><path fill="#ffd944" d="M76 52L100 5L122 53Z"/><path stroke="#ff6234" strokeWidth="6" d="M92 29l15 -3M85 43l28 -4"/><circle fill="#ff6234" cx="100" cy="7" r="6"/></g>}
 {on(3)&&<path fill="#ffdc43" d="M74 54L63 20L85 34L99 8L114 34L137 19L127 55Z"/>}</g>
 <g data-slot="eyes">{outfit.eyes}
 {on(1)&&<><path fill="#111" d="M52 83H96Q97 111 75 108Q55 111 52 83ZM104 83H148Q147 109 126 108Q105 109 104 83Z"/><path d="M95 87h10"/><path stroke="white" d="M64 94l5 -5m48 6 6 -6"/></>}
</g></Body></svg>
}
export function Pet({wardrobe,world:w,change,open,enterShop,note}){
 const current=Number.isInteger(w.pet)&&pets[w.pet]?w.pet:0
 const [choosing,choose]=useState(false),[pick,select]=useState(current)
 const [mood,set]=useState(''),[name,rename]=useState(w.name)
 const [act,animate]=useState({i:-1,n:0})
 React.useEffect(()=>{
   if(act.i<0)return
   const timer=setTimeout(()=>{animate({i:-1,n:act.n});set('')},[1900,1800,3600][act.i])
   return ()=>clearTimeout(timer)
 },[act])
 const existing=w.pet!=null||w.adopted
 if(choosing||!existing){
   const switching=pick!==current&&(existing||w.love>0)
   function adopt(){
     if(existing&&pick===current){choose(false);return}
     const nickname=pick===current?w.name:pets[pick][0]
     change({pet:pick,adopted:true,name:nickname,...(pick===current?{}:{love:0,food:60,fun:70,rest:80,last:Date.now()})})
     animate({i:-1,n:act.n});rename(nickname);set(pets[pick][3]);choose(false)
   }
   return <div className="picker"><p>Choose your pet</p>
    <div className="pets">{pets.map(([label,type,color],i)=><button aria-pressed={pick===i} key={label} onClick={()=>select(i)} style={{background:color}}><Blob kind={i}/><strong>{label}</strong><small>{type}</small></button>)}</div>
    <div className="petNote" aria-live="polite">{switching?'Changing pets resets your bond to level 1. You keep your gear and Ink Drops.':existing?'This is your current pet.':pets[pick][3]}</div>
    <div className="row">{existing&&pick!==current&&<button className="pill" onClick={()=>{select(current);choose(false)}}>Cancel</button>}<button className="pill dark" onClick={adopt}>{existing&&pick===current?'Back to my pet':(switching?'Switch to ':'Adopt ')+pets[pick][0]}</button></div>
   </div>
 }
 function care(i){
 if(!w.cookies[i]){open(19);return}
 const cookies=[...w.cookies];cookies[i]--
 const stats=[w.food,w.fun,w.rest];stats[i]=Math.min(100,stats[i]+25)
 const love=Math.min(maxLove,w.love+.25)
 if(love>w.love&&love%5===0)note('Bond level '+(1+love/5)+'!')
 animate(a=>({i,n:a.n+1}))
 set(['Nom nom!','Wheeeee!','Zzz…'][i])
 change({cookies,food:stats[0],fun:stats[1],rest:stats[2],love,last:Date.now()})
 }
 return <><div className="balance"><Drop/>{w.ink} Ink Drops</div>
 <div className="petPaper"><button className="petActor" aria-label="Pet your doodle" onClick={()=>{animate(a=>({i:1,n:a.n+1}));set("Love you!")}}><div key={act.n} className={['eating','joyful','napping'][act.i]}>
 <Blob kind={current} look={w.petLook} sleep={act.i===2} action={act.i}/>

 {act.i===1&&['heart','star','heart'].map((k,j)=><i key={j} className={'cheer c'+j}><Icon kind={k} size={22}/></i>)}
 {act.i===2&&<i className="napMarks">zzZ</i>}
 </div></button>
 <span>{mood||(!w.adopted?'Take me home?':w.food<40?'Toast, please!':'Hi, bestie!')}</span></div>

 <form onSubmit={e=>{e.preventDefault();if(name.trim()){change({name:name.trim(),adopted:true});set('I’m '+name.trim()+'!')}}}><input aria-label="Pet name" maxLength={16} value={name} onChange={e=>rename(e.target.value)}/><button className="pill" disabled={!name.trim()}>{w.adopted?'Rename':'Adopt'}</button></form>
 <div className="needs">{['Feed','Play','Nap'].map((k,i)=><button key={k} onClick={()=>care(i)}><b><Cookie i={i}/> × {w.cookies[i]}</b>{w.cookies[i]?k:'Earn more'}<meter min="0" max="100" value={[w.food,w.fun,w.rest][i]}/></button>)}</div>
 <button className="jarLink" onClick={()=>open(19)}>How to earn cookies →</button><Bond love={w.love}/>
 <div className="row"><button className="pill dark" onClick={enterShop}>Visit Ink Shop →</button><button className="pill" onClick={wardrobe}>Wardrobe</button></div><button className="jarLink" onClick={()=>{open(null);navigation.path="/room"}}>Pet room →</button><button className="switchPet" onClick={()=>{select(current);choose(true)}}>Change your pet</button></>
}

