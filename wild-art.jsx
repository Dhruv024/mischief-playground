import React,{memo} from 'react'
import {Critter,Face} from './garden-art'
import {pairs,cross,secret,fusion} from './wild-engine'

const ink='#281b24',milk='#fff9e7'
const outline={stroke:ink,strokeLinecap:'round',strokeLinejoin:'round',strokeWidth:3.6,fill:milk,'aria-hidden':true}
const inks=['#67d8f2','#fff3db','#ffa357','#a1dc54','#ff7042','#f892b7','#538de7','#ddc2fa','#ffa62f','#bb91fa','#ff514a','#fc8edf']
const Heart=()=> <path d="M50 86Q-5 45 17 22Q32 5 50 26Q70 4 84 23Q105 46 50 86Z" fill="#ff5049"/>
export const Icon=memo(function Icon({type,gold}){
 let art
 switch(type){
 case 'coin':art=<><ellipse fill="#e18b32" cx="49" cy="54" rx="40" ry="39"/><ellipse fill="#ffdd49" cx="49" cy="48" rx="39" ry="38"/><path d="M28 32Q40 15 62 24" stroke="#fffbd9" fill="none" strokeWidth="6"/><path d="M49 68Q26 60 33 41Q48 41 49 55Q51 34 72 34Q72 51 54 59L53 70Z" fill="#f5a22a"/></>;break
 case 'heart':art=<><Heart/><path d="M23 36Q23 28 31 28" fill="none" stroke="white" strokeWidth="7"/></>;break
 case 'lab':art=<><path d="M38 11H62L60 41L87 79Q92 90 77 90H19Q8 89 15 76L40 41Z" fill="#fcfff7"/><path d="M31 54Q49 44 68 53L85 80Q88 87 78 88H21Q11 88 17 78Z" fill="#ba91fa"/><path d="M34 12h32" strokeWidth="9"/><circle cx="63" cy="33" r="7" fill="#ffb8df"/><circle cx="78" cy="14" r="5" fill="#ffdb55"/><Face x={50} y={69}/></>;break
 case 'shield':art=<><path fill="#5ba8eb" d="M50 6Q64 17 90 21Q91 78 50 94Q9 77 10 20Q32 19 50 6Z"/><path fill="#bfe9ff" d="M50 18Q64 27 78 29Q77 64 50 81Q23 63 21 29Q37 27 50 18Z"/><path fill="#ffdd54" d="M50 26L57 40 73 43 61 54 63 68 50 61 36 68 38 53 28 43 43 41Z"/></>;break
 case 'dig':art=<g transform="rotate(36 50 50)"><path d="M45 18H55V65H45Z" fill="#e19954"/><path d="M31 51H69Q76 73 50 96Q23 74 31 51Z" fill="#85b5c8"/><path d="M50 58v17M40 60v5" fill="none"/><path d="M32 7H68Q67 32 50 32Q33 31 32 7ZM41 14H59Q50 33 41 14Z" fill="#ff705a" fillRule="evenodd"/></g>;break
 case 'can':case 'spray':art=<><path d="M61 38Q89 10 94 49Q93 73 69 71M44 39Q34 4 68 12Q82 14 76 37" fill="none" strokeWidth="9"/><path d="M40 56L14 36 10 45 37 80M31 35H79L76 82Q54 92 34 83Z" fill={gold?'#ffd94e':'#69cce4'}/><path d="M4 48L17 25 24 42 15 52Z" fill="#ffdd7c"/><Face x={55} y={57}/></>;break
 case 'crow':art=<><path d="M50 49v45M9 63l82-9" strokeWidth="7"/><path d="M28 48L70 48 83 69 65 67 69 84 30 87 35 67 14 75Z" fill="#ef7550"/><circle cx="50" cy="36" r="22"/><Face x={50} y={37}/><path d="M28 20Q31-3 54 7Q73 8 71 22L88 28Q59 35 12 26Z" fill="#f5be5e"/></>;break
 case 'fence':art=<><path d="M6 33H94V49H6ZM6 63H94V75H6Z" fill="#ca8554"/>{[10,40,70].map(x=><path key={x} transform={'translate('+x+' 0)'} fill="#ffd887" d="M0 24L10 10 20 24V89H0ZM10 38V40M10 68V70"/>)}</>;break
 case 'picker':art=<><path fill="#96db84" d="M24 46Q35 9 69 13Q89 26 55 58Z"/><path d="M27 41q0-37 26-37t22 37" fill="none" strokeWidth="6"/><path d="M9 38h82L78 87H23Z" fill="#ee9959"/><path d="M8 38H92V49H8Z" fill="#ffd87d"/><Face x={50} y={65}/></>;break
 case 'land':art=<>{[0,1,2,3].map(i=><g key={i} transform={'translate('+(6+i%2*46)+' '+(8+Math.floor(i/2)*44)+')'}><rect width="40" height="38" rx="10" fill={i===3?'#8bce61':'#cd8650'}/><path d="M9 16l6-3m12 12 4-3" stroke="#83452c"/></g>)}</>;break
 case 'drop':art=<><path d="M50 8Q97 65 71 85Q50 100 29 84Q3 65 50 8Z" fill="#62d2ff"/><path d="M32 63l5-12" stroke="white" strokeWidth="7"/></>;break
 case 'roots':art=<><path d="M49 95Q20 75 41 48Q34 31 12 45Q13 15 48 26Q74-3 87 25Q64 23 62 47Q82 29 93 48Q65 57 73 72L65 94" fill="#fd8662"/><Face x={52} y={64} mood="angry"/></>;break
 case 'twister':art=<>{[0,1,2,3].map(i=><ellipse key={i} className="wgWhirl" style={{animationDelay:-i*.11+'s'}} cx={49+Math.sin(i*2)*6} cy={21+i*20} rx={44-i*10} ry={14-i} fill={i%2?'#85acdf':'#cceaff'}/>)}<Face x={53} y={37} mood="angry"/></>;break
 case 'rain':art=<><path d="M24 63Q-2 60 8 35Q12 24 28 26Q40-8 66 17L73 27Q94 24 95 46Q95 67 67 64Z" fill="#8ab8fb"/><Face x={51} y={41} mood="scared"/><path d="M29 74l-6 14M52 75l-7 17M75 73l-6 14" stroke="#2186c9" strokeWidth="7"/></>;break
 case 'meteor':art=<><path d="M6 58L34 17 33 33 93 4 76 30 96 25 57 83Z" fill="#ff763c"/><circle cx="39" cy="61" r="31" fill="#ffcc4c"/><Face x={38} y={61} mood="angry"/></>;break
 case 'ufo':art=<><path d="M19 58Q14 5 49 5Q87 5 81 58Z" fill="#b6eafa"/><circle cx="50" cy="43" r="23" fill="#b8ec65"/><Face x={49} y={37}/><ellipse cx="50" cy="62" rx="46" ry="16" fill="#ad86fa"/>{[22,50,78].map(x=><circle key={x} cx={x} cy="63" r="6" fill="#ffdf46"/>)}</>;break
 case 'heat':art=<>{Array.from({length:8},(_,i)=><path key={i} transform={'rotate('+i*45+' 50 50)'} d="M50 4V12" strokeWidth="6"/>)}<circle cx="50" cy="50" r="31" fill="#ffb934"/><Face x={50} y={50} mood="angry"/></>;break
 case 'worm':art=<><path d="M12 83Q29 49 43 74Q57 97 61 40Q68 15 82 35Q84 98 51 93Q29 80 22 93Z" fill="#fd97a0"/><circle cx="70" cy="34" r="21" fill="#ffabb1"/><Face x={69} y={32}/></>;break
 case 'butterfly':art=<><g className="wgFlutter"><path d="M50 50C43 4 -6 7 14 47Q21 59 32 56C-3 80 42 100 50 62C56 99 99 75 70 57C105 55 99-3 62 25Z" fill="#ffafda"/><circle cx="26" cy="36" r="6"/><circle cx="76" cy="37" r="6"/></g><path d="M50 68V43L39 32M50 43L61 33" fill="none" strokeWidth="5"/></>;break
 default:return <Foe type={0}/>
 }
 return <svg viewBox="0 0 100 100" {...outline}>{art}</svg>
})
export const Foe=memo(function Foe({type}){
 return <svg viewBox="0 0 120 120" {...outline}>
 {type===0?<><path d="M12 95Q19 79 69 68L72 46H98L101 91Q84 106 12 95Z" fill="#ffd25d"/><circle cx="42" cy="62" r="34" fill="#f593b0"/><path d="M48 92C-6 76 38 13 61 52Q72 81 43 76Q26 66 43 56L49 61M77 42L71 17M96 42L105 14" fill="none"/><circle cx="71" cy="16" r="5" fill={ink}/><circle cx="104" cy="14" r="5" fill={ink}/><circle cx="87" cy="54" r="25" fill="#ffe17e"/><Face x={87} y={54} mood="angry"/></>:
 type===1||type===3?<><path d="M17 91Q21 22 50 24Q94 12 102 90Z" fill="#ad734d"/><path d="M19 80Q1 95 16 106L46 103Q64 91 92 106Q119 107 104 88Q87 74 78 93Q50 73 19 80Z" fill="#da9b61"/><ellipse cx="60" cy="70" rx="27" ry="18" fill="#fae3bd"/><Face mood="angry" x={60} y={53}/><ellipse cx="60" cy="59" rx="11" ry="8" fill="#ef8086"/><path d="M52 69v12h16V69M60 71v9"/>{type===3&&<Crown/>}</>:
 type===2?<><g className="wgPetals">{Array.from({length:11},(_,i)=><ellipse key={i} cx="60" cy="24" rx="14" ry="22" transform={'rotate('+i*360/11+' 60 60)'} fill={i%2?'#ffb438':'#ffda46'}/>)}</g><circle cx="60" cy="60" r="39" fill="#a5db5b"/><path d="M35 39L50 45M85 39L71 46" strokeWidth="6"/><path className="wgChomp" d="M31 56Q58 62 89 53C85 100 39 98 31 56Z" fill="#842b43"/><path d="M36 57l8 14 8-12 8 11 7-12 9 10 9-13M49 86l4-11 8 12 5-10 5 8" fill="white" strokeWidth="2.5"/></>:
 <><path d="M9 87Q13 28 48 29C96 13 92 62 108 81Q118 107 90 102Q73 118 59 102Q39 115 31 101Q6 113 9 87Z" fill={type===4?'#87aefa':'#b083ef'}/><Face mood="angry" x={60} y={57}/><path d="M35 73Q66 62 85 73Q61 115 35 73Z" fill="#862746"/><path d="M39 72l8 13 6-16M68 69l6 15 7-13"/><Crown/>{type===5&&<path d="M35 37Q8 39 9 12L38 23M85 37Q114 40 112 12L83 24" fill="#f76166"/>}</>}
 </svg>
})
const Crown=()=> <path d="M38 35L30 8 51 17 60 3 72 17 91 9 83 36Z" fill="#ffde57"/>
export const Creature=memo(function Creature({id,mood}){
 if(id<72)return <Critter id={id} mood={mood}/>
 if(id===secret)return <Foe type={5}/>
 const {pair,v}=cross(id),[a,b]=pairs[pair],l=v%6,c=inks[v]
 const flight=id===fusion(13,11)||l===5
 const spike=a===2||b===2,fire=l===4||b===4
 return <svg viewBox="0 0 120 120" {...outline}>
 {[-1,1].map(k=><g key={k} transform={'translate(60 0) scale('+k+' 1)'}>
 {flight&&<g className="mgWing"><path d="M31 60Q72 27 55 58Q68 60 43 74L26 76Z"/></g>}
 {spike&&<path d="M33 41L55 28 47 57 58 69 33 77" fill="#79cf64"/>}
 <path d="M14 89Q29 97 28 107Q18 113 10 103L8 92Z" fill="#653b37"/>
 </g>)}
 {b===3&&Array.from({length:9},(_,i)=><ellipse key={i} cx="60" cy="25" rx="16" ry="22" transform={'rotate('+i*40+' 60 61)'} fill="#ffcc43"/>)}
 <path d={a===1?'M60 105C4 71 14 18 60 30C106 18 116 72 60 105Z':a===0?'M37 49Q18 105 61 100Q100 105 84 49Z':'M21 73C5 19 53 23 60 34C84 14 115 49 98 77Q94 109 60 97Q24 108 21 73Z'} fill={a===0?milk:c}/>
 {a===0&&<><path d="M10 53Q14 10 59 12Q99 11 111 53Q88 66 10 53Z" fill={c}/>{[33,60,86].map(x=><circle key={x} cx={x} cy={x===60?26:41} r="7"/>)}</>}
 {a===1&&<path d="M56 31Q32 1 28 24L42 34 33 42 62 37 85 43 77 32 94 20Q74 9 56 31Z" fill="#6fcf5c"/>}
 {spike&&<path d="M34 28L28 9 49 19 59 3 69 19 90 12 83 32" fill="#6fcf5c"/>}
 {fire&&<path className="mgFire" d="M48 32L36 12 55 19 62 2 71 22 84 11 75 34Q62 43 48 32Z" fill="#ff8735"/>}
 {(b===5||l===3)&&<path d="M39 38Q10 42 14 10L42 26M82 39Q108 41 105 10L79 27" fill="#6a468d"/>}
 {v>=6&&<Crown/>}
 <Face mood={mood||(fire?'angry':'happy')} y={a===0?73:63}/>
 {flight&&spike&&<><ellipse cx="60" cy="75" rx="14" ry="9" fill="#ffb4b6"/><path d="M55 73v3m10-3v3M35 56Q23 58 34 45Q43 40 40 54Z" fill={ink}/></>}
 {id===fusion(21,0)&&<path d="M40 79Q59 72 80 78Q62 113 40 79Z" fill="#a93e56"/>}
 </svg>
})

