import{icon as p,onAction as x,reg as k,$ as y,pageURL as b}from"../core/dom.js";import{t as a}from"../core/i18n.js";import{N as n,fmtDate as g}from"../core/format.js";import{params as u}from"../core/state.js";import{ARTICLES as e}from"../data/articles.js";import{artURL as w}from"../art/generators.js";import{copyText as A}from"../components/clipboard.js";export const title=()=>a("mag.title");function $(){return`<svg viewBox="0 0 300 430" role="img" aria-label="La Chambre claire — Roland Barthes">
    <defs><linearGradient id="bcg" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#171410"/><stop offset="1" stop-color="#0B0A08"/></linearGradient>
    <linearGradient id="bcf" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#8A6D1F"/><stop offset=".5" stop-color="#E8C766"/><stop offset="1" stop-color="#8A6D1F"/></linearGradient></defs>
    <rect x="6" y="4" width="288" height="422" fill="url(#bcg)" stroke="url(#bcf)" stroke-width="2"/>
    <rect x="20" y="18" width="260" height="394" fill="none" stroke="#C9A227" stroke-width="1" opacity=".7"/>
    <rect x="26" y="24" width="248" height="382" fill="none" stroke="#C9A227" stroke-width=".5" opacity=".4"/>
    <text x="150" y="120" text-anchor="middle" fill="#F3E3B0" font-family="Cormorant Garamond,Georgia,serif" font-size="34" font-weight="600">La Chambre</text>
    <text x="150" y="162" text-anchor="middle" fill="#F3E3B0" font-family="Cormorant Garamond,Georgia,serif" font-size="34" font-weight="600">claire</text>
    <line x1="90" y1="196" x2="210" y2="196" stroke="#C9A227" stroke-width="1"/>
    <text x="150" y="232" text-anchor="middle" fill="#A89B80" font-family="Cormorant Garamond,Georgia,serif" font-size="17" letter-spacing="4">ROLAND BARTHES</text>
    <g transform="translate(150,320)" stroke="#C9A227" stroke-width="1.4" fill="none" stroke-linecap="round">
      <circle r="30"/><circle r="10"/><path d="M19 0h8M13.4 13.4l5.7 5.7M0 19v8M-13.4 13.4l-5.7 5.7M-19 0h-8M-13.4 -13.4l-5.7 -5.7M0 -19v-8M13.4 -13.4l5.7 -5.7"/></g>
    <text x="150" y="392" text-anchor="middle" fill="#7A7060" font-family="Cormorant Garamond,Georgia,serif" font-size="14" letter-spacing="3">1980</text>
    <rect x="6" y="4" width="10" height="422" fill="rgba(0,0,0,.5)"/>
  </svg>`}const h=t=>`<div class="mmeta"><span>${a("mag.issue")} ${n(t.iss)}</span><span>${g(t.date)}</span><span>${n(t.mins)} ${a("mag.mins")}</span></div>`;function v(){const t=e[0],s=a("mag.arts.book"),i=e.slice(1).map((o,l)=>{const r=a("mag.arts."+o.id);return`<a class="mcard reveal" style="--d:${l*.1}s" href="magazine.html?a=${o.id}">
      <span class="im"><img src="${w(o.art,900)}" alt="${r.t}" loading="lazy" draggable="false"></span>
      <span class="tx"><span class="mtag">${a("mag.tags."+o.tag)}<span class="iss">${a("mag.issue")} ${n(o.iss)}</span></span>
        <h3>${r.t}</h3><p>${r.lead}</p>${h(o)}</span></a>`}).join("");return`<div class="view"><div class="wrap">
    <section class="vhead">
      <div class="kicker reveal"><span class="st">✦</span>${a("mag.kicker")}</div>
      <h1 class="reveal">${a("mag.title")}</h1><p class="intro reveal">${a("mag.intro")}</p>
    </section>
    <section style="padding-top:10px">
      <a class="mfeat reveal" href="magazine.html?a=book">
        <span class="book3d">${$()}</span>
        <span><span class="mtag">${a("mag.tags.book")}<span class="iss">${a("mag.issue")} ${n(t.iss)} · ${g(t.date)}</span></span>
          <h2>${s.t}</h2><p class="lead">${s.lead}</p>${h(t)}
          <span class="btn sm" style="margin-top:18px">${a("mag.read")} ${p("i-arr","flip")}</span></span>
      </a>
      <div class="mgrid">${i}</div>
    </section></div></div>`}function C(t){const s=e.find(c=>c.id===t);if(!s)return v();const i=a("mag.arts."+t),o=i.ps.map((c,m)=>{let d=`<p class="${m===0?"lead":""}">${c.p}</p>`;return m===1&&(d+=`<div class="pull">«${i.pull}»</div>`),m===0&&t==="book"&&(d=`<div class="bookmeta"><span class="cov">${$()}</span>
        <dl><dt>${a("mag.book.author")}</dt><dd>${a("mag.book.authorV")}</dd>
        <dt>${a("mag.book.orig")}</dt><dd class="ltr" style="font-style:italic">${a("mag.book.origT")}</dd>
        <dt>${a("mag.book.year")}</dt><dd>${a("mag.book.yearV")}</dd>
        <dt>${a("mag.book.genre")}</dt><dd>${a("mag.book.genreV")}</dd></dl></div>`+d),d}).join(""),l=e.indexOf(s),r=e[(l+e.length-1)%e.length],f=e[(l+1)%e.length];return`<div class="view article"><div class="readprog" id="readProg"></div><div class="wrap">
    <section>
      <a class="backlink" href="magazine.html">${p("i-back","flip")} ${a("mag.back")}</a>
      <div class="ahead">
        <div class="mtag reveal">${a("mag.tags."+s.tag)}<span class="iss">${a("mag.issue")} ${n(s.iss)}</span></div>
        <h1 class="reveal">${i.t}</h1>
        <div class="byline reveal"><span>${a("mag.byline")}</span><span>${g(s.date)}</span><span>${n(s.mins)} ${a("mag.mins")}</span>
          <button class="linklike" data-act="copy-article" data-id="${t}">${p("i-link")} ${a("mag.share")}</button></div>
      </div>
      <div class="prose reveal">${o}</div>
      <div class="orn"><span>✦</span></div>
      <div class="anav">
        <a href="magazine.html?a=${r.id}"><span>${a("mag.prev")}</span>${a("mag.arts."+r.id).t}</a>
        <a href="magazine.html?a=${f.id}" style="text-align:end"><span>${a("mag.next")}</span>${a("mag.arts."+f.id).t}</a>
      </div>
    </section></div></div>`}export function render(){const t=u().get("a");return t?C(t):v()}export function mount(){const t=y("#readProg");if(!t)return;const s=()=>{const i=document.documentElement.scrollHeight-innerHeight;t.style.setProperty("--p",(i>0?scrollY/i*100:0)+"%")};addEventListener("scroll",s,{passive:!0}),s(),k(()=>removeEventListener("scroll",s))}x("copy-article",t=>A(b("magazine.html?a="+t.dataset.id)));