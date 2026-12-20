import {hasSound} from './sound'
import React,{useEffect} from 'react'
import {recordInk} from './economy'
import {store} from './store'
import {ownedStickers, total} from './stickers'

function AlbumBonus({world, bag, change}) {
 const [message, say] = React.useState('')
 if (bag.length + ownedStickers(world).length !== total) return null
 if (world.albumReceipt) return <strong className="bonusSeal">✓ 200 Ink claimed</strong>

 function claim() {
  const saved = store.get('island', world)
  if (saved.albumReceipt || saved.ink !== world.ink) {
   say('Your save changed. Reload to see your balance.')
   return
  }
  const patch = {ink:saved.ink + 200, albumReceipt:'local', ...recordInk(saved, 200, 4, 'Full sticker album')}
  store.save('island', {...saved, ...patch})
  change(patch)
 }
 return <div className="bonusClaim">
  <button className="pill dark" onClick={claim}>Collect 200 Ink</button>
  <small role="status">{message || 'Once for this browser save.'}</small>
 </div>
}

const colors=['#ff7662','#ffdb51','#70d3ff','#85e5ad','#ff93be','#b7a0ff']
const letters={
 C:'M33 6C-5 -12 -6 70 34 52',
 O:'M18 1C-5 0 -6 59 17 58C42 58 41 2 18 1Z',
 N:'M1 58V1L35 57V0',
 G:'M33 5C-3 -14 -10 64 23 58Q38 57 36 31H22',
 R:'M1 58V2C44 -6 42 32 2 30M15 30L35 58',
 A:'M-1 58L17 1H20L38 58M6 41L31 40',
 T:'M0 2L36 1M18 4L19 58',
 U:'M1 1C0 27 -4 58 18 58S35 27 35 0',
 L:'M2 0V57L33 56',
 I:'M18 1V57',
 S:'M32 5C7 -10 -12 21 17 28C54 37 27 70 1 52'
}
function fanfare(){
 if(!hasSound()||!window.AudioContext)return
 const ctx=new AudioContext()
 const play=(at,hz,duration,volume)=>{
  const osc=ctx.createOscillator(),gain=ctx.createGain()
  osc.frequency.setValueAtTime(hz*.88,at)
  osc.frequency.exponentialRampToValueAtTime(hz,at+.028)
  gain.gain.setValueAtTime(0,at)
  gain.gain.linearRampToValueAtTime(volume,at+.013)
  gain.gain.exponentialRampToValueAtTime(.0001,at+duration)
  osc.connect(gain).connect(ctx.destination);osc.start(at);osc.stop(at+duration)
 }
 const t=ctx.currentTime+.06
 ;[523,659,784,659,587,740,880,740,659,784,988,784,880,988,1047].forEach((n,i)=>play(t+i*.087,n,.23,.055))
 ;[523,659,784,1047,1568].forEach((n,i)=>play(t+1.42+i*.045,n,.98,.043))
 const end=setTimeout(()=>ctx.close(),3000)
 return ()=>{clearTimeout(end);if(ctx.state!=='closed')ctx.close()}
}
export function Celebration(props){
 useEffect(()=>{try{return fanfare()}catch{}},[])
 return <>
 <div className="paperShower" aria-hidden="true">{Array.from({length:100},(_,i)=>
 <i key={i} style={{left:(i*47%101)+'%',background:colors[i%6],'--wind':((i%9)-4)*2+'vw',animationDuration:(2.3+i%11*.19)+'s',animationDelay:(i%17*.1)+'s'}}/>)}</div>
 <div className="finalAlbum">
 <div className="fullSet">✦　34 / 34 stickers　✦</div>
 <svg viewBox="0 0 910 195" className="letterPrize" role="img" aria-label="Congratulations">
 {Array.from('CONGRATULATIONS',(letter,i)=>{
 const x=35+i*59+(i===11?-16:i>11?-32:0),y=43+(i-7)**2*.84+(i%2)*4
 return <g key={i} transform={'translate('+x+' '+y+') rotate('+((i-7)*2+(i%2?3:-3))+' 18 28)'}>
 <g className="popLetter" style={{animationDelay:i*.087+'s'}} fill="none" strokeLinecap="round" strokeLinejoin="round">
 {[['#151222',31,6],['white',29,0],['#191422',22,0],[colors[i%6],14,0]].map(([c,w,dy],j)=><path key={j} d={letters[letter]} transform={'translate(0 '+dy+')'} stroke={c} strokeWidth={w}/>)}
 </g></g>})}
 </svg>
 <div className="prizeAction"><AlbumBonus {...props}/></div>
 </div></>
}
