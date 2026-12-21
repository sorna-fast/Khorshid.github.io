import{$ as h,esc as f,icon as p,onAction as g,reg as k}from"../core/dom.js";import{t as e}from"../core/i18n.js";import{N as $,fmtRel as S}from"../core/format.js";import{params as x}from"../core/state.js";import{CATS as y}from"../data/forum-seed.js";import*as c from"../data/forum-store.js";import{openModal as A,closeModal as F}from"../components/modal.js";import{toast as b}from"../components/toast.js";import{go as L}from"../core/router.js";export const title=()=>e("forum.kicker");const u={q:"",sort:"new"},q=["I","II","III","IV"];function R(t){return`<button class="likebtn ${t.liked?"liked":""}" data-act="like" data-id="${t.id}" data-base="${t.base}" aria-pressed="${t.liked}">${p("i-heart")} <span>${$(t.likes)}</span></button>`}function E(t){return`<button class="trow" data-act="thread-open" data-id="${t.id}">
    <span><h3>${f(t.title)}</h3>
      <span class="by">${e("forum.by")} ${f(t.author)} ${t.official?`<span class="obadge">${e("forum.official")}</span>`:""} ${t.mine?`<span class="ybadge">${e("forum.you")}</span>`:""}<span>· ${S(t.ts)}</span></span></span>
    <span class="nums"><span>${p("i-reply")} ${e("forum.replies")}: ${$(t.replies.length)}</span><span>${p("i-heart")} ${$(t.likes)}</span></span>
  </button>`}function T(t){let s=t;if(u.q){const o=u.q.toLowerCase();s=s.filter(a=>a.title.toLowerCase().includes(o)||a.body.toLowerCase().includes(o)||a.replies.some(r=>r.body.toLowerCase().includes(o)))}return[...s].sort((o,a)=>u.sort==="new"?a.ts-o.ts:u.sort==="active"?a.last-o.last:a.likes+a.replies.length-(o.likes+o.replies.length))}function P(){return`<div class="ftools reveal">
    <label class="search">${p("i-search")}<input id="fSearch" type="search" placeholder="${e("forum.search")}" value="${f(u.q)}" aria-label="${e("forum.search")}"></label>
    <select id="fSort" aria-label="${e("forum.sortNew")}">
      <option value="new" ${u.sort==="new"?"selected":""}>${e("forum.sortNew")}</option>
      <option value="active" ${u.sort==="active"?"selected":""}>${e("forum.sortActive")}</option>
      <option value="top" ${u.sort==="top"?"selected":""}>${e("forum.sortTop")}</option>
    </select>
    <button class="btn sm solid" data-act="new-thread">${p("i-reply")} ${e("forum.new")}</button>
  </div>`}const C=t=>`<div class="fempty"><div class="orn"><span>✦</span></div>${e("forum.empty")}${t||""}</div>`;function I(){const t=c.allThreads(),s=y.map((a,r)=>{const l=e("forum.cats")[r],n=t.filter(d=>d.cat===a),m=[...n].sort((d,v)=>v.last-d.last)[0],i=n.reduce((d,v)=>d+v.replies.length,0);return`<a class="fcat reveal" style="--d:${r*.07}s" href="forum.html?c=${a}">
      <span class="num">${q[r]}</span><h3>${l.t}</h3><p>${l.d}</p>
      <span class="stats"><span>${e("forum.threads")}: ${$(n.length)}</span><span>${e("forum.replies")}: ${$(i)}</span></span>
      <span class="latest">✦ ${m?f(m.title):e("forum.first")}</span></a>`}).join(""),o=T(t);return`<div class="view"><div class="wrap">
    <section class="vhead">
      <div class="kicker reveal"><span class="st">✦</span>${e("forum.kicker")}</div>
      <h1 class="reveal">${e("forum.title")}</h1><p class="intro reveal">${e("forum.intro")}</p>
    </section>
    <section style="padding-top:8px"><div class="fcats">${s}</div></section>
    <section style="padding-top:12px">
      <div class="kicker reveal"><span class="st">✦</span>${e("forum.latest")}</div>
      ${P()}
      <div class="tlist reveal" id="fList">${o.length?o.map(E).join(""):C()}</div>
    </section></div></div>`}function M(t){const s=y.indexOf(t);if(s<0)return I();const o=e("forum.cats")[s],a=T(c.allThreads().filter(r=>r.cat===t));return`<div class="view"><div class="wrap">
    <section class="vhead">
      <a class="backlink" href="forum.html">${p("i-back","flip")} ${e("forum.all")}</a>
      <div class="kicker reveal"><span class="st">✦</span>${e("forum.kicker")} · ${q[s]}</div>
      <h1 class="reveal">${o.t}</h1><p class="intro reveal">${o.d}</p>
    </section>
    <section style="padding-top:8px">${P()}
      <div class="tlist reveal" id="fList">${a.length?a.map(E).join(""):C(`<br><br><button class="btn sm" data-act="new-thread" data-cat="${t}">${e("forum.first")}</button>`)}</div>
    </section></div></div>`}function j(t,s,o){return`<div class="post ${s?"op":""} reveal" id="post-${t.id}">
    <div class="ph"><span class="avatar">${f([...t.author][0]||"؟")}</span><span class="who">${f(t.author)}</span>
      ${t.official?`<span class="obadge">${e("forum.official")}</span>`:""}${t.mine?`<span class="ybadge">${e("forum.you")}</span>`:""}
      <span class="when">· ${S(t.ts)}</span></div>
    ${s?`<h2 class="pt">${f(t.title)}</h2>`:""}
    <div class="pb">${f(t.body)}</div>
    <div class="pf">${R(t)}${t.mine?`<button class="delbtn" data-act="${s?"del-thread":"del-reply"}" data-id="${t.id}" data-parent="${o}">${p("i-trash")} ${e("forum.del")}</button>`:""}</div>
  </div>`}function N(t){const s=c.getThread(t);if(!s)return I();const o=e("forum.cats")[y.indexOf(s.cat)],a=[...s.replies].sort((r,l)=>r.ts-l.ts);return`<div class="view"><div class="wrap" style="max-width:860px">
    <section>
      <a class="backlink" href="forum.html?c=${s.cat}">${p("i-back","flip")} ${o.t}</a>
      ${j(s,!0,t)}
      <div class="kicker" style="margin-top:30px"><span class="st">✦</span>${e("forum.replies")}: ${$(a.length)}</div>
      ${a.map(r=>j(r,!1,t)).join("")}
      <form class="replyform reveal" id="replyForm" data-thread="${t}" novalidate>
        <h3>${e("forum.replyT")}</h3>
        <div class="fld"><label>${e("forum.replyPh")}</label><textarea name="body" placeholder="${e("forum.replyPh")}"></textarea><span class="err">${e("forum.errBody")}</span></div>
        <div class="frow">
          <div class="fld"><label>${e("forum.namePh")}</label><input name="name" maxlength="24" placeholder="${e("forum.guest")}"></div>
          <div style="display:flex;align-items:flex-end;margin-bottom:14px"><button class="btn solid" type="submit">${p("i-reply")} ${e("forum.send")}</button></div>
        </div>
      </form>
    </section></div></div>`}export function render(){const t=x();return t.get("t")?N(t.get("t")):t.get("c")?M(t.get("c")):I()}export function mount(){const t=x(),s=t.get("c"),o=h("#fSearch"),a=h("#fSort");if(o){let l;const n=m=>{clearTimeout(l),l=setTimeout(()=>{u.q=m.target.value;let i=c.allThreads();s&&(i=i.filter(d=>d.cat===s)),i=T(i),h("#fList").innerHTML=i.length?i.map(E).join(""):C()},160)};o.addEventListener("input",n),k(()=>o.removeEventListener("input",n))}if(a){const l=n=>{u.sort=n.target.value,window.dispatchEvent(new CustomEvent("app:rerender"))};a.addEventListener("change",l),k(()=>a.removeEventListener("change",l))}const r=h("#replyForm");if(r){const l=n=>{n.preventDefault();const m=r.body.value.trim(),i=r.name.value.trim()||e("forum.guest"),d=r.body.closest(".fld");if(m.length<10){d.classList.add("bad"),r.body.focus();return}d.classList.remove("bad");const v=c.addReply(r.dataset.thread,{body:m,author:i});b(e("forum.replyPosted"),"ok"),window.dispatchEvent(new CustomEvent("app:rerender")),requestAnimationFrame(()=>{const w=h("#post-"+v.id);w&&(w.classList.add("flash"),w.scrollIntoView({behavior:"smooth",block:"center"}))})};r.addEventListener("submit",l),k(()=>r.removeEventListener("submit",l))}}function V(t){const s=y.map((o,a)=>`<option value="${o}" ${o===t?"selected":""}>${e("forum.cats")[a].t}</option>`).join("");A(`<h2>${e("forum.new")}<button class="ibtn" data-act="modal-close" aria-label="${e("ui.close")}">${p("i-x")}</button></h2>
    <form id="threadForm" novalidate>
      <div class="fld"><label>${e("forum.catPh")}</label><select name="cat">${s}</select></div>
      <div class="fld"><label>${e("forum.titlePh")}</label><input name="title" maxlength="120" placeholder="${e("forum.titlePh")}"><span class="err">${e("forum.errTitle")}</span></div>
      <div class="fld"><label>${e("forum.bodyPh")}</label><textarea name="body" placeholder="${e("forum.bodyPh")}"></textarea><span class="err">${e("forum.errBody")}</span></div>
      <div class="fld"><label>${e("forum.namePh")}</label><input name="name" maxlength="24" placeholder="${e("forum.guest")}"></div>
      <div style="display:flex;gap:12px;margin-top:8px">
        <button class="btn solid" type="submit">${e("forum.submit")}</button>
        <button class="btn ghost" type="button" data-act="modal-close">${e("forum.cancel")}</button>
      </div>
    </form>`),h("#threadForm").addEventListener("submit",o=>{o.preventDefault();const a=o.currentTarget,r=a.title.value.trim(),l=a.body.value.trim(),n=a.name.value.trim()||e("forum.guest"),m=a.cat.value,i=a.title.closest(".fld"),d=a.body.closest(".fld");if(i.classList.toggle("bad",r.length<4),d.classList.toggle("bad",l.length<10),r.length<4||l.length<10){(r.length<4?a.title:a.body).focus();return}const v=c.addThread({cat:m,title:r,body:l,author:n});F(),b(e("forum.posted"),"ok"),L("forum.html?t="+v.id)})}g("new-thread",t=>V(t.dataset.cat||x().get("c"))),g("thread-open",t=>L("forum.html?t="+t.dataset.id)),g("like",t=>{const s=c.toggleLike(t.dataset.id);t.classList.toggle("liked",s),t.setAttribute("aria-pressed",s),t.querySelector("span").textContent=$(parseInt(t.dataset.base)+(s?1:0))}),g("del-thread",t=>{const s=c.removeThread(t.dataset.id);s&&(L("forum.html?c="+s.obj.cat),b(e("forum.deleted"),"danger",{label:e("forum.undo"),fn:()=>{c.restoreThread(s),b(e("forum.restored"),"ok"),window.dispatchEvent(new CustomEvent("app:rerender"))}},6e3))}),g("del-reply",t=>{const s=c.removeReply(t.dataset.parent,t.dataset.id);s&&(window.dispatchEvent(new CustomEvent("app:rerender")),b(e("forum.deleted"),"danger",{label:e("forum.undo"),fn:()=>{c.restoreReply(s),b(e("forum.restored"),"ok"),window.dispatchEvent(new CustomEvent("app:rerender"))}},6e3))});