import {recordInk,packAvailable} from './economy'
import {catalog} from './catalog'

export const DAY=86400000, OFFSET=19800000
export const postDay=now=>Math.floor((now+OFFSET)/DAY)
export const postId=post=>post.day+'-'+post.slot
export const postcardNames=['Airplane','Parachute','Delivery pigeon']

// These are guest rolls only. Signed-in players receive a server receipt.
const pick=(list,r)=>list[Math.floor(r()*list.length)]
const range=(lo,hi,r)=>lo+Math.floor(r()*(hi-lo+1))
export function newPost(now,after=false,r=Math.random){
 const day=postDay(now),midnight=(day+1)*DAY-OFFSET
 const due=now+(after?range(180,420,r)*60000:range(60,300,r)*1000)
 if(after&&(r()>=.35||due>=midnight))return {day,slot:0}
 return {day,slot:after?2:1,carrier:range(0,2,r),due:Math.max(now,Math.min(due,midnight-30000))}
}
export function rollPost(w,r=Math.random){
 const roll=r()
 const cookie=()=>({kind:'cookie',id:range(0,2,r)})
 if(roll<.32)return cookie()
 if(roll<.62){
  const band=r()
  return {kind:'ink',amount:band<.75?range(5,49,r):band<.95?range(50,100,r):range(101,200,r)}
 }
 if(roll<.87)return {kind:'prank',id:range(0,2,r)}
 if(roll<.995){
  // Leave enough unopened stickers for every already-earned pack.
  if(!packAvailable(w))return cookie()
  const d=r(),tier=[.55,.79,.91,.97,.995,1].findIndex(p=>d<p)
  const cuts=[0,6,12,17,21,23,24]
  for(let i=tier;i>=0;i--){
   const pool=[]
   for(let j=cuts[i];j<cuts[i+1];j++)if(!w.stickerIds?.includes(j))pool.push(j)
   if(pool.length)return {kind:'sticker',id:pick(pool,r)}
  }
  return cookie()
 }
 const pool=catalog.filter(it=>it.rank>=2&&!w.closet?.includes(it.id))
 return pool.length?{kind:'style',id:pick(pool,r).id}:{kind:'ink',amount:150}
}
export function addPrize(w,prize,carrier){
 const {kind,id,amount}=prize
 if(kind==='cookie'){
  const cookies=[...(w.cookies||[1,1,1])]
  cookies[id]+=4
  return {cookies}
 }
 if(kind==='ink')return {ink:w.ink+amount,...recordInk(w,amount,8,postcardNames[carrier]+' delivery')}
 if(kind==='sticker')return {stickerIds:[...(w.stickerIds||[]),id]}
 if(kind==='style')return {closet:[...(w.closet||[]),id]}
 return {}
}

// Keep the guest schedule independent of the island snapshot. A stale tab saving its
// pet or outfit mustn't replace a claimed parcel with an older unclaimed copy.
export function guestPost(store,post,world,change){
 const key='air-post-v1'
 function check(){
  const now=Date.now(),day=postDay(now)
  let next=store.get(key,null)
  // Preserve claim times across IST midnight. Both due time and claim enforce the window.
  const recent=(Array.isArray(next?.recent)?next.recent:[]).filter(t=>Number.isFinite(t)&&t>now-DAY).slice(-2)
  if(next?.day!==day){
   next=newPost(now)
   next.recent=recent
   if(recent.length===2)next.due=Math.max(next.due,recent[0]+DAY)
   store.save(key,next)
  }
  if(recent.length>=2||!post||!next.slot||postId(next)!==postId(post)||next.due>now)return {next}
  const prize=rollPost(world)
  const state=next.slot===1?newPost(now,true):{day,slot:0}
  state.recent=[...recent,now]
  if(state.slot&&state.recent.length===2)state.due=Math.max(state.due,state.recent[0]+DAY)
  store.save(key,state)
  change(w=>addPrize(w,prize,next.carrier))
  return {prize,next:state}
 }
 return navigator.locks?.request?navigator.locks.request('mischief-guest-post',check):Promise.resolve(check())
}
