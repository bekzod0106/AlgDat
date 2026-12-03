/* Kapitel 5: Sortieren — Generatoren aus dem Sortier-Trainer übernommen */
'use strict';
const TX5={
 subtitle:{ru:'Пошаговые сортировки по Pseudocode из AlgDat-Skript (Kapitel 5)',de:'Sortierverfahren Schritt für Schritt nach dem Pseudocode aus dem AlgDat-Skript (Kapitel 5)',en:'Sorting algorithms step by step, following the pseudocode from the AlgDat lecture notes (chapter 5)'},
 arrLabel:{ru:'Массив A',de:'Feld A',en:'Array A'},
 apply:{ru:'Применить',de:'Übernehmen',en:'Apply'},
 example:{ru:'Пример из Skript',de:'Beispiel aus dem Skript',en:'Example from notes'},
 random:{ru:'Случайный',de:'Zufällig',en:'Random'},
 prev:{ru:'◀ Назад',de:'◀ Zurück',en:'◀ Back'},
 next:{ru:'Дальше ▶',de:'Weiter ▶',en:'Next ▶'},
 play:{ru:'▶ Авто',de:'▶ Auto',en:'▶ Auto'},
 pause:{ru:'⏸ Пауза',de:'⏸ Pause',en:'⏸ Pause'},
 whatHappens:{ru:'Что происходит',de:'Was passiert',en:'What happens'},
 hCode:{ru:'Pseudocode (Skript)',de:'Pseudocode (Skript)',en:'Pseudocode (lecture notes)'},
 hVars:{ru:'Переменные',de:'Variablen',en:'Variables'},
 hStack:{ru:'Aufrufstapel (рекурсия)',de:'Aufrufstapel (Rekursion)',en:'Call stack (recursion)'},
 hLog:{ru:'Verlauf — так записывают в Klausur',de:'Verlauf — so schreibt man es in der Klausur',en:'Trace — how you write it in the exam'},
 keysHelp:{ru:'Клавиши: <span class="kbd">→</span> дальше, <span class="kbd">←</span> назад, <span class="kbd">Пробел</span> авто. В режиме <b>Übungsmodus</b> перед важными шагами нужно сначала угадать, что произойдёт.',
   de:'Tasten: <span class="kbd">→</span> weiter, <span class="kbd">←</span> zurück, <span class="kbd">Leertaste</span> Auto. Im <b>Übungsmodus</b> musst du vor wichtigen Schritten erst vorhersagen, was passiert.',
   en:'Keys: <span class="kbd">→</span> next, <span class="kbd">←</span> back, <span class="kbd">Space</span> auto. In <b>Übungsmodus</b> (practice mode) you predict what happens before key steps are shown.'},
 stepNo:{ru:(i,n)=>`Шаг ${i} / ${n}`,de:(i,n)=>`Schritt ${i} / ${n}`,en:(i,n)=>`Step ${i} / ${n}`},
 score:{ru:(o,t)=>`Верно: ${o} / ${t}`,de:(o,t)=>`Richtig: ${o} / ${t}`,en:(o,t)=>`Correct: ${o} / ${t}`},
 stackEmpty:{ru:'пусто',de:'leer',en:'empty'},
 logEmpty:{ru:'Пока пусто.',de:'Noch leer.',en:'Empty so far.'},
 quizHead:{ru:'Übung — угадай следующий шаг',de:'Übung — sag den nächsten Schritt voraus',en:'Practice — predict the next step'},
 right:{ru:'Верно!',de:'Richtig!',en:'Correct!'},
 wrong:{ru:a=>'Неверно. Правильный ответ: '+a,de:a=>'Falsch. Richtig ist: '+a,en:a=>'Wrong. The right answer: '+a},
 reveal:{ru:'Показать шаг ▶',de:'Schritt zeigen ▶',en:'Show step ▶'},
 eEmpty:{ru:'Введи числа через запятую или пробел.',de:'Gib Zahlen ein, getrennt durch Komma oder Leerzeichen.',en:'Enter numbers separated by commas or spaces.'},
 eInt:{ru:'Только целые числа, например: 5, 3, 8, 1',de:'Nur ganze Zahlen, z. B.: 5, 3, 8, 1',en:'Whole numbers only, e.g. 5, 3, 8, 1'},
 eMin2:{ru:'Нужно минимум 2 числа.',de:'Mindestens 2 Zahlen.',en:'At least 2 numbers.'},
 eMax:{ru:(n,m)=>`Для ${n} максимум ${m} чисел (чтобы всё помещалось на экране).`,de:(n,m)=>`Für ${n} höchstens ${m} Zahlen (damit alles auf den Bildschirm passt).`,en:(n,m)=>`${n} takes at most ${m} numbers (so everything fits on screen).`},
 eRange0:{ru:(n,m)=>`Для ${n} нужны числа от 0 до ${m}.`,de:(n,m)=>`${n} braucht Zahlen von 0 bis ${m}.`,en:(n,m)=>`${n} needs numbers from 0 to ${m}.`},
 eRange:{ru:(a,b)=>`Числа от ${a} до ${b}.`,de:(a,b)=>`Zahlen von ${a} bis ${b}.`,en:(a,b)=>`Numbers from ${a} to ${b}.`},
 vPass:{ru:'Durchlauf',de:'Durchlauf',en:'pass'},
 logIn:{ru:'Eingabe',de:'Eingabe',en:'Input'},
 /* legends */
 lgLe:{ru:'≤ x (зона i)',de:'≤ x (Bereich bis i)',en:'≤ x (up to i)'},
 lgGt:{ru:'&gt; x',de:'&gt; x',en:'&gt; x'},
 lgPiv:{ru:'Pivot x',de:'Pivot x',en:'pivot x'},
 lgJ:{ru:'j — текущий',de:'j — aktuell',en:'j — current'},
 lgFin:{ru:'на своём месте',de:'an endgültiger Stelle',en:'in final place'},
 lgSw:{ru:'только что обмен',de:'gerade getauscht',en:'just swapped'},
 lgCmp:{ru:'сравниваем',de:'Vergleich',en:'comparing'},
 lgSw2:{ru:'обмен',de:'Tausch',en:'swap'},
 lgFin2:{ru:'точно на месте',de:'sicher an richtiger Stelle',en:'surely in place'},
 lgHeapI:{ru:'i / дети l, r',de:'i / Kinder l, r',en:'i / children l, r'},
 lgOut:{ru:'вне Heap (отсортировано)',de:'nicht mehr im Heap (sortiert)',en:'outside heap (sorted)'},
 lgCall:{ru:'текущий вызов',de:'aktueller Aufruf',en:'current call'},
 lgRet:{ru:'отсортировано (return)',de:'sortiert (return)',en:'sorted (return)'},
 heapNote:{ru:h=>`Heapsize h = ${h}. Пунктир — элементы уже не в Heap.`,de:h=>`Heapsize h = ${h}. Gestrichelt: gehört nicht mehr zum Heap.`,en:h=>`Heap size h = ${h}. Dashed: no longer part of the heap.`},
 countNote:{ru:k=>`k = ${k}. Индексы C — это сами ключи 0..k.`,de:k=>`k = ${k}. Die Indizes von C sind die Schlüssel 0..k.`,en:k=>`k = ${k}. The indices of C are the keys 0..k.`},
 radixNote:{ru:'Жирные цифры — уже отсортированные Stellen, подчёркнутая — текущая.',de:'Fett: bereits sortierte Stellen. Unterstrichen: aktuelle Stelle.',en:'Bold digits: positions already sorted. Underlined: current position.'},
 empty:{ru:'() пусто',de:'() leer',en:'() empty'},
 colIn:{ru:'Eingabe',de:'Eingabe',en:'Input'},
 colAfter:{ru:i=>`nach ${i}. Stelle`,de:i=>`nach ${i}. Stelle`,en:i=>`after digit ${i}`},
 /* ---- Bubblesort ---- */
 b0:{ru:'Начальное состояние. BUBBLESORT много раз проходит по массиву слева направо и меняет <b>соседние</b> элементы, если они стоят в неправильном порядке. Повторяет, пока за целый проход не было ни одного обмена.',
     de:'Ausgangszustand. BUBBLESORT läuft wiederholt von links nach rechts durch das Feld und vertauscht <b>benachbarte</b> Elemente, die falsch herum stehen. Das wiederholt sich, bis ein ganzer Durchlauf ohne Tausch bleibt.',
     en:'Initial state. BUBBLESORT walks through the array from left to right again and again and swaps <b>neighbouring</b> elements that are in the wrong order. It repeats until a whole pass makes no swap.'},
 bPass:{ru:p=>`<b>Проход ${p}</b>: <code>swapped ← false</code>.`,de:p=>`<b>Durchlauf ${p}</b>: <code>swapped ← false</code>.`,en:p=>`<b>Pass ${p}</b>: <code>swapped ← false</code>.`},
 bCmp:{ru:(i,a,b)=>`i = ${i}: сравниваем A[${i}] = <b>${a}</b> и A[${i+1}] = <b>${b}</b>. Верно ли A[i] &gt; A[i+1]?`,de:(i,a,b)=>`i = ${i}: Vergleiche A[${i}] = <b>${a}</b> und A[${i+1}] = <b>${b}</b>. Gilt A[i] &gt; A[i+1]?`,en:(i,a,b)=>`i = ${i}: compare A[${i}] = <b>${a}</b> and A[${i+1}] = <b>${b}</b>. Is A[i] &gt; A[i+1]?`},
 bQ:{ru:(i,a,b)=>`A[${i}] = ${a} > A[${i+1}] = ${b}? Что будет?`,de:(i,a,b)=>`A[${i}] = ${a} > A[${i+1}] = ${b}? Was passiert?`,en:(i,a,b)=>`A[${i}] = ${a} > A[${i+1}] = ${b}? What happens?`},
 oSwap:{ru:'Tausch (обмен)',de:'Tausch',en:'Swap'},
 oNoSwap:{ru:'Без обмена',de:'Kein Tausch',en:'No swap'},
 bSwap:{ru:(a,b)=>`${a} &gt; ${b} → меняем местами. <code>swapped ← true</code>. Большой элемент «всплывает» дальше вправо.`,de:(a,b)=>`${a} &gt; ${b} → tauschen. <code>swapped ← true</code>. Das große Element „blubbert“ weiter nach rechts.`,en:(a,b)=>`${a} &gt; ${b} → swap them. <code>swapped ← true</code>. The large element "bubbles" further right.`},
 bNo:{ru:(a,b)=>`${a} ≤ ${b} → порядок правильный, ничего не меняем.`,de:(a,b)=>`${a} ≤ ${b} → Reihenfolge stimmt, kein Tausch.`,en:(a,b)=>`${a} ≤ ${b} → order is fine, nothing changes.`},
 bEndQ:{ru:p=>`Конец прохода ${p}. Будет ли ещё один проход?`,de:p=>`Ende von Durchlauf ${p}. Gibt es noch einen Durchlauf?`,en:p=>`End of pass ${p}. Will there be another pass?`},
 oMore:{ru:'Да: swapped = true',de:'Ja: swapped = true',en:'Yes: swapped = true'},
 oStop:{ru:'Нет: swapped = false → Ende',de:'Nein: swapped = false → Ende',en:'No: swapped = false → done'},
 bEndYes:{ru:p=>`Проход ${p} закончен, <code>swapped = true</code> → <code>until not swapped</code> не выполнено, нужен ещё проход. Заметь: после прохода ${p} последние ${p} элемент(а) уже на своих местах (тёмные).`,
   de:p=>`Durchlauf ${p} fertig, <code>swapped = true</code> → <code>until not swapped</code> ist nicht erfüllt, also noch ein Durchlauf. Beachte: nach Durchlauf ${p} stehen die letzten ${p} Elemente sicher richtig (dunkel).`,
   en:p=>`Pass ${p} done, <code>swapped = true</code> → <code>until not swapped</code> is not met, so another pass. Note: after pass ${p} the last ${p} element(s) are surely in place (dark).`},
 bEndNo:{ru:p=>`Проход ${p} закончен без единого обмена: <code>swapped = false</code> → цикл <code>repeat … until not swapped</code> завершается.`,de:p=>`Durchlauf ${p} ohne einen einzigen Tausch: <code>swapped = false</code> → die Schleife <code>repeat … until not swapped</code> endet.`,en:p=>`Pass ${p} made no swap: <code>swapped = false</code> → the <code>repeat … until not swapped</code> loop ends.`},
 logPass:{ru:p=>`nach Durchlauf ${p}`,de:p=>`nach Durchlauf ${p}`,en:p=>`after pass ${p}`},
 bDone:{ru:p=>`<b>Fertig.</b> Массив отсортирован за ${p} проход(а). Последний проход нужен только чтобы убедиться, что обменов больше нет.`,de:p=>`<b>Fertig.</b> Sortiert nach ${p} Durchläufen. Der letzte Durchlauf bestätigt nur, dass kein Tausch mehr nötig ist.`,en:p=>`<b>Done.</b> Sorted after ${p} passes. The last pass only confirms that no swap is needed any more.`},
 /* ---- Mergesort ---- */
 m0:{ru:'Начальное состояние. Mergesort: <b>Teile</b> — делим массив пополам, <b>Herrsche</b> — рекурсивно сортируем половины, <b>Kombiniere</b> — сливаем (MERGE) две отсортированные половины.',de:'Ausgangszustand. Mergesort: <b>Teile</b> das Feld in zwei Hälften, <b>Herrsche</b> — sortiere die Hälften rekursiv, <b>Kombiniere</b> — füge die zwei sortierten Hälften mit MERGE zusammen.',en:'Initial state. Mergesort: <b>divide</b> the array into halves, <b>conquer</b> by sorting the halves recursively, <b>combine</b> the two sorted halves with MERGE.'},
 mRes0:{ru:'<code>result ← ()</code> — начинаем с пустого списка.',de:'<code>result ← ()</code> — wir starten mit einer leeren Liste.',en:'<code>result ← ()</code> — start with an empty list.'},
 mCmp:{ru:(a,b)=>`Оба списка не пусты. Сравниваем первые элементы: left[0] = <b>${a}</b>, right[0] = <b>${b}</b>.`,de:(a,b)=>`Beide Listen sind nicht leer. Vergleiche die ersten Elemente: left[0] = <b>${a}</b>, right[0] = <b>${b}</b>.`,en:(a,b)=>`Both lists are non-empty. Compare the first elements: left[0] = <b>${a}</b>, right[0] = <b>${b}</b>.`},
 mQ:{ru:(a,b)=>`left[0] = ${a}, right[0] = ${b}. Какой элемент добавится в result?`,de:(a,b)=>`left[0] = ${a}, right[0] = ${b}. Welches Element kommt in result?`,en:(a,b)=>`left[0] = ${a}, right[0] = ${b}. Which element goes into result?`},
 mTakeL:{ru:(v,b,eq)=>`${v} ≤ ${b} → берём <b>${v}</b> из left и удаляем его из left.${eq?' При равенстве берём из left — поэтому Mergesort <b>stabil</b>.':''}`,de:(v,b,eq)=>`${v} ≤ ${b} → nimm <b>${v}</b> aus left und entferne es dort.${eq?' Bei Gleichheit wird aus left genommen — deshalb ist Mergesort <b>stabil</b>.':''}`,en:(v,b,eq)=>`${v} ≤ ${b} → take <b>${v}</b> from left and remove it there.${eq?' On a tie we take from left — that is why Mergesort is <b>stable</b>.':''}`},
 mTakeR:{ru:(a,v)=>`${a} &gt; ${v} → берём <b>${v}</b> из right и удаляем его из right.`,de:(a,v)=>`${a} &gt; ${v} → nimm <b>${v}</b> aus right und entferne es dort.`,en:(a,v)=>`${a} &gt; ${v} → take <b>${v}</b> from right and remove it there.`},
 mRest:{ru:(r,res)=>`Один список пуст → остаток ${r} просто добавляем в конец (он уже отсортирован). result = ${res}.`,de:(r,res)=>`Eine Liste ist leer → den Rest ${r} einfach anhängen (er ist schon sortiert). result = ${res}.`,en:(r,res)=>`One list is empty → append the rest ${r} (it is already sorted). result = ${res}.`},
 msBase:{ru:n=>`length(A) = ${n} ≤ 1 → <code>return A</code>. Один элемент — уже отсортирован (Rekursionsanker).`,de:n=>`length(A) = ${n} ≤ 1 → <code>return A</code>. Ein Element ist schon sortiert (Rekursionsanker).`,en:n=>`length(A) = ${n} ≤ 1 → <code>return A</code>. One element is already sorted (base case).`},
 msSplit:{ru:(n,m,L,R)=>`middle = ⌊${n}/2⌋ = ${m}. left = ${L}, right = ${R}.`,de:(n,m,L,R)=>`middle = ⌊${n}/2⌋ = ${m}. left = ${L}, right = ${R}.`,en:(n,m,L,R)=>`middle = ⌊${n}/2⌋ = ${m}. left = ${L}, right = ${R}.`},
 msRecL:{ru:L=>`Рекурсия: <code>left ← MERGESORT(${L})</code>.`,de:L=>`Rekursion: <code>left ← MERGESORT(${L})</code>.`,en:L=>`Recursion: <code>left ← MERGESORT(${L})</code>.`},
 msRecR:{ru:(l,R)=>`left отсортирован: ${l}. Рекурсия: <code>right ← MERGESORT(${R})</code>.`,de:(l,R)=>`left ist sortiert: ${l}. Rekursion: <code>right ← MERGESORT(${R})</code>.`,en:(l,R)=>`left is sorted: ${l}. Recursion: <code>right ← MERGESORT(${R})</code>.`},
 msQ:{ru:(l,r,a,b)=>`left = ${l}, right = ${r}. left[last] = ${a} > right[first] = ${b}? Нужен MERGE?`,de:(l,r,a,b)=>`left = ${l}, right = ${r}. left[last] = ${a} > right[first] = ${b}? Ist MERGE nötig?`,en:(l,r,a,b)=>`left = ${l}, right = ${r}. left[last] = ${a} > right[first] = ${b}? Is MERGE needed?`},
 oMergeY:{ru:'Да → MERGE(left, right)',de:'Ja → MERGE(left, right)',en:'Yes → MERGE(left, right)'},
 oMergeN:{ru:'Нет → просто склеить (left, right)',de:'Nein → einfach anhängen (left, right)',en:'No → just append (left, right)'},
 msNeed:{ru:(a,b)=>`left[last] = ${a} &gt; right[first] = ${b} → половины перекрываются, нужен <b>MERGE</b>.`,de:(a,b)=>`left[last] = ${a} &gt; right[first] = ${b} → die Hälften überlappen, <b>MERGE</b> ist nötig.`,en:(a,b)=>`left[last] = ${a} &gt; right[first] = ${b} → the halves overlap, <b>MERGE</b> is needed.`},
 msNoNeed:{ru:(a,b)=>`left[last] = ${a} ≤ right[first] = ${b} → всё в left уже меньше всего в right. MERGE не нужен, просто склеиваем.`,de:(a,b)=>`left[last] = ${a} ≤ right[first] = ${b} → alles in left ist schon kleiner als alles in right. Kein MERGE, einfach anhängen.`,en:(a,b)=>`left[last] = ${a} ≤ right[first] = ${b} → everything in left is already smaller than everything in right. No MERGE, just append.`},
 msRet:{ru:(r,lo,hi)=>`return ${r} — Teilfeld A[${lo}..${hi}] отсортирован.`,de:(r,lo,hi)=>`return ${r} — Teilfeld A[${lo}..${hi}] ist sortiert.`,en:(r,lo,hi)=>`return ${r} — subarray A[${lo}..${hi}] is sorted.`},
 logSorted:{ru:(lo,hi)=>`A[${lo}..${hi}] sortiert`,de:(lo,hi)=>`A[${lo}..${hi}] sortiert`,en:(lo,hi)=>`A[${lo}..${hi}] sorted`},
 mDone:{ru:'<b>Fertig.</b> Mergesort: Θ(n lg n) всегда, stabil, но <b>nicht in-place</b> (нужны дополнительные списки).',de:'<b>Fertig.</b> Mergesort: immer Θ(n lg n), stabil, aber <b>nicht in-place</b> (zusätzliche Listen nötig).',en:'<b>Done.</b> Mergesort: always Θ(n lg n), stable, but <b>not in-place</b> (needs extra lists).'},
 /* ---- Quicksort ---- */
 q0:{ru:'Начальное состояние. Вызов: <code>QUICKSORT(A, 0, length(A) − 1)</code>. Идея: выбрать Pivot, разложить Teilfeld на «≤ Pivot» | Pivot | «&gt; Pivot», потом рекурсия слева и справа.',de:'Ausgangszustand. Aufruf: <code>QUICKSORT(A, 0, length(A) − 1)</code>. Idee: Pivot wählen, Teilfeld aufteilen in „≤ Pivot“ | Pivot | „&gt; Pivot“, dann Rekursion links und rechts.',en:'Initial state. Call: <code>QUICKSORT(A, 0, length(A) − 1)</code>. Idea: choose a pivot, split the subarray into "≤ pivot" | pivot | "&gt; pivot", then recurse left and right.'},
 qP1:{ru:(r,x)=>`<code>x ← A[r] = A[${r}] = ${x}</code>. Это <b>Pivotelement</b>. В Skript Pivot всегда <b>последний</b> элемент Teilfeld.`,de:(r,x)=>`<code>x ← A[r] = A[${r}] = ${x}</code>. Das ist das <b>Pivotelement</b>. Im Skript ist das Pivot immer das <b>letzte</b> Element des Teilfelds.`,en:(r,x)=>`<code>x ← A[r] = A[${r}] = ${x}</code>. This is the <b>pivot</b>. In the notes the pivot is always the <b>last</b> element of the subarray.`},
 qP2:{ru:p=>`<code>i ← p − 1 = ${p-1}</code>. i — это <b>конец зелёной зоны «≤ x»</b>. Пока зона пустая, поэтому i стоит перед p.`,de:p=>`<code>i ← p − 1 = ${p-1}</code>. i markiert das <b>Ende des grünen Bereichs „≤ x“</b>. Der ist noch leer, deshalb steht i vor p.`,en:p=>`<code>i ← p − 1 = ${p-1}</code>. i marks the <b>end of the green "≤ x" zone</b>. It is still empty, so i sits before p.`},
 qJ:{ru:(j,v,x)=>`j = ${j}: смотрим на A[${j}] = <b>${v}</b>. Проверяем <code>A[j] ≤ x</code>, то есть ${v} ≤ ${x}?`,de:(j,v,x)=>`j = ${j}: Wir betrachten A[${j}] = <b>${v}</b>. Prüfe <code>A[j] ≤ x</code>, also ${v} ≤ ${x}?`,en:(j,v,x)=>`j = ${j}: look at A[${j}] = <b>${v}</b>. Check <code>A[j] ≤ x</code>, i.e. ${v} ≤ ${x}?`},
 qQ:{ru:(j,v,x)=>`A[${j}] = ${v} ≤ x = ${x}? Что сделает PARTITION?`,de:(j,v,x)=>`A[${j}] = ${v} ≤ x = ${x}? Was macht PARTITION?`,en:(j,v,x)=>`A[${j}] = ${v} ≤ x = ${x}? What does PARTITION do?`},
 oQY:{ru:'Да → i ← i+1, swap A[i] ↔ A[j]',de:'Ja → i ← i+1, tausche A[i] ↔ A[j]',en:'Yes → i ← i+1, swap A[i] ↔ A[j]'},
 oQN:{ru:'Нет → ничего, j идёт дальше',de:'Nein → nichts, j läuft weiter',en:'No → nothing, j moves on'},
 qSame:{ru:(b,x,i)=>`${b} ≤ ${x} → <code>i ← ${i}</code>. Теперь i = j, swap A[${i}] ↔ A[${i}] меняет элемент сам с собой — массив не меняется, просто зелёная зона выросла.`,de:(b,x,i)=>`${b} ≤ ${x} → <code>i ← ${i}</code>. Jetzt ist i = j, der Tausch A[${i}] ↔ A[${i}] tauscht das Element mit sich selbst — das Feld bleibt gleich, nur der grüne Bereich wächst.`,en:(b,x,i)=>`${b} ≤ ${x} → <code>i ← ${i}</code>. Now i = j, so swapping A[${i}] ↔ A[${i}] swaps the element with itself — the array stays the same, only the green zone grows.`},
 qSwap:{ru:(b,x,i,j,a)=>`${b} ≤ ${x} → <code>i ← ${i}</code>, swap A[${i}] ↔ A[${j}]: <b>${b}</b> переходит в зелёную зону «≤ x», а <b>${a}</b> (он был &gt; x) уезжает на место j.`,de:(b,x,i,j,a)=>`${b} ≤ ${x} → <code>i ← ${i}</code>, tausche A[${i}] ↔ A[${j}]: <b>${b}</b> kommt in den grünen Bereich „≤ x“, <b>${a}</b> (war &gt; x) wandert an die Stelle j.`,en:(b,x,i,j,a)=>`${b} ≤ ${x} → <code>i ← ${i}</code>, swap A[${i}] ↔ A[${j}]: <b>${b}</b> joins the green "≤ x" zone, and <b>${a}</b> (which was &gt; x) moves to position j.`},
 qNo:{ru:(v,x)=>`${v} &gt; ${x} → условие ложно, <b>ничего не делаем</b>. Элемент остаётся в оранжевой зоне «&gt; x», j двигается дальше.`,de:(v,x)=>`${v} &gt; ${x} → Bedingung falsch, <b>nichts passiert</b>. Das Element bleibt im orangen Bereich „&gt; x“, j läuft weiter.`,en:(v,x)=>`${v} &gt; ${x} → condition false, <b>nothing happens</b>. The element stays in the orange "&gt; x" zone, j moves on.`},
 qPivQ:{ru:(i,x)=>`Цикл for закончен, i = ${i}. На какую позицию встанет Pivot x = ${x}?`,de:(i,x)=>`Die for-Schleife ist fertig, i = ${i}. An welche Position kommt das Pivot x = ${x}?`,en:(i,x)=>`The for loop is done, i = ${i}. Which position will pivot x = ${x} move to?`},
 oIdx:{ru:v=>`Index ${v}`,de:v=>`Index ${v}`,en:v=>`index ${v}`},
 qLoopEnd:{ru:(i,x)=>`j дошёл до r − 1, цикл for закончен. Слева (до i = ${i}) всё ≤ ${x}, дальше до r − 1 всё &gt; ${x}. Pivot ещё стоит в конце.`,de:(i,x)=>`j hat r − 1 erreicht, die for-Schleife ist fertig. Links (bis i = ${i}) ist alles ≤ ${x}, danach bis r − 1 alles &gt; ${x}. Das Pivot steht noch am Ende.`,en:(i,x)=>`j has reached r − 1, the for loop is done. On the left (up to i = ${i}) everything is ≤ ${x}, after that up to r − 1 everything is &gt; ${x}. The pivot is still at the end.`},
 qPivSwap:{ru:(q,r,x)=>`<code>A[i+1] ↔ A[r]</code>: меняем A[${q}] ↔ A[${r}]. Pivot <b>${x}</b> встаёт на позицию ${q} — между зонами. Это его <b>окончательное место</b>.`,de:(q,r,x)=>`<code>A[i+1] ↔ A[r]</code>: tausche A[${q}] ↔ A[${r}]. Das Pivot <b>${x}</b> kommt an Position ${q} — zwischen die Bereiche. Das ist seine <b>endgültige Stelle</b>.`,en:(q,r,x)=>`<code>A[i+1] ↔ A[r]</code>: swap A[${q}] ↔ A[${r}]. Pivot <b>${x}</b> lands at position ${q}, between the zones. That is its <b>final place</b>.`},
 logPart:{ru:(p,r,q)=>`PARTITION(A, ${p}, ${r}) → q = ${q}`,de:(p,r,q)=>`PARTITION(A, ${p}, ${r}) → q = ${q}`,en:(p,r,q)=>`PARTITION(A, ${p}, ${r}) → q = ${q}`},
 qRet:{ru:(q,x)=>`<code>return i + 1 = ${q}</code>. Слева от ${q}: все ≤ ${x}, справа: все &gt; ${x} (но сами части ещё не отсортированы).`,de:(q,x)=>`<code>return i + 1 = ${q}</code>. Links von ${q}: alle ≤ ${x}, rechts: alle &gt; ${x} (die Teile selbst sind aber noch unsortiert).`,en:(q,x)=>`<code>return i + 1 = ${q}</code>. Left of ${q}: all ≤ ${x}, right: all &gt; ${x} (the parts themselves are not sorted yet).`},
 qCall:{ru:(p,r)=>`Вызов <b>QUICKSORT(A, ${p}, ${r})</b>. p = ${p} &lt; r = ${r} → в Teilfeld ≥ 2 элементов, его надо разбить.`,de:(p,r)=>`Aufruf <b>QUICKSORT(A, ${p}, ${r})</b>. p = ${p} &lt; r = ${r} → das Teilfeld hat ≥ 2 Elemente und muss aufgeteilt werden.`,en:(p,r)=>`Call <b>QUICKSORT(A, ${p}, ${r})</b>. p = ${p} &lt; r = ${r} → the subarray has ≥ 2 elements and must be split.`},
 qCallP:{ru:(p,r)=>`<code>q ← PARTITION(A, ${p}, ${r})</code>.`,de:(p,r)=>`<code>q ← PARTITION(A, ${p}, ${r})</code>.`,en:(p,r)=>`<code>q ← PARTITION(A, ${p}, ${r})</code>.`},
 qLeft:{ru:(q,p)=>`q = ${q}. Теперь рекурсивно сортируем <b>левую</b> часть: QUICKSORT(A, ${p}, ${q-1}).`,de:(q,p)=>`q = ${q}. Jetzt wird der <b>linke</b> Teil rekursiv sortiert: QUICKSORT(A, ${p}, ${q-1}).`,en:(q,p)=>`q = ${q}. Now sort the <b>left</b> part recursively: QUICKSORT(A, ${p}, ${q-1}).`},
 qRight:{ru:(q,r)=>`Левая часть готова. Теперь <b>правая</b> часть: QUICKSORT(A, ${q+1}, ${r}).`,de:(q,r)=>`Der linke Teil ist fertig. Jetzt der <b>rechte</b> Teil: QUICKSORT(A, ${q+1}, ${r}).`,en:(q,r)=>`The left part is done. Now the <b>right</b> part: QUICKSORT(A, ${q+1}, ${r}).`},
 qBase:{ru:(p,r,v)=>`Вызов <b>QUICKSORT(A, ${p}, ${r})</b>. Условие p &lt; r ложно → ${p===r?`Teilfeld из одного элемента A[${p}] = ${v}`:'Teilfeld пустое'}. Делать нечего (Rekursionsanker), возврат.`,de:(p,r,v)=>`Aufruf <b>QUICKSORT(A, ${p}, ${r})</b>. p &lt; r ist falsch → ${p===r?`Teilfeld mit einem Element A[${p}] = ${v}`:'Teilfeld ist leer'}. Nichts zu tun (Rekursionsanker), zurück.`,en:(p,r,v)=>`Call <b>QUICKSORT(A, ${p}, ${r})</b>. p &lt; r is false → ${p===r?`a single element A[${p}] = ${v}`:'empty subarray'}. Nothing to do (base case), return.`},
 qDone:{ru:'<b>Fertig.</b> Каждый элемент когда-то был Pivot или остался один в Teilfeld — значит всё на своих местах. Quicksort: in-place, nicht stabil, Average O(n lg n), Worst-Case O(n²) (например, уже отсортированный массив).',de:'<b>Fertig.</b> Jedes Element war einmal Pivot oder allein in einem Teilfeld — also steht alles richtig. Quicksort: in-place, nicht stabil, Average O(n lg n), Worst-Case O(n²) (z. B. bei schon sortiertem Feld).',en:'<b>Done.</b> Every element was a pivot once or ended up alone in a subarray, so everything is in place. Quicksort: in-place, not stable, average O(n lg n), worst case O(n²) (e.g. an already sorted array).'},
 logSwap:{ru:(i,j)=>`swap A[${i}]↔A[${j}]`,de:(i,j)=>`tausche A[${i}]↔A[${j}]`,en:(i,j)=>`swap A[${i}]↔A[${j}]`},
 /* ---- Heapsort ---- */
 h0:{ru:'Начальное состояние. Массив можно читать как <b>бинарное дерево</b>: дети узла i — это <code>l = 2i+1</code> и <code>r = 2i+2</code> (Indizes с 0).',de:'Ausgangszustand. Das Feld lässt sich als <b>Binärbaum</b> lesen: die Kinder von Knoten i sind <code>l = 2i+1</code> und <code>r = 2i+2</code> (Indizes ab 0).',en:'Initial state. The array can be read as a <b>binary tree</b>: the children of node i are <code>l = 2i+1</code> and <code>r = 2i+2</code> (indices from 0).'},
 h1:{ru:'Шаг 1: <code>BUILD-MAX-HEAP(A)</code> — превращаем массив в Max-Heap (каждый родитель ≥ своих детей).',de:'Schritt 1: <code>BUILD-MAX-HEAP(A)</code> — das Feld wird zum Max-Heap (jeder Elternknoten ≥ seine Kinder).',en:'Step 1: <code>BUILD-MAX-HEAP(A)</code> — turn the array into a max-heap (every parent ≥ its children).'},
 hB1:{ru:n=>`<code>h ← length(A) = ${n}</code>.`,de:n=>`<code>h ← length(A) = ${n}</code>.`,en:n=>`<code>h ← length(A) = ${n}</code>.`},
 hB2:{ru:(i,n,f)=>`i = ${i}: <code>MAX-HEAPIFY(A, ${n}, ${i-1})</code> для узла ${i-1}. Начинаем с ⌊h/2⌋ = ${f} и идём вниз до 1: узлы ${f}..${n-1} — листья, их проверять не нужно.`,de:(i,n,f)=>`i = ${i}: <code>MAX-HEAPIFY(A, ${n}, ${i-1})</code> für Knoten ${i-1}. Wir starten bei ⌊h/2⌋ = ${f} und gehen runter bis 1: Knoten ${f}..${n-1} sind Blätter, die muss man nicht prüfen.`,en:(i,n,f)=>`i = ${i}: <code>MAX-HEAPIFY(A, ${n}, ${i-1})</code> for node ${i-1}. We start at ⌊h/2⌋ = ${f} and go down to 1: nodes ${f}..${n-1} are leaves and need no check.`},
 hHeapify:{ru:(i,v,l,r)=>`MAX-HEAPIFY для узла i = ${i} (A[${i}] = ${v}). <code>l ← 2i+1 = ${l}</code>, <code>r ← 2i+2 = ${r}</code>.`,de:(i,v,l,r)=>`MAX-HEAPIFY für Knoten i = ${i} (A[${i}] = ${v}). <code>l ← 2i+1 = ${l}</code>, <code>r ← 2i+2 = ${r}</code>.`,en:(i,v,l,r)=>`MAX-HEAPIFY for node i = ${i} (A[${i}] = ${v}). <code>l ← 2i+1 = ${l}</code>, <code>r ← 2i+2 = ${r}</code>.`},
 hNoKids:{ru:(l,h,i)=>` l = ${l} ≥ h = ${h} → у узла ${i} <b>нет детей</b> в Heap.`,de:(l,h,i)=>` l = ${l} ≥ h = ${h} → Knoten ${i} hat <b>keine Kinder</b> im Heap.`,en:(l,h,i)=>` l = ${l} ≥ h = ${h} → node ${i} has <b>no children</b> in the heap.`},
 hNoRight:{ru:(r,h)=>` r = ${r} ≥ h = ${h} → правого ребёнка нет.`,de:(r,h)=>` r = ${r} ≥ h = ${h} → kein rechtes Kind.`,en:(r,h)=>` r = ${r} ≥ h = ${h} → no right child.`},
 hQ:{ru:'Какой индекс станет max? (наибольший из узла и его детей)',de:'Welcher Index wird max? (der größte von Knoten und Kindern)',en:'Which index becomes max? (the largest of the node and its children)'},
 hMax:{ru:(d,m,v)=>`Ищем максимум из ${d} → <b>max = ${m}</b> (A[max] = ${v}).`,de:(d,m,v)=>`Maximum von ${d} → <b>max = ${m}</b> (A[max] = ${v}).`,en:(d,m,v)=>`Maximum of ${d} → <b>max = ${m}</b> (A[max] = ${v}).`},
 hLeaf:{ru:i=>`Детей нет → max = i = ${i}.`,de:i=>`Keine Kinder → max = i = ${i}.`,en:i=>`No children → max = i = ${i}.`},
 hSwap:{ru:(i,m,b,a)=>`max ≠ i → меняем A[${i}] ↔ A[${m}]: <b>${b}</b> поднимается вверх, <b>${a}</b> «проседает» вниз (Versickern).`,de:(i,m,b,a)=>`max ≠ i → tausche A[${i}] ↔ A[${m}]: <b>${b}</b> steigt nach oben, <b>${a}</b> versickert nach unten.`,en:(i,m,b,a)=>`max ≠ i → swap A[${i}] ↔ A[${m}]: <b>${b}</b> moves up, <b>${a}</b> sinks down (sift down).`},
 logHSwap:{ru:(i,m)=>`MAX-HEAPIFY: swap A[${i}]↔A[${m}]`,de:(i,m)=>`MAX-HEAPIFY: tausche A[${i}]↔A[${m}]`,en:(i,m)=>`MAX-HEAPIFY: swap A[${i}]↔A[${m}]`},
 hRec:{ru:(h,m)=>`<code>MAX-HEAPIFY(A, ${h}, ${m})</code> — рекурсивно проверяем, не нарушена ли Heap-Eigenschaft ниже.`,de:(h,m)=>`<code>MAX-HEAPIFY(A, ${h}, ${m})</code> — rekursiv prüfen, ob die Heap-Eigenschaft weiter unten verletzt ist.`,en:(h,m)=>`<code>MAX-HEAPIFY(A, ${h}, ${m})</code> — check recursively whether the heap property is broken further down.`},
 hOk:{ru:i=>`max = i → узел ${i} не меньше своих детей. Max-Heap-Eigenschaft здесь выполнена, MAX-HEAPIFY заканчивается.`,de:i=>`max = i → Knoten ${i} ist nicht kleiner als seine Kinder. Die Max-Heap-Eigenschaft gilt hier, MAX-HEAPIFY endet.`,en:i=>`max = i → node ${i} is not smaller than its children. The max-heap property holds here, MAX-HEAPIFY ends.`},
 hBuilt:{ru:v=>`BUILD-MAX-HEAP готов: A — <b>Max-Heap</b>, максимум ${v} в корне A[0].`,de:v=>`BUILD-MAX-HEAP fertig: A ist ein <b>Max-Heap</b>, das Maximum ${v} steht in der Wurzel A[0].`,en:v=>`BUILD-MAX-HEAP done: A is a <b>max-heap</b>, the maximum ${v} is at the root A[0].`},
 logBuilt:{ru:'nach BUILD-MAX-HEAP',de:'nach BUILD-MAX-HEAP',en:'after BUILD-MAX-HEAP'},
 hRoot:{ru:(i,v)=>`i = ${i}. Корень A[0] = <b>${v}</b> — максимум оставшегося Heap.`,de:(i,v)=>`i = ${i}. Die Wurzel A[0] = <b>${v}</b> ist das Maximum des restlichen Heaps.`,en:(i,v)=>`i = ${i}. The root A[0] = <b>${v}</b> is the maximum of the remaining heap.`},
 hRootQ:{ru:i=>`Что делает строка 3: A[0], A[${i}] ← A[${i}], A[0]?`,de:i=>`Was bewirkt Zeile 3: A[0], A[${i}] ← A[${i}], A[0]?`,en:i=>`What does line 3 do: A[0], A[${i}] ← A[${i}], A[0]?`},
 oR1:{ru:'Максимум уходит в конец массива',de:'Das Maximum wandert ans Ende des Feldes',en:'The maximum moves to the end of the array'},
 oR2:{ru:'Минимум уходит в начало',de:'Das Minimum wandert an den Anfang',en:'The minimum moves to the front'},
 oR3:{ru:'Heap строится заново',de:'Der Heap wird neu aufgebaut',en:'The heap is rebuilt'},
 hRootSwap:{ru:(i,a,v)=>`Меняем A[0] ↔ A[${i}]: <b>${a}</b> уходит в конец и больше не входит в Heap (тёмный, Heapsize = ${i}). Новый корень ${v} может нарушать Max-Heap-Eigenschaft.`,de:(i,a,v)=>`Tausche A[0] ↔ A[${i}]: <b>${a}</b> kommt ans Ende und gehört nicht mehr zum Heap (dunkel, Heapsize = ${i}). Die neue Wurzel ${v} verletzt evtl. die Max-Heap-Eigenschaft.`,en:(i,a,v)=>`Swap A[0] ↔ A[${i}]: <b>${a}</b> goes to the end and leaves the heap (dark, heap size = ${i}). The new root ${v} may break the max-heap property.`},
 logRoot:{ru:i=>`i=${i}: swap A[0]↔A[${i}]`,de:i=>`i=${i}: tausche A[0]↔A[${i}]`,en:i=>`i=${i}: swap A[0]↔A[${i}]`},
 hH4:{ru:i=>`<code>MAX-HEAPIFY(A, ${i}, 0)</code> — восстанавливаем Heap, «просеивая» корень вниз.`,de:i=>`<code>MAX-HEAPIFY(A, ${i}, 0)</code> — Heap reparieren, die Wurzel versickert nach unten.`,en:i=>`<code>MAX-HEAPIFY(A, ${i}, 0)</code> — repair the heap by sifting the root down.`},
 hDone:{ru:'<b>Fertig.</b> Heapsort: O(n lg n) всегда, in-place, nicht stabil.',de:'<b>Fertig.</b> Heapsort: immer O(n lg n), in-place, nicht stabil.',en:'<b>Done.</b> Heapsort: always O(n lg n), in-place, not stable.'},
 /* ---- Countingsort ---- */
 c0:{ru:(k)=>`Countingsort не сравнивает элементы, а <b>считает</b> их. Все ключи от 0 до k = max(A) = <b>${k}</b>. Нужны: A (вход), C (счётчики, индексы 0..k), B (выход).`,de:k=>`Countingsort vergleicht nicht, sondern <b>zählt</b>. Alle Schlüssel liegen zwischen 0 und k = max(A) = <b>${k}</b>. Gebraucht werden A (Eingabe), C (Zähler, Indizes 0..k), B (Ausgabe).`,en:k=>`Countingsort does not compare, it <b>counts</b>. All keys lie between 0 and k = max(A) = <b>${k}</b>. It needs A (input), C (counters, indices 0..k), B (output).`},
 cInit:{ru:k=>`<code>C[i] = 0</code> для i = 0..${k}.`,de:k=>`<code>C[i] = 0</code> für i = 0..${k}.`,en:k=>`<code>C[i] = 0</code> for i = 0..${k}.`},
 cQ:{ru:(j,v,o)=>`j = ${j}, A[${j}] = ${v}. Сейчас C[${v}] = ${o}. Каким станет C[${v}]?`,de:(j,v,o)=>`j = ${j}, A[${j}] = ${v}. Jetzt ist C[${v}] = ${o}. Was wird C[${v}]?`,en:(j,v,o)=>`j = ${j}, A[${j}] = ${v}. Right now C[${v}] = ${o}. What does C[${v}] become?`},
 cInc:{ru:(j,v,c)=>`j = ${j}: A[${j}] = ${v} → <code>C[${v}] = C[${v}] + 1 = ${c}</code>.`,de:(j,v,c)=>`j = ${j}: A[${j}] = ${v} → <code>C[${v}] = C[${v}] + 1 = ${c}</code>.`,en:(j,v,c)=>`j = ${j}: A[${j}] = ${v} → <code>C[${v}] = C[${v}] + 1 = ${c}</code>.`},
 cCounted:{ru:'Теперь <b>C[i] = сколько раз встречается i</b>.',de:'Jetzt gilt <b>C[i] = Anzahl der Elemente = i</b>.',en:'Now <b>C[i] = how many elements equal i</b>.'},
 logC1:{ru:'C nach Zählen',de:'C nach Zählen',en:'C after counting'},
 cPQ:{ru:(i,a,b)=>`C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ?`,de:(i,a,b)=>`C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ?`,en:(i,a,b)=>`C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ?`},
 cPre:{ru:(i,a,b,s)=>`i = ${i}: <code>C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ${s}</code> (Präfixsumme).`,de:(i,a,b,s)=>`i = ${i}: <code>C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ${s}</code> (Präfixsumme).`,en:(i,a,b,s)=>`i = ${i}: <code>C[${i}] = C[${i}] + C[${i-1}] = ${a} + ${b} = ${s}</code> (prefix sum).`},
 cPreDone:{ru:'Теперь <b>C[i] = сколько элементов ≤ i</b>. Это и есть позиция (конец блока) для ключа i в выходе.',de:'Jetzt gilt <b>C[i] = Anzahl der Elemente ≤ i</b>. Das ist die Position (Ende des Blocks) für Schlüssel i in der Ausgabe.',en:'Now <b>C[i] = how many elements are ≤ i</b>. That is the position (end of the block) for key i in the output.'},
 logC2:{ru:'C nach Präfixsumme',de:'C nach Präfixsumme',en:'C after prefix sum'},
 cPlQ:{ru:(j,v,c)=>`j = ${j}, A[${j}] = ${v}, C[${v}] = ${c}. На какой индекс B попадёт ${v}?`,de:(j,v,c)=>`j = ${j}, A[${j}] = ${v}, C[${v}] = ${c}. An welchen Index von B kommt ${v}?`,en:(j,v,c)=>`j = ${j}, A[${j}] = ${v}, C[${v}] = ${c}. Which index of B does ${v} go to?`},
 cPl:{ru:(j,v,c,p)=>`j = ${j} (идём <b>справа налево</b>): <code>B[C[${v}] − 1] = B[${c} − 1] = B[${p}] ← ${v}</code>.`,de:(j,v,c,p)=>`j = ${j} (wir gehen <b>von rechts nach links</b>): <code>B[C[${v}] − 1] = B[${c} − 1] = B[${p}] ← ${v}</code>.`,en:(j,v,c,p)=>`j = ${j} (going <b>right to left</b>): <code>B[C[${v}] − 1] = B[${c} − 1] = B[${p}] ← ${v}</code>.`},
 cDec:{ru:(v,c)=>`<code>C[${v}] = C[${v}] − 1 = ${c}</code> — следующий элемент с ключом ${v} встанет на одну позицию левее. Поэтому и идём справа налево: так Countingsort <b>stabil</b>.`,de:(v,c)=>`<code>C[${v}] = C[${v}] − 1 = ${c}</code> — das nächste Element mit Schlüssel ${v} kommt eine Stelle weiter links. Deshalb läuft man von rechts nach links: so ist Countingsort <b>stabil</b>.`,en:(v,c)=>`<code>C[${v}] = C[${v}] − 1 = ${c}</code> — the next element with key ${v} goes one position further left. That is why we go right to left: it keeps Countingsort <b>stable</b>.`},
 cDone:{ru:B=>`<b>Fertig.</b> B = ${B}. Laufzeit Θ(n + k), stabil, nicht in-place (нужны B и C).`,de:B=>`<b>Fertig.</b> B = ${B}. Laufzeit Θ(n + k), stabil, nicht in-place (B und C nötig).`,en:B=>`<b>Done.</b> B = ${B}. Running time Θ(n + k), stable, not in-place (needs B and C).`},
 logB:{ru:'B (Ausgabe)',de:'B (Ausgabe)',en:'B (output)'},
 /* ---- Radixsort ---- */
 rName:{ru:i=>['Einerstelle','Zehnerstelle','Hunderterstelle','Tausenderstelle'][i-1],de:i=>['Einerstelle','Zehnerstelle','Hunderterstelle','Tausenderstelle'][i-1],en:i=>['ones digit','tens digit','hundreds digit','thousands digit'][i-1]},
 r0:{ru:d=>`Radixsort сортирует по <b>одной цифре за раз</b>, начиная с младшей (справа). d = ${d} Stellen; короткие числа дополняем нулями слева. Для каждой Stelle нужен <b>stabiles</b> Sortierverfahren.`,de:d=>`Radixsort sortiert <b>eine Stelle nach der anderen</b>, beginnend mit der niederwertigsten (rechts). d = ${d} Stellen; kürzere Zahlen werden links mit Nullen aufgefüllt. Für jede Stelle braucht man ein <b>stabiles</b> Sortierverfahren.`,en:d=>`Radixsort sorts <b>one digit at a time</b>, starting with the least significant (right). d = ${d} digits; shorter numbers get leading zeros. Each pass needs a <b>stable</b> sort.`},
 rPass:{ru:(i,n)=>`i = ${i}: сортируем по <b>${n}</b> (подчёркнутая цифра).`,de:(i,n)=>`i = ${i}: sortiere nach der <b>${n}</b> (unterstrichene Ziffer).`,en:(i,n)=>`i = ${i}: sort by the <b>${n}</b> (underlined digit).`},
 rDist:{ru:(x,i,g)=>`${x}: ${i}-я цифра справа = <b>${g}</b> → кладём в Bucket ${g} (в конец — порядок сохраняется).`,de:(x,i,g)=>`${x}: ${i}. Ziffer von rechts = <b>${g}</b> → in Bucket ${g} (hinten anhängen, Reihenfolge bleibt).`,en:(x,i,g)=>`${x}: digit ${i} from the right = <b>${g}</b> → into bucket ${g} (appended at the end, order is kept).`},
 rQ:{ru:n=>`Какой порядок получится после сортировки по ${n}?`,de:n=>`Welche Reihenfolge ergibt sich nach dem Sortieren nach der ${n}?`,en:n=>`What order results after sorting by the ${n}?`},
 rCollect:{ru:'Собираем Buckets 0 → 9 сверху вниз. Внутри одного Bucket порядок <b>не меняется</b> (stabil) — так сохраняется сортировка по предыдущим цифрам.',de:'Buckets 0 → 9 der Reihe nach einsammeln. Innerhalb eines Buckets bleibt die Reihenfolge <b>gleich</b> (stabil) — so bleibt die Sortierung nach den vorherigen Stellen erhalten.',en:'Collect buckets 0 → 9 in order. Inside a bucket the order <b>does not change</b> (stable), so the sorting by earlier digits is kept.'},
 logR:{ru:n=>`nach ${n}`,de:n=>`nach ${n}`,en:n=>`after ${n}`},
 rDone:{ru:d=>`<b>Fertig.</b> После ${d} проходов всё отсортировано. Laufzeit Θ(d·(n + k)), k = 10 цифр.`,de:d=>`<b>Fertig.</b> Nach ${d} Durchläufen ist alles sortiert. Laufzeit Θ(d·(n + k)), k = 10 Ziffern.`,en:d=>`<b>Done.</b> After ${d} passes everything is sorted. Running time Θ(d·(n + k)), k = 10 digits.`},
 /* ---- Ideen & Fakten ---- */
 iQuick:{ru:'Teile-und-Herrsche. <b>PARTITION</b> берёт Pivot <code>x = A[r]</code> (последний элемент Teilfeld) и раскладывает Teilfeld на три части: <span style="color:var(--le)">«≤ x»</span> | x | <span style="color:var(--gt)">«&gt; x»</span>. Указатель <b>j</b> просматривает элементы, <b>i</b> отмечает конец зоны «≤ x». Потом рекурсия для левой и правой части.',
   de:'Teile-und-Herrsche. <b>PARTITION</b> nimmt das Pivot <code>x = A[r]</code> (letztes Element des Teilfelds) und teilt das Teilfeld in drei Teile: <span style="color:var(--le)">„≤ x“</span> | x | <span style="color:var(--gt)">„&gt; x“</span>. Der Zeiger <b>j</b> läuft über die Elemente, <b>i</b> markiert das Ende des Bereichs „≤ x“. Danach Rekursion für den linken und rechten Teil.',
   en:'Divide and conquer. <b>PARTITION</b> takes the pivot <code>x = A[r]</code> (last element of the subarray) and splits the subarray into three parts: <span style="color:var(--le)">"≤ x"</span> | x | <span style="color:var(--gt)">"&gt; x"</span>. Pointer <b>j</b> scans the elements, <b>i</b> marks the end of the "≤ x" zone. Then recurse on the left and right parts.'},
 iBubble:{ru:'Проходим по массиву и сравниваем <b>соседей</b> A[i] и A[i+1]. Если левый больше — меняем. Большие элементы «всплывают» вправо, как пузырьки. Повторяем, пока за проход не было ни одного обмена (<code>swapped = false</code>).',de:'Wir laufen durch das Feld und vergleichen <b>Nachbarn</b> A[i] und A[i+1]. Ist der linke größer, wird getauscht. Große Elemente steigen wie Blasen nach rechts. Wiederholen, bis ein Durchlauf ohne Tausch bleibt (<code>swapped = false</code>).',en:'Walk through the array and compare <b>neighbours</b> A[i] and A[i+1]. If the left one is larger, swap. Large elements rise to the right like bubbles. Repeat until a pass makes no swap (<code>swapped = false</code>).'},
 iMerge:{ru:'Teile-und-Herrsche. Делим массив пополам (<code>middle = ⌊length/2⌋</code>), рекурсивно сортируем обе половины и <b>сливаем</b> их функцией MERGE: всегда берём меньший из первых элементов left[0] и right[0]. Если left[last] ≤ right[first], MERGE не нужен.',de:'Teile-und-Herrsche. Feld halbieren (<code>middle = ⌊length/2⌋</code>), beide Hälften rekursiv sortieren und mit MERGE <b>zusammenführen</b>: immer das kleinere der ersten Elemente left[0] und right[0] nehmen. Ist left[last] ≤ right[first], ist kein MERGE nötig.',en:'Divide and conquer. Halve the array (<code>middle = ⌊length/2⌋</code>), sort both halves recursively and <b>merge</b> them with MERGE: always take the smaller of the first elements left[0] and right[0]. If left[last] ≤ right[first], no MERGE is needed.'},
 iHeap:{ru:'1) <b>BUILD-MAX-HEAP</b>: превращаем массив в Max-Heap (родитель ≥ детей; дети узла i: <code>l = 2i+1</code>, <code>r = 2i+2</code>). 2) Максимум в корне A[0] меняем с последним элементом Heap, уменьшаем Heapsize и чиним корень через <b>MAX-HEAPIFY</b>. Пример — Übungsblatt 7, Aufgabe 9.',de:'1) <b>BUILD-MAX-HEAP</b>: Feld in einen Max-Heap umbauen (Eltern ≥ Kinder; Kinder von Knoten i: <code>l = 2i+1</code>, <code>r = 2i+2</code>). 2) Das Maximum in der Wurzel A[0] mit dem letzten Heap-Element tauschen, Heapsize verringern und die Wurzel mit <b>MAX-HEAPIFY</b> reparieren. Beispiel: Übungsblatt 7, Aufgabe 9.',en:'1) <b>BUILD-MAX-HEAP</b>: turn the array into a max-heap (parent ≥ children; children of node i: <code>l = 2i+1</code>, <code>r = 2i+2</code>). 2) Swap the maximum at the root A[0] with the last heap element, shrink the heap size and repair the root with <b>MAX-HEAPIFY</b>. Example: exercise sheet 7, task 9.'},
 iCount:{ru:'Без сравнений. 1) Считаем, сколько раз встречается каждый ключ (C[i] = Anzahl = i). 2) <b>Präfixsumme</b>: C[i] = Anzahl ≤ i. 3) Идём по A <b>справа налево</b> и кладём A[j] в B[C[A[j]] − 1], затем уменьшаем C[A[j]].',de:'Ohne Vergleiche. 1) Zählen, wie oft jeder Schlüssel vorkommt (C[i] = Anzahl = i). 2) <b>Präfixsumme</b>: C[i] = Anzahl ≤ i. 3) A <b>von rechts nach links</b> durchlaufen, A[j] nach B[C[A[j]] − 1] schreiben und C[A[j]] verringern.',en:'No comparisons. 1) Count how often each key occurs (C[i] = count of i). 2) <b>Prefix sum</b>: C[i] = count ≤ i. 3) Walk through A <b>right to left</b>, write A[j] to B[C[A[j]] − 1] and decrement C[A[j]].'},
 iRadix:{ru:'Сортируем по цифрам, <b>начиная с младшей</b> (Einerstelle), потом Zehner-, Hunderterstelle … Каждый проход обязан быть <b>stabil</b>, иначе порядок от предыдущих проходов разрушится. Пример — Abbildung 5.12 из Skript.',de:'Nach Ziffern sortieren, <b>beginnend mit der niederwertigsten</b> (Einerstelle), dann Zehner-, Hunderterstelle … Jeder Durchlauf muss <b>stabil</b> sein, sonst geht die Ordnung der vorherigen Durchläufe verloren. Beispiel: Abbildung 5.12 im Skript.',en:'Sort digit by digit, <b>starting with the least significant</b> (ones), then tens, hundreds … Each pass must be <b>stable</b>, otherwise the order from earlier passes is lost. Example: figure 5.12 in the notes.'},
 fInPlace:{ru:'<b>in-place</b>',de:'<b>in-place</b>',en:'<b>in-place</b>'},
 fNotInPlace:{ru:'<b>nicht in-place</b>',de:'<b>nicht in-place</b>',en:'<b>not in-place</b>'},
 fStable:{ru:'<b>stabil</b>',de:'<b>stabil</b>',en:'<b>stable</b>'},
 fNotStable:{ru:'<b>nicht stabil</b>',de:'<b>nicht stabil</b>',en:'<b>not stable</b>'},
 fAlways:{ru:x=>`<b>${x}</b> всегда`,de:x=>`immer <b>${x}</b>`,en:x=>`always <b>${x}</b>`},
 fBest:{ru:'Best-Case <b>O(n)</b> (уже отсортирован)',de:'Best-Case <b>O(n)</b> (schon sortiert)',en:'best case <b>O(n)</b> (already sorted)'},
 fKeys:{ru:'ключи 0..k, k ∈ O(n)',de:'Schlüssel 0..k, k ∈ O(n)',en:'keys 0..k, k ∈ O(n)'},
 fD:{ru:'d = Anzahl Stellen',de:'d = Anzahl Stellen',en:'d = number of digits'},
 fSkript:{ru:s=>`Skript S. ${s}`,de:s=>`Skript S. ${s}`,en:s=>`Notes p. ${s}`}
};
const t5=(k,...a)=>{const e=TX5[k];if(!e)return k;const v=e[lang]!==undefined?e[lang]:e.ru;return typeof v==='function'?v(...a):v;};
/* ---------------- BUBBLESORT (Alg. 5.13) ---------------- */
function genBubble5(A0){
  const A=A0.slice(),n=A.length,S=[];let pass=0,sortedFrom=n,swapped=false;const VP=t5('vPass');
  const mk=o=>{const marks={},ptrs={};for(let k=sortedFrom;k<n;k++)marks[k]='final';
    for(const[k,c]of Object.entries(o.hl||{}))marks[k]=(marks[k]?marks[k]+' ':'')+c;
    if(o.i!=null){ptrs[o.i]=['i'];ptrs[o.i+1]=['i+1'];}
    S.push({arr:A.slice(),marks,ptrs,line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||{},log:o.log?{label:o.log,row:A.slice()}:null});};
  mk({line:null,msg:t5('b0'),log:t5('logIn')});
  do{
    pass++;swapped=false;
    mk({line:['B',[1,2]],msg:t5('bPass',pass),vars:{[VP]:pass,swapped:'false'}});
    for(let i=0;i<=n-2;i++){
      const V={[VP]:pass,i,swapped:String(swapped)};
      mk({line:['B',[3,4]],i,hl:{[i]:'cmp',[i+1]:'cmp'},vars:V,msg:t5('bCmp',i,A[i],A[i+1])});
      const quiz={q:t5('bQ',i,A[i],A[i+1]),opts:[t5('oSwap'),t5('oNoSwap')],ans:A[i]>A[i+1]?0:1};
      if(A[i]>A[i+1]){const a=A[i],b=A[i+1];A[i]=b;A[i+1]=a;swapped=true;
        mk({line:['B',[5,6]],i,quiz,hl:{[i]:'swapped',[i+1]:'swapped'},vars:{...V,swapped:'true'},msg:t5('bSwap',a,b)});
      }else mk({line:['B',4],i,quiz,hl:{[i]:'ok',[i+1]:'ok'},vars:V,msg:t5('bNo',A[i],A[i+1])});
    }
    sortedFrom=Math.max(0,n-pass);
    mk({line:['B',7],quiz:{q:t5('bEndQ',pass),opts:[t5('oMore'),t5('oStop')],ans:swapped?0:1},vars:{[VP]:pass,swapped:String(swapped)},msg:swapped?t5('bEndYes',pass):t5('bEndNo',pass),log:t5('logPass',pass)});
  }while(swapped);
  sortedFrom=0;mk({line:null,msg:t5('bDone',pass)});
  return S;
}

/* ---------------- MERGESORT (Alg. 5.1 / 5.2) ---------------- */
function genMerge5(A0){
  const n=A0.length,S=[],nodes=[],stack=[],view=A0.slice();let mv=null;
  const add=(lo,hi,d,v)=>{nodes.push({lo,hi,d,vals:v.slice(),st:'wait'});return nodes.length-1;};
  const mk=o=>S.push({arr:view.slice(),nodes:nodes.map(x=>({...x,vals:x.vals.slice()})),mv:mv?{L:mv.L.slice(),R:mv.R.slice(),res:mv.res.slice(),from:mv.from}:null,stack:stack.slice(),line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||{},log:o.log?{label:o.log,row:view.slice()}:null});
  const root=add(0,n,0,A0);
  mk({line:null,msg:t5('m0'),log:t5('logIn')});
  function merge(l,r){
    stack.push('MERGE(left, right)');
    mv={L:l.slice(),R:r.slice(),res:[],from:null};
    mk({line:['M',1],msg:t5('mRes0')});
    while(mv.L.length&&mv.R.length){
      mv.from=null;
      mk({line:['M',[2,3]],msg:t5('mCmp',mv.L[0],mv.R[0])});
      const takeL=mv.L[0]<=mv.R[0];
      const quiz={q:t5('mQ',mv.L[0],mv.R[0]),opts:[`left[0] = ${mv.L[0]}`,`right[0] = ${mv.R[0]}`],ans:takeL?0:1};
      if(takeL){const v=mv.L.shift();mv.res.push(v);mv.from='L';mk({line:['M',[4,5]],quiz,msg:t5('mTakeL',v,mv.R[0],v===mv.R[0])});}
      else{const v=mv.R.shift();mv.res.push(v);mv.from='R';mk({line:['M',[7,8]],quiz,msg:t5('mTakeR',mv.L[0],v)});}
    }
    const restL=mv.L.length>0,rest=restL?mv.L:mv.R;
    mv.res.push(...rest);const restS=fmtArr(rest);mv.L=[];mv.R=[];mv.from=null;
    mk({line:['M',restL?[9,10]:[11,12]],msg:t5('mRest',restS,fmtArr(mv.res))});
    const res=mv.res.slice();stack.pop();return res;
  }
  function ms(id){
    const nd=nodes[id],len=nd.vals.length;nd.st='active';stack.push(`MERGESORT(${fmtArr(nd.vals)})`);
    if(len<=1){mk({line:['S',[1,2]],msg:t5('msBase',len),vars:{'length(A)':len}});nd.st='done';stack.pop();return nd.vals.slice();}
    const mid=Math.floor(len/2),Lv=nd.vals.slice(0,mid),Rv=nd.vals.slice(mid);
    const Li=add(nd.lo,nd.lo+mid,nd.d+1,Lv),Ri=add(nd.lo+mid,nd.hi,nd.d+1,Rv);
    mk({line:['S',[3,4,5]],msg:t5('msSplit',len,mid,fmtArr(Lv),fmtArr(Rv)),vars:{'length(A)':len,middle:mid}});
    nd.st='split';
    mk({line:['S',6],msg:t5('msRecL',fmtArr(Lv)),vars:{middle:mid}});
    const l=ms(Li);
    nd.st='active';
    mk({line:['S',7],msg:t5('msRecR',fmtArr(l),fmtArr(Rv)),vars:{middle:mid}});
    nd.st='split';const r=ms(Ri);nd.st='active';
    const a=l[l.length-1],b=r[0],need=a>b;
    const quiz={q:t5('msQ',fmtArr(l),fmtArr(r),a,b),opts:[t5('oMergeY'),t5('oMergeN')],ans:need?0:1};
    let res;
    if(need){mk({line:['S',[8,9]],quiz,msg:t5('msNeed',a,b)});res=merge(l,r);mv=null;}
    else{res=l.concat(r);mk({line:['S',[8,10,11]],quiz,msg:t5('msNoNeed',a,b)});}
    nd.vals=res;nd.st='done';view.splice(nd.lo,len,...res);
    mk({line:['S',need?9:11],msg:t5('msRet',fmtArr(res),nd.lo,nd.hi-1),log:t5('logSorted',nd.lo,nd.hi-1)});
    stack.pop();return res;
  }
  ms(root);
  mk({line:null,msg:t5('mDone')});
  return S;
}

/* ---------------- QUICKSORT (Alg. 5.7 / 5.8) ---------------- */
function genQuick5(A0){
  const A=A0.slice(),n=A.length,S=[],stack=[],fin=new Set();let ctx=null;
  const mk=o=>{
    const marks={},ptrs={};const add=(k,c)=>{marks[k]=(marks[k]?marks[k]+' ':'')+c;};const ap=(k,tt)=>{(ptrs[k]=ptrs[k]||[]).push(tt);};
    for(let k=0;k<n;k++){if(fin.has(k))add(k,'final');else if(ctx&&(k<ctx.p||k>ctx.r))add(k,'dim');}
    const V={};
    if(ctx){const{p,r}=ctx;V.p=p;V.r=r;
      if(ctx.q!=null){for(let k=p;k<ctx.q;k++)if(!fin.has(k))add(k,'le');for(let k=ctx.q+1;k<=r;k++)if(!fin.has(k))add(k,'gt');}
      else if(ctx.part){const i=ctx.i,j=ctx.j;
        if(i!=null)for(let k=p;k<=i;k++)add(k,'le');
        if(j!=null)for(let k=i+1;k<j;k++)add(k,'gt');
        add(r,'pivot');if(j!=null&&!ctx.done)add(j,'cur');}
      if(p>=0&&p<n)ap(p,'p');if(r>=0&&r<n)ap(r,'r');
      if(ctx.part){if(ctx.x!=null)V.x=ctx.x;if(ctx.i!=null){V.i=ctx.i;ap(ctx.i,'i');}if(ctx.j!=null&&!ctx.done){V.j=ctx.j;ap(ctx.j,'j');}}
      if(ctx.q!=null){V.q=ctx.q;ap(ctx.q,'q');}}
    for(const[k,c]of Object.entries(o.hl||{}))add(k,c);
    S.push({arr:A.slice(),marks,ptrs,stack:stack.slice(),line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||V,log:o.log?{label:o.log,row:A.slice(),h:o.logH||[]}:null});};
  function partition(p,r){
    stack.push(`PARTITION(A, ${p}, ${r})`);
    const x=A[r];ctx={p,r,part:true,x,i:null,j:null};
    mk({line:['P',1],msg:t5('qP1',r,x)});
    ctx.i=p-1;mk({line:['P',2],msg:t5('qP2',p)});
    for(let j=p;j<=r-1;j++){
      ctx.j=j;
      mk({line:['P',[3,4]],msg:t5('qJ',j,A[j],x)});
      const le=A[j]<=x;
      const quiz={q:t5('qQ',j,A[j],x),opts:[t5('oQY'),t5('oQN')],ans:le?0:1};
      if(le){ctx.i++;const i=ctx.i,a=A[i],b=A[j];A[i]=b;A[j]=a;
        if(i===j)mk({line:['P',[5,6]],quiz,hl:{[i]:'swapped'},msg:t5('qSame',b,x,i)});
        else mk({line:['P',[5,6]],quiz,hl:{[i]:'swapped',[j]:'swapped'},msg:t5('qSwap',b,x,i,j,a),log:t5('logSwap',i,j),logH:[i,j]});
      }else mk({line:['P',4],quiz,msg:t5('qNo',A[j],x)});
    }
    ctx.j=r;ctx.done=true;const q=ctx.i+1;
    const no=numOpts(q,p,r);
    const quiz={q:t5('qPivQ',ctx.i,x),opts:no.opts.map(v=>t5('oIdx',v)),ans:no.ans};
    mk({line:['P',3],msg:t5('qLoopEnd',ctx.i,x)});
    const a=A[q];A[q]=A[r];A[r]=a;ctx.q=q;
    mk({line:['P',7],quiz,hl:{[q]:'pivot',[r]:q===r?'pivot':'swapped'},msg:t5('qPivSwap',q,r,x),log:t5('logPart',p,r,q),logH:[q]});
    fin.add(q);
    mk({line:['P',8],msg:t5('qRet',q,x)});
    stack.pop();return q;
  }
  function qs(p,r){
    stack.push(`QUICKSORT(A, ${p}, ${r})`);ctx={p,r};
    if(p<r){
      mk({line:['Q',1],msg:t5('qCall',p,r)});
      mk({line:['Q',2],msg:t5('qCallP',p,r)});
      const q=partition(p,r);
      ctx={p,r,q};
      mk({line:['Q',3],msg:t5('qLeft',q,p)});
      qs(p,q-1);ctx={p,r,q};
      mk({line:['Q',4],msg:t5('qRight',q,r)});
      qs(q+1,r);
    }else{
      if(p===r)fin.add(p);
      mk({line:['Q',1],msg:t5('qBase',p,r,A[p])});
    }
    stack.pop();
  }
  mk({line:null,msg:t5('q0'),vars:{},log:t5('logIn')});
  qs(0,n-1);ctx=null;for(let k=0;k<n;k++)fin.add(k);
  mk({line:null,msg:t5('qDone'),vars:{}});
  return S;
}

/* ---------------- HEAPSORT (Alg. 5.9–5.11) ---------------- */
function genHeap5(A0){
  const A=A0.slice(),n=A.length,S=[],stack=[];let HS=n,hc={};
  const mk=o=>{const marks={},ptrs={};const add=(k,c)=>{marks[k]=(marks[k]?marks[k]+' ':'')+c;};const ap=(k,tt)=>{(ptrs[k]=ptrs[k]||[]).push(tt);};
    for(let k=HS;k<n;k++)add(k,'final');
    if(hc.i!=null){add(hc.i,'cur');ap(hc.i,'i');}
    if(hc.l!=null&&hc.l<HS){add(hc.l,'cmp');ap(hc.l,'l');}
    if(hc.r!=null&&hc.r<HS){add(hc.r,'cmp');ap(hc.r,'r');}
    if(hc.max!=null)add(hc.max,'max');
    for(const[k,c]of Object.entries(o.hl||{}))add(k,c);
    const V={h:HS};for(const k of['i','l','r','max'])if(hc[k]!=null)V[k]=hc[k];
    S.push({arr:A.slice(),h:HS,marks,ptrs,stack:stack.slice(),line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||V,log:o.log?{label:o.log,row:A.slice(),h:o.logH||[]}:null});};
  function heapify(h,i){
    stack.push(`MAX-HEAPIFY(A, ${h}, ${i})`);
    const l=2*i+1,r=2*i+2;hc={i,l,r};
    let note='';if(l>=h)note=t5('hNoKids',l,h,i);else if(r>=h)note=t5('hNoRight',r,h);
    mk({line:['M',[1,2]],msg:t5('hHeapify',i,A[i],l,r)+note});
    let max=(l<h&&A[l]>A[i])?l:i;if(r<h&&A[r]>A[max])max=r;
    const cand=[i];if(l<h)cand.push(l);if(r<h)cand.push(r);
    const quiz=cand.length>1?{q:t5('hQ'),opts:cand.map(k=>`${k===i?'i':k===l?'l':'r'} = ${k} (A = ${A[k]})`),ans:cand.indexOf(max)}:null;
    hc.max=max;
    const desc=`A[i] = ${A[i]}${l<h?`, A[l] = ${A[l]}`:''}${r<h?`, A[r] = ${A[r]}`:''}`;
    mk({line:['M',[3,4,5,6,7,8]],quiz,msg:cand.length>1?t5('hMax',desc,max,A[max]):t5('hLeaf',i)});
    if(max!==i){const a=A[i],b=A[max];A[i]=b;A[max]=a;
      mk({line:['M',[9,10]],hl:{[i]:'swapped',[max]:'swapped'},msg:t5('hSwap',i,max,b,a),log:t5('logHSwap',i,max),logH:[i,max]});
      hc={i:max};
      mk({line:['M',11],msg:t5('hRec',h,max)});
      stack.pop();heapify(h,max);return;
    }
    mk({line:['M',9],msg:t5('hOk',i)});
    stack.pop();hc={};
  }
  mk({line:null,msg:t5('h0'),vars:{},log:t5('logIn')});
  stack.push('HEAPSORT(A)');
  mk({line:['H',1],msg:t5('h1')});
  stack.push('BUILD-MAX-HEAP(A)');HS=n;
  mk({line:['B',1],msg:t5('hB1',n)});
  for(let i=Math.floor(n/2);i>=1;i--){hc={i:i-1};mk({line:['B',[2,3]],msg:t5('hB2',i,n,Math.floor(n/2))});heapify(n,i-1);}
  stack.pop();hc={};
  mk({line:['H',1],msg:t5('hBuilt',A[0]),log:t5('logBuilt')});
  for(let i=n-1;i>=1;i--){
    hc={};mk({line:['H',2],msg:t5('hRoot',i,A[0])});
    const a=A[0];A[0]=A[i];A[i]=a;HS=i;
    mk({line:['H',3],hl:{0:'swapped',[i]:'swapped'},quiz:i===n-1?{q:t5('hRootQ',i),opts:[t5('oR1'),t5('oR2'),t5('oR3')],ans:0}:null,msg:t5('hRootSwap',i,a,A[0]),log:t5('logRoot',i),logH:[0,i]});
    mk({line:['H',4],msg:t5('hH4',i)});
    heapify(i,0);
  }
  stack.pop();HS=0;hc={};
  mk({line:null,msg:t5('hDone'),vars:{}});
  return S;
}

/* ---------------- COUNTINGSORT (Alg. 5.14) ---------------- */
function genCount5(A0){
  const A=A0.slice(),n=A.length,k=Math.max(...A),S=[];let C=new Array(k+1).fill(null),B=new Array(n).fill(null);
  const mk=o=>S.push({arr:A.slice(),C:C.slice(),B:B.slice(),k,hA:o.hA,hC:o.hC,hC2:o.hC2,hB:o.hB,line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||{},log:o.log?{label:o.log,row:(o.logRow||C).slice()}:null});
  mk({line:null,msg:t5('c0',k),vars:{k,'length(A)':n}});
  C=new Array(k+1).fill(0);
  mk({line:['C',[1,2]],msg:t5('cInit',k),vars:{k}});
  for(let j=0;j<n;j++){const v=A[j],old=C[v];const no=numOpts(old+1,0,n);C[v]++;
    mk({line:['C',[3,4]],hA:j,hC:v,quiz:{q:t5('cQ',j,v,old),opts:no.opts.map(String),ans:no.ans},vars:{j,'A[j]':v},msg:t5('cInc',j,v,C[v])});}
  mk({line:['C',4],msg:t5('cCounted'),log:t5('logC1')});
  for(let i=1;i<=k;i++){const a=C[i],b=C[i-1],s=a+b;const no=numOpts(s,0,n);C[i]=s;
    mk({line:['C',[5,6]],hC:i,hC2:i-1,quiz:{q:t5('cPQ',i,a,b),opts:no.opts.map(String),ans:no.ans},vars:{i},msg:t5('cPre',i,a,b,s)});}
  mk({line:['C',6],msg:t5('cPreDone'),log:t5('logC2')});
  for(let j=n-1;j>=0;j--){const v=A[j],pos=C[v]-1;const no=numOpts(pos,0,n-1);B[pos]=v;
    mk({line:['C',[7,8]],hA:j,hC:v,hB:pos,quiz:{q:t5('cPlQ',j,v,C[v]),opts:no.opts.map(x=>`B[${x}]`),ans:no.ans},vars:{j,'A[j]':v,'C[A[j]]':C[v]},msg:t5('cPl',j,v,C[v],pos)});
    C[v]--;
    mk({line:['C',9],hA:j,hC:v,hB:pos,vars:{j,'C[A[j]]':C[v]},msg:t5('cDec',v,C[v])});}
  mk({line:null,msg:t5('cDone',fmtArr(B)),log:t5('logB'),logRow:B});
  return S;
}

/* ---------------- RADIXSORT (Alg. 5.15) ---------------- */
function genRadix5(A0){
  const S=[],d=Math.max(...A0.map(x=>String(x).length));let cur=A0.slice();const cols=[cur.slice()];let buckets=null,pass=0;
  const dig=(x,i)=>Math.floor(x/Math.pow(10,i-1))%10;const pad=x=>String(x).padStart(d,'0');
  const mk=o=>S.push({arr:cur.slice(),cols:cols.map(c=>c.slice()),d,pass,hRow:o.hRow,newB:o.newB,buckets:buckets?buckets.map(b=>b.slice()):null,line:o.line,msg:o.msg,quiz:o.quiz,vars:o.vars||{d,i:pass||'–'},log:o.log?{label:o.log,row:cur.map(pad)}:null});
  mk({line:null,msg:t5('r0',d),log:t5('logIn')});
  for(let i=1;i<=d;i++){
    pass=i;buckets=Array.from({length:10},()=>[]);const nm=t5('rName',i);
    mk({line:['R',1],msg:t5('rPass',i,nm)});
    cur.forEach((x,idx)=>{const g=dig(x,i);buckets[g].push(x);mk({line:['R',2],hRow:idx,newB:[g,buckets[g].length-1],msg:t5('rDist',pad(x),i,g)});});
    const correct=buckets.flat(),unstable=buckets.map(b=>b.slice().reverse()).flat(),sorted=cur.slice().sort((a,b)=>a-b);
    const cands=[correct];for(const c of[unstable,sorted,cur])if(!cands.some(o=>o.join()===c.join()))cands.push(c);
    const opts=cands.slice(0,3),rot=i%opts.length,ord=opts.slice(rot).concat(opts.slice(0,rot));
    const quiz={q:t5('rQ',nm),opts:ord.map(o=>o.map(pad).join(', ')),ans:ord.findIndex(o=>o.join()===correct.join())};
    cur=correct;cols.push(cur.slice());
    mk({line:['R',2],quiz,msg:t5('rCollect'),log:t5('logR',nm)});
    buckets=null;
  }
  mk({line:null,msg:t5('rDone',d)});
  return S;
}


/* ---------- Kapitel 5: Registrierung ---------- */
const P5=(v,o)=>parseInts(v.A,Object.assign({min:2,max:12,lo:-99,hi:99},o||{}));
const lg5=items=>legend(items.map(([c,k])=>[c,t5(k)]));
function partitionSim(A0){const A=A0.slice(),r=A.length-1,x=A[r];let i=-1;for(let j=0;j<r;j++)if(A[j]<=x){i++;[A[i],A[j]]=[A[j],A[i]];}[A[i+1],A[r]]=[A[r],A[i+1]];return {A,q:i+1};}
function isMaxHeap(A){for(let i=1;i<A.length;i++)if(A[(i-1)>>1]<A[i])return false;return true;}
function mergeSim(l,r){const res=[];l=l.slice();r=r.slice();while(l.length&&r.length)res.push(l[0]<=r[0]?l.shift():r.shift());return res.concat(l,r);}
function buildHeapSim(A0){const A=A0.slice(),n=A.length;const hp=i=>{const l=2*i+1,r=2*i+2;let m=(l<n&&A[l]>A[i])?l:i;if(r<n&&A[r]>A[m])m=r;if(m!==i){[A[i],A[m]]=[A[m],A[i]];hp(m);}};for(let i=Math.floor(n/2);i>=1;i--)hp(i-1);return A;}
const distinctArr=(n,lo,hi)=>{const s=new Set();while(s.size<n)s.add(rnd(lo,hi));return [...s];};

chapter(5,L('Сортировка','Sortieren','Sorting'),[
 {id:'mergesort',sec:'5.1',title:'Mergesort',ref:'S. 88–93, Alg. 5.1/5.2',facts:()=>ALG5.merge.facts(),
  theory:()=>`<p>${t5('iMerge')}</p>`+tr(`<p><b>Analyse:</b> T(n) = 2T(n/2) + Θ(n) → Mastertheorem Fall 2 → <b>Θ(n lg n)</b> во всех случаях. MERGE требует дополнительный массив → память Θ(n), <b>не in-place</b>. Из-за <code>&lt;=</code> в MERGE (при равенстве берём левый) — <b>stabil</b>.</p><p>Особенность Skript (строка 8): если <code>left[last] ≤ right[first]</code>, MERGE не нужен — части просто склеиваются. Для уже отсортированного массива MERGE вообще не вызывается.</p>`,
   `<p><b>Analyse:</b> T(n) = 2T(n/2) + Θ(n) → Mastertheorem Fall 2 → <b>Θ(n lg n)</b> in allen Fällen. MERGE braucht ein Zusatzfeld → Speicher Θ(n), <b>nicht in-place</b>. Wegen <code>&lt;=</code> in MERGE (bei Gleichheit links zuerst) <b>stabil</b>.</p><p>Besonderheit im Skript (Zeile 8): gilt <code>left[last] ≤ right[first]</code>, ist kein MERGE nötig — die Teile werden nur aneinandergehängt. Bei einem schon sortierten Feld wird MERGE nie aufgerufen.</p>`,
   `<p><b>Analysis:</b> T(n) = 2T(n/2) + Θ(n) → master theorem case 2 → <b>Θ(n lg n)</b> in all cases. MERGE needs an extra array → Θ(n) memory, <b>not in-place</b>. Because of <code>&lt;=</code> in MERGE (ties take the left one) it is <b>stable</b>.</p><p>Special feature in the notes (line 8): if <code>left[last] ≤ right[first]</code>, no MERGE is needed — the parts are just appended. On an already sorted array MERGE is never called.</p>`),
  trainer:{blocks:null,inputs:[{id:'A',label:L('Массив A','Feld A','Array A')}],
   presets:[{label:L('Пример Skript','Skript-Beispiel','Notes example'),v:{A:'1, 9, 0, 5, 6, 7, 8, 2, 4, 3'}},{label:'KV A5',v:{A:'10, 5, 23, 5, 12, 7, 1, 13, 4, 18'}},{label:L('Aufgabe 5.9 Nr. 1','Aufgabe 5.9 Nr. 1','Exercise 5.9 no. 1'),v:{A:'0, 6, 4, 13, 12, 7, 1, 10, 23, 13'}},{label:L('Уже отсортирован','Schon sortiert','Already sorted'),v:{A:'1, 2, 3, 4, 5, 6'}}],
   gen:v=>genMerge5(P5(v)),stage:s=>STAGE5.merge(s),logTitle:L('Verlauf: отсортированные части','Verlauf: sortierte Teilfelder','Trace: sorted parts')},
  quiz:[
   {q:L('Рекуррентное уравнение Mergesort и результат?','Rekursionsgleichung von Mergesort und Ergebnis?','Recurrence of mergesort and result?'),opts:['T(n) = 2T(n/2) + Θ(n) → Θ(n lg n)','T(n) = T(n/2) + Θ(1) → Θ(lg n)','T(n) = T(n−1) + Θ(n) → Θ(n²)'],ans:0,expl:L('Два вызова на половинах + MERGE за Θ(n). a = 2, b = 2, γ = 1, f(n) = Θ(n¹) → Fall 2.','Zwei Aufrufe auf Hälften + MERGE in Θ(n). a = 2, b = 2, γ = 1, f(n) = Θ(n¹) → Fall 2.','Two calls on halves + MERGE in Θ(n). a = 2, b = 2, γ = 1 → case 2.')},
   {q:L('Что происходит в Mergesort (Skript), если массив уже отсортирован?','Was passiert bei Mergesort (Skript), wenn das Feld schon sortiert ist? (Aufgabe 5.9 Nr. 6)','What happens in mergesort (notes) if the array is already sorted?'),opts:[L('Делится как обычно, но MERGE не вызывается — части просто склеиваются (строка 8)','Es wird normal geteilt, aber MERGE wird nie aufgerufen — nur angehängt (Zeile 8)','It splits as usual, but MERGE is never called — parts are just appended (line 8)'),L('Алгоритм сразу заканчивается после первой проверки','Der Algorithmus endet sofort nach der ersten Prüfung','The algorithm stops after the first check'),L('Время становится Θ(n²)','Die Laufzeit wird Θ(n²)','The running time becomes Θ(n²)')],ans:0},
   {q:L('Mergesort stabil? in-place?','Ist Mergesort stabil? in-place?','Is mergesort stable? in-place?'),opts:[L('stabil, не in-place (Θ(n) доп. памяти)','stabil, nicht in-place (Θ(n) Zusatzspeicher)','stable, not in-place (Θ(n) extra memory)'),L('не stabil, in-place','nicht stabil, in-place','not stable, in-place'),L('stabil и in-place','stabil und in-place','stable and in-place')],ans:0},
   {gen:()=>{const l=distinctArr(3,0,20).sort((a,b)=>a-b),r=distinctArr(3,0,20).sort((a,b)=>a-b);const res=mergeSim(l,r);const sol=res.join(', ');
     return {q:tr(`MERGE(left = [${l}], right = [${r}]). Какой result? (через запятую)`,`MERGE(left = [${l}], right = [${r}]). Wie lautet result? (mit Kommas)`,`MERGE(left = [${l}], right = [${r}]). What is result? (comma-separated)`),sol,check:x=>{try{return parseInts(x).join()===res.join();}catch(e){return false;}},ph:'1, 2, 3, …',expl:tr('Каждый раз сравниваем left[0] и right[0], меньший (при равенстве левый) переносим в result. Остаток добавляем целиком.','Immer left[0] mit right[0] vergleichen, den kleineren (bei Gleichheit links) in result übernehmen. Den Rest am Ende komplett anhängen.','Always compare left[0] with right[0], move the smaller (left on ties) to result. Append the rest at the end.')};}},
   {gen:()=>{const n=rnd(5,11),mid=Math.floor(n/2);const A=distinctArr(n,0,30);return {q:tr(`MERGESORT, A = [${A}] (n = ${n}). На какие части делит первый вызов?`,`MERGESORT, A = [${A}] (n = ${n}). In welche Teile teilt der erste Aufruf?`,`MERGESORT, A = [${A}] (n = ${n}). How does the first call split?`),...(()=>{const o=[[mid,n-mid],[n-mid,mid],[mid+1,n-mid-1]].filter((x,i,a)=>a.findIndex(y=>y[0]===x[0])===i);const opts=o.map(([a])=>`[${A.slice(0,a)}] | [${A.slice(a)}]`);return {opts,ans:0};})(),expl:tr(`middle = ⌊${n}/2⌋ = ${mid}: left = A[0..${mid-1}], right = A[${mid}..${n-1}].`,`middle = ⌊${n}/2⌋ = ${mid}: left = A[0..${mid-1}], right = A[${mid}..${n-1}].`,`middle = ⌊${n}/2⌋ = ${mid}: left = A[0..${mid-1}], right = A[${mid}..${n-1}].`)};}}]},
 {id:'quicksort',sec:'5.2',title:'Quicksort',ref:'S. 94–98, Alg. 5.7/5.8',facts:()=>ALG5.quick.facts(),
  theory:()=>`<p>${t5('iQuick')}</p>`+tr(`<p><b>Worst Case</b> Θ(n²): Pivot всегда минимум или максимум — например, массив <b>уже отсортирован</b> (по возрастанию или убыванию) или все элементы одинаковы. Тогда деление n−1 | 0: T(n) = T(n−1) + Θ(n).</p><p><b>Best/Average</b> Θ(n lg n): деление примерно пополам, T(n) = 2T(n/2) + Θ(n). Память Θ(lg n) из-за рекурсии. In-place, <b>не stabil</b>.</p>`,
   `<p><b>Worst Case</b> Θ(n²): Pivot ist immer Minimum oder Maximum — z. B. das Feld ist <b>schon sortiert</b> (auf- oder absteigend) oder alle Elemente sind gleich. Dann Aufteilung n−1 | 0: T(n) = T(n−1) + Θ(n).</p><p><b>Best/Average</b> Θ(n lg n): Aufteilung etwa in der Mitte, T(n) = 2T(n/2) + Θ(n). Speicher Θ(lg n) wegen Rekursion. In-place, <b>nicht stabil</b>.</p>`,
   `<p><b>Worst case</b> Θ(n²): the pivot is always the minimum or maximum — e.g. the array is <b>already sorted</b> (ascending or descending) or all elements are equal. Then the split is n−1 | 0: T(n) = T(n−1) + Θ(n).</p><p><b>Best/average</b> Θ(n lg n): split roughly in the middle, T(n) = 2T(n/2) + Θ(n). Memory Θ(lg n) due to recursion. In-place, <b>not stable</b>.</p>`),
  trainer:{blocks:null,inputs:[{id:'A',label:L('Массив A','Feld A','Array A')}],
   presets:[{label:L('Пример Skript','Skript-Beispiel','Notes example'),v:{A:'2, 8, 7, 1, 3, 5, 6, 4'}},{label:L('Aufgabe 5.9 Nr. 2','Aufgabe 5.9 Nr. 2','Exercise 5.9 no. 2'),v:{A:'0, 6, 4, 13, 12, 7, 1, 10, 23, 13'}},{label:'Worst Case (KV A4)',v:{A:'1, 2, 3, 4, 5, 6'}},{label:'Best Case (KV A4)',v:{A:'1, 3, 2, 6, 5, 4'}},{label:L('Все одинаковы','Alle gleich','All equal'),v:{A:'5, 5, 5, 5, 5'}}],
   gen:v=>genQuick5(P5(v)),stage:s=>STAGE5.quick(s),logTitle:L('Verlauf: обмены и PARTITION','Verlauf: Tausche und PARTITION','Trace: swaps and PARTITION')},
  quiz:[
   {q:L('KV A4.1: при каких входных данных время Quicksort максимально?','KV A4.1: Für welche Eingaben ist die Laufzeit von QUICKSORT maximal?','KV A4.1: for which inputs is quicksort\'s running time maximal?'),opts:[L('Уже отсортированный массив (Pivot = A[r] всегда max/min)','Schon sortiertes Feld (Pivot = A[r] immer Max/Min)','Already sorted array (pivot = A[r] is always max/min)'),L('Случайный массив','Zufälliges Feld','Random array'),L('Массив, где Pivot всегда медиана','Feld, bei dem der Pivot immer der Median ist','Array where the pivot is always the median')],ans:0,expl:L('Пример 6 значений: 1, 2, 3, 4, 5, 6. Деление n−1 | 0 → T(n) = T(n−1) + Θ(n) = Θ(n²).','Beispiel mit 6 Werten: 1, 2, 3, 4, 5, 6. Aufteilung n−1 | 0 → T(n) = T(n−1) + Θ(n) = Θ(n²).','Example: 1, 2, 3, 4, 5, 6. Split n−1 | 0 → Θ(n²).')},
   {q:L('Quicksort: Worst Case / Average Case?','QUICKSORT: Worst Case / Average Case?','Quicksort: worst / average case?'),opts:['Θ(n²) / Θ(n lg n)','Θ(n lg n) / Θ(n lg n)','Θ(n²) / Θ(n²)'],ans:0},
   {q:L('Aufgabe 5.9 Nr. 8: как PARTITION делит массив из одинаковых элементов?','Aufgabe 5.9 Nr. 8: Wie teilt PARTITION ein Feld aus lauter gleichen Einträgen?','Exercise 5.9 no. 8: how does PARTITION split an array of identical entries?'),opts:[L('n−1 | 0: все A[j] ≤ x, q = r → Θ(n²)','n−1 | 0: alle A[j] ≤ x, q = r → Θ(n²)','n−1 | 0: all A[j] ≤ x, q = r → Θ(n²)'),L('Пополам → Θ(n lg n)','In der Mitte → Θ(n lg n)','In half → Θ(n lg n)'),L('0 | n−1, q = p','0 | n−1, q = p','0 | n−1, q = p')],ans:0},
   {q:L('Aufgabe 5.9 Nr. 9: что изменить, чтобы сортировать по убыванию?','Aufgabe 5.9 Nr. 9: Was ändern, um absteigend zu sortieren?','Exercise 5.9 no. 9: what to change to sort descending?'),opts:[L('В PARTITION строка 4: A[j] ≥ x вместо A[j] ≤ x','In PARTITION Zeile 4: A[j] ≥ x statt A[j] ≤ x','In PARTITION line 4: A[j] ≥ x instead of A[j] ≤ x'),L('Брать Pivot A[p]','Pivot A[p] nehmen','Use pivot A[p]'),L('Поменять местами рекурсивные вызовы','Rekursive Aufrufe vertauschen','Swap the recursive calls')],ans:0},
   {gen:()=>{const A=distinctArr(rnd(6,8),1,30);const R=partitionSim(A);const no=numOpts(R.q,0,A.length-1);return {q:tr(`PARTITION(A, 0, ${A.length-1}) для A = [${A}]. Pivot x = ${A[A.length-1]}. Какой индекс q вернётся?`,`PARTITION(A, 0, ${A.length-1}) für A = [${A}]. Pivot x = ${A[A.length-1]}. Welcher Index q wird zurückgegeben?`,`PARTITION(A, 0, ${A.length-1}) for A = [${A}]. Pivot x = ${A[A.length-1]}. Which index q is returned?`),opts:no.opts,ans:no.ans,expl:tr(`Элементов ≤ ${A[A.length-1]} перед ним: ${R.q} → q = ${R.q}. После PARTITION: [${R.A}].`,`Elemente ≤ ${A[A.length-1]} davor: ${R.q} → q = ${R.q}. Nach PARTITION: [${R.A}].`,`Elements ≤ ${A[A.length-1]} before it: ${R.q} → q = ${R.q}. After PARTITION: [${R.A}].`)};}},
   {gen:()=>{const A=distinctArr(6,1,30);const R=partitionSim(A);const s=A.slice().sort((a,b)=>a-b);const x=A[5];const naive=A.slice(0,5).filter(v=>v<=x).concat([x],A.slice(0,5).filter(v=>v>x));
     const w=[s,naive].filter(o=>o.join()!==R.A.join()).map(o=>'['+o+']');while(w.length<2)w.push('['+A.slice().reverse()+']');return mc(tr(`Как выглядит A = [${A}] после PARTITION(A, 0, 5)?`,`Wie sieht A = [${A}] nach PARTITION(A, 0, 5) aus?`,`What does A = [${A}] look like after PARTITION(A, 0, 5)?`),'['+R.A+']',w.slice(0,2),tr('Проиграй PARTITION в тренажёре: j идёт слева направо, при A[j] ≤ x увеличиваем i и меняем A[i] ↔ A[j]; в конце Pivot на i + 1.','Spiel PARTITION im Trainer durch: j läuft von links nach rechts, bei A[j] ≤ x wird i erhöht und A[i] ↔ A[j] getauscht; am Ende Pivot auf i + 1.','Replay PARTITION in the trainer: j runs left to right; if A[j] ≤ x, increment i and swap A[i] ↔ A[j]; finally pivot to i + 1.'));}}]},
 {id:'heapsort',sec:'5.3',title:'Heapsort',ref:'S. 98–104, Alg. 5.9–5.11',facts:()=>ALG5.heap.facts(),
  theory:()=>`<p>${t5('iHeap')}</p>`+tr(`<div class="def"><b>Heap als Feld</b> (индексы с 0): дети i → <b>2i + 1</b> и <b>2i + 2</b>, родитель → <b>⌊(i − 1)/2⌋</b>. Max-Heap: A[parent(i)] ≥ A[i].</div><p>BUILD-MAX-HEAP — O(n), каждый из n − 1 шагов MAX-HEAPIFY — O(lg n) → всего <b>O(n lg n)</b>. In-place, не stabil. Heap высоты h содержит от 2<sup>h</sup> до 2<sup>h+1</sup> − 1 элементов.</p>`,
   `<div class="def"><b>Heap als Feld</b> (Index ab 0): Kinder von i → <b>2i + 1</b> und <b>2i + 2</b>, Vater → <b>⌊(i − 1)/2⌋</b>. Max-Heap: A[parent(i)] ≥ A[i].</div><p>BUILD-MAX-HEAP in O(n), jeder der n − 1 MAX-HEAPIFY-Schritte O(lg n) → insgesamt <b>O(n lg n)</b>. In-place, nicht stabil. Ein Heap der Höhe h hat zwischen 2<sup>h</sup> und 2<sup>h+1</sup> − 1 Elemente.</p>`,
   `<div class="def"><b>Heap as array</b> (0-based): children of i → <b>2i + 1</b> and <b>2i + 2</b>, parent → <b>⌊(i − 1)/2⌋</b>. Max-heap: A[parent(i)] ≥ A[i].</div><p>BUILD-MAX-HEAP in O(n), each of the n − 1 MAX-HEAPIFY steps O(lg n) → <b>O(n lg n)</b> total. In-place, not stable. A heap of height h has between 2<sup>h</sup> and 2<sup>h+1</sup> − 1 elements.</p>`),
  trainer:{blocks:null,inputs:[{id:'A',label:L('Массив A','Feld A','Array A')}],
   presets:[{label:'Blatt 7 A9',v:{A:'2, 1, 8, 5, 4, 7, 0, 3, 9'}},{label:L('Aufgabe 5.9 Nr. 17','Aufgabe 5.9 Nr. 17','Exercise 5.9 no. 17'),v:{A:'5, 3, 17, 10, 84, 19, 6, 22, 9'}},{label:L('Aufgabe 5.9 Nr. 3','Aufgabe 5.9 Nr. 3','Exercise 5.9 no. 3'),v:{A:'0, 6, 4, 13, 12, 7, 1, 10, 23, 13'}}],
   gen:v=>genHeap5(P5(v,{max:15})),stage:s=>STAGE5.heap(s),logTitle:L('Verlauf: массив после каждого обмена','Verlauf: Feld nach jedem Tausch','Trace: array after each swap')},
  quiz:[
   {q:L('Индексы детей и родителя узла i в Heap-массиве (с 0)?','Indizes der Kinder und des Vaters von Knoten i im Heap-Feld (ab 0)?','Children and parent indices of node i in a 0-based heap array?'),opts:['2i + 1, 2i + 2, ⌊(i − 1)/2⌋','2i, 2i + 1, ⌊i/2⌋','i + 1, i + 2, i − 1'],ans:0},
   {q:L('Aufgabe 5.9 Nr. 16: массив отсортирован по убыванию. Это Max-Heap?','Aufgabe 5.9 Nr. 16: Ein Feld ist absteigend sortiert. Ist es ein Max-Heap?','Exercise 5.9 no. 16: an array is sorted descending. Is it a max-heap?'),opts:[L('Да: каждый родитель стоит раньше детей, значит ≥','Ja: jeder Vater steht vor seinen Kindern, also ≥','Yes: every parent comes before its children, so ≥'),L('Нет','Nein','No'),L('Только при чётном n','Nur bei geradem n','Only for even n')],ans:0},
   {q:L('Aufgabe 5.9 Nr. 15: должен ли Max-Heap как массив быть отсортирован?','Aufgabe 5.9 Nr. 15: Muss ein Max-Heap als Feld sortiert sein?','Exercise 5.9 no. 15: must a max-heap be sorted as an array?'),opts:[L('Нет, например [9, 5, 8, 1, 4]','Nein, z. B. [9, 5, 8, 1, 4]','No, e.g. [9, 5, 8, 1, 4]'),L('Да, по убыванию','Ja, absteigend','Yes, descending'),L('Да, по возрастанию','Ja, aufsteigend','Yes, ascending')],ans:0},
   {q:L('Aufgabe 5.9 Nr. 11: сколько элементов в Heap высоты h?','Aufgabe 5.9 Nr. 11: Wie viele Elemente hat ein Heap der Höhe h?','Exercise 5.9 no. 11: how many elements does a heap of height h have?'),opts:[L('минимум 2^h, максимум 2^(h+1) − 1','mindestens 2^h, höchstens 2^(h+1) − 1','at least 2^h, at most 2^(h+1) − 1'),L('ровно 2^h','genau 2^h','exactly 2^h'),L('минимум h, максимум 2h','mindestens h, höchstens 2h','at least h, at most 2h')],ans:0},
   {gen:()=>{const n=rnd(6,8);let A=distinctArr(n,1,40);if(Math.random()<.5)A=buildHeapSim(A);const ok=isMaxHeap(A);let bad='';if(!ok)for(let i=1;i<n;i++)if(A[(i-1)>>1]<A[i]){bad=tr(`например A[${(i-1)>>1}] = ${A[(i-1)>>1]} < A[${i}] = ${A[i]}`,`z. B. A[${(i-1)>>1}] = ${A[(i-1)>>1]} < A[${i}] = ${A[i]}`,`e.g. A[${(i-1)>>1}] = ${A[(i-1)>>1]} < A[${i}] = ${A[i]}`);break;}
     return {q:tr(`A = [${A}]. Это Max-Heap?`,`A = [${A}]. Ist das ein Max-Heap?`,`A = [${A}]. Is this a max-heap?`),opts:[UI.yes,UI.no],ans:ok?0:1,expl:ok?tr('Для всех i: A[⌊(i−1)/2⌋] ≥ A[i].','Für alle i: A[⌊(i−1)/2⌋] ≥ A[i].','For all i: A[⌊(i−1)/2⌋] ≥ A[i].'):bad};}},
   {gen:()=>{const A=distinctArr(rnd(6,8),1,40);const H=buildHeapSim(A);const w1=A.slice().sort((a,b)=>b-a),w2=H.slice();[w2[1],w2[2]]=[w2[2],w2[1]];const ws=[w1,w2].filter(o=>o.join()!==H.join()).map(o=>'['+o+']');while(ws.length<2)ws.push('['+A+']');
     return mc(tr(`Результат BUILD-MAX-HEAP для A = [${A}]?`,`Ergebnis von BUILD-MAX-HEAP für A = [${A}]?`,`Result of BUILD-MAX-HEAP for A = [${A}]?`),'['+H+']',ws.slice(0,2),tr('MAX-HEAPIFY для i = ⌊n/2⌋ − 1 … 0 (в Skript: i = ⌊h/2⌋ down to 1, вызов с i − 1). Проверь в тренажёре.','MAX-HEAPIFY für i = ⌊n/2⌋ − 1 … 0 (im Skript: i = ⌊h/2⌋ down to 1, Aufruf mit i − 1). Im Trainer nachprüfen.','MAX-HEAPIFY for i = ⌊n/2⌋ − 1 … 0. Check it in the trainer.'));}}]},
 {id:'bubblesort',sec:'5.4',title:'Bubblesort',ref:'S. 104–105, Alg. 5.13',facts:()=>ALG5.bubble.facts(),
  theory:()=>`<p>${t5('iBubble')}</p>`+tr('<p>Skript: Bubblesort хуже Insertion-Sort, в практике использовать нет смысла (Aufgabe 5.9 Nr. 20). Worst Case: n − 1 проходов по n − 1 сравнений → Θ(n²).</p>','<p>Skript: Bubblesort ist schlechter als Insertion-Sort, in der Praxis gibt es keinen Grund dafür (Aufgabe 5.9 Nr. 20). Worst Case: n − 1 Durchläufe mit je n − 1 Vergleichen → Θ(n²).</p>','<p>Notes: bubblesort is worse than insertion sort; no reason to use it in practice. Worst case: n − 1 passes of n − 1 comparisons → Θ(n²).</p>'),
  trainer:{blocks:null,inputs:[{id:'A',label:L('Массив A','Feld A','Array A')}],
   presets:[{label:L('Пример','Beispiel','Example'),v:{A:'5, 1, 4, 2, 8, 3'}},{label:L('Aufgabe 5.9 Nr. 4','Aufgabe 5.9 Nr. 4','Exercise 5.9 no. 4'),v:{A:'0, 6, 4, 13, 12, 7, 1, 10, 23, 13'}},{label:'Best Case',v:{A:'1, 2, 3, 4, 5'}}],
   gen:v=>genBubble5(P5(v,{max:10})),stage:s=>STAGE5.bubble(s),logTitle:L('Verlauf: массив после каждого прохода','Verlauf: Feld nach jedem Durchlauf','Trace: array after each pass')},
  quiz:[
   {q:L('Почему Bubblesort — плохой алгоритм (Aufgabe 5.9 Nr. 20)?','Warum ist Bubblesort kein gutes Verfahren (Aufgabe 5.9 Nr. 20)?','Why is bubblesort a poor algorithm?'),opts:[L('Θ(n²) сравнений и очень много обменов соседей; Insertion-Sort быстрее','Θ(n²) Vergleiche und sehr viele Nachbartausche; Insertion-Sort ist schneller','Θ(n²) comparisons and many neighbour swaps; insertion sort is faster'),L('Он не stabil','Es ist nicht stabil','It is not stable'),L('Он требует Θ(n) памяти','Es braucht Θ(n) Speicher','It needs Θ(n) memory')],ans:0},
   {q:L('Best Case Bubblesort (с флагом swapped)?','Best Case von Bubblesort (mit swapped-Flag)?','Best case of bubblesort (with swapped flag)?'),opts:['Θ(n)','Θ(n lg n)','Θ(n²)'],ans:0,expl:L('Отсортированный массив: один проход без обменов, swapped = false → стоп.','Sortiertes Feld: ein Durchlauf ohne Tausch, swapped = false → Ende.','Sorted array: one pass without swaps → stop.')},
   {gen:()=>{const A=distinctArr(6,1,20);const B=A.slice();for(let i=0;i<5;i++)if(B[i]>B[i+1])[B[i],B[i+1]]=[B[i+1],B[i]];const s=A.slice().sort((a,b)=>a-b);const ws=[s,A].filter(o=>o.join()!==B.join()).map(o=>'['+o+']');while(ws.length<2)ws.push('['+A.slice().reverse()+']');
     return mc(tr(`A = [${A}]. Как выглядит A после первого прохода Bubblesort?`,`A = [${A}]. Wie sieht A nach dem ersten Durchlauf von Bubblesort aus?`,`A = [${A}]. What is A after the first bubblesort pass?`),'['+B+']',ws.slice(0,2),tr('После первого прохода максимум стоит в конце.','Nach dem ersten Durchlauf steht das Maximum am Ende.','After the first pass the maximum is at the end.'));}}]},
 {id:'vergleich',sec:'5.5–5.6',title:L('Сравнение и нижняя граница Ω(n lg n)','Vergleich und untere Schranke Ω(n lg n)','Comparison and lower bound Ω(n lg n)'),ref:'S. 105–108, Tab. 5.1, Abb. 5.11',
  facts:[L('Вергляйх-сортировка ≥ Ω(n lg n)','Vergleichsbasiert ≥ Ω(n lg n)','Comparison sort ≥ Ω(n lg n)'),L('Entscheidungsbaum: n! листьев','Entscheidungsbaum: n! Blätter','Decision tree: n! leaves'),L('Merge/Heap — оптимальны','Merge/Heap optimal','Merge/heap are optimal')],
  theory:()=>table([tr('Алгоритм','Verfahren','Algorithm'),'Avg.','Worst','Best',tr('Память','Speicher','Memory'),'Stabil','In-place'],[
    ['Bubblesort','Θ(n²)','Θ(n²)','Θ(n)','Θ(1)',tr('да','ja','yes'),tr('да','ja','yes')],['Insertion-Sort','Θ(n²)','Θ(n²)','Θ(n)','Θ(1)',tr('да','ja','yes'),tr('да','ja','yes')],
    ['Mergesort','Θ(n lg n)','Θ(n lg n)','Θ(n lg n)','Θ(n)',tr('да','ja','yes'),tr('нет','nein','no')],['Heapsort','Θ(n lg n)','Θ(n lg n)','Θ(n)','Θ(lg n)',tr('нет','nein','no'),tr('да','ja','yes')],
    ['Quicksort','Θ(n lg n)','Θ(n²)','Θ(n lg n)','Θ(lg n)',tr('зависит от реализации','implementierungsabhängig','depends'),tr('да','ja','yes')],
    ['Countingsort','Θ(n + k)','Θ(n + k)','Θ(n + k)','Θ(n + k)',tr('да','ja','yes'),tr('нет','nein','no')],['Radixsort','Θ(d(n + k))','Θ(d(n + k))','Θ(d(n + k))','Θ(n + k)',tr('да','ja','yes'),tr('нет','nein','no')]],{rowHead:true})+
    tr(`<p style="margin-top:10px"><b>Theorem 5.6.1:</b> любой сортировке на сравнениях нужно в Worst Case <b>Ω(n lg n)</b> сравнений. Доказательство: Entscheidungsbaum должен иметь все <b>n!</b> перестановок как листья; бинарное дерево высоты h имеет ≤ 2<sup>h</sup> листьев → n! ≤ 2<sup>v(n)</sup> → v(n) ≥ lg(n!) = Θ(n lg n) (Stirling). Пример Abb. 5.11: [6, 4, 5] — 3 сравнения, [7, 8, 9] — только 2.</p><p>Countingsort и Radixsort <b>не</b> сравнивают элементы → могут быть линейными.</p>`,
     `<p style="margin-top:10px"><b>Theorem 5.6.1:</b> Jedes vergleichsbasierte Verfahren braucht im Worst Case <b>Ω(n lg n)</b> Vergleiche. Beweis: Der Entscheidungsbaum muss alle <b>n!</b> Permutationen als Blätter haben; ein Binärbaum der Höhe h hat ≤ 2<sup>h</sup> Blätter → n! ≤ 2<sup>v(n)</sup> → v(n) ≥ lg(n!) = Θ(n lg n) (Stirling). Beispiel Abb. 5.11: [6, 4, 5] braucht 3 Vergleiche, [7, 8, 9] nur 2.</p><p>Countingsort und Radixsort vergleichen <b>nicht</b> → können linear sein.</p>`,
     `<p style="margin-top:10px"><b>Theorem 5.6.1:</b> every comparison sort needs <b>Ω(n lg n)</b> comparisons in the worst case. Proof: the decision tree needs all <b>n!</b> permutations as leaves; a binary tree of height h has ≤ 2<sup>h</sup> leaves → n! ≤ 2<sup>v(n)</sup> → v(n) ≥ lg(n!) = Θ(n lg n). Fig. 5.11: [6, 4, 5] needs 3 comparisons, [7, 8, 9] only 2.</p><p>Counting sort and radix sort do <b>not</b> compare → can be linear.</p>`),
  quiz:[
   {q:L('Почему сортировка на сравнениях требует Ω(n lg n)?','Warum braucht vergleichsbasiertes Sortieren Ω(n lg n)?','Why does comparison sorting need Ω(n lg n)?'),opts:[L('Entscheidungsbaum имеет n! листьев → высота ≥ lg(n!) = Θ(n lg n)','Entscheidungsbaum hat n! Blätter → Höhe ≥ lg(n!) = Θ(n lg n)','The decision tree has n! leaves → height ≥ lg(n!) = Θ(n lg n)'),L('Каждый элемент нужно сравнить со всеми','Jedes Element muss mit allen verglichen werden','Each element must be compared with all others'),L('Из-за рекурсии','Wegen der Rekursion','Because of recursion')],ans:0},
   {q:L('Какие алгоритмы — оптимальные сортировки на сравнениях (Skript)?','Welche Verfahren sind optimale vergleichsbasierte Sortierverfahren (Skript)?','Which are optimal comparison sorts (notes)?'),opts:['Mergesort, Heapsort','Quicksort, Bubblesort','Countingsort, Radixsort'],ans:0},
   {q:L('Abb. 5.11: сколько сравнений для [a1, a2, a3] = [6, 4, 5]?','Abb. 5.11: Wie viele Vergleiche für [a1, a2, a3] = [6, 4, 5]?','Fig. 5.11: how many comparisons for [6, 4, 5]?'),opts:['2','3','6'],ans:1,expl:L('a1 > a2, a1 > a3, a2 ≤ a3 → [4, 5, 6].','a1 > a2, a1 > a3, a2 ≤ a3 → [4, 5, 6].','a1 > a2, a1 > a3, a2 ≤ a3 → [4, 5, 6].')},
   {q:L('Aufgabe 5.9 Nr. 12: данные почти отсортированы. Почему Insertion-Sort лучше Quicksort?','Aufgabe 5.9 Nr. 12: Daten sind fast sortiert. Warum ist Insertion-Sort besser als Quicksort?','Exercise 5.9 no. 12: data is almost sorted. Why is insertion sort better than quicksort?'),opts:[L('Insertion-Sort почти Θ(n), а Quicksort с Pivot A[r] близок к Worst Case Θ(n²)','Insertion-Sort ist fast Θ(n), Quicksort mit Pivot A[r] nahe am Worst Case Θ(n²)','Insertion sort is nearly Θ(n), quicksort with pivot A[r] is near its Θ(n²) worst case'),L('Insertion-Sort не stabil','Insertion-Sort ist nicht stabil','Insertion sort is unstable'),L('Quicksort нужен Θ(n) памяти','Quicksort braucht Θ(n) Speicher','Quicksort needs Θ(n) memory')],ans:0},
   {gen:()=>{const rows=[['Mergesort',tr('stabil, не in-place','stabil, nicht in-place','stable, not in-place')],['Heapsort',tr('не stabil, in-place','nicht stabil, in-place','not stable, in-place')],['Bubblesort',tr('stabil, in-place','stabil, in-place','stable, in-place')],['Countingsort',tr('stabil, не in-place','stabil, nicht in-place','stable, not in-place')]];const r=rows[rnd(0,3)];
     return {q:tr(`Свойства ${r[0]} (Tabelle 5.1)?`,`Eigenschaften von ${r[0]} (Tabelle 5.1)?`,`Properties of ${r[0]} (Table 5.1)?`),opts:[tr('stabil, in-place','stabil, in-place','stable, in-place'),tr('stabil, не in-place','stabil, nicht in-place','stable, not in-place'),tr('не stabil, in-place','nicht stabil, in-place','not stable, in-place')],ans:[tr('stabil, in-place','stabil, in-place','stable, in-place'),tr('stabil, не in-place','stabil, nicht in-place','stable, not in-place'),tr('не stabil, in-place','nicht stabil, in-place','not stable, in-place')].indexOf(r[1])};}}]},
 {id:'countingsort',sec:'5.7.1',title:'Countingsort',ref:'S. 108–110, Alg. 5.14',facts:()=>ALG5.count.facts(),
  theory:()=>`<p>${t5('iCount')}</p>`,
  trainer:{blocks:null,inputs:[{id:'A',label:L('Массив A (0..15)','Feld A (0..15)','Array A (0..15)')}],
   presets:[{label:L('Пример Skript','Skript-Beispiel','Notes example'),v:{A:'2, 5, 3, 0, 2, 3, 0, 3'}},{label:L('Aufgabe 5.9 Nr. 5','Aufgabe 5.9 Nr. 5','Exercise 5.9 no. 5'),v:{A:'0, 6, 4, 3, 2, 7, 1, 0, 2, 1, 2, 7, 3'}}],
   gen:v=>genCount5(P5(v,{max:14,lo:0,hi:15})),stage:s=>STAGE5.count(s),logTitle:L('Verlauf: массив C и результат B','Verlauf: Feld C und Ergebnis B','Trace: array C and result B')},
  quiz:[
   {q:L('Почему последний цикл Countingsort идёт с конца (downto)?','Warum läuft die letzte Schleife von Countingsort rückwärts (downto)?','Why does counting sort\'s last loop run backwards?'),opts:[L('Чтобы сортировка была stabil','Damit das Verfahren stabil ist','So that the sort is stable'),L('Чтобы было быстрее','Damit es schneller ist','To be faster'),L('Чтобы сэкономить память','Um Speicher zu sparen','To save memory')],ans:0},
   {q:L('Время Countingsort и когда оно линейно?','Laufzeit von Countingsort und wann ist sie linear?','Running time of counting sort and when is it linear?'),opts:['Θ(n + k), k ∈ O(n)','Θ(n lg n), immer','Θ(n·k)'],ans:0},
   {gen:()=>{const A=Array.from({length:rnd(6,8)},()=>rnd(0,5));const k=Math.max(...A);const C=new Array(k+1).fill(0);A.forEach(x=>C[x]++);for(let i=1;i<=k;i++)C[i]+=C[i-1];
     return {q:tr(`A = [${A}], k = ${k}. Массив C после второго цикла (префиксные суммы)?`,`A = [${A}], k = ${k}. Wie sieht C nach der zweiten Schleife (Präfixsummen) aus?`,`A = [${A}], k = ${k}. What is C after the prefix-sum loop?`),sol:C.join(', '),check:x=>{try{return parseInts(x).join()===C.join();}catch(e){return false;}},ph:'C[0], C[1], …',expl:tr('C[i] = число элементов ≤ i.','C[i] = Anzahl der Elemente ≤ i.','C[i] = number of elements ≤ i.')};}}]},
 {id:'radixsort',sec:'5.7.3',title:'Radixsort',ref:'S. 110–112, Alg. 5.15',facts:()=>ALG5.radix.facts(),
  theory:()=>`<p>${t5('iRadix')}</p>`,
  trainer:{blocks:null,inputs:[{id:'A',label:L('Числа (≥ 0)','Zahlen (≥ 0)','Numbers (≥ 0)')}],
   presets:[{label:L('Пример Skript','Skript-Beispiel','Notes example'),v:{A:'839, 657, 457, 329, 436, 720, 355'}},{label:L('Двузначные','Zweistellig','Two digits'),v:{A:'53, 17, 92, 35, 18, 51'}}],
   gen:v=>genRadix5(P5(v,{max:10,lo:0,hi:9999})),stage:s=>STAGE5.radix(s),logTitle:L('Verlauf: после каждой цифры','Verlauf: nach jeder Stelle','Trace: after each digit')},
  quiz:[
   {q:L('С какой цифры начинает Radixsort и что нужно для каждого прохода?','Mit welcher Stelle beginnt Radixsort, und was braucht jeder Durchlauf?','Which digit does radix sort start with, and what does each pass need?'),opts:[L('С младшей (справа); стабильная сортировка','Mit der niedrigsten (rechts); ein stabiles Verfahren','The least significant; a stable sort'),L('Со старшей; любая сортировка','Mit der höchsten; beliebiges Verfahren','The most significant; any sort'),L('С младшей; Quicksort','Mit der niedrigsten; Quicksort','The least significant; quicksort')],ans:0},
   {q:L('Время Radixsort для n чисел с d цифрами (Countingsort внутри)?','Laufzeit von Radixsort für n Zahlen mit d Stellen (Countingsort innen)?','Radix sort time for n numbers with d digits?'),opts:['Θ(d(n + k))','Θ(n lg n)','Θ(n^d)'],ans:0},
   {gen:()=>{const A=distinctArr(5,10,99);const B=A.slice().sort((a,b)=>a%10-b%10);return {q:tr(`A = [${A}]. Порядок после первого прохода (по последней цифре, stabil)?`,`A = [${A}]. Reihenfolge nach dem ersten Durchlauf (letzte Stelle, stabil)?`,`A = [${A}]. Order after the first pass (last digit, stable)?`),sol:B.join(', '),check:x=>{try{return parseInts(x).join()===B.join();}catch(e){return false;}},ph:'…'};}}]}
]);

/* Algorithmen-Daten (Blöcke, Fakten) */
const ALG5={
  quick:{facts:()=>[t5('fInPlace'),t5('fNotStable'),'Average <b>O(n lg n)</b>','Worst-Case <b>O(n²)</b>',t5('fSkript','94–96, Alg. 5.7/5.8')],
    blocks:[{id:'Q',t:'QUICKSORT(A, p, r)',src:'Alg. 5.7',l:[[0,'if p < r then'],[1,'q ← PARTITION(A, p, r)'],[1,'QUICKSORT(A, p, q − 1)'],[1,'QUICKSORT(A, q + 1, r)']]},
            {id:'P',t:'PARTITION(A, p, r)',src:'Alg. 5.8',l:[[0,'x ← A[r]','// Pivotelement'],[0,'i ← p − 1'],[0,'for j = p to r − 1 do'],[1,'if A[j] ≤ x then'],[2,'i ← i + 1'],[2,'A[i], A[j] ← A[j], A[i]'],[0,'A[i + 1], A[r] ← A[r], A[i + 1]'],[0,'return i + 1']]}]},
  bubble:{facts:()=>[t5('fInPlace'),t5('fStable'),'Worst-Case <b>O(n²)</b>',t5('fBest'),t5('fSkript','104–105, Alg. 5.13')],
    blocks:[{id:'B',t:'BUBBLESORT(A)',src:'Alg. 5.13',l:[[0,'repeat'],[1,'swapped ← false'],[1,'for i = 0 to length(A) − 2 do'],[2,'if A[i] > A[i + 1] then'],[3,'A[i], A[i + 1] ← A[i + 1], A[i]'],[3,'swapped ← true'],[0,'until not swapped']]}]},
  merge:{facts:()=>[t5('fStable'),t5('fNotInPlace'),t5('fAlways','Θ(n lg n)'),t5('fSkript','88–91, Alg. 5.1/5.2')],
    blocks:[{id:'S',t:'MERGESORT(A)',src:'Alg. 5.1',l:[[0,'if length(A) <= 1 then'],[1,'return A'],[0,'middle ← ⌊length(A)/2⌋'],[0,'left ← A[0, …, middle − 1]'],[0,'right ← A[middle, …, length(A) − 1]'],[0,'left ← MERGESORT(left)','// Recursion'],[0,'right ← MERGESORT(right)','// Recursion'],[0,'if left[last] > right[first] then'],[1,'return MERGE(left, right)'],[0,'else'],[1,'return (left, right)','// just append']]},
            {id:'M',t:'MERGE(left, right)',src:'Alg. 5.2',l:[[0,'result ← ()'],[0,'while length(left) > 0 and length(right) > 0 do'],[1,'if left[0] <= right[0] then'],[2,'result ← (result, left[0])'],[2,'left ← left(1, …)','// remove first'],[1,'else'],[2,'result ← (result, right[0])'],[2,'right ← right(1, …)','// remove first'],[0,'if length(left) > 0 then'],[1,'result ← (result, left)','// right empty'],[0,'else'],[1,'result ← (result, right)','// left empty'],[0,'return result']]}]},
  heap:{facts:()=>[t5('fInPlace'),t5('fNotStable'),t5('fAlways','O(n lg n)'),t5('fSkript','98–103, Alg. 5.9–5.11')],
    blocks:[{id:'H',t:'HEAPSORT(A)',src:'Alg. 5.9',l:[[0,'BUILD-MAX-HEAP(A)'],[0,'for i = length(A) − 1 down to 1 do'],[1,'A[0], A[i] ← A[i], A[0]'],[1,'MAX-HEAPIFY(A, i, 0)']]},
            {id:'B',t:'BUILD-MAX-HEAP(A)',src:'Alg. 5.11',l:[[0,'h ← length(A)'],[0,'for i = ⌊h/2⌋ down to 1 do'],[1,'MAX-HEAPIFY(A, h, i − 1)']]},
            {id:'M',t:'MAX-HEAPIFY(A, h, i)',src:'Alg. 5.10',l:[[0,'l ← 2i + 1'],[0,'r ← 2i + 2'],[0,'if l < h and A[l] > A[i] then'],[1,'max ← l'],[0,'else'],[1,'max ← i'],[0,'if r < h and A[r] > A[max] then'],[1,'max ← r'],[0,'if max ≠ i then'],[1,'A[i], A[max] ← A[max], A[i]'],[1,'MAX-HEAPIFY(A, h, max)']]}]},
  count:{facts:()=>[t5('fStable'),t5('fNotInPlace'),'<b>Θ(n + k)</b>',t5('fKeys'),t5('fSkript','108–110, Alg. 5.14')],
    blocks:[{id:'C',t:'COUNTINGSORT(A, B, k)',src:'Alg. 5.14',l:[[0,'for i = 0 to k do'],[1,'C[i] = 0'],[0,'for j = 0 to length(A) − 1 do'],[1,'C[A[j]] = C[A[j]] + 1'],[0,'for i = 1 to k do'],[1,'C[i] = C[i] + C[i − 1]'],[0,'for j = length(A) − 1 downto 0 do'],[1,'B[C[A[j]] − 1] = A[j]'],[1,'C[A[j]] = C[A[j]] − 1']]}]},
  radix:{facts:()=>[t5('fStable'),'<b>Θ(d·(n + k))</b>',t5('fD'),t5('fSkript','110–112, Alg. 5.15')],
    blocks:[{id:'R',t:'RADIXSORT(A, d)',src:'Alg. 5.15',l:[[0,'for i = 1 to d do'],[1,'Sortiere nach der i-ten Stelle mit einem stabilen Sortierverfahren']]}]}
};
{const map={mergesort:'merge',quicksort:'quick',heapsort:'heap',bubblesort:'bubble',countingsort:'count',radixsort:'radix'};for(const[id,a]of Object.entries(map))APP.topics['k5/'+id].trainer.blocks=ALG5[a].blocks;}

const STAGE5={
  quick(s){return `${lg5([['le','lgLe'],['gt','lgGt'],['pivot','lgPiv'],['cmp','lgJ'],['final','lgFin'],['swapped','lgSw']])}<div class="scroll">${cells(s.arr,{marks:s.marks,ptrs:s.ptrs,ghost:true})}</div>`;},
  bubble(s){return `${lg5([['cmp','lgCmp'],['swapped','lgSw2'],['final','lgFin2']])}<div class="scroll">${cells(s.arr,{marks:s.marks,ptrs:s.ptrs})}</div>`;},
  heap(s){return `${lg5([['cmp','lgHeapI'],['max','max'],['swapped','lgSw2'],['final','lgOut']])}<div class="scroll">${cells(s.arr,{marks:s.marks,ptrs:s.ptrs})}</div>${heapTree(s.arr,s.h,s.marks)}<div class="muted" style="text-align:center">${t5('heapNote',s.h)}</div>`;},
  merge(s){const n=s.arr.length;
    let h=`<div class="scroll"><div class="mtree" style="grid-template-columns:repeat(${n},minmax(2.2rem,1fr))">`;
    for(const nd of s.nodes)h+=`<div class="mnode st-${nd.st}" style="grid-column:${nd.lo+1}/${nd.hi+1};grid-row:${nd.d+1}">${nd.vals.map(v=>`<span>${v}</span>`).join('')}</div>`;
    h+='</div></div>';
    let m='';if(s.mv){const ch=a=>a.length?a.map((v,i)=>`<span class="chip${i===0?' first':''}">${v}</span>`).join(''):`<span class="muted">${t5('empty')}</span>`;
      const res=s.mv.res.map((v,i)=>`<span class="chip${i===s.mv.res.length-1&&s.mv.from?' new':''}">${v}</span>`).join('')||'<span class="muted">()</span>';
      m=`<div class="mpanel card" style="background:var(--surface-2)"><div class="r"><b>left</b>${ch(s.mv.L)}</div><div class="r"><b>right</b>${ch(s.mv.R)}</div><div class="r"><b>result</b>${res}</div></div>`;}
    return `${lg5([['cmp','lgCall'],['le','lgRet']])}${h}${m}`;},
  count(s){const mA={},mC={},mB={};if(s.hA!=null)mA[s.hA]='cmp';if(s.hC!=null)mC[s.hC]='max';if(s.hC2!=null)mC[s.hC2]='cmp';if(s.hB!=null)mB[s.hB]='swapped';
    return `<div class="scroll"><div class="trow"><span class="rowlabel">A</span>${cells(s.arr,{marks:mA})}</div></div>
      <div class="scroll"><div class="trow"><span class="rowlabel">C</span>${cells(s.C,{marks:mC})}</div></div>
      <div class="scroll"><div class="trow"><span class="rowlabel">B</span>${cells(s.B,{marks:mB})}</div></div>
      <div class="muted" style="text-align:center">${t5('countNote',s.k)}</div>`;},
  radix(s){const d=s.d;const fmt=(x,up,cp)=>{const str=String(x).padStart(d,'0');let h='';for(let p=0;p<d;p++){const fr=d-p;h+=`<span class="${fr===cp?'cd':fr<=up?'sd':'ud'}">${str[p]}</span>`;}return h;};
    let h='<div class="scroll"><div class="radix">';
    s.cols.forEach((col,ci)=>{const isCur=ci===s.cols.length-1;const cp=(isCur&&s.buckets)?s.pass:0;
      if(ci>0)h+='<span class="rarrow">→</span>';
      h+=`<div class="rxcol"><div class="rh">${ci===0?t5('colIn'):t5('colAfter',ci)}</div>${col.map((x,ri)=>`<div class="rnum${isCur&&s.hRow===ri?' hl':''}">${fmt(x,ci,cp)}</div>`).join('')}</div>`;});
    h+='</div></div>';
    if(s.buckets)h+='<div class="scroll"><div class="buckets">'+s.buckets.map((b,g)=>`<div class="bucket"><div class="bh">${g}</div>${b.map((x,bi)=>`<span class="bn${s.newB&&s.newB[0]===g&&s.newB[1]===bi?' new':''}">${String(x).padStart(d,'0')}</span>`).join('')}</div>`).join('')+'</div></div>';
    return h+`<div class="muted" style="text-align:center">${t5('radixNote')}</div>`;}
};
