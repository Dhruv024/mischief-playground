// Input is a list of [ink, x, y, ...] strokes. Preserve aspect ratio and pen lifts.
export function extract(lines){
 let x0=Infinity,y0=Infinity,x1=-Infinity,y1=-Infinity
 const strokes=[]
 for(const line of lines){
  const points=[]
  for(let i=1;i<line.length;i+=2){
   const x=line[i],y=line[i+1]
   if(points.length&&points.at(-1)[0]===x&&points.at(-1)[1]===y)continue
   points.push([x,y]);x0=Math.min(x0,x);y0=Math.min(y0,y);x1=Math.max(x1,x);y1=Math.max(y1,y)
  }
  if(points.length)strokes.push(points)
 }
 const w=x1-x0,h=y1-y0,size=Math.max(1,w,h),cx=(x1+x0)/2,cy=(y1+y0)/2
 const v=new Float32Array(20*20+6*6*4+4),parts=[]
 let length=0,straight=0,long=0
 const mark=(x,y,n,offset,a)=>{
  x=x*(n-2)+(n-1)/2;y=y*(n-2)+(n-1)/2
  const i=Math.floor(x),j=Math.floor(y),p=offset+i+j*n
  x-=i;y-=j
  v[p]+=a*(1-x)*(1-y);v[p+1]+=a*x*(1-y);v[p+n]+=a*(1-x)*y;v[p+n+1]+=a*x*y
 }
 for(const row of strokes){
  let left=1,top=1,right=-1,bottom=-1,len=0,px,py
  for(const [rawX,rawY] of row){
   const x=(rawX-cx)/size,y=(rawY-cy)/size
   left=Math.min(left,x);right=Math.max(right,x);top=Math.min(top,y);bottom=Math.max(bottom,y)
   if(px!==undefined){
    const dx=x-px,dy=y-py,dist=Math.hypot(dx,dy),steps=Math.ceil(dist*45)
    const bin=(Math.atan2(dy,dx)*4/Math.PI+4)%4,base=Math.floor(bin),f=bin-base
    for(let j=0;j<steps;j++){
     const t=(j+.5)/steps,u=px+t*dx,b=py+t*dy,weight=dist/steps
     mark(u,b,20,0,weight*22)
     mark(u,b,6,400+36*base,weight*6*(1-f))
     mark(u,b,6,400+36*((base+1)%4),weight*6*f)
    }
    len+=dist
   }else if(row.length===1)mark(x,y,20,0,1)
   px=x;py=y
  }
  length+=len
  const span=Math.max(right-left,bottom-top),gap=Math.hypot(row[0][0]-row.at(-1)[0],row[0][1]-row.at(-1)[1])/size
  if(span>.1){long++;if(gap>.94*len)straight++}
  parts.push({x:(left+right)/2,y:(top+bottom)/2,w:right-left,h:bottom-top,span,closed:span>.03&&gap<span*.35&&len>span*2.2})
 }
 let area=0,fold=0
 for(let i=0;i<544;i++){
  if(i<400){area+=Math.min(1,v[i]);fold+=Math.max(0,v[i]-1.8)}
  v[i]=Math.min(1,v[i])
 }
 v[544]=w/size;v[545]=h/size;v[546]=Math.min(1,length/12);v[547]=Math.min(1,parts.length/10)
 return {v,parts,length,straight,long,area,fold,size,aspect:Math.min(w,h)/size}
}
