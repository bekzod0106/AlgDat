/* AlgDat Skript-Trainer — Kern: Sprache, Register, Zeichenhilfen
   Jede Kapiteldatei ruft chapter(...) auf und registriert Themen. */
'use strict';
let lang='ru';
/* L(ru,de,en): Text in drei Sprachen. en fehlt → de. */
const L=(ru,de,en)=>({ru,de,en:en===undefined?de:en});
/* tr(ru,de,en): sofort im aktuellen Sprachmodus auswerten (in Generatoren). */
const tr=(ru,de,en)=>lang==='de'?de:lang==='en'?(en===undefined?de:en):ru;
/* tx(v): L-Objekt, Funktion oder String → String */
const tx=v=>v==null?'':typeof v==='string'||typeof v==='number'?String(v):typeof v==='function'?tx(v()):(v[lang]!==undefined?v[lang]:(v.de!==undefined?v.de:v.ru));
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const fmtArr=a=>'['+a.join(', ')+']';
const INF='∞';
const fmtD=d=>d===Infinity?INF:d;
/* Routen: #k8-lcs (nur Buchstaben, Ziffern, Bindestriche); alte Form #/k8/lcs wird auch verstanden */
const hk=k=>'#'+String(k).replace('/','-');
function parseRoute(h){h=String(h||'').replace(/^#\/?/,'');const m=h.match(/^(k\d+)[-\/](.+)$/);return m?m[1]+'/'+m[2]:h;}

/* ---------- Register ---------- */
const APP={chapters:[],topics:{},order:[]};
function chapter(no,title,topics){
  let ch=APP.chapters.find(c=>c.no===no);if(!ch){ch={no,title,topics:[]};APP.chapters.push(ch);}
  for(const t of topics){t.chapter=no;t.key=`k${no}/${t.id}`;APP.topics[t.key]=t;APP.order.push(t.key);ch.topics.push(t);}
APP.chapters.sort((a,b)=>a.no-b.no);
  APP.order=APP.chapters.flatMap(c=>c.topics.map(t=>t.key));
}

/* ---------- Gemeinsame UI-Texte ---------- */
const UI={
  klausur:L('Klausurmodus','Klausurmodus','Exam mode'),
  progress:L((a,b)=>`Решено ${a} / ${b}`,(a,b)=>`Gelöst ${a} / ${b}`,(a,b)=>`Solved ${a} / ${b}`),
  chapter:L('Kapitel','Kapitel','Chapter'),
  theory:L('Теория (по Skript)','Theorie (nach Skript)','Theory (from the notes)'),
  trainer:L('Тренажёр — Pseudocode шаг за шагом','Trainer — Pseudocode Schritt für Schritt','Trainer — pseudocode step by step'),
  questions:L('Вопросы в стиле Klausur','Fragen im Klausur-Stil','Exam-style questions'),
  prev:L('◀ Назад','◀ Zurück','◀ Back'),next:L('Дальше ▶','Weiter ▶','Next ▶'),
  play:L('▶ Авто','▶ Auto','▶ Auto'),pause:L('⏸ Пауза','⏸ Pause','⏸ Pause'),
  whatHappens:L('Что происходит','Was passiert','What happens'),
  hCode:L('Pseudocode (Skript)','Pseudocode (Skript)','Pseudocode (notes)'),
  hVars:L('Переменные','Variablen','Variables'),
  hStack:L('Aufrufstapel (рекурсия)','Aufrufstapel (Rekursion)','Call stack (recursion)'),
  hLog:L('Verlauf — так записывают в Klausur','Verlauf — so schreibt man es in der Klausur','Trace — how you write it in the exam'),
  stepNo:L((i,n)=>`Шаг ${i} / ${n}`,(i,n)=>`Schritt ${i} / ${n}`,(i,n)=>`Step ${i} / ${n}`),
  score:L((o,t)=>`Верно: ${o} / ${t}`,(o,t)=>`Richtig: ${o} / ${t}`,(o,t)=>`Correct: ${o} / ${t}`),
  stackEmpty:L('пусто','leer','empty'),logEmpty:L('Пока пусто.','Noch leer.','Empty so far.'),
  quizHead:L('Übung — угадай следующий шаг','Übung — sag den nächsten Schritt voraus','Practice — predict the next step'),
  right:L('Верно!','Richtig!','Correct!'),
  wrong:L(a=>'Неверно. Правильно: '+a,a=>'Falsch. Richtig ist: '+a,a=>'Wrong. Correct: '+a),
  reveal:L('Показать шаг ▶','Schritt zeigen ▶','Show step ▶'),
  apply:L('Запустить','Starten','Run'),examples:L('Примеры:','Beispiele:','Examples:'),
  keys:L('Клавиши: <span class="kbd">→</span> дальше, <span class="kbd">←</span> назад, <span class="kbd">Пробел</span> авто. <b>Übungsmodus</b>: перед важными шагами сначала угадай, что произойдёт.',
    'Tasten: <span class="kbd">→</span> weiter, <span class="kbd">←</span> zurück, <span class="kbd">Leertaste</span> Auto. <b>Übungsmodus</b>: vor wichtigen Schritten erst vorhersagen.',
    'Keys: <span class="kbd">→</span> next, <span class="kbd">←</span> back, <span class="kbd">Space</span> auto. <b>Übungsmodus</b>: predict key steps before they are shown.'),
  check:L('Проверить','Prüfen','Check'),showSol:L('Показать решение','Lösung zeigen','Show solution'),
  newTask:L('Новое задание ↻','Neue Aufgabe ↻','New task ↻'),
  solution:L('Решение:','Lösung:','Solution:'),
  own:L('Собственное дополнение (в Skript нет Pseudocode)','Eigene Ergänzung (im Skript ohne Pseudocode)','Own addition (no pseudocode in the notes)'),
  prevTopic:L('◀ Предыдущая тема','◀ Vorheriges Thema','◀ Previous topic'),nextTopic:L('Следующая тема ▶','Nächstes Thema ▶','Next topic ▶'),
  practice:L('Übungsmodus','Übungsmodus','Übungsmodus'),
  yes:L('Да','Ja','Yes'),no:L('Нет','Nein','No'),
  enterAns:L('Ответ','Antwort','Answer'),
};

/* ---------- Fortschritt (nur Komfort, lokal) ---------- */
let store=null;try{store=window.localStorage;}catch(e){store=null;}
const PROG={done:{},practice:false};
function loadProg(){try{const o=JSON.parse(store&&store.getItem('skript-trainer')||'null');if(o){PROG.done=o.done||{};PROG.practice=!!o.practice;if(['ru','de','en'].includes(o.lang))lang=o.lang;}}catch(e){}}
function saveProg(){try{store&&store.setItem('skript-trainer',JSON.stringify({done:PROG.done,practice:PROG.practice,lang}));}catch(e){}}

/* ---------- Zeichenhilfen ---------- */
function cells(arr,o){o=o||{};const marks=o.marks||{},ptrs=o.ptrs||{};let h='<div class="cells">';
  const start=o.ghost?-1:0,off=o.offset||0;
  for(let k=start;k<arr.length;k++){
    const p=(ptrs[k]||[]).map(x=>`<span class="ptr ptr-${String(x).replace(/[^a-z]/gi,'')}">${x}</span>`).join('');
    const v=k<0?'':(arr[k]==null?(o.nil||'·'):arr[k]);const cls=k<0?'':((marks[k]||'')+(arr[k]==null?' empty':'')+(o.wide?' wide':''));
    h+=`<div class="col${k<0?' ghost':''}"><div class="ptrs">${p}</div><div class="cell ${cls}">${v}</div><div class="idx">${k<0?'−1':k+off}</div></div>`;}
  return h+'</div>';}
const legend=items=>'<div class="legend">'+items.map(([c,k])=>`<span><i class="sw ${c}"></i>${tx(k)}</span>`).join('')+'</div>';
function table(head,rows,o){o=o||{};let h=`<div class="scroll"><table class="tbl">`;
  if(head)h+='<tr>'+head.map(c=>`<th>${c}</th>`).join('')+'</tr>';
  rows.forEach((r,ri)=>{h+='<tr>'+r.map((c,ci)=>{const cl=o.cls?o.cls(ri,ci):'';const tag=(o.rowHead&&ci===0)?'th':'td';return `<${tag}${cl?` class="${cl}"`:''}>${c==null?'':c}</${tag}>`;}).join('')+'</tr>';});
  return h+'</table></div>';}

/* Graph als SVG. G={nodes:[{id,x,y}],edges:[{u,v,w}],directed}
   o.nodeCls(id), o.nodeSub(id), o.edgeCls(e), o.showW */
function graphSVG(G,o){o=o||{};const R=19;const pos={};let W=0,H=0;
  for(const n of G.nodes){pos[n.id]=n;W=Math.max(W,n.x);H=Math.max(H,n.y);}
  W+=50;H+=50;
  const has=(u,v)=>G.edges.some(e=>e.u===u&&e.v===v);
  let defs='<defs>'+['','tree','cur','path'].map(c=>`<marker id="ar${c}" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path class="arrow ${c}" d="M0,0 L10,5 L0,10 z"/></marker>`).join('')+'</defs>';
  let es='',ws='';
  for(const e of G.edges){const a=pos[e.u],b=pos[e.v];if(!a||!b)continue;
    const cls=o.edgeCls?o.edgeCls(e)||'':'';const mk=G.directed?` marker-end="url(#ar${['tree','cur','path'].find(c=>cls.split(' ').includes(c))||''})"`:'';
    const dx=b.x-a.x,dy=b.y-a.y,len=Math.hypot(dx,dy)||1,ux=dx/len,uy=dy/len;
    const bend=G.directed&&has(e.v,e.u)?22:(e.bend||0);
    let path,mx,my;
    if(bend){const nx=-uy,ny=ux;const cx=(a.x+b.x)/2+nx*bend,cy=(a.y+b.y)/2+ny*bend;
      const s1=Math.hypot(cx-a.x,cy-a.y),s2=Math.hypot(b.x-cx,b.y-cy);
      const sx=a.x+(cx-a.x)/s1*R,sy=a.y+(cy-a.y)/s1*R,tx2=b.x-(b.x-cx)/s2*(R+2),ty2=b.y-(b.y-cy)/s2*(R+2);
      path=`M${sx},${sy} Q${cx},${cy} ${tx2},${ty2}`;mx=(a.x+2*cx+b.x)/4;my=(a.y+2*cy+b.y)/4;}
    else{const sx=a.x+ux*R,sy=a.y+uy*R,ex=b.x-ux*(R+(G.directed?2:0)),ey=b.y-uy*(R+(G.directed?2:0));path=`M${sx},${sy} L${ex},${ey}`;mx=(a.x+b.x)/2;my=(a.y+b.y)/2;}
    es+=`<path class="edge ${cls}" d="${path}"${mk}/>`;
    if(o.showW&&e.w!=null){const ox=bend?0:-uy*11,oy=bend?0:ux*11;ws+=`<text class="wlab" x="${mx+ox}" y="${my+oy}">${e.w}</text>`;}}
  let ns='';
  for(const n of G.nodes){const c=o.nodeCls?o.nodeCls(n.id)||'':'';const sub=o.nodeSub?o.nodeSub(n.id):'';
    ns+=`<g class="nd ${c}"><circle cx="${n.x}" cy="${n.y}" r="${R}"/><text class="k" x="${n.x}" y="${n.y}">${esc(n.id)}</text>${sub!==''&&sub!=null?`<text class="sub${o.subHl&&o.subHl(n.id)?' hl':''}" x="${n.x}" y="${n.y+R+11}">${sub}</text>`:''}</g>`;}
  return `<div class="svgwrap"><svg viewBox="0 0 ${W} ${H+8}" width="${W}" role="img" aria-label="Graph">${defs}${es}${ws}${ns}</svg></div>`;}

/* Binärbaum als SVG. Knoten: {key,left,right,color?}. o.cls(node), o.sub(node), o.nil (NIL zeigen) */
function treeSVG(root,o){o=o||{};if(!root)return `<div class="muted" style="text-align:center">${tr('Дерево пусто (T.root = NIL)','Baum ist leer (T.root = NIL)','Tree is empty (T.root = NIL)')}</div>`;
  const items=[];let idx=0,maxD=0;
  (function walk(n,d,par,side){if(!n){if(o.nil&&par)items.push({nil:true,d,par,side,i:idx++});return;}
    const me={n,d,par};walk(n.left,d+1,me,'l');me.i=idx++;items.push(me);maxD=Math.max(maxD,d);walk(n.right,d+1,me,'r');})(root,0,null,null);
  const gap=o.nil?30:46,W=Math.max(260,idx*gap+30),H=(maxD+(o.nil?2:1))*62+20;
  const X=it=>20+it.i*gap+gap/2,Y=it=>28+it.d*62;
  let e='',ns='';
  for(const it of items){if(it.par)e+=`<line class="edge ${it.nil?'out':''}${!it.nil&&o.edgeCls?' '+(o.edgeCls(it.n)||''):''}" x1="${X(it.par)}" y1="${Y(it.par)}" x2="${X(it)}" y2="${Y(it)-(it.nil?8:0)}"/>`;}
  for(const it of items){if(it.nil){ns+=`<text class="nil" x="${X(it)}" y="${Y(it)}">NIL</text>`;continue;}
    const n=it.n;const c=(n.color==='R'?'red ':n.color==='B'?'black ':'')+(o.cls?o.cls(n)||'':'');const sub=o.sub?o.sub(n):'';
    ns+=`<g class="nd ${c}"><circle cx="${X(it)}" cy="${Y(it)}" r="18"/><text class="k" x="${X(it)}" y="${Y(it)}">${esc(n.key)}</text>${sub?`<text class="sub" x="${X(it)+24}" y="${Y(it)-16}" style="text-anchor:start">${sub}</text>`:''}</g>`;}
  return `<div class="svgwrap"><svg viewBox="0 0 ${W} ${H}" width="${W}" role="img" aria-label="Baum">${e}${ns}</svg></div>`;}

/* Heap-Baum aus Feld (für PQ, Heapsort) */
function heapTree(arr,h,marks){const n=arr.length;if(!n)return'';const Lv=Math.floor(Math.log2(n))+1;const W=Math.max(300,Math.pow(2,Lv-1)*54),H=Lv*66+12;
  const pos=k=>{const lv=Math.floor(Math.log2(k+1)),ix=k-(Math.pow(2,lv)-1);return[(ix+.5)*W/Math.pow(2,lv),30+lv*66];};
  let e='',nd='';
  for(let k=1;k<n;k++){const[x1,y1]=pos((k-1)>>1),[x2,y2]=pos(k);e+=`<line class="edge${k>=h?' out':''}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;}
  for(let k=0;k<n;k++){const[x,y]=pos(k);const m=(marks&&marks[k])||'';nd+=`<g class="nd ${m.replace('swapped','sel').replace('max','path')}${k>=h?' dim':''}"><circle cx="${x}" cy="${y}" r="19"/><text class="k" x="${x}" y="${y}">${arr[k]}</text><text class="sub" x="${x+25}" y="${y-16}">${k}</text></g>`;}
  return `<div class="svgwrap"><svg viewBox="0 0 ${W+20} ${H}" width="${W+20}" role="img" aria-label="Heap">${e}${nd}</svg></div>`;}

/* ---------- Eingabe-Parser ---------- */
function parseInts(raw,o){o=o||{};raw=String(raw||'').trim();if(!raw)throw tr('Введи числа через запятую или пробел.','Gib Zahlen ein, getrennt durch Komma oder Leerzeichen.','Enter numbers separated by commas or spaces.');
  const nums=raw.split(/[\s,;]+/).filter(Boolean).map(Number);
  if(nums.some(x=>!Number.isInteger(x)))throw tr('Только целые числа, например: 5, 3, 8, 1','Nur ganze Zahlen, z. B.: 5, 3, 8, 1','Whole numbers only, e.g. 5, 3, 8, 1');
  if(o.min!=null&&nums.length<o.min)throw tr(`Нужно минимум ${o.min} чисел.`,`Mindestens ${o.min} Zahlen.`,`At least ${o.min} numbers.`);
  if(o.max!=null&&nums.length>o.max)throw tr(`Максимум ${o.max} чисел (чтобы всё помещалось на экране).`,`Höchstens ${o.max} Zahlen (damit alles auf den Bildschirm passt).`,`At most ${o.max} numbers (so everything fits).`);
  if(o.lo!=null&&nums.some(x=>x<o.lo||x>o.hi))throw tr(`Числа от ${o.lo} до ${o.hi}.`,`Zahlen von ${o.lo} bis ${o.hi}.`,`Numbers from ${o.lo} to ${o.hi}.`);
  if(o.distinct&&new Set(nums).size!==nums.length)throw tr('Ключи должны быть разными.','Die Schlüssel müssen verschieden sein.','Keys must be distinct.');
  return nums;}
/* Kantenliste: "1-2, 2-3" (ungerichtet) oder "a>b:3" (gerichtet, Gewicht) */
function parseEdges(raw,opt){opt=opt||{};const toks=String(raw||'').split(/[\s,;]+/).filter(Boolean);if(!toks.length)throw tr('Введи рёбра, например: 1-2, 2-3 или s>t:5','Gib Kanten ein, z. B.: 1-2, 2-3 oder s>t:5','Enter edges, e.g. 1-2, 2-3 or s>t:5');
  const edges=[],nodes=[];let directed=null;
  for(const t of toks){const m=t.match(/^([A-Za-z0-9]+)([->])([A-Za-z0-9]+)(?::(\d+))?$/);
    if(!m)throw tr(`Не понимаю «${t}». Формат: u-v или u>v, вес через двоеточие: u>v:3`,`„${t}“ verstehe ich nicht. Format: u-v oder u>v, Gewicht mit Doppelpunkt: u>v:3`,`Cannot read "${t}". Format: u-v or u>v, weight after a colon: u>v:3`);
    const d=m[2]==='>';if(directed===null)directed=d;else if(directed!==d)throw tr('Смешаны «-» и «>». Граф либо ungerichtet, либо gerichtet.','„-“ und „>“ gemischt. Der Graph ist entweder ungerichtet oder gerichtet.','Mixed "-" and ">". A graph is either undirected or directed.');
    if(opt.weighted&&m[4]==null)throw tr(`У ребра ${t} нет веса (пример: ${m[1]}${m[2]}${m[3]}:4).`,`Kante ${t} hat kein Gewicht (z. B. ${m[1]}${m[2]}${m[3]}:4).`,`Edge ${t} has no weight (e.g. ${m[1]}${m[2]}${m[3]}:4).`);
    for(const x of[m[1],m[3]])if(!nodes.includes(x))nodes.push(x);
    edges.push({u:m[1],v:m[3],w:m[4]==null?null:+m[4]});}
  if(nodes.length>12)throw tr('Максимум 12 вершин.','Höchstens 12 Knoten.','At most 12 nodes.');
  return {nodes,edges,directed:!!directed};}
/* Adjazenzlisten in Eingabe-Reihenfolge */
function adjOf(G){const adj={};for(const n of G.nodeIds)adj[n]=[];
  for(const e of G.edges){adj[e.u].push({v:e.v,w:e.w});if(!G.directed)adj[e.v].push({v:e.u,w:e.w});}
  return adj;}
/* Layout: feste Positionen oder Kreis */
function layoutGraph(nodeIds,fixed){const n=nodeIds.length,cx=170,cy=150,r=Math.min(130,40+n*14);
  return nodeIds.map((id,i)=>fixed&&fixed[id]?{id,x:fixed[id][0],y:fixed[id][1]}:{id,x:Math.round(cx+r*Math.cos(-Math.PI/2+2*Math.PI*i/n))+10,y:Math.round(cy+r*Math.sin(-Math.PI/2+2*Math.PI*i/n))+10});}
const sortIds=ids=>ids.slice().sort((a,b)=>{const x=+a,y=+b;return(isNaN(x)||isNaN(y))?String(a).localeCompare(String(b)):x-y;});

/* Optionen für Zahlen-Quiz */
function numOpts(c,lo,hi){const s=[c];for(const d of[-1,1,-2,2,3,-3,4]){const v=c+d;if(v>=(lo==null?-1e9:lo)&&v<=(hi==null?1e9:hi)&&s.length<3&&!s.includes(v))s.push(v);}s.sort((a,b)=>a-b);return {opts:s.map(String),ans:s.indexOf(c)};}
function shuffle(a){a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
/* MC-Frage aus richtiger Antwort + Distraktoren, gemischt */
function mc(q,right,wrongs,expl){const seen=new Set([tx(right)]);wrongs=wrongs.filter(w=>{const k=tx(w);if(seen.has(k))return false;seen.add(k);return true;});const opts=shuffle([right,...wrongs]);return {q,opts,ans:opts.indexOf(right),expl};}
