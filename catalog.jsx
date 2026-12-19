import React from 'react'
const K='#191721',W='#fffaf0',Y='#ffda48',R='#ff6156'
const palettes=[['#ff785c',W],['#9dd9ff','#384993'],['#ffc837','#402e29'],['#65d4ae','#fff5b0'],['#ff9ec6','#be376c'],['#b69afa','#5a399a'],['#255a84','#75edec'],['#97ce62','#24533a'],['#272640','#c4baff'],['#ffad4d','#e84736'],['#f8f3df','#58a5e1'],['#553c80','#ffdb4a']]
export const tiers=['Common','Uncommon','Rare','Epic','Legendary','Mythic']
export const categories=['Headwear','Tops','Bottoms','Shoes','Glasses','Neckwear','Wristwear','Back','Effects','Body ink']
const slots=['hat','top','bottom','shoe','eyes','neck','wrist','back','aura','ink']
const labels=[
'Tomato cap|Cloud beanie|Honey bucket|Mint visor|Berry bow|Plum beret|Deep diver|Frog hat|Lunar horns|Flame crown|Paper sailor|Wizard hat',
'Ketchup tee|Blue varsity|Bumble rugby|Mint hoodie|Candy cardigan|Lavender knit|Tide jacket|Forest scout|Midnight jersey|Lava racer|Cloud sailor|Cosmic robe',
'Chilli shorts|Pocket denim|Honey checks|Mint pleats|Berry tutu|Plum gym shorts|Ocean cargos|Leaf skirt|Midnight tracks|Sunset stripes|Paper culottes|Stardust flares',
'Tomato kicks|Ice skates|Honey boots|Mint runners|Bunny slippers|Plum high tops|Reef sandals|Frog wellies|Moon boots|Rocket shoes|Cloud trainers|Star slippers',
'Cherry specs|Ice goggles|Bee shades|Mint squares|Candy hearts|Lilac cat eye|Wave visor|Forest rounds|Night pixels|Flare frames|Cloud specs|Star lenses',
'Cherry kerchief|Blue bow|Honey pendant|Mint scarf|Rose choker|Plum ribbon|Tide collar|Leaf charm|Moon chain|Sunset tie|Sailor knot|Star medallion',
'Coral band|Ice watch|Honey beads|Mint cuff|Candy braid|Plum timepiece|Wave tracker|Leaf bracelet|Lunar watch|Fire wraps|Cloud pearls|Galaxy dial',
'Lunch pack|Sky wings|Bee wings|Mint satchel|Heart balloons|Fairy wings|Scuba tanks|Leaf cape|Bat wings|Hero cape|Angel wings|Astral cloak',
'Confetti|Snow flurry|Golden sparks|Mint bubbles|Love notes|Magic dust|Raindrops|Spring leaves|Crescent orbit|Fireflies|Cloud puffs|Star parade',
'Cherry ink|Ocean ink']
const names=labels.map(x=>x.split('|'))
const base=[5,16,31,61,101,181]
export const catalog=Array.from({length:12},(_,n)=>names.flatMap((row,k)=>{
 if(!row[n])return []
 const rank=k===9?0:[0,0,1,1,2,2,2,3,3,4,4,5][n]
 return [{id:k+'-'+n,k,n,name:row[n],slot:slots[k],rank,price:k===9?12:base[rank]+(k*3+n)%[11,15,29,39,75,110][rank]}]
})).flat()
for(const [j,[name,k,price]] of [['Party hat',0,5],['Sun specs',4,8],['Bow tie',5,10],['Crown',0,15]].entries())catalog.push({id:'classic'+j,k,n:12+j,name,slot:slots[k],rank:0,price})
export const starters=['Newsboy cap','Sketch tee','Cuffed shorts','Canvas shoes','Ink frames','Loop scarf','Twine band','Day pack'].map((name,k)=>({id:'free-'+k,k,n:[0,0,0,0,0,3,0,0][k],name,slot:slots[k],rank:6}))
export const index=Object.fromEntries([...catalog,...starters].map(x=>[x.id,x]))
const old=['classic0','classic1','classic2','classic3','9-0','9-1']
export function initShop(w){
 if(!Array.isArray(w.closet)){
  w.closet=w.owned.map(i=>old[i]).filter(Boolean)
  w.petLook=Object.fromEntries(w.gear.map(i=>index[old[i]]).filter(Boolean).map(it=>[it.slot,it.id]))
  w.avatarLook={}
 }
 w.closet=[...new Set(w.closet.filter(id=>typeof id==="string"&&Object.hasOwn(index,id)))]
 const clean=look=>Object.fromEntries(Object.entries(look||{}).filter(([k,v])=>(w.closet.includes(v)||starters.some(x=>x.id===v))&&index[v].slot===k))
 for(const key of ["avatarLook","petLook"])w[key]=clean(w[key])
 const favourites={}
 for(const key of ["avatar","pet"]){
  const arr=w.favourites?.[key]
  favourites[key]=Array.isArray(arr)?arr.filter(f=>f&&typeof f.name==="string"&&Number.isFinite(f.id)&&(key==="pet"||Array.isArray(f.base))).map(f=>({id:f.id,name:f.name,base:key==="pet"?null:f.base,look:clean(f.look)})):[]
 }
 w.favourites=favourites
}
const star='M0 -10L3 -3L10 -3L5 2L7 10L0 6L-7 10L-5 2L-10 -3L-3 -3Z'
const heart='M0 9Q-17 -3 -8 -8Q-3 -10 0 -5Q6 -13 10 -6Q13 0 0 9Z'
const leaf='M-7 9Q-11 -6 8 -10Q12 8 -7 9L3 -3'
const gem='M-9 -3L-5 -8H5L9 -3L0 9Z'
function Pair({children}){return <>{children}<g transform="translate(200 0) scale(-1 1)">{children}</g></>}
function Motif({n,x=0,y=0,size=1}){
 return <g transform={'translate('+x+' '+y+') scale('+size+')'} fill={[W,W,Y,'#bfffee',R,W,'#67edff','#ade866','#fff8c7',Y,W,Y][n%12]} strokeWidth="2.2">
 {n===1||n===10?<path d="M-8 5Q-14 0 -7 -4Q-1 -14 5 -5Q16 -3 9 5Z"/>:n===8?<path d="M4 -9A10 10 0 1 0 9 5Q-4 5 4 -9Z"/>:<path d={[heart,star,gem,star,heart,gem,gem,leaf,star,star,star,star][n%12]}/>}
 </g>
}
function Draw({it}){
 const {n,k}=it,[a,b]=it.rank===6?[W,K]:palettes[n]||[Y,R]
 if(it.rank===6)return <g fill={W}>
 {[
 <><path d="M41 59Q20 34 74 22Q143 3 157 50L144 61Z"/><path fill={K} d="M47 52Q110 44 153 53L174 68L41 60Z"/><path fill="none" d="M83 20Q103 32 98 49" strokeDasharray="4 5"/></>,
 <><path d="M77 128Q60 146 61 182Q100 188 139 182Q140 144 123 128Z"/><path d="M65 156h70M64 166h72M64 176h72" strokeWidth="4"/></>,
 <><path fill="#8eaac3" d="M65 175H135L137 206H105L100 198L95 206H63Z"/><path d="M64 199H93V206H64ZM106 199H136V206H106Z"/></>,
 <><path d="M-10 -6H11V15H-23Q-26 0 -10 -1Z"/><path fill={K} d="M-20 6H10V10H-22Z"/><path d="M-8 -1h8"/></>,
 <><path d="M90 92Q100 83 110 92" fill="none"/><Pair><ellipse cx="75" cy="94" rx="19" ry="14" strokeWidth="5" fill="#ace0ff66"/></Pair></>,
 <><path fill="#ffb876" d="M-23 -5Q0 1 24 -6L25 7L12 9L7 26H-5L-2 10L-24 7Z"/><path d="M-3 16H10M-4 21H9"/></>,
 <><rect x="-12" y="-4" width="24" height="8" rx="4" fill="#f4c184"/><path d="M-7 4l4 -8M0 4l4 -8" strokeWidth="2"/></>,
 <><rect x="41" y="121" width="118" height="76" rx="23" fill="#b3cab5"/><Pair><rect x="36" y="150" width="25" height="37" rx="6"/><path d="M36 161H60"/></Pair></>
 ][k]}</g>
 if(k===0)return <g fill={a}>
 {[
 <><path d="M43 61Q50 13 96 17Q143 13 155 61Z"/><path fill={b} d="M88 58Q144 52 178 71Q151 82 88 58Z"/><circle cx="97" cy="17" r="5"/></>,
 <><path d="M45 63Q55 13 100 18Q147 16 155 63Z"/><circle cx="100" cy="14" r="11" fill={W}/><rect x="42" y="49" width="116" height="20" rx="6" fill={b}/></>,
 <><path d="M52 54L65 17Q100 10 135 17L148 54Z"/><path d="M54 44H146L169 68Q111 58 31 68Z"/><path d="M55 42H145" strokeWidth="9"/></>,
 <><path d="M45 56Q100 37 155 56L158 70Q100 53 42 70Z"/><path d="M57 63Q100 49 152 65Q99 87 57 63Z" fill={b}/></>,
 <><path d="M98 35Q57 -5 49 22L47 50 Q47 72 99 45Q158 72 153 47L151 22Q144 -5 98 35Z"/><circle cx="100" cy="39" r="13" fill={b}/></>,
 <path d="M48 52Q17 23 90 16Q150 6 155 26Q166 43 143 52L59 65Z"/>,
 <><path d="M40 68Q42 8 101 11Q159 10 160 68Z"/><rect x="61" y="37" width="78" height="26" rx="12" fill={b}/><path d="M75 54l12 -11m2 11 12 -11" stroke={W}/></>,
 <><path d="M44 62Q47 23 99 22Q156 24 156 62Z"/><Pair><circle cx="70" cy="26" r="18" fill={W}/><circle cx="72" cy="26" r="7" fill={K}/></Pair><path d="M91 43Q100 54 109 43" fill="none"/></>,
 <Pair><path d="M75 57Q28 62 37 7Q47 34 83 30Z"/><path d="M46 24L39 38M60 30L50 50" stroke={b}/></Pair>,
 <path d="M58 57L46 16L77 35L89 5L108 34L138 7L135 36L157 22L143 57Z"/>,
 <><path d="M35 62L96 10L166 62Z"/><path d="M35 48H165L152 68H48Z" fill={b}/></>,
 <><path d="M49 57Q81 -4 127 6L145 20L117 19L146 56Z"/><ellipse cx="100" cy="58" rx="78" ry="10"/><circle cx="146" cy="21" r="7" fill={Y}/></>,
 <><path d="M76 52L100 5L122 53Z"/><path d="M92 29l15 -3M85 43l28 -4" stroke={R} strokeWidth="6"/><circle fill={R} cx="100" cy="7" r="6"/></>,
 null,null,<path d="M74 54L63 20L85 34L99 8L114 34L137 19L127 55Z"/>
 ][n]}
 {[0,1,2,5,9,11,15].includes(n)&&<Motif n={n} x={99} y={n===1?58:39} size={.84}/>}
 </g>
 if(k===1)return <g fill={a}>
 <path d="M77 127Q60 146 61 182Q100 188 139 182Q140 144 123 127Z"/>
 {n===2||n===6?<path d="M65 154H135M64 171H136" stroke={b} strokeWidth="8"/>:
 n===1||n===4||n===9?<><path fill={b} d="M77 130L100 155L123 130L113 183H87Z"/><path d="M100 154v29M72 167l9 4M128 167l-9 4"/></>:
 n===3||n===5?<><path d="M78 178l6 -10h32l6 10Z" fill={b}/><path d="M85 140v14m30 -14v14"/></>:
 n===7||n===10?<path fill={b} d="M75 134L100 156L125 134V148L100 171L75 148Z"/>:
 n===8?<text x="100" y="173" textAnchor="middle" fontSize="26" fontWeight="900" fill={W} stroke="none">07</text>:<Motif n={n} x={100} y={162} size={1.25}/>}
 <path strokeWidth="1.6" d="M69 178Q100 183 131 178" strokeDasharray="3 3" fill="none"/></g>
 if(k===2)return <g fill={a}>
 <path d={[3,4,7].includes(n)?'M69 175H131L146 204Q107 214 54 204Z':n>=10?'M65 175H135L142 208H104L100 198L96 208H58Z':'M65 175H135L137 206L104 208L100 198L96 208L63 206Z'}/>
 <g stroke={b} strokeWidth="3">{[
 <path d="M68 200h23m18 0h23"/>,<Pair><path fill={b} d="M67 188H84V199H67Z"/></Pair>,
 <path d="M68 189h64m-63 9h24m14 0h24M78 185v19m10 -19v19m24 -19v19m10 -19v19"/>,
 <path d="M81 186l-5 17m15 -17 -2 18m24 -18 2 18m7 -18 5 17"/>,
 <path d="M60 198Q70 205 80 198Q90 205 100 198Q110 205 120 198Q130 205 140 198" fill="none"/>,
 <path d="M66 184V201H92M134 184V201H108" fill="none"/>,
 <Pair><rect x="61" y="190" width="20" height="12" fill={b} rx="2"/></Pair>,
 <Motif n={n} x={100} y={196}/>,<Pair><path d="M70 185v19m6 -19v19"/></Pair>,<path d="M66 190h68m-68 7h68"/>,
 <Pair><path d="M65 190l19 16M77 188l17 13"/></Pair>,<Pair><Motif n={n} x={76} y={196} size={.8}/></Pair>][n]}</g></g>
 if(k===3)return <g fill={a}>
 <path d={n===4||n===6||n===11?'M11 1Q-18 -11 -23 7V15H11Z':n%3===0?'M-10 -3H11V15H-23Q-24 0 -10 -3Z':'M-12 -11H11V15H-23Q-25 2 -12 -1Z'}/>
 <path d="M-21 10H10" stroke={b} strokeWidth="4"/>
 {n===4?<><ellipse cx="-16" cy="-5" rx="4" ry="8"/><ellipse cx="-8" cy="-6" rx="4" ry="8"/></>:n===9?<path d="M-22 4L-32 -4L-31 5L-36 8L-22 10Z" fill={b}/>:n===7?<PairShoe/>:n===6?<path d="M-13 0L-5 10M-5 0L2 10" stroke={b}/>:n%2?<Motif x={-2} y={2} size={.62} n={n}/>:<path d="M-9 0H0m-12 5h10" strokeWidth="2"/>}
 {n===1&&<path d="M-20 15q0 5 7 5H9" fill="none"/>}</g>
 if(k===4)return <g fill={n===13?K:a} transform="translate(0 1)">{n===6?<rect x="42" y="78" width="116" height="28" rx="12"/>:<><path d="M89 92q11 -8 22 0" fill="none"/><Pair>
 {n===4||n===11?<g transform="translate(76 93) scale(1.8)"><path fill={n===11?Y:a} d={n===4?heart:star} strokeWidth="2"/></g>:n===5||n===13?<path d="M49 79L94 85Q92 117 61 104Z"/>:n===8?<path d="M51 80H95V99H87V106H63V101H56V94H51Z"/>:n%2?<rect x="56" y="78" width="38" height="29" rx={n===1?12:4} fill={a+'99'}/>:<circle cx="76" cy="93" r="17" fill={a+'99'} strokeWidth={n===2?6:4}/>}
 </Pair></>}<Pair><path d="M67 91l6 -6" stroke={W}/></Pair></g>
 if(k===5)return <g fill={n===14?R:a}>
 {n===1||n===14?<><path d="M0 -3L-18 -10Q-22 1 -17 11L0 3L18 11Q22 1 18 -10Z"/><circle fill={Y} r="5"/></>:n===0||n===10?<path d="M-26 -4H26L1 20Z"/>:n===9?<path d="M-9 -3H9L4 5L9 24L0 31L-9 24L-4 5Z"/>:n===3||n===5?<path d="M-25 -6H25V6L31 28L18 30L13 8H-25Z"/>:<><path d="M-24 -4Q0 24 24 -4" fill="none" stroke={K} strokeWidth="5"/><path d="M-24 -4Q0 24 24 -4" fill="none" stroke={a} strokeWidth="2"/><Motif x={0} y={11} n={n}/></>}
 </g>
 if(k===6)return <g fill={a}>{n===2||n===4||n===10?[-10,-3,4,11].map((x,j)=><circle key={j} cx={x} cy={n===4?j%2*4-2:0} r={5} fill={j%2?b:a} strokeWidth="2"/>):<><rect x="-12" y="-6" width="24" height="12" rx="3"/>{n===0||n===9?<path d="M-9 0H9" stroke={b}/>:n===6||n===3?<rect x="-7" y="-8" width="14" height="16" rx="4" fill={b}/>:<><circle r="9" fill={b}/>{n===7||n===11?<Motif n={n} size={.65}/>:<path d="M0 -5v6l4 2" fill="none" stroke={W} strokeWidth="2"/>}</>}</>}</g>
 if(k===7)return <g fill={a}>{n===0||n===3||n===6?<><rect x="42" y="119" width="116" height="77" rx="23"/><rect x="36" y="148" width="128" height="35" rx="12" fill={b}/><path d="M43 159H157"/></>:n===4?<Pair><path d="M50 160L29 107" /><Motif n={4} x={29} y={89} size={1.9}/></Pair>:n===7||n===9||n===11?<><path d="M73 122H127L175 222Q100 205 25 222Z"/><Pair><Motif n={n} x={47} y={201}/></Pair></>:<Pair><path d={n===8?'M61 137L7 95L18 180Q25 151 63 188Z':n===2||n===5?'M63 147C-4 177 -5 60 63 142C12 132 9 207 63 162Z':'M65 175Q13 187 26 163Q3 154 16 142Q1 118 12 101Q23 122 68 129Z'}/><path d="M28 136l20 12m-15 10 11 -1" stroke={b}/></Pair>}</g>
 if(k===8)return <g className="shopMagic">{[[21,74],[173,35],[180,148],[21,203],[160,214]].map(([x,y],j)=><g key={j} transform={'translate('+x+' '+y+')'}><g style={{animationDelay:-j*.54+'s'}}>{{0:<rect x="-4" y="-8" width="8" height="16" fill={[R,Y,a,b,'#78cdff'][j]} transform={'rotate('+j*35+')'}/>,1:<path d="M0 -10V10M-9 -5L9 5M-9 5L9 -5" stroke="#509bd1"/>,2:<Motif n={11}/>,3:<circle r="9" fill={a+'88'}/>,5:<path d="M0 -12L3 -3L10 0L3 3L0 12L-3 3L-10 0L-3 -3Z" fill={a}/>,6:<path d="M0 -10Q-16 9 0 9Q16 9 0 -10" fill={b}/>,9:<circle r="6" fill={Y} stroke="#e47830"/>}[n]||<Motif n={n} size={.92}/>}</g></g>)}</g>
 return <path fill={n?'#83d4ff':'#ff9ca5'} d="M100 36Q94 53 69 87C28 167 168 167 131 87Z"/>
}
function PairShoe(){return <><circle r="4" cx="-7" cy="-9" fill="white"/><circle r="4" cx="6" cy="-9" fill="white"/></>}


function Sleeve({it}){
 const [a,b]=it.rank===6?[W,K]:palettes[it.n]
 return <><path fill={a} d="M-4 -9Q-19 -5 -23 14L0 24L10 6Z"/><path stroke={b} d="M-19 11L0 19" strokeWidth="4"/></>
}
export function clothes(look={}){
 const out={}
 for(const [slot,id] of Object.entries(look)){
  const it=index[id]
  if(!it||it.slot!==slot)continue
  const piece=<Draw it={it}/>
  if(slot==='ink')out.skin=it.n?'#83d4ff':'#ff9ca5'
  else if(slot==='wrist')out.leftWrist=piece
  else out[slot]=piece
  if(slot==='top')out.sleeve=<Sleeve it={it}/>
 }
 return out
}
export function Sample({it}){
 const views=['12 -8 176 94','32 114 136 84','38 151 124 81','-45 -23 90 56','32 52 136 80','-48 -18 96 59','-24 -15 48 30','-8 60 216 176','-43 -12 286 300','-12 17 224 144']
 return <svg className="merch" viewBox={views[it.k]} stroke={K} fill={W} strokeWidth={it.k===6?2.3:3.4} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
 {it.k===1&&<Pair><g transform="translate(68 144)"><Sleeve it={it}/></g></Pair>}
 {it.k===3?<><g transform="translate(-14 1)"><Draw it={it}/></g><g transform="translate(15 1) scale(-1 1)"><Draw it={it}/></g></>:it.k===8?<><circle cx="100" cy="132" r="50" fill={palettes[it.n][0]}/><Draw it={it}/><g transform="translate(100 132) scale(3)"><Motif n={it.n}/></g></>:<Draw it={it}/>}</svg>
}

