/* AlgDat Skript-Trainer — Seiten, Trainer-Engine, Fragen, Klausurmodus */
'use strict';
const st={topic:null,steps:[],idx:0,answered:{},ok:0,total:0,timer:null,pending:null,vals:null};
let route='';

/* ---------- Navigation ---------- */
const openCh=new Set();
function qCount(t){return (t.quiz||[]).length;}
function qDone(t){return (t.quiz||[]).filter((_,i)=>PROG.done[t.key+'#'+i]).length;}
function buildNav(){const cur=route.startsWith('k')?route:'';const curCh=cur?+cur.slice(1).split('/')[0]:null;if(curCh!=null)openCh.add(curCh);
  $('nav').innerHTML=APP.chapters.map(ch=>{const open=openCh.has(ch.no);const tot=ch.topics.reduce((s,t)=>s+qCount(t),0),dn=ch.topics.reduce((s,t)=>s+qDone(t),0);
    return `<div class="navch"><button data-ch="${ch.no}" aria-expanded="${open}"><span class="no">${ch.no}</span><span>${tx(ch.title)}</span><span class="cnt">${tot?dn+'/'+tot:''}</span></button>`+
      (open?`<ul>${ch.topics.map(t=>{const full=qCount(t)&&qDone(t)===qCount(t);return `<li><a href="${hk(t.key)}"${t.key===cur?' aria-current="page"':''}><span class="sec">${t.sec||''}</span><span>${tx(t.title)}</span>${full?'<span class="chk">✓</span>':''}<span class="tag${t.trainer?' t':''}">${t.trainer?'▶':'?'}</span></a></li>`;}).join('')}</ul>`:'')+'</div>';}).join('');
  $('nav').querySelectorAll('button[data-ch]').forEach(b=>b.onclick=()=>{const n=+b.dataset.ch;openCh.has(n)?openCh.delete(n):openCh.add(n);buildNav();});
  $('nav').querySelectorAll('a').forEach(a=>a.onclick=()=>{$('nav').classList.remove('open');$('navToggle').setAttribute('aria-expanded','false');});
  const all=APP.order.reduce((s,k)=>s+qCount(APP.topics[k]),0),dn=APP.order.reduce((s,k)=>s+qDone(APP.topics[k]),0);
  $('progress').textContent=tx(UI.progress)(dn,all);}

function applyStatic(){document.documentElement.lang=lang;$('klausurLink').textContent=tx(UI.klausur);
  $('lang').querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.l===lang));}

/* ---------- Router ---------- */
function go(){stop();route=parseRoute(location.hash);applyStatic();buildNav();
  if(route==='klausur')return renderKlausur();
  const t=APP.topics[route];if(t)return renderTopic(t);
  renderHome();}
window.addEventListener('hashchange',()=>{go();$('main').focus({preventScroll:true});window.scrollTo(0,0);});

/* ---------- Startseite ---------- */
function renderHome(){document.title='AlgDat Skript-Trainer';
  const intro=tr('Весь Skript «Algorithmen und Datenstrukturen» как программа: по каждой теме — короткая теория по Skript, пошаговый тренажёр с подсвеченной строкой Pseudocode (с режимом <b>Übungsmodus</b>: сначала угадай шаг) и вопросы в стиле Klausur с проверкой. <b>Klausurmodus</b> задаёт случайные вопросы по всем главам. Прогресс сохраняется в этом браузере.',
    'Das ganze Skript „Algorithmen und Datenstrukturen“ als Programm: zu jedem Thema kurze Theorie nach dem Skript, ein Schritt-für-Schritt-Trainer mit hervorgehobener Pseudocode-Zeile (mit <b>Übungsmodus</b>: erst vorhersagen) und Fragen im Klausur-Stil mit Kontrolle. Der <b>Klausurmodus</b> stellt zufällige Fragen aus allen Kapiteln. Der Fortschritt wird in diesem Browser gespeichert.',
    'The whole "Algorithmen und Datenstrukturen" lecture notes as a program: for every topic a short theory part from the notes, a step-by-step trainer with the highlighted pseudocode line (with <b>Übungsmodus</b>: predict first) and exam-style questions with checking. <b>Klausurmodus</b> asks random questions from all chapters. Progress is saved in this browser.');
  $('main').innerHTML=`<div class="inner"><section class="hero"><h1>AlgDat Skript-Trainer<small>${tr('Skript Sommersemester 2026 · Kapitel 1–14','Skript Sommersemester 2026 · Kapitel 1–14','Lecture notes, summer 2026 · chapters 1–14')}</small></h1><p class="theory">${intro}</p>
    <div><a class="btn primary" href="${hk(APP.order[0])}">${tr('Начать с Kapitel 1','Mit Kapitel 1 beginnen','Start with chapter 1')}</a> <a class="btn klausur" href="#klausur">${tx(UI.klausur)}</a></div></section>
    <div class="chgrid">${APP.chapters.map(ch=>{const tot=ch.topics.reduce((s,t)=>s+qCount(t),0),dn=ch.topics.reduce((s,t)=>s+qDone(t),0);const nt=ch.topics.filter(t=>t.trainer).length;
      return `<a class="card chcard" href="${hk(ch.topics[0].key)}"><span class="no">${tx(UI.chapter)} ${ch.no}</span><span class="tt">${tx(ch.title)}</span><span class="tp">${ch.topics.map(t=>tx(t.title)).join(' · ')}</span><span class="muted">${nt?`▶ ${nt} ${tr('тренажёр(а)','Trainer','trainer(s)')} · `:''}${tot} ${tr('вопросов','Fragen','questions')}</span><span class="bar"><i style="width:${tot?Math.round(100*dn/tot):0}%"></i></span></a>`;}).join('')}</div></div>`;}

/* ---------- Themenseite ---------- */
function renderTopic(t){st.topic=t;document.title=tx(t.title)+' · AlgDat Skript-Trainer';
  const i=APP.order.indexOf(t.key),pv=APP.order[i-1],nx=APP.order[i+1];
  const ch=APP.chapters.find(c=>c.no===t.chapter);
  let h=`<div class="inner"><div><div class="crumb">${tx(UI.chapter)} ${t.chapter} · ${tx(ch.title)}${t.sec?' · '+t.sec:''}</div><h1>${tx(t.title)}</h1></div>`;
  if(t.facts)h+=`<div class="facts">${(typeof t.facts==='function'?t.facts():t.facts).map(f=>`<span class="fact">${tx(f)}</span>`).join('')}</div>`;
  if(t.theory)h+=`<section class="card"><h2>${tx(UI.theory)}</h2><div class="theory">${tx(t.theory)}</div></section>`;
  if(t.trainer)h+=trainerShell(t);
  if(qCount(t))h+=`<section class="card"><h2>${tx(UI.questions)}</h2><div class="qlist" id="qlist"></div></section>`;
  h+=`<div class="pager">${pv?`<a class="btn" href="${hk(pv)}">${tx(UI.prevTopic)}</a>`:'<span></span>'}${nx?`<a class="btn primary" href="${hk(nx)}">${tx(UI.nextTopic)}</a>`:''}</div></div>`;
  $('main').innerHTML=h;
  if(t.trainer)trainerInit(t);
  if(qCount(t))renderQList(t);}

/* ---------- Trainer ---------- */
function trainerShell(t){const T=t.trainer;
  const ins=(T.inputs||[]).map(f=>{const lab=`<label for="in_${f.id}">${tx(f.label)}</label>`;
    if(f.type==='select')return `<div class="fld s">${lab}<select id="in_${f.id}">${f.options.map(o=>`<option value="${o.v}">${tx(o.l)}</option>`).join('')}</select></div>`;
    return `<div class="fld${f.short?' s':''}">${lab}<input id="in_${f.id}" type="text" autocomplete="off" spellcheck="false"${f.short?' class="short"':''}></div>`;}).join('');
  const pre=T.presets&&T.presets.length?`<div class="presets"><span class="muted">${tx(UI.examples)}</span>${T.presets.map((p,i)=>`<button class="chipbtn" data-p="${i}">${tx(p.label)}</button>`).join('')}</div>`:'';
  return `<section class="card"><h2>${tx(UI.trainer)}</h2>${T.note?`<p class="muted" style="margin:0 0 8px">${tx(T.note)}</p>`:''}<div class="inputbar">${ins}${ins?`<button class="btn primary" id="applyBtn">${tx(UI.apply)}</button>`:''}<div class="err" id="err" role="alert"></div>${pre}</div></section>
  <div class="tmain"><div class="lcol">
    <section class="card stage" id="stage"></section>
    <section class="card controls">
      <button class="btn" id="firstBtn" aria-label="Start">⏮</button><button class="btn" id="prevBtn">${tx(UI.prev)}</button><button class="btn primary" id="nextBtn">${tx(UI.next)}</button><button class="btn" id="playBtn">${tx(UI.play)}</button><button class="btn" id="lastBtn" aria-label="Ende">⏭</button>
      <div class="grow"><input type="range" id="slider" min="0" max="0" value="0" aria-label="Step"><span class="stepno" id="stepno"></span></div>
      <label class="switch" id="practiceWrap"><input type="checkbox" id="practice"> ${tx(UI.practice)}</label><span class="score" id="score"></span>
    </section>
    <section id="quizBox" hidden></section>
    <section class="card"><h2>${tx(UI.whatHappens)}</h2><div class="msg" id="msg"></div></section>
  </div><div class="rcol">
    <section class="card"><h2>${tx(UI.hCode)}</h2><div class="code" id="code"></div></section>
    <section class="card"><h2>${tx(UI.hVars)}</h2><div class="vars" id="vars"></div></section>
    <section class="card" id="stackCard" hidden><h2>${tx(UI.hStack)}</h2><div class="stack" id="stack"></div></section>
  </div></div>
  <section class="card" id="logCard"><h2>${tx(T.logTitle||UI.hLog)}</h2><div class="log" id="log"></div></section>
  <p class="muted" style="margin:0">${tx(UI.keys)}</p>`;}

const curVals={};
function trainerInit(t){const T=t.trainer;st.answered={};st.ok=0;st.total=0;st.pending=null;
  const vals=curVals[t.key]||Object.assign({},T.presets&&T.presets[0]?T.presets[0].v:{});
  (T.inputs||[]).forEach(f=>{const el=$('in_'+f.id);el.value=vals[f.id]!=null?vals[f.id]:(f.value||'');if(f.type!=='select')el.onkeydown=e=>{if(e.key==='Enter')apply();};});
  const ab=$('applyBtn');if(ab)ab.onclick=apply;
  document.querySelectorAll('.chipbtn[data-p]').forEach(b=>b.onclick=()=>{const p=T.presets[+b.dataset.p];(T.inputs||[]).forEach(f=>{if(p.v[f.id]!=null)$('in_'+f.id).value=p.v[f.id];});apply();});
  $('nextBtn').onclick=next;$('prevBtn').onclick=()=>{stop();prev();};
  $('firstBtn').onclick=()=>{stop();st.pending=null;st.idx=0;render();};
  $('lastBtn').onclick=()=>{stop();st.pending=null;st.idx=st.steps.length-1;render();};
  $('playBtn').onclick=play;
  $('slider').oninput=e=>{stop();st.pending=null;st.idx=+e.target.value;render();};
  $('practice').onchange=e=>{PROG.practice=e.target.checked;st.pending=null;renderQuiz();renderScore();saveProg();};
  if(T.onStage)$('stage').addEventListener('click',e=>T.onStage(e,{vals:readVals(),setVals:v=>{(T.inputs||[]).forEach(f=>{if(v[f.id]!=null)$('in_'+f.id).value=v[f.id];});apply();}}));
  apply(true);}
function readVals(){const T=st.topic.trainer,v={};(T.inputs||[]).forEach(f=>{v[f.id]=$('in_'+f.id).value;});return v;}
function apply(keepIdx){const t=st.topic,T=t.trainer;const v=readVals();stop();
  let steps;try{steps=T.gen(v);}catch(e){if(typeof e==='string'){$('err').textContent=e;return;}throw e;}
  $('err').textContent='';curVals[t.key]=v;const old=st.idx;st.steps=steps;st.idx=keepIdx===true?0:0;if(keepIdx==='lang')st.idx=Math.min(old,steps.length-1);
  st.answered={};st.pending=null;$('slider').max=steps.length-1;render();}
function renderCode(s){const T=st.topic.trainer;const [bid,lns]=s.line||[null,null];const on=lns==null?[]:Array.isArray(lns)?lns:[lns];
  $('code').innerHTML=T.blocks.map(b=>`<div class="block${b.id===bid?' active':''}${b.own?' ownb':''}"><div class="bt"><span>${esc(b.t)}</span><small>${tx(b.src||'')}</small></div>`+
    b.l.map((ln,i)=>`<div class="ln${b.id===bid&&on.includes(i+1)?' on':''}"><span class="no">${i+1}:</span>${'    '.repeat(ln[0])}${esc(ln[1])}${ln[2]?`  <span class="cm">${esc(ln[2])}</span>`:''}</div>`).join('')+'</div>').join('');}
function render(){const T=st.topic.trainer,s=st.steps[st.idx];
  $('stage').innerHTML=T.stage(s,st.steps,st.idx);
  renderCode(s);$('msg').innerHTML=s.msg||'';
  const vs=Object.entries(s.vars||{});$('vars').innerHTML=vs.length?vs.map(([k,v])=>`<span class="var">${k} = <b>${v}</b></span>`).join(''):'<span class="muted">—</span>';
  const sc=$('stackCard');if(s.stack){sc.hidden=false;$('stack').innerHTML=s.stack.length?s.stack.map((f,i)=>`<div style="margin-left:${Math.min(i,8)*8}px">${esc(f)}</div>`).join(''):`<div class="none">${tx(UI.stackEmpty)}</div>`;}else sc.hidden=true;
  renderLog();
  $('slider').value=st.idx;$('stepno').textContent=tx(UI.stepNo)(st.idx,st.steps.length-1);
  $('prevBtn').disabled=$('firstBtn').disabled=st.idx===0;$('nextBtn').disabled=$('lastBtn').disabled=st.idx>=st.steps.length-1;
  renderQuiz();renderScore();}
function renderLog(){const T=st.topic.trainer;const rows=[];for(let k=0;k<=st.idx;k++){const Lg=st.steps[k].log;if(Lg)rows.push(Lg);}
  if(T.noLog){$('logCard').hidden=true;return;}$('logCard').hidden=false;
  let h;if(!rows.length)h=`<span class="muted">${tx(UI.logEmpty)}</span>`;
  else if(T.logHead){const hd=T.logHead(st.steps,st.idx);h=table(hd,rows.map(r=>r.cells),{rowHead:false});}
  else h=rows.map(Lg=>`<div class="logrow"><span class="lbl">${Lg.label}</span><span>${Lg.text!=null?Lg.text:(Lg.row||[]).map((v,i)=>`<span class="v${(Lg.h||[]).includes(i)?' h':''}">${v==null?'·':v}</span>`).join(' ')}</span></div>`).join('');
  $('log').innerHTML=h;const lg=$('log');lg.scrollTop=lg.scrollHeight;}
function renderScore(){$('practiceWrap').classList.toggle('on',PROG.practice);$('practice').checked=PROG.practice;$('score').textContent=PROG.practice?tx(UI.score)(st.ok,st.total):'';}
function renderQuiz(){const box=$('quizBox');const tg=st.pending;
  if(tg==null){box.hidden=true;box.innerHTML='';return;}
  const q=st.steps[tg].quiz,a=st.answered[tg];box.hidden=false;
  let h=`<div class="quiz"><div class="qh">${tx(UI.quizHead)}</div><div class="qq">${tx(q.q)}</div><div class="opts">`+
    q.opts.map((o,i)=>{let c='';if(a){if(i===q.ans)c=' right';else if(i===a.choice)c=' wrong';}return `<button class="opt${c}" data-i="${i}"${a?' disabled':''}>${tx(o)}</button>`;}).join('')+'</div>';
  if(a)h+=`<div class="fb ${a.ok?'ok':'bad'}">${a.ok?tx(UI.right):tx(UI.wrong)(tx(q.opts[q.ans]))}</div><div><button class="btn primary" id="revealBtn">${tx(UI.reveal)}</button></div>`;
  box.innerHTML=h+'</div>';
  box.querySelectorAll('.opt').forEach(b=>b.onclick=()=>answer(tg,+b.dataset.i));
  const rb=$('revealBtn');if(rb){rb.onclick=()=>{st.pending=null;st.idx=tg;render();$('nextBtn').focus();};rb.focus();}
  else{const f=box.querySelector('.opt');f&&f.focus();}}
function answer(tg,i){if(st.answered[tg])return;const ok=i===st.steps[tg].quiz.ans;st.answered[tg]={choice:i,ok};st.total++;if(ok)st.ok++;renderQuiz();renderScore();}
function next(){if(!st.steps.length)return false;if(st.pending!=null){if(st.answered[st.pending]){const tg=st.pending;st.pending=null;st.idx=tg;render();}return false;}
  if(st.idx>=st.steps.length-1)return false;const tg=st.idx+1;
  if(PROG.practice&&st.steps[tg].quiz&&!st.answered[tg]){stop();st.pending=tg;renderQuiz();return false;}
  st.idx=tg;render();return true;}
function prev(){st.pending=null;if(st.idx>0){st.idx--;render();}}
function play(){if(st.timer){stop();return;}if(st.idx>=st.steps.length-1){st.idx=0;render();}$('playBtn').textContent=tx(UI.pause);st.timer=setInterval(()=>{if(!next())stop();},1100);}
function stop(){if(st.timer){clearInterval(st.timer);st.timer=null;}const pb=$('playBtn');if(pb)pb.textContent=tx(UI.play);}
document.addEventListener('keydown',e=>{if(!$('nextBtn'))return;const tg=e.target;if((tg.tagName==='INPUT'&&tg.type!=='range'&&tg.type!=='checkbox')||tg.tagName==='SELECT'||tg.tagName==='TEXTAREA')return;
  if(e.key==='ArrowRight'){e.preventDefault();next();}else if(e.key==='ArrowLeft'){e.preventDefault();stop();prev();}else if(e.key===' '&&tg.tagName!=='BUTTON'&&tg.tagName!=='A'){e.preventDefault();play();}});

/* ---------- Fragen ---------- */
const qInst={};// key#i -> konkrete Instanz (bei generierten Fragen)
function qInstance(t,i,fresh){const id=t.key+'#'+i;const q=t.quiz[i];
  if(q.gen){if(fresh||!qInst[id]||qInst[id].lang!==lang)qInst[id]={lang,q:q.gen()};return qInst[id].q;}
  return q;}
function qCardHTML(id,q,state,label){const done=PROG.done[id];
  let h=`<div class="qcard${done?' done':''}" data-id="${id}"><div class="qn"><span>${label}</span>${done?'<span style="color:var(--ok)">✓</span>':''}</div><div class="qq">${tx(q.q)}</div>`;
  if(q.opts){h+='<div class="opts">'+q.opts.map((o,j)=>{let c='';if(state){if(j===q.ans)c=' right';else if(j===state.choice)c=' wrong';}return `<button class="opt${c}" data-j="${j}"${state?' disabled':''}>${tx(o)}</button>`;}).join('')+'</div>';}
  else{h+=`<div class="inrow"><input type="text" aria-label="${tx(UI.enterAns)}" placeholder="${tx(q.ph||UI.enterAns)}"${state?` value="${esc(state.val||'')}" disabled`:''}><button class="btn primary" data-act="check"${state?' disabled':''}>${tx(UI.check)}</button><button class="btn" data-act="sol"${state?' disabled':''}>${tx(UI.showSol)}</button></div>`;}
  if(state){h+=`<div class="fb ${state.ok?'ok':'bad'}">${state.ok?tx(UI.right):(q.opts?tx(UI.wrong)(tx(q.opts[q.ans])):tx(UI.solution)+' '+tx(q.sol))}</div>`;if(q.expl)h+=`<div class="expl">${tx(q.expl)}</div>`;}
  if(state&&q.regen)h+=`<div><button class="btn" data-act="new">${tx(UI.newTask)}</button></div>`;
  return h+'</div>';}
function normAns(s){return String(s).trim().toLowerCase().replace(/\s+/g,'').replace(/,/g,'.').replace(/[()\[\]{}]/g,'');}
function checkInput(q,val){if(q.check)return q.check(val);const acc=Array.isArray(q.accept)?q.accept:[q.accept!=null?q.accept:tx(q.sol)];return acc.some(a=>normAns(tx(a))===normAns(val));}
const qState={};
function bindQCard(el,id,q,onDone,onNew){
  el.querySelectorAll('.opt').forEach(b=>b.onclick=()=>{const j=+b.dataset.j;const ok=j===q.ans;qState[id]={choice:j,ok};if(ok){PROG.done[id]=true;saveProg();}onDone();});
  const inp=el.querySelector('input');const ck=el.querySelector('[data-act="check"]'),sl=el.querySelector('[data-act="sol"]'),nw=el.querySelector('[data-act="new"]');
  if(ck){const f=()=>{const v=inp.value;if(!v.trim())return;const ok=checkInput(q,v);qState[id]={val:v,ok};if(ok){PROG.done[id]=true;saveProg();}onDone();};ck.onclick=f;inp.onkeydown=e=>{if(e.key==='Enter')f();};}
  if(sl)sl.onclick=()=>{qState[id]={val:inp.value,ok:false};onDone();};
  if(nw)nw.onclick=onNew;}
function renderQList(t){const box=$('qlist');if(!box)return;
  box.innerHTML=t.quiz.map((_,i)=>{const id=t.key+'#'+i;const q=qInstance(t,i);return qCardHTML(id,Object.assign({regen:!!t.quiz[i].gen},q),qState[id],`${tr('Вопрос','Frage','Question')} ${i+1}${t.quiz[i].gen?' · '+tr('генерируется','generiert','generated'):''}`);}).join('');
  box.querySelectorAll('.qcard').forEach(el=>{const id=el.dataset.id;const i=+id.split('#')[1];const q=qInstance(t,i);
    bindQCard(el,id,q,()=>{renderQList(t);buildNav();},()=>{delete qState[id];qInstance(t,i,true);renderQList(t);});});}

/* ---------- Klausurmodus ---------- */
const KL={items:[],i:0,ok:0,answered:0,chapters:null};
function klNew(){const pool=[];for(const k of APP.order){const t=APP.topics[k];if(KL.chapters&&!KL.chapters.has(t.chapter))continue;(t.quiz||[]).forEach((q,i)=>pool.push({t,i}));}
  KL.items=shuffle(pool).slice(0,12).map(o=>({t:o.t,i:o.i,q:o.t.quiz[o.i].gen?o.t.quiz[o.i].gen():o.t.quiz[o.i]}));KL.i=0;KL.ok=0;KL.answered=0;
  Object.keys(qState).filter(k=>k.startsWith('kl#')).forEach(k=>delete qState[k]);}
function renderKlausur(){document.title=tx(UI.klausur)+' · AlgDat Skript-Trainer';if(!KL.items.length)klNew();
  const chs=APP.chapters.filter(c=>c.topics.some(t=>qCount(t)));
  const sel=`<div class="presets"><span class="muted">${tr('Главы:','Kapitel:','Chapters:')}</span>${chs.map(c=>`<label class="chipbtn"><input type="checkbox" data-c="${c.no}"${!KL.chapters||KL.chapters.has(c.no)?' checked':''}> ${c.no}</label>`).join('')}</div>`;
  const it=KL.items[KL.i];const id='kl#'+KL.i;
  let h=`<div class="inner"><div><h1>${tx(UI.klausur)}<small>${tr('12 случайных вопросов из выбранных глав. Как на Klausur: сначала подумай, потом отвечай.','12 zufällige Fragen aus den gewählten Kapiteln. Wie in der Klausur: erst denken, dann antworten.','12 random questions from the chosen chapters. Like the exam: think first, then answer.')}</small></h1></div>
    <section class="card">${sel}<div style="margin-top:8px;display:flex;gap:8px;flex-wrap:wrap;align-items:center"><button class="btn primary" id="klStart">${tr('Новая серия ↻','Neue Runde ↻','New round ↻')}</button><span class="score">${tx(UI.score)(KL.ok,KL.answered)} · ${tr('Вопрос','Frage','Question')} ${Math.min(KL.i+1,KL.items.length)} / ${KL.items.length}</span></div></section>`;
  if(it){const ch=APP.chapters.find(c=>c.no===it.t.chapter);h+=`<section id="klq">${qCardHTML(id,it.q,qState[id],`${tx(UI.chapter)} ${ch.no} · ${tx(it.t.title)}`)}</section>
    <div class="pager"><a class="btn" href="${hk(it.t.key)}">${tr('Открыть тему','Thema öffnen','Open topic')}</a><button class="btn primary" id="klNext"${qState[id]?'':' disabled'}>${KL.i<KL.items.length-1?tx(UI.next):tr('Итог','Ergebnis','Result')}</button></div>`;}
  else h+=`<section class="card"><h2>${tr('Итог','Ergebnis','Result')}</h2><p style="font-size:1.2rem">${tx(UI.score)(KL.ok,KL.answered)}</p></section>`;
  $('main').innerHTML=h+'</div>';
  $('klStart').onclick=()=>{klNew();renderKlausur();};
  document.querySelectorAll('input[data-c]').forEach(cb=>cb.onchange=()=>{const s=new Set([...document.querySelectorAll('input[data-c]:checked')].map(x=>+x.dataset.c));KL.chapters=s.size?s:null;klNew();renderKlausur();});
  if(it){const el=document.querySelector('#klq .qcard');bindQCard(el,id,it.q,()=>{KL.answered++;if(qState[id].ok)KL.ok++;
      // Fortschritt auch dem Thema gutschreiben
      if(qState[id].ok){PROG.done[it.t.key+'#'+it.i]=true;saveProg();}renderKlausur();buildNav();},()=>{});
    const nb=$('klNext');if(nb)nb.onclick=()=>{KL.i++;renderKlausur();};}}

/* ---------- Start ---------- */
$('lang').querySelectorAll('button').forEach(b=>b.onclick=()=>{if(b.dataset.l===lang)return;lang=b.dataset.l;saveProg();
  if(st.topic&&APP.topics[route]===st.topic&&st.topic.trainer){const keep=st.idx;go();try{st.idx=Math.min(keep,st.steps.length-1);render();}catch(e){}}else go();});
$('navToggle').onclick=()=>{const o=$('nav').classList.toggle('open');$('navToggle').setAttribute('aria-expanded',o);};
loadProg();go();
