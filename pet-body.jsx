import React from 'react'

// Coordinates are local to each joint. Right limbs mirror the left artwork.
const skin=['#fff','#fffaf6','#ffcf8e','#ffbfd1','#ffda4d','#a0e186','#c5abff','#fff']
const suits=['#83c8ff','#ff94ac','#ffaf52','#8fe1e9','#ffda4d','#ffec93','#b8a2ff','#91dabe']
const shorts=['#394465','#ffe8b3','#6caadb','#7b72bc','#29242b','#70b68c','#7658aa','#393540']
function Mark({i}){
 return <g transform="translate(100 165)" strokeWidth="2.2">
 {[
 <path fill="#fff" d="M0 -10Q-14 5 -4 9Q10 12 6 0Z"/>,
 <><path fill="#ff853f" d="M-6 -3Q0 -9 6 -3L1 10Z"/><path stroke="#387c42" d="M-1 -6l-4 -4m5 4v-6m2 6 4 -5"/></>,
 <path fill="white" d="M-7 -3C-12 -10 -17 0 -11 1Q-13 8 -6 4H6Q14 8 11 1Q16 -7 8 -4Z"/>,
 <><circle cx="-3" cy="2" r="7" fill="#fff"/><circle cx="6" cy="-6" r="3" fill="#fff"/></>,
 <path d="M-34 -5Q0 -1 34 -5L36 6Q0 10 -36 6Z" fill="#242126"/>,
 <path fill="#71ce77" d="M-6 9Q-12 -7 8 -10Q12 7 -6 9L3 -2"/>,
 <path fill="#ffe364" d="M0 -11L3 -4L11 -3L5 2L7 10L0 6L-7 10L-5 2L-11 -3L-3 -4Z"/>,
 <g fill="none"><path d="M-10 -6v10q11 12 20 0v-10Z"/><path d="M-8 -2h16" strokeDasharray="2 4"/></g>
 ][i]}
 </g>
}
function Back({i,fur}){
 if(i===5)return <><ellipse cx="100" cy="158" rx="59" ry="53" fill="#497e61"/><ellipse cx="100" cy="157" rx="52" ry="47" fill="#8ac288"/><path fill="none" d="M44 150l17 7 -9 24M156 150l-17 7 9 24"/></>
 if(i===4)return [1,-1].map(k=><g key={k} transform={'translate(100 0) scale('+k+' 1)'}><g className="wingPair">
 <path fill="#dcf6ff" d="M28 148C65 67 132 115 74 144Q54 154 28 148C109 113 105 194 57 166Z"/>
 <path fill="none" strokeWidth="2" d="M44 143Q70 136 78 121M55 152l18 5"/></g></g>)
 if(i===6)return [1,-1].map(k=><g key={k} transform={'translate(100 0) scale('+k+' 1)'}><g className="wiggle">
 <path fill={fur} d="M24 173Q54 193 80 166C88 158 96 181 74 191Q50 200 47 192C75 220 76 194 83 204C93 228 52 236 34 208L12 190Z"/>
 <path d="M69 184l4 -2m-15 38 4 1" stroke="white"/></g></g>)
 if(i===1)return <circle cx="140" cy="190" r="16" fill="white"/>
 if(i===2||i===3)return <g className="wag"><path fill={i===2?'#ba7849':'#fb91b4'} d={i===2?'M127 185Q163 189 166 154C183 149 184 212 130 198Z':'M120 171Q156 196 183 152Q181 218 121 194Z'}/><path fill={fur} d="M156 178Q164 171 166 154Q179 149 176 177L167 172Z"/></g>
 return null
}
function Arm({i,fur,right,outfit}){
 const wrist=right?'rightWrist':'leftWrist'
 return <g transform={right?'translate(132 144) scale(-1 1)':'translate(68 144)'}>
 <g className="petArm" data-side={right?"right":"left"}>
 <path fill={i===7?'#28252b':fur} d={i===6?'M-9 0Q-17 46 -36 24C-52 26 -25 73 7 30L9 4Z':'M-9 0Q-25 17 -24 34C-28 50 -4 53 -4 36L9 11Z'}/>
 {i===6?<path d="M-24 40l4 1M-13 38l4 -2" stroke="white"/>:<path fill="none" strokeWidth="2" d="M-18 44v-4m6 5v-4"/>}
 <g data-slot="sleeve">{outfit.sleeve??<path fill={suits[i]} d="M-4 -9Q-19 -5 -23 14L0 24L10 6Z"/>}</g>
 <g data-slot={wrist} transform="translate(-13 30) rotate(18)">{outfit[wrist]}</g>
 </g></g>
}
function Leg({i,fur,right,outfit}){
 return <g transform={right?'translate(118 193) scale(-1 1)':'translate(82 193)'}>
 <g className="petLeg">
 <path fill={i===7?'#292529':fur} d="M-12 -8L-12 24L10 25L12 -8Z"/>
 <g transform="translate(0 23)" data-slot="shoe">{outfit.shoe??<><path fill={i===7?'#302c31':fur} d={i===6?'M10 -7Q-12 0 -20 -10Q-33 14 -3 16Q16 16 10 -7Z':'M10 0Q-7 -9 -18 0Q-28 15 -12 16H6Q15 15 10 0Z'}/><path d="M-14 14l1 -5M-7 15v-5" fill="none" strokeWidth="2"/></>}</g>
 </g></g>
}
export function Body({i,ink,outfit={},children,bow,meal}){
 const fur=ink||skin[i]
 return <g className={'petRig species'+i} fill={fur}>
 {outfit.aura}<g data-slot="back"><Back i={i} fur={fur}/>{outfit.back}</g>
 {[false,true].map(r=><Leg key={String(r)} i={i} right={r} fur={fur} outfit={outfit}/>)}
 <g className="petTorso">
 <path d="M74 131Q55 147 66 195Q99 213 134 195Q145 147 126 131Z"/>
 <g data-slot="bottom">{outfit.bottom??<><path fill={shorts[i]} d="M65 174Q61 185 64 205L95 207L100 198L105 207L137 205L135 174Z"/><path d="M68 198l22 2m20 0 22 -2" stroke="white" strokeDasharray="4 4" strokeWidth="2"/></>}</g>
 <g data-slot="top">{outfit.top??<><path fill={suits[i]} d="M77 128Q60 146 62 182Q100 188 138 182Q139 145 123 128Z"/><Mark i={i}/><path d="M68 176Q97 182 132 176" strokeWidth="1.6" fill="none"/></>}</g>
 <g className="petHead" fill="white">{children}</g>
 {[false,true].map(r=><Arm key={String(r)} i={i} right={r} fur={fur} outfit={outfit}/>)}
 <g data-slot="neck" transform={i===4?"translate(100 149)":"translate(100 142)"}>{bow&&<><path fill="#ff6757" d="M0 -3L-17 -11Q-22 0 -17 10L0 3L17 10Q22 0 17 -11Z"/><circle r="5" fill="#ffcc49"/></>}{outfit.neck}</g>
 {meal}
 </g></g>
}
