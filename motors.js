import * as T from 'three'
import {RoundedBoxGeometry} from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Coordinates in metres, with the tail facing +Z. The painted panels use
// UV coordinates from the concept sheet, independently of the chase camera.
export function supercar(rival,texture,art){
 const root=new T.Group(),wheels=[],jets=[]
 const solid=color=>new T.MeshBasicMaterial({color,side:T.DoubleSide})
 const ink=solid(0x101324),rubber=solid(0x24283c),tread=solid(0x373e51)
 const paint=solid(rival?0x1a61e4:0xff272f),shadow=solid(rival?0x153798:0xa91f28)
 const highlight=solid(rival?0x70acfc:0xff7263),gold=solid(0xffce23),cream=solid(0xffedc3)
 const glass=solid(0x283958),steel=solid(0x6f80a2),alloy=solid(0xe6e2db)
 const wrap=new T.MeshBasicMaterial({map:art,side:T.DoubleSide})
 function mesh(geo,mat,x=0,y=0,z=0,parent=root){
  const part=new T.Mesh(geo,mat)
  parent.add(part);part.position.set(x,y,z)
  return part
 }
 function block(m,x,y,z,w,h,d,r=0,parent){
  return mesh(r?new RoundedBoxGeometry(w,h,d,2,r):new T.BoxGeometry(w,h,d),m,x,y,z,parent)
 }
 function disk(m,x,y,z,r,len,parent){
  const o=mesh(new T.CylinderGeometry(r,r,len,40),m,x,y,z,parent)
  o.rotation.x=Math.PI/2
  return o
 }
 // A row gives the left and right endpoints on the body and their paint coordinates.
 // Joining adjacent rows creates a continuous, curved shell with independent UV seams.
 function panel(m,rows){
  const points=[],uv=[],idx=[]
  for(const [l,r,y,z,u,v,end] of rows){
   const i=points.length/3
   points.push(l,y,z,r,y,z)
   if(m.map)uv.push(u/1672,1-v/941,end/1672,1-v/941)
   if(i)idx.push(i-2,i-1,i,i,i-1,i+1)
  }
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points,3))
  if(m.map)g.setAttribute('uv',new T.Float32BufferAttribute(uv,2))
  g.setIndex(idx);g.computeVertexNormals()
  return mesh(g,m)
 }
 function patch(m,...points){
  const g=new T.BufferGeometry()
  g.setAttribute('position',new T.Float32BufferAttribute(points.flat(),3))
  g.setIndex(points.length===4?[0,1,2,0,2,3]:[0,1,2]);g.computeVertexNormals()
  return mesh(g,m)
 }
 function loft(m,rings){
  // bevel the tops of the fenders and taper the rocker panels
  let last
  for(const [z,w,y,base,bevel] of rings){
   const ring=[[-w+.045,base,z],[-w,y-bevel,z],[-w+bevel,y,z],[w-bevel,y,z],[w,y-bevel,z],[w-.045,base,z]]
   if(last){
    for(let k=0;k<ring.length;k++){
     const j=(k+1)%ring.length
     patch(k===1||k===3?highlight:k===5?shadow:m,last[k],last[j],ring[j],ring[k])
    }
   }
   last=ring
  }
 }
 loft(paint,[[-2.17,.923,.473,.214,.058],[-1.76,1.011,.624,.205,.076],[-1.38,1.051,.753,.22,.06],
  [-.76,1.006,.728,.203,.085],[.24,1.012,.739,.206,.06],[1.09,1.097,.846,.305,.082],[1.84,1.084,.878,.341,.051],[2.069,1.048,.876,.364,.041]])
 block(paint,0,.332,-2.161,1.82,.272,.064,.032)
 block(ink,0,.257,-2.2,1.33,.141,.016)
 block(ink,0,.26,-.16,1.82,.126,3.14,.025)
 block(ink,0,.35,1.44,1.62,.138,1.173)
 // A raked windshield and a low, slightly crowned roof.
 panel(glass,[[-.89,.89,.731,-1.22],[-.728,.728,1.19,-.43],[-.69,.69,1.219,-.351]])
 for(const s of [-1,1]){
  patch(ink,[s*.893,.725,-1.2],[s*.746,1.204,-.43],[s*.748,1.203,.358],[s*.972,.736,.931])
  patch(glass,[s*.893,.755,-1.12],[s*.763,1.167,-.4],[s*.777,1.172,.282],[s*.964,.768,.738])
  patch(steel,[s*.883,.872,-.89],[s*.783,1.155,-.364],[s*.78,1.154,-.201])
  patch(paint,[s*.746,1.21,.339],[s*.957,.73,.381],[s*1.04,.786,1.2],[s*.86,1.004,1.28])
  block(shadow,s*1.004,.235,0,.087,.101,2.06,.023)
  block(ink,s*1.034,.171,0,.094,.041,2.075)
  block(paint,s*1.026,.293,-.03,.07,.046,2.014)
  if(!rival){
   patch(ink,[s*1.039,.606,.221],[s*1.1,.721,1.06],[s*1.063,.386,.945],[s*1.038,.463,.54])
  }else{
   block(gold,s*1.048,.383,.016,.011,.059,1.997)
  }
  // Mirrors are separate so the reflections and dark border read during turns.
  block(ink,s*.98,.958,-.457,.398,.064,.123,.026).rotation.z=s*.43
  block(ink,s*1.105,1.007,-.441,.317,.178,.194,.06).rotation.z=-s*.06
  block(paint,s*1.105,1.008,-.428,.299,.158,.192,.047).rotation.z=-s*.06
  block(ink,s*1.105,1.006,-.32,.269,.126,.02,.01)
  block(steel,s*1.105,1.006,-.309,.25,.111,.01)
  patch(solid(0xa4c8ef),[s*1.012,.953,-.302],[s*1.172,1.059,-.302],[s*1.2,1.059,-.302],[s*1.078,.953,-.302])
  block(cream,s*.69,.609,-1.783,.355,.036,.186,.015).rotation.x=-.38
 }
 if(!rival){
  // Roof, rear glass with seven slats, and the deck beneath the bridge wing.
  panel(wrap,[[-.579,.579,1.242,-.36,713,463,932],[-.667,.667,1.247,-.29,699,466,946],
   [-.733,.733,1.226,.04,687,476,961],[-.753,.753,1.19,.364,679,491,970]])
  block(ink,0,1.236,-.38,1.18,.021,.038,.01)
  panel(ink,[[-.761,.761,1.192,.35],[-.909,.909,.89,1.636]])
  for(let i=0;i<7;i++){
   const z=.36+.176*i,h=1.181-.0421*i,w=.642+i*.016
   block(glass,0,h,z+.085,2*w,.032,.184).rotation.x=.234
   // Hard-edged sky reflections on the engine slats.
   block(steel,0,h+.007,z+.159,2*w,.007,.012)
   block(ink,0,h-.006,z+.17,2*w,.024,.022)
   const left=-.154-i*.003,right=.156+i*.002
   patch(steel,[left,h+.042,z],[right,h+.042,z],[right+.012,h+.007,z+.145],[left-.012,h+.007,z+.145])
  }
  for(const s of [-1,1]){
   const rail=(l,r,h,z)=>[s*l,s*r,h,z]
   panel(paint,[rail(.616,.765,1.198,.338),rail(.773,.93,.89,1.623)])
   panel(shadow,[rail(.735,.75,1.201,.34),rail(.874,.889,.899,1.62)])
   panel(cream,[rail(.665,.678,1.2,.345),rail(.719,.729,1.092,.789)])
   patch(ink,[s*.766,1.2,.348],[s*.775,1.2,.348],[s*.942,.896,1.622],[s*.93,.896,1.622])
   // Shoulders flank the rear engine cover.
   panel(paint,[rail(.759,.86,1.001,1.194),rail(.781,.937,.951,1.384),rail(.814,1.054,.899,1.803)])
   panel(cream,[rail(.865,.906,.955,1.388),rail(.924,1.014,.902,1.793)])
   patch(shadow,[s*.854,1.001,1.194],[s*1.057,.899,1.803],[s*1.096,.786,1.809],[s*.995,.782,1.194])
  }
  panel(wrap,[[-.887,.887,.919,1.572,581,604,1067],[-.887,.887,.912,2.058,581,641,1067]])
  for(const s of [-1,1]){
   panel(paint,[[s*.88,s*.935,.915,1.577],[s*.88,s*1.003,.905,1.809],[s*.88,s*1.043,.902,2.052]])
   panel(shadow,[[s*.864,s*.901,.912,1.69],[s*.936,s*1.023,.903,2.052]])
  }
  // Tail lamp panel curves from the top edge of the deck to the lower bumper.
  panel(wrap,[[-1.014,1.014,.921,2.039,497,641,1150],
   [-1.043,1.043,.903,2.072,474,647,1173],[-1.06,1.06,.85,2.084,466,665,1178],
   [-1.088,1.088,.648,2.087,457,731,1185],[-1.078,1.078,.543,2.09,456,765,1186],
   [-1.069,1.069,.518,2.094,457,771,1185],[-1.062,1.062,.463,2.105,460,792,1182]])
  for(const s of [-1,1]){
   const l=s<0?461:920,r=s<0?722:1181
   panel(wrap,[[s<0?-1.062:.29,s<0?-.29:1.062,.465,2.106,l,791,r],
    [s<0?-1.048:.29,s<0?-.29:1.048,.369,2.1,l+4,822,r-4],
    [s<0?-1.034:.29,s<0?-.29:1.034,.355,2.057,l+7,824,r-8]])
   block(ink,s*.678,.351,2.071,.749,.015,.078)
   panel(ink,[[s*1.077,s*1.088,.548,2.089],[s*1.058,s*1.069,.47,2.111],[s*1.042,s*1.051,.365,2.1]])
   patch(shadow,[s*1.032,.355,2.064],[s*1.062,.472,2.108],[s*1.119,.54,1.73],[s*1.07,.358,1.704])
   // Wing support has an inset shaded face and an outlined outer edge.
   const post=(l,r,y,z)=>[s*l,s*r,y,z]
   panel(shadow,[post(.897,.954,1.217,1.888),post(.9,1.037,.908,2.043)])
   panel(paint,[post(.95,.978,1.221,1.889),post(1.011,1.042,.9,2.04)])
   panel(ink,[post(.974,.984,1.223,1.89),post(1.039,1.05,.904,2.042)])
   panel(ink,[post(.891,.9,1.217,1.89),post(.895,.906,.903,2.043)])
   patch(paint,[s*.981,1.222,1.888],[s*1.044,.9,2.04],[s*1.052,.891,1.751],[s*.945,1.224,1.641])
   block(ink,s*.96,1.219,1.827,.071,.033,.156,.014)
   block(paint,s*.96,1.229,1.826,.055,.021,.149,.009)
  }
  block(ink,0,1.187,1.808,1.896,.052,.239,.025)
  block(paint,0,1.207,1.802,1.893,.047,.238,.023)
  panel(wrap,[[-.914,.914,1.232,1.692,542,532,1109],[-.945,.945,1.227,1.907,532,537,1118],
   [-.934,.934,1.211,1.944,529,544,1122],[-.908,.908,1.178,1.938,538,554,1114]])
  block(ink,0,1.23,1.692,1.831,.011,.02)
  block(ink,0,1.171,1.943,1.822,.011,.018)
 }else{
  panel(paint,[[-.72,.72,1.219,-.43],[-.754,.754,1.232,-.14],[-.749,.749,1.195,.398]])
  panel(gold,[[-.176,.176,1.223,-.43],[-.176,.176,1.237,-.14],[-.176,.176,1.201,.4]])
  panel(glass,[[-.72,.72,1.2,.398],[-.883,.883,.861,1.233]])
  panel(steel,[[-.349,.65,1.18,.465],[-.59,.727,1.018,.866]])
  panel(gold,[[-.177,.177,1.208,.399],[-.174,.174,.899,1.18]])
  panel(paint,[[-.978,.978,.891,1.221],[-1.046,1.046,.89,2.075]])
  panel(gold,[[-.177,.177,.902,1.221],[-.177,.177,.9,2.078]])
  panel(wrap,[[-1.014,1.014,.899,2.068,1011,416,1117],[-1.059,1.059,.829,2.103,1008,420,1120],
   [-1.063,1.063,.563,2.107,1008,437,1121],[-1.035,1.035,.394,2.129,1009,445,1121]])
  block(paint,0,.36,2.087,2.062,.16,.174,.062)
  block(gold,0,.406,2.179,.354,.09,.015)
  for(const s of [-1,1]){
   patch(paint,[s*.742,1.198,.395],[s*.884,.857,1.219],[s*1.012,.828,1.214],[s*.801,1.16,.392])
   block(ink,.626*s,.406,2.18,.34,.041,.011)
  }
  block(ink,0,.317,2.183,1.774,.108,.054,.013)
  block(ink,0,.875,2.105,1.984,.021,.012)
  for(const s of [-1,1]){
   block(ink,.798*s,1.001,1.804,.064,.32,.238,.026).rotation.x=-.2
   block(ink,s*1.007,1.168,1.831,.083,.107,.33,.021)
  }
  block(ink,0,1.149,1.794,2.061,.074,.35,.023)
  block(paint,0,1.173,1.799,1.995,.038,.335,.013)
  block(gold,0,1.183,1.812,.32,.028,.341)
 }

 // The wheel and its tread turn as a single unit. Batch the geometry once per axle.
 for(const side of [-1,1])for(const z of [-1.37,1.665]){
  const hub=new T.Group()
  root.add(hub);wheels.push(hub)
  hub.position.set(side*(z>0?.882:.923),.374,z)
  hub.rotation.y=side*Math.PI/2
  disk(ink,0,0,0,.378,.414,hub)
  disk(tread,0,0,0,.38,.363,hub)
  for(let j=-2;j<=2;j++)disk(ink,0,0,j*.072,.382,.01,hub)
  disk(rubber,0,0,.21,.333,.02,hub)
  disk(alloy,0,0,.223,.276,.017,hub)
  disk(ink,0,0,.236,.23,.014,hub)
  for(let i=0;i<5;i++){
   const a=i*Math.PI*2/5
   block(alloy,.134*Math.cos(a),.134*Math.sin(a),.248,.238,.06,.018,0,hub).rotation.z=a
  }
  disk(rubber,0,0,.26,.068,.017,hub)
  disk(gold,0,0,.27,.044,.009,hub)
 }
 // The exhaust surrounds are recessed in the sill. Triangular tongues run down
 // the plume in local 3D space, with separate lengths for the core and corona.
 block(ink,0,.383,2.111,.604,.168,.074,.032)
 const jetShape=[[-.12,0],[-.263,.036],[-1.22,.51],[-.723,.38],[-1.35,.955],[-.69,.801],
   [-.87,1.09],[.08,.936],[.83,1.08],[.669,.771],[1.18,.872],[.65,.344],[1.028,.502],[.316,.039],[.14,0]]
 const flare=new T.ShapeGeometry(new T.Shape(jetShape.map(([x,y])=>new T.Vector2(x,y))))
 flare.rotateX(Math.PI/2)
 const blaze=[solid(0x009afa),solid(0x23f9ff),solid(0xfffef8)]
 for(const [i,m] of blaze.entries()){
  m.transparent=true;m.depthWrite=false;m.opacity=i===0?.38:1
 }
 const nozzles=rival?[-.1,.1]:[-.167,0,.167]
 for(const x of nozzles){
  const y=.38
  disk(ink,x,y,2.13,.081,.081)
  disk(steel,x,y,2.173,.074,.012)
  disk(alloy,x,y,2.182,.067,.01)
  disk(ink,x,y,2.189,.059,.009)
  disk(rubber,x,y-.004,2.196,.048,.008)
  const jet=new T.Group()
  jet.position.set(x,y-.002,2.202);root.add(jet);jets.push(jet)
  for(let i=0;i<3;i++){
   const tongue=mesh(flare,blaze[i],0,.009*i,0,jet)
   tongue.scale.set([.13,.11,.066][i],1,[.92,.864,.733][i]);tongue.renderOrder=4+i
  }
 }
 const spark=new T.Shape()
 spark.moveTo(0,1)
 for(const [x,y] of [[.16,.19],[.78,0],[.16,-.19],[0,-1],[-.16,-.19],[-.78,0],[-.16,.19],[0,1]])spark.lineTo(x,y)
 const flecks=new T.Group();root.add(flecks)
 const glint=new T.ShapeGeometry(spark)
 if(!rival)for(let i=0;i<5;i++){
  const star=mesh(glint,gold,0,0,0,flecks)
  mesh(glint,cream,0,0,.075,star).scale.setScalar(.5)
 }
 const shade=texture(512,640,c=>{
  c.fillStyle='#1c305dc7'
  c.beginPath();c.roundRect(13,50,483,557,48);c.fill()
  c.fillStyle='#131c3bde'
  c.beginPath();c.roundRect(137,94,361,486,21);c.fill()
  c.fillStyle='#131733'
  for(const x of [150,408]){c.beginPath();c.roundRect(x,464,82,117,17);c.fill()}
 })
 const footprint=mesh(new T.PlaneGeometry(3.08,4.84),new T.MeshBasicMaterial({map:shade,transparent:true,depthWrite:false}),-.374,.018,-.055)
 footprint.rotation.x=-Math.PI/2
 return {root,wheels,update(distance,t,boost,run){
  flecks.visible=boost>.52
  if(flecks.visible)flecks.children.forEach((star,i)=>{
   const u=(t*1.57+i*.41)%1
   star.position.set((i%2?1:-1)*(.31+.218*u),.352+.047*Math.sin(9*i+u*3),2.219+.312*u)
   star.scale.setScalar((i<2?.074:.041)*Math.sin(Math.PI*u))
  })
  wheels.forEach(w=>w.rotation.z=-Math.sign(w.position.x)*distance/.38)
  const nitro=boost>.08
  if(jets[0].visible||nitro||run){
   const colors=nitro?[0x009afa,0x23f9ff,0xfffef8]:[0xff2700,0xff8610,0xffea84]
   blaze.forEach((m,i)=>m.color.setHex(colors[i]))
  }
  jets.forEach((jet,i)=>{
   jet.visible=nitro||run&&(t%1.68<.125||t<.31)
   if(!jet.visible)return
   const pulse=.809+.082*Math.sin(51*t+4*i)+.04*Math.sin(t*91)
   jet.rotation.y=jet.position.x*1.04+.024*Math.sin(48*t+i)
   jet.rotation.x=.05
   const w=rival?.44:nitro?1:.63
   jet.scale.set(w*(1+.07*Math.sin(t*54+i)),1,(.27+boost*.81)*pulse*(rival?.44:1))
  })
 }}
}

