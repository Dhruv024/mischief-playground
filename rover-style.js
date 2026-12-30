export const roverStyles=`
.hero:has(.roPark) .dcf-cta{padding-top:clamp(54px,5.2vw,77px)}
@media(min-width:821px){.hero:has(.roPark) :is(.d2,.d3){bottom:2.5%}.hero:has(.roPark) .d3{right:7%}.hero:has(.roPark) .d2{left:7%}}
.roPark{--buddy:clamp(89px,9.3vw,131px);position:absolute;inset:0;z-index:4;pointer-events:none;overflow:clip;user-select:none;-webkit-user-select:none}
.roFriend{position:absolute;left:0;top:0;width:var(--buddy);aspect-ratio:210/256;--way:1;--pawPeriod:.48s;will-change:transform}
.roPark button{pointer-events:auto;cursor:pointer;margin:0;padding:0;color:#211a24;border:none;font:inherit}
.roPark button:focus-visible{outline:3px dashed #e85d33;outline-offset:4px}
.roPat{position:absolute;inset:9% 9% 4%;border-radius:44%;background:transparent;touch-action:pan-y}
.roSprite{display:block;position:absolute;inset:-10.35% -11% -4.6%;pointer-events:none;transform-origin:50% 94%;transition:rotate .19s,scale .2s}
.roPark svg.blob{display:block;width:100%;height:100%;overflow:visible;filter:drop-shadow(1.6px 1.8px #fffced) drop-shadow(-1.6px -1.6px #fffced)}
.roPat .blob>ellipse:first-child{display:none}
.roShadow{position:absolute;width:68%;height:7%;border-radius:50%;left:16%;bottom:2%;background:#54345226;rotate:-2deg}
[data-phase=night] .roShadow{background:#06081a75}
.roTag.roTag{position:absolute;top:46%;left:88%;display:flex;align-items:center;justify-content:center;gap:4px;padding:5px 10px;border:2px solid;border-radius:22px 25px 24px 20px;white-space:nowrap;background:#ffe471;box-shadow:0 2px #211a24;rotate:4deg;font-size:clamp(13px,1.15vw,17px);line-height:1.12;transition:scale .2s}
.roTag b{overflow:hidden;text-overflow:ellipsis;max-width:min(105px,20vw)}
.roTag svg{flex:none}
.roFriend[data-left] .roTag{left:auto;right:88%;rotate:-5deg}
.roPark[data-mood=love] .roTag,.roPark[data-mood=caught] .roTag{background:#ffcfda}
.roFriend[data-run] .roTag{opacity:0;pointer-events:none}
.roFriend[data-held] .roPat{cursor:grabbing}
.roFriend[data-held] .roSprite{rotate:9deg;translate:0 -8%}
.roPop{position:absolute;top:8%;left:81%;width:26%;pointer-events:none}
.roPop>svg{display:block;width:100%;animation:roSpark .58s alternate infinite ease-in-out}
.roPop em{display:block;font-weight:bold;font-size:17px;line-height:1.1;color:var(--ink);white-space:nowrap;animation:roSleep 1.6s infinite}
.roPop i{position:absolute;left:0;top:0;animation:roLove 1.2s both;--drift:27px}
.roPop i:nth-child(2){left:-116%;animation-delay:.1s;--drift:-7px}
.roPop i:nth-child(3){left:-270%;top:14px;animation-delay:.17s;--drift:-20px}
.roPaw,.roBall{position:absolute;top:0;left:0;width:calc(var(--buddy)*.16);color:var(--ink);opacity:0}
.roBall{visibility:hidden;width:calc(var(--buddy)*.33);opacity:1;filter:drop-shadow(1px 2px white)}
.roPark .petRig{--tempo:2.5s}
.roFriend[data-run] .petRig{animation:roBounce calc(var(--pawPeriod)*.5) ease-in-out infinite;transform-origin:100px 230px}
.roFriend[data-run] .petHead{animation:roLook var(--pawPeriod) ease-in-out infinite alternate}
.roFriend[data-run] .petLeg{animation:roLeg var(--pawPeriod) infinite ease-in-out}
.roFriend[data-run] .petRig>g:has(>.petLeg)+g>.petLeg{animation-delay:calc(var(--pawPeriod)*-.5)}
.roFriend[data-run] .petArm{animation:roSwing var(--pawPeriod) infinite ease-in-out}
.roFriend[data-run] .petArm[data-side=right]{animation-delay:calc(var(--pawPeriod)*-.5)}
.roPark:is([data-mood=hi],[data-mood=wave]) .petArm[data-side=right]{animation:roHello .42s ease-in-out infinite alternate}
.roPark:is([data-mood=love],[data-mood=caught]) .petArm{animation:roYay .34s ease-in-out infinite alternate}
.roPark[data-mood=caught] .petRig{animation:roHop .52s ease 2;transform-origin:100px 232px}
.roPark[data-mood=nap] .petHead{animation:roDoze 2s infinite alternate ease-in-out}
.roPark[data-hold] *{animation-play-state:paused!important}
@keyframes roLeg{0%,100%{transform:translateY(-1px) rotate(19deg)}25%{transform:translateY(-13px) rotate(3deg)}50%{transform:rotate(-10deg)}75%{transform:translateY(2px)}}
@keyframes roSwing{0%,100%{transform:rotate(46deg)}50%{transform:rotate(-19deg)}}
@keyframes roBounce{0%,100%{transform:skewX(calc(var(--way)*-2deg))}50%{transform:translateY(-9px) skewX(calc(var(--way)*-4deg))}}
@keyframes roLook{from{transform:translateX(calc(var(--way)*6px)) rotate(-4deg)}to{transform:translateX(calc(var(--way)*8px)) rotate(4deg)}}
@keyframes roHello{from{transform:rotate(78deg)}to{transform:rotate(122deg)}}
@keyframes roYay{from{transform:rotate(62deg)}to{transform:rotate(107deg)}}
@keyframes roHop{40%{transform:translateY(-25px) rotate(-6deg)}80%{transform:scale(1.06,.92)}}
@keyframes roDoze{from{transform:rotate(5deg)}to{transform:rotate(12deg) translateY(5px)}}
@keyframes roSleep{0%{opacity:0}25%,65%{opacity:1}100%{opacity:0;transform:translate(10px,-20px)}}
@keyframes roSpark{to{transform:scale(.87) rotate(9deg)}}
@keyframes roLove{0%{opacity:0;transform:scale(.4)}22%,60%{opacity:1}100%{opacity:0;transform:translate(var(--drift),-45px) rotate(17deg)}}
@media(hover:hover){.roPat:hover .roSprite{scale:1.07;rotate:-4deg}.roTag:hover{scale:1.06}}
@media(max-width:820px){.roPark{--buddy:clamp(75px,19.6vw,91px)}.hero:has(.roPark) .dcf-cta{padding-top:88px}.roTag.roTag{padding:4px 7px}.hero:has(.roPark) :is(.d2,.d3){bottom:25%}}
@media(prefers-reduced-motion:reduce){.roPark *{animation:none!important;transition:none!important}}
`
