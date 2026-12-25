import {species,formula,recipe,seeds,liquids,danger} from './garden-game.js'

export const modes=['Survival','Mutation Lab','Garden Defence']
export const supplies=[
 ['Golden can',15,'Water grows plants twice as fast.','can'],
 ['Sprinklers',26,'Water unattended seeds after 5s.','spray'],
 ['Scarecrow',32,'Chase away every other bug.','crow'],
 ['Picket fence',40,'Block one hit every 25s.','fence'],
 ['Auto picker',52,'Collect idle plants after 28s.','picker'],
 ['Extra land',65,'Unlock five more plots.','land']
]
export const storms=[
 ['Tornado','Tap the twister 4 times before it shuffles your garden!',4,'twister'],
 ['Cloudburst','Tap the blue clouds to stop the downpour!',4,'rain'],
 ['Snail invasion','Tap the snails before they eat your plants!',5,'snail'],
 ['Meteor shower','Tap the glowing targets to deflect the rocks!',3,'meteor'],
 ['Alien visitors','Tap the UFO 5 times to save your rarest plant!',5,'ufo'],
 ['Heatwave','Tap the hot plots to cool them with water!',5,'heat']
]
export const enemies=['Nibble snail','Compost critter','Hungry Sunflower','Tunnel King','Queen Slime','Midnight Muncher']
export const pairs=[]
for(let a=0;a<6;a++)for(let b=a;b<6;b++)pairs.push([a,b])
const mixNames=['Water','Milk','Fizz','Toxic','Lava','Rainbow','Ocean','Moon','Rocket','Ghost','Sun','Prism']
const hybrids=['Double cap','Berry bonnet','Spiky mushroom','Petal cap','Lantern cap','Imp shroom','Twin berry','Bramble cow','Daisy shake','Berry volcano','Berry bat','Spine twins','Needle bloom','Prickle pie','Desert goblin','Petal trap','Harvest beast','Garden gobbler','Twin gourd','Bat lantern','Double trouble']
export const count=72+pairs.length*12
export const cross=id=>({pair:Math.floor((id-72)/12),v:(id-72)%12})
export function fusion(a,b){
 const x=recipe(a),y=recipe(b)
 const pair=pairs.findIndex(([i,j])=>i===Math.min(x.seed,y.seed)&&j===Math.max(x.seed,y.seed))
 const v=(x.liquid+y.liquid)%6+((a>=36||b>=36)?6:0)
 return 72+pair*12+(pair===20&&v===0&&(a!==33||b!==33)?3:v)
}
const specials=[[0,12,'Spiky mushroom'],[6,28,'Strawberry volcano'],[13,11,'Flying cow'],[21,0,'Giant plant monster'],[33,33,'Midnight Muncher']]
export const secret=fusion(33,33)
export function nameOf(id){
 if(id<72)return species[id]
 const {pair,v}=cross(id)
 return specials.find(([a,b])=>fusion(a,b)===id)?.[2]||mixNames[v]+' '+hybrids[pair].toLowerCase()
}
export function parentIds(id){
 const special=specials.find(([a,b])=>fusion(a,b)===id)
 if(special)return special.slice(0,2)
 const {pair,v}=cross(id),[a,b]=pairs[pair]
 return [a*6+(v>=6?36:0),b*6+v%6]
}
export const how=id=>id<72?formula(id):parentIds(id).map(nameOf).join(' + ')
const blank=()=>({stage:0,id:-1,seed:-1})
const pick=a=>a[Math.floor(Math.random()*a.length)]
const shuffle=a=>{const out=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[out[i],out[j]]=[out[j],out[i]]}return out}
export const active=(g,test)=>g.plots.map((p,i)=>test(p,i)?i:-1).filter(i=>i!==-1)
export const ready=p=>p.stage===4
const near=(g,i)=>[i-5,i+5,i%5?i-1:-1,i%5<4?i+1:-1].filter(x=>g.plots[x])
const bud=(id,t)=>({stage:4,seed:id<72?recipe(id).seed:-1,id,born:t,thirst:t+225,trait:t+85+Math.floor(Math.random()*55)})
export function create(mode,record={}){
 const owned=record.gear||[]
 const g={mode,t:0,plots:Array.from({length:owned.includes(5)?25:20},blank),gear:owned,
  lives:5,score:0,wave:0,kills:0,enemy:null,enemyAt:mode===2?65:mode===0?280:Infinity,enemyBack:null,
  seed:0,tool:0,selected:-1,morel:10,swallowed:-1,petAt:65,bugAt:185,bugs:0,spores:0,vines:0,giant:0,
  shield:0,disaster:null,weather:shuffle([0,1,2,3,4,5]),minute:0,escaped:null,
  fx:[],events:[],uid:0,message:'',until:0,end:null,subject:null,knock:0,found:[],held:0,job:0,paid:0}
 for(const i of [6,7,8,11,12,13])g.plots[i].stage=1
 if(mode!==1){g.plots[6]=bud(0,0);g.plots[8]=bud(12,0)}
 return g
}
const emit=(g,k,id)=>g.events.push([k,id])
function fx(g,k,from,to=from,id=-1,life=8){
 g.fx.push({k,from,to,id,start:g.t,life,key:g.uid++})
}
function say(g,s,k='select',duration=34){
 g.message=s;g.until=g.t+duration
 if(k)emit(g,k)
}
function collect(g,amount){
 g.score+=amount;emit(g,'coins',amount)
}
function log(g,id){
 if(g.found.includes(id))return
 g.found.push(id);emit(g,'record',id)
}
function finish(g,outcome){
 if(g.end)return
 g.end=outcome;emit(g,outcome)
}
function hurt(g,reason){
 if(g.end||g.mode===1)return
 if(g.gear.includes(3)&&g.shield<=g.t){g.shield=g.t+250;say(g,'The fence blocked that hit!','swat');return}
 g.lives--;g.hit=g.t+5
 say(g,reason,'oops')
 if(g.lives<=0)finish(g,'lost')
}
function clear(g,i){
 const p=g.plots[i]
 if(g.swallowed===i){g.swallowed=-1;g.morel=i;fx(g,'heart',i)}
 if(g.selected===i)g.selected=-1
 if(g.escaped?.i===i)g.escaped=null
 g.plots[i]={...blank(),stage:1}
 return p
}
function lose(g,i,msg){
 const p=clear(g,i);fx(g,'dust',i,i,p.id)
 if(g.mode===1)say(g,msg,'oops')
 else hurt(g,msg)
}
function grow(g,i,l){
 const p=g.plots[i]
 if(p.stage===3){
  if(p.id%6!==l){say(g,'Use the same drink twice.','oops');return}
  if(p.id>=36){clear(g,i);fx(g,'poof',i);g.spores=g.t+18;say(g,'Three sips. One big pop!','boom');return}
 }
 p.id=p.seed*6+l+(p.stage===3?36:0);p.stage=3;p.born=g.t
 p.due=g.t+((l===0&&g.gear.includes(0))?18:36)+(p.id>=36?10:0)
 p.sleep=false
 fx(g,'pour',i,i,l)
 say(g,p.id>=36?'A rare sprout! No more drinks.':'Another sip of the same drink makes a rare.',p.id>=36?'rare':'pour',22)
}
function harvest(g,i){
 const p=clear(g,i),n=p.id>=72?6:p.id>=36?4:2
 log(g,p.id);collect(g,n);fx(g,'coin',i,i,n)
 say(g,nameOf(p.id)+' picked! +'+n+' coins','pick',19)
}
function spawn(g,secretBoss=false){
 if(secretBoss){
  g.enemyBack=g.enemy
 }else g.wave++
 const boss=secretBoss||g.wave%3===0
 const type=secretBoss?5:boss?2+((g.wave/3-1)%3):(g.wave-1)%2
 const hp=secretBoss?38:boss?12+2*g.wave:4+g.wave
 g.enemy={type,hp,max:hp,boss,attack:g.t+(boss?85:110),warn:-1,spawn:g.t}
 say(g,enemies[type]+'! '+(boss?'Throw a Mushroom + Cola!':'Drag a grown plant onto it.'),boss?'boss':'pest',50)
}
function damage(g,i,n,thrown){
 const e=g.enemy,p=g.plots[i]
 if(!e)return
 fx(g,thrown?'throw':'shot',i,-1,p.id,thrown?7:5)
 if(thrown)clear(g,i)
 e.hp=Math.max(0,e.hp-n);e.hit=g.t+6
 emit(g,thrown?'throw':'shot')
 if(e.hp>0)return
 const reward=e.type===5?28:e.boss?16:5
 fx(g,'defeat',-1,-1,e.type,14);collect(g,reward)
 if(e.type===5){
  g.enemy=g.enemyBack;g.enemyBack=null
  if(g.enemy){g.enemy.attack=g.t+95;g.enemy.warn=-1}
 }else{g.enemy=null;g.kills++}
 g.enemyAt=g.mode===1?Infinity:g.t+(g.mode===2?52:Math.max(90,212-g.wave*10))
 say(g,enemies[e.type]+' down! +'+reward+' coins','victory')
 if(g.mode===2&&g.kills>=9)finish(g,'won')
}
function launch(g,i){
 if(!g.enemy||!ready(g.plots[i]))return
 const id=g.plots[i].id
 log(g,id)
 damage(g,i,id%36===2&&id<72?12:id>=72?10:id>=36?6:3,true)
}
function merge(g,a,b){
 const x=g.plots[a].id,y=g.plots[b].id
 if(x>=72||y>=72){say(g,'Hybrids are fully grown. Pick or throw them.','oops');g.selected=-1;return}
 const id=fusion(x,y)
 if(id===secret&&g.enemy?.type===5){say(g,'One monster at a time!','oops');return}
 clear(g,a);clear(g,b);g.plots[b]=bud(id,g.t)
 fx(g,'fuse',a,b,x);fx(g,'stars',b);log(g,id);collect(g,3)
 say(g,nameOf(id)+'! +3 garden coins','fusion',40)
 if(id===secret){
  clear(g,b)
  fx(g,'throw',b,-1,id,9)
  spawn(g,true)
 }
 if(id===fusion(0,21))g.vines=g.t+28
}
export function equip(g,tool){
 if(g.end)return
 g.selected=-1;g.tool=tool;g.until=0
 if(tool>=0&&tool<6)g.seed=tool
 emit(g,'select',tool<0?1:tool)
}
function removeThreat(g,i){
 const d=g.disaster
 if(!d||!d.tiles.includes(i))return false
 fx(g,'stars',i);emit(g,'swat')
 if(d.kind===1||d.kind===5){fx(g,'pour',i,i,0);g.plots[i].thirst=g.t+240}
 if(d.kind===0||d.kind===4)d.hits--
 else{d.tiles=d.tiles.filter(t=>t!==i);d.hits=d.tiles.length}
 if(!d.hits){
  g.disaster=null;collect(g,7);say(g,'Garden saved! +7 coins','victory')
 }
 return true
}
export function press(g,i,from=-1){
 if(g.end)return
 if(i===-3){
  if(g.escaped){
   const {i:home,id}=g.escaped;g.escaped=null
   if(g.plots[home].stage<2)g.plots[home]={...bud(id,g.t),trait:Infinity}
   else{log(g,id);collect(g,2)}
   say(g,'Got you, little runaway!','pick')
  }
  return
 }
 if(i===-2){g.knock=0;g.petAt=g.t;fx(g,'heart',g.morel);say(g,'Morel is on the job!','pick');return}
 if(i===-1){
  const a=from>=0?from:g.selected
  if(a>=0&&ready(g.plots[a]))launch(g,a)
  else say(g,'Drag a grown plant here. Mushroom + Cola hits hardest!','select')
  return
 }
 const p=g.plots[i]
 if(!p||removeThreat(g,i))return
 if(g.enemy?.warn===i){g.enemy.warn=-1;g.enemy.attack=g.t+70;fx(g,'dust',i);say(g,'Root blocked!','swat');return}
 if(g.swallowed===i){g.swallowed=-1;g.morel=i;fx(g,'heart',i);say(g,'Phew. Morel is free!','pick');return}
 if(p.bug){p.bug=0;fx(g,'dust',i);say(g,'Shoo!','swat');return}
 if(p.sleep||p.fight){p.sleep=false;p.fight=0;fx(g,'stars',i);say(g,'All better!','pick');return}
 if(from>=0&&from!==i&&ready(g.plots[from])){
  if(ready(p))merge(g,from,i)
  else if(p.stage<2){const plant=clear(g,from);g.plots[i]=plant;fx(g,'fuse',from,i,plant.id)}
  return
 }
 if(g.tool===12){
  if(p.stage>=2){clear(g,i);fx(g,'dust',i)}else{p.stage=1;fx(g,'dig',i)}
  emit(g,'seed')
  equip(g,g.seed);return
 }
 if(p.stage<2){
  if(p.stage===0){p.stage=1;fx(g,'dig',i);equip(g,g.seed);say(g,'Fresh soil! Tap again to sow.','seed',22);return}
  p.seed=g.tool<6?g.tool:g.seed;p.stage=2;p.born=g.t;fx(g,'dig',i)
  g.tool=6;g.selected=-1;say(g,'Tap again for water or choose a drink.','seed',25);return
 }
 if(p.stage===2||p.stage===3){
  if(g.tool<6){say(g,'Choose a drink for that seed.','select');return}
  grow(g,i,g.tool-6);return
 }
 if(p.dry){p.dry=0;p.thirst=g.t+245;fx(g,'pour',i,i,0);say(g,'A nice cool drink!','pour');return}
 if(g.selected===i){harvest(g,i);return}
 if(g.selected>=0&&ready(g.plots[g.selected])){merge(g,g.selected,i);return}
 g.selected=i;g.until=0;emit(g,'select')
}
function weather(g){
 const kind=g.weather[g.minute%6],hits=storms[kind][2]
 g.minute++
 const priority=shuffle(active(g,p=>p.stage>=2))
 const targets=priority.concat(shuffle(active(g,p=>p.stage<2)))
 const tiles=kind===4?[targets.slice().sort((a,b)=>g.plots[b].id-g.plots[a].id)[0]]:kind===0?[targets[0]]:targets.slice(0,hits)
 g.disaster={kind,hits,tiles,start:g.t,until:g.t+120}
 emit(g,storms[kind][3])
}
function aftermath(g,d){
 g.disaster=null
 if(d.kind===0){
  const before=g.plots
  g.plots=shuffle(before);g.selected=g.swallowed=-1;g.escaped=null
  g.plots.forEach((p,i)=>{if(ready(p))fx(g,'twirl',before.indexOf(p),i,p.id,12)})
 }else if(d.kind===1){
  for(const i of d.tiles){clear(g,i);g.plots[i]=bud(36,g.t);fx(g,'stars',i)}
  g.vines=g.t+32
 }else for(const i of d.tiles){
  const p=clear(g,i)
  fx(g,d.kind===4?'beam':'poof',i,i,p.id)
  if(d.kind===3)g.plots[i]=blank()
 }
 hurt(g,storms[d.kind][0]+' hit the garden!')
}
function personality(g,p,i){
 const adj=near(g,i),around=adj.filter(k=>ready(g.plots[k])&&!g.plots[k].sleep)
 const mate=pick(around),n=pick(adj.filter(k=>g.plots[k].stage<2))
 const trait=p.id<72?danger(p.id):''
 p.trait=g.t+155
 if(trait==='run'&&!g.escaped){
  clear(g,i);g.escaped={id:p.id,i,until:g.t+72};fx(g,'run',i,i,p.id)
  say(g,'Catch it by the Mischief logo!','fled',44)
 }else if(trait==='blast'){
  clear(g,i);fx(g,'poof',i);g.spores=g.t+20;say(g,'Achoo! Spore explosion!','boom')
 }else if(trait==='bite'&&mate!=null){
  const prey=clear(g,mate);fx(g,'fuse',mate,i,prey.id)
  say(g,'Munch! It ate a neighbour.','chomp')
 }else if(p.id%36===33&&p.id<72&&g.swallowed===-1){
  g.swallowed=i;g.knock=0;p.trait=Infinity;fx(g,'gulp',i)
  say(g,'It ate Morel! Tap the wiggling hat!','chomp',48)
 }else if(p.id%6===3&&mate!=null){
  g.plots[mate].dry=g.t+95;p.thirst=g.t+300;fx(g,'steal',mate,i);say(g,'A drink thief! Tap the thirsty plant.','pour')
 }else if(p.id%6===4&&mate!=null){
  p.fight=g.t+80;fx(g,'fight',i,mate);say(g,'Break it up! Tap the angry plant!','bite')
 }else if((p.id%6===1||p.id%6===5||p.id>=72)&&mate!=null&&n!=null){
  const child=Math.min(35,(p.id+g.plots[mate].id)%36)
  g.plots[n]={...bud(child,g.t),baby:g.t+75};log(g,child)
  fx(g,'heart',i,n);fx(g,'heart',mate,n);say(g,'Aww! They had a baby.','love')
 }else if(p.id%6===1||p.id%6===0){p.sleep=true;say(g,'Tap the sleepyhead to wake it up.','sleep')}
}
function checkPlants(g){
 for(let i=0;i<g.plots.length&&!g.end;i++){
  const p=g.plots[i]
  if(g.disaster?.tiles.includes(i))continue
  if(p.bug&&g.t>=p.bug){lose(g,i,'A beetle ate a plant!');continue}
  if(p.stage===2&&g.gear.includes(1)&&g.t-p.born>=50)grow(g,i,0)
  if(p.stage===3){
   if(!p.nap&&p.id%6===1&&g.t-p.born>=14){
    p.nap=true;p.sleep=true;say(g,'Sleepy sprout! Tap to wake it up.','sleep')
   }
   if(p.sleep){p.born++;p.due++;continue}
  }
  if(p.stage===3&&g.t>=p.due){
   const plant=g.plots[i]={...bud(p.id,g.t),bug:p.bug}
   if(danger(p.id)==='giant'){g.giant=g.t+18;g.giantId=plant.id;g.vines=g.t+27;emit(g,'giant')}
   else emit(g,'bloom')
   log(g,p.id);fx(g,'stars',i)
   continue
  }
  if(!ready(p)||i===g.swallowed)continue
  if(p.fight&&g.t>=p.fight){lose(g,i,'Too much fighting!');continue}
  if(p.dry&&g.t>=p.dry){lose(g,i,'A plant dried up!');continue}
  if(!p.dry&&g.t>=p.thirst){p.dry=g.t+120;say(g,'Tap the droplet to water it.','tick')}
  if(p.sleep||p.dry||p.fight||p.bug)continue
  if(g.gear.includes(4)&&g.t-p.born>=280&&i!==g.selected){harvest(g,i);continue}
  if(g.t>=p.trait&&g.selected!==i)personality(g,p,i)
 }
}
function care(g){
 if(g.swallowed>=0)return
 const needy=active(g,p=>p.dry||p.sleep||p.stage===2&&g.t-p.born>65)
 const i=needy[0]??pick(near(g,g.morel))
 g.morel=i
 const p=g.plots[i]
 if(needy.length&&!g.disaster?.tiles.includes(i)){
  if(p.stage===2)grow(g,i,0)
  else{p.dry=0;p.sleep=false;p.thirst=g.t+250;fx(g,'pour',i,i,0)}
  fx(g,'heart',i)
 }
}
function battle(g){
 if(!g.enemy&&g.t>=g.enemyAt)spawn(g)
 const e=g.enemy
 if(!e)return
 if(g.t%30===0&&g.t-e.spawn>10){
  const army=active(g,(p,i)=>ready(p)&&!p.sleep&&!p.dry&&!p.bug&&!p.fight&&g.swallowed!==i)
  for(const i of shuffle(army).slice(0,e.boss?2:4)){
   if(g.enemy!==e)break
   damage(g,i,g.plots[i].id>=72?2:1,false)
  }
 }
 if(g.enemy!==e||g.end)return
 if(e.attack-g.t===30){
  e.warn=pick(active(g,p=>p.stage>=2))??Math.floor(Math.random()*g.plots.length);emit(g,'bite')
 }
 if(g.t>=e.attack){
  if(e.warn>=0){
   const i=e.warn
   if(!g.disaster?.tiles.includes(i)){
    const p=clear(g,i);fx(g,'chew',i,-1,p.id)
    if(g.mode===1)say(g,'It ate a plant!','chomp')
    else hurt(g,enemies[e.type]+' struck!')
   }
  }
  e.attack=g.t+Math.max(54,(e.boss?84:115)-g.wave*3);e.warn=-1
 }
}
export function tick(g){
 if(g.end)return
 g.t++
 g.fx=g.fx.filter(x=>x.start+x.life>g.t)
 if(g.t%600===0)weather(g)
 if(g.disaster&&g.disaster.until<=g.t)aftermath(g,g.disaster)
 if(g.escaped&&g.t>=g.escaped.until){g.escaped=null;say(g,'Off to see the world!','fled')}
 if(g.end)return
 checkPlants(g)
 if(g.end)return
 if(g.t>=g.petAt){care(g);g.petAt=g.t+67}
 if(g.t%375===0&&g.swallowed<0){g.knock=g.t+42;emit(g,'knock')}
 if(g.t>=g.bugAt){
  g.bugAt=g.t+(g.mode===1?268:Math.max(78,186-6*g.wave))
  const i=pick(active(g,(p,i)=>p.stage>=2&&!p.bug&&!g.disaster?.tiles.includes(i)))
  if(i!=null){
   if(g.gear.includes(2)&&g.bugs++%2===0)fx(g,'dust',i)
   else{g.plots[i].bug=g.t+86;say(g,'Quick, tap the beetle!','pest')}
  }
 }
 battle(g)
 if(g.mode===0&&g.t%200===0&&!g.end){
  if(active(g,ready).length){collect(g,2);if(g.t%600===200)g.lives=Math.min(5,g.lives+1)}
  else hurt(g,'Keep a grown plant alive to protect the garden!')
 }
}
export const clock=t=>Math.floor(t/600)+':'+String(Math.floor(t/10)%60).padStart(2,'0')
export function instruction(g){
 if(g.disaster)return storms[g.disaster.kind][1]
 if(g.swallowed>=0)return 'Morel got eaten! Tap the bouncing hat.'
 if(g.escaped)return 'Catch the runaway by the logo!'
 if(g.enemy?.warn>=0)return 'Tap the red roots before they strike!'
 if(g.t<g.until)return g.message
 if(g.selected>=0)return nameOf(g.plots[g.selected].id)+' · Tap again to pick, another to fuse or a foe to throw.'
 if(g.tool===12)return 'Dig a plot or clear a plant with the shovel.'
 if(g.enemy)return 'Throw grown plants! Mushroom + Cola deals 12 damage.'
 if(g.tool>=6)return liquids[g.tool-6]+' · Tap a seed to pour. Drag grown plants together to fuse!'
 return seeds[g.seed]+' · Tap soil to plant. Tap grass to dig.'
}

