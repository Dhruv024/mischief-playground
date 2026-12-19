import React from 'react'
import {ART} from './doodle-crew-footer'

export function StandingBruno(){
 const a=ART.yeti
 // Keep the original backpack, face and strap. Replace the seated feet.
 const body=React.Children.toArray(a.body('url(#stripes)').props.children)
 return <svg viewBox="-80 -145 160 178" className="standingBruno" stroke="#141218" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" fill="white">
 {[-1,1].map(s=><g key={s} transform={'scale('+s+' 1)'}>
 <path d="M15 -8L17 26L34 25L36 -10Z"/>
 <path d="M16 29Q13 17 26 17Q44 15 45 29Q34 33 16 29Z"/>
 <path d="M33 29L32 25M39 29L38 25"/>
 </g>)}
 <g className="dcf-art">{body.filter((e,i)=>i!==0&&!(i>=15&&i<=17)&&i<18)}<g className="gulpEye">{body[18]}</g><g className="restSmile">{body.slice(19)}</g>
 {a.eyes.map(({x,y,r,pupil},i)=><g className="gulpEye" key={i}><circle cx={x} cy={y} r={r}/><circle cx={x+2} cy={y} r={pupil} fill="#15131b"/><circle cx={x+3} cy={y-1} r="1.4" stroke="none" fill="white"/></g>)}
 </g>
 <g className="snackHole" visibility="hidden">
 <defs><clipPath id="brunoLipClip"><path className="lipMask"/></clipPath></defs>
 <path className="chin" fill="white" strokeWidth="2.8"/>
 <path className="lipMask" fill="#281622" strokeWidth="3.6"/>
 <g clipPath="url(#brunoLipClip)">
  <g className="mouthInside">
   <ellipse cx="0" cy="6" rx="31" ry="24" fill="#130f1a" stroke="none"/>
   <g className="tongueTip" strokeWidth="2">
    <path d="M-53 58Q-52 19 -23 19Q-9 18 0 26Q18 11 35 22Q51 30 54 58L5 80Z" fill="#ff7187"/>
    <path d="M-31 26Q-24 22 -17 25" stroke="#ffc2bb" strokeWidth="4" fill="none"/>
    <path d="M0 26l-3 7" stroke="#c93e60"/>
   </g>
   <path d="M-25 -61L-23 -40Q-22 -34 -13 -35L-5 -36Q-1 -36 -1 -42L0 -56L1 -40Q1 -34 9 -34L16 -34Q22 -34 22 -40L24 -60Z" strokeWidth="2.4"/>
  </g>
 </g>
 <path className="lipMask" fill="none" strokeWidth="3.4"/>
 <g className="cheekTicks" strokeWidth="2" fill="none">
  <path d="M-48 -15q-6 2 -7 9M49 -14q5 2 6 8M-9 57q9 3 17 0"/>
 </g>
 </g>
 <g className="brunoPunch">
 <path d="M43 -60Q62 -79 103 -69L103 -43Q65 -35 43 -42"/>
 <g transform="translate(112 -60) scale(1.28) translate(-112 60)"><path d="M85 -72Q77 -96 96 -98L126 -99Q145 -98 142 -83Q154 -75 146 -63Q151 -51 143 -47Q145 -31 127 -30L99 -31Q78 -34 85 -72Z"/>
 <path d="M142 -83L126 -82M146 -63L130 -64M143 -47L126 -48M88 -72Q108 -89 117 -69Q121 -59 99 -55Q112 -54 111 -41"/></g>
 <path d="M54 -87L72 -90M57 -26L77 -24M65 -80L73 -81" stroke="#ff5926"/>
 </g>
 </svg>
}

// Grow the jaw from the smile. Each pose has its own cheek and lip curves.
export function animateMouth(pal){
 const find=s=>pal.querySelector(s)
 const mouth=find('.snackHole'),smile=find('.restSmile'),face=find('.dcf-art')
 const masks=mouth.querySelectorAll('.lipMask'),chin=find('.chin'),inside=find('.mouthInside')
 const tongue=find('.tongueTip'),cheeks=find('.cheekTicks')
 const move=(el,x,y,sx,sy)=>el.setAttribute('transform','translate('+x+' '+y+') scale('+sx+' '+sy+')')
 let resting=true
 return (t,eat,breath,burp)=>{
  const amount=Math.min(1,eat+breath*.32+burp)
  if(!amount&&resting)return
  resting=!amount
  smile.style.visibility=resting?'':'hidden'
  mouth.setAttribute('visibility',resting?'hidden':'visible')
  const a=amount*amount*(3-2*amount)
  move(face,0,0,1,1+.22*a)
  if(resting)return
  const ripple=eat*Math.sin((t-11.44)*8)+burp*Math.sin((t-16.27)*22)
  const w=12+52*a-9*breath-7*burp+2.5*ripple
  const top=-69-21*a-2*ripple
  const bottom=-66+73*a+4*ripple+4*burp
  const h=bottom-top,y=top+h*.5
  const corner=top+h*(.25+.19*burp+.15*breath)
  const d=['M',-w,corner,'C',-w,top-2*a,-w*.47,top+3*a,0,top,
    'C',w*.51,top-3*a,w,top+3*a,w,corner,
    'C',w,bottom-h*.28,w*.63,bottom+2*a,0,bottom,
    'C',-w*.65,bottom-2*a,-w,bottom-h*.32,-w,corner,'Z'].join(' ')
  for(const path of masks)path.setAttribute('d',d)
  const edge=w+9
  chin.setAttribute('d',['M',-edge*.64,top+2,'Q',-edge-3,top+4,-edge,corner,
    'C',-edge,bottom,-w*.55,bottom+9,0,bottom+9,
    'C',w*.6,bottom+9,edge,bottom-3,edge,corner,
    'Q',edge,top+5,edge*.64,top+2].join(' '))
  chin.style.opacity=Math.min(1,Math.max(0,(a-.51)*4))
  move(inside,0,y,w/64,h/100)
  move(tongue,4*Math.sin(t*6),ripple*4-burp*8,1,1)
  move(cheeks,0,y,w/64,h/100)
  cheeks.style.opacity=a
 }
}
