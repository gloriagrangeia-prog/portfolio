/* THE PRODUCT LAB · interactive pieces. Each takes an empty element and runs inside it. */
(function(){
const L=LAB, S=L.state={lang:'en'};
const t=L.t=x=>x==null?'':typeof x==='string'?x:(S.lang==='pt'?x[1]:x[0]);
const REDUCE=L.reduce=()=>matchMedia('(prefers-reduced-motion: reduce)').matches;
const ev=L.mark=k=>`<span class="ev ${k}" title="${t(L.ev[k][1])}"><i></i>${t(L.ev[k][0])}</span>`;
const note=x=>`<p class="note">${ev('ill')} ${t(x)}</p>`;
const tabs=(items,cur,name,label)=>`<div class="tabs" role="group" aria-label="${label}">${items.map((x,i)=>`<button type="button" data-${name}="${i}" aria-pressed="${i===cur}">${x}</button>`).join('')}</div>`;
/* redraw keeps keyboard focus on the same control */
const live=(el,draw,act)=>{
  const paint=()=>{const a=document.activeElement;let key=null;
    if(el.contains(a)){const d=[...a.attributes].find(x=>x.name.startsWith('data-'));if(d)key=`[${d.name}="${d.value}"]`}
    el.innerHTML=draw();
    if(key){const n=el.querySelector(key)||el.querySelector('button');n&&n.focus({preventScroll:true})}};
  el.addEventListener('click',e=>{const b=e.target.closest('button');if(!b||!el.contains(b))return;act(b.dataset);paint()});
  paint();
};
const W=L.widgets={};

/* ---- Pix Alert, first version: two fictional screens, drawn, not interactive ---- */
W.first=el=>{const D=L.sim.first;
  el.innerHTML=`<div class="w w-first"><div class="v1">
   <figure><figcaption>${t(D.s1)}</figcaption><div class="phone v1a"><i class="pse" aria-hidden="true"></i><p class="tt">${t(D.load)}</p><p>${t(D.wait)}</p></div></figure>
   <figure><figcaption>${t(D.s2)}</figcaption><div class="phone v1b"><p class="tt">${t(D.t)}</p><p class="spk">${t(D.say)}</p><p class="vb on">${t(D.no)}</p><p class="vl">${t(D.go)}</p></div></figure>
  </div>${note(D.note)}</div>`};

/* ---- Pix Alert: story, modules, decision ---- */
W.pix=el=>{
  const D=L.sim.pix;let s=0,on=[1,1,1,1],step='review',last=-1;
  live(el,()=>{
    const p=D.st[s],none=!on.some(Boolean);
    let scr;
    if(step==='review')scr=`<div class="scr"><p class="lbl">${t(D.review)}</p><p class="amt">${D.amount}</p><p>${t(D.to)} <b>${t(p.to)}</b></p><button type="button" class="b1" data-do="send">${t(D.send)}</button></div>`;
    else if(step==='alert')scr=`<div class="scr alert"><p class="tt">${t(none?D.generic:p.t)}</p>${p.m.map((m,i)=>on[i]?`<p class="md" data-m="${i}">${t(m)}</p>`:`<p class="md gone"></p>`).join('')}<button type="button" class="b1" data-do="stop">${t(p.c)}</button><button type="button" class="b2" data-do="go">${t(D.go)}</button></div>`;
    else scr=`<div class="scr done"><p class="tt">${t(step==='stop'?D.stopped:D.sent)}</p><p>${t(step==='stop'?D.stoppedP:D.sentP)}</p><button type="button" class="b2" data-do="again">${t(D.again)}</button></div>`;
    return `<div class="w w-pix"><p class="q">${t(D.ask)}</p>${tabs(D.st.map(x=>t(x.a)),s,'s',t(D.ask))}
    <div class="two"><div class="phone" aria-live="polite">${scr}</div>
    <div class="mods"><h4>${t(D.modsT)}</h4><p>${t(D.modsP)}</p>${D.mods.map((m,i)=>`<button type="button" class="sw" role="switch" aria-checked="${!!on[i]}" data-mod="${i}"><i></i>${t(m)}</button>`).join('')}
    <p class="say" aria-live="polite">${last<0||on.every(Boolean)?t(D.full):t(D.lost[last])}</p></div></div>${note(D.note)}</div>`;
  },d=>{
    if(d.s!=null){s=+d.s;step='alert'}
    if(d.mod!=null){const i=+d.mod;on[i]=on[i]?0:1;step='alert';last=on[i]?on.findIndex(x=>!x):i}
    if(d.do==='send')step='alert';if(d.do==='stop')step='stop';if(d.do==='go')step='sent';if(d.do==='again')step='review';
  });
};

/* ---- WhatsApp: who leads, what travels ---- */
W.chat=el=>{
  const D=L.sim.chat;let s=0,n=1;const who={c:D.cus,a:D.ai,h:D.hum};
  live(el,()=>{
    const st=D.st[s].s,cur=st[n-1],seen=st.slice(0,n),car=seen.map(x=>x[2]).filter(Boolean);
    return `<div class="w w-chat"><p class="q">${t(D.ask)}</p>${tabs(D.st.map(x=>t(x.a)),s,'s',t(D.ask))}
    <div class="two"><div class="chat"><p class="lbl">${t(D.bank)}</p><div aria-live="polite">${seen.map(x=>`<p class="m ${x[0]}"><span class="sr">${t(who[x[0]])}: </span>${t(x[1])}</p>`).join('')}</div>
      <button type="button" class="b1" data-n="1">${t(n<st.length?D.nextB:D.restart)} <span aria-hidden="true">${n<st.length?'→':'↺'}</span></button></div>
    <div class="track"><h4>${t(D.lead)}</h4><div class="lanes">${['c','a','h'].map(k=>`<div><span>${t(who[k])}</span>${st.map((x,i)=>`<i class="${x[0]===k?'is ':''}${i<n?'on ':''}${i===n-1?'now':''}"></i>`).join('')}</div>`).join('')}</div>
      <p class="say">${t(cur[3])}</p><h4>${t(D.carried)}</h4><ul class="bag">${car.length?car.map(x=>`<li>${t(x)}</li>`).join(''):`<li class="nil">${t(D.nothing)}</li>`}</ul></div></div>${note(D.note)}</div>`;
  },d=>{if(d.s!=null){s=+d.s;n=1}if(d.n){n=n<D.st[s].s.length?n+1:1}});
};

/* ---- Trusted Device: before and after ---- */
W.device=el=>{
  const D=L.sim.device;let after=0,ok=[1,1,0];
  live(el,()=>{
    const chain=after&&!ok[2]?D.chainA:D.chainB;
    return `<div class="w w-dev">${tabs([t(D.before),t(D.after)],after,'a',t(D.before)+' / '+t(D.after))}
    <div class="devs"><div class="acc">${t(D.acc)}</div>${D.devs.map((x,i)=>{const acc=after?(ok[i]?'full':'no'):(i===0?'full':'view');
      return `<div class="dv ${acc}"><span class="ln"></span><b>${t(x)}</b><span>${t(acc==='full'?(after?D.b:D.b):acc==='view'?D.v:D.x)}</span>${after?`<button type="button" class="b2" data-d="${i}" aria-label="${t(ok[i]?D.remove:D.allow)}: ${t(x)}">${t(ok[i]?D.remove:D.allow)}</button>`:''}</div>`}).join('')}</div>
    <p class="say" aria-live="polite">${t(after?(ok[2]?D.warn:D.tryIt):D.beforeP)}</p>
    <ol class="chain">${chain.map(x=>`<li>${t(x)}</li>`).join('')}</ol>${note(D.note)}</div>`;
  },d=>{if(d.a!=null)after=+d.a;if(d.d!=null)ok[+d.d]=ok[+d.d]?0:1});
};
W.copy=el=>{
  const D=L.sim.copy;let c=-1;
  live(el,()=>`<div class="w"><p class="q">${t(D.ask)}</p><div class="opts">${D.o.map((o,i)=>`<button type="button" data-o="${i}" aria-pressed="${i===c}">${t(o[0])}</button>`).join('')}</div><p class="say" aria-live="polite">${c<0?'':t(D.o[c][1])}</p>${note(D.note)}</div>`,d=>{c=+d.o});
};

/* ---- Alloha: one core, nine skins ---- */
const BR=[['#ff5c9e','#17131b',2,0],['#1746d1','#fff',14,1],['#0a7c66','#fff',24,2],['#f2b705','#17131b',0,0],['#6b2fb3','#fff',18,1],['#d8400f','#fff',6,2],['#0b1f2a','#fff',0,1],['#86c5f4','#17131b',30,0],['#a30f3b','#fff',10,2]];
W.brands=el=>{
  const D=L.sim.brands;let b=0,x=0;
  live(el,()=>{const c=BR[b];
    return `<div class="w w-br ${x?'x':''}" style="--b:${c[0]};--bt:${c[1]};--r:${c[2]}px"><p class="q">${t(D.pick)}</p>
    <div class="two"><div class="phone"><div class="app f${b%3}"><header class="vary"><b>${t(D.b)} ${b+1}</b><span>${t(D.hi)}</span></header><div class="core bill"><span>${t(D.bill)}</span><b>R$ 99,90</b><span>${t(D.due)}</span><em>${t(D.pay)}</em></div><div class="core acts">${D.act.map(a=>`<span>${t(a)}</span>`).join('')}</div><div class="vary mk">${t(D.mk[c[3]])}</div></div></div>
    <div><div class="nine" role="group" aria-label="${t(D.pick)}">${BR.map((k,i)=>`<button type="button" data-b="${i}" aria-pressed="${i===b}" style="background:${k[0]};color:${k[1]};border-radius:${k[2]}px" aria-label="${t(D.b)} ${i+1} ${t(D.count)}">${i+1}</button>`).join('')}</div>
    <button type="button" class="sw" role="switch" aria-checked="${!!x}" data-x="1"><i></i>${t(D.struct)}</button>
    <p class="key"><span class="k1">${t(D.core)}</span><span class="k2">${t(D.vary)}</span></p></div></div>${note(D.note)}</div>`},
  d=>{if(d.b!=null)b=+d.b;if(d.x)x=x?0:1});
};

/* ---- Docway: voice and tone ---- */
W.tone=el=>{
  const D=L.sim.tone;let m=0,g=0;
  live(el,()=>`<div class="w w-tone">${tabs(D.m.map(x=>t(x[0])),m,'m',t(['Message','Mensagem']))}
   <blockquote class="${g?'g':''}" aria-live="polite">${t(D.m[m][g?2:1])}</blockquote>${tabs([t(D.a),t(D.b)],g,'g',t(D.b))}
   <p class="say" aria-live="polite">${g?`<b>${t(D.why)}</b> ${t(D.m[m][3])}`:''}</p>${note(D.note)}</div>`,d=>{if(d.m!=null)m=+d.m;if(d.g!=null)g=+d.g});
};

/* ---- Process: methods and tools ---- */
W.methods=el=>{
  const R=L.process;let c='interviews';
  const tree=()=>{const T=L.tree;return `<div class="ost"><p class="rt">${t(T.root)}</p><ul>${T.kids.map(k=>`<li><p>${t(k[0])}</p><ul>${k[1].map(z=>`<li>${t(z)}</li>`).join('')}</ul></li>`).join('')}</ul></div>`};
  live(el,()=>{
    const m=L.methods.find(x=>x[0]===c),real=typeof m[7][0]==='string'&&m[7]!=='tree',list=L.methods;
    const ex=real?`<p class="lbl">${t(R.usedIn)}</p><p>${t(m[7])}</p>`:`<p class="lbl">${t(R.exL)}</p>`+(m[7]==='tree'?tree():`<ol class="chain con">${m[7].map(x=>`<li>${t(x)}</li>`).join('')}</ol>`)+`<p class="note">${ev('con')} ${t(R.repNote)}</p>`;
    return `<div class="mts"><div class="mlist" role="group" aria-label="${t(R.toolsH)}">${list.map(x=>`<button type="button" class="pt ${x[4]?'used':''}" data-c="${x[0]}" aria-pressed="${x[0]===c}"><i></i>${t(x[5])}</button>`).join('')}</div>
    <section class="mcard" aria-live="polite"><h3>${t(m[5])}</h3><p class="lead">${t(m[6])}</p>${ex}${real?`<p>${t(R.relP)}: <a class="go" href="#/projects/${m[8]}">${t(L.cases[m[8]].name)}</a></p>`:''}</section></div>`;
  },d=>{if(d.c){c=d.c;setTimeout(()=>{const m=el.querySelector('.mcard'),b=m&&m.getBoundingClientRect();if(b&&b.top>innerHeight*.75)m.scrollIntoView({block:'center',behavior:L.reduce()?'auto':'smooth'})},30)}});
};

/* ---- Process: what each project asked for ---- */
W.board=el=>{
  const R=L.process,ks=Object.keys(R.by);let i=0;
  live(el,()=>{const by=R.by[ks[i]];return `${tabs(ks.map(k=>t(L.cases[k].name)),i,'p',t(R.boardH))}<ul class="board" aria-live="polite">${R.acts.map(a=>`<li class="${by[a[0]]?'on':''}"><h3>${t(a[1])}</h3><p>${t(by[a[0]]||R.none)}</p></li>`).join('')}</ul><a class="go" href="#/projects/${ks[i]}">${t(L.ui.open)}: ${t(L.cases[ks[i]].name)}</a>`},d=>{i=+d.p});
};

/* ---- Process: should AI do this ---- */
W.freedom=el=>{
  const A=L.ai;let v=A.tasks[0][1].slice(),k=0;
  const verdict=()=>{const[risk,vary,check]=v;if(risk>=4&&vary>=4&&check<=2)return k===2?'human':'modules';if(vary<=2)return 'script';if(risk>=4)return check>=4?'modules':'human';if(risk===3&&check<=2)return 'human';if(risk===3)return 'modules';return 'free'};
  const order=['script','modules','human','free'];
  el.innerHTML=`<div class="w w-free"><h3 class="q">${t(A.toolH)}</h3><div class="tb"></div><div class="two"><div class="sl">${A.sl.map((x,i)=>`<label for="fr${i}">${t(x)}</label><input id="fr${i}" type="range" min="1" max="5" step="1" data-i="${i}"><p class="ends"><span>${x[S.lang==='pt'?3:2][0]}</span><span>${x[S.lang==='pt'?3:2][1]}</span></p>`).join('')}</div><div class="vd" aria-live="polite"></div></div><p class="note">${ev('con')} ${t(A.toolP)}</p></div>`;
  const tb=el.querySelector('.tb'),vd=el.querySelector('.vd'),ins=[...el.querySelectorAll('input')];
  const upd=()=>{tb.innerHTML=tabs(A.tasks.map(x=>t(x[0])),k,'k',t(A.toolH));const r=verdict();
    ins.forEach((n,i)=>{n.value=v[i];n.setAttribute('aria-valuetext',`${v[i]}/5`)});
    vd.innerHTML=`<p class="big">${t(A.out[r][0])}</p><p>${t(A.out[r][1])}</p><div class="dial" aria-hidden="true">${order.map(o=>`<i class="${o===r?'on':''}"></i>`).join('')}</div>`};
  tb.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;k=+b.dataset.k;v=A.tasks[k][1].slice();upd();tb.querySelectorAll('button')[k].focus()});
  ins.forEach((n,i)=>n.addEventListener('input',()=>{v[i]=+n.value;k=-1;upd()}));upd();
};

/* ---- About: the career as a motocross track ---- */
W.ride=el=>{
  const A=L.about,H=x=>190-38*Math.sin(x/74)-24*Math.sin(x/37+1)-x*.055;
  const X=y=>60+(y-2018)/9*860;let pts='';for(let x=0;x<=1000;x+=8)pts+=`${x},${H(x).toFixed(1)} `;
  el.innerHTML=`<div class="ride"><svg viewBox="0 0 1000 290" role="img" aria-label="${t(A.rideH)}"><polygon class="dirt" points="0,290 ${pts}1000,290"/><polyline class="edge" points="${pts}"/>
   ${A.stages.map(s=>{const x=X(s[0]);return `<g class="flag"><path d="M${x} ${H(x)}V${H(x)-74}h34l-8 9 8 9h-34"/><text x="${x}" y="276">${s[0]}</text></g>`}).join('')}
   <g class="moto"><circle cx="-19" cy="-12" r="11"/><circle cx="20" cy="-12" r="11"/><path class="bd" d="M-19-12-6-26 12-26 20-12M12-26 17-39 10-41M-6-26-22-31"/><path class="rd" d="M-9-28-1-46 11-38M-1-46 3-50"/><circle class="hm" cx="6" cy="-55" r="7"/></g></svg></div>
   <label class="rl" for="ride">${t(A.rideL)}</label><input id="ride" type="range" min="2018" max="2026.9" step="0.1" value="2026.8">
   <div class="stage" aria-live="polite"></div>`;
  const inp=el.querySelector('input'),m=el.querySelector('.moto'),st=el.querySelector('.stage');let cur=-1;
  const upd=()=>{const y=+inp.value,x=X(y),a=Math.atan2(H(x+8)-H(x-8),16)*57.3;m.setAttribute('transform',`translate(${x} ${H(x)}) rotate(${a.toFixed(1)}) scale(1.35)`);
    const i=A.stages.findIndex(s=>y>=s[0]&&y<s[1]);inp.setAttribute('aria-valuetext',`${Math.floor(y)}, ${A.stages[i][3]}`);
    if(i!==cur){cur=i;const s=A.stages[i];st.innerHTML=`<p class="yr">${t(s[2])}</p><div><h3>${s[3]}</h3><p class="rt">${t(s[4])}</p><p>${t(s[5])}</p></div><ul>${A.skills.map((k,j)=>`<li class="${s[6][j]?'on':''}"><i></i>${t(k)}${s[6][j]?'':`<span class="sr"> (${t(['less present','menos presente'])})</span>`}</li>`).join('')}</ul>`}};
  inp.addEventListener('input',upd);upd();
};
L.tiles=()=>`<div class="t80" aria-hidden="true">${Array.from({length:80},(_,i)=>{const m=(i*7%15)+1;return `<i>${[1,2,4,8].map((b,j)=>`<b class="${m&b?'on':''}" style="width:${40+(i*13+j*29)%60}%"></b>`).join('')}</i>`}).join('')}</div>`;
L.week=()=>{const A=L.process;return `<div class="wk"><p><span>${t(A.before)}</span><i style="width:100%"><b>${t(A.wk)}</b></i></p><p><span>${t(A.after)}</span><i class="on" style="width:28.6%"><b>${t(A.dd)}</b></i></p></div>`};
W.cv=el=>{const c=[`<a href="cv-en.pdf" target="_blank" rel="noopener" lang="en">CV in English <span>PDF</span></a>`,`<a href="cv-pt.pdf" target="_blank" rel="noopener" lang="pt-BR">Currículo em português <span>PDF</span></a>`];el.innerHTML=`<div class="cvs">${(S.lang==="pt"?c.reverse():c).join("")}</div>`};
W.email=el=>{const C=L.contact;el.innerHTML=`<p class="em"><a href="mailto:${C.email}">${C.email}</a> <button type="button" class="b2">${t(L.ui.copy)}</button></p>`;
  const b=el.querySelector('button');b.onclick=async()=>{try{await navigator.clipboard.writeText(C.email);b.textContent=t(L.ui.copied)}catch(e){const r=document.createRange();r.selectNodeContents(el.querySelector('a'));const s=getSelection();s.removeAllRanges();s.addRange(r)}setTimeout(()=>b.textContent=t(L.ui.copy),1600)}};
W.contact=el=>{el.innerHTML=`<div class="ct"><div></div><p><a href="${L.contact.li}" target="_blank" rel="noopener">LinkedIn</a></p></div>`;W.email(el.querySelector('div div'))};

/* ---- case drawings: one per problem ---- */
L.glyph=k=>{
  const g={
   pix:()=>`<path class="s" d="M0 150H118"/><path class="s d" d="M282 150H400"/><circle class="f" cx="200" cy="150" r="82"/><path class="k" d="M174 112v76M226 112v76"/>`,
   whatsapp:()=>`<path class="f" d="M40 50H240V170H110L70 210V170H40Z"/><path class="s" d="M160 110H360V230H330V270L290 230H160Z"/><path class="k t" d="M182 132H240M182 150H240"/>`,
   device:()=>[0,1,2,3].map(i=>`<rect class="${i===1?'f':'s d'}" x="${26+i*92}" y="${i===1?50:80}" width="72" height="${i===1?200:140}" rx="10"/>`).join('')+`<path class="k" d="M138 150l12 14 22-30"/>`,
   alloha:()=>[0,1,2,3,4,5,6,7,8].map(i=>{const x=180+i%3*70,y=45+(i/3|0)*70;return `<rect class="${i%4===0?'f':'s'}" x="${x}" y="${y}" width="56" height="56" rx="${[0,10,28,4,18,0,28,12,6][i]}"/>`}).join('')+`<path class="s" d="M20 73H110V227H20ZM110 150H180M110 100 180 73M110 200 180 213"/>`,
   docway:()=>{let o='';for(let y=0;y<13;y++)for(let x=0;x<20;x++){const d=Math.abs(y-6+4.4*Math.sin(x/2.1)*Math.exp(-Math.pow((x-10)/5,2)));o+=`<circle class="p" cx="${18+x*19.2}" cy="${34+y*19.2}" r="${Math.max(1.3,7.5-d*2.1).toFixed(1)}"/>`}return o}
  };
  return `<svg class="glyph" viewBox="0 0 400 300" aria-hidden="true">${g[k]()}</svg>`;
};
})();
