import{$ as m,$$ as P,icon as r,reg as u,onAction as L}from"../core/dom.js";import{t as e}from"../core/i18n.js";import{fmtDT as f,fmtYear as S}from"../core/format.js";import{params as E,state as v,RM as H}from"../core/state.js";import{store as z}from"../core/store.js";import{currentExh as g,nextExh as j,exhStatus as C}from"../data/exhibitions.js";import{workById as F,workCopy as I,workItems as M}from"../data/works.js";import{artURL as q}from"../art/generators.js";import{mountCountdown as y}from"../components/countdown.js";import{lbOpen as R}from"../components/lightbox.js";import{toast as T}from"../components/toast.js";import*as o from"../audio/ambience.js";import{syncSound as B}from"../components/chrome.js";export const title=()=>e("exh.kicker");function A(){const t=g(),a=C(t),l=e("exh.cur."+t.id),i=j(t),c=a==="live"?t.end:t.start,d=a==="live"?e("ui.untilEnd"):e("ui.untilStart");let n="";return a==="live"?n=`<a class="btn solid" href="exhibition.html?view=hall" data-act="enter-hall" style="font-size:16px;padding:17px 44px">${r("i-eye")} ${e("exh.enter")}</a>`:a==="soon"?n=`<div class="lockednote">${r("i-clock")} ${e("exh.locked")}</div>`:n=`<div class="endednote">${e("exh.endedNote")}</div>`,`<div class="view"><div class="wrap"><section class="exh-land">
    <div class="kicker reveal" style="justify-content:center"><span class="st">✦</span>${e("exh.kicker")}</div>
    <span class="badge ${a} reveal"><span class="dot"></span>${e("ui.status."+a)}</span>
    <h1 class="reveal">${l.t}</h1>
    <div class="exh-dates reveal">${e("exh.opensAt")}: ${f(t.start)} · ${e("exh.closesAt")}: ${f(t.end)}</div>
    <div class="exh-poster reveal" style="--d:.1s"><div class="gframe"><div class="mat"><img src="${q(t.key,1100)}" alt="${l.t}" draggable="false"></div></div></div>
    <p class="cur-note reveal">${l.note}</p>
    ${a!=="ended"?`<div class="cd-label reveal">${d}</div><div class="cd reveal" id="exhCd" data-target="${c}"></div>`:""}
    <div class="reveal">${n}</div>
    <div class="exh-meta reveal"><span>${r("i-ticket")} ${e("exh.free")}</span><span>${r("i-clock")} ${e("exh.always")}</span><span>${r("i-eye")} ${e("exh.count")}</span></div>
    ${i?`<div class="nextcard reveal">
      <span><span class="kicker" style="margin-bottom:6px">${e("exh.nextK")}</span><h3>${e("exh.cur."+i.id).t}</h3>
        <span style="color:var(--faint);font-size:13.5px">${f(i.start)}</span></span>
      <span style="text-align:end"><span style="display:block;font-size:12px;color:var(--faint);margin-bottom:6px">${e("exh.nextIn")}</span>
        <span class="cdmini" id="nextCd" data-target="${i.start}"></span></span></div>`:""}
  </section></div></div>`}function D(){const t=g();if(C(t)!=="live")return history.replaceState(null,"","exhibition.html"),T(e("toast.notLive"),"warn"),A();const a=e("exh.cur."+t.id),l=["","small","off1","","small off2",""],i=t.works.map((c,d)=>{const n=F(c),h=I(c);return`<figure class="hang ${l[d]} reveal">
      <div class="gframe" data-art data-act="exh-open" data-i="${d}" role="button" tabindex="0" aria-label="${h.t} — ${e("ui.view")}">
        <div class="mat"><img src="${q(n.gen,1100)}" alt="${h.t}" draggable="false" loading="${d>1?"lazy":"eager"}"></div>
      </div>
      <figcaption class="placard"><div class="t">${h.t}</div>
        <div class="s"><span>${e("exh.year")} ${S(n.date)}</span><span>${e("exh.edition")} ${n.ed[0][1]}</span>${n.ex?`<span class="ex">✦ ${e("exh.exTag")}</span>`:""}</div>
      </figcaption></figure>`}).join("");return`<div class="view">
    <div class="hallprog" id="hallProg"></div>
    <div class="hallbar">
      <a class="backlink" style="margin:0" href="exhibition.html">${r("i-back","flip")} ${e("exh.backLand")}</a>
      <span class="t">${e("exh.hallK")} — ${a.t}</span>
      <span class="cdmini" id="hallCd" data-target="${t.end}"></span>
    </div>
    <div class="hall">
      <div class="hall-intro">
        <div class="kicker reveal" style="justify-content:center"><span class="st">✦</span>${e("exh.kicker")}</div>
        <h1 class="reveal">${a.t}</h1><p class="reveal">${a.note}</p>
        <span class="scrollhint reveal">${e("exh.scrollHint")}${r("i-down")}</span>
      </div>
      ${i}
      <div class="hall-end">
        <div class="orn"><span>✦</span></div>
        <h2>${e("exh.endT")}</h2><p>${e("exh.endP")}</p>
        <div class="acts"><a class="btn" href="forum.html">${r("i-reply")} ${e("exh.guestCta")}</a><a class="btn ghost" href="exhibition.html">${e("exh.exit")}</a></div>
      </div>
    </div>
    <div class="musicbar">
      <span class="eq" id="eq" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
      <span class="mt"><b>${a.track}</b><span id="npState">${v.muted?e("exh.mutedLabel"):e("exh.nowPlaying")}</span> · <span>${e("exh.unique")}</span></span>
      <span class="mctl">
        <input type="range" class="vol" id="volRange" min="0" max="100" value="${Math.round(v.vol*100)}" aria-label="${e("exh.volume")}">
        <button class="ibtn" id="hallMute" data-act="sound" aria-pressed="${!v.muted}" aria-label="${e("exh.mute")}">${r(v.muted?"i-mute":"i-snd")}</button>
      </span>
    </div>
    ${!o.playing()&&!v.muted?`<div class="soundhint" id="sndHint">${e("exh.tapSound")}</div>`:""}
  </div>`}export function render(){return E().get("view")==="hall"?D():A()}export function mount(){E().get("view")==="hall"?U():K()}function K(){const t=m("#exhCd");t&&y(t,t.dataset.target,!1);const a=m("#nextCd");a&&y(a,a.dataset.target,!0)}function U(){document.body.classList.add("in-hall"),u(()=>document.body.classList.remove("in-hall"));const t=m("#hallCd");t&&y(t,t.dataset.target,!0);const a=m("#hallProg"),l=()=>{const s=document.documentElement.scrollHeight-innerHeight;a.style.setProperty("--p",(s>0?scrollY/s*100:0)+"%")};addEventListener("scroll",l,{passive:!0}),l(),u(()=>removeEventListener("scroll",l));const i=m("#volRange");if(i){const s=p=>{const x=p.target.value/100;z.set("vol",x),o.setVolume(x),p.target.style.setProperty("--fill",p.target.value+"%")};i.addEventListener("input",s),i.style.setProperty("--fill",i.value+"%"),u(()=>i.removeEventListener("input",s))}const c=m("#sndHint");if(c){const s=()=>{o.start(),c.remove()};document.addEventListener("pointerdown",s,{once:!0}),u(()=>{document.removeEventListener("pointerdown",s),c.remove()})}const d=P("#eq i");let n;const h=new Uint8Array(32),b=()=>{const s=o.analyser();o.playing()&&s&&!v.muted?(s.getByteFrequencyData(h),d.forEach((p,x)=>{let w=0;for(let $=x*5;$<x*5+5;$++)w+=h[$];p.style.height=Math.max(4,w/5/255*26)+"px"})):d.forEach(p=>p.style.height="4px"),n=requestAnimationFrame(b)};H||(n=requestAnimationFrame(b)),u(()=>cancelAnimationFrame(n));const k=()=>{const s=o.audioCtx();s&&(document.hidden&&o.playing()?s.suspend().catch(()=>{}):!document.hidden&&o.playing()&&s.resume().catch(()=>{}))};document.addEventListener("visibilitychange",k),u(()=>document.removeEventListener("visibilitychange",k)),B()}L("enter-hall",()=>{v.muted||o.start()}),L("exh-open",t=>{const a=g();R(M(a.works),parseInt(t.dataset.i))});