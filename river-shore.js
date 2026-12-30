import * as T from 'three'
import {ink,white,gold,red,wood,leaf,group} from './patch-models'
const {sin,cos,PI}=Math
// Each landmark has a single station on the course. Nothing below is
// recycled with the background foliage.
export function shoreline(b){
 const {batch,egg,bar,box,curve,cut,ring}=b
 const props={}
 function landmark(name,draw){
  const node=props[name]=new T.Group()
  batch(node,draw)
  return node
 }
 const green=0x358956,teal=0x237476,cream=0xffe3a4
 function post(x,y,z){
  bar(wood,[x,-.33,z],[x,y,z],.133,.028,.118)
  for(let j=0;j<3;j++)bar(cream,[x,y-.12-j*.058,z],[x,y-.161-j*.058,z],.149,.01)
 }
 function deck(w){
  for(const x of [-w+.32,0,w-.32])for(const z of [-.82,.82])post(x,1.37,z)
  for(let i=-2;i<=2;i++)box(0xe3904a,0,1,i*.413,2*w,.18,.4,.026)
 }
 // The original illustrated mill has a separate, articulated sail assembly.
 const mill=props.windmill=new T.Group()
 const rotor=group(mill,.346,3.879,.513)
 const beaconBulb=new T.Group()
 batch(beaconBulb,()=>egg(0xfff3ac,0,0,0,.143,.132,.119,0))
 landmark('skiff',()=>{
  deck(2.64)
  bar(wood,[0,.92,0],[0,5.928,0],.076,.022)
  cut(red,[[.093,5.8],[1.239,5.47],[.093,5.231]],.047,.045,.023)
  cut(white,[[-.106,5.24],[-.115,1.679],[-2.22,1.44],[-1.64,2.831]],0,.085,.036)
  cut(0x65d1ea,[[.131,4.976],[1.963,1.49],[.125,1.67]],0,.114,.028)
  cut(red,[[-2.6,1.114],[0,1.22],[2.55,1.143],[1.731,.346],[-1.846,.346]],-.459,1.259,.04)
  box(white,0,.749,.905,4.212,.126,.167,.019)
  ring(white,.74,1.176,1.224,.35,.117,.017)
 })
 landmark('lookout',()=>{
  deck(2.55)
  for(const x of [-1.44,1.44])for(const z of [-.788,.788])bar(wood,[x,1,z],[x,4.738,z],.118,.025)
  for(const s of [-1,1]){
   bar(wood,[s*1.44,1,.745],[-s*1.44,2.92,.745],.082,.017)
   box(0x31abb9,0,4.984,s*.61,3.886,.149,1.62,.034,[s*.486,0,0])
  }
  for(let j=0;j<4;j++)box(j%2?0xfd8b47:0xffbd5a,0,3.04+j*.195,0,3.432,.189,2.114,.019)
  ring(white,.5,3.69,1.123,.454,.147,.028)
  for(let j=0;j<4;j++)egg(red,.5+.454*cos(PI*j/2),3.69+.454*sin(PI*j/2),1.13,.164,.165,.169,.011)
 })
 for(const id of ['falls','grove','reef','cove'])props[id]=new T.Group()
 return {rotor,props,beaconBulb,animate(t){
  rotor.rotation.z=.67-t*1.62
  beaconBulb.position.set(.174+.366*sin(3*t),4.335,1.003)
  beaconBulb.scale.setScalar(.955+.51*cos(3*t))
 }}
}

