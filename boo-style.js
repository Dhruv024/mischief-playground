export default `
dialog.booDialog{border:3px solid #171221;box-shadow:0 5px #171221;width:min(97vw,167dvh,1420px);max-width:99vw;max-height:99dvh;overflow:hidden;border-radius:min(22px,2vw);background:#130e24;padding:0;color:#1c1421}
dialog.booDialog::backdrop{background:#080317dc}
dialog.booDialog>article>aside[role=status]{position:absolute;bottom:1cqw;left:50%;transform:translateX(-50%);width:max-content;max-width:90%;margin:0;pointer-events:none;z-index:4}
dialog.booDialog>article{display:block;min-height:0;max-height:none;overflow:hidden;margin:0;padding:0;width:100%;border:0;background:none}
dialog.booDialog>article>.close,dialog.booDialog>article>h2{display:none}
.ba-scene{position:relative;display:block;width:100%;aspect-ratio:16/9;overflow:hidden;isolation:isolate;container-type:inline-size;font-family:'Balsamiq Sans',sans-serif;user-select:none;touch-action:none;-webkit-touch-callout:none;color:#21162b}
.ba-scene canvas,.ba-fade,.ba-shade{display:block;position:absolute;inset:0;width:100%;height:100%;max-height:none;outline:none}
.ba-scene canvas{background:#161126;touch-action:none}
.ba-fade{background:linear-gradient(90deg,#100921ee 0%,#1a1234ca 30%,#17102a26 55%,transparent 76%);pointer-events:none}
.ba-scene button{display:flex;align-items:center;justify-content:center;gap:.65cqw;color:#21162b;background:#fff2d4;border:.29cqw solid #190f20;box-shadow:0 .34cqw 0 #190f20;border-radius:5cqw;font-size:1.62cqw;line-height:1;font-family:inherit;font-weight:700;letter-spacing:0;cursor:pointer;min-width:0;min-height:0;padding:0;transition:scale .15s,background-color .15s;touch-action:none}
.ba-scene button:focus-visible{outline:.29cqw solid #82f8fa;outline-offset:.32cqw}
.ba-scene button:active{scale:.95}
.ba-scene svg{display:block;width:2.7cqw;height:2.7cqw;flex-shrink:0}
.ba-scene .ba-round{position:absolute;aspect-ratio:1;width:4.5cqw;z-index:2;font-size:3cqw;border-width:.32cqw;box-shadow:0 .23cqw #160c21;border-radius:50%}
.ba-round svg{width:74%;height:74%}
.ba-scene .ba-back,.ba-mute,.ba-help,.ba-pause{top:1.35cqw;right:1.5cqw}
.ba-scene .ba-back{left:1.5cqw}
.ba-scene .ba-help{right:7.05cqw;background:#cea7fe}
.ba-scene .ba-pause{background:#ffcb20}
.ba-cover{position:absolute;top:6%;left:4.5%;bottom:4%;width:42%;display:flex;align-items:center;flex-direction:column;justify-content:center;text-align:center}
.ba-cover h1{display:flex;flex-direction:column;gap:.5cqw;align-items:center;font:bold 10.2cqw/.8 'Balsamiq Sans',sans-serif;letter-spacing:-.35cqw;transform:rotate(-5deg);color:#fff4d6;margin:0 0 2.8cqw;-webkit-text-stroke:.72cqw #170e21;paint-order:stroke fill;text-shadow:0 .68cqw #1d1127,.32cqw .81cqw #170e21,0 .91cqw 2.4cqw #a660f57a;animation:baFloat 4s ease-in-out infinite}
.ba-cover h1 em{font-style:normal;color:#ffcb3f;font-size:11.1cqw}
.ba-levels{display:grid;grid-template-columns:1fr 1fr;gap:.96cqw .79cqw;width:100%}
.ba-levels button{height:4.48cqw;font-size:1.68cqw;letter-spacing:-.05cqw;position:relative}
.ba-levels button b{position:absolute;right:.36cqw;top:-.7cqw;background:#82edb8;border:.2cqw solid #181022;border-radius:50%;padding:.14cqw}
.ba-levels button[aria-pressed=true]{background:var(--paper-color);outline:.2cqw solid #fff4d5;outline-offset:.1cqw;rotate:-1.1deg}
.ba-cover p,.ba-paper p{display:flex;justify-content:center;align-items:center;margin:1.1cqw auto .9cqw;padding:0;font-size:1.78cqw;line-height:1.21;max-width:39cqw;min-height:4.4cqw;letter-spacing:0}
.ba-cover p{color:#fff6df;text-shadow:0 .16cqw .16cqw #110d1f}
.ba-scene .ba-go{font-size:2.27cqw;min-width:23cqw;padding:0 2.2cqw;height:5.2cqw;background:#ffcb27;box-shadow:inset 0 -.45cqw #ff9b23,0 .34cqw #160d1d;transform:rotate(-1deg)}
.ba-go svg{width:2cqw;height:2cqw}
.ba-shade{background:#090723a3;display:grid;place-items:center}
.ba-paper{padding:3cqw 3cqw 1.8cqw;width:48cqw;max-height:52cqw;box-sizing:border-box;position:relative;background:#fff4d8;color:#231632;display:flex;flex-direction:column;align-items:center;justify-content:center;text-align:center;box-shadow:0 .48cqw #190e24;border:.33cqw solid #190e24;border-radius:2.6cqw;animation:baPop .22s ease-out}
.ba-paper .ba-return{width:3.88cqw;left:1.25cqw;top:1.25cqw;background:white}
.ba-paper .ba-sign{position:absolute;top:-3.1cqw;left:calc(50% - 3cqw);width:6cqw;height:6cqw;border-radius:50%;border:.32cqw solid #21172b;display:grid;place-items:center;background:#ffcb28;transform:rotate(-10deg)}
.ba-sign svg{width:85%;height:85%}
.ba-scene .ba-paper h2{display:block;color:inherit;font-family:inherit;font-size:3.48cqw;margin:.38cqw auto 0;line-height:1.15;letter-spacing:-.09cqw}
.ba-paper p{margin:.5cqw 0 .81cqw}
.ba-lesson{display:flex;flex-direction:column;text-align:left;border-block:.14cqw dashed #876e55;padding:.8cqw 0;gap:.68cqw}
.ba-lesson>div{display:flex;align-items:center;gap:1.12cqw;font-size:1.57cqw;line-height:1.18}
.ba-lesson svg,.ba-lesson b{height:3.8cqw;width:3.8cqw;display:grid;place-items:center;font-size:3.5cqw;flex:none}
.ba-lesson strong{font-size:1.8cqw;margin-right:.6cqw}
.ba-paper .ba-tip{font-size:1.57cqw;font-weight:bold;min-height:0;margin:1cqw auto 1.4cqw}
.ba-small{width:38cqw;gap:.8cqw;padding-bottom:2.3cqw}
.ba-small p{min-height:0;margin:0 0 .5cqw}
.ba-small>button:not(.ba-go){background:transparent;border:none;box-shadow:none;height:3.25cqw;font-size:1.85cqw}
.ba-small>button:last-child{text-decoration:underline;text-decoration-color:#ee724d;text-underline-offset:.3cqw}
.ba-scene .ba-stick{position:absolute;bottom:1.55cqw;left:1.6cqw;display:grid;place-items:center;aspect-ratio:1;width:11.1cqw;border-radius:50%;border:.29cqw solid #fffbf3b8;background:#fffcf22e;box-shadow:0 .2cqw .45cqw #160d2969;touch-action:none;cursor:grab}
.ba-stick i{display:block;pointer-events:none;aspect-ratio:1;width:45%;border-radius:50%;background:#fffaf1bf;border:.17cqw solid #fffaff80;box-shadow:0 .13cqw .36cqw #100824ac}
.ba-scene .ba-ghost,.ba-scene .ba-dash{bottom:1.72cqw;background:#ffcb27;right:10.2cqw;width:10.35cqw;border-width:.41cqw;overflow:hidden}
.ba-scene .ba-dash{width:7.65cqw;right:1.55cqw;bottom:2.28cqw;background:#c188ef}
.ba-dash svg,.ba-ghost svg{width:80%;height:80%}
.ba-ghost.lit{outline:.24cqw solid #a7ffe8;box-shadow:0 0 1.5cqw #69ffe6}
.ba-ghost:after,.ba-dash:after{content:'';position:absolute;inset:0;background:conic-gradient(#241c4199 var(--cool,0deg),transparent 0deg);pointer-events:none}
@keyframes baFloat{50%{translate:0 -.55cqw;rotate:2deg}}
@keyframes baPop{from{opacity:0;scale:.9;rotate:-3deg}}
@media(hover:hover){.ba-scene button:hover{scale:1.04}.ba-small>button:not(.ba-go):hover{background:#ffe198}}
@media(pointer:coarse){dialog.booDialog::backdrop{background:#100c1b}dialog.booDialog{width:min(100vw,177.77dvh);max-width:100vw;max-height:100dvh;border:0;border-radius:0}.ba-scene .ba-pause,.ba-scene .ba-help,.ba-scene .ba-mute,.ba-scene .ba-back{width:5.8cqw}.ba-scene .ba-help{right:8cqw}.ba-scene .ba-stick{width:12.7cqw}}
@media(prefers-reduced-motion:reduce){.ba-scene *{animation:none!important;transition:none!important}}
`

