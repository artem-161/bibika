/* =========================================================
   Бибика — облако (Firebase Auth + Firestore)
   • Локальные данные — главные: приложение работает и без сети.
   • Первое подключение НИЧЕГО не удаляет: перед ним делается копия,
     а записи устройства загружаются в облако (или объединяются).
   • Каждый день в облако кладётся автокопия всех данных (хранятся 30 последних).
   • Массовое удаление записей требует подтверждения.
   Данные: users/{uid}/bibika/{car|mileageLog|maint|reminders|checks|fuelLevel}
           users/{uid}/bibika_entries/{id}
           users/{uid}/bibika_backups/{YYYY-MM-DD}
   ========================================================= */
(() => {
'use strict';
const FB_VER = '10.14.1';
const BASE_KEY = 'bibika.sync';
const PRESYNC_KEY = 'bibika.preSyncCopy';
const META = ['car', 'mileageLog', 'maint', 'reminders', 'checks', 'fuelLevel'];
const COL_META = 'bibika', COL_ENT = 'bibika_entries', COL_BAK = 'bibika_backups';
const KEEP_BACKUPS = 30;

let B; // хелперы из app.js
const Sync = {
  fb: null, user: null, status: 'off', error: '', lastSync: null, lastBackup: null,
  unsubs: [], pushT: null, applying: false, massOk: false, sheet: null,
  base: (() => { try { return JSON.parse(localStorage.getItem(BASE_KEY)) || {}; } catch { return {}; } })(),
  configured: () => !!(window.FIREBASE_CONFIG && window.FIREBASE_CONFIG.apiKey)
};
const saveBase = () => { try { localStorage.setItem(BASE_KEY, JSON.stringify({ uid: Sync.base.uid, h: Sync.base.h || {}, bak: Sync.base.bak })); } catch {} };
const stable = (v) => {
  if (Array.isArray(v)) return '[' + v.map(stable).join(',') + ']';
  if (v && typeof v === 'object') return '{' + Object.keys(v).filter(k => v[k] !== undefined).sort().map(k => JSON.stringify(k) + ':' + stable(v[k])).join(',') + '}';
  return JSON.stringify(v ?? null);
};
const clean = (v) => JSON.parse(JSON.stringify(v ?? null));
const S = () => B.S();
const errText = (e) => ({
  'auth/invalid-credential': 'Неверная почта или пароль', 'auth/wrong-password': 'Неверный пароль',
  'auth/user-not-found': 'Такого аккаунта нет — нажми «Новый аккаунт»', 'auth/email-already-in-use': 'Аккаунт с этой почтой уже есть — нажми «Войти»',
  'auth/weak-password': 'Пароль слишком короткий (минимум 6 символов)', 'auth/invalid-email': 'Неверный адрес почты',
  'auth/network-request-failed': 'Нет интернета', 'auth/too-many-requests': 'Слишком много попыток, попробуй чуть позже',
  'auth/operation-not-allowed': 'Вход по почте не включён в Firebase', 'permission-denied': 'Нет доступа к базе — проверь правила Firestore'
}[e && e.code] || (e && e.message) || String(e));

/* ---------- состояние ⇄ документы ---------- */
function docsOf(st) {
  const d = {};
  META.forEach(k => { d[`${COL_META}/${k}`] = { v: st[k] ?? null }; });
  (st.entries || []).forEach(e => { d[`${COL_ENT}/${e.id}`] = e; });
  return d;
}
function applyDoc(st, path, data) {
  const [col, id] = path.split('/');
  if (col === COL_META) { if (data && META.includes(id)) st[id] = data.v; return; }
  if (col !== COL_ENT) return;
  const i = st.entries.findIndex(x => x.id === id);
  if (!data) { if (i >= 0) st.entries.splice(i, 1); return; }
  data.id = id;
  if (i >= 0) st.entries[i] = data; else st.entries.push(data);
}
const isEntry = (p) => p.startsWith(COL_ENT + '/');

/* ---------- Firebase ---------- */
async function fbLoad() {
  if (Sync.fb) return Sync.fb;
  const u = (n) => `https://www.gstatic.com/firebasejs/${FB_VER}/firebase-${n}.js`;
  const [app, auth, fs] = await Promise.all([import(u('app')), import(u('auth')), import(u('firestore'))]);
  const a = app.initializeApp(window.FIREBASE_CONFIG, 'bibika');
  const au = auth.getAuth(a);
  try { await auth.setPersistence(au, auth.indexedDBLocalPersistence); } catch {}
  let db;
  try { db = fs.initializeFirestore(a, { localCache: fs.persistentLocalCache() }); } catch { db = fs.getFirestore(a); }
  Sync.fb = { auth, fs, au, db };
  return Sync.fb;
}
const colRef = (c) => Sync.fb.fs.collection(Sync.fb.db, 'users', Sync.user.uid, c);
const docRef = (p) => { const [c, id] = p.split('/'); return Sync.fb.fs.doc(Sync.fb.db, 'users', Sync.user.uid, c, id); };

/* ---------- статус ---------- */
function dot() {
  if (!Sync.user) return 'off';
  return { synced: 'ok', pending: 'warn', offline: 'warn', wait: 'warn', error: 'bad' }[Sync.status] || 'off';
}
function setStatus(s, err) {
  Sync.status = s; Sync.error = err || '';
  document.querySelectorAll('.cloud-dot').forEach(el => { el.className = 'cloud-dot ' + dot(); });
  if (Sync.sheet && !Sync.sheet.closed && !(Sync.sheet.el.contains(document.activeElement) && document.activeElement.matches('input'))) Sync.sheet.set(sheetHTML());
}

/* ---------- копии ---------- */
function snapshotLocal(reason) {
  // копия того, что было на устройстве до подключения — на всякий случай
  try {
    const raw = localStorage.getItem(B.localKey);
    if (raw && JSON.parse(raw).entries?.length) localStorage.setItem(PRESYNC_KEY, JSON.stringify({ at: new Date().toISOString(), reason, data: raw }));
  } catch {}
}
async function cloudBackup(force) {
  if (!Sync.user) return;
  const day = B.todayISO();
  if (!force && Sync.base.bak === day) return;
  const json = JSON.stringify({ ...S(), onboarded: true });
  if (json.length > 900000) return; // документ Firestore ≤ 1 МБ
  const { fs } = Sync.fb;
  await fs.setDoc(docRef(`${COL_BAK}/${day}`), { json, n: S().entries.length, at: Date.now() });
  Sync.base.bak = day; Sync.lastBackup = new Date(); saveBase();
  // чистим старые
  try {
    const snap = await fs.getDocs(colRef(COL_BAK));
    const ids = snap.docs.map(d => d.id).sort().reverse();
    for (const id of ids.slice(KEEP_BACKUPS)) await fs.deleteDoc(docRef(`${COL_BAK}/${id}`));
  } catch {}
}
async function listBackups() {
  const snap = await Sync.fb.fs.getDocs(colRef(COL_BAK));
  return snap.docs.map(d => ({ id: d.id, n: d.data().n, at: d.data().at })).sort((a, b) => b.id.localeCompare(a.id));
}
async function restoreBackup(id) {
  const d = await Sync.fb.fs.getDoc(docRef(`${COL_BAK}/${id}`));
  if (!d.exists()) throw new Error('Копия не найдена');
  const data = JSON.parse(d.data().json);
  snapshotLocal('перед восстановлением из автокопии');
  Sync.massOk = true;
  B.replace(data); B.save(); B.render();
}

/* ---------- запуск и вход ---------- */
async function start() {
  if (!Sync.configured()) return;
  try {
    const { auth, au } = await fbLoad();
    auth.onAuthStateChanged(au, (user) => {
      Sync.user = user;
      if (user) connect(user); else { stopListeners(); setStatus('off'); }
    });
  } catch (e) { setStatus('error', 'Не удалось загрузить облако: ' + e.message); }
}
const stopListeners = () => { Sync.unsubs.forEach(f => f()); Sync.unsubs = []; };

function choose(local, remote) {
  return new Promise(res => {
    const sh = B.openSheet({
      title: 'В облаке уже есть данные',
      body: `<div class="card glass"><p>В облаке: <b>${remote}</b> ${B.plural(remote, 'запись', 'записи', 'записей')}.<br>На этом устройстве: <b>${local}</b> ${B.plural(local, 'запись', 'записи', 'записей')}.</p>
        <p class="small muted" style="margin-top:8px">Копия данных этого устройства уже сохранена — ничего не потеряется.</p></div>
        <button class="btn block" data-c="merge" style="margin-top:12px">Объединить</button>
        <p class="tiny" style="margin:6px 6px 12px">Записи из облака + записи этого устройства. Если на этом устройстве настоящие записи — выбирай это.</p>
        <button class="btn ghost block" data-c="replace">Взять из облака</button>
        <p class="tiny" style="margin:6px 6px 0">Записи этого устройства заменятся облачными. Подходит для второго устройства или если здесь был только пример.</p>`,
      onClose: () => res(null)
    });
    sh.body.addEventListener('click', ev => { const b = ev.target.closest('[data-c]'); if (b) { res(b.dataset.c); sh.close(); } });
  });
}

async function connect(user) {
  setStatus('wait');
  const { fs } = Sync.fb;
  try {
    if (Sync.base.uid !== user.uid) {
      // первое подключение этого устройства к аккаунту
      snapshotLocal('перед первым подключением к облаку');
      const remote = {};
      for (const c of [COL_META, COL_ENT]) { const snap = await fs.getDocs(colRef(c)); snap.forEach(d => { remote[`${c}/${d.id}`] = d.data(); }); }
      const remoteEntries = Object.keys(remote).filter(isEntry).length;
      const localEntries = S().entries.length;
      Sync.base = { uid: user.uid, h: {} };
      if (remoteEntries) {
        let mode = localEntries ? await choose(localEntries, remoteEntries) : 'replace';
        if (!mode) { await Sync.fb.auth.signOut(Sync.fb.au); Sync.base = {}; saveBase(); setStatus('off'); B.toast('Подключение отменено — всё осталось как было'); return; }
        Sync.applying = true;
        const st = clean(S());
        if (mode === 'replace') { st.entries = []; }
        Object.entries(remote).forEach(([p, d]) => {
          if (mode === 'merge' && p.startsWith(COL_META + '/')) {
            // в режиме объединения настройки машины и ТО берём с этого устройства, если они там заполнены
            const k = p.split('/')[1]; const loc = st[k];
            const empty = loc == null || (Array.isArray(loc) ? !loc.length : typeof loc === 'object' ? !Object.keys(loc).length : false);
            if (!empty) return;
          }
          if (mode === 'merge' && isEntry(p) && st.entries.some(e => e.id === p.split('/')[1])) {
            // одна и та же запись — оставляем более свежую
            const loc = st.entries.find(e => e.id === p.split('/')[1]);
            if ((loc.ts || 0) >= (d.ts || 0)) return;
          }
          applyDoc(st, p, clean(d));
        });
        Object.entries(remote).forEach(([p, d]) => { Sync.base.h[p] = stable(d); });
        B.replace(st);
        Sync.applying = false;
        B.save(); B.render();
      }
      saveBase();
      listen();
      await push();
      await cloudBackup(true);
      B.toast(remoteEntries ? 'Облако подключено ☁️' : `Записи загружены в облако ☁️ (${S().entries.length})`);
    } else {
      listen();
      await push();
      cloudBackup(false).catch(() => {});
    }
  } catch (e) { Sync.applying = false; setStatus('error', errText(e)); }
}

function listen() {
  stopListeners();
  const { fs } = Sync.fb;
  for (const c of [COL_META, COL_ENT]) {
    Sync.unsubs.push(fs.onSnapshot(colRef(c), (snap) => {
      let changed = false;
      snap.docChanges().forEach(ch => {
        if (ch.doc.metadata.hasPendingWrites) return;
        const p = `${c}/${ch.doc.id}`;
        if (ch.type === 'removed') { if (Sync.base.h[p] === undefined) return; delete Sync.base.h[p]; applyDoc(S(), p, null); changed = true; return; }
        const data = ch.doc.data(), h = stable(data);
        if (Sync.base.h[p] === h) return;
        Sync.base.h[p] = h; applyDoc(S(), p, clean(data)); changed = true;
      });
      if (changed) {
        saveBase(); Sync.applying = true; B.save(); Sync.applying = false;
        clearTimeout(Sync.rT); Sync.rT = setTimeout(() => { if (!document.activeElement?.matches('input,textarea,select')) B.render(); }, 200);
      }
      Sync.lastSync = new Date();
      if (Sync.status !== 'pending') setStatus(navigator.onLine ? 'synced' : 'offline');
    }, (err) => setStatus('error', errText(err))));
  }
}

function schedule() { if (!Sync.user || Sync.applying) return; clearTimeout(Sync.pushT); Sync.pushT = setTimeout(() => push().catch(() => {}), 800); }

async function push() {
  if (!Sync.user || !Sync.fb) return;
  const { fs } = Sync.fb;
  const cur = docsOf(S()), ops = [];
  for (const [p, d] of Object.entries(cur)) { const c = clean(d), h = stable(c); if (Sync.base.h[p] !== h) ops.push([p, c, h]); }
  const dels = Object.keys(Sync.base.h).filter(p => !(p in cur));
  // защита от случайного массового удаления
  const delEntries = dels.filter(isEntry).length, known = Object.keys(Sync.base.h).filter(isEntry).length;
  if (delEntries >= 5 && delEntries > known * 0.3 && !Sync.massOk) {
    if (!confirm(`Удалить из облака ${delEntries} ${B.plural(delEntries, 'запись', 'записи', 'записей')}? Если это случайность — нажми «Отмена», и они вернутся.`)) {
      const back = await Promise.all(dels.filter(isEntry).map(p => fs.getDoc(docRef(p)).then(d => [p, d]).catch(() => [p, null])));
      back.forEach(([p, d]) => { if (d && d.exists()) applyDoc(S(), p, clean(d.data())); });
      Sync.applying = true; B.save(); Sync.applying = false; B.render(); B.toast('Записи возвращены из облака');
      return push();
    }
  }
  Sync.massOk = false;
  dels.forEach(p => ops.push([p, null, null]));
  if (!ops.length) { if (Sync.status !== 'synced' && Sync.status !== 'error') setStatus(navigator.onLine ? 'synced' : 'offline'); return; }
  setStatus(navigator.onLine ? 'pending' : 'offline');
  try {
    for (let i = 0; i < ops.length; i += 400) {
      const b = fs.writeBatch(Sync.fb.db);
      for (const [p, d, h] of ops.slice(i, i + 400)) {
        if (d) { b.set(docRef(p), d); Sync.base.h[p] = h; } else { b.delete(docRef(p)); delete Sync.base.h[p]; }
      }
      saveBase();
      const commit = b.commit();
      if (navigator.onLine) await commit; else commit.catch(() => {});
    }
    if (navigator.onLine) await fs.waitForPendingWrites(Sync.fb.db);
    Sync.lastSync = new Date(); setStatus(navigator.onLine ? 'synced' : 'offline');
    cloudBackup(false).catch(() => {});
  } catch (e) { setStatus('error', errText(e)); }
}
window.addEventListener('online', () => { if (Sync.user) push(); });
window.addEventListener('offline', () => { if (Sync.user) setStatus('offline'); });

/* ---------- экран «Облако» ---------- */
const time = (d) => d ? d.toLocaleTimeString('ru-RU', { hour: '2-digit', minute: '2-digit' }) : '—';
function sheetHTML() {
  const { ic, esc } = B;
  if (!Sync.configured()) return `<div class="card glass"><p>Облако ещё не настроено в приложении.</p></div>`;
  const pre = (() => { try { return JSON.parse(localStorage.getItem(PRESYNC_KEY)); } catch { return null; } })();
  if (!Sync.user) {
    const n = S().entries.length;
    return `
      <div style="text-align:center;padding:4px 0 14px"><div style="font-size:46px">☁️</div>
        <h2 style="font-size:22px;letter-spacing:-.02em;margin-top:4px">Всё сохраняется само</h2>
        <p class="muted small" style="margin-top:6px">Записи будут сразу попадать в облако, а iPhone и iPad — показывать одно и то же. Без интернета всё работает как раньше и отправится позже.</p></div>
      ${n ? `<div class="card glass"><div class="insight"><div class="ic">🛟</div><p class="small"><b>На этом устройстве ${n} ${B.plural(n, 'запись', 'записи', 'записей')}.</b> При подключении они загрузятся в облако — ничего не удалится. Перед подключением я сама сделаю копию, но можно на всякий случай сохранить ещё и файл.</p></div>
        <button class="btn ghost small block" style="margin-top:12px" data-y="file">${ic('upload')} Сохранить файл-копию</button></div>` : ''}
      ${Sync.status === 'error' ? `<div class="banner low-banner" style="margin:12px 0"><div class="em">⚠️</div><div class="small">${esc(Sync.error)}</div></div>` : ''}
      <div class="form-label">Аккаунт</div>
      <div class="form-group">
        <div class="field"><label>Почта</label><input type="email" id="syEmail" autocomplete="username" inputmode="email" placeholder="name@mail.ru" autocapitalize="off"></div>
        <div class="field"><label>Пароль</label><input type="password" id="syPass" autocomplete="current-password" placeholder="от 6 символов"></div>
      </div>
      <div class="grid2"><button class="btn" data-y="in">Войти</button><button class="btn ghost" data-y="up">Новый аккаунт</button></div>
      <button class="link small" style="margin:12px 6px" data-y="reset">Забыла пароль?</button>
      <p class="tiny" style="margin:4px 6px">Аккаунт создаётся один раз. На втором устройстве — «Войти» с той же почтой и паролем.</p>`;
  }
  const st = { synced: ['ok', 'Всё сохранено'], pending: ['soon', 'Отправка…'], offline: ['soon', 'Нет сети — отправлю позже'], wait: ['soon', 'Подключение…'], error: ['over', 'Ошибка'], off: ['none', 'Выключено'] }[Sync.status] || ['none', '—'];
  return `
    <div style="text-align:center;padding:4px 0 12px"><div style="font-size:46px">☁️</div>
      <div style="margin-top:6px"><span class="badge ${st[0]}">${st[1]}</span></div></div>
    ${Sync.status === 'error' ? `<div class="banner low-banner" style="margin-bottom:12px"><div class="em">⚠️</div><div class="small">${esc(Sync.error)}</div></div>` : ''}
    <div class="card glass">
      <div class="spec-row"><span>Аккаунт</span><b>${esc(Sync.user.email || '')}</b></div>
      <div class="spec-row"><span>Записей</span><b>${S().entries.length}</b></div>
      <div class="spec-row"><span>Синхронизация</span><b>${time(Sync.lastSync)}</b></div>
      <div class="spec-row"><span>Автокопия</span><b>${Sync.base.bak ? B.fmtDate(Sync.base.bak) : '—'}</b></div>
    </div>
    <div class="grid2" style="margin-top:12px"><button class="btn" data-y="now">${ic('check')} Сохранить сейчас</button><button class="btn ghost" data-y="out">Выйти</button></div>
    <div class="form-label">Автокопии в облаке</div>
    <div id="sy-backups"><p class="small muted" style="margin:0 6px">Загружаю…</p></div>
    <p class="tiny" style="margin:10px 6px">Раз в день я сама кладу полную копию в облако и храню последние ${KEEP_BACKUPS}. Если что-то случайно удалилось — восстанови нужный день.</p>
    ${pre ? `<div class="form-label">Копия до подключения</div><div class="list glass"><button class="item" data-y="pre"><span class="cat-ico soft">${ic('download')}</span><div class="body"><div class="t">Скачать файл</div><div class="s">${new Date(pre.at).toLocaleString('ru-RU')} · ${esc(pre.reason)}</div></div></button></div>` : ''}`;
}
async function fillBackups(sh) {
  const el = sh.el.querySelector('#sy-backups'); if (!el || !Sync.user) return;
  try {
    const list = await listBackups();
    el.innerHTML = list.length ? `<div class="list glass">${list.slice(0, 10).map(b => `<button class="item" data-bak="${b.id}"><span class="cat-ico soft">${B.ic('calendar')}</span><div class="body"><div class="t">${B.fmtDate(b.id, true)}</div><div class="s">${b.n} ${B.plural(b.n, 'запись', 'записи', 'записей')}</div></div><span class="link small">Вернуть</span></button>`).join('')}</div>` : '<p class="small muted" style="margin:0 6px">Пока нет — первая появится после сохранения.</p>';
  } catch (e) { el.innerHTML = `<p class="small muted" style="margin:0 6px">${B.esc(errText(e))}</p>`; }
}
function download(text, name) {
  const blob = new Blob([text], { type: 'application/json' });
  const file = new File([blob], name, { type: 'application/json' });
  if (navigator.canShare && navigator.canShare({ files: [file] })) { navigator.share({ files: [file], title: name }).catch(() => {}); return; }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click(); setTimeout(() => a.remove(), 500);
}
async function auth(kind, sh) {
  const email = sh.el.querySelector('#syEmail').value.trim(), pass = sh.el.querySelector('#syPass').value;
  if (!email || !pass) return B.toast('Введи почту и пароль');
  try {
    const { auth, au } = await fbLoad();
    setStatus('wait');
    if (kind === 'up') await auth.createUserWithEmailAndPassword(au, email, pass);
    else await auth.signInWithEmailAndPassword(au, email, pass);
    if (document.activeElement) document.activeElement.blur();
    if (Sync.sheet && !Sync.sheet.closed) Sync.sheet.set(sheetHTML());
  } catch (e) { setStatus('error', errText(e)); B.toast(errText(e)); }
}
function open() {
  const sh = B.openSheet({ title: 'Облако', body: sheetHTML(), onClose: () => { Sync.sheet = null; } });
  Sync.sheet = sh;
  const origSet = sh.set; sh.set = (html) => { origSet(html); fillBackups(sh); };
  fillBackups(sh);
  sh.body.addEventListener('click', async (ev) => {
    const b = ev.target.closest('[data-y],[data-bak]'); if (!b) return;
    const y = b.dataset.y;
    if (y === 'file') download(JSON.stringify(S(), null, 1), `bibika-${B.todayISO()}.json`);
    if (y === 'in' || y === 'up') auth(y, sh);
    if (y === 'reset') {
      const email = sh.el.querySelector('#syEmail').value.trim(); if (!email) return B.toast('Сначала впиши почту');
      try { const { auth: a, au } = await fbLoad(); await a.sendPasswordResetEmail(au, email); B.toast('Письмо для сброса пароля отправлено'); } catch (e) { B.toast(errText(e)); }
    }
    if (y === 'now') { await push(); await cloudBackup(true).catch(e => B.toast(errText(e))); sh.set(sheetHTML()); B.toast('Сохранено в облако'); }
    if (y === 'out') {
      if (!confirm('Выйти из аккаунта? Записи останутся на этом устройстве, но перестанут сохраняться в облако.')) return;
      stopListeners(); await Sync.fb.auth.signOut(Sync.fb.au); Sync.base = {}; saveBase(); sh.set(sheetHTML()); B.render();
    }
    if (y === 'pre') { try { const pre = JSON.parse(localStorage.getItem(PRESYNC_KEY)); download(pre.data, `bibika-before-cloud-${pre.at.slice(0, 10)}.json`); } catch {} }
    if (b.dataset.bak) {
      if (!confirm(`Вернуть все данные на ${B.fmtDate(b.dataset.bak, true)}? Текущие записи заменятся копией (их копия тоже сохранится).`)) return;
      try { await restoreBackup(b.dataset.bak); B.toast('Данные восстановлены'); sh.close(); } catch (e) { B.toast(errText(e)); }
    }
  });
}

/* ---------- подключение к приложению ---------- */
function init() {
  B = window.__bibika;
  window.BibikaSync = {
    schedule, open, dot, configured: Sync.configured,
    get user() { return Sync.user; },
    allowMassDelete: () => { Sync.massOk = true; }
  };
  document.querySelectorAll('.cloud-dot').forEach(el => { el.className = 'cloud-dot ' + dot(); });
  start();
}
if (window.__bibika) init(); else window.addEventListener('bibika:ready', init, { once: true });
})();
