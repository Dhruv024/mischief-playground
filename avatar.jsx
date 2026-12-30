import {clothes} from './catalog'
import React,{useState} from 'react'
import {Body} from './pet-body'
import {DoodleIcon as Icon} from './doodle-crew-footer'

const ink='#171621',cream='#fff9e8',red='#ff6748',blue='#78c5f4',sun='#ffcf44',mint='#8adab5',pink='#ff9cb9',lilac='#c3a3ff'
const paper=['#ffe58a','#ffb7aa','#afe0fa','#bceacc','#d8c6ff','#ffcdeb']
const marks=['plane','bolt','sparkle','sandwich','flame','portrait']
const slots=[
 ['Character','Bruno','Pip','Morel','Juno','Boo','Patch'],
 ['Backdrop','Butter','Peach','Sky','Mint','Lilac','Candy'],
 ['Badge','Plane','Bolt','Spark','Snack','Fire','Portrait','None'],
 ['Top','Cloud tee','Rugby','Hoodie','Denim','Sunset','Sailor'],
 ['Bottoms','Shorts','Cargo','Skirt','Track','Checks'],
 ['Shoes','Sneakers','High tops','Boots','Slippers','Bare'],
 ['Headwear','Original','Cap','Beanie','Crown','Beret'],
 ['Glasses','None','Rounds','Shades','Hearts'],
 ['Neck','None','Bow tie','Scarf','Chain'],
 ['Left wrist','None','Watch','Beads','Band'],
 ['Right wrist','None','Watch','Beads','Band'],
 ['Back','None','Wings','Cape','Satchel'],
]
const groups=[['Basics',0,1,2],['Clothes',3,4,5],['Face',6,7,8],['Extras',9,10,11]]
const defaults=[5,0,1,0,0,0,0,0,0,0,0,0]
const full=a=>defaults.map((d,i)=>Number.isInteger(a?.[i])&&a[i]>=0&&a[i]<slots[i].length-1?a[i]:d)
function Double({children}){return <>{children}<g transform="translate(200 0) scale(-1 1)">{children}</g></>}
function Hat({n,i}){
 const original=[
 <path d="M87 51Q83 33 96 44Q102 28 108 49" fill="white"/>,
 <g><path fill={red} d="M79 53L99 7L122 54Z"/><path d="M89 30L108 26M85 40L112 38"/><circle cy="8" cx="99" r="5" fill={sun}/></g>,
 null,
 <g><path d="M58 50Q63 5 102 8Q137 9 143 53" fill={cream}/><path fill={ink} d="M60 39Q99 31 140 40L142 50H58Z"/><ellipse cx="100" cy="55" rx="76" ry="10" fill={cream}/></g>,null,null]
 return <g data-slot="hat" transform={i===2&&n?"translate(21 -7) scale(.8 .75)":undefined}>{[original[i],
 <g transform="rotate(-7 100 55)"><path fill={red} d="M45 61Q46 16 100 15Q148 16 151 61Q98 52 45 61Z"/><path fill="none" d="M101 17Q81 23 77 54" strokeDasharray="4 4"/><path fill={red} d="M83 56Q143 48 176 64Q185 77 116 67Z"/><circle cx="99" cy="15" r="5" fill={ink}/></g>,
 <g><path fill={mint} d="M46 65Q42 13 101 15Q158 16 154 64Z"/><circle fill={cream} cx="100" cy="13" r="11"/><path fill={mint} d="M43 50 Q99 42 157 51L158 69Q100 62 42 69Z"/>{[55,66,77,88,99,110,121,132,143].map(x=><path key={x} d={'M'+x+' 55v8'} strokeWidth="1.8"/>)}</g>,
 <g transform="rotate(6 100 50)"><path fill={sun} d="M65 54L57 15L82 32L99 6L116 32L140 16L134 54Z"/><path d="M65 45H133"/><circle cx="99" cy="36" r="5" fill={red}/></g>,
 <g transform="rotate(-12 100 45)"><path d="M100 23l6 -13" strokeWidth="7"/><path fill={lilac} d="M46 54C-1 24 102 7 142 30Q173 45 143 55L138 62H51Z"/><path d="M51 54H143"/></g>][n]}</g>
}
function Face({v,out}){
 const i=v[0],cat=i===5,morel=i===2,juno=i===3,g=v[7]
 return <g fill="white">
 {juno&&<Double><circle cx="46" cy="92" r="12" fill="#ffddb9"/></Double>}
 {(cat||i===0)&&<Double><path d="M48 76L42 23L 80 52Z"/><path d="M52 40L58 58L67 52" fill={pink} strokeWidth="2"/></Double>}
 <path d={i===4?'M44 127V89C44 23 156 23 156 89V130L138 124Q123 148 108 132Q89 148 76 131Q64 141 44 127Z':morel?'M59 65Q46 135 68 135Q99 143 132 135Q154 135 141 65Z':'M41 100C39 23 159 23 159 100C159 153 42 152 41 100Z'} fill={out.skin||(juno?'#ffddb9':morel?cream:'white')}/>
 {juno&&<path fill="#49362c" d="M42 98Q33 43 100 43Q166 44 158 95L140 66Q120 80 98 66L78 78L79 67L61 72Z"/>}
 {morel&&<g><path fill="#ff5856" d="M23 73C35 -6 166 -5 177 73Q102 87 23 73Z"/><circle cx="57" cy="56" r="10"/><circle cx="95" cy="35" r="12"/><circle cx="136" cy="55" r="11"/></g>}
 {cat&&<><path d="M87 47l3 10m10 -11v13m10 -13 -2 10"/><Double><path d="M53 110l-24 -4m24 10 -21 6" fill="none"/></Double></>}
 {i===0&&<path d="M67 75l16 4m34 0 17 -4" fill="none"/>}
 <Double><path d="M62 109l8 1" stroke="#ff9a97" strokeWidth="6"/></Double>
 {[77,123].map(x=><g key={x}>{cat&&!g&&!out.eyes&&x===77?<><path d="M42 97L77 93L152 67" transform="rotate(-9 77 90)"/><ellipse fill={ink} cx="77" cy="94" rx="17" ry="14"/></>:<><g className="awake"><g className="blink">{[0,1,4].includes(i)&&<circle cx={x} cy="93" r="13"/>}<ellipse cx={x} cy="94" rx="6" ry="8" fill={ink}/><circle cx={x+2} cy="91" r="2.6" stroke="none"/></g></g><g className="lids"><path d={'M'+(x-8)+' 94q8 8 16 0'} fill="none"/></g></>}</g>)}
 {cat?<><path fill={ink} d="M95 106H105L100 111Z"/><path d="M88 114q7 6 12 -3q5 9 12 3" fill="none"/></>:i===1?<path fill={sun} d="M86 112L100 105L115 112L101 123Z"/>:<><path d="M89 112Q100 124 111 112" fill={i===4?ink:'none'}/>{i===0&&<path d="M101 118l5 7 3 -10Z"/>}</>}
 {out.hat?<g data-slot="hat" transform={morel?"translate(21 -7) scale(.8 .75)":undefined}>{out.hat}</g>:<Hat n={v[6]} i={i}/>}
 <g data-slot="eyes">{out.eyes||!!g&&<><path d="M91 92q9 -6 18 0" fill="none"/><Double>{g===1?<circle cx="76" cy="93" r="17" fill="#a3ecff44"/>:g===2?<><path d="M51 82H94Q92 121 60 104Z" fill={ink}/><path stroke="white" d="M66 94l6 -6"/></>:<path fill={pink} d="M76 108Q41 86 62 79Q69 77 76 84Q89 71 94 86Q95 95 76 108Z"/>}</Double></>}</g></g>
}
function cuff(n){
 return [null,<><rect x="-12" y="-5" width="24" height="10" rx="3" fill="#323646"/><circle r="8" fill={sun}/><path d="M0 -4v5h4" fill="none" strokeWidth="2"/></>,<>{[-9,-3,3,9].map((x,i)=><circle key={x} cx={x} r="4" fill={[red,sun,mint,blue][i]} strokeWidth="2"/>)}</>,<rect x="-12" y="-5" width="24" height="10" rx="3" fill={lilac}/>][n]
}
function garments(v){
 const t=v[3],b=v[4],f=v[5],shirt=[blue,cream,lilac,'#619de1',red,white][t],cloth=[ink,'#a8bb83',pink,'#515d9d',red][b],shoe=[white,red,'#b07b46',pink][f]
 return {
 top:<><path fill={shirt} d="M78 126Q59 147 61 182Q98 187 139 182Q142 149 122 126Z"/>
 {t===1&&<path d="M65 155H135M66 174H134" stroke={red} strokeWidth="7"/>}
 {t===2&&<path d="M78 179l6 -6h32l6 6M86 140v13m28 -13v13" fill="none" strokeWidth="2"/>}
 {t===3&&<><path d="M100 140V182M75 153v12l10 5 10 -5v-12Z" fill="none"/><path stroke={cream} d="M105 145v30" strokeDasharray="3 4"/></>}
 {t===4&&<path d="M65 176Q100 170 135 176" stroke={sun} strokeWidth="8"/>}
 {t===5&&<path fill={blue} d="M72 136L100 166L130 136L128 152L100 178L71 153Z"/>}
 {v[2]!==6&&<g transform={v[8]?"translate(91 155)":"translate(89 150)"}><Icon kind={marks[v[2]]} size={v[8]?18:22}/></g>}</>,
 sleeve:<><path fill={shirt} d="M-4 -9Q-19 -5 -23 14L0 24L10 6Z"/>{[1,5].includes(t)&&<path d="M-20 10L0 19" stroke={t===1?red:blue} strokeWidth="4"/>}</>,
 bottom:<><path fill={cloth} d={b===2?'M69 175H131L148 205Q100 213 52 205Z':'M65 174H135L137 206L105 207L100 198L95 207L63 206Z'}/>
 {b===1&&<Double><path d="M65 188h17v12H65Z" fill="#91a76e"/></Double>}
 {b===2&&<path d="M83 185l-6 18m39 -18 6 18" stroke="#b44563" strokeWidth="2"/>}
 {b===4&&<path d="M69 190h64m-64 8h25m12 0h26M78 185v18m10 -18v18m23 -18v18m11 -18v18" stroke="white" strokeWidth="2"/>}
 {b===3&&<path d="M69 185v18m62 -18v18" stroke="white"/>}</>,
 shoe:f===4?undefined:<><path fill={shoe} d={f===3?'M11 4Q-14 -12 -23 6L-23 15H11Z':f?'M-12 -10L11 -10L12 15H-23Q-26 2 -12 -1Z':'M-11 -2H10L12 15H-23Q-26 1 -11 -2Z'}/><path d="M-21 10H10" strokeWidth="2"/>{f===3?<path d="M-12 2v2m8 -2v2" />:<path d="M-9 0h7m-9 5h7" strokeWidth="2"/>}</>,
 leftWrist:cuff(v[9]),rightWrist:cuff(v[10]),
 neck:[null,<><path fill={red} d="M0 -3L-17 -10Q-21 0 -17 10L0 3L17 10Q21 0 17 -10Z"/><circle r="5" fill={sun}/></>,<path fill={mint} d="M-26 -6Q0 1 26 -6L24 7L30 27H18L14 9Q0 13 -26 5Z"/>,<><path d="M-21 -5Q0 22 21 -5" fill="none" stroke="#996424"/><circle cy="8" r="5" fill={sun}/></>][v[8]],
 back:[null,<Double><path fill={white} d="M65 175Q13 187 26 163Q3 154 16 142Q1 118 12 101Q23 122 68 129Z"/><path fill="none" d="M16 142l14 7m-4 14 12 1"/></Double>,<path fill={red} d="M69 129H130L173 220Q103 204 27 222Z"/>,<><rect x="43" y="126" width="114" height="68" rx="22" fill={sun}/><rect x="39" y="150" width="122" height="31" rx="12" fill={red}/></>][v[11]]
 }
}
const white='#fff'
export function Figure({value,mini=false,pose='idle',look={}}){
 const v=full(value),out=clothes(look)
 return <svg className={'figure '+pose} viewBox={mini?'18 -3 164 164':'-10 -22 220 280'} stroke={ink} fill="white" strokeWidth="3.6" strokeLinejoin="round" strokeLinecap="round" aria-hidden="true">
 {!mini&&<ellipse cx="100" cy="233" rx="60" ry="7" stroke="none" fill="#231f251f"/>}
 <Body i={0} ink={out.skin||(v[0]===3?'#ffddb9':white)} outfit={{...garments(v),...out}}><Face v={v} out={out}/></Body></svg>
}
export function Studio({settings,wardrobe,initial,save,look={}}){
 const [v,set]=useState(()=>full(initial)),[tab,choose]=useState(0),[pose,act]=useState('idle')
 const [extras,wear]=useState(look)
 const mapping=[null,null,null,'top','bottom','shoe','hat','eyes','neck','wrist',null,'back']
 function update(k,n){let next={...extras};delete next[mapping[k]];wear(next);set(v.map((x,j)=>k===j?n:x))}

 return <div className="studio">
 <div className="mirror" style={{backgroundColor:paper[v[1]]}}>
 <div className="tools"><button onClick={()=>{set(full(initial));wear(look)}}>Reset</button><button onClick={()=>{wear({});set(slots.map(s=>Math.floor(Math.random()*(s.length-1))))}}>Shuffle ↻</button></div>
 <button className="model" aria-label="Cycle animation" onClick={()=>act(pose==='idle'?'wave':pose==='wave'?'jump':'idle')}><Figure value={v} pose={pose} look={extras}/></button>
 <div className="poses">{['idle','wave','jump'].map(p=><button key={p} aria-pressed={p===pose} onClick={()=>act(p)}>{p}</button>)}</div>
 </div>
 <div className="rail"><div className="studioTabs">{groups.map(([n],j)=><button key={n} aria-pressed={j===tab} onClick={()=>choose(j)}>{n}</button>)}</div>
 {groups[tab].slice(1).map(k=><fieldset key={k}><legend>{slots[k][0]}</legend>{slots[k].slice(1).map((name,j)=><button key={name} aria-pressed={!extras[mapping[k]]&&v[k]===j} onClick={()=>update(k,j)}>{[1,3,4,5].includes(k)&&<i style={{background:({1:paper,3:[blue,cream,lilac,"#619de1",red,white],4:[ink,"#a8bb83",pink,"#515d9d",red],5:[white,red,"#b07b46",pink,"transparent"]})[k][j]}}/>}{k===2&&j<6&&<Icon kind={marks[j]} size={17}/>}{name}</button>)}</fieldset>)}</div>
 <div className="studioActions"><button className="toWard" onClick={wardrobe}>Wardrobe</button>{settings}<button className="pill dark" onClick={()=>save(v,extras)}>Save avatar</button><small>Saved on this device</small></div>
 </div>
}

