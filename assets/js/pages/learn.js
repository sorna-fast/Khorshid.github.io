import{$ as f,reg as g,onAction as h,icon as n}from"../core/dom.js";import{t as e}from"../core/i18n.js";import{N as b,fmtTime as v}from"../core/format.js";import{stepURL as p,downloadFinal as x,LESSON as y}from"../art/lesson.js";import{lbOpen as k}from"../components/lightbox.js";import{mountFilm as w,F as o,CH_STARTS as L}from"../components/film.js";export const title=()=>e("learn.title");const T=()=>{const a=e("learn.steps").map((i,s)=>({url:p(s,1200),title:e("learn.chapters")[s],sub:i.d}));return a.push({url:p(5,y.W),title:e("learn.resultTitle"),sub:e("learn.resultSub"),download:!0,filename:"khorshid-lesson-final.jpg"}),a};export function render(){const a=e("learn.steps").map((s,t)=>`
    <button class="step reveal" style="--d:${t%3*.08}s" data-act="lesson-open" data-i="${t}" data-art>
      <span class="im"><img src="${p(t,720)}" alt="${s.n}" loading="lazy" draggable="false"></span>
      <span class="tx"><span class="n">✦ ${e("learn.filmCap")} ${b(t+1)}</span><h3>${s.n}</h3><p>${s.d}</p></span>
    </button>`).join(""),i=e("learn.paras").map((s,t)=>{let r=(s.h?`<h2><span class="no">${b(String(t).padStart(2,"0"))}</span>${s.h}</h2>`:"")+`<p class="${t===0?"lead":""}">${s.p}</p>`;return t===2&&(r+=`<div class="pull">«${e("learn.pull")}»</div>`),t===4&&(r+=`<div class="box"><h4>${e("learn.tipBoxT")}</h4><p>${e("learn.tipBoxP")}</p></div>`),r}).join("");return`<div class="view"><div class="wrap">
    <section class="vhead">
      <div class="kicker reveal"><span class="st">✦</span>${e("learn.kicker")}</div>
      <h1 class="reveal">${e("learn.title")}</h1>
      <p class="intro reveal">${e("learn.lead")}</p>
    </section>
    <section style="padding-top:8px">
      <div class="kicker reveal"><span class="st">✦</span>${e("learn.filmKicker")}</div>
      <div class="player reveal" id="player">
        <div class="stage" id="filmStage">
          <div class="poster" id="filmPoster" data-act="film-toggle" role="button" tabindex="0" aria-label="${e("learn.play")}">
            <img src="${p(5,1200)}" alt="${e("learn.filmTitle")}" draggable="false">
            <span class="pbtn">${n("i-play")}</span>
            <span class="dur ltr">${v(o.dur)}</span>
          </div>
        </div>
        <div class="pbar">
          <button class="ibtn" data-act="film-toggle" id="filmBtn" aria-label="${e("learn.play")}">${n("i-play")}</button>
          <span class="ptime" id="filmTime">${v(o.t)} / ${v(o.dur)}</span>
          <div class="pseek">
            <input type="range" id="filmSeek" min="0" max="${o.dur}" step="0.1" value="${o.t}" aria-label="${e("learn.filmTitle")}">
            <div class="chdots">${L.map((s,t)=>`<button data-act="film-chapter" data-i="${t}" style="left:${s/o.dur*100}%" title="${e("learn.chapters")[t]}" aria-label="${e("learn.chapters")[t]}"></button>`).join("")}</div>
          </div>
          <button class="ibtn" data-act="film-full" id="filmFull" aria-label="Fullscreen">${n("i-full")}</button>
          <span class="pchap" id="filmChap"></span>
        </div>
      </div>
      <p class="hint reveal">${n("i-eye")} ${e("learn.filmSub")}</p>
    </section>
    <section>
      <div class="kicker reveal"><span class="st">✦</span>${e("learn.stepsKicker")}</div>
      <h2 class="reveal" style="font-size:clamp(26px,3.6vw,40px);margin-bottom:28px">${e("learn.stepsTitle")}</h2>
      <div class="steps">${a}</div>
    </section>
    <section>
      <div class="result">
        <div class="reveal">
          <div class="compare" id="cmp" style="--x:50%">
            <img src="${p(5,1200)}" alt="${e("learn.final")}" draggable="false">
            <img class="raw" src="${p(0,1200)}" alt="${e("learn.raw")}" draggable="false">
            <span class="tag l">${e("learn.raw")}</span><span class="tag r">${e("learn.final")}</span>
            <div class="divider"></div>
            <div class="handle" id="cmpHandle" role="slider" tabindex="0" aria-label="${e("learn.compareHint")}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="50">${n("i-cmp")}</div>
          </div>
          <p class="hint">${n("i-cmp")} ${e("learn.compareHint")}</p>
        </div>
        <div class="tx reveal" style="--d:.12s">
          <div class="kicker"><span class="st">✦</span>${e("learn.resultKicker")}</div>
          <h2>${e("learn.resultTitle")}</h2>
          <p>${e("learn.resultSub")}</p>
          <div class="acts">
            <button class="btn solid" data-act="lesson-open" data-i="6">${n("i-eye")} ${e("learn.original")}</button>
            <button class="btn ghost" data-act="lesson-dl">${n("i-dl")} ${e("learn.download")}</button>
          </div>
        </div>
      </div>
    </section>
    <div class="orn reveal"><span>✦</span></div>
    <section style="padding-top:0">
      <div class="kicker reveal" style="justify-content:center"><span class="st">✦</span>${e("learn.textKicker")}</div>
      <h2 class="reveal" style="text-align:center;font-size:clamp(28px,4vw,42px);margin-bottom:36px">${e("learn.textTitle")}</h2>
      <div class="prose reveal">${i}<div class="box"><h4>${e("learn.exT")}</h4><p>${e("learn.exP")}</p></div></div>
      <a class="nextdoor reveal" href="forum.html?c=c3">
        <span><span class="k">${e("learn.nextK")}</span><h3>${e("learn.nextT")}</h3></span>
        ${n("i-arr","flip")}
      </a>
    </section>
  </div></div>`}export function mount(){w();const a=f("#cmp"),i=f("#cmpHandle"),s=l=>{l=Math.max(3,Math.min(97,l)),a.style.setProperty("--x",l+"%"),i.setAttribute("aria-valuenow",Math.round(l))},t=l=>{const d=a.getBoundingClientRect();s((l.clientX-d.left)/d.width*100)};let r=!1;const m=l=>{r=!0,a.setPointerCapture?.(l.pointerId),t(l)},u=l=>{r&&t(l)},c=()=>{r=!1},$=l=>{const d=parseFloat(getComputedStyle(a).getPropertyValue("--x"))||50;l.key==="ArrowLeft"&&(s(d-3),l.preventDefault()),l.key==="ArrowRight"&&(s(d+3),l.preventDefault())};a.addEventListener("pointerdown",m),a.addEventListener("pointermove",u),a.addEventListener("pointerup",c),a.addEventListener("pointercancel",c),i.addEventListener("keydown",$),g(()=>{a.removeEventListener("pointerdown",m),a.removeEventListener("pointermove",u),a.removeEventListener("pointerup",c),a.removeEventListener("pointercancel",c),i.removeEventListener("keydown",$)})}h("lesson-open",a=>k(T(),parseInt(a.dataset.i))),h("lesson-dl",x);