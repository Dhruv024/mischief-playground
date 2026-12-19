import React from 'react'
import art from './hulk-art'

const parts={
 torso:'M174 196Q210 165 282 166Q356 168 395 198L404 278L383 306Q371 318 357 324L350 346L355 347L351 350Q366 370 381 399L384 414L393 423L386 422Q392 445 384 458Q428 476 419 495Q414 507 391 508Q370 524 342 502Q310 506 311 492L317 466L310 438L305 441L310 434L287 410L267 442L263 439L254 461Q266 500 251 501L234 505Q226 524 199 517Q153 511 155 495Q155 483 184 466Q178 443 192 422L186 423L196 414Q197 391 221 355L218 346L223 346L212 325Q190 316 172 293Z',
 head:'M225 174Q210 174 211 151Q213 140 223 149L210 111L214 95L225 83L239 74L227 70L261 67L288 54L279 62L332 64L328 69L359 91L345 88L360 115L351 111L346 150Q362 136 358 162Q356 173 347 175Q355 225 290 226Q222 226 225 174Z',
 upper0:'M189 195Q135 189 129 237Q113 249 108 276Q86 308 113 332Q143 354 164 321Q184 317 196 290L204 248L220 209Z',
 upper1:'M382 194Q432 190 435 239Q454 250 457 278Q480 305 454 330Q417 352 404 317Q381 310 373 287L364 231Z',
 lower0:'M108 277Q84 292 93 338L91 366L106 410Q111 422 147 423Q176 426 177 400L191 384Q191 350 165 346Q174 316 148 292Q126 264 108 277Z',
 lower1:'M453 275Q478 285 476 359L462 400Q453 418 418 415Q396 414 399 398L388 380Q389 354 403 345Q395 320 419 292Q434 272 453 275Z'
}
function Part({id}){
 return <use href="#hulkSource" clipPath={'url(#cut'+id+')'}/>
}
export default function Hulk(){
 return <svg className="drummer" viewBox="42 36 484 484" fill="none" strokeLinejoin="round">
 <defs>
 <image id="hulkSource" width="564" height="564" href={art}/>
 {Object.entries(parts).map(([id,d])=><clipPath key={id} id={'cut'+id}><path d={d}/></clipPath>)}
 </defs>
 <Part id="torso"/>
 {[0,1].map(i=><g key={i} className="apeArm">
 <Part id={'upper'+i}/>
 <g className="forearm"><Part id={'lower'+i}/></g>
 <path className="apeHit" transform={i?'translate(564 0) scale(-1 1)':''} stroke="#ffcf34" strokeWidth="8" strokeLinecap="round" d="M228 226L222 203M249 240L263 220M244 279L263 288"/>
 </g>)}
 <g className="apeFace">
 <Part id="head"/>
 <g className="apeMouth" stroke="#15210c" strokeWidth="3">
 <path fill="#80a404" stroke="none" d="M246 181H328V207H246Z"/>
 <path fill="#351321" d="M251 198Q255 177 288 177Q319 177 325 198Q288 217 251 198Z"/>
 <path fill="#fffce3" strokeWidth="2" d="M257 188Q287 168 318 188L313 193Q290 185 262 193Z"/>
 <path fill="#f46a71" strokeWidth="1.5" d="M264 202Q284 190 312 202Q289 211 264 202Z"/>
 </g>
 </g>
 </svg>
}
