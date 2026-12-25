/* 猶大書 自我評量（照 321學神神學「自評包」模式：4 題測驗＋看見／領受／行動三段作業＋分享給小家與助教）
   資料只存在這支手機（S.assess），按「分享」才用手機的分享功能送出。與主程式共用 $、esc、S、save、toast、R、go、render。 */
const PHP_ASSESS = {"1":{"title":"第 1 章 爭・造・保","verse":"猶大書 1:3–25","quiz":[{"q":"1:3 猶大不得不寫信勸他們甚麼？","o":["要多多尋求新的啟示，來更新舊的真道","為從前一次交付聖徒的真道竭力地爭辯","要避開所有與自己不同的人，不與他們往來","要先建立更大的教會，再去談論真道"],"a":1,"e":"「要為從前一次交付聖徒的真道竭力地爭辯」（1:3）。真道是一次交付的，我們要保守，不是改寫。"},{"q":"1:4 有些人偷著進來，把神的恩變作甚麼？","o":["放縱情慾的機會","服事人的機會","傳福音的機會","學習真道的機會"],"a":0,"e":"「將我們神的恩變作放縱情慾的機會」（1:4）。恩典不是放縱的許可。"},{"q":"1:20 我們要在甚麼上造就自己？","o":["個人的成就","別人的稱讚","世上的知識","至聖的真道"],"a":3,"e":"「你們卻要在至聖的真道上造就自己，在聖靈裡禱告」（1:20）。造就自己，要建立在真道上。"},{"q":"1:24 能保守我們不失腳的是誰？","o":["我們自己的努力和堅持","教會所定的制度規矩","我們的救主，獨一的神","環境的順利與平安穩定"],"a":2,"e":"「那能保守你們不失腳」（1:24），並使人「歡歡喜喜站在他榮耀之前」。保守的力量，在神而不在我們。"}],"hw":{"see":"我現在最容易在哪一方面「失腳」？請寫一個具體的情況。","rec":"1:24 說那能保守我們不失腳的是神。這句話對我現在的軟弱有甚麼安慰？","act":"1:22–23 說要憐憫存疑心的人。這週，我要用一個具體的行動憐憫一位信心搖擺的人。他是我的哪一位「2」？"},"hint":"寫完三題後，也可以用兩句話收尾：我要在哪一件事上靠主站穩？這週我要憐憫並陪伴誰？"}};
var AS_TMR = null;
function asBank(n){ return PHP_ASSESS[n] || null; }
function asRoot(){ S.assess = S.assess || {}; S.assess.meta = S.assess.meta || { cls:'', name:'' }; S.assess.ch = S.assess.ch || {}; return S.assess; }
function asSt(n){ const r = asRoot(); return r.ch[n] = r.ch[n] || { ans:[], quiz:null, hw:{ see:'', rec:'', act:'' }, hwDone:false, hwDate:'', tries:0 }; }
function asLen(s){ return String(s || '').replace(/\s+/g, '').length; }
const AS_MIN = 20;
function asToday(){ const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); }
function asFlush(){
  const root = $('#assess'); if (!root) return;
  const st = asSt(+root.getAttribute('data-n')), m = asRoot().meta;
  const v = k => { const e = root.querySelector('[data-f="' + k + '"]'); return e ? e.value : null; };
  ['see', 'rec', 'act'].forEach(k => { const x = v(k); if (x !== null) st.hw[k] = x; });
  const c = v('cls'), n = v('name'); if (c !== null) m.cls = c; if (n !== null) m.name = n;
}
function asCounters(){
  const root = $('#assess'); if (!root) return;
  root.querySelectorAll('[data-cnt]').forEach(el => {
    const t = root.querySelector('[data-f="' + el.getAttribute('data-cnt') + '"]'); if (!t) return;
    const n = asLen(t.value), rc = asRecOf(asSt(+root.getAttribute('data-n')), el.getAttribute('data-cnt'));
    el.textContent = rc ? (n ? n + ' 字＋' : '') + '已錄音 ' + asRecDur(rc.dur) + ' ✓' : n + ' / ' + AS_MIN + (n >= AS_MIN ? ' ✓' : '');
  });
}
function asInput(){ clearTimeout(AS_TMR); AS_TMR = setTimeout(() => { asFlush(); save(); asCounters(); }, 350); }
function asN(){ return +$('#assess').getAttribute('data-n'); }
function asPick(i, j){ asFlush(); const st = asSt(asN()); if (st.quiz) return; st.ans[i] = j; save(); asRefresh(); }
function asSubmitQuiz(){
  asFlush(); const n = asN(), st = asSt(n), b = asBank(n);
  if (b.quiz.some((_, i) => st.ans[i] === undefined || st.ans[i] === null)){ toast('還有題目沒作答'); return; }
  const score = b.quiz.reduce((s, q, i) => s + (st.ans[i] === q.a ? 1 : 0), 0);
  st.tries = (st.tries || 0) + 1;
  st.quiz = { score:score, total:b.quiz.length, date:asToday(), tries:st.tries };
  save(); asRefresh(); toast('已交卷：' + score + ' / ' + b.quiz.length);
}
function asRetry(){ asFlush(); const st = asSt(asN()); st.ans = []; st.quiz = null; save(); asRefresh(); }
function asSubmitHw(){
  asFlush(); const st = asSt(asN());
  if (AS_REC.on){ toast('請先按「停止」結束錄音'); return; }
  if (['see', 'rec', 'act'].some(k => asLen(st.hw[k]) < AS_MIN && !asRecOf(st, k))){ save(); toast('每段請寫滿 ' + AS_MIN + ' 字，或錄一段音；已先存成草稿'); asCounters(); return; }
  st.hwDone = true; st.hwDate = asToday(); save(); asRefresh(); toast('作業已完成，感謝主');
}
function asReopenHw(){ asFlush(); asSt(asN()).hwDone = false; save(); asRefresh(); }
function asHwLine(st, k){ const t = st.hw[k].trim(), rc = asRecOf(st, k); return (t ? t : '') + (rc ? (t ? '\n' : '') + '（用錄音回答，' + asRecDur(rc.dur) + '；音檔另外傳）' : ''); }
function asReport(n){
  const st = asSt(n), m = asRoot().meta, b = asBank(n);
  const L = [];
  L.push('【321聖經講義｜猶大書｜' + b.title + '｜自我評量】');
  L.push('班級：' + (m.cls || '－') + '　姓名：' + (m.name || '－'));
  L.push(b.verse + '（' + asToday() + '）');
  L.push('測驗：' + st.quiz.score + '／' + st.quiz.total + (st.quiz.tries > 1 ? '（第 ' + st.quiz.tries + ' 次作答）' : ''));
  L.push('');
  L.push('作業');
  L.push('我的看見：\n' + asHwLine(st, 'see'));
  L.push('我的領受：\n' + asHwLine(st, 'rec'));
  L.push('我的行動：\n' + asHwLine(st, 'act'));
  let t = L.join('\n');
  try { if (S.set.sc && typeof toSC === 'function') t = toSC(t); } catch(e){}
  return t;
}
async function asShare(){
  asFlush(); const n = asN(), st = asSt(n);
  if (!st.quiz || !st.hwDone){ toast('請先交卷並完成作業'); return; }
  if (!asRoot().meta.cls.trim()){ toast('請先填班級名稱'); const e = $('#assess [data-f="cls"]'); if (e) e.focus(); return; }
  save();
  const text = asReport(n);
  if (navigator.share){ try { await navigator.share({ text:text }); st.sharedAt = asToday(); save(); asRefresh(); return; } catch(e){ if (e && e.name === 'AbortError') return; } }
  try { await navigator.clipboard.writeText(text); st.sharedAt = asToday(); save(); asRefresh(); toast('已複製，請貼到同班小家群組，並傳給助教'); return; } catch(e){}
  prompt('請複製下面的內容，貼到小家群組與助教', text);
}
function asInner(n){
  const b = asBank(n); if (!b) return '';
  const st = asSt(n), m = asRoot().meta, done = !!st.quiz;
  const inp = 'padding:10px;border:1px solid var(--line);border-radius:10px;font:inherit;background:var(--paper);color:var(--ink);min-width:0';
  let h = `<p class="eyebrow">自我評量 · 測驗與作業</p>
    <p class="muted sm" style="margin:0 0 12px;line-height:1.7">評量是一面鏡子，不是一把尺。焦點在耶穌，不在分數。資料只存在這支手機，按「分享」才會送出。</p>
    <div class="row" style="margin:0 0 14px;gap:8px;flex-wrap:wrap">
      <input data-f="cls" style="flex:1 1 150px;${inp}" placeholder="班級名稱（學習小家）" value="${esc(m.cls)}" oninput="asInput()">
      <input data-f="name" style="flex:1 1 120px;${inp}" placeholder="姓名" value="${esc(m.name)}" oninput="asInput()"></div>`;
  h += `<p class="eyebrow" style="margin-top:6px">一、測驗${done ? ' · ' + st.quiz.score + ' / ' + st.quiz.total : ''}</p>`;
  b.quiz.forEach((q, i) => {
    h += `<p style="margin:12px 0 6px;font-weight:600;line-height:1.6">${i + 1}. ${esc(q.q)}</p>`;
    q.o.forEach((o, j) => {
      const sel = st.ans[i] === j;
      let mark = '', bg = sel ? 'background:rgba(0,0,0,.06);' : '';
      if (done){ if (j === q.a){ mark = ' ✓'; bg = 'background:rgba(40,140,70,.14);'; } else if (sel){ mark = ' ✗'; bg = 'background:rgba(190,60,50,.12);'; } }
      h += `<label style="display:flex;gap:8px;align-items:flex-start;padding:9px 10px;margin:4px 0;border:1px solid var(--line);border-radius:10px;line-height:1.55;${bg}">
        <input type="radio" name="aq${i}" ${sel ? 'checked' : ''} ${done ? 'disabled' : ''} onchange="asPick(${i},${j})" style="margin-top:4px"><span>${esc(o)}${mark}</span></label>`;
    });
    if (done) h += `<p class="muted sm" style="margin:4px 0 0;line-height:1.7">${esc(q.e)}</p>`;
  });
  h += `<div class="row" style="margin:12px 0 4px">${done
    ? `<button class="btn" onclick="asRetry()">重做測驗</button>`
    : `<button class="btn pri" onclick="asSubmitQuiz()">交卷</button>`}</div>`;
  h += `<p class="eyebrow" style="margin-top:16px">二、作業：看見、領受、行動${st.hwDone ? ' · 已完成 ' + esc(st.hwDate) : ''}</p>
    <p class="muted sm" style="margin:0 0 6px;line-height:1.7">重在真實，不在漂亮。每段寫滿 ${AS_MIN} 字，或按「🎙 用說的」錄一段音（最長 ${AS_REC_MAX / 60} 分鐘），兩樣都做也可以。</p>`;
  [['see', '我的看見'], ['rec', '我的領受'], ['act', '我的行動']].forEach(x => {
    h += `<label style="display:block;margin:10px 0 4px;font-weight:600">${x[1]} <span class="muted" data-cnt="${x[0]}" style="font-weight:400"></span></label>
      <p class="muted sm" style="margin:0 0 4px;line-height:1.6">${esc(b.hw[x[0]])}</p>
      <textarea data-f="${x[0]}" rows="3" style="width:100%;box-sizing:border-box;${inp}" ${st.hwDone ? 'readonly' : ''} oninput="asInput()">${esc(st.hw[x[0]])}</textarea>
      <div class="as-rec" data-rec="${x[0]}">${asRecRow(n, st, x[0], x[1])}</div>`;
  });
  h += `<p class="muted sm" style="margin:10px 0 0;line-height:1.7">${esc(b.hint)}</p>`;
  h += `<div class="row" style="margin:12px 0 4px">${st.hwDone
    ? `<button class="btn" onclick="asReopenHw()">修改作業</button>`
    : `<button class="btn pri" onclick="asSubmitHw()">完成作業</button>`}</div>`;
  const ready = done && st.hwDone;
  h += `<p class="eyebrow" style="margin-top:16px">三、分享給小家與助教${st.sharedAt ? ' · 已分享 ' + esc(st.sharedAt) : ''}</p>
    <p class="muted sm" style="margin:0 0 8px;line-height:1.7">報告開頭會帶出班級與姓名、測驗分數與作業。按下後選 LINE 或 WhatsApp，貼到同班小家群組，並傳給助教。也可以直接傳到「空中團契」等 App 裡你已加入的小家聊天室（含錄音）。</p>
    <div class="row"><button class="btn pri" ${ready ? '' : 'style="opacity:.55"'} onclick="asShare()">分享給小家與助教</button></div>
    <div class="row" style="margin-top:10px"><button class="btn pri" ${ready ? '' : 'style="opacity:.55"'} onclick="asChat()">💬 傳到小家聊天室${asRecCount(st) ? '（含錄音）' : ''}</button></div>
    ${ready ? '' : `<p class="muted sm" style="margin:6px 0 0">需先交卷並完成作業。</p>`}
    ${asRecCount(st) ? `<div class="row" style="margin-top:10px"><button class="btn" ${ready ? '' : 'style="opacity:.55"'} onclick="asShareRec()">分享錄音（${asRecCount(st)} 段）</button></div>
    <p class="muted sm" style="margin:6px 0 0;line-height:1.7">錄音要另外傳一次：先分享文字報告，再按這個鈕把音檔傳到同一個群組與助教。</p>` : ''}`;
  return h;
}
function cSelf(n){
  if (!asBank(n)) return '';
  setTimeout(asPaint, 30);
  return `<div class="card" id="assess" data-n="${n}">${asInner(n)}</div>`;
}
function asRefresh(){
  const root = $('#assess'); if (!root) return;
  root.innerHTML = asInner(+root.getAttribute('data-n')); asPaint();
}
function asPaint(){ asCounters(); asRecPaint(); try { if (typeof scApply === 'function') scApply(); } catch(e){} }
/* 結業頁：整卷自評（章碼 99） */
function vSelfFinal(){
  setTitle('全卷結業自評', false);
  return `<div class="sect"><p class="eyebrow">結業</p><h2 class="big">全卷結業自評</h2></div>` + cSelf(99)
    + `<div class="hr"></div><div class="row"><button class="btn" onclick="go('course')">‹ 回課程</button></div>`;
}

/* ===== 作業錄音（rec1224）：打字不方便的人可以用說的 =====
   音檔存在這支手機的 IndexedDB（jud-assess-rec），S.assess 只記長度與日期；按「分享錄音」才用手機的分享功能送出。 */
const AS_REC_MAX = 180;
const AS_REC = { on:false, k:'', n:0, mr:null, stream:null, chunks:[], t0:0, tick:0, urls:{} };
function asRecOf(st, k){ return (st.rec && st.rec[k]) || null; }
function asRecCount(st){ return ['see', 'rec', 'act'].filter(k => asRecOf(st, k)).length; }
function asRecDur(s){ s = Math.max(0, Math.round(s || 0)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); }
function asRecDb(){
  return new Promise((ok, no) => { try { const r = indexedDB.open('jud-assess-rec', 1);
    r.onupgradeneeded = () => r.result.createObjectStore('rec'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); } catch(e){ no(e); } });
}
async function asRecPut(key, val){ const db = await asRecDb(); return new Promise((ok, no) => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').put(val, key); tx.oncomplete = () => ok(); tx.onerror = () => no(tx.error); }); }
async function asRecGet(key){ const db = await asRecDb(); return new Promise((ok, no) => { const q = db.transaction('rec').objectStore('rec').get(key); q.onsuccess = () => ok(q.result || null); q.onerror = () => no(q.error); }); }
async function asRecRm(key){ const db = await asRecDb(); return new Promise((ok, no) => { const tx = db.transaction('rec', 'readwrite'); tx.objectStore('rec').delete(key); tx.oncomplete = () => ok(); tx.onerror = () => no(tx.error); }); }
function asRecRow(n, st, k, label){
  const rc = asRecOf(st, k), ro = st.hwDone;
  if (AS_REC.on && AS_REC.k === k && AS_REC.n === n)
    return `<div class="as-recbar on"><span class="as-dot"></span><b>錄音中</b> <span id="as-rect">0:00</span><button class="btn pri" onclick="asRecStop()">■ 停止</button></div>`;
  if (rc) return `<div class="as-recbar"><audio controls preload="metadata" data-recsrc="${n}.${k}"></audio>
      ${ro ? '' : `<button class="btn" onclick="asRecStart('${k}')">重錄</button><button class="btn" onclick="asRecDel('${k}', this)">刪除</button>`}</div>
      <p class="muted sm" style="margin:2px 0 0">已錄音 ${asRecDur(rc.dur)}（${esc(rc.at)}）</p>`;
  return ro ? '' : `<div class="as-recbar"><button class="btn" onclick="asRecStart('${k}')">🎙 用說的（錄音）</button><span class="muted sm">打字不方便，可以直接說。</span></div>`;
}
function asRecPaint(){
  const root = $('#assess'); if (!root) return;
  root.querySelectorAll('audio[data-recsrc]').forEach(async a => {
    if (a.src) return; const key = a.getAttribute('data-recsrc');
    try { if (!AS_REC.urls[key]){ const v = await asRecGet(key); if (!v || !v.blob) return; AS_REC.urls[key] = URL.createObjectURL(v.blob); } a.src = AS_REC.urls[key]; } catch(e){}
  });
}
function asRecMime(){   /* iPhone／Safari 錄成 m4a（AAC），各家通訊軟體都能播；其他瀏覽器錄成 webm */
  const ua = navigator.userAgent, apple = /iPad|iPhone|iPod/.test(ua) || (/Safari/.test(ua) && !/Chrome|Chromium|Android|Edg/.test(ua));
  const c = apple ? ['audio/mp4', 'audio/webm;codecs=opus', 'audio/webm'] : ['audio/webm;codecs=opus', 'audio/webm', 'audio/mp4', 'audio/ogg']; try { for (const m of c) if (window.MediaRecorder && MediaRecorder.isTypeSupported && MediaRecorder.isTypeSupported(m)) return m; } catch(e){} return ''; }
async function asRecStart(k){
  if (AS_REC.on){ toast('已經在錄音了'); return; }
  if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia || !window.MediaRecorder){ toast('這個瀏覽器不能錄音，請用 Safari 或 Chrome 開啟'); return; }
  asFlush(); save();
  try { if (typeof ttsStop === 'function') ttsStop(); } catch(e){}
  let stream; try { stream = await navigator.mediaDevices.getUserMedia({ audio:true }); } catch(e){ toast('沒有麥克風權限：請到手機設定允許麥克風'); return; }
  const mime = asRecMime(); let mr;
  try { mr = mime ? new MediaRecorder(stream, { mimeType:mime }) : new MediaRecorder(stream); } catch(e){ stream.getTracks().forEach(t => t.stop()); toast('這支手機不能錄音'); return; }
  Object.assign(AS_REC, { on:true, k:k, n:asN(), mr:mr, stream:stream, chunks:[], t0:Date.now() }); window.__recBusy = true;
  mr.ondataavailable = e => { if (e.data && e.data.size) AS_REC.chunks.push(e.data); };
  mr.onstop = asRecDone; mr.start(1000);
  asRefresh();
  AS_REC.tick = setInterval(() => { const s = (Date.now() - AS_REC.t0) / 1000, el = $('#as-rect'); if (el) el.textContent = asRecDur(s) + ' / ' + asRecDur(AS_REC_MAX); if (s >= AS_REC_MAX) asRecStop(); }, 500);
}
function asRecStop(){ if (!AS_REC.on || !AS_REC.mr) return; try { if (AS_REC.mr.state !== 'inactive') AS_REC.mr.stop(); } catch(e){ asRecDone(); } }
async function asRecDone(){
  if (!AS_REC.on) return;
  clearInterval(AS_REC.tick); const dur = (Date.now() - AS_REC.t0) / 1000, k = AS_REC.k, n = AS_REC.n, type = (AS_REC.mr && AS_REC.mr.mimeType) || 'audio/mp4';
  try { AS_REC.stream.getTracks().forEach(t => t.stop()); } catch(e){}
  const blob = new Blob(AS_REC.chunks, { type:type });
  Object.assign(AS_REC, { on:false, mr:null, stream:null, chunks:[] }); window.__recBusy = false;
  if (dur < 1 || !blob.size){ toast('錄音太短，請再錄一次'); asRefresh(); return; }
  const key = n + '.' + k;
  try { await asRecPut(key, { blob:blob, type:type, dur:dur, at:asToday() }); } catch(e){ toast('手機空間不足，錄音沒有存下來'); asRefresh(); return; }
  if (AS_REC.urls[key]){ try { URL.revokeObjectURL(AS_REC.urls[key]); } catch(e){} delete AS_REC.urls[key]; }
  const st = asSt(n); st.rec = st.rec || {}; st.rec[k] = { dur:Math.round(dur), at:asToday(), type:type };
  save(); asRefresh(); toast('已錄好，可以按 ▶ 聽一遍');
}
async function asRecDel(k, btn){
  if (btn && !btn.__sure){ btn.__sure = 1; btn.textContent = '再按一次刪除'; setTimeout(() => { try { btn.__sure = 0; btn.textContent = '刪除'; } catch(e){} }, 3000); return; }
  const n = asN(), st = asSt(n), key = n + '.' + k;
  try { await asRecRm(key); } catch(e){}
  if (st.rec) delete st.rec[k];
  if (AS_REC.urls[key]){ try { URL.revokeObjectURL(AS_REC.urls[key]); } catch(e){} delete AS_REC.urls[key]; }
  save(); asRefresh(); toast('已刪除錄音');
}
async function asChat(){
  asFlush(); const n = asN(), st = asSt(n), b = asBank(n), m = asRoot().meta;
  if (!st.quiz || !st.hwDone){ toast('請先交卷並完成作業'); return; }
  if (typeof CH321 === 'undefined'){ toast('聊天室功能還沒載入，請重新整理後再試'); return; }
  save();
  const names = { see:'我的看見', rec:'我的領受', act:'我的行動' }, voices = [];
  for (const k of ['see', 'rec', 'act']){
    const rc = asRecOf(st, k); if (!rc) continue;
    let v = null; try { v = await asRecGet(n + '.' + k); } catch(e){}
    if (v && v.blob) voices.push({ label:names[k], blob:v.blob, type:v.type, dur:rc.dur || 0 });
  }
  CH321.open({ label:b.verse.split(' ')[0] + (n === 99 ? ' 結業' : ' 第' + n + '章'), text:asReport(n), voices:voices, nick:m.name,
    onSent: () => { st.sharedAt = asToday(); save(); asRefresh(); } });
}
async function asShareRec(){
  asFlush(); const n = asN(), st = asSt(n), b = asBank(n), m = asRoot().meta;
  if (!st.quiz || !st.hwDone){ toast('請先交卷並完成作業'); return; }
  const names = { see:'我的看見', rec:'我的領受', act:'我的行動' }, files = [];
  for (const k of ['see', 'rec', 'act']){
    if (!asRecOf(st, k)) continue;
    let v = null; try { v = await asRecGet(n + '.' + k); } catch(e){}
    if (!v || !v.blob){ toast('找不到「' + names[k] + '」的錄音，請重錄'); return; }
    const ext = /mp4|aac|m4a/.test(v.type) ? 'm4a' : /ogg/.test(v.type) ? 'ogg' : 'webm';
    const nm = ('猶大書' + (n === 99 ? '結業' : '第' + n + '章') + '_' + names[k] + (m.name.trim() ? '_' + m.name.trim() : '')).replace(/[\\/:*?"<>|\s]+/g, '') + '.' + ext;
    files.push(new File([v.blob], nm, { type:v.type.split(';')[0] }));
  }
  if (!files.length){ toast('沒有錄音'); return; }
  if (navigator.canShare && navigator.canShare({ files:files })){
    try { await navigator.share({ files:files }); return; } catch(e){ if (e && e.name === 'AbortError') return; }
  }
  /* 不能直接分享檔案的瀏覽器：改成下載，再自己傳 */
  files.forEach(f => { const a = document.createElement('a'); a.href = URL.createObjectURL(f); a.download = f.name; document.body.appendChild(a); a.click(); setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 4000); });
  toast('已下載錄音檔，請傳到小家群組與助教');
}
(function(){ const st = document.createElement('style'); st.id = 'as-rec-css';
  st.textContent = `.as-rec{margin:8px 0 2px}.as-recbar{display:flex;gap:8px;align-items:center;flex-wrap:wrap}.as-recbar .btn{font-size:17px;padding:10px 14px}.as-recbar audio{flex:1 1 200px;min-width:0;max-width:100%;height:44px}
.as-recbar.on{padding:10px 12px;border-radius:12px;border:1.5px solid var(--clay);font-size:18px}.as-recbar.on .btn{margin-left:auto}.as-dot{width:12px;height:12px;border-radius:50%;background:var(--clay);animation:asblink 1s infinite}@keyframes asblink{50%{opacity:.25}}`;
  document.head.appendChild(st); })();
