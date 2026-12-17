/* THE PRODUCT LAB · pages, navigation and chat */
(function(){
const L=LAB,S=L.state,t=L.t,ev=L.mark,U=L.ui;
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)];
const root=document.documentElement,main=$('#main'),top=$('#top'),layer=$('#layer'),scrim=$('#scrim'),foot=$('#foot');
const store={get:k=>{try{return localStorage.getItem(k)}catch(e){return null}},set:(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}}};
const qs=new URLSearchParams(location.search),REVIEW=false;
const pick=qs.get('lang')||store.get('lab-lang')||navigator.language||'en';
S.lang=pick.toLowerCase().startsWith('pt')?'pt':'en';
let room='',sub='',open=false,menu=false,seen=null;
const rv=x=>REVIEW&&x?`<p class="rv" lang="pt-BR"><b>${t(U.review)}</b> ${x}</p>`:'';
const P=a=>(a||[]).map(x=>`<p>${t(x)}</p>`).join('');
const href=r=>'#/'+r,cvFile=()=>S.lang==='pt'?'cv-pt.pdf':'cv-en.pdf';

/* ---------------- header and footer ---------------- */
const dark=()=>root.dataset.theme?root.dataset.theme==='dark':matchMedia('(prefers-color-scheme:dark)').matches;
function drawTop(){
  root.lang=S.lang==='pt'?'pt-BR':'en';$('#skip').textContent=t(U.skip);
  top.innerHTML=`<a class="logo" href="#/" aria-label="Glória Grangeia, The Product Lab"><i aria-hidden="true"></i><span>Glória Grangeia</span><small>The Product Lab</small></a>
  <nav id="nav" class="${menu?'open':''}" aria-label="${t(U.menu)}">${L.nav.map(n=>`<a href="${href(n[0])}" ${room===n[0]?'aria-current="page"':''}>${t(n[1])}</a>`).join('')}</nav>
  <div class="tools"><button type="button" class="tbn" data-a="lang" lang="${S.lang==='pt'?'en':'pt-BR'}" aria-label="${S.lang==='pt'?'Switch to English':'Mudar para português'}">${S.lang==='pt'?'EN':'PT'}</button>
  <button type="button" class="tbn" data-a="theme">${t(dark()?U.light:U.dark)}</button>
  <button type="button" class="tbn mb" data-a="menu" aria-expanded="${menu}" aria-controls="nav">${t(menu?U.close:U.menu)}</button></div>`;
  const C=L.contact;
  foot.innerHTML=`<div class="band"><h2>${t(C.h)}</h2><div class="fc"><a href="mailto:${C.email}">${C.email}</a><a href="${C.li}" target="_blank" rel="noopener">LinkedIn</a><a href="${cvFile()}" target="_blank" rel="noopener">${t(U.cv)}</a></div><p class="fl">© 2026 Glória Grangeia</p></div>`;
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-a]');if(!a)return;const k=a.dataset.a;
  if(k==='menu'){menu=!menu;drawTop();$('.mb').focus()}
  if(k==='theme'){root.dataset.theme=dark()?'light':'dark';store.set('lab-theme',root.dataset.theme);drawTop();$('[data-a=theme]').focus()}
  if(k==='lang'){S.lang=S.lang==='pt'?'en':'pt';store.set('lab-lang',S.lang);const y=scrollY;render(true);scrollTo(0,y);$('[data-a=lang]').focus({preventScroll:true})}
  if(k==='map'){setLayer(!open);if(open)$('h2',layer).focus();else{const b=$('#cmap');b&&b.focus()}}
});
$('#skip').addEventListener('click',e=>{e.preventDefault();main.focus();main.scrollIntoView()});
scrim.addEventListener('click',()=>setLayer(false));
document.addEventListener('keydown',e=>{if(e.key!=='Escape')return;if(pop)closePop(true);else if(menu){menu=false;drawTop();$('.mb').focus()}else if(open){setLayer(false);const b=$('#cmap');b&&b.focus()}});

/* ---------------- pages ---------------- */
const askBar=id=>`<form class="askbar" data-ask><label class="sr" for="${id}">${t(U.askLabel)}</label><input id="${id}" maxlength="160" autocomplete="off" placeholder="${t(U.askPh)}"><button type="submit">${t(U.ask)}</button></form>`;
const chips=a=>`<div class="chips">${a.map(k=>`<a href="#/chat/${k}">${t(L.talk[k].label)}</a>`).join('')}</div>`;
const card=(k,big)=>{const c=L.cases[k];return `<a class="cs ${c.tone} ${big?'big':''}" href="#/projects/${k}"><div class="pic">${L.glyph(k)}</div><div class="tx"><h3>${t(c.name)}</h3><p class="who1">${c.name[0]===c.org[0]?'':`<b>${t(c.org)}</b>`}<span>${t(c.roleT)}</span></p><p class="ln1">${t(c.line)}</p><p class="res"><b>${t(c.res[0])}</b> ${t(c.res[1])}</p></div></a>`};

const V={
 ''(){const H=L.home,x0=innerWidth>=900?61:90;
  const st=(k,viz,to)=>`<article class="st">${viz}<h3>${t(H[k][0])}</h3><p>${t(H[k][1])}</p><a class="go" href="#/projects/${to}">${t(L.cases[to].name)}</a></article>`;
  return `
 <section class="hero"><div class="ht"><h1 tabindex="-1">${t(H.h)}</h1><p class="lead">${t(H.sub)}</p><ul class="spc">${H.spec4.map(x=>`<li>${t(x)}</li>`).join('')}</ul><p class="ctas"><a class="cta" href="#/projects">${t(H.cta1)}</a><a class="cta two2" href="#/about">${t(H.cta2)}</a></p></div>
  <div class="sbox"><div class="sinfo"><h2>${t(H.specH)}</h2><p>${t(H.specP)}</p><a class="go" href="#/projects/pix">${t(H.specGo)}</a></div><div class="spec" style="--x:${x0}%"><div class="sf">${spec(0)}</div><div class="xf">${spec(1)}</div><span class="bar" aria-hidden="true"><i></i></span><input type="range" min="0" max="100" value="${x0}" aria-label="${t(H.specCap)}"><p class="cap">${t(H.specCap)}</p></div></div></section>
 <section class="band feat"><div class="hd"><h2>${t(H.projH)}</h2><a class="go" href="#/projects">${t(U.all)}</a></div><div class="front">${card('pix',1)}${card('whatsapp')}${card('device')}</div></section>
 <section class="front0 pinkf"><div class="band"><dl class="crs">${H.crossN.map(x=>`<div><dt>${t(x[1])}</dt><dd>${x[0]}</dd></div>`).join('')}</dl><div><p class="rt0">${t(H.crossT)}</p><h2>${t(H.crossH)}</h2><p class="lead">${t(H.crossP)}</p><a class="go" href="#/about">${t(H.cta2)}</a></div></div></section>
 <section class="band" id="results"><h2 class="rsh">${t(H.resH)}</h2><div class="news">
  ${st('zero',`<div class="vz"><p class="num" aria-hidden="true">0</p></div>`,'device')}
  ${st('goal',`<div class="vz"><svg class="chk" viewBox="0 0 120 120" aria-hidden="true"><circle cx="60" cy="60" r="56"/><path d="M34 62l18 19 35-40"/></svg></div>`,'whatsapp')}
  ${st('bil',`<div class="vz"><p class="redact"><span>R$</span><b role="img" aria-label="${t(H.hidden)}"></b></p></div>`,'pix')}
  ${st('r95',`<div class="vz"><p class="num">95%</p><div class="rate" aria-hidden="true"><i></i></div></div>`,'docway')}
 </div><p class="sm0">${t(H.resP)}</p></section>
 <section class="band areas"><h2>${t(H.areaH)}</h2><ul>${H.areas.map(a=>`<li><h3>${t(a[0])}</h3><p>${t(a[1])}</p><p class="row">${a[2].map(k=>`<a class="go" href="#/projects/${k}">${t(L.cases[k].name)}</a>`).join('')}</p></li>`).join('')}</ul></section>
 <section class="film"><div class="band achat"><div><h2>${t(H.chatH)}</h2><p class="lead">${t(H.chatP)}</p></div><div>${askBar('q0')}${chips(H.chips)}</div></div></section>`},

 projects(){if(sub)return projectView(sub);const C=L.projectsPage;
  return `<section class="band hd1"><h1 tabindex="-1">${t(C.h)}</h1><p class="lead">${t(C.p)}</p></section><section class="band"><div class="front all">${card('pix',1)}${card('whatsapp')}${card('device')}</div></section>
 <section class="band"><h2 class="rsh">${t(C.beforeH)}</h2><div class="front">${card('alloha')}${card('docway')}</div></section>
 <section class="band areas" id="more"><h2>${t(C.moreH)}</h2><ul>${C.more.map(m=>`<li><h3>${t(m[0])}</h3><p>${t(m[1])}</p><p class="row">${t(m[2])}</p></li>`).join('')}</ul></section>`},

 process(){const R=L.process;return `<section class="band hd1"><h1 tabindex="-1">${t(R.h)}</h1><p class="lead">${t(R.p)}</p></section>
  <section class="film"><div class="band"><h2>${t(R.sumH)}</h2><ul class="sums">${R.sums.map(s=>`<li><h3>${t(s[0])}</h3><p>${t(s[1])}</p><p class="ex"><a href="#/projects/${s[3]}">${t(L.cases[s[3]].name)}</a>: ${t(s[2])}</p></li>`).join('')}</ul></div></section>
  <section class="band"><h2>${t(R.boardH)}</h2><p class="pp">${t(R.boardP)}</p><div data-w="board"></div></section>
  <section class="band"><div class="duo"><div><h2>${t(R.aiH)}</h2><p class="pp">${t(R.aiP)}</p></div><div><h3>${t(R.weekH)}</h3>${L.week()}<p>${t(R.weekP)}</p>${rv(R.aiReview)}</div></div><div data-w="freedom"></div></section>
  <section class="band tls"><h2>${t(R.toolsH)}</h2><p class="pp">${t(R.toolsP)}</p><div data-w="methods"></div></section>`},

 about(){const A=L.about;return `<section class="band hd1"><h1 tabindex="-1">${t(A.h)}</h1><div class="bio"><div class="biot">${P(A.p)}<p class="ctas"><a class="cta" href="${cvFile()}" target="_blank" rel="noopener">${t(U.cv)}</a></p></div><aside class="fact film"><h2>${t(A.factH)}</h2><dl class="crs">${L.home.crossN.map(x=>`<div><dt>${t(x[1])}</dt><dd>${x[0]}</dd></div>`).join('')}</dl><p>${t(A.factP)}</p></aside></div></section>
  <section class="pinkf"><div class="band"><h2>${t(A.rideH)}</h2><div data-w="ride"></div></div></section>${REVIEW?`<section class="band">${rv(A.careerReview)}</section>`:''}
  <section class="band kits"><h2>${t(A.kitH)}</h2><dl class="decs">${A.kit.map(x=>`<div><dt>${t(x[0])}</dt><dd>${t(x[1])}</dd></div>`).join('')}</dl></section>
  <section class="band off1"><h2>${t(A.offH)}</h2><p class="lead">${t(A.off)}</p></section>`},

 contact(){const C=L.contact;return `<section class="band hd1 ctp"><h1 tabindex="-1">${t(C.h)}</h1><p class="lead">${t(C.p)}</p>
  <dl><div><dt>${t(C.emailL)}</dt><dd data-w="email"></dd></div><div><dt>LinkedIn</dt><dd><a href="${C.li}" target="_blank" rel="noopener">linkedin.com/in/gloria-grangeia</a></dd></div><div><dt>${t(C.cvH)}</dt><dd data-w="cv"></dd></div></dl>
  <p><a class="go" href="#/chat">${t(C.chat)}</a></p></section>`},

 chat(){return `<section class="band talk"><div class="th"><h1 tabindex="-1">${t(L.home.chatH)}</h1><button type="button" class="b2" id="cmap" data-a="map" aria-expanded="${open}" aria-controls="layer">${t(U.map)}</button></div><p class="guided">${t(U.guided)}</p>
  <div id="thread" role="log" aria-live="polite"></div><div class="dock"><div id="next"></div>${askBar('q1')}<p class="row"><button type="button" class="lk" id="cback">${t(U.back)}</button><button type="button" class="lk" id="creset">${t(U.restart)}</button></p></div></section>`}
};
function spec(x){const H=L.home;return `<div class="ph"><p class="s0">${x?`<span class="ann"><b>${t(H.specTitleX)}</b></span>`:t(H.specTitle)}</p>${H.spec.map(s=>`<div class="s1">${x?`<div class="ann"><b>${t(s[1])}</b><span>${t(s[2])}</span></div>`:`<span>${t(s[0])}</span>`}</div>`).join('')}<p class="s2">${x?`<span class="ann"><b>${t(H.specCtaX)}</b></span>`:t(H.specCta)}</p></div>`}

function projectView(k){
  const c=L.cases[k],nx=L.order[(L.order.indexOf(k)+1)%L.order.length];
  const extra=(kind,d)=>{if(!kind)return '';
    if(kind.startsWith('w:'))return `${kind==='w:pix'?L.tiles():''}<div data-w="${kind.slice(2)}"></div>`;
    if(kind==='ul')return `<ul class="qs">${d.map(x=>`<li>${t(x)}</li>`).join('')}</ul>`;
    if(kind==='ol')return `<ol class="stp">${d.map(x=>`<li>${t(x)}</li>`).join('')}</ol>`;
    if(kind==='src')return `<div class="src"><p>${t(U.sources)}</p><ul>${d.map(x=>`<li><a href="${x[0]}" target="_blank" rel="noopener">${t(x[1])}</a></li>`).join('')}</ul></div>`;
    return `<dl class="decs">${d.map(x=>`<div><dt>${t(x[0])}</dt><dd>${t(x[1])}</dd></div>`).join('')}</dl>`};
  const q={pix:['pixdilemma','pixresult','confidential'],whatsapp:['team','ai','confidential'],device:['thinking','confidential'],alloha:['discovery','team'],docway:['discovery','career']}[k];
  return `<section class="ch0 ${c.tone}"><div class="band"><div><h1 tabindex="-1">${t(c.name)}</h1><p class="lead">${t(c.open||c.line)}</p></div>${L.glyph(k)}</div></section>
  <section class="band meta"><dl>${[[U.company,c.org],[U.role,c.roleT],[U.period,c.period],[U.area,c.area]].map(x=>`<div><dt>${t(x[0])}</dt><dd>${t(x[1])}</dd></div>`).join('')}</dl>${c.sum?`<ol class="sum ${c.sumL?'four':''}">${c.sum.map((x,i)=>`<li><span>${t((c.sumL||L.sumLabels)[i])}</span>${t(x)}</li>`).join('')}</ol>`:''}</section>
  <div class="band case"><nav class="toc" aria-label="${t(c.name)}">${c.ch.map(h=>`<button type="button" data-to="${h[0]}">${t(L.chap[h[0]])}</button>`).join('')}</nav>
  <div class="chs">${c.ch.map(h=>`<section class="ch" id="c-${h[0]}" data-ch="${h[0]}"><h2 tabindex="-1">${t(L.chap[h[0]])}</h2>${P(h[1])}${extra(h[2],h[3])}${h[4]?(h[4].h?`<div class="lrn"><h3>${t(h[4].h)}</h3><p>${t(h[4].p)}</p></div>`:P([h[4]])):''}${rv(h[5])}</section>`).join('')}
  <section class="askc"><h2>${t(U.askCase)}</h2>${chips(q)}</section></div></div>
  <a class="nx ${L.cases[nx].tone}" href="#/projects/${nx}"><div class="band"><p>${t(U.next)}</p><h2>${t(L.cases[nx].name)}</h2></div></a>`;
}

/* ---------------- chat ---------------- */
let log=[{n:'start'}],busy=0,pop=null,full=false;
const norm=s=>s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'');
const WEAK=new Set(['approach','abordagem','process','processo','experience','experiencia','journey','history','time','team','real','white','label','problem','problema','result','resultado','think','pensa','number','numero','exact','exato','available','disponivel','main','principal','decision','decisao','decisoes','difficult','dificil']);
const WHO=/\b(who are you|about you|about yourself|quem e voce|sobre voce|fala de voce)\b/;
function read(text){ /* 1: one of the suggested questions. 2: score topics by shared words; broad words count less. */
  const flat=s=>norm(s).replace(/[^a-z0-9]+/g,' ').trim(),q0=flat(text);
  for(const k in L.talk)if(!L.talk[k].hidden&&L.talk[k].label.some(x=>flat(x)===q0))return {n:k};
  if(WHO.test(q0)&&!/(work|trabalho)/.test(q0))return {n:'career'};
  const w=norm(text).split(/[^a-z0-9]+/).filter(Boolean),res=[];
  for(const k in L.talk){let s=0;for(const q of L.talk[k].kw){const z=q.replace('-','');
    if(w.some(x=>x===z||(z.length>3&&x.startsWith(z)&&x.length-z.length<3)))s+=WEAK.has(z)?1:2}
    if(s)res.push({k,s})}
  res.sort((a,b)=>b.s-a.s);
  const list=res.filter(r=>r.k!=='start'||res.length===1);
  if(!list.length||(list[0].s===1&&w.length>4))return {n:'fallback'};
  if(list[1]&&list[1].s===list[0].s)return {n:'clarify',alts:list.filter(r=>r.s===list[0].s).slice(0,3).map(r=>r.k)};
  return {n:list[0].k};
}
function push(e){log.push(e);if(room!=='chat'&&!pop)go('chat');else drawTalk(true)}
const ask=text=>push({...read(text),u:text}),choose=k=>push({n:k,key:k}),cur=()=>log[log.length-1];
function drawTalk(anim){
  const th=$('#thread');if(!th)return;const my=++busy,from=anim?log.length-1:0;if(!anim)th.innerHTML='';
  for(let i=from;i<log.length;i++){const e=log[i],n=L.talk[e.n];
    if(e.u||e.key){const u=document.createElement('p');u.className='me';u.textContent=e.u||t(L.talk[e.key].label);th.append(u);
      if(anim)toMsg(u,1)}
    const b=document.createElement('div');b.className='an';th.append(b);
    const fill=()=>{b.innerHTML=n.msgs.map(m=>`<p>${t(m)}</p>`).join('');
      if(n.w){const w=document.createElement('div');b.append(w);L.widgets[n.w](w)}
      if(n.go){const p=n.go.split('/');b.insertAdjacentHTML('beforeend',`<a class="go" href="${href(n.go)}">${p[1]?t(U.open):t(L.nav.find(x=>x[0]===p[0])[1])}</a>`)}};
    if(anim&&!L.reduce()){b.innerHTML='<span class="dots" aria-hidden="true"><i></i><i></i><i></i></span>';setTimeout(()=>{if(b.isConnected)fill()},380)}else fill();
  }
  const e=cur(),n=L.talk[e.n],been=log.map(x=>x.n);
  let nx=(e.alts||n.next).slice();if(!e.alts){const f=nx.filter(k=>!been.includes(k));nx=f.length?f:['problems','impact','career','contact'].filter(k=>!been.includes(k));if(!nx.length)nx=['contact','cv']}
  $('#next').innerHTML=`<div class="chips">${nx.map(k=>`<button type="button" data-k="${k}">${t(L.talk[k].label)}</button>`).join('')}</div>`;
  $('#cback').disabled=log.length<2;drawLayer();
}
const chatSubmit=e=>{const f=e.target.closest('[data-ask]');if(!f)return;e.preventDefault();const i=$('input',f),v=i.value.trim();if(!v){i.focus();return}i.value='';ask(v)};
[main].forEach(x=>x.addEventListener('submit',chatSubmit));document.addEventListener('submit',e=>{if(e.target.closest('.pop'))chatSubmit(e)});
function chatClick(e){
  const k=e.target.closest('#next [data-k]');if(k){choose(k.dataset.k);$('#q1').focus({preventScroll:true});return}
  if(e.target.closest('#cback')&&log.length>1){log.pop();drawTalk();end()}
  if(e.target.closest('#creset')){log=[{n:'start'}];drawTalk();end()}
}
main.addEventListener('click',e=>{
  chatClick(e);
  const to=e.target.closest('[data-to]');if(to){const s=$('#c-'+to.dataset.to);s.scrollIntoView({behavior:L.reduce()?'auto':'smooth'});$('h2',s).focus({preventScroll:true})}
});
const end=()=>{const m=$$('#thread .me').pop();if(m)toMsg(m);else if(pop)$('.pb',pop).scrollTop=0;else scrollTo(0,0)};
/* in the floating chat only the panel scrolls, never the page behind it */
function toMsg(m,smooth){const behavior=smooth&&!L.reduce()?'smooth':'auto';if(!pop)return m.scrollIntoView({block:'start',behavior});const b=$('.pb',pop);b.scrollTo({top:b.scrollTop+m.getBoundingClientRect().top-b.getBoundingClientRect().top-14,behavior})}

/* ---------------- floating chat: same conversation as the chat page ---------------- */
const bub=document.createElement('div');bub.className='bub';document.body.append(bub);
const svg=d=>`<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
const IC={chat:'M4 5h16v11H11l-5 4v-4H4zM8 9h8M8 12h5',full:'M4 9V4h5M15 4h5v5M20 15v5h-5M9 20H4v-5',small:'M9 4v5H4M20 9h-5V4M15 20v-5h5M4 15h5v5',x:'M6 6l12 12M18 6L6 18'};
function drawBub(){
  if(room==='chat'){pop=null;full=false}
  const was=pop;pop=null;lock();
  bub.innerHTML=room==='chat'?'':`<button type="button" class="bb" aria-expanded="${!!was}" aria-controls="pop">${svg(IC.chat)}<span>${t(U.bub)}</span></button>`;
  if(was)openPop(true);
}
function openPop(quiet){
  const d=document.createElement('section');d.id='pop';d.className='pop'+(full?' full':'');d.setAttribute('role','dialog');d.setAttribute('aria-labelledby','poph');
  d.innerHTML=`<header class="ph1"><h2 id="poph" tabindex="-1">${t(L.home.chatH)}</h2><button type="button" data-p="full">${svg(full?IC.small:IC.full)}<span class="sr">${t(full?U.small:U.full)}</span></button><button type="button" data-p="close">${svg(IC.x)}<span class="sr">${t(U.close)}</span></button></header>
  <div class="pb"><p class="guided">${t(U.guided)}</p><div id="thread" role="log" aria-live="polite"></div></div>
  <div class="pd"><div id="next"></div>${askBar('q1')}<p class="row"><button type="button" class="lk" id="cback">${t(U.back)}</button><button type="button" class="lk" id="creset">${t(U.restart)}</button></p></div>`;
  bub.append(d);pop=d;bub.classList.add('open');$('.bb',bub).setAttribute('aria-expanded','true');lock();drawTalk();end();if(!quiet)$('#poph').focus();
}
function closePop(back){if(!pop)return;pop.remove();pop=null;full=false;lock();const b=$('.bb',bub);if(b){b.setAttribute('aria-expanded','false');if(back)b.focus()}}
/* full screen covers the page, so the page behind it must not take focus or scroll */
function lock(){const on=!!pop&&full;bub.classList.toggle('open',!!pop);[main,top,foot].forEach(x=>x.inert=on);root.classList.toggle('locked',on)}
bub.addEventListener('click',e=>{
  if(e.target.closest('.bb'))return pop?closePop(true):openPop();
  const b=e.target.closest('[data-p]');if(b){if(b.dataset.p==='close')return closePop(true);
    full=!full;pop.classList.toggle('full',full);lock();b.innerHTML=svg(full?IC.small:IC.full)+`<span class="sr">${t(full?U.small:U.full)}</span>`;end();return}
  chatClick(e);
});

/* ---------------- chat topics panel ---------------- */
function setLayer(v){open=v;layer.hidden=!v;scrim.hidden=!v;drawLayer();const b=$('#cmap');if(b)b.setAttribute('aria-expanded',v)}
function drawLayer(){
  if(!open)return;const been=new Set(log.map(x=>x.n)),e=cur();
  layer.setAttribute('aria-label',t(U.map));
  layer.innerHTML=`<div class="lh"><h2 tabindex="-1">${t(U.map)}</h2><button type="button" class="tbn" data-a="map">${t(U.close)}</button></div><ul class="map">${L.talkGroups.map((g,i)=>i?`<li><span>${t(g)}</span><ul>${Object.keys(L.talk).filter(k=>L.talk[k].g===i&&!L.talk[k].hidden).map(k=>`<li><button type="button" data-k="${k}" class="${been.has(k)?'been':''}" ${e.n===k?'aria-current="true"':''}>${t(L.talk[k].label)}</button></li>`).join('')}</ul></li>`:'').join('')}</ul>`;
}
layer.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b){setLayer(false);choose(b.dataset.k);$('#q1').focus({preventScroll:true})}});

/* ---------------- routing ---------------- */
const OLD={research:'process',ai:'process',cases:'projects',impact:'',ask:'chat'}; /* addresses from the previous version */
function go(r){if(location.hash===href(r))render();else location.hash=href(r)}
function parse(){
  let[a,b]=location.hash.replace(/^#\/?/,'').split('/');
  if(a in OLD){a=OLD[a];history.replaceState(null,'',location.search+href(a+(b?'/'+b:'')))}
  room=V[a]?a:'';sub=b||'';if(room==='projects'&&!L.cases[sub])sub='';
}
function render(keep){
  if(seen)seen.disconnect();
  if(room==='chat'&&sub){if(L.talk[sub]&&!L.talk[sub].hidden&&cur().n!==sub)log.push({n:sub,key:sub});sub='';history.replaceState(null,'',location.search+'#/chat')}
  if(!keep||room!=='chat')setLayer(false);
  drawTop();main.className='r-'+(room||'home');main.innerHTML=V[room]();
  $$('[data-w]',main).forEach(e=>L.widgets[e.dataset.w](e));
  const nm=room==='projects'&&sub?t(L.cases[sub].name):room==='chat'?'Chat':room?t(L.nav.find(n=>n[0]===room)[1]):'';
  document.title=nm?`${nm} | Glória Grangeia, Product Designer`:'Glória Grangeia, Product Designer | The Product Lab';
  if(room===''){const s=$('.spec'),r=$('input',s),set=()=>s.style.setProperty('--x',r.value+'%');if(innerWidth>=900){const q=s.getBoundingClientRect(),p=$('.sf .ph').getBoundingClientRect();r.value=Math.round((p.right+24-q.left)/q.width*100)}set();r.addEventListener('input',set)}
  drawBub();
  if(room==='chat'){drawTalk();if(!keep)requestAnimationFrame(end)}
  if(room==='projects'&&sub){seen=new IntersectionObserver(es=>es.forEach(x=>{if(x.isIntersecting)$$('.toc button').forEach(b=>{if(b.dataset.to===x.target.dataset.ch)b.setAttribute('aria-current','true');else b.removeAttribute('aria-current')})}),{rootMargin:'-20% 0px -70%'});$$('.ch',main).forEach(x=>seen.observe(x))}
}
let first=true;
function route(){
  menu=false;parse();full=false;if(innerWidth<760)closePop();
  const run=()=>{render();if(room!=='chat')scrollTo(0,0);if(!first){const h=$('h1',main);h&&h.focus({preventScroll:true})}first=false};
  if(document.startViewTransition&&!first&&!L.reduce()&&!document.hidden){const v=document.startViewTransition(run);[v.ready,v.finished].forEach(p=>p.catch(()=>{}))}else run();
}
addEventListener('hashchange',route);
route();
})();
