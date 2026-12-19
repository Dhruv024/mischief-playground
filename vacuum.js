export function swallow(reduced){
 const selectors=[
  '.dcf-cta button','.dcf-tagline','.dock>button','.hero .dcf-doodles>*','.hero .deco','.hero .hint',
  '.dreams i','.dcf-ground','.hero .dcf-letter','.hero [data-actor]:not([data-actor="Bruno"])',
  'header button','header .albumHint','#play h2','.tabs button','#play .card','#crew h2','#crew .sectionhead strong',
  '.friends>button','.crewHint','#foot button'
 ]
 const nodes=selectors.flatMap(s=>Array.from(document.querySelectorAll(s)))
 // Give the section dividers their own paths into the vortex.
 const lines=Array.from(document.querySelectorAll('main>header,.dock.wrap,#play,#crew,#foot'),section=>{
  const r=section.getBoundingClientRect(),line=document.createElement('div')
  const y=section.matches('header')?r.bottom-1:r.top
  Object.assign(line.style,{position:'fixed',pointerEvents:'none',zIndex:96,left:r.left+'px',top:y+'px',width:r.width+'px',borderTop:'1px dashed var(--rule)'})
  document.body.append(line)
  return line
 })
 lines.forEach((line,i)=>nodes.splice(4+i*9,0,line))
 const items=nodes.map(n=>{
  const r=n.getBoundingClientRect()
  if(!r.width||!r.height)return
  const svg=n instanceof SVGGraphicsElement
  const matrix=svg?n.parentElement.getScreenCTM().inverse():null
  const props=['translate','rotate','scale','transition','visibility','animation-play-state']
  const restore=props.map(key=>[key,n.style.getPropertyValue(key),n.style.getPropertyPriority(key)])
  return {n,matrix,restore,x:r.x+r.width/2,y:r.y+r.height/2,size:Math.max(r.width,r.height),tx:0,ty:0}
 }).filter(Boolean)
 // Keep the layout in place. Only the paint of each individual piece moves.
 for(const [i,item] of items.entries()){
  item.delay=2.1*i/items.length
  item.turns=.94+.23*Math.sin(i*2.4)
  item.n.style.transition='none'
  item.n.style.animationPlayState='paused'
 }
 const clamp=x=>Math.min(1,Math.max(0,x))
 return {
  update(elapsed,mouth){
   const x=mouth.left+mouth.width/2,y=mouth.top+mouth.height/2
   const moving=[]
   for(const item of items){
   const {n,size,delay}=item
   if(item.done||elapsed<delay)continue
   const p=clamp((elapsed-delay)/1.34)
   const dx=item.x-x,dy=item.y-y,d=Math.hypot(dx,dy)
   // Draw offscreen objects into the viewport before they start circling.
   const radius=d*(1-p)/(1+p*d/Math.max(120,Math.min(innerWidth,innerHeight)*.68))
   const theta=reduced?0:Math.PI*2*(.16*p+item.turns*p*p)
   item.cx=x+radius*Math.cos(Math.atan2(dy,dx)+theta)
   item.cy=y+radius*Math.sin(Math.atan2(dy,dx)+theta)
   const shrink=Math.min(1-p*.73,1/(1+p*size/115))
   n.style.scale=String(Math.max(3/Math.max(size,32),shrink*(1-clamp((p-.76)/.24))))
   n.style.rotate=(reduced?0:theta*1.5)+'rad'
   item.landed=p===1
   moving.push(item)
   }
   for(const item of moving)item.rect=item.n.getBoundingClientRect()
   for(const item of moving){
   const {n,rect:r,matrix:m}=item
   const offsetX=item.cx-r.left-r.width/2,offsetY=item.cy-r.top-r.height/2
   item.tx+=m?m.a*offsetX+m.c*offsetY:offsetX
   item.ty+=m?m.b*offsetX+m.d*offsetY:offsetY
   n.style.setProperty('translate',item.tx+'px '+item.ty+'px','important')
   if(item.atCenter){n.style.visibility='hidden';item.done=true}
   item.atCenter=item.landed
   }
   return items.every(item=>item.done)
  },
  cancel(){
   lines.forEach(line=>line.remove())
   for(const {n,restore} of items)for(const [k,v,priority] of restore)n.style.setProperty(k,v,priority)
  }
 }
}
