/* AlgDat Skript-Trainer — Quickselect (Musterklausur nicht_abmelden.pdf, Aufgabe 8)
   Pseudocode unverändert aus der Aufgabe: Lomuto-PARTITION wie Skript Alg. 5.8, pivot = a[right],
   k = absoluter Index (ab 0) im sortierten Feld. Wird direkt nach Quicksort in Kapitel 5 einsortiert. */
'use strict';
const TXQ={
 c0:L(k=>`Начальное состояние. Вызов: <code>quickselect(a, 0, len(a) − 1, ${k})</code>. Ищем элемент, который стоял бы на индексе k = ${k} в <b>отсортированном</b> массиве (k-й самый маленький, считаем с 0).`,
      k=>`Ausgangszustand. Aufruf: <code>quickselect(a, 0, len(a) − 1, ${k})</code>. Gesucht ist das Element, das im <b>sortierten</b> Feld auf Index k = ${k} stünde (das k-kleinste, ab 0 gezählt).`,
      k=>`Initial state. Call: <code>quickselect(a, 0, len(a) − 1, ${k})</code>. We look for the element that would sit at index k = ${k} in the <b>sorted</b> array (k-th smallest, counting from 0).`),
 call:L((c,l,r,k)=>`<b>${c}. Aufruf: quickselect(a, ${l}, ${r}, ${k})</b>. Ищем только в Teilarray a[${l}..${r}]. Сначала partition.`,
        (c,l,r,k)=>`<b>${c}. Aufruf: quickselect(a, ${l}, ${r}, ${k})</b>. Gesucht wird nur im Teilarray a[${l}..${r}]. Zuerst partition.`,
        (c,l,r,k)=>`<b>Call ${c}: quickselect(a, ${l}, ${r}, ${k})</b>. We only search in subarray a[${l}..${r}]. First, partition.`),
 piv:L((r,p)=>`<b>pivot = a[right] = a[${r}] = ${p}</b> — всегда последний элемент Teilarray.`,(r,p)=>`<b>pivot = a[right] = a[${r}] = ${p}</b> — immer das letzte Element des Teilarrays.`,(r,p)=>`<b>pivot = a[right] = a[${r}] = ${p}</b> — always the last element of the subarray.`),
 iinit:L(i=>`<b>i = left − 1 = ${i}</b>. i — конец зоны «≤ pivot», пока она пустая.`,i=>`<b>i = left − 1 = ${i}</b>. i markiert das Ende des Bereichs „≤ pivot“, noch leer.`,i=>`<b>i = left − 1 = ${i}</b>. i marks the end of the "≤ pivot" zone, empty so far.`),
 cmpQ:L((j,v,p)=>`j = ${j}: a[${j}] = ${v} ≤ ${p}?`,(j,v,p)=>`j = ${j}: a[${j}] = ${v} ≤ ${p}?`,(j,v,p)=>`j = ${j}: a[${j}] = ${v} ≤ ${p}?`),
 yes:L((j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Да → i = ${i}, обмен a[${i}] ↔ a[${j}]. ${v} попадает в зону «≤ pivot».`,(j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Ja → i = ${i}, Tausch a[${i}] ↔ a[${j}]. ${v} kommt in den Bereich „≤ pivot“.`,(j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Yes → i = ${i}, swap a[${i}] ↔ a[${j}]. ${v} joins the "≤ pivot" zone.`),
 same:L((j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Да → i = ${i}. i = j — обмен с самим собой, ничего не меняется.`,(j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Ja → i = ${i}. i = j — Tausch mit sich selbst, nichts ändert sich.`,(j,v,p,i)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Yes → i = ${i}. i = j — swap with itself, nothing changes.`),
 no:L((j,v,p)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Нет → ничего не делаем, j идёт дальше.`,(j,v,p)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? Nein → nichts tun, j läuft weiter.`,(j,v,p)=>`j = ${j}: <b>a[${j}] = ${v} ≤ ${p}</b>? No → do nothing, j moves on.`),
 posQ:L((i,p)=>`Цикл закончен, i = ${i}. На какой индекс встанет pivot ${p}?`,(i,p)=>`Schleife fertig, i = ${i}. Auf welchen Index kommt der Pivot ${p}?`,(i,p)=>`Loop done, i = ${i}. Which index does pivot ${p} go to?`),
 place:L((q,r,p)=>`Цикл закончен. Pivot на место <b>i + 1 = ${q}</b>: a[${q}] ↔ a[${r}]. Слева всё ≤ ${p}, справа всё &gt; ${p}. partition возвращает <b>pos_pivot = ${q}</b>.`,(q,r,p)=>`Schleife fertig. Pivot auf Platz <b>i + 1 = ${q}</b>: a[${q}] ↔ a[${r}]. Links alles ≤ ${p}, rechts alles &gt; ${p}. partition gibt <b>pos_pivot = ${q}</b> zurück.`,(q,r,p)=>`Loop done. Pivot to <b>i + 1 = ${q}</b>: a[${q}] ↔ a[${r}]. Left all ≤ ${p}, right all &gt; ${p}. partition returns <b>pos_pivot = ${q}</b>.`),
 decQ:L((k,q)=>`k = ${k}, pos_pivot = ${q}. Куда дальше?`,(k,q)=>`k = ${k}, pos_pivot = ${q}. Wie geht es weiter?`,(k,q)=>`k = ${k}, pos_pivot = ${q}. Where next?`),
 oL:L('← links','← links','← left'),oF:L('gefunden ✓','gefunden ✓','found ✓'),oR:L('rechts →','rechts →','right →'),
 found:L((k,v)=>`<b>k = ${k} = pos_pivot</b> → готово! Ответ <b>a[${k}] = ${v}</b> — ${k+1}-е самое маленькое число.`,(k,v)=>`<b>k = ${k} = pos_pivot</b> → fertig! Ergebnis <b>a[${k}] = ${v}</b> — das ${k+1}.-kleinste Element.`,(k,v)=>`<b>k = ${k} = pos_pivot</b> → done! Result <b>a[${k}] = ${v}</b> — the ${k+1}. smallest element.`),
 left:L((k,q,l,nr)=>`<b>k = ${k} &lt; pos_pivot = ${q}</b> → только слева: <b>quickselect(a, ${l}, ${nr}, ${k})</b>. Правую часть больше не смотрим.`,(k,q,l,nr)=>`<b>k = ${k} &lt; pos_pivot = ${q}</b> → nur links weiter: <b>quickselect(a, ${l}, ${nr}, ${k})</b>. Die rechte Seite wird nie mehr angeschaut.`,(k,q,l,nr)=>`<b>k = ${k} &lt; pos_pivot = ${q}</b> → left only: <b>quickselect(a, ${l}, ${nr}, ${k})</b>. The right side is never looked at again.`),
 right:L((k,q,nl,r)=>`<b>k = ${k} &gt; pos_pivot = ${q}</b> → только справа: <b>quickselect(a, ${nl}, ${r}, ${k})</b>. Левую часть больше не смотрим.`,(k,q,nl,r)=>`<b>k = ${k} &gt; pos_pivot = ${q}</b> → nur rechts weiter: <b>quickselect(a, ${nl}, ${r}, ${k})</b>. Die linke Seite wird nie mehr angeschaut.`,(k,q,nl,r)=>`<b>k = ${k} &gt; pos_pivot = ${q}</b> → right only: <b>quickselect(a, ${nl}, ${r}, ${k})</b>. The left side is never looked at again.`),
 sum:L((v,k,s,pc,cmp)=>`Проверка: sorted = [${s}] → индекс ${k} = ${v} ✓. Итого: partition ${pc}×, Vergleiche ${cmp}.`,(v,k,s,pc,cmp)=>`Probe: sortiert = [${s}] → Index ${k} = ${v} ✓. Insgesamt: partition ${pc}×, Vergleiche ${cmp}.`,(v,k,s,pc,cmp)=>`Check: sorted = [${s}] → index ${k} = ${v} ✓. Total: partition ${pc}×, comparisons ${cmp}.`),
 wc:L((n,c)=>` <b>Worst Case:</b> Teilarray каждый раз меньше только на 1 → n = ${n} Aufrufe, (n−1)+…+1+0 = n(n−1)/2 = ${c} Vergleiche → <b>Θ(n²)</b>.`,(n,c)=>` <b>Worst Case:</b> Teilarray schrumpft jedes Mal nur um 1 → n = ${n} Aufrufe, (n−1)+…+1+0 = n(n−1)/2 = ${c} Vergleiche → <b>Θ(n²)</b>.`,(n,c)=>` <b>Worst case:</b> the subarray shrinks by only 1 each time → n = ${n} calls, (n−1)+…+1+0 = n(n−1)/2 = ${c} comparisons → <b>Θ(n²)</b>.`),
 bc:L(n=>` <b>Best Case:</b> pivot сразу попал на k → 1 Aufruf, n − 1 = ${n-1} Vergleiche → <b>Θ(n)</b>.`,n=>` <b>Best Case:</b> Pivot landet sofort auf k → 1 Aufruf, n − 1 = ${n-1} Vergleiche → <b>Θ(n)</b>.`,n=>` <b>Best case:</b> the pivot lands on k at once → 1 call, n − 1 = ${n-1} comparisons → <b>Θ(n)</b>.`),
 vCalls:L('Aufrufe partition','Aufrufe partition','partition calls'),vCmp:L('Vergleiche','Vergleiche','comparisons'),
 lgK:L('k — искомый индекс','k — gesuchter Index','k — target index'),lgOut:L('вне Teilarray','außerhalb Teilarray','outside subarray'),
 errK:L(n=>`k должно быть от 0 до ${n-1}.`,n=>`k muss zwischen 0 und ${n-1} liegen.`,n=>`k must be between 0 and ${n-1}.`)
};
const tq=(k,...a)=>{const v=tx(TXQ[k]);return typeof TXQ[k][lang]==='function'?TXQ[k][lang](...a):v;};

function genQSel(v){
  const A=parseInts(v.A,{min:1,max:12,lo:-99,hi:99});const n=A.length;
  const k=Number(String(v.k).trim());
  if(String(v.k).trim()===''||!Number.isInteger(k)||k<0||k>=n)throw tq('errK',n);
  const a=A.slice(),S=[],fixed=new Set();let left=0,right=n-1,call=0,cmp=0,ctx={};
  const mk=o=>{const marks={},ptrs={};const add=(x,c)=>{marks[x]=(marks[x]?marks[x]+' ':'')+c;};const ap=(x,t)=>{(ptrs[x]=ptrs[x]||[]).push(t);};
    for(let x=0;x<n;x++){if(fixed.has(x))add(x,'final');else if(x<left||x>right)add(x,'dim');}
    if(ctx.part){const{i,j}=ctx;if(i!=null)for(let x=left;x<=i;x++)add(x,'le');if(j!=null)for(let x=i+1;x<j;x++)add(x,'gt');add(right,'pivot');if(j!=null)add(j,'cur');
      if(i!=null&&i>=-1)ap(i,'i');if(j!=null)ap(j,'j');}
    if(o.q!=null)ap(o.q,'q');
    if(o.ans!=null){marks[o.ans]='pivot';}
    for(const[x,c]of Object.entries(o.hl||{}))add(x,c);
    ap(k,'k');
    const V={left,right,k};if(ctx.p!=null)V.pivot=ctx.p;if(ctx.part&&ctx.i!=null)V.i=ctx.i;if(ctx.part&&ctx.j!=null)V.j=ctx.j;V[tx(TXQ.vCalls)]=call;V[tx(TXQ.vCmp)]=cmp;
    S.push({arr:a.slice(),marks,ptrs,line:o.line,msg:o.msg,quiz:o.quiz,vars:V,stack:o.stack||[],log:o.log||null});};
  mk({line:null,msg:tq('c0',k)});
  let res;
  while(true){
    call++;ctx={};const fr=[`quickselect(a, ${left}, ${right}, ${k})`];
    mk({line:['Q',[1,2]],msg:tq('call',call,left,right,k),stack:fr});
    const p=a[right];ctx={part:true,p,i:null,j:null};const st2=fr.concat([`partition(a, ${left}, ${right})`]);
    mk({line:['P',2],msg:tq('piv',right,p),stack:st2});
    ctx.i=left-1;mk({line:['P',3],msg:tq('iinit',ctx.i),stack:st2});
    for(let j=left;j<right;j++){
      ctx.j=j;cmp++;const val=a[j],le=val<=p;
      const quiz={q:tq('cmpQ',j,val,p),opts:[UI.yes,UI.no],ans:le?0:1};
      if(le){ctx.i++;const i=ctx.i;if(i!==j){[a[i],a[j]]=[a[j],a[i]];mk({line:['P',[4,5,6,7]],quiz,hl:{[i]:'swapped',[j]:'swapped'},msg:tq('yes',j,val,p,i),stack:st2});}
        else mk({line:['P',[4,5,6,7]],quiz,msg:tq('same',j,val,p,i),stack:st2});}
      else mk({line:['P',[4,5]],quiz,msg:tq('no',j,val,p),stack:st2});
    }
    const q=ctx.i+1;const no=numOpts(q,left,right);
    const quiz={q:tq('posQ',ctx.i,p),opts:no.opts,ans:no.ans};
    [a[q],a[right]]=[a[right],a[q]];ctx={p};fixed.add(q);
    const nx=k===q?'F':k<q?'L':'R';
    const nxt=nx==='F'?`${tx(TXQ.oF)} → ${a[q]}`:nx==='L'?`links a[${left}..${q-1}]`:`rechts a[${q+1}..${right}]`;
    mk({line:['P',[8,9]],quiz,q,hl:{[q]:'pivot'},msg:tq('place',q,right,p),stack:st2,
      log:{cells:[call,left,right,p,q,fmtArr(a),nxt]}});
    const dq={q:tq('decQ',k,q),opts:[TXQ.oL,TXQ.oF,TXQ.oR],ans:nx==='L'?0:nx==='F'?1:2};
    if(nx==='F'){res=a[k];mk({line:['Q',[3,4]],quiz:dq,ans:k,msg:tq('found',k,res)+'<br>'+tq('sum',res,k,A.slice().sort((x,y)=>x-y).join(', '),call,cmp)+(call===n&&n>2?tq('wc',n,n*(n-1)/2):'')+(call===1&&n>1?tq('bc',n):''),stack:fr});break;}
    if(nx==='L'){mk({line:['Q',[5,6]],quiz:dq,q,msg:tq('left',k,q,left,q-1),stack:fr});right=q-1;}
    else{mk({line:['Q',[7,8]],quiz:dq,q,msg:tq('right',k,q,q+1,right),stack:fr});left=q+1;}
  }
  return S;
}

const QSEL_BLOCKS=[
 {id:'P',t:'PARTITION(a, left, right)',src:L('nicht_abmelden A8 · как Alg. 5.8','nicht_abmelden A8 · wie Alg. 5.8','nicht_abmelden A8 · like Alg. 5.8'),l:[[0,'def partition(a, left, right):'],[1,'pivot = a[right]'],[1,'i = left - 1'],[1,'for j in range(left, right):'],[2,'if a[j] <= pivot:'],[3,'i = i + 1'],[3,'a[i], a[j] = a[j], a[i]'],[1,'a[i+1], a[right] = a[right], a[i+1]'],[1,'return i+1']]},
 {id:'Q',t:'QUICKSELECT(a, left, right, k)',src:'nicht_abmelden A8',l:[[0,'def quickselect(a, left, right, k):'],[1,'pos_pivot = partition(a, left, right)'],[1,'if k == pos_pivot:'],[2,'return a[k]'],[1,'elif k < pos_pivot:'],[2,'return quickselect(a, left, pos_pivot-1, k)'],[1,'else:'],[2,'return quickselect(a, pos_pivot+1, right, k)']]}];

function qselSim(A0,k){const a=A0.slice();let l=0,r=a.length-1,calls=0,first=null;
  while(true){calls++;const x=a[r];let i=l-1;for(let j=l;j<r;j++)if(a[j]<=x){i++;[a[i],a[j]]=[a[j],a[i]];}const q=i+1;[a[q],a[r]]=[a[r],a[q]];if(first==null)first=q;
    if(k===q)return {v:a[k],calls,first};if(k<q)r=q-1;else l=q+1;}}

chapter(5,L('Сортировка','Sortieren','Sorting'),[
 {id:'quickselect',sec:'5.2+',title:'Quickselect',ref:'nicht_abmelden.pdf, Aufgabe 8',
  facts:()=>[tr('k-й самый маленький (k с 0)','k-kleinstes Element (k ab 0)','k-th smallest (k from 0)'),'Average <b>Θ(n)</b>','Worst-Case <b>Θ(n²)</b>','Best-Case <b>Θ(n)</b>',tr('Musterklausur A8 (нет в Skript)','Musterklausur A8 (nicht im Skript)','sample exam A8 (not in the notes)')],
  theory:()=>tr(`<p><b>Задача:</b> найти элемент, который стоял бы на индексе k в отсортированном массиве (k = 0 → минимум, k = n − 1 → максимум, k ≈ n/2 → медиана), <b>не сортируя всё</b>. Как в очереди: «кто стоит 3-м по росту?» — не надо выстраивать всех.</p><p><b>Идея:</b> тот же PARTITION, что в Quicksort (pivot = a[right]). После него pivot стоит <b>точно на своём месте</b> pos_pivot. Если k = pos_pivot — готово. Если k меньше — ищем только слева, иначе только справа. Quicksort рекурсирует в обе стороны, Quickselect — только в одну.</p><ul><li><b>Worst Case Θ(n²):</b> pivot всегда минимум/максимум, например <b>уже отсортированный</b> массив и k = 0. Тогда n Aufrufe partition и (n−1)+…+0 = n(n−1)/2 Vergleiche.</li><li><b>Best Case Θ(n):</b> pivot сразу попадает на k (например, k = n − 1 при максимуме в конце) → 1 Aufruf, n − 1 Vergleiche.</li><li><b>Average Θ(n):</b> n + n/2 + n/4 + … ≤ 2n.</li><li>Начальный вызов для максимума: <code>quickselect(a, 0, len(a) − 1, len(a) − 1)</code>.</li></ul>`,
   `<p><b>Problem:</b> das Element finden, das im sortierten Feld auf Index k stünde (k = 0 → Minimum, k = n − 1 → Maximum, k ≈ n/2 → Median), <b>ohne alles zu sortieren</b>.</p><p><b>Idee:</b> dieselbe PARTITION wie bei Quicksort (pivot = a[right]). Danach steht der Pivot <b>genau an seinem Endplatz</b> pos_pivot. Ist k = pos_pivot, fertig. Ist k kleiner, nur links weitersuchen, sonst nur rechts. Quicksort rekursiert auf beiden Seiten, Quickselect nur auf einer.</p><ul><li><b>Worst Case Θ(n²):</b> Pivot immer Minimum/Maximum, z. B. <b>schon sortiertes</b> Feld und k = 0. Dann n Aufrufe von partition und (n−1)+…+0 = n(n−1)/2 Vergleiche.</li><li><b>Best Case Θ(n):</b> Pivot landet sofort auf k (z. B. k = n − 1 und das Maximum steht hinten) → 1 Aufruf, n − 1 Vergleiche.</li><li><b>Average Θ(n):</b> n + n/2 + n/4 + … ≤ 2n.</li><li>Initialer Aufruf für das Maximum: <code>quickselect(a, 0, len(a) − 1, len(a) − 1)</code>.</li></ul>`,
   `<p><b>Problem:</b> find the element that would sit at index k in the sorted array (k = 0 → minimum, k = n − 1 → maximum, k ≈ n/2 → median) <b>without sorting everything</b>.</p><p><b>Idea:</b> the same PARTITION as quicksort (pivot = a[right]). Afterwards the pivot is <b>exactly in its final place</b> pos_pivot. If k = pos_pivot, done. If k is smaller, search only left, otherwise only right. Quicksort recurses on both sides, quickselect on one.</p><ul><li><b>Worst case Θ(n²):</b> pivot always min/max, e.g. an <b>already sorted</b> array with k = 0: n partition calls and n(n−1)/2 comparisons.</li><li><b>Best case Θ(n):</b> the pivot lands on k at once → 1 call, n − 1 comparisons.</li><li><b>Average Θ(n):</b> n + n/2 + n/4 + … ≤ 2n.</li><li>Initial call for the maximum: <code>quickselect(a, 0, len(a) − 1, len(a) − 1)</code>.</li></ul>`),
  trainer:{blocks:QSEL_BLOCKS,inputs:[{id:'A',label:L('Массив a','Feld a','Array a')},{id:'k',label:'k',short:true}],
   note:L('Pseudocode из Aufgabe 8 без изменений. range(left, right) не включает right.','Pseudocode aus Aufgabe 8, unverändert. range(left, right) schließt right aus.','Pseudocode from Aufgabe 8, unchanged. range(left, right) excludes right.'),
   presets:[{label:'Aufgabe 8c',v:{A:'4, 1, 3, 2, 5',k:'1'}},{label:'Aufgabe 8f',v:{A:'3, 5, 4, 7, 9, 1, 8, 0, 2, 6',k:'3'}},{label:L('Worst Case: sorted, k = 0','Worst Case: sortiert, k = 0','Worst case: sorted, k = 0'),v:{A:'1, 2, 3, 4, 5, 6, 7, 8',k:'0'}},{label:L('Best Case: 1 Aufruf','Best Case: 1 Aufruf','Best case: 1 call'),v:{A:'6, 2, 9, 1, 7, 4',k:'2'}},{label:L('Максимум (k = n − 1)','Maximum (k = n − 1)','Maximum (k = n − 1)'),v:{A:'7, 3, 9, 2, 5, 8',k:'5'}}],
   gen:genQSel,
   stage:s=>`${legend([['le',L('≤ pivot (зона i)','≤ pivot (Bereich bis i)','≤ pivot (up to i)')],['gt',L('&gt; pivot','&gt; pivot','&gt; pivot')],['pivot',L('pivot / ответ','Pivot / Ergebnis','pivot / result')],['cmp',L('j — текущий','j — aktuell','j — current')],['final',L('на своём месте','am Endplatz','in final place')],['dim',TXQ.lgOut]])}<div class="scroll">${cells(s.arr,{marks:s.marks,ptrs:s.ptrs,ghost:true})}</div>`,
   logTitle:L('Klausur-Tabelle (как в Aufgabe 8f)','Klausur-Tabelle (wie in Aufgabe 8f)','Exam table (as in Aufgabe 8f)'),
   logHead:()=>[tr('Aufruf','Aufruf','Call'),'left','right',tr('Pivotwert','Pivotwert','pivot'),'pos_pivot',tr('Array nach partition','Array nach partition','array after partition'),tr('дальше','weiter mit','next')]},
  quiz:[
   {q:L('Aufgabe 8a: какую задачу решает Quickselect?','Aufgabe 8a: Welches Problem löst Quickselect?','Aufgabe 8a: which problem does quickselect solve?'),opts:[L('Находит элемент, который стоял бы на индексе k в отсортированном массиве (k-й самый маленький, с 0)','Findet das Element, das im sortierten Feld auf Index k stünde (k-kleinstes, ab 0)','Finds the element that would be at index k in the sorted array (k-th smallest, from 0)'),L('Сортирует массив','Sortiert das Feld','Sorts the array'),L('Возвращает индекс элемента k в исходном массиве','Gibt den Index des Werts k im Originalfeld zurück','Returns the index of value k in the original array')],ans:0},
   {q:L('Aufgabe 8b: начальный вызов, чтобы найти максимум?','Aufgabe 8b: Initialer Aufruf, um das Maximum zu finden?','Aufgabe 8b: initial call to find the maximum?'),opts:['quickselect(a, 0, len(a) − 1, len(a) − 1)','quickselect(a, 0, len(a), len(a))','quickselect(a, 0, len(a) − 1, 0)'],ans:0,expl:L('right — последний индекс (len(a) − 1), а максимум в отсортированном массиве стоит на индексе len(a) − 1.','right ist der letzte Index (len(a) − 1), und das Maximum steht sortiert auf Index len(a) − 1.','right is the last index (len(a) − 1), and the maximum sits at index len(a) − 1 when sorted.')},
   {q:L('Aufgabe 8d: Worst Case — сколько раз максимум вызывается partition и какая Laufzeit?','Aufgabe 8d: Worst Case — wie oft höchstens partition und welche Laufzeit?','Aufgabe 8d: worst case — at most how many partition calls, which running time?'),opts:[L('n раз, Θ(n²) — например, sorted и k = 0','n-mal, Θ(n²) — z. B. sortiert und k = 0','n times, Θ(n²) — e.g. sorted and k = 0'),L('lg n раз, Θ(n lg n)','lg n-mal, Θ(n lg n)','lg n times, Θ(n lg n)'),L('1 раз, Θ(n)','1-mal, Θ(n)','once, Θ(n)')],ans:0,expl:L('Pivot = a[right] всегда максимум → Teilarray уменьшается на 1. Vergleiche (n−1)+(n−2)+…+0 = n(n−1)/2.','Pivot = a[right] ist immer das Maximum → Teilarray schrumpft um 1. Vergleiche (n−1)+(n−2)+…+0 = n(n−1)/2.','Pivot = a[right] is always the maximum → subarray shrinks by 1. Comparisons n(n−1)/2.')},
   {q:L('Aufgabe 8e: Best Case с одним вызовом partition — Laufzeit?','Aufgabe 8e: Best Case mit genau einem partition-Aufruf — Laufzeit?','Aufgabe 8e: best case with exactly one partition call — running time?'),opts:['Θ(n)','Θ(1)','Θ(lg n)'],ans:0,expl:L('Один partition по всему массиву делает n − 1 сравнений; pivot сразу попал на k.','Ein partition über das ganze Feld macht n − 1 Vergleiche; der Pivot landet sofort auf k.','One partition over the whole array does n − 1 comparisons; the pivot lands on k at once.')},
   {gen:()=>{const A=distinctArr(rnd(5,7),1,30);const k=rnd(0,A.length-1);const R=qselSim(A,k);const s=A.slice().sort((x,y)=>x-y);
     const wr=[s[Math.min(k+1,s.length-1)],s[Math.max(k-1,0)],A[k]].filter(x=>x!==R.v);
     return mc(tr(`quickselect(a, 0, ${A.length-1}, ${k}) для a = [${A}]. Что вернётся?`,`quickselect(a, 0, ${A.length-1}, ${k}) für a = [${A}]. Was wird zurückgegeben?`,`quickselect(a, 0, ${A.length-1}, ${k}) for a = [${A}]. What is returned?`),String(R.v),wr.map(String).slice(0,2),tr(`Отсортировано: [${s}] → индекс ${k} = ${R.v}. (partition: ${R.calls}×)`,`Sortiert: [${s}] → Index ${k} = ${R.v}. (partition: ${R.calls}×)`,`Sorted: [${s}] → index ${k} = ${R.v}. (partition: ${R.calls}×)`));}},
   {gen:()=>{const A=distinctArr(rnd(6,8),1,30);const k=rnd(0,A.length-1);const R=qselSim(A,k);
     return {q:tr(`a = [${A}], k = ${k}. Сколько раз вызывается partition?`,`a = [${A}], k = ${k}. Wie oft wird partition aufgerufen?`,`a = [${A}], k = ${k}. How many times is partition called?`),...numOpts(R.calls,1,A.length),expl:tr(`Первый pos_pivot = ${R.first}. Проиграй в тренажёре.`,`Erster pos_pivot = ${R.first}. Im Trainer nachspielen.`,`First pos_pivot = ${R.first}. Replay it in the trainer.`)};}}
  ]}
]);
/* direkt hinter Quicksort einsortieren */
{const ch=APP.chapters.find(c=>c.no===5);const t=ch.topics.pop();ch.topics.splice(ch.topics.findIndex(x=>x.id==='quicksort')+1,0,t);APP.order=APP.chapters.flatMap(c=>c.topics.map(x=>x.key));}
