import React from 'react'
import {recipe} from './garden-game'

const ink='#281b24',cream='#fff8e4'
const pen={stroke:ink,strokeLinejoin:'round',strokeLinecap:'round',fill:cream}
const colors=['#74dafa','#fff9df','#b36441','#abdf48','#ff7b39','#c596fc']
const fruit=['#ff5147','#f93960','#80d371','#ffcf39','#ff9437','#aa84fd']
export function Tool({id}){
 const n=id%6,c=id<6?fruit[n]:colors[n]
 return <svg viewBox="0 0 56 56" {...pen} strokeWidth="2.8" aria-hidden="true">
 {id<6?<g transform="rotate(-7 28 28)">
 <path fill={c} d="M9 5L47 6 49 51 7 50Z"/><path fill={cream} d="M9 12L47 13 48 44 8 43Z"/><path d="M14 8h27M13 47h29" strokeWidth="1.3" strokeDasharray="3 4"/>
 {n===0?<><path d="M22 28l-2 9q8 4 15 0l-2-9"/><path d="M14 30C13 11 42 10 42 29Q28 32 14 30Z" fill={c}/><circle cx="24" cy="22" r="3" fill="white" stroke="none"/></>:
 n===1?<><path d="M27 40Q5 19 27 21Q50 18 31 39Z" fill={c}/><path d="M28 21l-7-3 4 6 6-7 6 3-5 4" fill="#79ce6a"/><path d="M26 28v1m5 2v1" stroke="white"/></>:
 n===2?<path d="M24 40v-8q-11 2-8-9q4-3 5 3h3v-6a5 5 0 0110 0v10l3-1q0-8 5-5 2 13-9 11v5z" fill={c}/>:
 n===3?<><path d="M29 31v10l8-6" fill="#b6db63"/><Flower x={28} y={26} r={1.1} color={c}/></>:
 n===4?<><path d="M27 26q1-6 5-9" fill="none"/><ellipse cx="28" cy="31" rx="14" ry="9" fill={c}/><ellipse cx="28" cy="31" rx="6" ry="9" fill="none" strokeWidth="1.5"/></>:
 <path d="M22 22q0-6 8-5c10 0 7 10 2 11q-4 1-4 5m0 5v.7" fill="none" strokeWidth="4"/>}
 </g>:<g transform="rotate(8 28 28)">
 <path fill="#c48449" d="M20 4L36 4 34 14H22Z"/>
 <path fill="#f1ffff" d="M19 10h18v5l-3 1 1 6C51 29 52 51 33 51H22C5 50 5 29 21 22L22 16l-3-1z"/>
 <path fill={c} d="M15 30Q21 26 29 30T42 30Q52 49 33 51H22Q4 50 15 30Z"/>
 {n===0?<path fill="#28adf2" d="M27 32q13 13 0 13-11 0 0-13Z"/>:n===1?<path fill={ink} d="M27 33q12-7 8 6-1 8-7 3-10 5-9-4 0-6 8-5Z"/>:n===2?<><circle cx="29" cy="39" r="5" fill="#ffc343"/><circle cx="35" cy="31" r="2.5"/></>:n===3?<><path fill="white" d="M24 43q-8-7 4-11 11 1 5 11v3h-9Z"/><path d="M26 38v1m5-1v1"/></>:n===4?<path fill="#ffe851" d="M25 45Q15 42 28 31v5l5-4q8 13-8 13Z"/>:<path d="M16 42 Q23 24 41 42" stroke="#ff6479" strokeWidth="5" fill="none"/>}
 {n===5&&<path d="M17 44Q25 29 40 44" stroke="#ffeb75" strokeWidth="3" fill="none"/>}
 <path d="M19 27l-3 5" stroke="white" strokeWidth="3.7"/></g>}
 </svg>
}
function Flower({x,y,r=1,color='#fff8e4'}){
 return <g transform={'translate('+x+' '+y+') scale('+r+')'} strokeWidth="1.6">
 <path fill={color} d="M-4-5Q0-16 4-5Q16-6 9 3Q13 12 2 8Q-7 15-7 6Q-18 0-4-5Z"/><circle r="4" fill="#ffb434"/>
 </g>
}
export function Face({mood='happy',y=64,x=60}){
 const fear=mood==='scared',mean=mood==='angry'
 return <g transform={'translate('+x+' '+y+')'} strokeWidth="2.9">
 {[-1,1].map(k=><g key={k} transform={'scale('+k+' 1)'}>
 <ellipse cx="19" cy="5.5" rx="5.5" ry="2.9" fill="#ff8880" stroke="none"/>
 {mood==='joy'?<path d="M9-1q3-7 7 0" fill="none"/>:<g className="mgBlink">
 {fear&&<ellipse cx="12.5" cy="-2" rx="7.5" ry="9" fill="white"/>}
 <ellipse cx="12.5" cy="-1" rx={fear?2.1:3.6} ry={fear?3.6:5.2} fill={ink} stroke="none"/><circle cx="11.2" cy="-3.1" r="1.2" stroke="none" fill="white"/>
 </g>}
 {mean&&<path d="M7 -5l12-6"/>}
 </g>)}
 {fear?<><ellipse cy="7" rx="5" ry="6" fill="#6b303b"/><path d="M-3 9Q0 6 3 9" stroke="#ff8986"/></>:mean?<path d="M-6 7q7-6 12 0" fill="none"/>:<><path d="M-6 2Q0 6 6 2Q4 16-6 2Z" fill={ink}/><path d="M-2 6Q0 5 3 6" stroke="#ff9797" strokeWidth="1.7"/></>}
 </g>
}
export function Critter({id=0,mood,mascot=false}){
 const {seed:s,liquid:l,dose}=recipe(id),rare=dose===2
 const base=mascot?'#ff4a42':l===0?fruit[s]:l===1?'#fff5de':l===2?'#cb7549':l===3?'#abdd54':l===4?'#ff783e':'#fd79ac'
 const c=rare?['#6ed2ec','#ffc5e4','#ffad54','#aa83ff','#f65142','#95a1ff'][l]:base
 const wings=(l===5||id===32||rare&&s===1)&&!mascot
 const face=mood||(l===4?'angry':[21,33,69].includes(id)?'scared':rare&&l===5?'joy':'happy')
 return <svg viewBox="0 0 120 120" {...pen} strokeWidth="3.4" aria-hidden="true" className="mgCreature">
 {rare&&<g fill="#ffe154"><path d="M13 38l3-9 3 9 7 3-7 3-3 10-3-10-8-3zM92 18l4-11 4 11 8 3-8 3-4 11-4-11-8-3Z"/></g>}
 {[-1,1].map(k=><g key={k} transform={'translate(60 0) scale('+k+' 1)'}>
 {wings&&<g className="mgWing"><path d="M23 67Q37 43 55 43Q63 44 53 55Q64 56 50 65Q57 75 30 76Z" fill="#fffbec"/><path d="M36 62l12-10" fill="none" strokeWidth="1.6"/></g>}
 <g className={k===1?'mgLegA':'mgLegB'}><path d="M9 90l1 15" fill="none"/><path d="M6 100q13-5 17 6 0 7-17 3Z" fill={mascot?'#753d2c':cream}/></g>
 {s!==2&&<path d="M22 76q12 8 17-2c6-13 12 4 6 9q-12 11-25 3" fill={cream}/>}
 </g>)}
 {s===0?<><path d="M38 48Q23 110 60 100Q98 110 82 48Z"/><path d="M10 54C13 -3 105 -8 111 53Q99 69 10 58Z" fill={c}/>
 <g fill={l===5?'#ffed83':cream}><circle cx="33" cy="39" r="8.4"/><circle cx="64" cy="24" r="9.2"/><circle cx="90" cy="42" r="7.1"/></g>
 {mascot&&<><path d="M36 82l6 5 30 2 12-8-2 17Q57 106 35 98Z" fill="#68b98a"/><path d="M53 91h15q-7 13-15 0Z" fill="#cbe872"/><path d="M40 22Q21 11 34 4Q44 7 43 17Q54 3 62 10Q62 19 40 22Z" fill="#85d976"/></>}</>:
 s===1?<><path d="M59 101C43 98 6 51 31 35Q61 22 90 36C115 57 76 102 59 101Z" fill={c}/><path d="M59 32Q40 11 29 25L45 35 37 42 60 39 79 45 76 35 91 26Q78 16 65 29L65 16 54 16Z" fill="#64bd60"/><path d="M35 48v3m15-5v3m23 1v-3m11 4v3M49 79v3m16 5v3m8-12v3" stroke={cream} strokeWidth="3.7"/></>:
 s===2?<><path fill={l===1?'#82c879':c} d="M34 62V43C33 6 88 9 86 46V65Q94 67 95 53C99 41 113 46 110 62Q110 86 86 82L84 98Q61 104 35 98L34 80Q10 85 11 56Q11 42 24 50L26 59Q26 66 34 62Z"/><path d="M43 41Q43 28 52 25M44 80v12M76 79v13" stroke="#268653" strokeWidth="2" fill="none"/><path d="M17 49l-3-7m89 4 4-7m-60 0-6-7m24-11 6-8"/>
 {l===1&&<><path d="M40 42Q21 40 23 24Q30 33 43 31M83 42Q99 40 98 24Q91 34 81 31" fill="#ffe189"/><path d="M48 90Q22 88 39 74Q61 70 48 90M76 32Q94 44 78 50Q60 37 76 32" fill={ink}/></>}</>:
 s===3?<><path d="M57 98L55 71H64L65 96Q71 80 91 82Q83 108 58 98Q38 106 29 84Q46 83 57 98Z" fill="#77cb61"/>
 {Array.from({length:9},(_,i)=><ellipse key={i} cx="60" cy="24" rx="13" ry="18" transform={'rotate('+40*i+' 60 51)'} fill={c}/>)}
 <circle cx="60" cy="51" r="26" fill={l===3?'#99dd52':'#ffae49'}/>
 {l===3&&<><path d="M39 52Q60 60 81 51Q71 86 39 52Z" fill="#a53349"/><path d="M44 54l6 10 4-8M68 55l6 7 2-9" fill="white"/><circle cx="51" cy="44" r="3" fill={ink}/><circle cx="69" cy="44" r="3" fill={ink}/></>}</>:
 s===4?<><path d="M55 40Q60 29 51 19L67 14 69 36Z" fill="#6ab46c"/>
 <path d="M62 36C117 7 121 115 65 96C5 117 -2 15 62 36Z" fill={c}/><path d="M48 37Q29 63 46 95M73 35Q94 63 73 96" strokeWidth="2.3" fill="none"/></>:
 <><path d="M37 49L23 22Q45 21 54 42L65 42Q82 22 97 24L84 47Q107 102 65 99Q9 108 37 49Z" fill={c}/><path d="M49 40q-4-29 13-30 18 7 9 30Z" fill="#ffed85"/><path d="M57 20l8 6-6 7" fill="none"/></>}
 {!mascot&&l===0&&<g fill="#b6f1ff" strokeWidth="2.4" className="mgBob"><circle cx="20" cy="29" r="7"/><circle cx="12" cy="15" r="4"/><path d="M16 28l3-3" stroke="white"/></g>}
 {!mascot&&l===1&&s!==2&&<g fill="#fff9ee" strokeWidth="2.7"><path d="M33 31Q24 20 39 15Q46 7 56 12Q67 2 70 9Q72 15 78 15Q94 13 88 31Q77 37 70 31Q59 42 52 31Q40 37 33 31Z"/><path d="M44 18q12 5 22-1" fill="none" stroke="#e3b2a2"/><circle cx="69" cy="9" r="6" fill="#ff4863"/></g>}
 {!mascot&&l===2&&<g className="mgBob"><path d="M61 24Q65 5 77 14L83 10" fill="none"/><path d="M79 6l7 2 4-6 2 7 8 3-7 3-1 7-6-5-8 2 4-7z" fill="#ffb530" strokeWidth="2"/></g>}
 {l===3&&s!==3&&<g fill="#795397" strokeWidth="2.7"><path d="M39 37Q19 32 22 14Q31 24 46 22ZM80 36Q99 32 97 14Q88 26 75 22Z"/><path d="M20 75q-22 9-9-16l-5-3 12-7-3 14-4-4" fill="none"/></g>}
 {l===4&&<path className="mgFire" d="M51 38Q33 30 51 11L56 21Q64 13 60 3Q92 23 72 36Q72 25 63 24Q63 35 51 38Z" fill="#ffe055"/>}
 {s!==3||l!==3?<Face mood={face} y={[72,63,61,50,64,64][s]}/>:null}
 {s===2&&l===1&&<g><ellipse cx="60" cy="71" rx="14" ry="9" fill="#ffb2a3"/><path d="M55 69v3m10-3v3"/></g>}
 {l===5&&<g strokeWidth="2.2"><path d="M42 24Q60 6 78 24" stroke="#ff526c" strokeWidth="8" fill="none"/><path d="M42 25Q60 9 78 25" stroke="#ffe15a" strokeWidth="4" fill="none"/><path d="M42 27Q60 12 78 27" stroke="#4dc8ef" strokeWidth="3" fill="none"/></g>}
 {rare&&<g strokeWidth="2.7" fill="#ffe759" transform="translate(-13 9) rotate(-21 60 10) scale(.82)"><path d="M43 23L39 6 52 14 60 3 69 14 82 6 77 23Q60 18 43 23Z"/><circle cx="60" cy="14" r="3" fill="#ff5368" strokeWidth="1.4"/></g>}
 </svg>
}
export function Bug({bee=false}){
 return <svg viewBox="0 0 78 66" {...pen} strokeWidth="3.2" aria-hidden="true">
 <g className="mgWing"><ellipse cx="33" cy="20" rx="9" ry="16" transform="rotate(-36 33 20)"/><ellipse cx="47" cy="19" rx="9" ry="15" transform="rotate(25 47 19)"/></g>
 <path d="M16 37L3 42 18 46" fill={ink}/><ellipse cx="37" cy="41" rx="24" ry="16" fill={bee?'#ffce35':'#bb88ec'}/>
 <path d="M27 26q-8 18 0 29M40 26q-7 17 0 29" strokeWidth="6" fill="none"/>
 <circle cx="55" cy="39" r="16" fill={bee?'#ffce35':'#dbb5ff'}/><path d="M50 36v4m10-4v4m-7 4 3 1" strokeWidth="3.7"/>
 {!bee&&<path d="M44 30l8 3m6-1 6-4M50 48l4 6 3-6 4 5 2-6" fill="white"/>}
 </svg>
}
export function Scene(){
 return <svg className="mgScene" viewBox="0 0 980 540" preserveAspectRatio="xMidYMax slice" {...pen} strokeWidth="2.65" aria-hidden="true">
 <path stroke="none" fill="#a7e3fa" d="M0 0H980V540H0Z"/>
 <g className="mgSun"><path d="M94 27v-14m0 133v-17m50-51h15M31 78h14M50 34l10 9m85-7-12 12m-74 67-10 9m93-1-12-12" strokeWidth="5"/><circle cx="94" cy="78" r="43" fill="#ffdc53"/><Face x={94} y={78}/></g>
 {[[-40,138,1.25],[363,63,.78],[731,98,1.36],[160,235,.54]].map(([x,y,k],i)=><g key={i} transform={'translate('+x+' '+y+') scale('+k+')'}><path className="mgCloud" style={{animationDelay:-6*i+'s'}} d="M0 38Q2 14 31 21C36 -12 85 -10 88 20Q117 14 121 36Q142 29 152 41Q71 46 0 38Z" fill="#fffefa"/></g>)}
 <path d="M-10 326Q140 156 354 314Q536 149 762 307Q900 142 990 267V500H-10" fill="#8fc976"/>
 <path d="M-18 333Q188 246 452 316Q637 248 990 329V495H-10Z" fill="#d3e982"/>
 {Array.from({length:22},(_,i)=><g key={i} transform={'translate('+(i*48-10)+' '+(321+Math.sin(i*2)*5)+') rotate('+(Math.cos(i)*3)+')'}><path d="M-19 80L-19 0 0-17 20 0 18 79Z" fill="#ffedb3"/><path d="M-6 49V9M9 58V21" stroke="#d3a165" strokeWidth="3"/></g>)}
 <path d="M-10 352L990 347V371L-10 375Z" fill="#f5ca87"/>
 {Array.from({length:13},(_,i)=><path key={i} transform={'translate('+(i*89-31)+' 389) scale('+(1+.27*Math.sin(i*7))+')'} fill={i%2?'#70c979':'#8eda73'} d="M0 18Q-35-41 11-29Q9-71 51-51Q93-87 100-23Q136-32 122 19Z"/>)}
 <path d="M-10 396Q182 376 414 393T989 389V555H-10Z" fill="#bbe66f"/>
 {Array.from({length:32},(_,i)=><path key={i} d="M-6 -6L0 0 7-9" stroke="#70ad50" fill="none" strokeWidth="3" transform={'translate('+(i*121%980)+' '+(402+i*53%131)+')'}/>)}
 {[10,56,132,369,441,505,838,939,973].map((x,i)=><Flower key={i} x={x} y={450+Math.cos(4*i)*52} r={i%2?1.53:1.12} color={['#fffdf2','#ff836a','#ffdc59'][i%3]}/>)}
 </svg>
}
export function Pot({seed,stage}){
 return <svg viewBox="0 0 148 108" {...pen} strokeWidth="3.7" aria-hidden="true">
 <ellipse cx="74" cy="93" rx="68" ry="11" fill="#5f412d40" stroke="none"/>
 <path fill="#e98953" d="M17 30L33 89Q67 106 115 90L131 29Z"/><path stroke="none" fill="#c76b44" d="M23 41L129 35 126 47Q57 62 23 41Z"/>
 <path d="M32 54L40 80" fill="none" stroke="#ffbe85" strokeWidth="5"/>
 <path fill="#ffb36e" d="M9 20Q68 30 139 20L135 37Q69 53 12 38Z"/><ellipse cx="74" cy="20" rx="65" ry="14" fill="#86503d"/>
 <path d="M24 24l9-4m67 5 6-6m11 5 5-2m-57-4 10 4" stroke="#583329" fill="none"/>
 {seed>=0&&stage===0&&<path d="M58 24Q55-3 89 6Q88 25 58 24Z" fill={fruit[seed]}/>}
 </svg>
}
