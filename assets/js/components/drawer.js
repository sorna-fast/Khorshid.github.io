import{$ as a,esc as d,icon as l,onAction as c}from"../core/dom.js";import{pushOverlay as f,popOverlay as h}from"../core/overlays.js";import{t as s}from"../core/i18n.js";import{N as b,fmtDate as g}from"../core/format.js";import{CONFIG as n}from"../core/config.js";import{WORKS as x,workById as y,workCopy as L,workItems as k}from"../data/works.js";import{artURL as O}from"../art/generators.js";import{copyText as q}from"./clipboard.js";import{lbOpen as w}from"./lightbox.js";import{pageURL as B}from"../core/dom.js";let v=!1,$=null;export function openWork(r){const t=y(r);if(!t)return;const e=L(r),p=t.ed.map((o,i)=>{const u=o[0]==="AP";return`<tr><td class="ltr">${d(o[0])}${u?" · "+s("works.ap"):""}</td><td>${b(o[1])}</td><td class="${i===0?"st-ok":"st-ar"}">${i===0?s("works.avail"):s("works.archive")}</td></tr>`}).join(""),m=[["extPrint",n.links.print],["extIg",n.links.instagram],["extMag",n.links.magnum],["extBeh",n.links.behance]].map(([o,i])=>`<a href="${i}" target="_blank" rel="noopener">${s("works."+o)} ${l("i-ext")}</a>`).join("");a("#drawer").innerHTML=`
    <div class="dr-head"><span class="k">${s("works.drawerK")}</span>
      <button class="ibtn" data-act="drawer-close" aria-label="${s("ui.close")}">${l("i-x")}</button></div>
    <div class="dr-body">
      <div class="gframe slim"><div class="mat"><img src="${O(t.gen,900)}" alt="${d(e.t)}" draggable="false"></div></div>
      <h2 class="dr-title">${d(e.t)}</h2>
      <div class="dr-date">${s("works.date")}: ${g(t.date)}${t.ex?` · <span style="color:var(--gold2)">${s("works.exclusive")}</span>`:""}</div>
      <div class="dr-sec"><div class="k">${s("works.story")}</div><p>${d(e.s)}</p></div>
      <div class="dr-sec"><div class="k">${s("works.philo")}</div><blockquote class="dr-quote">${d(e.p)}</blockquote></div>
      <div class="dr-sec"><div class="k">${s("works.auth")}</div>
        <div class="dr-auth"><svg class="seal" viewBox="0 0 48 48" aria-hidden="true"><use href="#seal"/></svg><p>${d(e.a)}</p></div></div>
      <div class="dr-sec"><div class="k">${s("works.tech")}</div>
        <dl class="dr-tech">
          <dt>${s("works.camera")}</dt><dd class="ltr">${d(t.cam)}</dd>
          <dt>${s("works.lens")}</dt><dd class="ltr">${d(t.lens)}</dd>
          <dt>${s("works.exposure")}</dt><dd>${d(e.x)}</dd>
          <dt>${s("works.paper")}</dt><dd class="ltr">${d(t.paper)}</dd>
        </dl></div>
      <div class="dr-sec"><div class="k">${s("works.editions")}</div>
        <table class="ed-table"><thead><tr><th>${s("works.size")}</th><th>${s("works.count")}</th><th>${s("works.state")}</th></tr></thead>
        <tbody>${p}</tbody></table>
        <p style="font-size:13px;color:var(--faint);margin-top:10px">${s("works.priceReq")}</p></div>
      <div class="dr-sec"><div class="k">${s("works.links")}</div><div class="dr-links">${m}</div></div>
      <div class="dr-acts">
        <button class="btn sm" data-act="copy-work" data-id="${r}">${l("i-link")} ${s("ui.copy")}</button>
        <button class="btn sm ghost" data-act="work-full" data-id="${r}">${l("i-eye")} ${s("works.full")}</button>
      </div>
    </div>`,a("#drawer").hidden=!1,$=document.activeElement,requestAnimationFrame(()=>{a("#drawer").classList.add("open"),a("#drawerBk").classList.add("open")}),f(a("#drawer"),closeDrawer),v=!0,a("#drawer .ibtn").focus()}export function closeDrawer(){v&&(v=!1,h(a("#drawer")),a("#drawer").classList.remove("open"),a("#drawerBk").classList.remove("open"),setTimeout(()=>{a("#drawer").hidden=!0},450),$?.focus?.())}c("work-info",(r,t)=>{t.preventDefault(),t.stopPropagation(),openWork(r.dataset.id)}),c("drawer-close",closeDrawer),c("copy-work",r=>q(B("works.html?w="+r.dataset.id))),c("work-full",r=>{const t=x.map(p=>p.id),e=t.indexOf(r.dataset.id);e>=0?w(k(t),e):w(k([r.dataset.id]),0)});