export default `
dialog.mgDialog{width:min(1000px,96vw);max-width:98vw;max-height:96dvh;background:#fff9ea;color:#231920;scrollbar-width:thin;overscroll-behavior:contain}
.mgDialog article{padding:0;position:relative;text-align:left}
.mgDialog article>h2{display:none}.mgDialog .close{z-index:15;top:11px;right:12px}
.mgDialog article>aside{position:absolute;bottom:6px;left:50%;transform:translateX(-50%);z-index:9;width:max-content;max-width:94%;pointer-events:none}
.mgGame{--k:#251c22;--paper:#fffbed;--yellow:#ffda4a;color:var(--k);user-select:none;line-height:1.15;font-size:16px}
.mgGame svg{display:block;width:100%;overflow:visible}
.mgGame button{touch-action:manipulation;font-weight:700;color:inherit;transition:translate .14s,box-shadow .14s,background .14s;line-height:1.12}
.mgGame button:disabled{cursor:default;opacity:1}
.mgGame button:focus-visible{outline:3px dashed #a53070;outline-offset:1px}
.mgGame button:not(:disabled):active{translate:0 2px;box-shadow:none}
.mgBar{display:flex;align-items:center;gap:10px;height:57px;padding:0 59px 0 14px;border-bottom:2px solid var(--k);background:var(--paper)}
.mgBar div{flex:1}.mgBar b{font-size:19px;letter-spacing:-.35px}
.mgBar button,.mgTabs button{font-size:14px;border-radius:22px;background:#fff;border:2px solid;box-shadow:0 2px;padding:7px 13px;white-space:nowrap}
.mgBar button.mgBookButton{background:#ffe37d}.mgBar .mgPause{background:#92ddac;min-width:34px;padding:7px}
.mgStage{position:relative;isolation:isolate;background:#a6dfff;border-radius:0 0 18px 18px;overflow:hidden}
.mgGame .mgControls{display:contents}
.mgGame .mgBar{border-radius:19px 19px 0 0}
.mgGame .mgStatus span[data-mood=scared]{animation:mgRattle .105s 10 alternate}
.mgGame .mgStatus span[data-mood=joy]{animation:mgPop .4s}
.mgBurst{position:absolute;pointer-events:none;left:50%;bottom:110%;z-index:2}
.mgBurst i{position:absolute;rotate:var(--angle);width:10px;height:15px;left:-4px;top:-6px;border:1.6px solid;border-radius:60% 40% 70% 30%;background:#ff9260;animation:mgPetal .62s both}
.mgBurst i:nth-child(2n){background:#ffee67}.mgBurst i:nth-child(3n){background:#b0ec63}
.mgGame .mgSmoke i{width:25px;height:25px;background:#fff9db;border-radius:60%}
@keyframes mgPetal{0%{transform:translateY(0) scale(.4)}60%{transform:translateY(var(--reach)) scale(1.25)}100%{transform:translateY(var(--reach)) scale(0);opacity:0}}
.mgGame .mgScene{position:absolute;inset:0;height:100%;z-index:-1;overflow:hidden;pointer-events:none}
.mgMenu{display:grid;grid-template-columns:1.15fr 1fr;min-height:clamp(475px,71dvh,580px);padding:34px 5.5% 36px 2.5%;align-items:center;gap:3%}
.mgPoster{text-align:center;position:relative;align-self:end}
.mgTitle{font-size:clamp(58px,7.4vw,80px);font-weight:bold;line-height:.89;color:#fff5c7;-webkit-text-stroke:.115em var(--k);paint-order:stroke fill;filter:drop-shadow(1px 4px 0 #281b24) drop-shadow(2px 1px 0 #fff) drop-shadow(-2px -1px 0 #fff);rotate:-6deg;letter-spacing:-.05em;animation:mgStamp .55s backwards}
.mgTitle span{color:#ff7046}
.mgCast{position:relative;aspect-ratio:1.86;margin:7% 1% 0;background:radial-gradient(closest-side,#44372342 70%,transparent 75%) 50% 100%/95% 17% no-repeat}
.mgCast span,.mgCast i{position:absolute;bottom:3%;width:35%;left:0;rotate:-11deg;animation:mgHop 2.6s infinite ease-in-out;transform-origin:bottom}
.mgCast span:nth-child(2){width:55%;left:24%;z-index:1;bottom:-1%;rotate:4deg;animation-delay:-1.4s}
.mgCast span:nth-child(3){left:69%;bottom:25%;rotate:12deg;animation:mgFloat 2s infinite alternate ease-in-out}
.mgCast i{width:16%;bottom:70%;left:6%;animation:mgBug 4s infinite alternate ease-in-out}
.mgPaper{width:100%;padding:26px 7% 18px;background:var(--paper);border:3px solid var(--k);border-radius:21px 26px 18px 27px;box-shadow:4px 6px var(--k);text-align:center;position:relative;animation:mgStamp .36s backwards}
.mgPaper:before{content:"";position:absolute;top:-13px;left:37%;width:26%;height:24px;rotate:-6deg;background:repeating-linear-gradient(130deg,#ffd975 0 6px,#fff1b8 6px 11px);border:1px solid #5c432b59}
.mgPaper strong{font-size:clamp(25px,3.2vw,35px);display:block;letter-spacing:-1px}
.mgPaper p{margin:7px auto 16px;max-width:335px;line-height:1.35;font-size:16px}
.mgChoices{display:grid;grid-template-columns:1fr 1fr;gap:11px}
.mgChoices button{display:flex;flex-direction:column;gap:4px;background:#bbec92;border:2px solid;border-radius:14px;min-height:69px;box-shadow:1px 3px;font-size:14px;padding:6px 0}
.mgChoices button b{font-size:20px}.mgChoices button:nth-child(2){background:#ffdf77}.mgChoices button:nth-child(3){background:#ff9b83}.mgChoices button:nth-child(4){background:#d3adff}.mgChoices button:disabled{background:#e8e4db;color:#605a59}
.mgChoices button[aria-pressed=true]{outline:2px solid;outline-offset:2px;rotate:-2deg}
.mgChoices button[aria-pressed=true] b:before{content:'✓ ';font-size:.85em}
.mgTip{font-size:14px;margin:18px 0 12px}
.mgGame .mgPrimary{display:flex;width:100%;border:2.5px solid #251c22;border-radius:40px;background:var(--yellow);font-size:21px;box-shadow:1px 4px var(--k);padding:12px 22px}
.mgGame .mgFree{display:block;padding:9px 13px 4px;margin:6px auto 0;font-size:15px;text-decoration:underline;text-decoration-style:wavy;text-decoration-color:#ff7651;text-underline-offset:3px}
.mgPlay{display:flex;flex-direction:column;gap:9px;padding:10px 18px 16px;min-height:clamp(492px,73dvh,610px)}
.mgStatus{display:flex;align-items:center;gap:8px;max-width:720px;width:100%;margin:auto auto 0;font-weight:bold;font-size:16px}
.mgStatus span{width:72px;rotate:-8deg;animation:mgHop 2s infinite}
.mgStatus div{flex:1;padding:10px 14px;text-align:center;border:2px solid;background:white;border-radius:12px 21px 19px 5px;animation:mgStamp .2s}
.mgStatus b{padding:6px;background:#ffdf65;border-radius:18px 16px 20px;border:2px solid var(--k);width:99px;text-align:center;box-shadow:2px 2px var(--k);font-size:24px}
.mgStatus b[data-low=true]{background:#ff8a76;animation:mgRattle .42s infinite alternate}
.mgStatus small{display:block;font-size:13px}
.mgGoals,.mgPlots{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));width:min(100%,850px);margin:auto auto 0;gap:12px}
.mgGoals>b{grid-column:1/-1;justify-self:center;background:var(--paper);border-radius:20px;border:2px solid;padding:10px 18px;text-align:center}
.mgGoals .mgGoal{background:var(--paper);text-align:left;display:flex;gap:3px;padding:6px 8px;border:2px solid;border-radius:15px;box-shadow:2px 3px;min-height:79px;font-size:14px;font-weight:400}
.mgGoals .mgGoal[data-done=true]{background:#c8fbad}
.mgGoal svg{max-width:29%;flex:none}.mgGoal b,.mgGoal small{display:block}.mgGoal b{font-size:17px;margin-bottom:3px}.mgGoal em{rotate:none;display:block;margin:3px 0 0;font-size:12px;font-style:normal;color:#9b3313;text-decoration:underline}
.mgPlots{flex:1;min-height:210px;max-width:810px;margin-top:0}
.mgPlot{position:relative;display:grid}
.mgGame .mgPot{align-items:end;padding:0 0 15px;touch-action:manipulation;min-width:0}
.mgClay{display:block;position:relative;width:min(71%,156px)}
.mgName{position:absolute;bottom:93%;left:50%;translate:-50% 0;font-size:14px;border-radius:17px;background:#fff8dc;border:2px solid;padding:4px 9px;white-space:nowrap;max-width:154%;width:max-content;white-space:normal}
.mgBloom,.mgGrowing,.mgPest{position:absolute;bottom:80%;width:76%;left:12%;transform-origin:bottom;animation:mgPop .32s backwards}
.mgGrowing{width:56%;left:22%;animation:mgSway 1s infinite alternate ease-in-out}
.mgGrowing~.mgName,.mgBloom~.mgName{bottom:62%;font-size:13px;white-space:normal;padding:2px 7px}
.mgBloom svg{animation:mgHop 1.4s infinite}.mgDanger svg{animation:mgRattle .35s infinite alternate}
.mgPest{z-index:1;width:46%;left:66%;bottom:93%;animation:mgBug 1.1s infinite ease-in-out alternate;filter:drop-shadow(1px 2px 0 white)}
.mgAction{position:absolute;top:47%;left:50%;translate:-50%;min-width:55%;white-space:nowrap;padding:5px 8px;border-radius:19px;border:2px solid;background:#fff5d9;box-shadow:0 2px;font-size:15px}
.mgAction[data-lit=true]{background:#ffde55}.mgAction[data-red=true]{background:#ff8877}
.mgTrack{position:absolute;bottom:-5%;left:7%;width:86%;height:11px;border-radius:20px;background:#fff4d6;border:2px solid;overflow:hidden}
.mgTrack i{display:block;height:100%}
.mgGame .mgCompost{position:absolute;bottom:28%;right:5%;height:27px;width:27px;border:2px solid;border-radius:50%;background:white;font-size:20px}
.mgBelt{display:grid;grid-template-columns:repeat(12,minmax(0,1fr));gap:5px;border:2.5px solid;border-radius:19px;padding:8px 9px 10px;background:#ffedbe;box-shadow:2px 3px}
.mgBelt button{touch-action:none;display:flex;flex-direction:column;background:#edfad2;box-shadow:0 2px;gap:2px;padding:4px 0;border:1.8px solid;font-size:clamp(11px,1.3vw,13px);border-radius:10px;min-width:0}
.mgBelt button:nth-child(n+7){background:#e1f6ff}
.mgBelt button[aria-pressed=true]{translate:0 -5px;background:#ffe053;box-shadow:0 5px}
.mgGame .mgBelt svg{width:min(85%,52px)}
.mgOverlay{position:absolute;inset:0;background:#2c1a215e;display:grid;place-items:center;z-index:3}
.mgOverlay .mgPaper{max-width:min(91%,362px);padding:15px 23px 21px}
.mgOverlay .mgCreature{width:109px;margin:auto;animation:mgHop 1.5s infinite}
.mgBook{margin:16px;border:2px solid;border-radius:17px;background:var(--paper);box-shadow:3px 4px;padding:17px}
.mgTabs{display:flex;gap:8px;align-items:center}.mgTabs button:last-child{margin-left:auto;background:#ffdd64}
.mgTabs button[aria-pressed=true]{background:var(--k);color:white;border-color:var(--k);box-shadow:0 2px var(--k)}
.mgPages{display:grid;grid-template-columns:30% 1fr;margin-top:18px;gap:18px}
.mgSpecimen{display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;border-radius:16px;background:#ffe798;border:2px dashed;padding:12px;rotate:-1deg}
.mgSpecimen span{width:75%;animation:mgFloat 1.8s infinite alternate ease-in-out}
.mgSpecimen b{display:block;font-size:23px;margin:8px 0}.mgSpecimen p{font-size:15px;margin:12px 0}
.mgGrid{height:clamp(335px,57dvh,510px);display:grid;grid-template-columns:repeat(5,minmax(0,1fr));align-content:start;overflow:auto;scrollbar-width:thin;gap:7px;overscroll-behavior:contain;padding:3px 6px 5px 0}
.mgGrid button{display:flex;flex-direction:column;border:1.8px solid;border-radius:12px;padding:6px;font-size:13px;overflow-wrap:anywhere;min-height:90px;background:#e0f4cf}
.mgGrid button.mgUnknown{background:#f3ead7;border:1.5px dashed #988675}.mgGrid button[aria-pressed=true]{border:2px solid;background:var(--yellow);box-shadow:1px 2px}
.mgGrid svg{width:68%}.mgUnknown>svg{filter:brightness(0);opacity:.6}
.mgFx{position:absolute;bottom:70%;width:100%;left:0;text-align:center;animation:mgPoof .66s both;pointer-events:none;z-index:2;color:var(--yellow);font-size:32px;paint-order:stroke fill;-webkit-text-stroke:5px var(--k)}
.mgFx-pour,.mgFx-rare{animation:mgPour .5s both}.mgFx-fled{animation:mgRun .9s both}.mgFx-chomp{animation:mgChomp .45s both}
.mgDialog:has(.mgGiant){overflow:visible;transform:none}
.mgGiant{position:fixed;inset:0;pointer-events:none;display:grid;place-items:center;z-index:16}
.mgGiant svg{width:min(93vw,105dvh);animation:mgGiant 1.76s both;filter:drop-shadow(3px 5px #fff)}
.mgWing,.mgLegA,.mgLegB,.mgFire,.mgSun,.mgBob,.mgBlink{transform-box:fill-box;transform-origin:center}
.mgWing{animation:mgWings .12s infinite alternate}.mgLegA,.mgLegB{animation:mgSway .42s infinite alternate;transform-origin:top}.mgLegB{animation-delay:-.42s}
.mgFire,.mgBob,.mgSun{animation:mgSway 2s infinite alternate ease-in-out}.mgFire{animation-duration:.13s}.mgCloud{animation:mgDrift 13s infinite alternate ease-in-out}
.mgBlink{animation:mgEyes 4s infinite}
@keyframes mgRattle{0%{rotate:-5deg}100%{rotate:6deg;translate:0 -4px}}
@keyframes mgStamp{0%{opacity:0;scale:.72}70%{scale:1.04}}
@keyframes mgSway{0%{rotate:-10deg}100%{rotate:11deg}}
@keyframes mgHop{0%,20%,60%,100%{translate:0}30%{scale:1.04 .96}43%{translate:0 -6%;scale:.98 1.04}}
@keyframes mgFloat{0%{translate:0 3%}100%{translate:0 -7%;rotate:-4deg}}
@keyframes mgBug{0%{translate:-14% 10%;rotate:-12deg}100%{translate:17% -24%;rotate:15deg}}
@keyframes mgEyes{0%,87%,93%,100%{scale:1 1}90%{scale:1 .06}}
@keyframes mgDrift{0%{translate:-52px 0}100%{translate:78px 0}}
@keyframes mgWings{to{scale:1 .67}}
@keyframes mgPop{0%{scale:.1}67%{scale:1.2}}
@keyframes mgGiant{0%,100%{scale:0}35%{scale:1.08;rotate:-7deg}55%{scale:.93;rotate:7deg}80%{scale:1;rotate:-3deg}}
@keyframes mgPoof{from{scale:.3}48%{scale:1.15}to{translate:0 -125%;opacity:0}}
@keyframes mgPour{from{translate:0 -200%;opacity:0}60%{scale:1.15}to{scale:0}}
@keyframes mgRun{to{translate:70vw 0;rotate:17deg}}
@keyframes mgChomp{to{translate:var(--dir) -25%;scale:.1}}
@media(hover:hover){.mgBar button:hover,.mgGame .mgPrimary:hover,.mgChoices button:not(:disabled):hover,.mgBelt button:hover,.mgGoal:not(:disabled):hover,.mgGrid button:hover{box-shadow:1px 5px}}
@media(max-width:800px){
 .mgPlay{padding:9px 10px 14px}.mgBelt{grid-template-columns:repeat(6,minmax(0,1fr));padding:6px 6px 8px;gap:6px 4px}.mgGame .mgBelt svg{width:min(84%,41px)}
 .mgGoal b{font-size:15px}.mgGoals,.mgPlots{gap:5px}.mgGoals .mgGoal{font-size:13px;padding:5px 3px}.mgGrid{grid-template-columns:repeat(4,minmax(0,1fr))}.mgMenu{padding-right:3%;gap:2%;grid-template-columns:1fr 1fr}.mgPaper{padding:23px 5% 14px}
}
@media(max-width:660px){
 .mgBar b{display:none}.mgBar{height:48px;padding:0 41px 0 7px;gap:5px}.mgBar button,.mgTabs button{font-size:12px;padding:6px 8px}.mgDialog .close{width:29px;height:29px;right:7px;top:8px}
 .mgMenu{display:flex;flex-direction:column;padding:16px 5% 19px;justify-content:center;gap:6px;min-height:0}.mgPoster{display:flex;align-self:center;width:min(100%,400px);align-items:center;height:clamp(100px,20dvh,157px)}
 .mgTitle{font-size:clamp(30px,9.1vw,46px);z-index:1}.mgCast{flex:1;margin:4% 0 0}.mgCast i{bottom:106%;left:13%}
 .mgPaper{max-width:390px}.mgPaper p{font-size:14px;margin:5px auto 13px}.mgChoices button{min-height:57px;font-size:12px}.mgChoices button b{font-size:17px}.mgTip{margin:16px 0 9px;font-size:13px}.mgGame .mgPrimary{font-size:18px;padding:10px}
 .mgGame .mgFree{font-size:14px}.mgPlay{min-height:clamp(530px,77dvh,685px);padding:6px 7px 10px;gap:7px}.mgStatus{font-size:13px;gap:4px}.mgStatus span{width:51px}.mgStatus div{padding:6px}.mgStatus b{width:67px;flex:none;padding:4px;font-size:20px}.mgStatus small{font-size:11px}
 .mgGoals .mgGoal{flex-direction:column;text-align:center;min-height:102px;font-size:11px}.mgGoals>b{font-size:14px}.mgGoal svg{width:45px;max-width:50%}.mgGoal b{font-size:13px}.mgGoal em{font-size:11px}
 .mgPlots{min-height:165px}.mgClay{width:min(90%,118px)}.mgGame .mgPot{padding-bottom:9px}.mgAction{font-size:12px;padding:3px 6px}.mgGame .mgCompost{width:23px;height:23px;font-size:17px;bottom:40%;right:0}
 .mgName,.mgBloom~.mgName,.mgGrowing~.mgName{max-width:108%;font-size:11px;padding:2px 4px}.mgBelt button{font-size:clamp(9px,2.7vw,12px);min-height:60px;padding:3px 0;gap:2px}
 .mgBook{margin:9px;padding:9px}.mgPages{display:flex;flex-direction:column;gap:10px;margin-top:12px}.mgTabs{gap:4px}.mgSpecimen{flex-direction:row;font-size:14px;gap:8px;padding:6px}.mgSpecimen span{width:31%;flex:none}.mgSpecimen b{font-size:17px;margin:3px 0}.mgSpecimen p{font-size:12px;margin:5px 0}.mgGrid{height:clamp(280px,49dvh,450px);grid-template-columns:repeat(3,minmax(0,1fr))}.mgGrid button{font-size:11px}
}
@media(max-height:555px) and (orientation:landscape){
 .mgBar{height:43px}.mgDialog .close{top:4px}.mgMenu{min-height:0;padding:18px 4%}.mgTitle{font-size:50px}.mgPaper{padding:12px}.mgPaper p{font-size:13px;margin-bottom:9px}.mgChoices button{min-height:46px;font-size:11px;gap:1px}.mgChoices button b{font-size:16px}.mgTip{margin:10px 0 6px}.mgGame .mgFree,.mgGame .mgPrimary{font-size:14px;padding:6px}
 .mgPlay{min-height:0;gap:4px;padding:4px 9px 8px}.mgStatus span{width:41px}.mgStatus div,.mgStatus b{font-size:13px;padding:4px}.mgGoals .mgGoal{min-height:48px;padding:3px;font-size:11px}.mgGoal b{font-size:12px}.mgGoal svg{max-width:40px}.mgPlots{min-height:142px}.mgClay{width:94px}.mgAction,.mgName,.mgBloom~.mgName,.mgGrowing~.mgName{font-size:11px;padding:3px}.mgGame .mgPot{padding-bottom:8px}.mgBelt{grid-template-columns:repeat(12,minmax(0,1fr));padding:4px 6px 6px;gap:4px}.mgGame .mgBelt svg{width:30px}.mgBelt button{font-size:10px;min-height:48px;padding:1px}.mgOverlay .mgCreature{width:56px}
}
@media(prefers-reduced-motion:reduce){.mgGame *{animation-duration:.001s!important;animation-iteration-count:1!important;transition:none!important}.mgGame .mgGiant{display:none}}
`


