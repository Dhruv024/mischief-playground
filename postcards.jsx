import React,{useEffect,useRef} from 'react'

// Small, independent playground scenes. Keep game code and textures out of the home bundle.
export function PlayScene({id,children}){
 const el=useRef()
 useEffect(()=>{
  if(!window.IntersectionObserver)return
  const observer=new IntersectionObserver(([entry])=>entry.target.classList.toggle('cardRest',!entry.isIntersecting))
  observer.observe(el.current)
  return ()=>observer.disconnect()
 },[])
 return <svg ref={el} className="art miniScene" aria-hidden="true" viewBox="0 0 340 170" fill="none" stroke="#211923" strokeWidth="2.65" strokeLinecap="round" strokeLinejoin="round">
  {id===15?<River/>:id===10?<Kitchen/>:id===11?<Treetops/>:id===25?<Machine/>:<NewScene id={id}>{children}</NewScene>}
 </svg>
}

function Glint({x,y,s=1,delay=0}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
  <path className="msGlint" style={{animationDelay:delay+'s'}} fill="#fff8ae" d="M0-12Q1-2 10 0Q1 1 0 12Q-1 2-10 0Q-1-1 0-12Z"/>
 </g>
}
function Cloud({x,y,s=1}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
  <path className="msCloud" fill="#fffaf0" stroke="none" d="M-39 5q0-9 11-8-2-10 10-11 5-22 28-16 9 3 12 17 12-7 18 6 13-1 16 9Q25 9-39 5Z"/>
 </g>
}
function Frond({x,y,s=1}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
  <path fill="#be7848" d="M-7 60Q4 31-4 2L3 3Q13 20 9 60Z"/>
  <path d="M2 24l5-2M1 38l8-2M-1 50l9-1" strokeWidth="1.8"/>
  <g className="msLeaf">
   <path fill="#43b775" d="M0 1Q-25-10-32 18Q-20 7-9 7Q-18 17-7 32Q-5 12 2 7Q9 17 6 25Q24 13 7 1Z"/>
   <path fill="#99db56" d="M0 1Q-11-28-34-11Q-22-12-16-6Q-40-11-42 11Q-19-2-1 5Q18-1 34 11Q35-9 13-9L27-15Q11-22 0 1Z"/>
  </g>
 </g>
}
function Machine(){
 return <>
  <path fill="#cfc2ff" stroke="none" d="M0 0H340V170H0Z"/>
  <path d="M0 27H340M0 65H340M0 103H340M0 141H340M19 0V170M57 0V170M95 0V170M133 0V170M171 0V170M209 0V170M247 0V170M285 0V170M323 0V170" stroke="#fff" opacity=".29" strokeWidth="1.4"/>
  <ellipse cx="171" cy="148" rx="143" ry="8" fill="#432252" opacity=".14" stroke="none"/>
  <path d="M67 97Q170 -27 273 97" strokeDasharray="2 8" strokeWidth="2.3"/>
  <Glint x={42} y={47} s={.82}/><Glint x={196} y={92} s={.74} delay={-.83}/>
  <path d="M302 80v11m-6-5h12M84 33v9m-4-4h8"/>
  <g transform="translate(160 119)">
   <g className="msRotor">
    {[0,120,240].map((a,i)=><g key={a} transform={'rotate('+a+')'}>
     <path d="M-6-6L-9-27Q0-41 10-27L6-5Z" fill={['#62c9ff','#ffd348','#ff8971'][i]}/>
     <path d="M-4-25l1 9" stroke="#fff" strokeWidth="2"/>
    </g>)}
    <circle r="11" fill="#fff8e4"/><circle r="4" fill="#464354"/>
   </g>
  </g>
  <g transform="translate(65 127) rotate(14)">
   <path d="M-15 2l34-8-33-8 30-8" strokeWidth="5"/>
   <path d="M-15 2l34-8-33-8 30-8" strokeWidth="1.65" stroke="white"/>
   <g className="msSpring"><rect x="-34" y="-32" width="68" height="13" rx="6" fill="#ffe143"/><path d="M-25-28H4" stroke="#fff9cc"/></g>
  </g>
  <path fill="#6bbdeb" d="M30 147l6-16q2-5 8-5h40q6 0 8 5l6 16Z"/>
  <path d="M46 137h9m8 0h9" strokeWidth="4"/>
  <circle cx="83" cy="137" r="4" fill="#ff6441"/>
  <g transform="translate(273 102)">
   <path d="M-28 4l7 34q0 6 6 6H16q6 0 7-6l5-34Z" fill="#62d5a6"/>
   <path d="M27 5l-7 34q-1 3-8 2l7-36" fill="#38a887" stroke="none"/>
   <path d="M-25 0V-61" strokeWidth="3.3"/>
   <g className="msFlag"><path fill="#fffaf4" d="M-25-59q17-7 40-1v22q-24-6-40 1Z"/>
    <path d="M-24-58l10-2v10l-10 2Zm20-4h10v11H-4ZM-14-50l10-1v11l-10 1Zm20-1 8 1v11l-8-1Z" fill="#211923" strokeWidth="1.2"/></g>
   <ellipse cy="2" rx="34" ry="8" fill="#235b60"/>
  </g>
  <g className="msFly"><g className="msBounce">
   <circle r="26" fill="#ff7948" strokeWidth="3.2"/>
   <path fill="#de4938" stroke="none" d="M-21 9Q7 35 24 -4Q25 14 10 22Q-10 30-21 9Z"/>
   <path d="M-17 -10q3-6 10-7" stroke="#fff4c0" strokeWidth="5"/>
   <g className="msBlink" strokeWidth="4.6"><path d="M-7-2v4M11-3v4"/></g>
   <path d="M-3 7q6 9 12-1" fill="#fff8f0"/>
   <path d="M-18 5h5m27-2h4" stroke="#ffbc8b" strokeWidth="4"/>
  </g></g>
  <path d="M239 105q37 10 68-1l-3 10q-29 8-62 0Z" fill="#f8f6eb"/>
  <path d="M272 118l4 5 7 1-5 5 1 6-7-3-6 3 1-6-5-4 7-2Z" fill="#ffdd37" strokeWidth="2"/>
  <g className="msScore">
   <path d="M237 77l-9-10m53 1 5-17m6 31 12-10" stroke="#fff9bd" strokeWidth="5"/>
  </g>
 </>
}

function Kitchen(){
 return <>
  <path fill="#ffcfaa" stroke="none" d="M0 0H340V170H0Z"/>
  <path d="M-1 131Q137 124 341 130V172H-1Z" fill="#ffa76c" strokeWidth="2.2"/>
  <path d="M0 148h43m8 0h28m183 6h42m11 0h28M186 139h48" stroke="#dd7b49" strokeWidth="2.2"/>
  <path d="M0 20Q13 36 28 15Q44 35 59 15Q74 36 91 15L94 -3H0ZM246 -3l2 20q18 17 31-1 13 21 32-1 13 18 29 4V-3Z" fill="#ff7864" strokeWidth="2.2"/>
  <path d="M28 -3v18q14 19 31 0V-3M279 -3v19q15 20 32 -1V-3" fill="#fff7d3" strokeWidth="2.2"/>
  <ellipse cx="163" cy="150" rx="111" ry="8" fill="#5d2f32" opacity=".18" stroke="none"/>
  <Glint x={49} y={66} s={.83} delay={-.61}/><Glint x={299} y={70} s={.85}/>
  <g transform="translate(108 144)">
   <g className="msChef">
    <path d="M-36-61Q-64-66-59-36Q-64-4-39-14" fill="#f6e9cb"/>
    <path d="M-56-42l12-11m-13 21 15-16m-13 24 14-13m-9 18 6-6" strokeWidth="1.6"/>
    <path d="M-36-73Q-48-83-44-103L-16-88M19-88L44-102Q46-80 34-72" fill="#fffdf5"/>
    <path d="M-40-93l7 6m72-6-5 7" strokeWidth="2"/>
    <path fill="#fffdf4" d="M-42 1Q-52-42-37-71Q-22-96 8-93Q37-90 44-57Q50-31 41 0Q-3 10-42 1Z"/>
    <path d="M-29-36L-30-11Q1-3 32-11L30-36L24-48Q3-38-21-48Z" fill="#ff6e51"/>
    <path d="M-13-30Q3-26 17-31Q15-10 4-13Q-14-13-13-30Z" fill="#fff7e0" strokeWidth="2"/>
    <path d="M-36 -43Q-53-36-48-19Q-44-12-36-19L-32-31" fill="#fffdf5"/>
    <path d="M-36 0q2-16 17-10 16 14-8 13Zm44-2q11-18 24-1 0 9-20 6Z" fill="#fffdf5"/>
    <path d="M-27 0l1-4m5 4 1-4m39 4 1-4m5 4 1-4" strokeWidth="1.8"/>
    <g className="msBlink">
     {[-12,16].map(x=><g key={x} transform={'translate('+x+' -64)'}><circle r="9" fill="white"/><circle r="5" cx="2" cy="-1" fill="#211923" stroke="none"/><circle r="1.6" cx="3" cy="-3" fill="white" stroke="none"/></g>)}
    </g>
    <path d="M-21-77l13 3m18 0 14-4M-7-52q11 9 22-2"/>
    <path d="M5-49l3 6 4-8" fill="#fff"/>
    <path d="M-28-53h7m46-1h7" stroke="#ffab99" strokeWidth="4"/>
    <g className="msToque">
     <path d="M-24-83L-28-99C-54-106-40-130-19-124C-14-144 15-144 18-125C38-132 52-108 30-100L27-84Q2-90-24-83Z" fill="#fffefa"/>
     <path d="M-26-94Q0-100 29-95L27-84Q1-90-24-83Z" fill="#ffeaa1"/><path d="M-12-99l-4-10m27 10 3-12" strokeWidth="2"/>
    </g>
   </g>
  </g>
  <g transform="translate(166 106)">
   <g className="msPan">
    <path d="M-16-10L43 5L41 13L-17 0Q-23-6-16-10Z" fill="#ae6348"/>
    <path d="M25 3l90 0q-5 24-44 23Q37 27 25 3Z" fill="#43455c"/>
    <ellipse cx="70" cy="3" rx="45" ry="6" fill="#8a9bb3"/><path d="M42 14q10 6 22 6" stroke="white" strokeWidth="2.4"/>
   </g>
   <path d="M-27-5Q-24 4-16 9Q-5 14 0 5Q5-11-7-11Q-13-10-16-14" fill="#fffdf4"/>
  </g>
  <g transform="translate(233 80)">
   <g className="msBurger">
    <path d="M-33 7q-1 16 9 16h47q11 0 10-16Z" fill="#ffae44"/>
    <path d="M-29-4q-12 8-1 15H30Q41 3 30-4Z" fill="#924a38"/>
    <path d="M-34-4L-14 8L-4 0L18 7L34-4Z" fill="#ffdc31" strokeWidth="2.1"/>
    <path d="M-34-12q-11 10 0 11t17-2q10 8 21 0 11 7 17 0 20 6 16-6Z" fill="#83d566"/>
    <rect x="-34" y="-15" rx="5" width="68" height="10" fill="#ff5b4d" strokeWidth="2.1"/>
    <path d="M-35-12C-34-46 32-45 35-12Z" fill="#ffb342"/>
    <path stroke="#fff5ba" d="M-21-21l3-3m8-4 3 1m6 7 3-3m9-6 2 2m5 7 1 1"/>
   </g>
  </g>
  <path className="msFizz" d="M184 77l-7-13m5 26-12-5m111 4 8-8" stroke="#fffdf5" strokeWidth="4"/>
  <g transform="translate(35 132) rotate(-8)">
   <path d="M-12 5l2-22 5-6h10l5 6 2 22q-10 5-24 0Z" fill="#ff5548"/><path d="M-5-23l2-14h6l2 14Z" fill="#fffad8"/>
   <path d="M-8-11H8V0H-8Z" fill="#ffe487" strokeWidth="2"/>
  </g>
  <g transform="translate(303 134) rotate(-9)">
   <path d="M-14 4Q-19-13-1-11Q16-13 15 2Q13 14 0 13Q-11 14-14 4Z" fill="#ff6047"/>
   <path d="M-1-11Q-4-19-15-18L-8-12L-14-7L-3-8L1-4L4-9L13-7L8-12L12-18Q4-19-1-11Z" fill="#95db55" strokeWidth="1.8"/>
   <path d="M-10 1l2-3" stroke="#fff3cd" strokeWidth="3"/>
  </g>
 </>
}

function River(){
 return <>
  <path d="M0 0H340V170H0Z" fill="#a0e6ff" stroke="none"/>
  <Cloud x={71} y={37} s={.72}/><Cloud x={251} y={27} s={.51}/>
  <path d="M0 90L84 61L100 67L134 54L245 88L291 66L340 78V111H0Z" fill="#6cc6a7" stroke="none"/>
  <path d="M0 86q30-23 70-6l26 15H0m340-12q-57-19-107 13h107" fill="#54b36b" strokeWidth="2.1"/>
  <g transform="translate(49 47) scale(.69) rotate(13)"><Frond x={0} y={0}/></g>
  <g transform="translate(287 81)" strokeWidth="2">
   <path d="M-12 7L-7-32H7L12 7Z" fill="#fffbe4"/>
   <path d="M-9-19L9-25L10-15L-10-9Z" fill="#ff5542"/>
   <path d="M-8-33v-12H8v12Z" fill="#ffdc4c"/><path d="M-13-45Q0-65 13-45ZM-12-33H12V-29H-12Z" fill="#ff6248"/>
   <path d="M0-55v-5M0-45v11"/>
  </g>
  <path d="M-3 93Q40 72 95 97L0 104M340 90q-52-20-96 7l96 5" fill="#ffe9a0" strokeWidth="2.1"/>
  <path d="M-2 98Q170 92 342 98V173H-2Z" fill="#23c1c8" strokeWidth="2.25"/>
  <path d="M-2 110Q54 96 80 109T161 111T243 111T342 109V131H-2Z" fill="#58ded0" stroke="none"/>
  <g className="msRipples" stroke="#fffce6" strokeWidth="3.2">
   <path d="M-20 109q30 4 62-1m15 0h11m12 48q19-4 50 2m72-6q20 5 35 0m53-47h19m8 1h32"/>
  </g>
  <g transform="translate(291 144) scale(.79)">
   <g className="msShark">
    <path d="M30 4Q37-15 55-14Q34-22 31-33Q20-20 23-6M11-21Q16-40 38-42L29-17" fill="#4c77b4"/>
    <path d="M-39 0Q-42-33-23-34Q12-37 37-5L17 6Z" fill="#6097db"/>
    <path d="M-38-18Q-7-19 1 2L-38 0Z" fill="#fff7e5" strokeWidth="2"/>
    <path d="M-35-11l6 6 5-6 5 6 3-3" strokeWidth="2"/>
    <path d="M-21-25q11 16 13-3m12 9 3 6m2-4 4 6" fill="white"/>
   </g>
   <path d="M-46 0q6-8 18-2 12 4 22 0 8-6 17-1 15-10 20-2l19-2 6 26-108 0Z" fill="#23c1c8" stroke="none"/>
   <path d="M-46 0q6-8 18-2 12 4 22 0 8-6 17-1 15-10 20-2l19-2" stroke="#fff6db" strokeWidth="4"/>
  </g>
  <g transform="translate(161 108)">
   <g className="msBoat">
    <path fill="#b45d3a" d="M-58-5Q0-47 58-5L47 14H-48Z"/>
    <g transform="translate(0 -45)">
     <path d="M-21 15L-28 47H27L19 13Z" fill="#fffae6"/>
     <path d="M-24 8Q0 20 32 6L23 30Q-6 36-24 21Z" fill="#fd5145"/>
     <path className="msScarf" d="M16 23q22-3 45-20l-10 1 6-9q-15 10-39 19Z" fill="#ff5140"/>
     <path d="M-36-7L-41-35L-13-25M36-5L42-34L16-23" fill="#ffbfac"/>
     <path d="M-36-12Q-35-34-6-34Q29-33 35-13Q46 17 9 21Q-21 24-33 11Q-40 3-36-12Z" fill="#fff8e8"/>
     <path d="M-44-16Q-63-33-41-33Q-31-33-21-48Q-3-73 21-46Q31-35 43-33Q63-31 42-14Q-7-30-44-16Z" fill="#252437"/>
     <path d="M-47-30Q-27-29-19-45Q-2-66 19-44Q31-30 46-29" stroke="#ffd657" strokeWidth="3.8"/>
     <g transform="translate(-2 -41) scale(.65)" strokeWidth="2.8">
      <path d="M-11 14L11 6M-11 6L11 14" stroke="#fff8e7"/>
      <path d="M-10-9L-10-15L-5-11Q0-13 5-11L10-15L10-6Q10 3 0 3Q-10 2-10-9Z" fill="#fff9eb" stroke="none"/>
      <path d="M-4-5v1M4-5v1"/>
     </g>
     <g className="msBlink"><ellipse cx="-15" cy="-5" rx="4.2" ry="6.7" fill="#211923"/><circle cx="-16" cy="-8" r="1.7" stroke="none" fill="#fff"/></g>
     <path d="M-3-21L35 2M6-16Q-1-1 12 3Q27 8 29-4L27-15Z" fill="#282637"/>
     <path d="M-3 2l4 1 3-2M1 4q-6 10-12 3m12-3q2 7 9 4M-26 1l-20-4m21 8-18 3m67-5 20-4M25 8l16 3" strokeWidth="2.1"/>
     <path d="M-22 5H-17" stroke="#ffac96" strokeWidth="3.6"/>
    </g>
    <path fill="#e68337" d="M-58-7Q0-21 58-7L42 31Q0 40-40 32Z"/>
    <path d="M-50 9Q-4 2 49 9M-45 21Q0 15 44 21M0-9V32" stroke="#86411e" strokeWidth="2.1"/>
    <path fill="#ffcb4a" d="M-59-12Q0-23 59-12V-2Q0-13-59-2Z"/>
    <path d="M0 2V26M-8 8H8M-13 16Q0 36 13 16" stroke="#211923" strokeWidth="7"/>
    <path d="M0 2V26M-8 8H8M-13 16Q0 36 13 16" stroke="#ffdb59" strokeWidth="3.3"/>
    <circle r="5" fill="#ffcf3d" strokeWidth="2.3"/>
    {[-1,1].map(d=><g key={d} transform={'translate('+(43*d)+' -24) scale('+d+' 1)'}>
      <g className="msRow">
       <path d="M0-4L37 25Q48 26 61 40L52 51Q34 42 32 31L-3 4Z" fill="#ef944a"/>
       <path d="M38 31l13 11" stroke="#aa582a" strokeWidth="2.3"/>
      </g>
      <path d="M-19 0Q-5-11 2-8Q10-6 6 2Q2 9-4 5L-13 6" fill="#fff9e8"/>
    </g>)}
   </g>
  </g>
  <path fill="#fff8e7" stroke="none" className="msFoam" d="M25 139Q47 128 61 135Q48 115 74 130L85 126Q89 152 181 144Q231 149 243 125Q240 139 250 136Q228 156 125 149Q83 150 64 139L40 145L52 139Z"/>
  <path d="M50 123l-7-4m21 3-5-8m174 7 5-8" stroke="white" strokeWidth="4" className="msSpray"/>
  <Glint x={77} y={59} s={.78}/><Glint x={236} y={44} s={.67} delay={-1.2}/>
 </>
}

function Treetops(){
 return <>
  <path d="M0 0H340V170H0Z" fill="#a5dcff" stroke="none"/>
  <Cloud x={55} y={77} s={.81}/><Cloud x={188} y={44} s={.44}/>
  <path d="M0 126Q69 85 136 121Q179 103 215 122L341 91V171H0Z" fill="#56b4a1" stroke="none"/>
  <path d="M0 153Q56 111 128 144T265 140L341 107V171H0Z" fill="#a5df72" stroke="none"/>
  <path fill="#b87642" d="M281-8q11 40 2 80t-16 108h50q-6-43-2-77t7-110Z"/>
  <path d="M294-8q10 60-3 86M316 6q-16 21-9 44M289 131l-9 38m22-39-6 47" stroke="#88432e" strokeWidth="2"/>
  <path fill="#a8683b" d="M343 121H200Q189 138 222 139Q272 137 273 161L290 136H343Z"/>
  <path fill="#9ad843" d="M341 110q-16-11-31 1H223Q199 98 188 125l13-3 4 9 9-9 12 11 4-8q23 8 40-3l9 12 5-8 7 4 7-10q19 8 44 4Z"/>
  <g transform="translate(258 89)">
   <path d="M-22 27l-12 44m29-45-11 45M-23 36l15 1m-18 9 17 2m-20 8 15 2m-18 8h15" strokeWidth="4.6"/>
   <path d="M-22 27l-12 44m29-45-11 45M-23 36l15 1m-18 9 17 2m-20 8 15 2m-18 8h15" stroke="#fabe60" strokeWidth="1.9"/>
   <path d="M-37 26V-21L0-49L39-20V26Z" fill="#ffcd76"/>
   <path d="M-33-9H36M-36 9H36M-10-34L-7-32M33 18l-9 0" stroke="#c87b37" strokeWidth="2"/>
   <path d="M-49-20L0-58L49-21L43-13L0-44L-43-13Z" fill="#ff7343"/>
   <path d="M-36-27L-3-51" stroke="#ffbd56"/>
   <path d="M-13 22V1Q-13-18 1-18Q17-18 16 2V22Z" fill="#744031"/>
   <circle cy="-29" r="7" fill="#8adeff" strokeWidth="2.1"/>
   <path d="M0-35v12m-6-6H6" strokeWidth="1.5"/>
   <g className="msChicks">
    {[-6,7].map(x=><g transform={'translate('+x+' 9)'} key={x} strokeWidth="1.7">
     <circle r="8.8" fill="#ffe66b"/><path d="M-4-2v1M2-2v1"/><path d="M-5 2H3L-1 6Z" fill="#ff892e"/>
    </g>)}
   </g>
   <path fill="#f89939" d="M-45 17H44V26H-45Z"/>
   <path d="M-35 21h10m41-1h18" stroke="#ffe897" strokeWidth="2"/>
  </g>
  <g transform="translate(117 -8)">
   <g className="msSwing">
    <path d="M2 0Q8 36-1 93" stroke="#273321" strokeWidth="6.5"/>
    <path d="M2 0Q8 36-1 93" stroke="#90be45" strokeWidth="3"/>
    <path fill="#71ce51" d="M4 38q4-18 21-13Q15 39 4 38ZM5 50q-18 1-20-17Q1 33 5 50Z" strokeWidth="2.2"/>
    <g transform="translate(-16 109) rotate(-12)">
     <path d="M-7 16l-10 14 8 4M6 19l7 11 7-4" strokeWidth="4.2"/>
     <path fill="#fff8e5" d="M20-4Q29-19 25-27Q22-41 13-29L4-10Z"/>
     <path d="M-31 8C-40-35 20-46 29-10C43 21-13 42-31 8Z" fill="#fff9e8" strokeWidth="3.1"/>
     <path d="M-23-14L-34-48Q-12-47 3-29Q-15-27-23-14Z" fill="#ffb52d"/>
     <path d="M-28-30L-15-42L-8-38L-26-24Z" fill="white" stroke="none"/>
     <circle cx="-34" cy="-49" r="6.4" fill="#fff"/>
     <g transform="translate(-20 6)"><path className="msWing" d="M11-6Q-9-22-34-17Q-40-12-26-7Q-47-4-31 4Q-38 15-9 12Q6 11 11 3" fill="#fff8ee"/></g>
     <g className="msBlink">
      <ellipse cx="3" cy="-7" rx="10" ry="11" fill="white"/><ellipse cx="22" cy="-9" rx="6" ry="9" fill="white"/>
      <path d="M8 -9v5M24-10v4" strokeWidth="5.8"/>
     </g>
     <path d="M-3-20l12 3m8-1 6-4"/>
     <path d="M16-2Q26-7 30 2L16 6Z" fill="#ffab1f"/>
     <path d="M0 8h6" stroke="#ff927e" strokeWidth="4"/>
    </g>
   </g>
  </g>
  <path d="M-4-5v33q11 19 29 8 17 19 33-8 19 8 22-7 22 9 33-5 11 6 24 0 15 12 29 0 19 9 25-7 20 12 38 0 11 22 32 9 13 14 28 4 2 16 22 11 13 18 34 7V-4Z" fill="#58b353"/>
  {[10,37,79,127,150,207,280,324].map((x,i)=><g key={x} transform={'translate('+x+' '+(i%3===0?15:6)+') rotate('+(i%2?25:-26)+')'} strokeWidth="2">
   <path className="msLeaf" d="M0-3Q-35 2-21 14L-9 10Q-15 20-6 27Q3 24 2 11Q20 28 21 14Q23 2 0-3Z" fill={i%2?'#96d634':'#bde65c'}/>
  </g>)}
  <g transform="translate(178 68) rotate(11)"><g className="msNote">
   <path d="M-3 4V-17L16-22V1C18 10 0 14 4 4Q6 0 11 0V-13L2-10V5C3 15-14 17-11 9Q-10 5-3 4Z" fill="#ffca1f" strokeWidth="2.5"/>
  </g></g>
  <Glint x={34} y={89} s={.84}/><Glint x={185} y={106} s={.58} delay={-.54}/>
  <path d="M-5 155q15-19 26-2 22-24 39-3 28-4 36 24H-5m345-26q-13-8-23 4-13-10-25 22h48" fill="#68c958"/>
 </>
}

// The garden and attic have their own miniature cast.
function Face({x,y,s=1}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
  <g stroke="none">
   <path d="M-23 5h5m36 0h5" stroke="#ff9287" strokeWidth="5"/>
   <g className="msBlink" fill="#231826">
    {[-14,14].map(a=><g key={a}><ellipse cx={a} rx="4" ry="6"/><circle cx={a-1} cy="-2" r="1.5" fill="white"/></g>)}
   </g>
  </g>
  <path d="M-4 5q4 7 8 0" strokeWidth="2.7"/>
 </g>
}
function Flower({x,y,s=1,color='#fffcec'}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'} strokeWidth="2.3">
  <path d="M0-13C-1-25 16-22 12-10C25-16 26 2 15 3C26 11 14 22 7 14C10 26-9 26-7 14C-16 23-27 8-15 3C-27 2-24-15-12-10C-16-22 0-25 0-13Z" fill={color}/>
  <circle r="11" fill="#ffbb33"/>
 </g>
}
function Garden(){
 return <>
  <rect width="340" height="170" fill="#a6e6fa" stroke="none"/>
  <circle cx="47" cy="37" r="20" fill="#ffda48" strokeWidth="2.2"/>
  <g transform="translate(47 37)" stroke="#ffb026" strokeWidth="3">{Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+')'} d="M0-26v-6"/>)}</g>
  <Cloud x={17} y={63} s={.72}/><Cloud x={262} y={38} s={.9}/>
  <path d="M-4 94Q53 46 160 97Q264 49 344 81V170H-4Z" fill="#75c486" stroke="none"/>
  <g stroke="#965f42" strokeWidth="1.8" fill="#fff3cb"><rect x="-3" y="93" width="346" height="12"/>
   {Array.from({length:13},(_,i)=><path key={i} transform={'translate('+i*28+' '+(i%2?81:78)+')'} d="M-9 44V9L0 0L9 9V44Z"/>)}
  </g>
  <path fill="#92d74f" d="M-4 98Q7 78 24 96Q48 73 68 104Q103 80 151 110Q191 83 223 108Q249 80 282 103Q295 73 315 92Q330 76 344 83V170H-4Z"/>
  <path d="M-5 130Q93 94 198 126Q264 103 345 121V175H-5Z" fill="#c2ee72" stroke="none"/>
  <path d="M4 149l5 5 3-7m174-8 3 6 6-6m116 19 5-6m-12 4-4-4" stroke="#61b353"/>
  <Flower x={35} y={111} s={.69}/><Flower x={317} y={116} s={.6} color="#ffb1ba"/>
  <g fill="#5b822e" opacity=".34" stroke="none"><ellipse cx="116" cy="150" rx="68" ry="7"/><ellipse cx="254" cy="153" rx="44" ry="6"/></g>
  <g transform="translate(110 0)">
   <path d="M-26 129q-15 10-11 19q12 4 27-1l3-13M12 133l1 15q16 4 27-2q1-12-15-17" fill="#ab5336"/>
   <path d="M-25 103Q-45 102-42 121Q-39 133-24 119M22 103Q38 95 43 107Q47 120 26 121" fill="#fff3d9"/>
   <path d="M-28 104Q-36 127-22 138Q-1 145 23 138Q33 128 26 103Z" fill="#30ad73"/>
   <path d="M-11 111l1 13 11 5 10-5 1-13" fill="#95df70"/>
   <g className="pcMorel">
    <path d="M-44 66Q-48 106-16 111Q50 122 43 66Z" fill="#fff5da"/>
    <Face x={1} y={90} s={1.25}/>
    <path d="M-62 69C-57 7 42-12 62 62Q67 75 54 76Q-1 82-56 77Q-65 77-62 69Z" fill="#fa4a43" strokeWidth="3.2"/>
    <path d="M-56 65Q3 74 59 62L60 69Q4 79-57 73Z" fill="#d93542" stroke="none"/>
    <g fill="#fff7d9"><circle cx="-34" cy="52" r="12"/><circle cx="4" cy="34" r="11"/><circle cx="37" cy="56" r="10"/></g>
    <path d="M-1 20Q-26 22-25 7Q-9 4 0 17Q8 0 24 7Q19 22-1 20Z" fill="#80d74c" strokeWidth="2.4"/>
   </g>
  </g>
  <g transform="translate(174 110)"><g className="pcPour">
   <path d="M-12-11C-47-34-46 13-15 4" strokeWidth="9"/>
   <path d="M-12-11C-47-34-46 13-15 4" stroke="#ffcb26" strokeWidth="4"/>
   <path d="M12-5L41-22L45-15L14 14Z" fill="#ffb530"/>
   <path d="M38-27L44-30L53-16L47-12Q39-11 38-27Z" fill="#8cd9df"/>
   <path d="M-19-19H16L19 14Q3 19-21 14Z" fill="#ffd23f"/>
   <ellipse cy="-19" rx="18" ry="4" fill="#f79c32"/>
   <path d="M-12-10v8" stroke="white" strokeWidth="3"/>
   <Flower x={2} y={1} s={.4}/>
  </g></g>
  {[0,1,2].map(i=><g key={i} transform={'translate('+(222+i*5)+' '+(91-i*2)+')'}><path className={'pcDrop pcDrop'+i} d="M0 0q9 5 4 9Q-1 11 0 0Z" fill="#63c6ff" strokeWidth="1.6"/></g>)}
  <g transform="translate(260 127)"><g className="pcGrow">
   <path d="M0 0Q-7-31 4-55" strokeWidth="6" stroke="#315136"/>
   <path d="M0 0Q-7-31 4-55" strokeWidth="2.4" stroke="#aad945"/>
   <path d="M-1-9Q-27-10-27-34Q-4-32-1-9M-1-15Q5-38 27-36Q22-15-1-15Z" fill="#57c650"/>
   <Flower x={4} y={-62} s={1.42} color="#ffdd34"/><Face x={4} y={-62} s={.51}/>
  </g></g>
  <path fill="#e47b46" d="M234 124H285L279 151Q259 155 240 151Z"/>
  <rect x="230" y="118" width="59" height="12" rx="4" fill="#ffab67"/>
  <path d="M257 146l-6-6q-1-7 6-4q7-4 6 3Z" fill="#fff4b6" stroke="none"/>
  <g transform="translate(194 44)"><g className="pcBee" strokeWidth="2">
   <path d="M0-6Q-16-22-6-23Q1-24 1-12Q7-27 13-19Q17-14 3-6Z" fill="white"/>
   <ellipse rx="14" ry="10" fill="#ffc930"/><path d="M-7-8Q-10 0-7 8M0-9Q-3 0 0 9" strokeWidth="4"/>
   <circle cx="8" cy="-1" r="1.3" fill="#251c22"/>
  </g></g>
  <Glint x={301} y={55} s={.72}/><Glint x={213} y={63} s={.44} delay={-.8}/>
 </>
}


function Boo(){
 return <>
  <rect width="340" height="170" fill="#7863ab" stroke="none"/>
  <path d="M0 0H340V133H0Z" fill="#54477f" stroke="none"/>
  <path d="M0 108L340 65V136H0Z" fill="#67518e" stroke="none"/>
  <path d="M5 0V137M34 0V137M64 0V137M96 0V137M127 0V137M164 0V137M198 0V137M230 0V137M265 0V137M298 0V137M332 0V137" stroke="#403763" strokeWidth="2"/>
  <path fill="#b17066" d="M-5 47L76-4H108L-5 72ZM345 51L263-4H235L345 75Z"/>
  <path fill="#986065" d="M-3 145V131H343V174H-3Z"/>
  <path d="M0 154H340M60 132L34 170M279 132L312 170M171 134V170" stroke="#633c53" strokeWidth="2"/>
  <g transform="translate(74 69)">
   <circle r="43" fill="#a37670"/><circle r="36" fill="#323576"/>
   <path fill="#fff49f" strokeWidth="2" d="M4-30Q-18-5 17 0C-10 20-38-19 4-30Z"/>
   <path d="M-35 11H35M15 31V-32" strokeWidth="4"/>
   <Glint x={-15} y={20} s={.59}/><Glint x={23} y={-8} s={.44} delay={-.44}/>
   <path d="M-28 21L8-1L86 60H20Z" stroke="none" fill="#ffefae" opacity=".18"/>
  </g>
  <path d="M339 0L289 40M337 0L325 61M338 0L276 8M283 8Q304 9 298 34Q319 30 326 50Q327 41 340 39M308 4Q319 4 315 18Q325 17 331 28Q335 22 339 22" stroke="#e0cefa" strokeWidth="1.6"/>
  <g transform="translate(265 0)"><g className="pcLantern">
   <path d="M0-8V40"/><circle cy="44" r="6" stroke="#2e1f3a" fill="#976c54"/>
   <circle cy="69" r="37" fill="#ffb64a" opacity=".18" stroke="none" className="pcAura"/>
   <path d="M-13 58H13L10 84H-10Z" fill="#ffd763"/>
   <path d="M-16 58L-8 48H8L16 58ZM-12 82H12L15 88H-15Z" fill="#624457"/>
   <path d="M-4 63v11" stroke="#ffffd8" strokeWidth="4"/>
  </g></g>
  <ellipse cx="164" cy="145" rx="66" ry="6" fill="#472a4f" stroke="none" opacity=".62" className="msFoam"/>
  <g transform="translate(165 78)"><g className="pcBoo">
   <path d="M-47 0C-50-64 36-72 46-14Q49 11 61 30Q68 47 54 43Q43 35 37 49Q31 61 20 50Q9 38 1 50Q-7 64-19 51Q-28 41-38 50Q-57 60-53 39Z" fill="#fffdf1" strokeWidth="3.2"/>
   <path d="M-38 46Q-31 39-20 47Q-7 59 0 45Q9 35 20 46Q27 54 34 43Q42 31 54 38Q65 43 53 22Q38 34 14 32Q-3 31-18 37Q-35 42-46 31L-49 46Q-49 53-38 46Z" fill="#d2dcf7" stroke="none"/>
   <g transform="translate(-43 8)"><path className="pcBooArm" fill="#fffdf1" d="M2 10Q-27 8-26-15Q-22-25-14-16Q-13-24-5-18Q-4-8 6-6"/></g>
   <g transform="translate(40 5) scale(-1 1)"><path className="pcBooArm" fill="#fffdf1" d="M2 10Q-27 8-26-15Q-22-25-14-16Q-13-24-5-18Q-4-8 6-6"/></g>
   <path d="M-33 2h8M23 2h8" stroke="#ff9d9c" strokeWidth="6"/>
   <g className="msBlink">
    {[-19,17].map(x=><g key={x}><ellipse cx={x} cy="-10" rx="7" ry="10" fill="#221d31"/><circle cx={x-2} cy="-14" r="3.2" fill="white" stroke="none"/><circle cx={x+2} cy="-7" r="1.4" fill="white" stroke="none"/></g>)}
   </g>
   <path fill="#512942" d="M-14 5Q-2 9 11 5C13 27-14 30-14 5Z"/>
   <path fill="#ff8396" strokeWidth="1.8" d="M-12 15Q0 9 9 15Q-2 30-12 15Z"/>
   <path d="M-25-27l7-3M16-30l7 3"/>
  </g></g>
  <g transform="translate(39 140)" strokeWidth="2.4">
   {['#e88563','#55aeac','#9c79d9'].map((color,i)=><g key={i} transform={'translate('+(i===1?-3:5)+' '+(-i*14)+') rotate('+(i===2?-8:2)+')'}><rect x="-29" y="-8" width="60" height="15" rx="4" fill={color}/><path d="M-19-4H30V3H-19Z" fill="#ffe1a0" strokeWidth="1.7"/></g>)}
   <path fill="#ffae36" d="M-10-31L-3-17L3-34Z"/>
  </g>
  <g transform="translate(270 136)">
   <path d="M-19 5Q-39-3-45 9Q-42 17-29 13H17Q44 14 47-7Q44-17 38-6Q34 5 21 3Z" fill="#262635"/>
   <g className="pcCat"><path fill="#2f2b43" d="M-24-5L-23-37L-8-26Q0-29 9-26L23-37L25-8C24 16-21 16-24-5Z"/>
    <g className="msBlink" fill="#ffeb72" stroke="none"><ellipse cx="-10" cy="-10" rx="6" ry="7"/><ellipse cx="10" cy="-10" rx="6" ry="7"/><path d="M-11-13v5m20-5v5" stroke="#282034" strokeWidth="3"/></g>
    <path stroke="#ffa49b" d="M-1-3h2" strokeWidth="3"/>
   </g>
  </g>
  <Glint x={109} y={24} s={.83}/><Glint x={93} y={117} s={.62} delay={-.93}/><Glint x={315} y={103} delay={-.49} s={.8}/>
 </>
}
function NightSky(){
 return <>
  <rect width="340" height="170" fill="#353675" stroke="none"/>
  <path d="M-6 92Q85 42 149 74T346 53V174H-6Z" fill="#5755aa" stroke="none"/>
  {Array.from({length:32},(_,i)=><circle key={i} cx={(i*79+32)%340} cy={(i*i*21+13)%125} r={1+i%2*.7} fill="#ffefb2" stroke="none"/>)}
  <path d="M-10 136Q52 94 89 131Q155 102 200 126Q272 85 352 121V176H-10Z" fill="#8383da"/>
 </>
}
function Observatory(){
 return <>
  <NightSky/>
  <path stroke="#fff7b5" strokeDasharray="4 6" d="M166 39L213 21L236 48L284 34L304 68"/>
  {[[166,39],[213,21],[236,48],[284,34],[304,68],[41,68]].map(([x,y],i)=><Glint key={i} x={x} y={y} s={i===3?1.25:.75} delay={-.34*i}/>)}
  <path className="pcStar" d="M36 43L99 17" stroke="#ffe492" strokeWidth="3.5"/>
  <g transform="translate(121 87)">
   <path d="M-7 1L-46 65H-37L0 11V67H8L7 10L39 63H49L8 1Z" fill="#e18a3a"/>
   <g className="pcScope"><g transform="rotate(-23)">
    <path d="M-71-9H-41V9H-71Z" fill="#ffcd56"/><rect x="-70" y="-12" rx="4" width="9" height="24" fill="#453456"/>
    <path fill="#8fcbf7" d="M-50-13L50-22V22L-50 13Z"/>
    <path fill="#59518f" d="M-7-19L10-20V20L-7 19ZM34-23H54V23H34Z"/>
    <ellipse cx="54" rx="9" ry="23" fill="#ffcd4e"/><ellipse cx="56" rx="6" ry="18" fill="#82f2f2"/>
    <path stroke="#ecfbff" d="M-39-6l22-2M54-9v8"/>
   </g></g>
   <circle r="9" fill="#ffd455"/><circle r="2" fill="#a6554c"/>
  </g>
  <g transform="translate(250 116)"><g className="msChef">
   <path d="M-32 21Q-46-17-17-28Q27-38 34 5L41 21Q32 38 0 34Q-25 37-32 21Z" fill="#ffecd1"/>
   <path d="M-16-25Q-18-43 6-44L28-58Q17-44 24-29Q32-27 31-23Q2-14-26-19Q-39-24-16-25Z" fill="#9e79db"/>
   <path d="M-13-29l35-3" stroke="#ffcc34" strokeWidth="5"/>
   <Glint x={31} y={-57} s={.72}/>
   <g fill="white"><circle cx="-15" cy="2" r="14"/><circle cx="13" cy="2" r="14"/></g>
   <g className="msBlink" fill="#191827"><ellipse cx="-18" rx="4" ry="6"/><ellipse cx="10" rx="4" ry="6"/></g>
   <path d="M-7 10L-1 16L6 10L0 6Z" fill="#ffb43f"/>
   <path d="M-27 15Q-48-4-50 7Q-49 21-31 26M30 12Q12 16 26 26" fill="#ffd197"/>
  </g></g>
 </>
}


function Dashes(){
 return <g className="msRipples" stroke="#fff9ed" strokeWidth="4"><path d="M-5 50h51M43 63h32M22 88h34M265 130h30m13 0h37M297 110h19M304 95h47"/></g>
}
function Stopwatch(){
 return <>
  <rect width="340" height="170" fill="#ffb1ad" stroke="none"/>
  <path fill="#ff958c" stroke="none" d="M-8 122L348 51V172H-8Z"/>
  <Dashes/>
  <ellipse cx="166" cy="150" rx="94" ry="7" fill="#d96468" stroke="none" opacity=".62"/>
  <g transform="translate(160 87)"><g className="pcTime">
   <g transform="rotate(13)">
    <path d="M-7-50V-67H7V-50M-38-38L-51-51M39-38L48-49" strokeWidth="6"/>
    <rect x="-18" y="-75" width="36" height="15" rx="5" fill="#fff0cc"/>
    <path d="M-62-45L-46-60L-39-53L-55-37ZM40-51L49-58L61-44L53-36Z" fill="#ffe54f"/>
    <circle r="58" fill="#fb5543" strokeWidth="3.5"/>
    <circle r="49" fill="#fff9e6"/>
    {Array.from({length:12},(_,j)=><path key={j} transform={'rotate('+j*30+')'} d="M0-41v6" strokeWidth={j%3?2:4}/>)}
    <path className="clockMinute" d="M0 0V-34" strokeWidth="4"/>
    <path className="clockHour" d="M0 0l-19-12" strokeWidth="6"/>
    <circle r="5" fill="#ffad4a"/>
    <path d="M-18-50q8-4 15-3" stroke="#ffefdb" strokeWidth="3.5"/>
   </g>
   <path className="msGlint pcBolt" fill="#ffe235" d="M60-10L96-62L91-29L111-32L71 20L80-12Z"/>
   <path d="M85-39l6-9" stroke="white"/>
  </g></g>
  <Glint x={62} y={119} s={.84}/><Glint x={98} y={23} s={.6} delay={-1}/>
 </>
}
function Burger(){
 return <g strokeWidth="3">
  <rect x="-59" y="21" width="118" height="26" rx="13" fill="#fca143"/>
  <rect x="-64" y="7" width="128" height="24" rx="11" fill="#85402e"/>
  <path fill="#ffdc37" d="M-60 9H60L44 25L15 14L-22 31L-43 14Z"/>
  <rect x="-60" y="-5" width="120" height="18" rx="9" fill="#ef513c"/>
  <path d="M-58-10C-76-1-67 16-52 9C-37 1-32 21-18 9S4 21 18 9S42 17 52 9Q80 13 57-10Z" fill="#86d44a"/>
  <path d="M-60-8C-58-71 55-70 60-8Q61-1 55-1H-55Q-62-1-60-8Z" fill="#ffb945"/>
  <path stroke="#fffadd" strokeWidth="3" d="M-36-35l5-3m7 12 2-4m23-12 6 1m25 9-4 3m-72 10 1-2m89 4-4-2"/>
  <Face x={1} y={-22} s={1.21}/>
 </g>
}
function Snack(){
 return <>
  <rect width="340" height="170" fill="#9ee5bc" stroke="none"/>
  <g opacity=".52" stroke="none" fill="#f7f5c5" transform="rotate(-10 170 85)">
   {Array.from({length:19},(_,i)=><path key={i} d={'M'+(i*23-40)+'-54v300h9V-54ZM-40 '+(i*23-50)+'h450v9H-40Z'}/>)}
  </g>
  <ellipse className="msFoam" cx="153" cy="147" rx="86" ry="7" stroke="none" fill="#5cb798"/>
  <g transform="translate(154 84)"><g className="pcSnack"><Burger/></g></g>
  <g transform="translate(227 89)"><g className="pcTap">
   <path fill="white" strokeWidth="3.2" d="M0 0L56 22L35 29L51 48L39 58L23 38L14 58Z"/>
   <path className="msFizz" d="M-5-12l-6-12m23 18 10-6m-31 21-13 8" strokeWidth="4"/>
  </g></g>
  <Glint x={50} y={60}/><Glint x={269} y={48} s={.88} delay={-.6}/><Glint x={77} y={130} s={.68} delay={-.34}/>
 </>
}
function Paper(){
 return <>
  <rect width="340" height="170" fill="#8bd6e4" stroke="none"/>
  <g transform="rotate(-6 170 85)">
   <rect x="39" y="16" width="262" height="148" fill="#53a3c3" rx="6"/>
   <rect x="36" y="9" width="260" height="148" fill="#fff9e8" rx="6"/>
   <path d="M38 40H295M38 65H295M38 90H295M38 115H295M38 140H295" stroke="#c2e6f5" strokeWidth="1.5"/>
   <path d="M74 10V155" stroke="#ffabaa" strokeWidth="2"/>
   {Array.from({length:5},(_,i)=><circle key={i} cx="52" cy={26+i*28} r="5" fill="#8bd6e4" strokeWidth="2"/>)}
  </g>
  <g transform="translate(150 87)"><g className="pcSketch">
   <path d="M-33 8Q-68 3-62-14M33 8Q51 31 64 12M-14 31L-26 48H-39M12 31L29 49L40 43" strokeWidth="3.6"/>
   <path d="M-37 10Q-54-10-34-20Q-40-44-17-38Q-6-62 9-42Q34-55 33-27Q58-17 38 2Q46 24 22 23Q13 45-5 31Q-32 45-37 10Z" fill="#ffd64d" strokeWidth="3.4"/>
   <Face x={1} y={-7} s={1.3}/>
   <path d="M-30 7l-4 6m9-4-3 6m9-4-2 5" strokeWidth="1.5"/>
  </g></g>
  <path d="M175 137q-13-14 9-16t5 15q-13 9-4-2q21-18 43-12" className="pcInk" strokeWidth="2.5"/>
  <g transform="translate(216 123)"><g className="pcPen"><g transform="rotate(36)">
   <path d="M0 0L-14-32V-109Q0-127 14-109V-32Z" fill="#ff994b"/>
   <path d="M-14-32L-6-39L1-32L8-39L14-32L0 0Z" fill="#ffe6ab"/>
   <path d="M-13-107Q-12-118 0-118Q14-118 14-107V-94H-14Z" fill="#f6899d"/>
   <path d="M-14-93H14V-82H-14Z" fill="white"/>
   <path d="M0 0L-5-12H5Z" fill="#221729"/>
   <Face x={0} y={-61} s={.47}/>
   <path d="M-9-75V-68" stroke="#fff5b9"/>
  </g></g></g>
  <Glint x={85} y={52} s={.77}/><Glint x={215} y={41} delay={-.72}/>
 </>
}


function Trophy(){
 return <>
  <rect width="340" height="170" fill="#99d8ff" stroke="none"/>
  <g transform="translate(170 80)" fill="#c8f1ff" stroke="none">
   {Array.from({length:10},(_,i)=><path key={i} transform={'rotate('+i*36+')'} d="M0 0L-23-188H23Z"/>)}
  </g>
  <g transform="translate(170 0)">
   {Array.from({length:14},(_,i)=><g key={i} transform={'translate('+((i<7?-1:1)*(i*23%81+82))+' 0)'}><path className="pcConfetti" style={{animationDelay:-i*.38+'s'}} fill={['#f47e69','#7dcc57','#ffd334','#a088eb'][i%4]} strokeWidth="1.6" d="M-4 0l9 4-4 7-9-4Z"/></g>)}
   <ellipse cy="153" rx="84" ry="7" fill="#3b91c1" opacity=".33" stroke="none"/>
   <g className="pcCup">
    <path d="M-45 36H-79Q-83 88-35 82M45 36H79Q83 88 35 82" strokeWidth="15"/>
    <path d="M-45 36H-79Q-83 88-35 82M45 36H79Q83 88 35 82" strokeWidth="9.6" stroke="#ffbc26"/>
    <path d="M-11 94Q-5 119-32 125L-28 133H28L32 125Q5 119 11 94Z" fill="#ffa526"/>
    <path d="M-53 27Q-52 100-2 105Q49 103 53 27Z" fill="#ffda3a" strokeWidth="3.2"/>
    <path d="M-38 45l3 13" stroke="#fff7c5" strokeWidth="6"/>
    <rect x="-60" y="19" width="120" height="14" rx="6.8" fill="#ffb629"/>
    <path stroke="#ffec98" d="M-51 24h58" strokeWidth="4"/>
    <Face x={1} y={62} s={1.4}/>
    <path d="M-36 128H36L43 148H-43Z" fill="#ba5643"/>
    <rect x="-45" y="144" width="90" height="8" rx="3" fill="#ff9865"/>
    <path d="M-17 133H17V140H-17Z" fill="#ffda55" strokeWidth="2"/>
   </g>
  </g>
  <Glint x={72} y={40} s={1.06}/><Glint x={252} y={104} delay={-.53}/><Glint x={108} y={117} s={.6} delay={-.58}/>
 </>
}
function Chip({x,y,s=1,smile=false}){
 return <g transform={'translate('+x+' '+y+') scale('+s+')'}>
  <circle r="28" fill="#e28b45"/>
  <circle cy="-3" r="26" fill="#ffca73" strokeWidth="1.9"/>
  <path d="M-13-14l6-7 6 8-7 2ZM9 9l9-3 2 6-9 4ZM-16 8l3 5-4 4-5-6ZM11-15l2-6 5 5-1 4Z" fill="#773c2d" strokeWidth="1.6"/>
  {smile?<Face x={0} y={-2} s={.78}/>:<path d="M-6 2l6-7 6 9-8 4Z" fill="#713835"/>}
 </g>
}
function Cookies(){
 return <>
  <rect width="340" height="170" fill="#ffce94" stroke="none"/>
  {Array.from({length:9},(_,i)=><rect key={i} x={i*42} y="0" width="16" height="170" fill="#ffdfa3" stroke="none"/>)}
  <path d="M-2 126H342V172H-2" fill="#e49465"/>
  <ellipse cx="176" cy="149" rx="114" ry="9" fill="#994a42" opacity=".31" stroke="none"/>
  <path d="M129 47L129 56Q104 62 107 92L111 133Q113 148 131 148H213Q231 146 230 131L233 91Q234 63 211 56V47Z" fill="#e3fff9" strokeWidth="3"/>
  <Chip x={145} y={114}/><Chip x={194} y={110} s={1.09}/><Chip x={173} y={88} s={1.1} smile/>
  <path d="M138 64Q119 64 119 87M120 95v4M221 99v17" stroke="#fff" strokeWidth="5"/>
  <rect x="120" y="41" rx="7" width="101" height="14" fill="#80d0ce"/>
  <g transform="translate(169 36)"><g className="pcLid">
   <circle cy="-16" r="9" fill="#ff735a"/>
   <path fill="#ef5749" d="M-50 2Q-44-15 0-12Q45-14 50 2Z"/>
   <rect x="-54" y="-3" width="109" height="10" rx="5" fill="#ff8262"/>
  </g></g>
  <g transform="translate(64 81)"><g className="pcSnack"><Chip x={0} y={0} s={.98} smile/></g></g>
  <g transform="translate(275 112) rotate(18)"><g className="msNote"><Chip x={0} y={0} s={.92}/></g></g>
  <Glint x={83} y={37} s={.79}/><Glint x={255} y={60} s={1.05} delay={-.65}/>
 </>
}
function ChaosCard(){
 return <>
  <rect width="340" height="170" fill="#ffaa85" stroke="none"/>
  <g transform="translate(170 85)">
   <path fill="#ffdb56" strokeWidth="3" d="M-129-21L-69-20L-83-77L-36-46L-6-91L27-47L93-75L75-25L136-4L89 14L118 62L49 42L32 88L-6 50L-58 85L-53 48L-129 57L-82 14Z"/>
   <path fill="#fff49a" stroke="none" d="M-86-13L-50-10L-62-46L-17-17L-8-55L23-32L65-47L52-12L86-3L50 12L75 35L21 29L27 53L-3 33L-37 55L-39 27L-87 36L-64 8Z"/>
   <g className="pcMayhem">
    <rect x="-36" y="-45" width="80" height="96" rx="12" fill="#262331"/>
    <rect x="-39" y="-50" width="80" height="96" rx="12" fill="#fff9ed"/>
    <path d="M-26-34h14M-19-41v14M13 33h14" strokeWidth="4"/>
    <path d="M-23-5l13-7m19 0 13 7M-15 0v2m31-2v2" strokeWidth="5"/>
    <path d="M-13 10Q-3 15 13 10Q1 34-13 10Z" fill="#ed5858"/>
   </g>
  </g>
  <g transform="translate(81 65) rotate(-26)"><g className="msNote"><circle r="24" fill="#7fd5e9"/><Face x={0} y={-2} s={.73}/></g></g>
  <g transform="translate(251 107)"><g className="msRotor"><rect x="-19" y="-19" width="38" height="38" rx="4" fill="#fd714c"/><path d="M-7-7L7 7M7-7L-7 7" strokeWidth="5"/></g></g>
  <Glint x={296} y={43}/><Glint x={44} y={115} delay={-.71}/>
 </>
}
function Disco(){
 return <>
  <NightSky/>
  <path d="M41-2L70 0L291 172H180ZM299-2H270L49 172H160Z" stroke="none" fill="#ffd5f0" opacity=".25"/>
  <g transform="translate(170 76)">
   <path d="M0-80V-46" strokeWidth="4"/>
   <g className="pcDisco">
    <circle r="55" fill="#9cdff8" strokeWidth="3.4"/>
    <path fill="#ef98d4" d="M-51-19H-32L-35 0H-54ZM-34 0H-12L-10 21H-31ZM11-20H32L35 0H12ZM12 0V20H-10V0ZM34 0H55L51 20H31ZM-11-39H9L11-19H-12ZM-23 39H-8L-3 54Q-19 49-23 39Z" stroke="none"/>
    <path fill="#fff492" stroke="none" d="M-31-19H-11V0H-34ZM-11 21H12L9 38H-9ZM23-38Q34-38 40-38L51-20H31Z"/>
    <path d="M-40-38H40M-51-20H51M-55 0H55M-51 20H51M-39 38H39M0-55C-47-55-47 55 0 55C47 55 47-55 0-55ZM0-55C-16-55-16 55 0 55C16 55 16-55 0-55Z" strokeWidth="2"/>
   </g>
   <Glint x={-33} y={-31} s={1.17}/><Glint x={46} y={15} s={1.4} delay={-.9}/>
  </g>
  {[60,270].map((a,i)=><g key={a} transform={'translate('+a+' '+(i?73:104)+') rotate('+(i?11:-12)+')'}><g className="msNote">
   <path d="M-6 6V-23L19-29V-2C19 10-2 11 3 1Q5-4 12-4V-19L1-16V6C1 20-20 22-20 12Q-18 6-6 6Z" fill={i?'#ff9ddd':'#ffe258'}/>
  </g></g>)}
  <Glint x={37} y={36} s={.72}/><Glint x={296} y={127} delay={-.46}/>
 </>
}


function Weather({children}){
 return <>
  <rect width="340" height="170" fill="#bab1f2" stroke="none"/>
  <path fill="#968edb" stroke="none" d="M-2 115Q70 84 113 127Q199 143 248 94Q318 71 345 98V172H-2Z"/>
  <g className="pcRain" stroke="#f0fcff" strokeWidth="2.4">{Array.from({length:25},(_,i)=><path key={i} transform={'translate('+((i*31)%415-20)+' '+((i*53)%214-51)+')'} d="M0 0l-6 14"/>)}</g>
  <g transform="translate(0 5)">{children}</g>
  <path className="msGlint pcBolt" d="M290 36L266 78L285 75L277 105L315 60L294 64L306 36Z" fill="#ffda3a"/>
  <path fill="#6b62a6" d="M-5-6H62Q66 15 54 18Q78 44 47 52Q13 42-4 55ZM345-6V49Q328 37 312 47Q279 51 278 37Q254 36 265 17Q247 20 243-5Z"/>
  <path d="M3 22Q26 35 28 18M311 22Q334 12 332 22" stroke="#a195d6" strokeWidth="3.3"/>
  <Glint x={44} y={90} s={.7}/>
 </>
}
function Coast({children}){
 return <>
  <rect width="340" height="170" fill="#85daff" stroke="none"/>
  <circle cx="234" cy="51" r="34" fill="#fff194" stroke="none"/>
  <Cloud x={156} y={39} s={.7}/><Cloud x={287} y={54} s={.56}/>
  <path d="M-5 76L32 51L89 78Q140 45 202 69Q272 48 344 75V109H-5Z" fill="#49b995" stroke="none"/>
  <path d="M-5 72H345V96H-5Z" fill="#55d9d6" stroke="none"/>
  <Frond x={33} y={39} s={.83}/><Frond x={310} y={46} s={.75}/>
  <path d="M-5 86H345V175H-5Z" fill="#9d9ab3"/>
  <path d="M-5 93H345" strokeWidth="9" stroke="#fff9db"/>
  <path d="M-5 93H345" strokeWidth="9" stroke="#f67459" strokeDasharray="27 20"/>
  <path className="pcTrack" d="M-10 155H350" strokeWidth="6" stroke="#fff5cb" strokeDasharray="56 26"/>
  {children}
 </>
}
function Trap({children}){
 return <>
  <rect width="340" height="170" fill="#afe1fa" stroke="none"/>
  <path fill="#7bb8de" d="M-2 51L28 14L42 24L59 11L74 28L95 12L140 34L186 13L213 24L232 11L267 33L295 13L322 21L345 8V-3H-2Z"/>
  <path d="M0 140H340V171H0Z" fill="#c99362"/>
  <ellipse cx="172" cy="146" rx="83" ry="8" fill="#644444" opacity=".36" stroke="none"/>
  {[43,298].map((x,i)=><g key={x} transform={'translate('+x+' 0)'}><g className="pcLantern" style={{animationDelay:-i+'s'}}>
   <path d="M0-8V78" strokeWidth="8"/><path d="M0-6V75" stroke="#ffc057" strokeWidth="3.6"/>
   <circle cy="95" r="18" strokeWidth="12"/><circle cy="95" r="18" strokeWidth="6.5" stroke="#ffae27"/>
   <path d="M0 77q9 0 14 6" stroke="#fff2af" strokeWidth="3"/>
   <rect x="-6" y="65" width="12" height="14" rx="4" fill="#fff1bc"/>
  </g></g>)}
  {children}
  <Glint x={104} y={40} s={.86}/><Glint x={226} y={38} delay={-.4} s={.6}/>
 </>
}
function DressingRoom({children}){
 return <>
  <rect width="340" height="170" fill="#ffbada" stroke="none"/>
  <path d="M42 0L125 170H215L298 0" fill="#ffebbe" stroke="none"/>
  <ellipse cx="170" cy="157" rx="82" ry="6" fill="#da7693" opacity=".41" stroke="none"/>
  {[0,1].map(i=><g key={i} transform={i?'translate(340 0) scale(-1 1)':undefined}>
   <path d="M-2-4H92Q75 64 25 97Q51 125 54 172H-2Z" fill="#ee798d"/>
   <path d="M29 3Q29 49 14 75M55 3Q47 57 23 80M23 110Q36 141 32 163" stroke="#bf5168"/>
   <path fill="#ffda46" d="M0 86L33 88V102H-4Z"/>
   <Glint x={58} y={91} s={.91} delay={-i*.76}/>
  </g>)}
  {children}
 </>
}
function Printer({children}){
 return <>
  <rect width="340" height="170" fill="#d7c4ff" stroke="none"/>
  <path d="M-3 132H344V170H-3Z" fill="#b199ef"/>
  <ellipse cx="165" cy="146" rx="112" ry="6" fill="#8563c1" opacity=".54" stroke="none"/>
  <g className="pcPaper">
   <path d="M101 80L91 26L104 30L110 22L120 26L132 18L148 24L162 16L182 80Z" fill="#fff9e5"/>
   <path d="M108 43L151 37M109 52L140 48M114 60L156 54" strokeWidth="3.2"/>
  </g>
  <path d="M242 108L272 83" strokeWidth="8"/>
  <circle cx="275" cy="79" r="12" fill="#fd5952"/>
  {children}
  <path d="M83 67H221Q234 67 237 81L245 135Q244 142 238 142H73Q63 142 65 131L69 84Q69 67 83 67Z" fill="#ffb840" strokeWidth="3.2"/>
  <rect x="83" y="78" width="111" height="53" rx="13" fill="#fff9de"/>
  <Face x={138} y={101} s={1.62}/>
  <circle cx="216" cy="95" r="10" fill="#f84e47"/><path d="M208 119H226M209 126H226" strokeWidth="3"/>
  <path className="msFizz" d="M44 60l-13-9M52 48l-5-15M267 47l12-8" strokeWidth="4"/>
  <Glint x={52} y={94} s={.75}/><Glint x={300} y={107} s={.92} delay={-.52}/>
 </>
}

const scenes={0:Weather,1:Stopwatch,2:Trap,3:Snack,4:Printer,5:DressingRoom,7:Trophy,8:Disco,12:Garden,13:Observatory,14:Boo,19:Cookies,23:Coast,24:Paper,chaos:ChaosCard}
function NewScene({id,children}){
 const Scene=scenes[id]
 return <Scene>{children}</Scene>
}


export const hasScene=(i,touch)=>[10,11,15,25].includes(i)||(i===2&&touch)
export function cardArt(touch,accents){
 return function Art({i}){
  const id=i===2&&touch?25:i,Accent=accents[id]
  return <PlayScene id={id}>{Accent&&<Accent/>}</PlayScene>
 }
}
