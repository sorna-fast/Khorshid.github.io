import{$ as d,reg as v,onAction as f}from"../core/dom.js";import{t as s}from"../core/i18n.js";import{fmtYear as u}from"../core/format.js";import{RM as $,FINE as g}from"../core/state.js";import{WORKS as k,workCopy as p,workItems as b}from"../data/works.js";import{currentExh as x,exhStatus as w}from"../data/exhibitions.js";import{artURL as y}from"../art/generators.js";import{mountCountdown as I}from"../components/countdown.js";import{lbOpen as A}from"../components/lightbox.js";export const title=()=>s("ui.nav.home");export function render(){const a=x(),e=w(a),o=e==="live",i=[["works","works.html","I"],["learn","learn.html","II"],["forum","forum.html","III"],["mag","magazine.html","IV"],["exh","exhibition.html","V"]].map(([t,n,l],h)=>{const c=s("home.doors."+t);let m=`<span>${c.m}</span>`;return t==="exh"&&(m=`<span class="badge ${e}"><span class="dot"></span>${s("ui.status."+e)}</span><span class="cdmini" id="doorCd" data-target="${e==="live"?a.end:a.start}"></span>`),`<a class="door reveal" style="--d:${h*.08}s" href="${n}">
      <span class="num">${l}</span>
      <span><h3>${c.t}</h3><p>${c.d}</p><span class="meta">${m}</span></span>
      <svg class="ic arr flip" aria-hidden="true"><use href="#i-arr"/></svg></a>`}).join("");return`<div class="view"><div class="wrap">
    <section class="hero">
      <div class="reveal">
        <div class="kicker"><span class="st">✦</span>${s("home.kicker")}</div>
        <h1>${s("home.title")}</h1>
        <p class="sub">${s("home.sub")}</p>
        <div class="ctas">
          <a class="btn solid" href="works.html">${s("home.ctaWorks")}</a>
          <a class="btn" href="exhibition.html">${o?'<span class="badge live" style="border:none;padding:0"><span class="dot"></span></span>':""}${s("home.ctaExh")}</a>
        </div>
      </div>
      <div class="hero-art reveal" style="--d:.15s" id="heroArt">
        <div class="gframe slim" data-art data-act="feat-open" role="button" tabindex="0" aria-label="${s("ui.view")}">
          <div class="mat"><img src="${y("horizon",1100)}" alt="${p("horizon").t}" draggable="false"></div>
        </div>
        <div class="feat-cap"><span class="t">${p("horizon").t}</span><span class="y">${s("home.featKicker")} · ${u("2024-03-21")}</span></div>
        <p class="wstory">${s("home.featStory")}</p>
        <div class="feat-links">
          <button class="linklike" data-act="work-info" data-id="horizon"><svg class="ic"><use href="#i-info"/></svg> ${s("home.featInfo")}</button>
          <a href="works.html">${s("home.featAll")} <svg class="ic flip"><use href="#i-arr"/></svg></a>
        </div>
      </div>
    </section>
    <section>
      <div class="kicker reveal"><span class="st">✦</span>${s("home.doorsKicker")}</div>
      <h2 class="reveal" style="font-size:clamp(28px,4vw,44px);margin-bottom:30px">${s("home.doorsTitle")}</h2>
      <div class="doors">${i}</div>
    </section>
    <div class="orn reveal"><span>✦</span></div>
    <section class="manifesto reveal">
      <svg class="seal" viewBox="0 0 48 48" aria-hidden="true"><use href="#seal"/></svg>
      <div class="kicker" style="justify-content:center">${s("home.manifestoKicker")}</div>
      <p>«${s("home.manifesto")}»</p>
    </section>
  </div></div>`}export function mount(){const a=d("#doorCd");if(a&&I(a,a.dataset.target,!0),!$&&g){const e=d("#heroArt");let o,r=0,i=0;const t=()=>{const l=e.getBoundingClientRect();i=Math.max(-14,Math.min(14,(innerHeight/2-l.top-l.height/2)*.03))},n=()=>{r+=(i-r)*.08,e.style.transform=`translateY(${r}px)`,o=requestAnimationFrame(n)};addEventListener("scroll",t,{passive:!0}),t(),o=requestAnimationFrame(n),v(()=>{removeEventListener("scroll",t),cancelAnimationFrame(o)})}}f("feat-open",()=>A(b(k.map(a=>a.id)),0));