export const seeds=['Mushroom','Strawberry','Cactus','Sunflower','Pumpkin','Mystery']
export const liquids=['Water','Milk','Cola','Toxic potion','Lava','Rainbow']
export const levels=['Easy','Medium','Hard','Nightmare']
export const prizes=[3,7,12,20]
export const hints=['A sip from a cloud','Straight from the dairy','Bubbles and fizz','Marked with a skull','Fresh from a volcano','All the colours at once']
export const species=[
 'Puddle cap','Marshmallow cap','Exploding mushroom','Goblin gills','Ember cap','Disco toadstool',
 'Bubble berry','Strawberry shake','Soda sprinter','Vampire berry','Hot jam','Flying strawberry',
 'Cucumber cactus','Cow cactus','Prickle pop','Fang cactus','Chilli cactus','Party cactus',
 'Rain daisy','Butter bloom','Popcorn flower','Carnivorous flower','Solar flare','Pinwheel',
 'Splash squash','Pumpkin pudding','Jumpy jack','Ghost gourd','Angry fire pumpkin','Carnival coach',
 'Jelly bean','Milk dragon','Fizz bat','Secret monster','Pocket volcano','Unicorn egg',
 'Giant mushroom','Moon custard','Big bang cap','Witch’s parasol','Phoenix cap','Prism giant',
 'Pearl berry','Queen of cream','Rocket berry','Count Strawcula','Dragon jam','Berry angel',
 'Mermaid cactus','Space cow','Cactus comet','Thorn king','Desert devil','Unicorn cactus',
 'Lotus fairy','Honey monarch','Shooting star','Venus queen','Sun dragon','Aurora bloom',
 'Whale gourd','Midnight pie','Pumpkin racer','Phantom king','Inferno jack','Royal carriage',
 'Sea serpent','Moon bunny','Soda gremlin','Forest titan','Molten imp','Wish keeper'
]
export const recipe=id=>({seed:Math.floor(id%36/6),liquid:id%6,dose:id>=36?2:1})
export const formula=id=>{
 const {seed,liquid,dose}=recipe(id)
 return seeds[seed]+' + '+liquids[liquid]+(dose===2?' ×2':'')
}
export const danger=id=>id%36===2?'blast':id%36===21?'bite':[8,14,26,32].includes(id%36)?'run':[36,41,69].includes(id)?'giant':''
export function requests(level,seq){
 const ids=[]
 for(let j=0;j<3;j++){
  let seed=seq[j]%6
  while(ids.some(id=>recipe(id).seed===seed))seed=(seed+1)%6
  const liquid=j===0?[2,5,1,3,4,3][seed]:seq[j+3]%6
  ids.push(seed*6+liquid+(j+level>=3?36:0))
 }
 return ids
}
export const growth=[3700,4900,6100,7400]
const empty=()=>({seed:-1,id:-1,due:0,ripe:false,loss:0,pest:0})
export function garden(level,seq=Array.from({length:12},()=>Math.floor(Math.random()*12))){
 return {level,seq,free:level<0,time:0,limit:90000,slots:Array.from({length:3},empty),
  goals:level<0?[]:requests(level,seq),found:[],clues:[],harvested:0,
  moves:[],end:null,bugIndex:0,nextBug:5400+seq[6]*170}
}
export const outcome=(seed,liquid,second)=>seed*6+liquid+(second?36:0)
export const speed=g=>Math.max(g.level,0)
export const seconds=g=>Math.max(0,Math.ceil((g.limit-g.time)/1000))
export const threatTime=g=>[7300,5400,4000,3000][speed(g)]
export const bugLife=g=>[6300,4600,3400,2450][speed(g)]
const silent=()=>{}
export function advance(g,until,emit=silent){
 if(g.end)return
 const stop=Math.min(g.free?Infinity:g.limit,Math.max(g.time,Math.round(until)))
 const level=speed(g)
 // Use scheduled times in a stable order so a slow frame, pause or fast tap
 // cannot change which plant a bug eats.
 while(true){
  const t=Math.min(g.nextBug,...g.slots.map(p=>Math.min(p.due||Infinity,p.pest||Infinity,p.loss||Infinity)))
  if(t>stop)break
  g.time=t
  for(let i=0;i<3;i++){
   const p=g.slots[i]
   if(p.pest===t){g.slots[i]=empty();emit('eaten',i,p.id);continue}
   if(p.due===t){
    p.ripe=true;p.due=0
    const trait=danger(p.id)
    if(['run','bite','blast'].includes(trait))p.loss=t+threatTime(g)
    emit(trait||'bloom',i,p.id)
   }
   if(p.loss===t){
    p.loss=0
    const trait=danger(p.id)
    if(trait==='bite'){
     const k=[i+1,i-1].find(k=>g.slots[k]?.seed>=0)
     if(k!=null){const prey=g.slots[k];g.slots[k]=empty();emit('chomp',k,prey.id,i)}
     else emit('snap',i,p.id)
    }else{g.slots[i]=empty();emit(trait==='run'?'fled':'boom',i,p.id)}
   }
  }
  if(t===g.nextBug){
   const start=g.seq[6+g.bugIndex%6]
   for(let j=0;j<3;j++){
    const k=(start+j)%3,p=g.slots[k]
    if(p.seed>=0&&!p.pest){
     p.pest=t+bugLife(g);emit('pest',k,p.id);break
    }
   }
   g.nextBug=t+[13100,9250,6700,4450][level]+start*181
   g.bugIndex++
  }
 }
 g.time=stop
 if(!g.free&&stop>=g.limit){g.end='lost';emit('lost')}
}
// 0..5 seeds, 6..11 liquids, 12 harvest, 13 swat, 14 compost, 15 reveal.
export function act(g,i,tool,now,emit=silent){
 advance(g,now,emit)
 if(g.end||!Number.isInteger(i)||i<0||i>2||!Number.isInteger(tool)||tool<0||tool>15)return false
 const p=g.slots[i],level=speed(g),t=g.time
 const mark=()=>{if(!g.free)g.moves.push([t,i*16+tool])}
 if(tool===15){
  if(g.free||!level||g.clues.includes(i)||g.found.includes(g.goals[i]))return false
  mark();g.clues.push(i);g.limit-=level*3000;emit('clue',i);advance(g,t,emit)
 }else if(tool===13){
  if(!p.pest)return false
  mark();p.pest=0;emit('swat',i)
 }else if(p.pest)return false
 else if(tool===14){
  if(p.seed<0)return false
  mark();g.slots[i]=empty();emit('clear',i,p.id)
 }else if(tool<6){
  if(p.seed>=0)return false
  mark();p.seed=tool;emit('seed',i)
 }else if(tool===12){
  if(!p.ripe)return false
  mark();g.slots[i]=empty();g.harvested++
  if(!g.found.includes(p.id))g.found.push(p.id)
  emit('pick',i,p.id)
  if(!g.free&&g.goals.every(id=>g.found.includes(id))){g.end='won';emit('won')}
 }else{
  if(p.seed<0||p.ripe)return false
  const liquid=tool-6
  if(p.id>=0&&p.id%6!==liquid)return false
  mark()
  if(p.id>=36){g.slots[i]=empty();emit('boom',i,p.id)}
  else{
   const second=p.id>=0
   p.id=outcome(p.seed,liquid,second)
   p.born=t;p.due=t+growth[level]+(second?1450:0)
   emit(second?'rare':'pour',i,p.id)
  }
 }
 return true
}
