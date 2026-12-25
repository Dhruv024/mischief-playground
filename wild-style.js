export default `
dialog.mgDialog:has(.wgGame){width:min(1050px,97vw);max-height:97dvh;overflow:visible}
.wgGame{background:#fffae9;border-radius:18px;--red:#ff6e49;--grass:#bcdf7e;--thick:2.5px solid #281b24}
.wgBar{padding-left:10px}.wgBar button{gap:2px}.wgBar .wgBuy{background:#d5efa2;gap:6px}
.wgCoin{display:inline-flex;align-items:center;justify-content:center;gap:4px;font-weight:bold;white-space:nowrap}
.wgGame .wgCoin svg{width:21px;flex-shrink:0}
.wgIntro,.wgWorld{height:clamp(488px,calc(96dvh - 64px),653px);position:relative}
.wgIntro{display:grid;grid-template-columns:1.1fr 1fr;align-items:center;gap:5%;padding:18px 5% 23px 3%}
.wgPoster{position:relative;text-align:center;align-self:end;padding-bottom:3%}
.wgHeading{font-size:clamp(53px,min(8.5vw,11.5dvh),91px);font-weight:bold;line-height:.9;letter-spacing:-.04em;rotate:-6deg;-webkit-text-stroke:.12em var(--k);paint-order:stroke fill;color:#fff6cb;filter:drop-shadow(1px 5px var(--k)) drop-shadow(-2px -1px white) drop-shadow(2px 1px white);animation:mgStamp .65s}
.wgHeading span{font-size:.87em;color:#ff7649}
.wgCast{position:relative;aspect-ratio:1.65;margin:3% 0 2%;background:radial-gradient(closest-side,#482a1745 70%,transparent 75%) 50% 100%/96% 18% no-repeat}
.wgCast>*{position:absolute;bottom:4%;width:36%;left:1%;rotate:-9deg;animation:mgHop 2.2s infinite;transform-origin:bottom center}
.wgCast span:nth-child(3){width:59%;left:21%;bottom:-1%;z-index:1;animation-delay:-1s;rotate:5deg}
.wgCast span:nth-child(4){left:68%;bottom:23%;animation:mgFloat 1.5s ease-in-out infinite alternate}
.wgCast i{width:16%;left:7%;bottom:70%;animation:mgBug 3s infinite alternate ease-in-out}
.wgCast b{width:15%;left:80%;bottom:0;rotate:13deg;animation:mgSway 1.1s infinite alternate}
.wgModes,.wgWindow{position:relative;background:var(--paper);border:3px solid;box-shadow:4px 5px;border-radius:26px 19px 28px 21px;text-align:center;animation:mgStamp .37s}
.wgModes{padding:clamp(18px,4dvh,34px) 6% 19px;display:flex;flex-direction:column;gap:clamp(10px,2dvh,17px)}
.wgModes:before{content:"";position:absolute;top:-13px;left:35%;width:30%;height:25px;rotate:-4deg;background:repeating-linear-gradient(125deg,#ffcb68 0 6px,#fff0a9 6px 11px);border:1px solid #49352866}
.wgModes strong,.wgWindow>strong{font-size:clamp(24px,3vw,33px);display:block;letter-spacing:-1px}
.wgModes button{background:#cafa9e;justify-content:flex-start;text-align:left;gap:12px;border:var(--thick);border-radius:19px 14px 18px 16px;box-shadow:1px 3px;padding:6px 12px;font-size:15px;font-weight:400}
.wgModes button:nth-child(3){background:#e6ceff;rotate:-1deg}
.wgModes button:nth-child(4){background:#ffb18c;rotate:.7deg}
.wgModes button svg{width:clamp(50px,8dvh,69px);flex:none;animation:mgHop 2.6s infinite}
.wgModes button:nth-child(3) svg{animation-delay:-.8s}.wgModes button:nth-child(4) svg{animation-delay:-1.4s}
.wgModes button b{display:block;font-size:clamp(18px,2.2vw,24px);margin-bottom:4px}
.wgModes button i{margin-left:auto;font-size:24px;font-style:normal}
.wgModes small{font-size:13px;display:block;line-height:1.2}
.wgModes .wgClassic{font-weight:bold;background:#ffde55;font-size:17px;justify-content:center;padding:11px 5px;border-radius:34px}
.wgWorld{display:flex;flex-direction:column;isolation:isolate;padding:10px 16px 16px;gap:8px;overflow:hidden}
.wgSky{position:absolute;inset:0;z-index:-1;transition:filter 3s}
.wgSky .mgScene{z-index:0}.wgSky b{position:absolute;font-size:35px;inset:5% 8%;text-align:right;color:white}
.wgNight .wgSky{filter:brightness(.76) hue-rotate(61deg) saturate(.9)}
.wgNight:before{content:"";position:absolute;inset:0;background:linear-gradient(#332265d4,#4e47907a 65%,#172f424a);z-index:-1}
.wgNight .wgSky:after{content:"";position:absolute;inset:0;background:linear-gradient(#3a2776a1,transparent)}
.wgHud{position:relative;display:flex;align-items:center;gap:8px;padding:0 3px}
.wgReadout,.wgTime,.wgGame .wgDig{padding:6px 12px;background:var(--paper);border:var(--thick);box-shadow:1px 3px var(--k);border-radius:18px 21px 14px;text-align:center;line-height:1.05}
.wgReadout{min-width:137px}.wgTime{background:#ffdd67;margin-left:auto;min-width:130px}
.wgHud b{font-size:18px}.wgHud small{font-size:13px;display:block;margin-top:2px}
.wgGame .wgDig{width:49px;height:50px;padding:4px;background:#ffe6ac;border-radius:50%}
.wgHearts{display:flex;justify-content:center}.wgHearts span{width:20px}.wgHearts span[data-empty=true]{filter:grayscale(1);opacity:.35}
.wgMessage{position:absolute;top:6px;left:19%;width:58%;display:flex;align-items:center;justify-content:center;gap:6px}
.wgMessage>div{background:#fff;padding:9px 13px;border:2px solid;border-radius:15px 17px 21px 4px;max-width:80%;text-align:center;font-weight:bold;font-size:15px}
.wgMessage .wgHost{width:65px;flex:none;rotate:-7deg;animation:mgHop 2.3s infinite}
.wgHost b{font-size:34px;color:#ff7257;-webkit-text-stroke:1.5px #281b24}
.wgMessage button.wgKnock{animation:wgKnock .5s 5;z-index:4}
.wgWork{display:grid;grid-template-columns:min(19%,186px) 1fr min(19%,186px);flex:1;gap:20px;min-height:0;align-items:center}
.wgTray{background:#fff3cc;border:var(--thick);box-shadow:2px 4px;border-radius:20px 16px 21px 17px;display:grid;grid-template-columns:1fr 1fr;gap:10px 7px;padding:12px 9px 16px;position:relative;margin-top:40px}
.wgTray>b{grid-column:span 2;text-align:center;font-size:21px;line-height:1}
.wgTray button{touch-action:none;flex-direction:column;padding:6px 0 7px;gap:3px;min-width:0;font-size:13px;background:#e1f7bf;border:2px solid;box-shadow:0 2px;border-radius:12px}
.wgDrinks button{background:#d6f3ff}
.wgTray button svg{width:min(86%,7.8dvh,60px);pointer-events:none}
.wgTray button[aria-pressed=true],.wgGame .wgDig[aria-pressed=true]{background:#ffdd45;rotate:-4deg;translate:0 -2px;box-shadow:0 4px;outline:2px solid white;outline-offset:-4px}
.wgPatch{position:relative;display:flex;flex-direction:column;align-items:center;height:100%;min-width:0;min-height:0}
.wgSign{margin:auto 0 11px;background:#ffe2a1;border:2px solid;box-shadow:1px 2px;border-radius:8px;padding:5px 17px;rotate:-1.5deg;font-weight:bold;font-size:15px}
.wgGame .wgEnemy{touch-action:none;margin:auto 0 8px;gap:3px;position:relative;z-index:2;animation:mgStamp .37s}
.wgEnemy svg{width:clamp(57px,10dvh,85px);animation:mgFloat 1.6s infinite alternate;filter:drop-shadow(1px 2px white)}
.wgEnemy div{display:grid;gap:4px;font-size:16px;border-radius:13px;border:2px solid;background:#fff8e6;padding:4px 9px;box-shadow:1px 2px}
.wgHP{display:block;position:relative;isolation:isolate;min-width:125px;font-size:12px;overflow:hidden;border-radius:10px;border:1.7px solid;background:#fff}
.wgHP i{position:absolute;inset:0 auto 0 0;background:#ff806c;z-index:-1;transition:width .25s}
.wgEnemy.wgBonk svg{animation:wgBonk .3s}
.wgBeds{width:100%;flex:none;height:calc(100% - clamp(70px,10.7dvh,94px));max-height:445px;display:grid;grid-template-columns:repeat(5,minmax(0,1fr));grid-template-rows:repeat(4,minmax(0,1fr));gap:5px;position:relative;border:3px solid;border-radius:22px 17px 25px 19px;padding:7px;box-shadow:0 4px #cb8046,0 7px var(--k);background:#79b953}
.wgBeds.wgExtra{grid-template-rows:repeat(5,minmax(0,1fr))}
.wgTile{position:relative;touch-action:none;min-width:0;min-height:0;border-radius:25% 18% 24% 19%;background:radial-gradient(ellipse at 25% 69%,#d9ed88 2%,transparent 4%),radial-gradient(ellipse at 81% 36%,#9cd760 3%,transparent 4%),#b9e671;box-shadow:inset 0 -4px #9dcd55;isolation:isolate}
.wgTile:nth-child(3n){border-radius:16% 24% 18% 26%}
.wgTile.wgS0:before,.wgTile.wgS0:after{content:"";width:11%;height:12%;border:solid #71b149;border-width:0 0 3px 3px;rotate:-36deg;position:absolute;top:25%;left:23%;border-radius:2px}
.wgTile.wgS0:after{top:59%;left:69%;rotate:-55deg}
.wgGame .wgTile:not(.wgS0){background:radial-gradient(ellipse at 25% 22%,#ffd294 2%,transparent 3.5%),radial-gradient(ellipse at 80% 38%,#91532f 2%,transparent 4%),radial-gradient(ellipse at 25% 75%,#af6842 3%,transparent 5%),radial-gradient(ellipse at 73% 82%,#fcc486 2%,transparent 3%),#db955d;box-shadow:inset 0 5px #b97047;border:2px solid #6c412e}
.wgGame .wgTile:not(.wgS0):before{content:"";position:absolute;width:54%;height:20%;bottom:12%;border-radius:50%;background:#65361f55}
.wgGame .wgTile.wgSelected{outline:4px solid #ffe03d;outline-offset:-4px;background:#ffe992;border-color:#251c22}
.wgTile>span{position:absolute;display:grid;width:100%;height:100%;place-items:center;pointer-events:none}
.wgTile svg{width:100%;height:100%;max-width:100%}
.wgTile .wgSeed{height:66%;width:62%;rotate:-9deg;animation:mgPop .35s}
.wgTile .wgWorm{width:54%;height:57%;bottom:5%;overflow:hidden}.wgWorm svg{animation:wgWorm 8s infinite}.wgTile:nth-child(5) .wgWorm svg{animation-delay:-4s}
.wgTile .wgSprout{height:80%;width:83%;transform-origin:bottom;animation:mgSway 1.2s infinite alternate}
.wgSprout b{position:absolute;bottom:-6%;left:0;height:6px;border:1.5px solid;border-radius:6px;background:#e1f54c;transition:width .1s}
.wgTile .wgPlant{height:110%;width:105%;bottom:3%;animation:mgPop .4s;transform-origin:bottom}
.wgTile .wgBaby{scale:.65}
.wgPlant svg{animation:mgHop 2.3s infinite;filter:drop-shadow(1px 2px #442b1336)}
.wgTile:nth-child(3n) .wgPlant svg{animation-delay:-.86s}.wgTile:nth-child(2n) .wgPlant svg{animation-delay:-1.4s}
.wgAsleep{rotate:-22deg;opacity:.77}.wgAsleep .mgBlink{animation:none;scale:1 .08}
.wgAngry svg{animation:mgRattle .12s infinite alternate}
.wgTile .wgFlag{right:-6%;top:-6%;height:51%;width:53%;border-radius:45%;color:#fff;font-size:18px;paint-order:stroke fill;-webkit-text-stroke:5px #251c22;animation:mgRattle .3s infinite alternate;filter:drop-shadow(1px 1px #fff)}
.wgGame .wgHit{outline:3px solid #ff5941;outline-offset:-1px;z-index:1}
.wgHit .wgPlant{opacity:.35}.wgHit .wgFlag{width:97%;height:94%;top:0;right:0}
.wgFlag b{position:absolute;bottom:0;right:0;font-size:16px;background:var(--yellow);border:2px solid;border-radius:20px;padding:1px 4px;color:var(--k);-webkit-text-stroke:0}
.wgWalker,.wgScare,.wgFence{position:absolute;pointer-events:none;width:min(12%,66px);z-index:2;translate:-115% -100%;transition:top .88s cubic-bezier(.4,.1,.27,1),left .88s ease-in-out}
.wgWalker svg{animation:mgRattle .44s infinite alternate;filter:drop-shadow(1px 2px white)}
.wgScare{left:5%;top:4%;rotate:-12deg}.wgFence{bottom:-5%;right:-4%;translate:0;rotate:6deg}
.wgButterfly{position:absolute;pointer-events:none;top:14%;width:48px;left:13%;animation:wgFly 19s infinite alternate ease-in-out}
.wgFlutter{animation:mgWings .14s infinite alternate;transform-origin:center}
.wgPetals{transform-origin:center;animation:wgSpin 12s infinite linear}
.wgChomp{transform-origin:center;animation:wgBite .75s infinite alternate}
.wgWhirl{animation:wgWind .45s infinite alternate}
.wgOverlay{position:absolute;inset:0;background:#251c2282;display:flex;align-items:safe center;justify-content:center;z-index:8;overflow:auto;padding:16px 12px}
.wgWindow{width:min(94%,600px);padding:22px}
.wgWindow p{margin:7px auto 14px;font-size:16px;line-height:1.28}
.wgWindow .mgPrimary{padding:9px;font-size:18px}
.wgPauseCard{max-width:365px}.wgPauseCard>svg{width:108px;margin:auto;animation:mgHop 1.6s infinite}
.wgWindow.wgShop{width:min(97%,780px)}
.wgOffers{display:grid;grid-template-columns:1fr 1fr;gap:11px;margin:15px auto 22px}
.wgOffers button{display:flex;align-items:center;background:#dbf5bd;border:2px solid;box-shadow:1px 3px;border-radius:12px;padding:10px;gap:8px;text-align:left;font-size:14px;font-weight:400}
.wgOffers button:disabled{background:#f4e9d2}
.wgOffers button>svg{width:18%;flex:none}
.wgOffers button b{display:block;font-size:17px;margin-bottom:4px}
.wgOffers .wgCoin,.wgOffers em{margin-left:auto;border-radius:20px;padding:5px;background:var(--yellow);font-size:13px;rotate:none;flex-shrink:0}
.wgOffers em{background:#c3eaab;color:#284634;font-weight:bold}
.wgGame .wgBook{margin:0;width:min(97%,950px)}
.wgGame .wgGrid{height:clamp(285px,55dvh,440px)}
.wgGame .wgGrid button{content-visibility:auto;contain-intrinsic-size:auto 103px}
.wgGame .wgRun,.wgGhost{position:fixed;z-index:30;touch-action:none}
.wgGame .wgRun{display:flex;align-items:center;gap:0;animation:mgPop .3s;pointer-events:auto}
.wgRun svg{width:60px;animation:wgPeek 1.7s infinite alternate ease-in-out}
.wgRun b{font-size:23px;background:white;border-radius:16px;padding:6px 8px;z-index:1;margin-left:-8px}
.wgGhost{pointer-events:none;translate:-50% -78%;width:70px;rotate:-14deg;filter:drop-shadow(2px 5px #221d2260)}
.wgGame .wgVines,.wgSpores,.wgStorm{position:absolute;inset:0;overflow:hidden;pointer-events:none;z-index:3}
.wgGame .wgVines{position:fixed;display:flex;justify-content:space-between;z-index:10}
.wgVines svg{width:13vw;height:100%;animation:wgVine 2.7s both}.wgVines svg+svg{scale:-1 1}
.wgSpores i{position:absolute;width:min(23vw,150px);aspect-ratio:1;background:#f6ffb0dc;border:3px solid #281b2430;border-radius:50%;animation:wgSpore 1.55s both}
.wgStorm i{position:absolute;width:5px;top:-6%;height:20px;background:#fff;border-radius:12px;animation:wgRain 1s infinite linear}
.wgWeather0 i,.wgWeather2 i{background:#daff92;animation-duration:2.1s;width:11px}
.wgWeather1{background:#5d79df17}.wgWeather3 i{background:#ffbb40;animation-duration:1.5s}.wgWeather4 i{background:#d5a1ff;animation-duration:1.9s}.wgWeather5{background:#ff85141a}.wgWeather5 i{background:#fff88e;animation-direction:reverse;animation-duration:2s}
.wgFx{position:absolute;pointer-events:none;translate:-50% -50%;width:15%;height:15%;display:grid;place-items:center;font-size:26px;font-weight:bold;z-index:4;color:#ffdc64;-webkit-text-stroke:5px #251c22;paint-order:stroke fill;animation:wgPop var(--duration) both}
.wgFx svg{height:100%;width:100%}
.wgFx>i{position:absolute;background:#fff080;width:11%;height:25%;border:2px solid #281b24;border-radius:60%;transform:translateY(-155%)}
.wgFx-dust>i,.wgFx-dig>i{background:#bf784e}
.wgFx-heart,.wgFx-coin,.wgFx-twirl,.wgFx-shot,.wgFx-throw,.wgFx-chew,.wgFx-fuse,.wgFx-steal{animation:wgLaunch var(--duration) ease-in both}
.wgFx-coin .wgCoin{-webkit-text-stroke:0;font-size:18px;color:var(--k);background:#ffe275;border:2px solid;border-radius:25px;padding:5px}
.wgFx-shot b{width:16px;height:16px;background:#b6ed4a;border:2px solid var(--k);border-radius:50%}
.wgFx-defeat,.wgFx-beam,.wgFx-run{animation:wgTumble var(--duration) both}
.wgFx-pour{translate:-15% -100%;animation:wgPour .77s both}
.wgFx-pour>i{background:#74dcff;left:14%;top:90%;animation:wgSplash .35s 2 both}
.wgFx-pour>i:nth-child(3){left:4%;animation-delay:.1s}.wgFx-pour>i:last-child{left:24%;animation-delay:.17s}
.wgOuch{animation:wgShake .36s both}
@keyframes wgKnock{50%{scale:1.3;rotate:11deg}}
@keyframes wgBite{to{scale:1 .45}}
@keyframes wgWorm{0%,30%,85%,100%{translate:0 110%}55%,68%{translate:0 8%}}
@keyframes wgSpin{to{rotate:360deg}}
@keyframes wgBonk{50%{scale:1.28 .81;rotate:11deg}}
@keyframes wgWind{to{translate:7px 0}}
@keyframes wgFly{25%{translate:16vw 24px}52%{translate:35vw -15px}100%{translate:min(66vw,720px) 15px}}
@keyframes wgRain{to{translate:-42px 780px;rotate:16deg;opacity:.1}}
@keyframes wgPop{0%{scale:.15}53%{scale:1.15}100%{scale:1.7;opacity:0}}
@keyframes wgLaunch{0%{scale:.75}50%{scale:1.1;transform:translateY(-54px) rotate(20deg)}100%{left:var(--x);top:var(--y);opacity:0;scale:.6;transform:translateY(-18px) rotate(-30deg)}}
@keyframes wgTumble{25%{scale:1.35;rotate:28deg}100%{translate:80% -220%;rotate:530deg;scale:.08;opacity:0}}
@keyframes wgPeek{0%{translate:56px 0;rotate:-13deg}70%,100%{translate:0 10px;rotate:16deg}}
@keyframes wgSpore{0%{scale:0}35%{scale:1}100%{translate:0 -55%;opacity:0}}
@keyframes wgVine{0%,100%{translate:0 110%}32%,72%{translate:0 0}}
@keyframes wgShake{20%,60%{translate:4px 2px}40%,80%{translate:-4px 2px}}
@keyframes wgPour{0%,100%{opacity:0}35%,70%{opacity:1;rotate:-29deg}}
@keyframes wgSplash{from{translate:0 0;transform:none}to{translate:-15px 33px;opacity:0;transform:none}}
@media(hover:hover){.wgGame .wgTile:hover{outline:3px solid #fff6cb;outline-offset:-2px}.wgGame .wgTray button:hover svg{rotate:6deg}}


@media(max-width:880px){
 .wgWork{gap:12px;grid-template-columns:19% 1fr 19%}
 .wgTray{padding:8px 6px 12px;gap:8px 4px}.wgTray button{font-size:11px}
 .wgMessage{left:22%;width:51%}.wgMessage>div{font-size:13px}
 .wgBar b{display:none}.wgModes button{font-size:13px}.wgModes button b{font-size:19px}
}
@media(max-width:730px) and (orientation:portrait),(max-width:570px){
 .wgBar{padding:0 40px 0 5px;height:46px;gap:4px}
 .wgBar button{font-size:11px;padding:6px 7px;min-width:0}
 .wgBar .wgPause{min-width:24px}.wgBar .wgBuy>span+span,.wgBar .mgBookButton span,.wgBar div{display:none}
 .wgBar .wgCoin svg{width:14px}.wgBar .wgBuy{padding:4px 5px}.wgCoin{gap:1px}
 .wgBar button:first-child{margin-right:auto}.wgGame .wgStage{max-height:calc(97dvh - 50px);overflow:auto}
 .wgIntro,.wgWorld{height:clamp(495px,calc(96dvh - 54px),740px)}
 .wgIntro{display:flex;flex-direction:column;justify-content:center;gap:10px;padding:12px 5% 18px}
 .wgPoster{display:flex;align-items:center;align-self:center;padding:0 0 9px;max-width:420px;width:100%;flex:1;min-height:0}
 .wgHeading{font-size:clamp(28px,8.3vw,44px);width:46%;flex:none}
 .wgCast{flex:1;margin:0}.wgCast i{bottom:92%;left:17%}
 .wgModes{width:100%;max-width:400px;gap:clamp(10px,1.8dvh,16px);padding:20px 5% 13px}
 .wgModes strong{font-size:24px}.wgModes button{gap:10px;padding:5px 10px}.wgModes button svg{width:clamp(37px,6.6dvh,60px)}
 .wgModes small{font-size:11px}.wgModes .wgClassic{font-size:15px;padding:8px}
 .wgWorld{padding:6px 9px 11px;gap:5px}
 .wgHud{gap:4px;padding:0}.wgReadout,.wgTime{padding:5px 9px;min-width:0;border-radius:13px}
 .wgHud b{font-size:14px}.wgHud small{font-size:11px}.wgHearts span{width:15px}
 .wgGame .wgDig{width:38px;height:38px}
 .wgMessage{position:relative;inset:auto;width:100%;height:49px;flex:none;gap:5px}
 .wgMessage .wgHost{width:46px}.wgMessage>div{font-size:12px;max-width:86%;padding:5px 9px}
 .wgWork{grid-template-columns:1fr;grid-template-rows:minmax(0,1fr) auto auto;gap:7px}
 .wgPatch{grid-row:1;width:100%;padding-bottom:4px}
 .wgTray{margin:0;grid-template-columns:repeat(6,minmax(0,1fr));padding:4px 4px 6px;gap:3px;border-radius:12px;border-width:2px;box-shadow:1px 2px}
 .wgTray>b{display:none}.wgTray button{font-size:clamp(9px,2.6vw,12px);gap:0;border-radius:9px;padding:1px 0 3px;border-width:1.5px}
 .wgTray button svg{width:min(89%,5.1dvh,43px)}
 .wgTray button[aria-pressed=true]{translate:0 -2px;box-shadow:0 2px}
 .wgBeds{gap:3px;padding:4px;height:calc(100% - 58px);border-radius:15px;box-shadow:0 2px #cb8046,0 4px var(--k)}
 .wgGame .wgEnemy{margin:0 0 3px;height:55px}
 .wgEnemy svg{width:55px}.wgEnemy div{font-size:13px;gap:2px;padding:2px 7px}
 .wgHP{font-size:11px}.wgFlag b{font-size:12px}.wgFx{font-size:18px}
 .wgSign{margin:auto 0 8px;font-size:13px}
 .wgGame .wgBook{padding:7px;width:100%}.wgOverlay{padding:10px 7px}
 .wgWindow,.wgWindow.wgShop{width:100%;padding:13px}.wgWindow p{font-size:14px;margin:6px auto 9px}
 .wgOffers{grid-template-columns:1fr;gap:6px;margin:8px auto 13px}
 .wgOffers button{padding:5px;gap:7px;font-size:12px}.wgOffers button b{font-size:14px;margin-bottom:2px}.wgOffers button>svg{width:37px}
 .wgGame .wgTabs button{padding:6px;font-size:11px}.wgGame .wgGrid{height:clamp(212px,46dvh,403px)}
 .wgGame .wgGrid button{contain-intrinsic-size:auto 75px}
 .wgGame .wgGhost{width:49px}.wgButterfly{width:33px;top:17%}
}
@media(max-width:370px){
 .wgBar button{padding:5px 4px;font-size:10px}.wgBar .wgBuy{padding:4px}
 .wgIntro{padding-top:3px}.wgHeading{font-size:26px}.wgModes button{padding:4px 8px}.wgModes button b{font-size:16px}
 .wgGame .wgModes{gap:10px;padding-top:14px}.wgModes button svg{width:36px}.wgCast{max-height:92px}
 .wgTray button{font-size:8px}
}
@media(orientation:landscape) and (max-height:555px) and (min-width:571px){
 .wgBar{height:40px}.wgBar button{font-size:12px;padding:4px 9px}
 .wgWorld,.wgIntro{height:calc(96dvh - 43px);min-height:272px}
 .wgIntro{gap:4%;padding:14px 4% 10px}.wgPoster{align-self:center;padding:0}.wgHeading{font-size:clamp(34px,9dvh,47px)}.wgCast{max-width:70%;margin:1% auto}
 .wgModes{padding:9px 6%;gap:7px}.wgModes strong{font-size:19px}.wgModes button,.wgModes .wgClassic{font-size:11px;padding:3px 10px}.wgModes button b{font-size:14px;margin:0}.wgModes button svg{width:9dvh}.wgModes small{font-size:10px}
 .wgWorld{padding:3px 10px 10px;gap:0}.wgReadout,.wgTime{padding:3px 8px;min-width:0}.wgHud b,.wgTray>b{font-size:13px}.wgHud small{font-size:10px}
 .wgMessage{left:21%;top:2px;width:55%}.wgMessage>div{padding:3px 6px;font-size:11px}
 .wgMessage .wgHost{width:38px}.wgHearts span{width:13px}
 .wgGame .wgDig{height:32px;width:32px;padding:2px}
 .wgTray{margin-top:3px;padding:5px 4px 8px;gap:5px}.wgTray button{font-size:10px;gap:1px;padding:1px 0}.wgTray button svg{width:10dvh}
 .wgBeds{height:calc(100% - 43px);gap:2px;padding:4px}.wgSign{margin:3px auto 5px;font-size:12px}
 .wgGame .wgEnemy{margin:0 0 3px}.wgEnemy svg{width:40px}.wgEnemy div{font-size:12px;padding:3px 5px;gap:1px}
 .wgGame .wgWalker{width:39px}.wgGame .wgGrid{height:49dvh}.wgGame .mgSpecimen span{width:43%}
 .wgGame .wgPauseCard>svg{width:49px}.wgGame .wgPauseCard{padding:10px}
}
@media(prefers-reduced-motion:reduce){.wgButterfly,.wgVines,.wgSpores,.wgStorm,.wgFx{display:none}.wgGame .wgWorm{visibility:hidden}}


.wgGame .wgStars{position:absolute;inset:0 0 54%;pointer-events:none;z-index:-1;color:#fff6c6;animation:mgStamp 1s}
.wgStars i{position:absolute;font-style:normal;animation:wgSpark 1.4s ease-in-out infinite alternate}
.wgStars svg{width:8%;position:absolute;left:14%;top:19%;animation:mgFloat 4s ease-in-out infinite alternate}
.wgNight .mgSun{opacity:0}.wgSky .mgSun{transition:opacity .8s}
.wgNight .mgCloud{opacity:.42}
.wgGame .wgRootPath{position:absolute;inset:0;width:100%;height:100%;pointer-events:none;stroke-dasharray:1;animation:wgRoot .85s ease-out}
.wgGame .mgGrid button{content-visibility:visible;contain-intrinsic-size:none;min-height:106px;justify-content:center}
.wgGrid svg,.wgBook .mgGrid svg{width:min(82%,70px);height:65px;flex:none}
.wgBook .mgGrid{grid-auto-rows:max-content}
.wgGame .mgGrid .mgUnknown svg *{animation:none}
.wgHost{position:relative}
.wgKnock i{position:absolute;bottom:0;left:10%;font-size:14px;background:#ffdf58;border-radius:11px;padding:2px 6px;font-style:normal;border:2px solid;rotate:8deg}
.wgFlag-rain,.wgFlag-ufo{animation:mgFloat .8s infinite alternate}
.wgFlag-snail{animation:wgCreep 1.8s infinite alternate}
.wgFlag-meteor{animation:wgRock 1.1s infinite}
.wgFlag-heat svg{animation:wgHeat .65s infinite alternate}
.wgFlag-hat{background:#ff9f53}
.wgFx-twirl{animation:wgWhisk 1.1s both}
.wgFx-defeat{animation:wgDefeat 1.35s both}
.wgFx-run svg{animation:mgRattle .14s infinite alternate}
.wgFx-coin{animation:wgEarn .74s both}
.wgWorld .wgTray button{cursor:grab}
.wgWorld .wgTray button:active{cursor:grabbing}
.wgGame .wgFlag-sleep{rotate:13deg}
.wgGame .wgFlag-bug{width:69%;height:70%}
.wgGame .wgFlag-hat{width:80%;height:80%}
.wgBook .mgSpecimen{overflow-wrap:anywhere}
.mgDialog:has(.wgGame[data-finished=false]) .resultBanner{display:none}
.wgGame .wgStage,.wgWorld{border-radius:0 0 18px 18px}
.wgGame .wgTray button{overflow:visible}
.wgGame .wgFlag-hat{animation:wgBonk .4s infinite alternate}
@keyframes wgSpark{from{opacity:.32;scale:.5}to{scale:1.12}}
@keyframes wgEarn{to{translate:-50% -220%;opacity:0}}
@keyframes wgRock{0%{translate:24% -32%;scale:.54}73%{translate:0;scale:.98}84%{rotate:-6deg}93%{rotate:8deg}}
@keyframes wgCreep{from{translate:-13% 0}to{translate:10% 4%}}
@keyframes wgHeat{to{scale:.85;rotate:-10deg;filter:drop-shadow(0 0 6px #ff6f00)}}
@keyframes wgRoot{from{stroke-dashoffset:1}to{stroke-dashoffset:0}}
@keyframes wgWhisk{0%{scale:.2}45%{scale:1.2;rotate:195deg}100%{left:var(--x);top:var(--y);rotate:420deg;opacity:0}}
@keyframes wgDefeat{0%{scale:1.1}23%{scale:1.3 .5;rotate:17deg}45%{scale:1.15;rotate:170deg;translate:21% -105%}100%{scale:.05;rotate:670deg;translate:200% 380%}}
@media(max-width:730px){
 .wgGame .mgGrid button{min-height:86px;font-size:11px}
 .wgBook .mgGrid svg{height:53px}
 .wgBar .wgBuy{max-width:94px}.wgBar .wgBuy .wgCoin{font-size:10px}
 .wgStars svg{top:46%;left:5%;width:12%}
}
@media(max-height:550px) and (orientation:portrait),(max-width:570px) and (max-height:550px){
 dialog.mgDialog:has(.wgGame){overflow-y:auto}
}

.wgGame .wgModes .wgAdventure,.wgGame .wgModes button.wgAdventure:hover{
 transform:none;rotate:none;translate:none;transition:none
}

.wgOverlay:has(.wgHelp){background:#3e432e38;padding:13px 16px}
.wgOverlay .wgHelp{
 width:min(735px,100%);max-height:100%;padding:15px 22px 19px;
 display:flex;flex-direction:column;gap:12px;text-align:left
}
.wgGuideTitle{display:flex;align-items:center;gap:10px;justify-content:center}
.wgGuideTitle strong{font-size:31px;letter-spacing:-1px}
.wgGuideTitle svg{width:53px;animation:mgHop 2.3s infinite}
.wgTopics,.wgFoot{display:flex;justify-content:center;align-items:center;gap:10px;flex:none}
.wgTopics button,.wgFoot button{border:2px solid;border-radius:28px;background:white;padding:8px 16px;box-shadow:0 2px;font-size:15px}
.wgTopics button[aria-pressed=true]{background:var(--k);color:white;border-color:var(--k);box-shadow:0 2px var(--k)}

.wgGame .wgFoot button{font-size:17px;flex:1;padding:11px 6px;box-shadow:1px 3px;border-width:2px}
.wgGame .wgFoot .mgPrimary{background:var(--yellow)}
.wgGuideBody{overflow-y:auto;overscroll-behavior:contain;scrollbar-width:thin;scrollbar-color:#ae876f transparent;padding:4px 3px;min-height:0;outline-offset:0}
.wgLesson{display:grid;grid-template-columns:40% 1fr;gap:12px 20px;align-items:stretch}
.wgRecipe{background:#e5f6be;border:2px solid;border-radius:17px 21px 15px 23px;padding:16px 10px;text-align:center;display:flex;flex-direction:column;justify-content:center;gap:12px;font-size:16px;line-height:1.3}
.wgRecipe>b{font-size:22px;line-height:1.08}
.wgRecipe>div{display:flex;align-items:center;justify-content:center;gap:1px;font-size:22px;font-weight:bold}
.wgRecipe>div svg{width:24%;min-width:0;animation:mgFloat 2s ease-in-out alternate infinite}
.wgRecipe>div svg:nth-child(3){animation-delay:-1.1s}
.wgRecipe>div svg:last-child{width:31%;animation:mgHop 2.4s infinite}
.wgLesson ol{margin:0;padding:0;list-style:none;counter-reset:garden;align-self:center}
.wgLesson li{position:relative;counter-increment:garden;padding-left:36px;font-size:15px;line-height:1.25}
.wgLesson li+li{margin-top:10px}
.wgLesson li:before{content:counter(garden);position:absolute;top:1px;left:0;display:grid;place-content:center;width:23px;height:23px;border-radius:50%;background:#ffda54;border:2px solid;box-shadow:0 1px;font-weight:bold;rotate:-7deg}
.wgLesson li:nth-child(2):before{background:#a2dfff}.wgLesson li:nth-child(3):before{background:#b5eb8c}.wgLesson li:last-child:before{background:#e4bcff}
.wgLesson li b,.wgHelpLine b{display:block;font-size:17px;line-height:1.16;margin-bottom:2px}
.wgGuideTip{grid-column:1/-1;display:flex;align-items:center;gap:8px;border-top:1px dashed #827575;padding:8px 0 0;font-size:15px;line-height:1.23}
.wgGuideTip svg{width:26px;flex:none}
.wgHelpLine{display:flex;gap:14px;align-items:center;text-align:left;padding:11px 8px;line-height:1.3;font-size:15px}
.wgHelpLine+.wgHelpLine{border-top:1px dashed #281b2480}
.wgHelpLine svg{width:49px;flex:none}
.wgHelpLine[data-current=true]{background:#e5f6be;border-radius:12px}
.wgBar [aria-label="Garden guide"][aria-pressed=true]{background:#ffda54}
@media(max-width:645px){
 .wgOverlay:has(.wgHelp){padding:7px}
 .wgOverlay .wgHelp{padding:9px 10px 13px;gap:7px}
 .wgGuideTitle strong{font-size:23px}.wgGuideTitle svg{width:35px}
 .wgTopics,.wgFoot{gap:5px}.wgTopics button{padding:6px 3px;font-size:clamp(11px,3.1vw,14px);flex:1;white-space:nowrap}
 .wgGame .wgFoot button{font-size:clamp(12px,3.55vw,16px);padding:9px 2px}
 .wgLesson{grid-template-columns:1fr;gap:10px}
 .wgRecipe{padding:8px;display:grid;grid-template-columns:37% 1fr;gap:4px 7px;align-items:center;text-align:left;font-size:13px}
 .wgRecipe>div{grid-column:1;grid-row:1/3;font-size:13px;gap:0}.wgRecipe>b{font-size:16px;grid-column:2}
 .wgRecipe>div svg{width:22%}.wgRecipe>div svg:last-child{width:28%}
 .wgLesson li{font-size:13px;padding-left:30px}.wgLesson li+li{margin-top:7px}
 .wgLesson li:before{width:20px;height:20px}
 .wgLesson li b,.wgHelpLine b{font-size:15px;line-height:1.1}
 .wgGuideTip{font-size:13px;padding-top:6px}
 .wgHelpLine{gap:8px;font-size:13px;padding:9px 2px}.wgHelpLine svg{width:34px}
}
@media(max-height:610px){
 .wgOverlay:has(.wgHelp){padding-block:6px}
 .wgOverlay .wgHelp{gap:6px;padding-block:8px 12px}
 .wgGuideTitle svg{width:30px}.wgGuideTitle strong{font-size:22px}
 .wgTopics button{padding-block:5px}.wgGame .wgFoot button{padding-block:7px}
 .wgLesson li{font-size:13px}.wgLesson li+li{margin-top:6px}
 .wgLesson li b,.wgHelpLine b{font-size:15px}
 .wgHelpLine{padding-block:7px;font-size:13px}
}
@media(max-height:450px) and (orientation:landscape){
 .wgGuideTitle{display:none}
 .wgLesson{gap:8px 14px;grid-template-columns:34% 1fr}
 .wgRecipe{display:flex;text-align:center;padding:6px;gap:6px;font-size:13px}
 .wgRecipe>b{font-size:16px}.wgRecipe>div{font-size:16px}
 .wgLesson li b{display:inline;margin-right:5px}.wgGuideTip{font-size:13px}
 .wgGuideTip svg{width:18px}
}
`
