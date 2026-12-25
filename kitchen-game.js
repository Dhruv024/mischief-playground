export const ranks=['Easy','Medium','Hard','Nightmare'],rewards=[3,7,12,20]
export const names=['Bruno','Pip','Morel','Juno','Boo','Patch']
export const food=['','Bun','Lettuce','Tomato','Cheese','Patty','Pickle','Donut','Top bun','','','Berry','Lime']
export const menu=[
 ['74735','67427','47367','75747'],
 ['24362','32463','64232','43264'],
 ['54362','45263','35426','25436'],
 ['45237','63452','53426','24536'],
 ['25463','64352','35426','52643']
]
export function order(s){
 const seed=s.seq[s.index],who=1+(s.seq[0]+s.index*(s.seq[1]%2?2:3))%5
 const recipe=[1,...menu[who-1][seed%4].slice(0,s.level+2).split('').map(Number),8]
 const rush=s.start>=75000
 const limit=[22000,16500,13000,10500][s.level]-(who===3?2500:0)-(rush?1600:0)
 return {who,recipe,limit,seed,drink:11+seed%2,stealAt:2100+seed*120,bugAt:1200+seed*180}
}
export function shift(level,seq=Array.from({length:10},()=>Math.floor(Math.random()*12))){
 const s={level,seq,index:0,start:0,now:0,served:0,mad:0,combo:0,best:0,moves:[],status:'playing',rush:false}
 fresh(s);return s
}
function fresh(s){
 Object.assign(s,{stack:[],board:0,chops:0,grill:null,fire:false,drink:0,poured:0,guard:false,steal:false,bug:false,swat:false,gone:false,changed:false,said:'',until:0})
 s.order=order(s)
}
export const cookTime=1550, burnTime=s=>[6900,5550,4600,3900][s.level]
export const remaining=s=>Math.max(0,s.order.limit-(s.now-s.start))
export const ready=s=>s.grill!==null&&!s.fire&&s.now-s.grill>=cookTime
export const poured=s=>s.drink&&s.now-s.poured>=900
export function tick(s,t,effect){
 if(s.status!=='playing')return
 s.now=Math.min(90000,Math.floor(t))
 if(s.now>=90000){s.status='time';return}
 if(s.now>=75000&&!s.rush){s.rush=true;effect('rush')}
 if(s.now<s.start)return
 const {who,limit,stealAt,bugAt,seed}=s.order,age=s.now-s.start
 if(age>=limit){act(s,17,effect);return}
 if(s.grill!==null&&!s.fire&&s.now-s.grill>=burnTime(s)){s.fire=true;effect('fire')}
 if(who===5&&!s.changed&&age>=2400){s.order.drink=23-s.order.drink;s.changed=true;effect('swap')}
 s.gone=who===4&&age%6000>=3500&&age%6000<4700
 if(!s.swat&&age>=bugAt&&(s.index===2||s.index===6||seed===11))s.bug=true
 if(!s.guard&&(s.index===1||s.index===5||seed===10)&&age>=stealAt){
  s.steal=true
  if(age>=stealAt+1850)act(s,16,effect)
 }
}
export function act(s,id,fx=()=>{}){
 if(s.status!=='playing'||s.now<s.start)return
 const say=(v,ms=1450)=>{s.said=v;s.until=s.now+ms}
 if(id===18){s.bug=false;s.swat=true;fx('swat');say('Kitchen inspector evicted!');return}
 if(s.fire&&id!==10&&id!==17&&id!==16&&id!==15){say('Tap the flames to put them out!');return}
 const push=x=>{s.stack.push(x);fx('pick')}
 if(id===2||id===3){
  s.board=id;s.chops=0;fx('pick');say('Tap the board twice to chop.')
 }else if(id===9){
  if(!s.board)return say('Pick tomato or lettuce first.')
  s.chops++;fx('chop')
  if(s.chops===2){s.stack.push(s.board);s.board=0;s.chops=0;s.until=0}
 }else if(id===5){
  if(s.grill!==null)return say('The grill is busy!')
  s.grill=s.now;fx('sizzle')
 }else if(id===10){
  if(s.fire){s.fire=false;s.grill=null;fx('pour');say('Phew. Try a fresh patty.')}
  else if(!ready(s))return say(s.grill===null?'Start with a patty.':'Still pink inside!')
  else {s.grill=null;s.stack.push(5);fx('flip')}
 }else if([1,4,6,7,8].includes(id))push(id)
 else if(id===11||id===12){s.drink=id;s.poured=s.now;fx('pour')}
 else if(id===14){
  if(!s.stack.length&&!s.board)return
  if(s.board){s.board=0;s.chops=0}else s.stack.pop()
  fx('pick')
 }else if(id===15||id===16){
  if(!s.steal)return
  s.guard=true;s.steal=false
  if(id===16&&s.stack.length){s.stolen=s.stack.pop();s.biteAt=s.now;fx('bite');say('Bruno ate the top layer!')}
  else{fx('pick');say('Paws off, Bruno!')}
 }else if(id===13||id===17){
  if(id===13&&s.gone)return say('Boo will be right back!')
  if(id===13&&s.drink&&!poured(s))return say('Still pouring…')
  const ok=id===13&&s.stack.join()===s.order.recipe.join()&&s.drink===s.order.drink
  if(ok){s.served++;s.combo++;s.best=Math.max(s.best,s.combo)}
  else{s.mad++;s.combo=0}
  s.result=ok?'yum':id===17?'late':'toss';s.resultAt=s.now
  fx(s.result)
  if(s.mad>=3)s.status='fired'
  else if(s.served===8)s.status='won'
  else{s.index++;s.start=s.now+620;fresh(s)}
 }else return
 if(s.stack.length>9)s.stack.shift()
 s.moves.push([s.now,id])
}
