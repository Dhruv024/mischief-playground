import {rateDrawing,revealScore} from './sketch-rating'
import {getDraft,saveDraft,palette,pathFor,compress} from './weird-draft'
;(() => {
  if (customElements.get('mischief-hero')) return;
  const template = document.createElement('template');
  template.innerHTML = `
<style>
:host{display:block;isolation:isolate;color:var(--mischief-ink,#101010);font:400 16px/1.45 var(--mischief-font,"Balsamiq Sans","Trebuchet MS",sans-serif);--ink:var(--mischief-ink,#101010);--cream:var(--mischief-paper,#fff);--yellow:#ffe58a;--lime:#cce38b;--red:#101010}
*{box-sizing:border-box} button{font:inherit;color:inherit;cursor:pointer}button:focus-visible,a:focus-visible,svg:focus-visible{outline:3px solid #6748ef;outline-offset:4px}
.hero{padding:0 clamp(18px,3.6vw,46px) clamp(25px,4vw,48px);background:var(--cream)}
.brand{display:flex;align-items:center;gap:14px;position:sticky;top:0;z-index:2;background:var(--cream);border-bottom:1px dashed #aaa;padding:15px 0;margin-bottom:clamp(20px,3vw,38px)}.word{margin-right:auto}.dismiss{flex:none;width:38px;height:38px;border:2px solid;border-radius:50%;box-shadow:0 2px var(--ink);background:white;font-size:26px;font-weight:700;line-height:1;display:grid;place-items:center;padding:0}.dismiss:hover{background:var(--yellow);transform:rotate(-8deg)}
.word{font-size:clamp(20px,3vw,30px);font-weight:950;line-height:1;letter-spacing:-.07em}.edition{font:750 11px/1.3 ui-monospace,monospace;letter-spacing:.1em;text-transform:uppercase}
.grid{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:clamp(18px,3.6vw,48px);align-items:center}
.kicker{display:inline-block;background:var(--lime);border:2px solid var(--ink);box-shadow:2px 3px var(--ink);border-radius:999px;padding:5px 11px;transform:rotate(-4deg);font-size:12px;font-weight:850;letter-spacing:.04em}
h2{font-weight:700;letter-spacing:-.065em;font-size:clamp(40px,5.25vw,66px);line-height:.87;margin:20px 0 19px}
h2 em{font-style:normal;color:var(--red);background:linear-gradient(transparent 76%,#ffc1b3 76%,#ffc1b3 95%,transparent 95%);padding-right:.035em}.desc{font-size:clamp(16px,1.7vw,19px);max-width:27ch;margin:0 0 21px}
.actions,.tools{display:flex;flex-wrap:wrap;align-items:center;gap:10px}.cta{border:2px solid var(--ink);border-radius:999px;font-weight:700;background:#111;color:#fff;box-shadow:0 4px #ff5431;padding:12px 18px;min-height:48px;transition:transform .15s,box-shadow .15s}.cta:hover:not(:disabled){transform:translate(-1px,-2px);box-shadow:0 6px #ff5431}.cta:active:not(:disabled){transform:translate(0,4px);box-shadow:none}.cta:disabled{opacity:.52;cursor:not-allowed}
.plain{background:none;border:2px solid var(--ink);border-radius:999px;min-height:44px;padding:6px 12px;font-size:14px;font-weight:700;box-shadow:0 2px var(--ink)}
.stage{position:relative;margin:8px 6px 12px 0;padding:11px;background:var(--yellow);border:2px solid var(--ink);border-radius:19px;box-shadow:4px 5px var(--ink);min-width:0}
.top{display:flex;justify-content:space-between;gap:8px;padding:1px 3px 9px;font:800 11px/1.3 ui-monospace,monospace;letter-spacing:.04em;text-transform:uppercase}.signal{color:#762141}.stage[data-mode=alive] .signal{color:#304400}
.paper{display:block;width:100%;height:auto;aspect-ratio:400/305;background:#fff;border:2px solid var(--ink);border-radius:11px;touch-action:pan-y;overflow:hidden}.stage[data-custom] .paper{touch-action:none;cursor:crosshair}
.sprite{transform-box:view-box;transform-origin:50% 77%}.spark,.moves{opacity:0}.stage[data-mode=alive] .sprite{animation:wiggle .72s ease-in-out 5}.stage[data-mode=alive] .spark,.stage[data-mode=alive] .moves{animation:pulse .72s ease-in-out 5}
@keyframes wiggle{0%,100%{transform:translate(0,0) rotate(0) scale(1)}22%{transform:translate(-6px,-15px) rotate(-10deg) scale(.95,1.07)}49%{transform:translate(3px,3px) rotate(4deg) scale(1.11,.9)}73%{transform:translate(8px,-11px) rotate(10deg) scale(.96,1.06)}}
@keyframes pulse{0%,100%{opacity:0}30%,72%{opacity:1}}
.tools{justify-content:space-between;margin-top:8px}.tools[hidden]{display:none}.colors{display:flex;gap:4px}.ink{display:grid;place-items:center;width:44px;height:44px;border:0;background:none;padding:4px;border-radius:100%}.ink span{display:block;background:var(--swatch);border:2px solid var(--ink);border-radius:999px;width:26px;height:26px}.ink[aria-pressed=true]{outline:2px solid var(--ink);outline-offset:-2px}.tools .plain{background:#fff7eb}
.status{margin:11px 0 0;font:750 12px/1.35 ui-monospace,monospace;min-height:1.35em}.tag{position:absolute;pointer-events:none;bottom:-16px;right:6px;background:var(--lime);border:2px solid var(--ink);border-radius:4px;padding:3px 7px;transform:rotate(7deg);font-size:10px;font-weight:900;letter-spacing:.05em}

.dismiss:focus-visible{outline-offset:1px}
.stage[data-custom]{padding-bottom:18px}
.stage[data-custom] .tag{transform:rotate(4deg);bottom:-12px}
[data-face]{display:none}
.stage[data-mode=alive] [data-face]{display:inline}
.stage[data-mode=alive] [data-custom-art]{transform:var(--fit)}
.expression{animation:pop .38s ease-out both}
.eyes{animation:blink 1.85s ease-in-out infinite}
.grin{transform-origin:0 20px;animation:chuckle .72s ease-in-out 5}
@keyframes pop{0%{transform:scale(.1)}70%{transform:scale(1.13)}100%{transform:scale(1)}}
@keyframes blink{0%,41%,53%,100%{transform:scaleY(1)}46%,48%{transform:scaleY(.08)}}
@keyframes chuckle{0%,100%{transform:scale(1)}45%{transform:scale(1.17,.68)}}
@media(max-width:740px){
 .hero{padding:0 16px 16px}
 .brand{margin-bottom:16px;padding:9px 0;gap:8px}
 .edition{font-size:9px;letter-spacing:.025em;text-align:right;text-wrap:balance}
 .grid{grid-template-columns:1fr;gap:0}
 .intro{display:contents}
 .kicker{justify-self:start;transform:rotate(-2deg);font-size:10px;padding:3px 8px}
 h2{font-size:clamp(20px,7.05vw,40px);line-height:1.1;margin:12px 0 6px;letter-spacing:-.045em}
 h2 br{display:none}h2 em{margin-left:.16em}
 .desc{max-width:40ch;font-size:15px;line-height:1.23;margin:0 0 10px}
 .stage{margin:2px auto 24px;padding:8px;width:min(98%,390px)}
 .top{font-size:10px;padding-bottom:6px}
 .tools{margin-top:4px;gap:4px}.colors{gap:0}
 .actions{grid-row:5;gap:7px}
 .actions button{flex:auto;font-size:14px;padding:7px 9px;min-height:43px}
 .status{grid-row:6;font-size:11px}
}
@media(max-width:360px){.edition{max-width:96px}.actions button{font-size:13px;padding:6px}.top{letter-spacing:0}.ink{width:37px}}
@media(min-width:741px) and (max-width:920px){.actions{gap:8px}.actions button{font-size:14px;padding:9px 12px}}

@media(prefers-reduced-motion:reduce){*,*::before,*::after{animation:none!important;transition:none!important}.stage[data-mode=alive] .spark{opacity:1}}

.tools{gap:5px;justify-content:center}.tools .colors{margin-right:auto;gap:0}.tools [data-board]{background:#fff}.tools .plain{font-size:14px;padding:5px 10px;min-height:37px}
.stage:not([data-custom]) :is(.colors,[data-clear],.entryTools){display:none}
.entryTools{display:flex;align-items:center;gap:10px;margin:6px 0 3px}
.entryTools button{background:var(--lime);font-size:14px;flex:none;min-height:38px}
.entryTools small{font-size:12px;line-height:1.16}
.tools [data-board] svg{vertical-align:-3px}.tools .plain:hover,.entryTools button:hover{transform:rotate(-2deg)}
.entryTools button:disabled{opacity:.52;cursor:not-allowed}
@media(max-width:440px),(min-width:741px) and (max-width:910px){
 .tools .ink{height:34px;width:31px}.ink span{width:21px;height:21px}.tools .plain{padding:5px 7px;font-size:13px}
 .entryTools{gap:7px}.entryTools button{font-size:13px;padding:5px 9px}
}
@media(max-width:345px){.tools .ink{width:26px}.tools .plain{font-size:12px;padding:4px}}

.paperFrame{position:relative;container-type:inline-size}
.rating{position:absolute;z-index:1;display:flex;align-items:baseline;justify-content:center;gap:.025em;pointer-events:none;left:50%;top:50%;transform:translate(-50%,-50%) rotate(-6deg);font-size:23cqw;line-height:1;font-weight:700;letter-spacing:-.045em;color:#ffdc37;-webkit-text-stroke:.095em #141321;paint-order:stroke fill;filter:drop-shadow(0 .045em 0 #141321) drop-shadow(.02em .025em 0 white) drop-shadow(-.025em -.015em 0 white)}
.rating[hidden]{display:none}.rating b{font-size:1.14em;font-weight:700}.rating span{color:white;font-size:.81em}
.rating.rolling{animation:countJump .1s ease-in-out infinite alternate}
.rating.landed{animation:stickScore .88s cubic-bezier(.33,.02,.25,1) both}
@keyframes countJump{to{transform:translate(-50%,-50%) rotate(4deg) scale(1.065)}}
@keyframes stickScore{
 0%{transform:translate(-50%,-50%) rotate(-5deg) scale(1.16)}
 24%,48%{top:50%;left:50%;transform:translate(-50%,-50%) rotate(-6deg)}
 86%{top:9%;left:13%;transform:translate(-50%,-50%) rotate(-12deg) scale(.32)}
 100%{top:11%;left:14%;transform:translate(-50%,-50%) rotate(-5deg) scale(.38)}
}
@media(prefers-reduced-motion:reduce){.rating{top:11%;left:14%;transform:translate(-50%,-50%) rotate(-5deg) scale(.38)}}
:host([mini]) :is(.brand,.kicker,h2,.desc,.entryTools,[data-board],[data-edit]){display:none}
:host([mini]) .hero{padding:0 14px 12px}
:host([mini]) .status{text-align:center}
</style>
<section class="hero" aria-labelledby="mischief-title">
 <header class="brand"><span class="word">mischief<span style="color:#a32962">✱</span></span><span class="edition">Launching · Doodle Alive</span><button class="dismiss" type="button" aria-label="Close Doodle Alive">×</button></header>
 <div class="grid">
  <div class="intro"><span class="kicker">✳ THE WEIRD DOODLE CHALLENGE</span><h2 id="mischief-title">Draw it weird.<br><em>Make it move.</em></h2><p class="desc">This thing is called Gobble. Give it a heartbeat, then see if you can draw something weirder.</p>
  <div class="actions"><button class="cta" data-play>✦ Bring to life</button><button class="plain" data-edit>Draw your own</button></div><p class="status" role="status" aria-live="polite">Psst… Gobble is asleep.</p></div>
  <div class="stage" data-mode="idle">
   <div class="top"><span data-label>Fig. 01 · Gobble</span><span class="signal" data-signal>● Asleep</span></div>
   <div class="paperFrame"><svg class="paper" viewBox="0 0 400 305" role="img" aria-label="Gobble, a pink doodle with two wonky eyes, three teeth, and little blue booties">
    <defs><pattern id="dots" width="14" height="14" patternUnits="userSpaceOnUse"><circle cx="2" cy="2" r="1" fill="#dedede"/></pattern></defs>
    <rect width="400" height="305" fill="url(#dots)"/>
    <ellipse cx="204" cy="258" rx="97" ry="10" fill="#231a1918" class="shadow"/>
    <g class="spark" fill="#f6f76e" stroke="#211a18" stroke-width="2.7"><path d="M77 67l5 13 15 3-13 5-5 15-5-14-14-4 13-5z"/><path d="M327 119l4 10 11 2-10 4-4 11-3-10-10-3 9-3z"/><path d="M286 49l3 8 8 2-8 3-2 8-4-8-8-2 8-3z"/></g>
    <path class="moves" d="M80 151q-12 8-15 20m11-3-9 12m259-8q12 9 12 22m-10-3 2 10" stroke="#dc3654" stroke-width="4" stroke-linecap="round" fill="none"/>
    <g class="sprite" stroke-linejoin="round" stroke-linecap="round">
     <g data-sample stroke="#211a18" stroke-width="5" >
      <path d="M132 185q-27-8-33-23l-10 4m8-8-8-9m170 31q33 2 41-22l7 4m-6-6 5-9" fill="none"/>
      <path d="M161 220l-4 22m70-21 9 20" fill="none"/>
      <path d="M157 235q-25 1-25 11-1 10 31 5l6-10zm78 1q22 0 26 9 6 11-26 9l-8-11z" fill="#adddf2"/>
      <path d="M127 202q-16-24-10-57 4-29 27-42l-1-22 20 14 24-3q31-6 49 2l16-14 2 28q26 12 23 54 3 40-37 58-49 22-91 4-17-7-22-22z" fill="#fa90ad"/>
      <path d="M183 90q-12-22-25-24m27 23q4-21 17-26" fill="none"/>
      <path d="M147 143q-7-18 7-27 17-10 26 8 8 23-7 29-17 6-26-10z" fill="#fff8e8"/>
      <path d="M202 127q9-24 28-16 17 7 12 31-5 20-25 14-19-6-15-29z" fill="#eefc7f"/>
      <circle cx="166" cy="135" r="4.5" fill="#211a18" stroke="none"/><circle cx="218" cy="128" r="5.2" fill="#211a18" stroke="none"/>
      <path d="M162 177q24 13 68-3-6 25-30 27-25-1-38-24z" fill="#211a18" stroke-width="4"/>
      <path d="M172 181l5 9 7-7m14 1 5 9 6-12m9-2 4 5 4-9" stroke="#fff8e8" stroke-width="3" fill="none"/>
      <path d="m136 168 7 2m4-6 7 1m91-6 6-3m-4 11 9-3" stroke="#b92659" stroke-width="3"/>
      <path d="M185 164l7-6 5 7" fill="none" stroke-width="3.5"/>
     </g>
     <g data-custom-art>
      <g data-strokes fill="none" stroke-width="5.5"></g>
      <g data-face stroke="#211a18" stroke-width="3.6" fill="#211a18">
       <g class="expression">
        <g class="eyes">
         <path d="M-38-2a15 18 0 1 0 30 0a15 18 0 1 0-30 0M8-3a15 18 0 1 0 30 0a15 18 0 1 0-30 0" fill="white"/>
         <circle cx="-20" cy="-1" r="8"/><circle cx="21" cy="-1" r="8"/>
         <g fill="white" stroke="none"><circle cx="-17" cy="-5" r="3.7"/><circle cx="24" cy="-5" r="3.7"/></g>
        </g>
        <path d="M-5 9Q0 5 5 9Q0 19-5 9Z" stroke="white" stroke-width="3" paint-order="stroke"/>
        <path d="M-39 18l9 1m60 0 9-2" stroke="#ff7c99" stroke-width="7"/>
        <g class="grin">
         <path d="M-16 21Q0 27 16 20Q13 39 0 39Q-13 39-16 21Z" stroke="white" stroke-width="6" paint-order="stroke"/>
         <path d="M-9 32Q-3 27 0 30Q6 27 9 32Q0 42-9 32Z" fill="#ff829c" stroke="none"/>
        </g>
       </g>
      </g>
     </g>
    </g>
   </svg>
    <div class="rating" role="img" hidden><b></b><span>/10</span></div>
   </div>
   <div class="tools"><div class="colors" aria-label="Ink colors"><button class="ink" data-ink="#211a18" aria-label="Black ink" aria-pressed="true" style="--swatch:#211a18"><span></span></button><button class="ink" data-ink="#fa639e" aria-label="Pink ink" aria-pressed="false" style="--swatch:#f96c96"><span></span></button><button class="ink" data-ink="#2286eb" aria-label="Blue ink" aria-pressed="false" style="--swatch:#4f75e9"><span></span></button></div><button class="plain" data-board><svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true" fill="#ffdb4d" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path d="M6 5H2Q2 12 8 12M18 5h4q0 7-6 7M5 3h14q0 12-7 12T5 3ZM12 15v4m-5 2h10l-1-2H8Z"/></svg> Leaderboard</button><button class="plain" data-clear>Clear</button></div>
   <div class="entryTools"><button class="plain" data-save>Save &amp; enter →</button><small>Save here first. Name it before posting.</small></div>
   <span class="tag" aria-hidden="true">DOODLE NO. 01</span>
  </div>
 </div>
</section>`;
  class MischiefHero extends HTMLElement {
    constructor() {
      super();
      this.attachShadow({mode:'open'}).append(template.content.cloneNode(true));
      const q = s => this.shadowRoot.querySelector(s);
      const stage = q('.stage'), pad = q('svg'), sample = q('[data-sample]'), strokes = q('[data-strokes]');
      const play = q('[data-play]'), edit = q('[data-edit]'), status = q('.status'), label = q('[data-label]'), signal = q('[data-signal]'), tools = q('.tools');
      const inks = [...this.shadowRoot.querySelectorAll('[data-ink]')];
      let lines=[], custom = false, ink = '#211a18', id = null, line;
      const face = q('[data-face]'), art = q('[data-custom-art]');
      let cancelRating
      this.stopRating=()=>{cancelRating?.();cancelRating=null}
      const state = mode => {
        if(mode!=='alive')this.stopRating()
        stage.dataset.mode = mode;
        stage.toggleAttribute('data-custom',custom);
        q('.tag').textContent = custom ? 'DOODLE NO. 02' : 'DOODLE NO. 01';
        signal.textContent = mode === 'alive' ? '● Alive!' : mode === 'draw' ? '○ Ready' : '● Asleep';
        q('.shadow').style.display = custom && mode !== 'alive' ? 'none' : '';
        if(custom) pad.setAttribute('aria-label',mode === 'alive' ? 'Your animated drawing with blinking eyes, a nose and a smiling mouth' : 'Drawing area');
      };
      // Fit only during playback. Editing always uses the original paper coordinates.
      const fitDrawing = () => {
        const {x,y,width,height} = strokes.getBBox();
        const cx = x + width/2, cy = y + height/2;
        const fit = Math.min(2.5,304/(width+6),194/(height+6));
        const size = Math.max(.54,Math.min(1.32,Math.max(width,height)*fit/194));
        art.style.setProperty('--fit','translate(200px,157px) scale('+fit+') translate('+(-cx)+'px,'+(-cy)+'px)');
        face.setAttribute('transform','translate('+cx+' '+(cy-7*size/fit)+') scale('+size/fit+')');
      };
      const sync = () => {q("[data-save]").disabled=!lines.length;play.disabled = custom && !strokes.childElementCount;};
      const make = () => {
        if (id !== null) return;
        if (play.disabled) return;
        const wasAlive = stage.dataset.mode === 'alive';
        if (wasAlive) { state(custom ? 'draw' : 'idle'); void stage.offsetWidth; }
        if(custom) fitDrawing();
        state('alive');
        if(custom)cancelRating=revealScore(q('.rating'),rateDrawing(lines));
        play.textContent = '↻ Wiggle again';
        status.textContent = custom ? 'Weirdness score! Only votes count for the leaderboard.' : 'Gobble is alive. The boots are doing their best.';
        this.dispatchEvent(new CustomEvent('mischief:doodle-alive',{bubbles:true,composed:true,detail:{kind:custom?'custom':'sample'}}));
      };
      const reset = () => {
        custom = false; strokes.replaceChildren(); art.style.display='none'; sample.style.display = ''; lines=[];
        label.textContent='Fig. 01 · Gobble';edit.textContent='Draw your own';play.textContent='✦ Bring to life';status.textContent='Psst… Gobble is asleep.';
        pad.setAttribute('role','img');pad.setAttribute('aria-label','Gobble, a pink doodle with wonky eyes, three teeth and blue boots');state('idle');sync();
      };
      const draw = () => {
        if (id !== null) return;
        if(custom) { reset(); return; }
        custom = true; art.style.display=''; sample.style.display = 'none'; lines=[];
        label.textContent='Fig. 02 · Your creature';edit.textContent='Back to Gobble';play.textContent='✦ Bring to life';status.textContent='Draw in the box with your finger, mouse, or pen.';
        pad.setAttribute('role','group');pad.setAttribute('aria-label','Drawing area');state('draw');sync();
      };
      const point = e => {const r=pad.getBoundingClientRect();const x=Math.max(3,Math.min(397,(e.clientX-r.left-2)*400/(r.width-4)));const y=Math.max(3,Math.min(302,(e.clientY-r.top-2)*305/(r.height-4)));return [x.toFixed(1),y.toFixed(1)];};
      q('.dismiss').addEventListener('click',()=>this.closest('dialog').close());
      const drawLine=row=>{
        line=document.createElementNS('http://www.w3.org/2000/svg','path');
        line.setAttribute('stroke',palette[row[0]]);
        line.setAttribute('d',pathFor(row)); strokes.append(line);
      };
      this.editDraft=()=>{
        const d=getDraft()
        if(!custom)draw()
        if(d?.lines){lines=d.lines.map(row=>row.slice());strokes.replaceChildren();lines.forEach(drawLine);sync();status.textContent='Your saved sketch. Keep drawing or enter it below.'}
      };
      const visit=submit=>{
        if(id!==null)return
        if(custom && lines.length){
          if(lines.length>128){status.textContent='This challenge allows 128 strokes. Try a simpler sketch.';return}
          saveDraft({name:getDraft()?.name||'',lines:compress(lines)})
        }
        this.dispatchEvent(new CustomEvent('weird:board',{bubbles:true,detail:submit?'enter':'top'}))
      }
      q('[data-board]').addEventListener('click',()=>visit(false))
      q('[data-save]').addEventListener('click',()=>visit(true))
      play.addEventListener('click',make);edit.addEventListener('click',draw);
      inks.forEach(b=>b.addEventListener('click',()=>{ink=b.dataset.ink;inks.forEach(i=>i.setAttribute('aria-pressed',String(i===b)));if(custom){state('draw');play.textContent='✦ Bring to life';}}));
      q('[data-clear]').addEventListener('click',()=>{if(id!==null)return;strokes.replaceChildren();lines=[];state('draw');play.textContent='✦ Bring to life';status.textContent='Blank paper. Draw something weird.';sync();});
      pad.addEventListener('pointerdown',e=>{
        if(!custom||id!==null||e.button!==0)return;
        if(lines.length>=128){status.textContent='128 strokes! Save your doodle or clear the page.';return}
        e.preventDefault();state('draw');play.textContent='✦ Bring to life';status.textContent='Ready when you are.';
        id=e.pointerId;pad.setPointerCapture(id);
        const [x,y]=point(e);
        const row=[palette.indexOf(ink),Math.round(x),Math.round(y)];
        lines.push(row);drawLine(row);sync();
      });
      pad.addEventListener('pointermove',e=>{
        if(e.pointerId!==id||!line)return;
        const [x,y]=point(e).map(Math.round),row=lines[lines.length-1];if(!row)return;
        if(row.at(-2)===x&&row.at(-1)===y)return;
        row.push(x,y);line.setAttribute('d',line.getAttribute('d')+' L '+x+' '+y);
      });
      for(const event of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(event,e=>{if(e.pointerId===id){id=null;line=null;}});
      reset();
      if(this.hasAttribute('mini')){
        draw()
        const storageKey='mini:sketch'
        try{
          const saved=JSON.parse(localStorage.getItem(storageKey))
          if(Array.isArray(saved)&&saved.length&&saved.length<=128){lines=saved;lines.forEach(drawLine);sync()}
        }catch{}
        const remember=()=>{try{localStorage.setItem(storageKey,JSON.stringify(compress(lines)))}catch{}}
        for(const evt of ['pointerup','pointercancel','lostpointercapture'])pad.addEventListener(evt,remember)
        q('[data-clear]').addEventListener('click',remember)
        const undo=document.createElement('button')
        undo.className='plain';undo.textContent='Undo'
        undo.onclick=()=>{
          if(id!==null||!lines.length)return
          lines.pop();strokes.lastElementChild.remove();state('draw');play.textContent='✦ Bring to life'
          status.textContent='Last stroke undone.';sync();remember()
        }
        tools.insertBefore(undo,q('[data-clear]'))
      }
    }
    disconnectedCallback(){this.stopRating()}
  }
  customElements.define('mischief-hero',MischiefHero);
})();
