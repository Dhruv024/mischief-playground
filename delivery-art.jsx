import React from 'react'
const ink='#241b25',paper='#fffbed',tomato='#ff6149',yellow='#ffdc4f',sky='#9fddff'
function Sketch({box,children,cls}){
 return <svg className={cls} viewBox={box} aria-hidden="true" fill={paper} stroke={ink} strokeWidth="3.3" strokeLinejoin="round" strokeLinecap="round">{children}</svg>
}
function Star({x,y,r=0,s=1}){
 return <path transform={'translate('+x+' '+y+') rotate('+r+') scale('+s+')'} d="M0-12 3-3 11 0 3 3 0 12-3 3-11 0-3-3Z" fill={yellow}/>
}
export function Parcel(){
 return <Sketch box="0 0 126 118" cls="mpParcel">
  <g transform="rotate(-5 62 66)">
   <path fill="#d8924d" d="M16 48L111 48 109 99Q107 107 96 107L27 108Q18 108 18 100Z"/>
   <path fill="#ffcd81" d="M16 46L96 47 95 102 87 107 27 108Q18 108 18 100Z"/>
   <path fill="#f2a952" stroke="none" d="M18 55L95 55 95 70 18 68Z"/>
   <path d="M30 103H72M22 81V95" fill="none" stroke="#fff1ba"/>
   <path fill={tomato} d="M55 41H73L71 107H54Z"/>
   <path d="M56 84L72 73M56 101L71 90" stroke="#fff3ca" strokeWidth="5"/>
   <g className="mpLid">
    <path fill={tomato} d="M62 36C47-3 7 4 26 27Q36 37 62 36C81-6 111 13 94 28Q82 37 62 36Z"/>
    <path d="M33 24Q46 21 59 34M87 22Q76 23 63 34" fill="none"/>
    <path d="M54 26Q63 22 70 27L69 39H53Z" fill="#ff9377"/>
    <path d="M12 40Q12 34 18 34H108Q114 34 114 40V57Q114 62 108 62H18Q12 61 12 56Z" fill="#ffdf9e"/>
    <path d="M96 35H108Q114 34 114 40V57Q114 62 108 62H96Z" fill="#eca457"/>
    <path d="M55 34H73V62H55Z" fill={tomato}/>
    <path d="M57 49L71 39M62 59L70 53" stroke="#fff7d7" strokeWidth="4"/>
    <path d="M17 44V40L37 39" stroke={paper} fill="none"/>
    <path d="M70 37Q83 33 88 47" fill="none" strokeWidth="2.6"/>
    <g transform="rotate(14 89 48)">
     <path d="M80 52L89 43 103 51 102 79 80 79Z" fill={paper} strokeWidth="2.5"/>
     <circle cx="90" cy="49" r="1.5" strokeWidth="1.3" fill={ink}/>
     <path d="M86 59C87 51 99 56 95 61Q90 65 91 67M91 72v.7" fill="none"/>
    </g>
   </g>
   <path d="M29 75v4m16-4v4m-12 4q4 5 8 0" fill="none"/>
   <path d="M24 82h3m19 0h3" stroke="#ff836d" strokeWidth="4"/>
  </g>
  <Star x={12} y={28} s={.7}/><Star x={112} y={17} s={.87} r={12}/>
 </Sketch>
}
function Plane(){
 return <>
  <path d="M5 67L39 67M11 80L23 80M1 91L50 91" strokeWidth="2.6"/>
  <g transform="rotate(-8 111 72)">
   <path d="M110 59L144 19Q148 14 157 18L170 23Q174 28 155 65" fill="#de4a38"/>
   <path d="M79 69Q74 29 108 30Q130 30 130 61" fill={paper}/>
   <path d="M83 43L78 14Q100 11 110 32Z" fill="#ffad3f"/>
   <path d="M82 22L94 19M92 36L105 29" stroke={paper} strokeWidth="4.5"/><circle cx="77" cy="14" r="6"/>
   <path d="M78 50L104 47" strokeWidth="6"/>
   <g fill="#413544"><circle cx="106" cy="46" r="10"/><circle cx="124" cy="47" r="9"/></g>
   <path d="M103 45L106 41M121 46L124 42" stroke={paper} strokeWidth="3"/>
   <path d="M126 54L141 59 124 62Z" fill={yellow}/>
   <path d="M38 62Q26 30 43 35Q59 35 68 60L134 65Q152 43 177 61L178 95Q165 121 88 96L44 79Z" fill={tomato}/>
   <path d="M53 65L78 68M146 64L157 62" stroke="#ffb491" strokeWidth="4.6"/>
   <path d="M74 61L69 88 83 93 89 61Z" fill={paper}/>
   <path d="M57 72Q23 62 22 76Q21 84 58 81Z" fill="#ffb936"/>
   <path fill={yellow} d="M166 54C190 57 192 91 169 100Q161 79 166 54Z"/>
   <g className="mpPropeller"><path d="M183 76Q168 33 185 31Q197 30 188 76Q203 120 186 120Q172 120 183 76Z" fill="#8bd2f7"/></g>
   <circle cx="185" cy="76" r="6" fill="#ffb93e"/>
   <path d="M195 50Q205 65 200 73M199 97L203 89" strokeWidth="2" fill="none"/>
   <path d="M136 82Q141 95 130 113L102 131Q93 133 73 116L98 85Z" fill={yellow}/>
   <path d="M87 102Q97 112 115 117" stroke={tomato} strokeWidth="8"/>
   <Star x={147} y={80} s={.72}/>
  </g>
 </>
}
function Chute(){
 return <>
  <path d="M14 82L88 151M57 81L100 151M109 81V150M160 81L121 151M206 82L133 151" fill="none" strokeWidth="2.8"/>
  <path d="M14 84C15-17 202-19 206 84Q183 66 160 85Q134 64 109 85Q80 66 57 85Q34 67 14 84Z" fill={tomato}/>
  <path d="M57 85Q60 18 109 9Q94 39 109 85Q80 66 57 85ZM160 85Q162 41 113 9Q202 11 206 84Q183 66 160 85Z" fill={paper}/>
  <path d="M29 54Q34 36 57 26M37 61L38 58" fill="none" stroke="#ffc2ac" strokeWidth="5"/>
  <path d="M72 54Q86 49 92 54M139 49Q150 50 151 55" fill="none"/>
  <path d="M86 60v3m51-3v3M103 64q7 8 14 0" strokeWidth="5" fill="none"/>
  <path d="M75 66h5M144 66h5" stroke="#ff8b87" strokeWidth="6"/>
  <path d="M15 91q13 24 29 33m159-32q-4 12-14 21" fill="none" strokeWidth="2.1"/>
  <Star x={177} y={50} s={.8} r={4}/>
 </>
}
function Pigeon(){
 return <>
  <path d="M9 67L41 67M18 81L28 81M4 95L26 95" fill="none" strokeWidth="2.4"/>
  <path d="M78 82C19 70 16 86 38 94Q13 99 39 106Q27 121 78 106Z" fill="#7384a6"/>
  <path d="M135 78Q144 40 157 32Q172 28 168 47Q191 43 174 67L156 87Z" fill="#a0b3d2"/>
  <path d="M101 118L89 139M126 118L134 139M85 137L93 141M130 141L138 137" stroke="#ec953b" strokeWidth="7"/>
  <path d="M99 73C95 43 114 29 137 29C160 29 175 47 168 72Q160 134 101 128Q71 125 52 97Q85 89 99 73Z" fill="#a9c0e3"/>
  <path d="M101 107Q136 87 160 88Q142 134 97 126Q86 123 82 120Z" stroke="none" fill="#fdf9e8"/>
  <path d="M99 70Q118 90 158 83Q143 102 111 95L100 91Z" fill="#6ed7bb" strokeWidth="2.5"/>
  <path d="M111 86L97 124L88 121L101 79Z" fill="#b06533"/>
  <path d="M95 31Q113 17 115 10Q142 5 160 19L153 36L102 47Z" fill="#4271b8"/>
  <path d="M107 43Q165 24 173 38Q182 51 120 48Z" fill="#29466c"/>
  <circle cx="134" cy="26" r="7" fill={yellow} strokeWidth="2.3"/>
  <path d="M164 57Q183 57 189 67L162 72Z" fill="#ffb33c"/>
  <circle cx="144" cy="60" r="8" fill={ink}/><circle cx="147" cy="57" r="3" stroke="none"/>
  <path d="M129 72h9" stroke="#ff8c87" strokeWidth="6"/>
  <g className="mpWing">
   <path d="M102 93Q31 101 27 47Q26 34 40 44Q33 22 47 29Q48 10 71 31Q85 42 107 73" fill="#c0d3eb"/>
   <path d="M48 31L64 53M40 45L56 64M57 85Q73 79 77 67M71 91Q87 85 90 76" fill="none" strokeWidth="3"/>
  </g>
  <path d="M23 30Q21 41 25 46M15 32L15 44" fill="none" strokeWidth="2.5"/>
  <Star x={203} y={89} s={.67} r={11}/>
 </>
}
export function Courier({carrier}){
 return <Sketch box="0 0 220 155" cls="mpCourier">{carrier===0?<Plane/>:carrier===1?<Chute/>:<Pigeon/>}</Sketch>
}
export function Prank({id}){
 return <Sketch box="0 0 148 110" cls="mpPrank">
  <Star x={19} y={35} s={.7}/><Star x={131} y={23} r={17} s={.75}/>
  {id===0?<g>
   <path d="M24 89Q14 31 56 31Q49 8 92 14Q122 20 119 93Q105 78 97 97Q79 83 69 99Q55 82 40 98Z"/>
   <path d="M41 62Q51 48 58 60M88 60Q99 46 107 58" fill="none"/>
   <path d="M59 66Q73 74 89 65Q88 85 76 83Q60 85 59 66" fill="#40263c"/>
   <path d="M69 77Q85 72 85 85Q86 103 70 95Q63 90 69 77Z" fill="#ff8293"/>
   <path d="M32 70h13m54 0h10" stroke="#ff9089" strokeWidth="6"/>
  </g>:id===1?<g>
   <path fill={yellow} d="M48 62Q28 29 53 17Q88 3 95 42Q96 58 83 61Q100 69 124 50Q142 95 87 98Q25 103 28 79Q31 65 48 62Z"/>
   <path fill={tomato} d="M45 43Q20 37 17 47Q13 58 46 56Z"/><circle cx="56" cy="38" r="3" fill={ink}/>
   <path d="M59 71Q74 61 100 74Q76 96 61 81" fill="#ffb72f"/>
  </g>:<g>
   <path d="M24 79Q11 46 40 44Q61 9 95 31Q115 25 120 49Q148 72 114 82L43 85Z" fill={sky}/>
   <path d="M48 55l10 4-10 4M97 55l-10 4 10 4M67 69q6-10 11 0" fill="none"/>
   <path d="M59 88L50 103M84 89L78 99M112 87L104 101M85 9Q90 19 97 18" stroke="#4673ba" strokeWidth="5"/>
  </g>}
 </Sketch>
}
