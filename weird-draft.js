const key='mischief:weird:draft'
export const palette=['#211a18','#fa639e','#2286eb']
let draft
try{draft=JSON.parse(sessionStorage.getItem(key))}catch{}
export function getDraft(){return draft}
export function saveDraft(value){
 draft=value
 try{if(value)sessionStorage.setItem(key,JSON.stringify(value));else sessionStorage.removeItem(key)}catch{}
}
export function openArtist(){window.dispatchEvent(new Event('weird:draw'))}
export const pathFor=row=>'M'+row.slice(1).join(' ')+(row.length===3?'l.05 0':'')
export function compress(lines){
 // Sample long strokes evenly, keeping endpoints and individual pen lifts.
 const count=lines.reduce((n,line)=>n+(line.length-1)/2,0)
 const ratio=Math.min(1,(3000-lines.length*2)/count)
 return lines.map(([color,...coords])=>{
  const n=coords.length/2, keep=Math.min(n,Math.max(2,Math.floor(n*ratio)))
  const row=[color]
  for(let i=0;i<keep;i++){
   const j=2*Math.round(i*(n-1)/Math.max(1,keep-1))
   row.push(coords[j],coords[j+1])
  }
  return row
 })
}
