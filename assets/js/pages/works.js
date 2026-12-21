import{onAction as e}from"../core/dom.js";import{t}from"../core/i18n.js";import{N as n,fmtYear as l}from"../core/format.js";import{params as d}from"../core/state.js";import{WORKS as o,workCopy as c,workItems as p}from"../data/works.js";import{artURL as f}from"../art/generators.js";import{lbOpen as m}from"../components/lightbox.js";import{openWork as v}from"../components/drawer.js";export const title=()=>t("works.title");export function render(){const s=o.map((a,r)=>{const i=c(a.id);return`<article class="wcard reveal" style="--span:${a.span};--d:${r%2*.1}s">
      <div class="wfig" data-art data-act="work-open" data-id="${a.id}" role="button" tabindex="0" aria-label="${i.t} — ${t("ui.view")}" style="--ar:${a.ar}">
        <img src="${f(a.gen,1100)}" alt="${i.t}" draggable="false" loading="${r>1?"lazy":"eager"}">
        <button class="info-fab" data-act="work-info" data-id="${a.id}" aria-label="${t("works.info")}"><svg class="ic"><use href="#i-info"/></svg></button>
      </div>
      <div class="wcap"><span class="no">${n(String(r+1).padStart(2,"0"))}</span><h3>${i.t}</h3><span class="yr">${l(a.date)}</span>
        <button class="ibtn" data-act="work-info" data-id="${a.id}" aria-label="${t("works.info")}" title="${t("works.info")}"><svg class="ic"><use href="#i-info"/></svg></button></div>
      <p class="wstory">${i.s}</p>
    </article>`}).join("");return`<div class="view"><div class="wrap">
    <section class="vhead">
      <div class="kicker reveal"><span class="st">✦</span>${t("works.kicker")}</div>
      <h1 class="reveal">${t("works.title")}</h1>
      <p class="intro reveal">${t("works.intro")}</p>
    </section>
    <section style="padding-top:10px"><div class="wgrid">${s}</div></section>
  </div></div>`}export function mount(){const s=d().get("w");s&&(setTimeout(()=>v(s),300),history.replaceState(null,"","works.html"))}e("work-open",s=>m(p(o.map(a=>a.id)),o.findIndex(a=>a.id===s.dataset.id)));