/* AlgDat Skript-Trainer — Bin Packing (Musterklausur nicht_abmelden.pdf, Aufgabe 6)
   Nicht im Skript: Stoff aus Vorlesung/Übung. Regeln wie in der Aufgabe:
   - feste Anzahl Behälter B1..Bm, alle mit Kapazität C, auch leere sind Kandidaten
   - Gleichstand → kleinste Behälternummer
   - Next Fit beginnt bei B1 und geht nie zurück.
   Wird in Kapitel 9 direkt hinter „Teile-und-Herrsche und Greedy“ einsortiert. */
'use strict';
const BP_ALGS=['FF','NF','BF','WF'];
const BP_NAME={FF:'First Fit',NF:'Next Fit',BF:'Best Fit',WF:'Worst Fit'};
const BP_RULE={FF:1,BF:2,WF:3,NF:[4,5]};

/* Reine Simulation: liefert pro Element Wahl + Begründungsdaten */
function bpRun(items,C,m,alg){
  const rest=Array(m).fill(C),bins=Array.from({length:m},()=>[]),steps=[];let cur=0,fail=null;
  for(let i=0;i<items.length;i++){const x=items[i];const before=rest.slice();let j=-1;const info={x,i,before,curBefore:cur};
    if(alg==='NF'){const skipped=[];while(cur<m&&rest[cur]<x){skipped.push(cur);cur++;}info.skipped=skipped;if(cur<m)j=cur;info.cur=cur;}
    else{const cand=[];for(let k=0;k<m;k++)if(rest[k]>=x)cand.push(k);info.cand=cand;
      if(cand.length){if(alg==='FF')j=cand[0];
        else if(alg==='BF'){j=cand[0];for(const k of cand)if(rest[k]-x<rest[j]-x)j=k;}
        else{j=cand[0];for(const k of cand)if(rest[k]>rest[j])j=k;}}}
    info.j=j;steps.push(info);
    if(j<0){fail=i;break;}
    rest[j]-=x;bins[j].push(x);info.after=rest.slice();}
  return {bins,rest,steps,fail,used:bins.filter(b=>b.length).length};}

const bpB=k=>'B'+(k+1);
const bpBins=bins=>bins.map((b,k)=>b.length?`${bpB(k)}{${b.join(', ')}}`:null).filter(Boolean).join('  ');

/* Begründung für ein Element (Klausur-Satz) */
function bpWhy(alg,s,C){const x=s.x;
  if(s.j<0)return tr(`${x} не помещается ни в один Behälter → нужно больше Behälter.`,`${x} passt in keinen Behälter → es werden mehr Behälter gebraucht.`,`${x} fits into no bin → more bins are needed.`);
  const B=bpB(s.j);
  if(alg==='FF'){const chk=[];for(let k=0;k<=s.j;k++)chk.push(`${bpB(k)}: ${tr('Rest','Rest','free')} ${s.before[k]} ${s.before[k]>=x?'≥':'<'} ${x} ${s.before[k]>=x?'✓':'✗'}`);
    return tr(`First Fit проверяет Behälter по порядку с B1 и берёт <b>первый</b>, куда помещается: ${chk.join('; ')} → <b>${B}</b>.`,
      `First Fit prüft die Behälter der Reihe nach ab B1 und nimmt den <b>ersten</b>, in den ${x} passt: ${chk.join('; ')} → <b>${B}</b>.`,
      `First Fit checks the bins in order from B1 and takes the <b>first</b> one that fits: ${chk.join('; ')} → <b>${B}</b>.`);}
  if(alg==='BF'){const l=s.cand.map(k=>`${bpB(k)}: ${s.before[k]} − ${x} = ${s.before[k]-x}`).join(', ');const mn=s.before[s.j]-x;const ties=s.cand.filter(k=>s.before[k]-x===mn);
    const tie=ties.length>1?tr(` Gleichstand (${ties.map(bpB).join(', ')}) → наименьший номер.`,` Gleichstand (${ties.map(bpB).join(', ')}) → kleinste Nummer.`,` Tie (${ties.map(bpB).join(', ')}) → smallest number.`):'';
    return tr(`Best Fit берёт Behälter, где после вставки остаётся <b>меньше всего</b> места (самый полный, куда ещё помещается). Rest danach: ${l} → минимум ${mn} → <b>${B}</b>.${tie}`,
      `Best Fit nimmt den Behälter, in dem nach dem Einfügen <b>am wenigsten</b> Platz übrig bleibt (der vollste, in den es noch passt). Rest danach: ${l} → Minimum ${mn} → <b>${B}</b>.${tie}`,
      `Best Fit takes the bin with the <b>least</b> space left after inserting (the fullest one that still fits). Space left afterwards: ${l} → minimum ${mn} → <b>${B}</b>.${tie}`);}
  if(alg==='WF'){const l=s.cand.map(k=>`${bpB(k)}: ${s.before[k]}`).join(', ');const mx=s.before[s.j];const ties=s.cand.filter(k=>s.before[k]===mx);
    const tie=ties.length>1?tr(` Gleichstand (${ties.map(bpB).join(', ')}) → наименьший номер.`,` Gleichstand (${ties.map(bpB).join(', ')}) → kleinste Nummer.`,` Tie (${ties.map(bpB).join(', ')}) → smallest number.`):'';
    return tr(`Worst Fit берёт Behälter с <b>наибольшим</b> свободным местом (самый пустой). Rest: ${l} → максимум ${mx} → <b>${B}</b>.${tie}`,
      `Worst Fit nimmt den Behälter mit dem <b>meisten</b> freien Platz (den leersten). Rest: ${l} → Maximum ${mx} → <b>${B}</b>.${tie}`,
      `Worst Fit takes the bin with the <b>most</b> free space (the emptiest). Free: ${l} → maximum ${mx} → <b>${B}</b>.${tie}`);}
  /* NF */
  const c0=bpB(s.curBefore);
  if(!s.skipped.length)return tr(`Next Fit смотрит только на <b>текущий</b> Behälter ${c0}: Rest ${s.before[s.curBefore]} ≥ ${x} → остаётся в <b>${B}</b>.`,
    `Next Fit schaut nur auf den <b>aktuellen</b> Behälter ${c0}: Rest ${s.before[s.curBefore]} ≥ ${x} → bleibt in <b>${B}</b>.`,
    `Next Fit only looks at the <b>current</b> bin ${c0}: free ${s.before[s.curBefore]} ≥ ${x} → stays in <b>${B}</b>.`);
  const sk=s.skipped.map(k=>`${bpB(k)}: Rest ${s.before[k]} < ${x}`).join('; ');
  return tr(`Next Fit: ${sk} → переход к следующему Behälter <b>${B}</b> (Rest ${s.before[s.j]}). Назад к ${s.skipped.map(bpB).join(', ')} больше <b>никогда</b> не возвращаемся, даже если там есть место.`,
    `Next Fit: ${sk} → Wechsel zum nächsten Behälter <b>${B}</b> (Rest ${s.before[s.j]}). Zu ${s.skipped.map(bpB).join(', ')} wird <b>nie</b> zurückgegangen, auch wenn dort noch Platz wäre.`,
    `Next Fit: ${sk} → move on to the next bin <b>${B}</b> (free ${s.before[s.j]}). We <b>never</b> go back to ${s.skipped.map(bpB).join(', ')}, even if there is room.`);}

function bpParse(v){
  const C=Number(String(v.C).trim());
  if(!Number.isInteger(C)||C<1||C>30)throw tr('Kapazität C: целое число от 1 до 30.','Kapazität C: ganze Zahl von 1 bis 30.','Capacity C: whole number from 1 to 30.');
  const items=parseInts(v.X,{min:1,max:14,lo:1,hi:C});
  const ms=String(v.m==null?'':v.m).trim();const m=ms===''?items.length:Number(ms);
  if(!Number.isInteger(m)||m<1||m>10)throw tr('Число Behälter m: от 1 до 10.','Anzahl Behälter m: 1 bis 10.','Number of bins m: 1 to 10.');
  return {items,C,m};}

function genBP(v){
  const {items,C,m}=bpParse(v);const alg=BP_ALGS.includes(v.alg)?v.alg:'FF';
  const R=bpRun(items,C,m,alg);const S=[];
  const sum=items.reduce((a,b)=>a+b,0),lb=Math.ceil(sum/C);
  const mk=o=>{const V={C,m};if(o.i!=null){V.i=o.i+1;V.x=items[o.i];}if(alg==='NF')V.cur=bpB(o.cur!=null?o.cur:0);
    S.push({C,m,alg,items,rest:o.rest,bins:o.bins,i:o.i,j:o.j,phase:o.phase,cur:o.cur,skipped:o.skipped||[],cand:o.cand,line:o.line,msg:o.msg,quiz:o.quiz,vars:V,log:o.log||null,final:o.final});};
  let rest=Array(m).fill(C),bins=Array.from({length:m},()=>[]);
  mk({rest:rest.slice(),bins:bins.map(b=>b.slice()),line:['B',[1,2]],cur:0,
    msg:tr(`${m} пустых Behälter B1…B${m}, у каждого Kapazität C = ${C}, Rest = ${C}. Элементы по порядку: <b>${items.join(', ')}</b>. Элементы не делятся. Алгоритм: <b>${BP_NAME[alg]}</b>.`,
      `${m} leere Behälter B1…B${m}, jeder mit Kapazität C = ${C}, Rest = ${C}. Elemente in dieser Reihenfolge: <b>${items.join(', ')}</b>, ohne Aufteilung. Verfahren: <b>${BP_NAME[alg]}</b>.`,
      `${m} empty bins B1…B${m}, each with capacity C = ${C}, free = ${C}. Items in this order: <b>${items.join(', ')}</b>, not split. Algorithm: <b>${BP_NAME[alg]}</b>.`)});
  for(const s of R.steps){const i=s.i,x=s.x;
    /* Schritt 1: Element kommt an, Kandidaten zeigen */
    const fitTxt=alg==='NF'?tr(`Текущий Behälter: ${bpB(s.curBefore)} (Rest ${s.before[s.curBefore]}).`,`Aktueller Behälter: ${bpB(s.curBefore)} (Rest ${s.before[s.curBefore]}).`,`Current bin: ${bpB(s.curBefore)} (free ${s.before[s.curBefore]}).`)
      :(s.cand.length?tr(`Кандидаты (Rest ≥ ${x}): ${s.cand.map(bpB).join(', ')}.`,`Kandidaten (Rest ≥ ${x}): ${s.cand.map(bpB).join(', ')}.`,`Candidates (free ≥ ${x}): ${s.cand.map(bpB).join(', ')}.`):tr('Кандидатов нет.','Keine Kandidaten.','No candidates.'));
    mk({rest:s.before,bins:bins.map(b=>b.slice()),i,phase:'check',cur:s.curBefore,cand:s.cand,line:['B',[3,4]],
      msg:tr(`<b>Элемент ${i+1}: x = ${x}</b>. ${fitTxt}`,`<b>Element ${i+1}: x = ${x}</b>. ${fitTxt}`,`<b>Item ${i+1}: x = ${x}</b>. ${fitTxt}`)});
    if(s.j<0){mk({rest:s.before,bins:bins.map(b=>b.slice()),i,phase:'fail',cur:s.cur,line:['R',BP_RULE[alg]],msg:bpWhy(alg,s,C)});break;}
    const quiz={q:tr(`В какой Behälter ${BP_NAME[alg]} положит x = ${x}?`,`In welchen Behälter legt ${BP_NAME[alg]} x = ${x}?`,`Which bin does ${BP_NAME[alg]} put x = ${x} into?`),opts:Array.from({length:m},(_,k)=>bpB(k)),ans:s.j};
    bins[s.j].push(x);
    mk({rest:s.after,bins:bins.map(b=>b.slice()),i,j:s.j,phase:'place',cur:alg==='NF'?s.cur:null,skipped:s.skipped,line:['R',BP_RULE[alg]],quiz,
      msg:bpWhy(alg,s,C)+' '+tr(`Rest ${bpB(s.j)}: ${s.before[s.j]} − ${x} = <b>${s.after[s.j]}</b>.`,`Rest ${bpB(s.j)}: ${s.before[s.j]} − ${x} = <b>${s.after[s.j]}</b>.`,`Free in ${bpB(s.j)}: ${s.before[s.j]} − ${x} = <b>${s.after[s.j]}</b>.`),
      log:{cells:[i+1,x,`<b>${bpB(s.j)}</b>`,...s.after.map((r,k)=>k===s.j?`<b>${r}</b>`:r)]}});
  }
  if(R.fail==null){
    const opt=lb;const ok=R.used===lb;
    mk({rest:R.rest,bins:R.bins,phase:'done',line:null,final:true,cur:null,
      msg:tr(`Готово. ${BP_NAME[alg]} использует <b>${R.used}</b> Behälter: ${bpBins(R.bins)}. Нижняя граница: ⌈Σ/C⌉ = ⌈${sum}/${C}⌉ = <b>${lb}</b>${ok?' → это <b>оптимально</b>.':' → может быть, есть решение лучше.'}`,
        `Fertig. ${BP_NAME[alg]} belegt <b>${R.used}</b> Behälter: ${bpBins(R.bins)}. Untere Schranke: ⌈Σ/C⌉ = ⌈${sum}/${C}⌉ = <b>${lb}</b>${ok?' → das ist <b>optimal</b>.':' → evtl. geht es besser.'}`,
        `Done. ${BP_NAME[alg]} uses <b>${R.used}</b> bins: ${bpBins(R.bins)}. Lower bound: ⌈Σ/C⌉ = ⌈${sum}/${C}⌉ = <b>${lb}</b>${ok?' → this is <b>optimal</b>.':' → maybe it can be done better.'}`)});
  }
  return S;}

/* Klausur-Antwort für alle vier Verfahren */
function bpCompare(items,C,m){
  const sum=items.reduce((a,b)=>a+b,0),lb=Math.ceil(sum/C);const why=Math.min(2,items.length-1);
  const rows=BP_ALGS.map(a=>{const R=bpRun(items,C,m,a);
    return [`<b>${BP_NAME[a]}</b>`,R.steps.map(s=>s.j<0?'✗':bpB(s.j)).join(' '),R.fail!=null?tr('не хватает Behälter','Behälter reichen nicht','not enough bins'):bpBins(R.bins),R.fail!=null?'—':R.used];});
  const hd=[tr('Verfahren','Verfahren','Algorithm'),tr('Behälter für '+items.join(', '),'Behälter für '+items.join(', '),'bins for '+items.join(', ')),tr('Inhalt (nichtleer)','Inhalte (nichtleer)','contents (non-empty)'),'#'];
  const whys=['BF','WF'].map(a=>{const R=bpRun(items,C,m,a);const s=R.steps[why];return s?`<p><b>${BP_NAME[a]}, ${tr('элемент','Element','item')} ${why+1} (x = ${s.x}):</b> ${bpWhy(a,s,C)}</p>`:'';}).join('');
  return `<div class="bpans"><h3>${tr('Ответ для Klausur (как Aufgabe 6)','Klausur-Antwort (wie Aufgabe 6)','Exam answer (as in Aufgabe 6)')}</h3>${table(hd,rows)}
   <p class="muted" style="margin:6px 0">${tr(`Begründung (Aufgabe 6b — для ${why+1}-го элемента):`,`Begründung (Aufgabe 6b — für das ${why+1}. Element):`,`Justification (Aufgabe 6b — for item ${why+1}):`)}</p>${whys}
   <p><b>6c:</b> ${tr(`Σ = ${items.join(' + ')} = ${sum}. Нижняя граница ⌈${sum}/${C}⌉ = <b>${lb}</b> (в ${lb-1} Behälter помещается максимум ${(lb-1)*C} &lt; ${sum}).`,`Σ = ${items.join(' + ')} = ${sum}. Untere Schranke ⌈${sum}/${C}⌉ = <b>${lb}</b> (in ${lb-1} Behälter passen höchstens ${(lb-1)*C} &lt; ${sum}).`,`Σ = ${items.join(' + ')} = ${sum}. Lower bound ⌈${sum}/${C}⌉ = <b>${lb}</b> (${lb-1} bins hold at most ${(lb-1)*C} &lt; ${sum}).`)} ${(()=>{const best=BP_ALGS.map(a=>[a,bpRun(items,C,m,a)]).filter(([,R])=>R.fail==null&&R.used===lb)[0];
      return best?tr(`${BP_NAME[best[0]]} даёт ${lb} Behälter → <b>OPT = ${lb}</b>.`,`${BP_NAME[best[0]]} erreicht ${lb} Behälter → <b>OPT = ${lb}</b>.`,`${BP_NAME[best[0]]} reaches ${lb} bins → <b>OPT = ${lb}</b>.`)
        :tr('Ни одна эвристика не достигает этой границы — OPT надо проверить вручную.','Keine Heuristik erreicht die Schranke — OPT von Hand prüfen.','No heuristic reaches the bound — check OPT by hand.');})()}</p></div>`;}

function stageBP(s){const unit=Math.max(14,Math.min(30,Math.floor(180/s.C)));const H=s.C*unit;
  const x=s.i!=null?s.items[s.i]:null;
  const queue=`<div class="bpqueue"><span class="muted">${tr('Элементы:','Elemente:','Items:')}</span>${s.items.map((v,k)=>`<span class="bpitem${k===s.i?' cur':''}${s.i!=null&&k<s.i||(s.final)||(k===s.i&&s.phase==='place')?' done':''}">${v}</span>`).join('')}</div>`;
  let h='<div class="bprow">';
  for(let k=0;k<s.m;k++){const b=s.bins[k];const r=s.rest[k];
    let cls='bpbin';let tag='';
    if(s.phase==='place'&&k===s.j)cls+=' chosen';
    if(s.alg==='NF'&&s.cur!=null&&!s.final){if(k<s.cur)cls+=' closed';else if(k===s.cur)cls+=' current';}
    if(s.phase==='check'&&x!=null){if(s.alg==='NF'){if(k===s.cur)tag=r>=x?'<span class="bpok">✓</span>':'<span class="bpno">✗</span>';}
      else tag=r>=x?`<span class="bpok">✓${s.alg==='BF'?` ${r-x}`:''}</span>`:'<span class="bpno">✗</span>';}
    if(s.alg==='NF'&&s.cur!=null&&k<s.cur&&!s.final)tag=`<span class="muted">${tr('закрыт','zu','closed')}</span>`;
    const pieces=b.map((v,q)=>`<div class="bpp${s.phase==='place'&&k===s.j&&q===b.length-1?' new':''}" style="height:${v*unit}px">${v}</div>`).join('');
    h+=`<div class="${cls}"><div class="bptag">${tag}</div><div class="bpbox" style="height:${H}px">${pieces}${r>0?`<div class="bpfree" style="height:${r*unit}px"></div>`:''}</div><div class="bplab">${bpB(k)}</div><div class="bprest">Rest <b>${r}</b></div></div>`;}
  h+='</div>';
  const lg=legend([['bpn',L('только что положен','gerade eingefügt','just inserted')],['bpc',L('выбранный Behälter','gewählter Behälter','chosen bin')]].concat(s.alg==='BF'?[['bpk',L('✓ n = Rest после вставки','✓ n = Rest nach Einfügen','✓ n = free after inserting')]]:[]).concat(s.alg==='NF'?[['bpz',L('закрыт (Next Fit)','geschlossen (Next Fit)','closed (Next Fit)')]]:[]));
  return lg+queue+`<div class="scroll">${h}</div>`+(s.final?bpCompare(s.items,s.C,s.m):'');}

const BP_BLOCKS=[
 {id:'B',t:'BIN-PACKING(x₁, …, xₙ, C, m)',src:L('Vorlesung/Übung · своя запись','Vorlesung/Übung · eigene Notation','lecture/exercise · own notation'),own:true,l:[
  [0,'for j = 1 to m do rest[j] ← C','// alle Behälter leer'],[0,'cur ← 1','// nur Next Fit'],[0,'for i = 1 to n do'],[1,'K ← { j : rest[j] ≥ xᵢ }','// passt hinein'],[1,'wähle j nach Regel','// siehe unten'],[1,'lege xᵢ in Bⱼ'],[1,'rest[j] ← rest[j] − xᵢ']]},
 {id:'R',t:'REGEL (Gleichstand → kleinstes j)',src:L('Musterklausur A6','Musterklausur A6','sample exam A6'),own:true,l:[
  [0,'First Fit: kleinstes j ∈ K'],[0,'Best Fit:  j ∈ K mit minimalem rest[j] − xᵢ'],[0,'Worst Fit: j ∈ K mit maximalem rest[j]'],[0,'Next Fit:  while rest[cur] < xᵢ do cur ← cur + 1'],[0,'           j ← cur','// nie zurück']]}];

function bpRand(){const C=rnd(5,10);const n=rnd(5,7);const items=Array.from({length:n},()=>rnd(1,C-1));return {C,items,m:n};}

chapter(9,L('Дизайн алгоритмов','Algorithmusdesign','Algorithm design'),[
 {id:'binpacking',sec:'9.2+',title:'Bin Packing',ref:'nicht_abmelden.pdf, Aufgabe 6',
  facts:()=>['First / Next / Best / Worst Fit',tr('нижняя граница ⌈Σ/C⌉','untere Schranke ⌈Σ/C⌉','lower bound ⌈Σ/C⌉'),tr('NP-schwer → Greedy-Heuristik','NP-schwer → Greedy-Heuristik','NP-hard → greedy heuristics'),tr('Vorlesung/Übung (нет в Skript)','Vorlesung/Übung (nicht im Skript)','lecture/exercise (not in the notes)')],
  theory:()=>tr(`<p><b>Пример из жизни:</b> ты переезжаешь, вещи разного размера, коробки одинаковые (вместимость C). Вещи приходят по одной, разрезать нельзя. В какую коробку положить очередную вещь, чтобы коробок было как можно меньше?</p>
<p><b>Bin Packing:</b> элементы x₁…xₙ (0 &lt; xᵢ ≤ C) положить в Behälter вместимостью C, минимизировать число Behälter. Задача <b>NP-schwer</b> → используем быстрые <b>жадные эвристики</b> (каждый элемент сразу, без отмены):</p>
<ul><li><b>Next Fit (NF):</b> смотрим только <b>текущий</b> Behälter. Не влезает → следующий, назад <b>никогда</b>.</li>
<li><b>First Fit (FF):</b> первый Behälter по номеру (B1, B2, …), куда помещается.</li>
<li><b>Best Fit (BF):</b> Behälter, где после вставки остаётся <b>меньше всего</b> места (самый полный подходящий).</li>
<li><b>Worst Fit (WF):</b> Behälter с <b>наибольшим</b> свободным местом (самый пустой).</li></ul>
<p>В Aufgabe 6: все Behälter (и пустые) — кандидаты; Gleichstand → <b>наименьший номер</b>.</p>
<p><b>Нижняя граница:</b> OPT ≥ ⌈(x₁+…+xₙ)/C⌉ — в меньшее число Behälter просто не влезет общий объём. Если эвристика достигла этой границы → решение <b>оптимально</b> (так решается 6c).</p>
<p><b>Качество</b> (из Vorlesung): NF и WF ≤ 2·OPT, FF и BF ≤ 1,7·OPT. Laufzeit: NF Θ(n); FF/BF/WF наивно O(n·m).</p>
<p class="muted">Собственное дополнение: Bin Packing нет в Skript, тема из Vorlesung/Übung и Musterklausur (nicht_abmelden.pdf, A6). Pseudocode — своя запись.</p>`,
`<p><b>Alltagsbeispiel:</b> Umzug — Sachen unterschiedlicher Größe, gleiche Kartons (Kapazität C). Die Sachen kommen einzeln, zerteilen geht nicht. In welchen Karton kommt das nächste Teil, damit möglichst wenige Kartons gebraucht werden?</p>
<p><b>Bin Packing:</b> Elemente x₁…xₙ (0 &lt; xᵢ ≤ C) in Behälter der Kapazität C packen, Anzahl Behälter minimieren. Das Problem ist <b>NP-schwer</b> → schnelle <b>gierige Heuristiken</b> (jedes Element sofort, ohne Rückgängig):</p>
<ul><li><b>Next Fit (NF):</b> nur der <b>aktuelle</b> Behälter. Passt nicht → nächster, <b>nie</b> zurück.</li>
<li><b>First Fit (FF):</b> erster Behälter nach Nummer (B1, B2, …), in den es passt.</li>
<li><b>Best Fit (BF):</b> Behälter, in dem nach dem Einfügen <b>am wenigsten</b> Platz bleibt (der vollste passende).</li>
<li><b>Worst Fit (WF):</b> Behälter mit dem <b>meisten</b> freien Platz (der leerste).</li></ul>
<p>In Aufgabe 6: alle Behälter (auch leere) sind Kandidaten; Gleichstand → <b>kleinste Nummer</b>.</p>
<p><b>Untere Schranke:</b> OPT ≥ ⌈(x₁+…+xₙ)/C⌉ — in weniger Behälter passt das Gesamtvolumen nicht. Erreicht eine Heuristik diese Schranke → <b>optimal</b> (so löst man 6c).</p>
<p><b>Güte</b> (Vorlesung): NF und WF ≤ 2·OPT, FF und BF ≤ 1,7·OPT. Laufzeit: NF Θ(n); FF/BF/WF naiv O(n·m).</p>
<p class="muted">Eigene Ergänzung: Bin Packing steht nicht im Skript, Stoff aus Vorlesung/Übung und Musterklausur (nicht_abmelden.pdf, A6). Pseudocode in eigener Notation.</p>`,
`<p><b>Everyday example:</b> moving house — things of different sizes, identical boxes (capacity C). Things arrive one at a time and cannot be split. Which box gets the next thing so that as few boxes as possible are used?</p>
<p><b>Bin packing:</b> put items x₁…xₙ (0 &lt; xᵢ ≤ C) into bins of capacity C, minimizing the number of bins. The problem is <b>NP-hard</b> → fast <b>greedy heuristics</b> (each item at once, no undo):</p>
<ul><li><b>Next Fit (NF):</b> only the <b>current</b> bin. Doesn't fit → next bin, <b>never</b> back.</li>
<li><b>First Fit (FF):</b> the first bin by number (B1, B2, …) that fits.</li>
<li><b>Best Fit (BF):</b> the bin with the <b>least</b> space left after inserting (fullest that fits).</li>
<li><b>Worst Fit (WF):</b> the bin with the <b>most</b> free space (emptiest).</li></ul>
<p>In Aufgabe 6: all bins (empty ones too) are candidates; tie → <b>smallest number</b>.</p>
<p><b>Lower bound:</b> OPT ≥ ⌈(x₁+…+xₙ)/C⌉ — fewer bins cannot hold the total volume. If a heuristic reaches the bound → <b>optimal</b> (that is how 6c is solved).</p>
<p><b>Quality</b> (lecture): NF and WF ≤ 2·OPT, FF and BF ≤ 1.7·OPT. Running time: NF Θ(n); FF/BF/WF naively O(n·m).</p>
<p class="muted">Own addition: bin packing is not in the notes; it comes from the lecture/exercises and the sample exam (nicht_abmelden.pdf, A6). Pseudocode in own notation.</p>`),
  trainer:{blocks:BP_BLOCKS,
   inputs:[{id:'X',label:L('Элементы','Elemente','Items')},{id:'C',label:'C',short:true},{id:'m',label:L('Behälter m','Behälter m','Bins m'),short:true},
     {id:'alg',label:L('Алгоритм','Verfahren','Algorithm'),type:'select',options:BP_ALGS.map(a=>({v:a,l:BP_NAME[a]}))}],
   note:L('Как в Aufgabe 6: все Behälter (и пустые) — кандидаты, Gleichstand → наименьший номер, Next Fit начинает с B1 и не возвращается. В конце — ответ для Klausur по всем четырём алгоритмам. m пусто → m = n.',
     'Wie in Aufgabe 6: alle Behälter (auch leere) sind Kandidaten, Gleichstand → kleinste Nummer, Next Fit beginnt bei B1 und geht nie zurück. Am Ende: Klausur-Antwort für alle vier Verfahren. m leer → m = n.',
     'As in Aufgabe 6: all bins (empty ones too) are candidates, tie → smallest number, Next Fit starts at B1 and never goes back. At the end: exam answer for all four algorithms. m empty → m = n.'),
   presets:BP_ALGS.map(a=>({label:'A6 · '+BP_NAME[a],v:{X:'5, 2, 1, 4, 2, 5, 3',C:'6',m:'5',alg:a}})).concat([
     {label:L('NF хуже FF','NF schlechter als FF','NF worse than FF'),v:{X:'2, 5, 2, 5, 2, 5',C:'7',m:'6',alg:'NF'}},
     {label:L('BF ≠ FF','BF ≠ FF','BF ≠ FF'),v:{X:'4, 6, 3, 5, 2',C:'10',m:'5',alg:'BF'}}]),
   gen:genBP,stage:stageBP,
   logTitle:L('Таблица для Klausur: куда пошёл элемент и Rest всех Behälter','Klausur-Tabelle: gewählter Behälter und Rest aller Behälter','Exam table: chosen bin and free space of all bins'),
   logHead:S=>['#','x',tr('Behälter','Behälter','bin'),...Array.from({length:S[0].m},(_,k)=>'Rest '+bpB(k))]},
  quiz:[
   {q:L('Aufgabe 6a: First Fit для 5, 2, 1, 4, 2, 5, 3 (C = 6). Содержимое Behälter?','Aufgabe 6a: First Fit für 5, 2, 1, 4, 2, 5, 3 (C = 6). Behälterinhalte?','Aufgabe 6a: First Fit for 5, 2, 1, 4, 2, 5, 3 (C = 6). Bin contents?'),
    opts:['B1{5, 1} B2{2, 4} B3{2, 3} B4{5}','B1{5} B2{2, 1} B3{4, 2} B4{5} B5{3}','B1{5, 1} B2{2, 2} B3{4} B4{5} B5{3}'],ans:0,expl:L('1 → B1 (Rest 1), 4 → B2 (Rest 4), 2 → B3 (B1 = 0, B2 = 0), 5 → B4, 3 → B3 (Rest 4).','1 → B1 (Rest 1), 4 → B2 (Rest 4), 2 → B3 (B1 = 0, B2 = 0), 5 → B4, 3 → B3 (Rest 4).','1 → B1 (free 1), 4 → B2 (free 4), 2 → B3 (B1 = 0, B2 = 0), 5 → B4, 3 → B3 (free 4).')},
   {q:L('Aufgabe 6a: Next Fit для той же последовательности?','Aufgabe 6a: Next Fit für dieselbe Folge?','Aufgabe 6a: Next Fit for the same sequence?'),
    opts:['B1{5} B2{2, 1} B3{4, 2} B4{5} B5{3}','B1{5, 1} B2{2, 4} B3{2, 3} B4{5}','B1{5} B2{2, 1, 3} B3{4, 2} B4{5}'],ans:0,expl:L('После перехода к B3 (4 не влезает в B2, Rest 3) к B2 уже не возвращаемся — поэтому 3 идёт в B5.','Nach dem Wechsel zu B3 (4 passt nicht in B2, Rest 3) wird B2 nie wieder benutzt — deshalb landet 3 in B5.','After moving to B3 (4 does not fit B2, free 3), B2 is never used again — so 3 ends up in B5.')},
   {q:L('Aufgabe 6b: Worst Fit — куда идёт элемент 1 (третий элемент) и почему?','Aufgabe 6b: Worst Fit — wohin kommt das Element 1 (drittes Element) und warum?','Aufgabe 6b: Worst Fit — where does item 1 (third item) go and why?'),
    opts:[L('B3: Rest B1 = 1, B2 = 4, B3–B5 = 6 → максимум 6, Gleichstand → наименьший номер B3','B3: Rest B1 = 1, B2 = 4, B3–B5 = 6 → Maximum 6, Gleichstand → kleinste Nummer B3','B3: free B1 = 1, B2 = 4, B3–B5 = 6 → max 6, tie → smallest number B3'),L('B1: там меньше всего места','B1: dort ist am wenigsten Platz','B1: it has the least space'),L('B2: это текущий Behälter','B2: das ist der aktuelle Behälter','B2: it is the current bin')],ans:0},
   {q:L('Aufgabe 6b: Best Fit — куда идёт элемент 1?','Aufgabe 6b: Best Fit — wohin kommt das Element 1?','Aufgabe 6b: Best Fit — where does item 1 go?'),
    opts:[L('B1: Rest danach 1 − 1 = 0 — минимум','B1: Rest danach 1 − 1 = 0 — Minimum','B1: free afterwards 1 − 1 = 0 — minimum'),L('B2: Rest danach 3','B2: Rest danach 3','B2: free afterwards 3'),L('B3: пустой Behälter','B3: leerer Behälter','B3: empty bin')],ans:0,expl:L('Здесь Best Fit даёт то же, что First Fit: B1{5, 1} B2{2, 4} B3{2, 3} B4{5}.','Hier liefert Best Fit dasselbe wie First Fit: B1{5, 1} B2{2, 4} B3{2, 3} B4{5}.','Here Best Fit gives the same as First Fit: B1{5, 1} B2{2, 4} B3{2, 3} B4{5}.')},
   {q:L('Aufgabe 6c: оптимальное число Behälter для 5, 2, 1, 4, 2, 5, 3 (C = 6)?','Aufgabe 6c: optimale Anzahl Behälter für 5, 2, 1, 4, 2, 5, 3 (C = 6)?','Aufgabe 6c: optimal number of bins for 5, 2, 1, 4, 2, 5, 3 (C = 6)?'),opts:['4','3','5'],ans:0,
    expl:L('Σ = 22, ⌈22/6⌉ = 4 (в 3 Behälter влезает максимум 18 < 22). First Fit даёт 4 → OPT = 4.','Σ = 22, ⌈22/6⌉ = 4 (in 3 Behälter passen höchstens 18 < 22). First Fit erreicht 4 → OPT = 4.','Σ = 22, ⌈22/6⌉ = 4 (3 bins hold at most 18 < 22). First Fit reaches 4 → OPT = 4.')},
   {q:L('Какое правило выбирает самый ПОЛНЫЙ Behälter, куда элемент ещё помещается?','Welche Regel wählt den VOLLSTEN Behälter, in den das Element noch passt?','Which rule picks the FULLEST bin the item still fits into?'),opts:['Best Fit','Worst Fit','First Fit','Next Fit'],ans:0},
   {q:L('Чем Next Fit отличается от First Fit?','Was unterscheidet Next Fit von First Fit?','How does Next Fit differ from First Fit?'),opts:[L('NF смотрит только текущий Behälter и никогда не возвращается назад','NF schaut nur auf den aktuellen Behälter und geht nie zurück','NF only looks at the current bin and never goes back'),L('NF берёт самый пустой Behälter','NF nimmt den leersten Behälter','NF takes the emptiest bin'),L('Ничем','Gar nicht','Not at all')],ans:0},
   {gen:()=>{const P=bpRand();const a=BP_ALGS[rnd(0,3)];const R=bpRun(P.items,P.C,P.m,a);const lb=Math.ceil(P.items.reduce((x,y)=>x+y,0)/P.C);
     return {q:tr(`${BP_NAME[a]}, C = ${P.C}, элементы ${P.items.join(', ')}. Сколько Behälter будет занято?`,`${BP_NAME[a]}, C = ${P.C}, Elemente ${P.items.join(', ')}. Wie viele Behälter werden belegt?`,`${BP_NAME[a]}, C = ${P.C}, items ${P.items.join(', ')}. How many bins are used?`),...numOpts(R.used,lb),
       expl:`${bpBins(R.bins)} · ${tr('нижняя граница','untere Schranke','lower bound')} ⌈Σ/C⌉ = ${lb}`};}},
   {gen:()=>{const P=bpRand();const a=BP_ALGS[rnd(0,3)];const R=bpRun(P.items,P.C,P.m,a);const k=rnd(2,P.items.length-1);const s=R.steps[k];
     const opts=Array.from(new Set([s.j,...s.before.map((_,q)=>q).filter(q=>q<=Math.max(...R.steps.slice(0,k+1).map(t=>t.j))+1)])).sort((x,y)=>x-y).slice(0,5);
     if(!opts.includes(s.j))opts.push(s.j);
     return {q:tr(`${BP_NAME[a]}, C = ${P.C}, элементы ${P.items.join(', ')}. В какой Behälter попадёт ${k+1}-й элемент (x = ${s.x})?`,`${BP_NAME[a]}, C = ${P.C}, Elemente ${P.items.join(', ')}. In welchen Behälter kommt das ${k+1}. Element (x = ${s.x})?`,`${BP_NAME[a]}, C = ${P.C}, items ${P.items.join(', ')}. Which bin gets item ${k+1} (x = ${s.x})?`),
       opts:opts.map(bpB),ans:opts.indexOf(s.j),expl:bpWhy(a,s,P.C)};}}
  ]}
]);
/* direkt hinter Greedy einsortieren */
{const ch=APP.chapters.find(c=>c.no===9);const t=ch.topics.pop();ch.topics.splice(ch.topics.findIndex(x=>x.id==='greedy')+1,0,t);APP.order=APP.chapters.flatMap(c=>c.topics.map(x=>x.key));}
