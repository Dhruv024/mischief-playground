import * as T from 'three'
import original from './patch-postcard.webp'
import extras from './river-islands.webp'
import {group} from './patch-models'

// UV coordinates in pixels of the approved painting. The camera at the
// dock is the reference projection. Model depth makes the painted surfaces
// foreshorten and turn around their own joints while steering.
const curvePath=document.createElementNS('http://www.w3.org/2000/svg','path')
const paper=0xfff2de
function surface(mat,d,origin,k,depth,atlas=1672){
 const outline=[]
 if(typeof d==='string'){
  curvePath.setAttribute('d',d)
  const len=curvePath.getTotalLength(),steps=Math.ceil(len/3.2)
  for(let i=0;i<steps;i++){
   const p=curvePath.getPointAtLength(len*i/steps)
   outline.push(new T.Vector2(p.x,p.y))
  }
 }else for(const [x,y] of d)outline.push(new T.Vector2(x,y))
 const points=[],uv=[],faces=[]
 function vertex(p){
  const z=depth(p.x,p.y)
  const x=(p.x-origin[0])*k,y=(origin[1]-p.y)*k
  const f=1-z*.084
  points.push(x*f,y*f,z)
  uv.push(p.x/atlas,1-p.y/(atlas===1672?941:atlas))
  return points.length/3-1
 }
 const indices=outline.map(vertex)
 const triangles=T.ShapeUtils.triangulateShape(outline,[])
 function split(a,b,c){
  const u=outline[a],v=outline[b],w=outline[c]
  const lengths=[u.distanceToSquared(v),v.distanceToSquared(w),w.distanceToSquared(u)]
  const biggest=Math.max(...lengths)
  if(biggest<1050){faces.push(indices[a],indices[b],indices[c]);return}
  if(lengths[0]!==biggest)return split(b,c,a)
  const midpoint=u.clone().lerp(v,.5),i=outline.length
  outline.push(midpoint);indices.push(vertex(midpoint))
  split(a,i,c);split(i,b,c)
 }
 triangles.forEach(tri=>split(...tri))
 const g=new T.BufferGeometry()
 g.setAttribute('position',new T.Float32BufferAttribute(points,3))
 g.setAttribute('uv',new T.Float32BufferAttribute(uv,2));g.setIndex(faces)
 return new T.Mesh(g,mat)
}
export function paintKit(world,U,registry,turnRiver,finish,texture){
 const maps=new Map()
 function material(url,effect){
  if(!maps.has(url)){
   const sheet=texture(url)
   registry.push(sheet);maps.set(url,sheet)
  }
  const map=maps.get(url)
  const m=new T.ShaderMaterial({
   side:T.DoubleSide,defines:effect?{[effect]:1}:{},uniforms:{...U,sheet:{value:map}},
   vertexShader:turnRiver+`varying vec2 coord; varying float z;
   void main(){
    coord=uv;
    vec4 p=modelMatrix*vec4(position,1.);
    z=p.z;p.x+=bend(z);
    gl_Position=projectionMatrix*viewMatrix*p;
   }`,
   fragmentShader:finish+`
    uniform sampler2D sheet;uniform float t; varying vec2 coord; varying float z;
    void main(){
     vec2 st=coord;
     #ifdef EDDY
      vec2 center=vec2(930./1672.,1.-369./941.);
      vec2 span=vec2(110./1672.,20./941.);
      vec2 p=(coord-center)/span;
      float radius=length(p);
      st.y+=.0014*sin(12.*p.x+6.*t)*smoothstep(.65,.84,radius);
     #endif
     vec4 texel=texture2D(sheet,st);
     if(texel.a<.44)discard;
     #ifdef EDDY
      // Keep the painted outer foam steady, spin the inner current around the drain.
      float phase=atan(p.y,p.x+.0001)+radius*13.+t*4.3;
      float curl=sin(phase)+.13*cos(phase*3.);
      vec3 ink=mix(vec3(.02,.27,.52),vec3(.16,.64,.82),radius+.09*curl);
      float line=smoothstep(.78,.97,curl+.11*sin(radius*49.-t*5.));
      ink=mix(ink,vec3(.84,.953,.952),line*smoothstep(.06,.24,radius));
      texel.rgb=mix(ink,texel.rgb,smoothstep(.62,.87,radius));
     #endif
     #ifdef FOAM
      if(texel.r<.42&&texel.g-texel.r>.21)discard;
     #endif
     #ifdef CASCADE
      vec2 px=vec2(coord.x,1.-coord.y)*vec2(1672.,941.);
      float water=smoothstep(.085,.25,texel.b-texel.r)*smoothstep(.51,.77,texel.g);
      float flow=sin(px.y*.16-13.*t+sin((px.x+.21*px.y)*.42)*3.);
      texel.rgb=mix(texel.rgb,vec3(1.,.99,.93),water*smoothstep(.78,.97,flow)*.48);
     #endif
     gl_FragColor=vec4(finish(texel.rgb,z),1.);
    }`
  })
  registry.push(m)
  return m
 }
 const art=material(original),extra=material(extras)
 const hero=group(world),pose=group(hero,.17,-.666,1.65)
 pose.rotation.x=-.175
 const unit=.00889
 function part(parent,d,x,y,depth,ox=866,oy=887){
  const a=surface(art,d,[x,y],unit,depth)
  parent.add(a);a.position.set((x-ox)*unit,(oy-y)*unit,0)
  return a
 }
 part(pose,'M682 754 Q692 690 770 607 Q865 569 979 625 Q1048 683 1052 752 L1047 783 1035 791 1013 879 Q847 895 731 882 L694 791 685 790 Z',866,887,
 (x,y)=>.21-.000012*(x-865)**2-.00155*Math.max(0,755-y))
 const head=group(pose,2*unit,283*unit,.018)
 const crown=new T.Mesh(new T.SphereGeometry(1,22,15),new T.MeshBasicMaterial({color:paper}))
 crown.scale.set(.745,.63,.19);crown.position.set(-.063,.552,-.18);head.add(crown)
 part(head,'M782 526 L791 503 898 493 960 577 Q940 625 884 624 Q813 614 790 593 Q768 575 782 526Z',868,604,
 (x,y)=>.075+.174*Math.max(0,1-((x-863)/115)**2-((y-547)/85)**2),868,604)
 const hat=part(head,'M782 543 C764 526 742 487 762 470 Q768 463 787 462 C819 456 832 415 887 417 Q928 415 955 460 Q970 457 987 458 Q998 458 988 509 Q1048 529 1035 557 Q1016 600 949 596 Q924 552 909 549 Q817 488 783 510Z',866,518,
 (x,y)=>.264-.000007*(x-885)**2,868,604)
 for(const d of ['M776 554 Q743 544 745 547 Q747 541 780 550Z','M778 562 L751 559 Q748 552 778 558Z','M784 572 L749 582 Q748 577 783 569Z','M926 589 L970 598 970 602 926 592Z']){
  part(head,d,868,604,()=>.16,868,604)
 }
 const blink=group(head,-.492,.623,.26)
 const lid=new T.Mesh(new T.SphereGeometry(1,18,12),new T.MeshBasicMaterial({color:paper}))
 lid.scale.set(.189,.24,.039);blink.add(lid)
 const closed=new T.Mesh(new T.CylinderGeometry(.016,.016,.27,8),new T.MeshBasicMaterial({color:0x201825}))
 closed.position.z=.044;closed.rotation.z=1.45;blink.add(closed)
 const scarf=part(pose,'M913 626 Q972 600 993 621 L962 645 Q949 650 937 646 L959 678 Q958 685 945 684 Q923 684 912 646Z',907,637,
 (x,y)=>.037-.0007*(x-906))
 const alert=group(head)
 for(const d of ['M718 451 L733 437 752 463 745 472Z','M704 472 L737 484 734 493 701 487Z','M701 508 L733 506 738 515 706 527Z'])
  part(alert,d,868,604,()=>.12,868,604)
 const oars=[
  part(pose,'M544 765 Q613 699 632 706 L719 638 Q708 625 738 612 Q753 606 769 624 L763 647 Q746 660 732 656 L651 723 Q651 753 605 782Z',741,639,(x,y)=>.028+(741-x)*.00116),
  part(pose,'M978 651 Q973 627 995 621 Q1015 624 1024 649 L1023 660 1094 720 Q1115 720 1175 767 L1130 790 Q1078 755 1082 732 L1007 666 Q989 667 978 651Z',998,645,(x,y)=>.044+(x-998)*.00122)
 ]
 const splashes=[]
 for(const [d,x,y] of [
  ['M465 721 Q479 701 524 735 C484 692 512 672 546 722 Q550 714 577 767 Q599 759 613 781 Q642 766 654 784 Q621 805 529 791 L543 781 Q487 789 473 773 L503 780 Q453 751 465 721Z',548,779],
  ['M1112 790 Q1128 782 1142 789 Q1152 774 1169 766 C1164 707 1217 681 1195 730 C1244 682 1269 723 1205 769 C1263 746 1299 798 1214 784 Q1184 816 1132 802Z',1170,789],
  ['M439 675 Q453 649 487 692 Q487 712 448 690Z',462,679],
  ['M503 640 Q522 616 543 665 Q542 687 504 656Z',526,651],
  ['M564 679 Q579 671 583 699 Q575 716 564 679Z',573,689],
  ['M1167 664 Q1168 631 1198 623 Q1221 619 1207 645 Q1178 677 1167 664Z',1191,647],
  ['M1123 690 Q1131 661 1143 665 Q1152 676 1134 699 Q1121 700 1123 690Z',1132,681],
  ['M1218 688 Q1238 646 1267 660 Q1288 684 1220 694Z',1244,677]
 ]){
  const a=part(pose,d,x,y,()=>.474)
  a.userData.home=a.position.clone();splashes.push(a)
 }
 const shark=surface(art,'M27 870 Q23 824 89 792 Q80 740 51 677 Q42 653 80 655 Q152 665 203 719 Q272 690 342 700 C390 710 365 832 346 816 L338 807 327 851 344 837 Q349 847 321 892 L281 905 191 900 Q136 875 85 882Z',[190,894],.00925,
 (x,y)=>.36-.000011*(x-187)**2-.000005*(y-784)**2)
 world.add(shark)
 const foamArt=material(original,'FOAM')
 const rock=surface(foamArt,'M191 561 L246 537 Q299 456 362 477 Q386 410 458 403 Q522 404 550 467 Q598 401 648 472 L677 482 658 502 595 505 590 529 520 547 477 548 468 571 329 584 202 579Z',[435,537],.00894,(x,y)=>.27-.000019*(x-436)**2+(y-496)*.002)
 const log=surface(foamArt,'M1102 526 L1150 507 Q1144 489 1174 471 Q1184 458 1211 465 L1327 493 1331 476 Q1303 461 1319 439 Q1334 442 1339 461 Q1368 441 1380 456 Q1374 482 1341 480 L1336 499 1381 508 Q1428 516 1416 552 L1468 562 1457 591 1280 590 1180 567 1101 540Z',[1287,552],.0126,(x,y)=>(x-1280)*.003-.000045*(y-522)**2)
 // Paint the spiral on a shallow tilted bowl, so it stays legible at grazing angles.
 const eddy=surface(material(original,'EDDY'),'M786 371 Q803 350 842 350 Q926 334 1018 347 Q1059 350 1071 372 Q1055 393 983 395 Q875 404 798 382Z',[930,373],.016,
   (x,y)=>.009*(y-373)-.047*Math.max(0,1-((x-930)/115)**2-((y-370)/20)**2))
 const objects=[rock,log,eddy]
 function sprite(col,row,w){
  const x=col*418,y=row*418
  const x1=x+1,x2=x+417,y1=y+1,y2=y+415
  const obj=surface(extra,[[x1,y1],[x2,y1],[x2,y2],[x1,y2]],[x+209,y+397],w/418,(u,v)=>w*(.115-((u-x-209)/418)**2*.34-((v-y-240)/418)**2*.21),1254)
  return obj
 }
 const set={palm:sprite(0,1,5.64),tree0:sprite(1,1,4.8),tree1:sprite(1,1,5.2),tree2:sprite(2,1,4.64),pier:sprite(1,0,5.86),beacon:sprite(0,0,6.4),windmill:sprite(2,0,6.16),island:sprite(2,2,10)}
 set.coconut=surface(extra,'M14 658 L13 433 294 433 307 560 Q271 539 241 557 L245 566 246 589 239 615 228 610 211 604 181 610 151 639 141 678 163 700 171 693 178 737 126 761 38 747 12 688Z',[106,740],.029,
   (x,y)=>.26*Math.sin((y-451)*.012)-.000025*(x-162)**2,1254)
 set.hut=surface(art,'M84 221 L177 132 369 108 377 104 378 42 Q364 20 388 27 L390 41 Q402 35 423 50 L462 57 431 66 455 76 388 74 386 103 402 104 492 230 480 236 463 231 462 297 484 297 486 329 502 332 505 297 531 298 531 331 541 332 541 302 571 302 570 336 580 337 580 353 568 354 568 395 536 396 537 357 497 360 497 385 464 387 464 362 430 365 430 391 402 392 400 418 360 420 360 366 336 367 336 395 302 398 302 368 288 368 288 414 263 414 260 368 167 362 100 347Z',[346,410],.0227,(x,y)=>1.25-Math.abs(x-392)*.0054-(405-y)*.002)
 // Sample an unobstructed neighbouring strip of roof beneath the palm.
 const roof=set.hut.geometry.attributes.uv
 for(let i=0;i<roof.count;i++){
  const px=roof.getX(i)*1672,py=(1-roof.getY(i))*941
  if(px>=155&&px<355&&py>=109&&py<=218)roof.setX(i,(px+Math.max(0,345-px)*.42)/1672)
 }
 // Trace the cascade inside the cliffs, following the jagged foam and rock edges.
 set.falls=surface(material(original,'CASCADE'),'M1254 294 Q1263 233 1304 194 L1378 187 1390 173 1441 172 1460 151 1504 143 1558 133 1594 120 1628 115 1648 125 1670 118 1670 301 Q1584 303 1502 341 L1480 353 Q1417 350 1378 342 L1354 333 1314 324 1283 314Z',[1465,348],.033,(x,y)=>.36-Math.abs(x-1480)*.002)
 set.bush=surface(extra,'M452 760 L452 671 477 660 526 674 548 662 578 673 591 688 589 701 581 728 565 747 518 758Z',[523,743],.024,()=>.08,1254)
 const wing=set.bush.clone()
 wing.scale.set(-.83,.91,1);wing.position.set(2.04,.02,-.02);set.bush.add(wing)
 set.pebble=surface(extra,'M956 404 Q979 347 1022 376 Q1037 386 1041 405 Q999 413 956 404Z',[999,408],.015,()=>.02,1254)
 set.flower=surface(art,'M0 292 Q10 282 21 288 Q30 268 48 290 Q79 267 77 304 Q105 292 102 324 Q123 326 110 342 Q131 364 109 371 L143 393 93 383 69 398 48 370 0 377Z',[61,380],.024,()=>.1)
 objects[3]=sprite(0,2,3.09)
 const beast=sprite(1,2,5.45)
 world.add(beast)
 registry.push(...[...Object.values(set),...objects.filter(Boolean)].map(a=>a.geometry))
 return {hero,head,hat,blink,scarf,alert,oars,splashes,shark,objects,set,beast}
}

