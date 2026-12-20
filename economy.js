export function budget(day,w){
 const prev=w.dailyInk
 if(prev?.day===day)return prev
 const yesterday=prev?.day===day-1
 const earned=yesterday?prev.earned:0
 // A missed day counts as zero. A full clear advances the next day's allowance.
 let limit=prev?55+Math.round(13*Math.min(1,earned/60)):60
 if(yesterday&&limit===prev.limit)limit+=limit===68?-1:1
 return {day,limit,earned:0,paid:{}}
}
export function credit(day,w,amount,id){
 const b=budget(day,w)
 const qty=Math.max(0,Math.min(amount,b.limit-b.earned))
 return {ink:w.ink+qty,dailyInk:{...b,earned:b.earned+qty,paid:id==null?b.paid:{...b.paid,[id]:qty}}}
}
export function packAvailable(w){
 return (w.stickerIds?.length||0)+(w.packs||0)<24
}

export function recordInk(w,amount,kind,label,fee=0){
 // Keep a spin and its fee together, even on a non-Ink prize.
 if(!Number.isFinite(amount)||(!amount&&!(fee>0)))return {}
 const rows=Array.isArray(w.inkHistory)?w.inkHistory:[]
 return {inkHistory:[[Date.now(),amount,kind,label,fee],...rows.slice(0,199)]}
}
