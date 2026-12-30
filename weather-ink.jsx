import React from 'react'

function Umbrella({x,y,colour,angle}){
 return <g transform={'translate('+x+' '+y+') rotate('+angle+')'}>
 <g className="wxShade">
 <path d="M0 -51v99q0 19 12 12" strokeWidth="4"/>
 <path fill={colour} d="M-73 1C-67-55 59-66 73 1Q56-9 39 2Q19-8 1 3Q-22-9-41 1Q-53-8-73 1Z"/>
 <path fill="#fff4cd" d="M-41 1Q-34-38 0-44Q-12-27 1 3Q-22-9-41 1ZM39 2Q38-27 0-44Q55-41 73 1Q56-9 39 2Z"/>
 <path d="M-51-20l9-6m16 0 7-6" stroke="white" strokeWidth="4"/>
 <circle cy="-46" r="4" fill={colour}/>
 </g></g>
}
function Snowcap({x,y,w}){
 return <g transform={'translate('+x+' '+y+') scale('+w/100+' 1)'}>
 <path strokeWidth="2.1" fill="#fff" d="M2 0Q8-9 24-6Q33-14 52-7Q69-10 78-6Q101-6 99 6C98 16 88 4 87 11C84 25 75 21 76 11Q76 5 62 7T36 6Q24 3 20 11T10 10Q-2 9 2 0Z"/>
 <path d="M24 4l12-1m30 0 10 1" stroke="#c3eaff"/>
 </g>
}
export function LetterWeather({placed,layout,cap}){
 const x=layout.x,w=layout.w
 if(x.length!==8||placed.length<6)return null
 return <>
 <g className="wxInk wxBrolly">
 <Umbrella x={placed[0].x} y={-cap-10} colour="#ff644c" angle={-9}/>
 <Umbrella x={placed[5].x} y={-cap-6} colour="#ffd34e" angle={9}/>
 </g>
 <g className="wxInk wxSnow">
 {[0,2,3,4,5,6,7].map(i=><Snowcap key={i} x={x[i]+w[i]*(i===0?.53:i===4?.05:.12)} y={-cap} w={w[i]*(i===4?.24:i===0?.42:.75)}/>)}
 <g transform={'translate('+(x[3]+w[3]/2)+' '+(-cap-7)+')'}>
 <path d="M-15-20l-16-13m4 4-9 1m51 10 17-13m-5 4 8 1"/>
 <ellipse cy="-13" rx="22" ry="17" fill="white"/><circle cy="-41" r="17" fill="white"/>
 <path fill="#fb6556" d="M-18-25Q0-21 17-27L17-19L7-17L14-6L6-5L0-16L-17-18Z"/>
 <path fill="#59bde9" d="M-19-46q3-30 29-11l7 7 1 7Z"/><circle fill="white" cx="11" cy="-61" r="5"/>
 <path d="M-9-39v2m14-2v2" strokeWidth="4"/><path fill="#ffa132" strokeWidth="1.8" d="M-2-36l-13 3 13 1Z"/>
 </g></g>
 <g className="wxInk wxGust" transform={'translate('+(x[3]+w[3]*.55)+' '+(-cap-45)+')'}>
 <path d="M0 0l7 48" strokeWidth="5"/><g className="wxSpin">
 {['#ff6664','#ffdb4a','#86d594','#8cccfb'].map((fill,i)=><path key={fill} transform={'rotate('+i*90+')'} d="M0 0L-8-29L13-21Q14-7 0 0Z" fill={fill}/>)}</g>
 <circle r="5" fill="#fff8ee"/>
 </g></>
}
