export const skyStyles=`
.wxScene,.wxAir{position:absolute;inset:0;overflow:hidden;pointer-events:none;width:100%;height:100%}
.wxScene{--sun:#ffda4d;--puff:#fffefa;color:#25212a;z-index:1}
.wxScene:is([data-sky=rain],[data-sky=rain-wind]){--puff:#d1e5fa}
.wxScene[data-sky=snow]{--puff:#e6f4ff}
[data-phase=night] .wxScene{--puff:#8092bb}
.wxAir{z-index:3}
.wxLocal{padding:0!important;color:#201926;background:#fffbf0;border-radius:25px;border:3px solid;box-shadow:4px 6px #211a24;width:min(385px,93vw);max-height:88dvh;overflow:auto}
.wxForm{text-align:center;padding:24px 21px 20px;font-family:inherit;font-size:15px}
.wxForm h2{margin:0 0 8px;font-size:25px;color:#211a24}
.wxForm p{margin:0 0 17px;line-height:1.4}
.wxForm button,.wxForm input{border:2px solid #211a24;border-radius:19px;background:white;color:#211a24;padding:8px 13px;font:inherit;min-width:0}
.wxForm button{font-weight:bold;box-shadow:0 2px #211a24}.wxForm button:active{translate:0 2px;box-shadow:none}
.wxForm button.wxHere{background:#ffde54;width:100%}.wxForm .wxX{position:absolute;right:12px;top:11px;padding:0;width:30px;height:30px;font-size:21px}
.wxForm form,.wxChoice{display:flex;gap:6px;justify-content:center;margin:12px 0}
.wxForm form input{flex:1;width:100%;font-size:16px}
.wxForm .wxCity{width:100%;margin:5px 0;font-size:14px}
.wxForm form button,.wxForm .wxCity:hover{background:#bce6ff}
.wxForm small{display:block;margin-top:14px;line-height:1.45;font-size:12px;color:#514858}
.wxForm a{color:inherit;text-decoration:underline}
.wxForm [role=status]{font-size:14px}
[data-phase=night] .wxScene .wxBirds{display:none}

.wxScene svg{position:absolute;overflow:visible;display:block}
.wxStar{position:absolute;background:#ffeb95;width:6px;height:9px;clip-path:polygon(45% 0,60% 40%,100% 50%,60% 63%,50% 100%,38% 59%,0 50%,40% 39%);animation:wxBlink 2s ease-in-out infinite alternate}
.wxSun{width:clamp(50px,7.1vw,118px);left:66%;top:5%;animation:wxBob 4.2s ease-in-out infinite alternate;filter:drop-shadow(0 0 14px #ffdd7788)}
.wxRays,.wxSpin{transform-box:fill-box;transform-origin:center;animation:wxSpin 49s linear infinite}
.wxSpin{animation-duration:1.1s}
.wxCloud{width:clamp(65px,10vw,170px);animation:wxDrift 15s ease-in-out infinite alternate}
.wxC0{left:20%;top:4%;width:8%;animation-delay:-7s;opacity:.78}
.wxC1{left:62%;top:3.5%;animation-delay:-3s}
.wxC2{left:80%;top:15%;width:6%;animation-delay:-12s;opacity:.67}
.wxC3{left:43%;top:6%;width:6%;animation-delay:-9s}
.wxC4{left:2%;top:29%;width:5%;opacity:.6}
@media(prefers-reduced-motion:no-preference){
 .wxScene:is([data-sky=wind],[data-sky=rain-wind]) .wxCloud{left:0;animation:wxSail 34s linear infinite;animation-delay:var(--wxLead)}
 .wxC0{--wxLead:-10s}.wxC1{--wxLead:-22s}.wxC2{--wxLead:-28s}.wxC3{--wxLead:-16s}.wxC4{--wxLead:-5s}
}
@keyframes wxSail{from{translate:-20vw 0}to{translate:105vw 0}}
[data-sky=wind] .wxC0{left:22%}
.wxBirds{width:5%;top:5%;left:44%;animation:wxDrift 8s ease-in-out infinite alternate-reverse}
.wxInk{display:none;pointer-events:none;stroke:#201926;stroke-linejoin:round;stroke-linecap:round;stroke-width:2.7;fill:none}
.hero:has(.wxScene:is([data-sky=rain],[data-sky=rain-wind])) .dcf-svg:not([data-story]) .wxBrolly,
.hero:has(.wxScene[data-sky=snow]) .dcf-svg:not([data-story]) .wxSnow,
.hero:has(.wxScene:is([data-sky=wind],[data-sky=rain-wind])) .dcf-svg:not([data-story]) .wxGust{display:inline}
.wxShade{transform-box:fill-box;transform-origin:50% 100%;animation:wxTip 3.2s infinite alternate ease-in-out}
@keyframes wxTip{from{rotate:-3deg}to{rotate:4deg}}
@keyframes wxBlink{from{opacity:.28}to{opacity:1}}
@keyframes wxBob{to{transform:translateY(7%) rotate(6deg)}}
@keyframes wxSpin{to{transform:rotate(1turn)}}
@keyframes wxDrift{from{translate:-2vw 0}to{translate:3vw 6%}}
@media(max-width:690px){
.wxSun{left:61%;top:5%;width:12vw}
.wxC0{width:11%;left:31%;top:4%}.wxC1{width:17%;left:60%;top:4%}.wxC2{width:10%;top:21%}.wxC3{width:9%;left:42%}.wxC4{display:none}
.wxBirds{display:none} .wxC3{left:35%;top:17%} [data-sky=wind] .wxC0{left:32%}
}
@media(min-width:691px) and (max-width:1000px){.wxC0{left:26%}.wxC1{left:64%}}
@media(prefers-reduced-motion:reduce){.wxScene *,.wxScene:after,.wxInk *{animation:none!important}}
`

