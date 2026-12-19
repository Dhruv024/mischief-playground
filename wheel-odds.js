export function wheelOdds(streak,full){
 // Keep the jackpot at 1% even on the guaranteed spin.
 if(streak>=11)return [1,0,0,0,full?99:74,0,0,full?0:25]
 const steps=Math.max(0,streak-3)
 return [1,8,45-2*steps,8,7+(full?2:1)*steps,8,20,3+(full?0:steps)]
}
export function drawSlot(weights){
 // Discard the partial third set of 100 to give each percentile the same chance.
 let roll
 do{roll=crypto.getRandomValues(new Uint8Array(1))[0]}while(roll>=200)
 roll%=100
 return weights.findIndex(weight=>(roll-=weight)<0)
}
