export const postStyles=`
.mpRoot{--pen:#241b25;--butter:#ffdc4f;--milk:#fffbed;color:var(--pen);font-family:inherit}
.mpRoot button{font:inherit;letter-spacing:normal;cursor:pointer;color:var(--pen);margin:0}
.mpRoot button:focus-visible{outline:3px dashed #319dd6;outline-offset:5px}
.mpDock{position:fixed;z-index:61;right:max(26px,env(safe-area-inset-right));bottom:calc(26px + env(safe-area-inset-bottom));width:240px;color:var(--pen);--box:90px;pointer-events:none}
body:has(dialog[open],.chaos,.menuSwitch[aria-expanded=true],.tryClose) .mpDock,body.brunoShow .mpDock{display:none}
.mpOpen{display:flex;align-items:center;justify-content:flex-start;gap:6px;position:relative;width:100%;height:77px;text-align:left;padding:0 8px 0 0;background:#fff5d8;border:2.6px solid var(--pen);border-radius:26px 20px 23px 19px;box-shadow:3px 5px var(--pen);animation:mpLand .5s both;pointer-events:auto;transition:translate .18s}
.mpOpen:after{content:"";position:absolute;inset:5px;border:1.5px dashed #df9158;border-radius:19px 14px 16px 13px;pointer-events:none}
.mpOpen>.mpParcel{width:var(--box);flex-shrink:0;z-index:1;animation:mpNudge 4.7s 1s infinite;transform-origin:50% 90%}
.mpLabel{display:flex;flex-direction:column;line-height:1.24;gap:4px;font-size:16px;white-space:nowrap;z-index:1}
.mpLabel>span{font-size:13px;color:#793722}
.mpLabel>span span{display:inline-block;margin-left:2px}
.mpFold{pointer-events:auto;position:absolute;top:-11px;right:-9px;width:29px;height:29px;border:2px solid var(--pen);border-radius:48%;background:white;box-shadow:1px 2px var(--pen);display:grid;place-content:center;font-size:21px!important}
.mpFolded{width:62px;--box:62px}
.mpFolded .mpOpen{padding:0;justify-content:center;border:none;box-shadow:none;background:none;height:auto;filter:drop-shadow(1px 2px white)}
.mpFolded .mpOpen:after{display:none}
@media(hover:hover){.mpOpen:hover{translate:0 -4px}.mpOpen:hover .mpLid{animation:mpJig .4s infinite}.mpFold:hover{background:#ffd852}.mpDone:hover{translate:0 -2px}}
.mpOpen:active,.mpDone:active{translate:0 2px}
.mpRoute{pointer-events:none;position:absolute;bottom:0;left:calc(var(--box)*-.5);width:calc(2*var(--box));height:calc(2.25*var(--box));transform-origin:50% 80%;animation:mpFlight 4.55s linear both}
.mpDrift{width:100%;height:100%;position:relative;animation:mpSway 1.05s ease-in-out infinite alternate;transform-origin:50% 69%}
.mpFlyer,.mpCargo{position:absolute;width:100%;top:0;left:0;animation:mpEscape 4.55s ease-in both}
.mpCargo{width:50%;left:25%;top:auto;bottom:0;animation:mpDrop 4.55s ease-in both}
.mpMode0 .mpFlyer,.mpMode1 .mpFlyer{top:1%}
.mpMode0 .mpFlyer:after{content:'';position:absolute;left:38%;top:75%;width:26%;height:29%;border-inline:2.7px solid var(--pen);transform:perspective(90px) rotateX(-28deg);z-index:-1}
.mpMode1 .mpRoute{animation-name:mpFloat}
.mpMode1 .mpDrift{transform-origin:50% 10%}

.mpFlying .mpDrift{--mpZoom:1.08;filter:drop-shadow(2px 2px 0 #fffcf0) drop-shadow(-2px -2px 0 #fffcf0)}

.mpFlying .mpDrift:after{content:"✦";position:absolute;right:2%;top:49%;font:bold 26px/1 sans-serif;color:#ffdc37;-webkit-text-stroke:1.4px #312029;text-shadow:-5.6em .75em #ffdc37,-.4em 1.1em #ff8750,-4.8em -2.9em #fff69d;animation:mpTwinkle .71s ease-in-out 5 alternate,mpFadeStars 4.55s linear both}
@keyframes mpTwinkle{from{opacity:.2;translate:0 5px}50%{opacity:1}to{opacity:.95;translate:0 -5px}}
@keyframes mpFadeStars{0%,74%{opacity:1}90%,100%{opacity:0}}
@keyframes mpApproach{0%,78%{scale:var(--mpZoom)}87%,100%{scale:1}}
.mpFlying .mpDrift{animation-name:mpSway,mpApproach;animation-duration:var(--mpSway,1.05s),4.55s;animation-timing-function:ease-in-out,linear;animation-iteration-count:infinite,1;animation-direction:alternate,normal;animation-fill-mode:none,both}
.mpMode1{--mpSway:1.4s}
@media(max-width:600px){.mpFlying .mpDrift{--mpZoom:1.04}.mpFlying .mpDrift:after{font-size:21px}}
@media(max-height:500px){.mpFlying{--box:clamp(52px,16dvh,76px)}.mpFlying .mpDrift:after{font-size:17px}}


body:has(.mpFlying) .hero .dcf-doodles{opacity:0}

.mpWing,.mpPropeller,.mpLid{transform-box:fill-box;transform-origin:50% 98%}
.mpWing{transform-origin:95% 82%;animation:mpFlap .3s ease-in-out infinite alternate}
.mpPropeller{transform-origin:50% 50%;animation:mpSpin .16s linear infinite}
.mpParcel,.mpCourier{display:block;width:100%;height:auto;overflow:visible}
.mpFlying .mpParcel{filter:drop-shadow(0 3px 0 #40293b42)}
@keyframes mpFlight{0%{transform:translate(-110vw,-40dvh) rotate(-11deg)}26%{transform:translate(max(-48vw, -100vw + 342px),-51dvh) rotate(-6deg)}45%{transform:translate(-24vw,-48dvh) rotate(16deg)}70%{transform:translate(-5vw,-18dvh) rotate(12deg)}85%,100%{transform:translate(0,0)}}
@keyframes mpFloat{0%{transform:translate(-8vw,-115dvh) rotate(-9deg)}28%{transform:translate(-17vw,-53dvh) rotate(7deg)}55%{transform:translate(0,-34dvh) rotate(-3deg)}74%{transform:translate(-5vw,-13dvh)}85%,100%{transform:translate(0,0)}}
/* The pigeon lets go while still high in the sky. Only the parcel descends. */
.mpMode2 .mpRoute{
 --altitude:min(58dvh,calc(100dvh - 2.25 * var(--box) - 46px));
 --lead:min(5vw,54px);
 animation-name:mpFlyHigh
}
.mpMode2 .mpDrift{animation:none}
.mpMode2 .mpDrift:after{animation:mpGlints 4.55s both}
.mpMode2 .mpFlyer{top:5%;animation:mpDepart 4.55s linear both;transform-origin:50% 75%}
.mpMode2 .mpWing{animation-duration:.2s}
.mpMode2 .mpCargo{animation:mpRelease 4.55s linear both;transform-origin:50% 96%}
@keyframes mpFlyHigh{
 0%{transform:translate(-110vw,calc(-.62 * var(--altitude))) rotate(-11deg)}
 30%{transform:translate(min(-12vw,max(-42vw,calc(324px - 100vw))),calc(-1 * var(--altitude))) rotate(-4deg)}
 45%{transform:translate(min(-9vw,max(-19vw,calc(298px - 100vw))),calc(-.91 * var(--altitude))) rotate(5deg)}
 61%,100%{transform:translate(calc(-1 * var(--lead)),calc(-1 * var(--altitude)))}
}
@keyframes mpDepart{
 0%,60%{transform:none}
 65%{transform:translate(17%,-9%) rotate(-12deg)}
 74%{transform:translate(78%,-56%) rotate(-23deg)}
 92%,100%{transform:translate(calc(450px + 9vw),-180%) rotate(-12deg)}
}
@keyframes mpRelease{
 0%,61%{transform:translate(0,-5px);animation-timing-function:cubic-bezier(.41,0,.8,.55)}
 86%{transform:translate(var(--lead),var(--altitude)) rotate(6deg) scale(1.1,.84);animation-timing-function:ease-out}
 91%{transform:translate(var(--lead),calc(var(--altitude) - 22px)) rotate(-6deg);animation-timing-function:ease-in}
 96%{transform:translate(var(--lead),var(--altitude)) scale(1.05,.94)}
 100%{transform:translate(var(--lead),var(--altitude))}
}
@keyframes mpGlints{0%,50%{opacity:.85}61%,100%{opacity:0}}
@keyframes mpEscape{0%,82%{opacity:1;transform:none}90%{opacity:1;transform:translate(41%,-70%) rotate(-25deg)}100%{opacity:0;transform:translate(230%,-200%) rotate(-33deg)}}
.mpMode1 .mpFlyer{animation-name:mpCollapse;transform-origin:50% 100%}
@keyframes mpCollapse{0%,82%{transform:none;opacity:1}94%,100%{transform:translate(38%,37%) rotate(30deg) scale(.3,.09);opacity:0}}
@keyframes mpDrop{0%,83%{transform:translateY(-5px)}86%{transform:translateY(8px) scale(1.1,.8)}93%{transform:translateY(-17px) rotate(-6deg)}100%{transform:none}}
@keyframes mpLand{0%{transform:scale(.83) rotate(-6deg)}65%{transform:scale(1.04) rotate(2deg)}100%{transform:none}}
@keyframes mpSway{from{transform:rotate(-6deg)}to{transform:rotate(6deg)}}
@keyframes mpSpin{50%{transform:scaleY(-1)}}
@keyframes mpFlap{from{transform:rotate(19deg)}to{transform:rotate(-57deg) scaleY(.76)}}
@keyframes mpJig{25%{transform:rotate(-5deg) translateY(-3px)}75%{transform:rotate(4deg)}}
@keyframes mpNudge{0%,78%,100%{transform:none}85%{transform:rotate(-7deg) translateY(-7px)}92%{transform:rotate(5deg)}}
dialog.mpLetter{margin:auto;position:fixed;inset:0;box-sizing:border-box;width:min(348px,91vw);color:var(--pen);background:repeating-linear-gradient(-48deg,#ee6658 0 9px,#fff7e1 9px 17px,#67bdeb 17px 26px,#fff7e1 26px 34px);border:3px solid var(--pen);border-radius:25px 20px 20px 25px;box-shadow:5px 7px var(--pen);padding:8px;text-align:center;max-height:90dvh;overscroll-behavior:contain}
dialog.mpLetter[open]{animation:mpLand .33s both}
dialog.mpLetter::backdrop{background:#1714207d}
.mpInner{background:var(--milk);border:2px solid var(--pen);border-radius:16px 12px 12px 16px;padding:19px 12px 20px;position:relative;overflow:hidden}
.mpLetter h2{font-weight:700;margin:7px 0 0;font-family:inherit;font-size:29px;line-height:1.08;letter-spacing:-.03em}
.mpLetter p{font-size:15px;line-height:1.3;margin:8px auto 19px;max-width:245px}
.mpPostmark,.mpFrom{margin-right:54px;font-weight:bold}
.mpFrom{font-weight:400;font-size:14px;color:#6b4739}
.mpPostmark{font-size:18px;transform:rotate(-2deg)}
.mpPostmark span{color:#e85943;font-size:13px}
.mpStamp{position:absolute;top:16px;right:15px;width:56px;background:#b7e8fd;padding:4px 0;border:2px dotted;outline:1.8px solid;transform:rotate(8deg)}
.mpStamp:before{content:'';position:absolute;width:26px;height:6px;left:-17px;bottom:9px;border-block:2px solid #241b2590;transform:rotate(-18deg)}
.mpBurst,.mpUnwrap{margin:20px auto 0;padding:16px 0 12px;border-top:1.5px dashed #241b2566;position:relative}
.mpUnwrap{min-height:236px}
.mpUnwrap .mpParcel{width:116px;margin:16px auto;animation:mpJig .18s infinite}
.mpBurst{display:grid;place-items:center;isolation:isolate;background:radial-gradient(ellipse,#ffe6a1,transparent 67%)}
.mpBurst i{position:absolute;width:9px;height:15px;top:46%;left:48%;border:2px solid;border-radius:3px;background:var(--paper);animation:mpBurst .85s ease-out both}
.mpBurst i:nth-child(even){height:8px;width:8px;border-radius:50%;animation-duration:1.1s}
.mpPrize{width:140px;height:116px;display:grid;place-items:center;animation:mpReveal .54s cubic-bezier(.17,1.55,.49,1) both}
.mpPrize>.mpPrank,.mpPrize>.merch,.mpPrize>svg{width:100%;height:100%;max-height:116px;display:block}
.mpPrize>.mpPrank{animation:mpJig .8s .55s 2}
.mpBiscuits{position:relative;width:135px;height:104px}
.mpBiscuits svg{width:70px;height:70px;position:absolute;top:0;left:32px;transform:rotate(8deg)}
.mpBiscuits svg:first-child{left:0;top:33px;transform:rotate(-20deg)}
.mpBiscuits svg:last-child{left:65px;top:33px;transform:rotate(15deg)}
.mpLetter .mpDone{background:var(--butter);border:2.5px solid;border-radius:28px;width:86%;padding:10px 8px;box-shadow:1px 4px var(--pen);font-weight:700;transition:translate .16s}
@keyframes mpReveal{0%{opacity:0;transform:scale(.04) rotate(-35deg)}100%{transform:none;opacity:1}}
@keyframes mpBurst{from{transform:rotate(var(--twist)) translateY(-13px)}to{transform:rotate(var(--twist)) translateY(-121px) rotate(300deg);opacity:0}}
@media(max-width:600px){.mpDock{right:16px;bottom:calc(18px + env(safe-area-inset-bottom));--box:74px;width:211px}.mpOpen{height:68px}.mpLabel{font-size:14px}.mpFolded{width:56px;--box:56px}.mpLanded{transition:width .22s}.mpMode1 .mpRoute{animation-timing-function:ease-in-out}}
@media(max-height:485px){.mpDock{--box:65px;width:209px}.mpLetter .mpInner{padding:10px}.mpBurst,.mpUnwrap{margin-top:14px;padding:6px 0}.mpPrize{height:78px}.mpPrize>svg,.mpPrize>.merch,.mpPrize>.mpPrank{max-height:78px}.mpBiscuits{transform:scale(.7);top:-14px}.mpLetter p{margin:6px auto 9px}.mpLetter h2{font-size:23px}}
@media(max-width:600px),(max-height:485px) and (pointer:coarse){
 .mpDock{width:187px;--box:56px;right:14px}
 .mpOpen{height:56px;gap:4px;border-radius:18px}
 .mpLabel{font-size:13px;gap:2px}.mpLabel>span{font-size:12px}
 .mpFolded{width:48px;--box:48px}
 .mpFlying .mpDrift:after{font-size:16px}
 .mpFold{width:28px;height:28px}
}
@media(prefers-reduced-motion:reduce){.mpRoot *,.mpRoot dialog.mpLetter[open]{animation:none!important;transition:none!important}}
`
