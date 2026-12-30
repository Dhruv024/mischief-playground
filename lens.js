// A circular magnifier shared by buttons, links styled as buttons and game cards.
// Only hovered controls get a filter. The actual hit area never moves.
const hover=matchMedia('(any-hover: hover) and (prefers-reduced-motion: no-preference)')
const skip=[
 'header,footer,.dock,.dcf-actions,.dcf-totop,[inert],[aria-disabled="true"]',
 '.accountPage,.prefDialog,.timepiece,.visitOptions',
 '.ww,.localGallery,.islandPage,.chaos,#play .tabs',
 // Include popup close controls and the pause menu rendered outside Chaos Mode.
 ':is(dialog:has(.timepiece,.visitOptions),body:has(.chaos) > .playBreak)'
].join(',')
// Keep artwork interactive while leaving the surrounding controls undistorted.
const noZoom=[
 '.avatarDialog button:not(.model)',
 '.shopLayout button:not(.shopModel,.product,.miniLook)',
 ':is(.market:has(> .shopLayout),.stickerPage) > :is(.shopTop,.shopTitle) button',
 '.stickerPage > .pill, .stickerPage .departments button, .stickerTile button',
 '.petNook button:not(.nookChoices > .product)',
 '.petPaper + form button, .needs button, .needs ~ .jarLink, .bond + .row button, .switchPet',
 '.gauntlet > .row button, .wheelGame .spinNow, .friends button'
].join(',')
const masks=new Map()
const lenses=new Map()
let current,serial=0

function lensImage(radius){
 if(masks.has(radius))return masks.get(radius)
 const canvas=document.createElement('canvas')
 const size=canvas.width=canvas.height=radius*2
 const ctx=canvas.getContext('2d')
 if(!ctx)return ''
 const pixels=ctx.createImageData(size,size)
 for(let y=0,n=0;y<size;y++)for(let x=0;x<size;x++,n+=4){
  const dx=(x+.5-radius)/radius,dy=(y+.5-radius)/radius
  const amount=375*Math.max(0,1-dx*dx-dy*dy)**2
  pixels.data[n]=127.5-dx*amount
  pixels.data[n+1]=127.5-dy*amount
  pixels.data[n+3]=255
 }
 ctx.putImageData(pixels,0,0)
 const url=canvas.toDataURL()
 masks.set(radius,url)
 return url
}

function createLens(el){
 const root=el.getRootNode()
 const radius=el.matches('.card')?124:82,strength=12*radius/82
 const id='mischief-lens-'+(++serial)
 const node=(parent,name,attrs)=>{
  const item=document.createElementNS('http://www.w3.org/2000/svg',name)
  for(const [k,v] of Object.entries(attrs))item.setAttribute(k,v)
  parent.appendChild(item)
  return item
 }
 // SVG references must stay inside the same DOM tree, including the drawing popup.
 const svg=node(root===document?document.body:root,'svg',{'aria-hidden':'true',width:0,height:0,style:'position:fixed;top:0;left:0;pointer-events:none;width:0;height:0'})
 const marginX=Math.ceil(1400/Math.max(1,el.offsetWidth))
 const marginY=Math.ceil(1400/Math.max(1,el.offsetHeight))
 const filter=node(svg,'filter',{id,'color-interpolation-filters':'sRGB',x:-marginX+'%',y:-marginY+'%',width:(100+2*marginX)+'%',height:(100+2*marginY)+'%'})
 node(filter,'feFlood',{'flood-color':'#808080',result:'neutral'})
 const map=node(filter,'feImage',{href:lensImage(radius),width:radius*2,height:radius*2,result:'lens'})
 node(filter,'feComposite',{in:'lens',in2:'neutral',operator:'over',result:'field'})
 // Average four subpixel offsets to keep curved outlines and type smooth at 1x.
 const passes=[[-.375,.125],[-.125,-.375],[.125,.375],[.375,-.125]].map(([dx,dy],n)=>{
  const transfer=node(filter,'feComponentTransfer',{in:'field',result:'map'+n})
  node(transfer,'feFuncR',{type:'linear',intercept:dx/strength})
  node(transfer,'feFuncG',{type:'linear',intercept:dy/strength})
  return node(filter,'feDisplacementMap',{in:'SourceGraphic',in2:'map'+n,scale:0,xChannelSelector:'R',yChannelSelector:'G',result:'pass'+n})
 })
 function blend(a,b,result){node(filter,'feComposite',{in:a,in2:b,operator:'arithmetic',k2:.5,k3:.5,result})}
 blend('pass0','pass1','first');blend('pass2','pass3','second');blend('first','second','output')
 const prior=el.style.filter,style=getComputedStyle(el),base=style.filter
 const transition=el.style.transitionProperty
 if(style.transitionProperty==='all')el.style.transitionProperty='background-color, color, border-color, box-shadow, transform, opacity'
 el.style.filter=(base==='none'?'':base+' ')+'url("#'+id+'")'
 let x,y,wantX,wantY,px,py,power=0,target=1,frame=0,last=0
 function remove(){
  cancelAnimationFrame(frame)
  el.style.filter=prior
  el.style.transitionProperty=transition
  svg.remove()
  lenses.delete(el)
  if(current===el)current=null
 }
 function draw(t){
  frame=0
  if(!el.isConnected||el.matches(':disabled')||!hover.matches)return remove()
  const r=el.getBoundingClientRect()
  if(!r.width||!r.height)return remove()
  wantX=(px-r.left)*el.offsetWidth/r.width
  wantY=(py-r.top)*el.offsetHeight/r.height
  const dt=last?Math.max(0,t-last):16
  last=t
  const ease=1-Math.exp(-dt/32)
  if(x==null){x=wantX;y=wantY}
  x+=(wantX-x)*ease;y+=(wantY-y)*ease
  power+=(target-power)*(1-Math.exp(-dt/(target?58:43)))
  map.setAttribute('x',x-radius)
  map.setAttribute('y',y-radius)
  for(const pass of passes)pass.setAttribute('scale',power*strength)
  if(!target&&power<.004)return remove()
  if(Math.abs(power-target)>.004||Math.hypot(x-wantX,y-wantY)>.15)frame=requestAnimationFrame(draw)
 }
 function update(e){
  target=e?1:0
  if(e){px=e.clientX;py=e.clientY}
  if(!frame){last=performance.now()-12;frame=requestAnimationFrame(draw)}
 }
 const lens={update,remove}
 lenses.set(el,lens)
 return lens
}

function end(){
 lenses.get(current)?.update(null)
 current=null
}
function track(e){
 if(e.pointerType==='touch'||!hover.matches)return
 const button=e.composedPath().find(n=>n.matches?.('button,[role="button"],a.pill,a.prefButton,summary'))
 if(button!==current)end()
 if(button?.closest('[data-no-lens]'))return
 if(button?.closest('dialog[data-game]')&&!button.closest('.gmHome,.gmBook,.peDock,.mgMenu,.bkHome,.ba-cover,.gauntlet .sheets'))return
 if(!button||button.matches(':disabled')||button.closest(skip)||button.matches(noZoom))return
 current=button
 ;(lenses.get(button)||createLens(button)).update(e)
}
function clear(){for(const lens of lenses.values())lens.remove()}
if(window.SVGFEDisplacementMapElement){
 document.addEventListener('pointerover',track,true)
 document.addEventListener('pointermove',track,true)
 document.addEventListener('pointerout',e=>{if(current&&(!(e.relatedTarget instanceof Node)||!current.contains(e.relatedTarget)))end()},true)
 document.addEventListener('pointercancel',end,true)
 // Clicks can unmount a card without dispatching pointerout.
 document.addEventListener('click',()=>requestAnimationFrame(()=>{
  for(const [el,lens] of lenses)if(!el.isConnected||el.disabled||!el.matches(':hover'))lens.remove()
 }),true)
 window.addEventListener('blur',clear)
 document.addEventListener('visibilitychange',clear)
 hover.addEventListener('change',clear)
}
