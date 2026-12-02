/* ============ Бибика · логика приложения ============ */
(() => {
'use strict';

const { CATEGORIES, ENGINES, GEARBOXES, MAINTENANCE, SPECS, ARTICLES, DEFAULT_REMINDERS, NEED, REBUY } = window.KB;
const STORE_KEY = 'bibika.v1';
const DAY = 86400000;

/* ================= Иконки ================= */
const P = {
  home: '<path d="M3 10.5 12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>',
  list: '<path d="M9 6h12M9 12h12M9 18h12"/><circle cx="4.5" cy="6" r="1.2" fill="currentColor"/><circle cx="4.5" cy="12" r="1.2" fill="currentColor"/><circle cx="4.5" cy="18" r="1.2" fill="currentColor"/>',
  chart: '<path d="M5 20v-6M12 20V5M19 20V10"/>',
  book: '<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.8.8 1 1.5 1 2.5h6c0-1 .2-1.7 1-2.5A6 6 0 0 0 12 3z"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  sliders: '<path d="M4 7h9M17 7h3M4 17h3M11 17h9"/><circle cx="15" cy="7" r="2"/><circle cx="9" cy="17" r="2"/>',
  gear: '<circle cx="12" cy="12" r="3"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9 7 7M17 17l2.1 2.1M4.9 19.1 7 17M17 7l2.1-2.1"/>',
  fuel: '<path d="M4 21V5a2 2 0 0 1 2-2h7a2 2 0 0 1 2 2v16M3 21h13M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V8l-3-3"/><path d="M7 7h5v4H7z"/>',
  wrench: '<path d="M14.7 6.3a4 4 0 0 0-5.4 5.1L3.5 17.2a2 2 0 0 0 2.8 2.8l5.8-5.8a4 4 0 0 0 5.1-5.4l-2.6 2.6-2.4-.5-.5-2.4z"/>',
  drop: '<path d="M12 3s6 6.4 6 11a6 6 0 0 1-12 0c0-4.6 6-11 6-11z"/>',
  box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9"/>',
  bag: '<path d="M5 8h14l-1 12H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  tire: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3.5"/><path d="M12 3v5.5M12 15.5V21M3 12h5.5M15.5 12H21"/>',
  doc: '<path d="M7 3h7l5 5v12a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  parking: '<rect x="3" y="3" width="18" height="18" rx="4"/><path d="M10 17V7h3a3 3 0 0 1 0 6h-3"/>',
  dots: '<circle cx="5" cy="12" r="1.4" fill="currentColor"/><circle cx="12" cy="12" r="1.4" fill="currentColor"/><circle cx="19" cy="12" r="1.4" fill="currentColor"/>',
  star: '<path fill="currentColor" stroke="none" d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3L2.9 9.5l6.3-.9z"/>',
  calendar: '<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M3 10h18M8 3v4M16 3v4"/>',
  bell: '<path d="M6 16v-5a6 6 0 0 1 12 0v5l2 2H4z"/><path d="M10 21h4"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  chev: '<path d="m9 6 6 6-6 6"/>',
  close: '<path d="M6 6l12 12M18 6 6 18"/>',
  trash: '<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/>',
  copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
  gauge: '<path d="M4 18a9 9 0 1 1 16 0"/><path d="m12 14 4-5"/>',
  car: '<path d="M5 17H4a1 1 0 0 1-1-1v-3l2-5a2 2 0 0 1 2-1.3h10A2 2 0 0 1 19 8l2 5v3a1 1 0 0 1-1 1h-1M3 13h18M9.5 17h5"/><circle cx="7.5" cy="17" r="2"/><circle cx="16.5" cy="17" r="2"/>',
  wind: '<path d="M3 8h11a3 3 0 1 0-3-3M3 12h16a3 3 0 1 1-3 3M3 16h7"/>',
  spark: '<path d="M13 2 4 14h7l-1 8 9-12h-7z"/>',
  brake: '<circle cx="12" cy="12" r="6"/><path d="M5 5.5a9.5 9.5 0 0 0 0 13M19 5.5a9.5 9.5 0 0 1 0 13M12 9v3.5M12 15v.01"/>',
  thermo: '<path d="M10 14V4a2 2 0 0 1 4 0v10a4 4 0 1 1-4 0z"/>',
  wiper: '<path d="M12 20 6 7"/><path d="M3 18a13 13 0 0 1 18 0"/>',
  snow: '<path d="M12 2v20M4 6.5l16 11M20 6.5l-16 11"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6 19 19M5 19l1.4-1.4M17.6 6.4 19 5"/>',
  battery: '<rect x="3" y="7" width="18" height="12" rx="2"/><path d="M7 7V5M17 7V5M6 13h3M15 13h3M16.5 11.5v3"/>',
  alert: '<path d="M12 3 2 20h20z"/><path d="M12 10v4M12 17v.01"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  upload: '<path d="M12 16V5M7 10l5-5 5 5M5 20h14"/>',
  sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/>',
  check: '<path d="m5 12 5 5 9-10"/>',
  route: '<circle cx="6" cy="19" r="2"/><circle cx="18" cy="5" r="2"/><path d="M8 19h8a3 3 0 0 0 0-6H8a3 3 0 0 1 0-6h8"/>',
  heart: '<path d="M12 20s-7-4.4-9-9a4.8 4.8 0 0 1 9-3 4.8 4.8 0 0 1 9 3c-2 4.6-9 9-9 9z"/>',
  cloud: '<path d="M7 18.5a4.5 4.5 0 0 1-.7-8.95A6 6 0 0 1 17.9 9a4.75 4.75 0 0 1-.4 9.5z"/>',
  info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v5M12 8v.01"/>'
};
const ic = (n, cls = '') => `<svg class="${cls}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round">${P[n] || P.dots}</svg>`;

const CAR_ART = `<svg viewBox="0 0 200 92" class="car-art" aria-hidden="true">
  <defs>
    <linearGradient id="cg" x1="0" x2="1" y1="0" y2="1"><stop offset="0" stop-color="#ff8fb1"/><stop offset=".55" stop-color="#e0457b"/><stop offset="1" stop-color="#8b5cf6"/></linearGradient>
    <linearGradient id="cw" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".9"/><stop offset="1" stop-color="#cfe6ff" stop-opacity=".55"/></linearGradient>
  </defs>
  <ellipse cx="100" cy="84" rx="88" ry="5" fill="#000" opacity=".12"/>
  <path d="M10 62c0-9 6-13 18-15l30-5c12-11 26-18 46-18h26c15 1 26 8 38 18l14 4c8 2 12 8 12 16v4c0 3-2 4-5 4H12c-3 0-4-1-4-4z" fill="url(#cg)"/>
  <path d="M64 42l12-11c6-4 14-5 24-5v16zM106 26h24c10 1 18 6 28 16h-52z" fill="url(#cw)"/>
  <path d="M18 54h170" stroke="#fff" stroke-opacity=".35" stroke-width="2" stroke-linecap="round"/>
  <path d="M182 52h8" stroke="#fff3c4" stroke-width="4" stroke-linecap="round"/>
  <g><circle cx="48" cy="70" r="14" fill="#2b2230"/><circle cx="48" cy="70" r="7" fill="#d9d4de"/><circle cx="48" cy="70" r="2.5" fill="#2b2230"/></g>
  <g><circle cx="156" cy="70" r="14" fill="#2b2230"/><circle cx="156" cy="70" r="7" fill="#d9d4de"/><circle cx="156" cy="70" r="2.5" fill="#2b2230"/></g>
</svg>`;

/* ================= Утилиты ================= */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
const nf0 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 0 });
const nf1 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 1, minimumFractionDigits: 1 });
const nf2 = new Intl.NumberFormat('ru-RU', { maximumFractionDigits: 2, minimumFractionDigits: 2 });
const rub = (v) => nf0.format(Math.round(v || 0)) + ' ₽';
const rubK = (v) => Math.abs(v) >= 10000 ? nf1.format(v / 1000).replace(',0', '') + ' тыс' : nf0.format(v);
const km = (v) => nf0.format(Math.round(v || 0)) + ' км';
const num = (v) => { const n = parseFloat(String(v ?? '').replace(/\s/g, '').replace(',', '.')); return isFinite(n) ? n : null; };
const todayISO = () => toISO(new Date());
const toISO = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
const parseD = (s) => { const [y, m, d] = s.split('-').map(Number); return new Date(y, m - 1, d); };
const MONTHS = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
const MONTHS_GEN = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];
const MONTHS_PREP = ['январе', 'феврале', 'марте', 'апреле', 'мае', 'июне', 'июле', 'августе', 'сентябре', 'октябре', 'ноябре', 'декабре'];
const MONTHS_SH = ['янв', 'фев', 'мар', 'апр', 'май', 'июн', 'июл', 'авг', 'сен', 'окт', 'ноя', 'дек'];
const mkey = (iso) => iso.slice(0, 7);
const mlabel = (key, short) => { const [y, m] = key.split('-').map(Number); return short ? MONTHS_SH[m - 1] : `${MONTHS[m - 1]} ${y}`; };
const fmtDate = (iso, withYear) => { const d = parseD(iso); const y = d.getFullYear() !== new Date().getFullYear() || withYear; return `${d.getDate()} ${MONTHS_GEN[d.getMonth()]}${y ? ' ' + d.getFullYear() : ''}`; };
const daysBetween = (a, b) => Math.round((parseD(b) - parseD(a)) / DAY);
const addDays = (iso, n) => toISO(new Date(parseD(iso).getTime() + n * DAY));
const addMonths = (iso, n) => { const d = parseD(iso); d.setMonth(d.getMonth() + n); return toISO(d); };
const plural = (n, a, b, c) => { n = Math.abs(n) % 100; const n1 = n % 10; if (n > 10 && n < 20) return c; if (n1 > 1 && n1 < 5) return b; if (n1 === 1) return a; return c; };
const relDays = (d) => {
  if (d === 0) return 'сегодня'; if (d === 1) return 'завтра'; if (d === -1) return 'вчера';
  const a = Math.abs(d);
  let s;
  if (a < 45) s = `${a} ${plural(a, 'день', 'дня', 'дней')}`;
  else if (a < 365) { const m = Math.round(a / 30.4); s = `${m} ${plural(m, 'месяц', 'месяца', 'месяцев')}`; }
  else { const y = Math.round(a / 36.5) / 10; s = `${String(y).replace('.', ',')} г.`; }
  return d > 0 ? `через ${s}` : `${s} назад`;
};
const catOf = (id) => CATEGORIES.find(c => c.id === id) || CATEGORIES[CATEGORIES.length - 1];
const cc = (cat) => `--cc: var(--c${catOf(cat).color})`;
const catIco = (cat, cls = '') => `<span class="cat-ico ${cls}" style="${cc(cat)}">${ic(catOf(cat).icon)}</span>`;
const starsHTML = (r) => r ? `<span class="stars">${[1, 2, 3, 4, 5].map(i => `<span class="${i <= r ? '' : 'off'}">${ic('star')}</span>`).join('')}</span>` : '';
const avg = (a) => a.length ? a.reduce((s, x) => s + x, 0) / a.length : 0;
const sum = (a) => a.reduce((s, x) => s + x, 0);

/* ================= Хранилище ================= */
const defaultState = () => ({
  v: 1, onboarded: false,
  car: { name: 'Моя Октавия', model: 'Škoda Octavia A5 FL', year: 2011, engine: '1.6mpi', gearbox: 'mt5', body: 'Лифтбек', plate: '', vin: '', fuel: 'АИ-95', tank: 55 },
  entries: [], mileageLog: [], maint: {}, reminders: DEFAULT_REMINDERS.map(r => ({ ...r })), checks: {}
});
let S;
function load() {
  try { S = Object.assign(defaultState(), JSON.parse(localStorage.getItem(STORE_KEY)) || {}); }
  catch { S = defaultState(); }
  S.car = Object.assign(defaultState().car, S.car);
}
function save() {
  try { localStorage.setItem(STORE_KEY, JSON.stringify(S)); } catch (e) { toast('Не удалось сохранить: память переполнена'); }
  if (window.BibikaSync) window.BibikaSync.schedule();
}

const UI = { tab: 'home', logSeg: 'entries', logCat: 'all', logQ: '', period: '12m', tipTag: 'all' };

/* ================= Производные данные ================= */
const sorted = () => [...S.entries].sort((a, b) => b.date.localeCompare(a.date) || (b.mileage || 0) - (a.mileage || 0) || (b.ts || 0) - (a.ts || 0));
function mileagePoints() {
  const pts = [...S.mileageLog.map(m => ({ date: m.date, km: m.km })), ...S.entries.filter(e => e.mileage).map(e => ({ date: e.date, km: e.mileage }))];
  return pts.sort((a, b) => a.date.localeCompare(b.date) || a.km - b.km);
}
function currentMileage() { const p = mileagePoints(); return p.length ? Math.max(...p.map(x => x.km)) : 0; }
function kmPerDay() {
  const p = mileagePoints();
  if (p.length >= 2) {
    const recent = p.filter(x => daysBetween(x.date, todayISO()) <= 400);
    const arr = recent.length >= 2 ? recent : p;
    const first = arr[0], last = arr.reduce((m, x) => x.km > m.km ? x : m, arr[0]);
    const d = daysBetween(first.date, last.date);
    if (d >= 10 && last.km > first.km) return (last.km - first.km) / d;
  }
  return 40;
}

/* расход топлива по полным бакам */
function fuelSegments(list = S.entries) {
  const fills = list.filter(e => e.cat === 'fuel' && e.liters && e.mileage).sort((a, b) => a.mileage - b.mileage || a.date.localeCompare(b.date));
  const segs = []; let anchor = null, acc = 0;
  for (const f of fills) {
    if (anchor) {
      acc += f.liters;
      if (f.fullTank) {
        const dist = f.mileage - anchor.mileage;
        if (dist > 50) segs.push({ from: anchor, to: f, km: dist, liters: acc, l100: acc / dist * 100, type: f.sub, date: f.date });
        anchor = f; acc = 0;
      }
    } else if (f.fullTank) { anchor = f; acc = 0; }
  }
  return segs;
}
function avgConsumption(segs = fuelSegments()) {
  const k = sum(segs.map(s => s.km)); return k > 0 ? sum(segs.map(s => s.liters)) / k * 100 : null;
}
const ppl = (e) => e.ppl || (e.liters ? e.amount / e.liters : null);

/* ================= Обслуживание ================= */
const applicable = () => MAINTENANCE.filter(t => !t.when || t.when(S.car));
const taskKm = (t) => t.kmBy ? t.kmBy(S.car) : t.km;
function taskLast(t) {
  let last = null;
  for (const e of S.entries) if ((e.tasks || []).includes(t.id)) {
    if (!last || e.date > last.date) last = { date: e.date, km: e.mileage || null, entry: e };
  }
  const m = S.maint[t.id];
  if (m && (!last || m.date > last.date)) last = { date: m.date, km: m.km || null, manual: true };
  return last;
}
function taskStatus(t) {
  const last = taskLast(t), cur = currentMileage(), kpd = kmPerDay(), today = todayISO();
  const ikm = taskKm(t);
  if (!last) return { t, status: 'none', last: null };
  let daysLeft = Infinity, kmLeft = null, frac = 0;
  if (t.months) { const due = addMonths(last.date, t.months); daysLeft = daysBetween(today, due); frac = Math.max(frac, 1 - daysLeft / (t.months * 30.4)); }
  if (ikm && last.km != null && cur) {
    kmLeft = last.km + ikm - cur;
    const dByKm = Math.round(kmLeft / kpd);
    daysLeft = Math.min(daysLeft, dByKm);
    frac = Math.max(frac, 1 - kmLeft / ikm);
  }
  const status = (daysLeft <= 0 || (kmLeft != null && kmLeft <= 0)) ? 'over' : (daysLeft <= 45 || (kmLeft != null && kmLeft <= 1500)) ? 'soon' : 'ok';
  return { t, status, last, daysLeft, kmLeft, frac: Math.min(1, Math.max(0, frac)), dueDate: isFinite(daysLeft) ? addDays(today, daysLeft) : null, dueKm: ikm && last.km != null ? last.km + ikm : null };
}
function allStatuses() {
  const order = { over: 0, soon: 1, ok: 2, none: 3 };
  return applicable().map(taskStatus).sort((a, b) => order[a.status] - order[b.status] || (a.daysLeft ?? 1e9) - (b.daysLeft ?? 1e9));
}
function taskCost(t) {
  const own = S.entries.filter(e => (e.tasks || []).includes(t.id)).map(e => e.amount / (e.tasks.length || 1));
  return own.length ? { v: avg(own), own: true } : { v: (t.price[0] + t.price[1]) / 2, own: false };
}
function forecastYear() {
  const kpd = kmPerDay(); const items = []; let total = 0;
  for (const st of allStatuses()) {
    if (st.status === 'none') continue;
    const t = st.t, ikm = taskKm(t);
    const period = Math.min(t.months ? t.months * 30.4 : Infinity, ikm ? ikm / kpd : Infinity);
    if (!isFinite(period)) continue;
    let d = Math.max(0, st.daysLeft), n = 0;
    while (d <= 365) { n++; d += period; }
    if (n) { const c = taskCost(t); items.push({ t, n, cost: c.v * n, own: c.own, first: Math.max(0, st.daysLeft) }); total += c.v * n; }
  }
  const since = addMonths(todayISO(), -3);
  const fuel3 = sum(S.entries.filter(e => e.cat === 'fuel' && e.date >= since).map(e => e.amount));
  const fuelSpan = Math.max(1, Math.min(3, monthsWithData('fuel', since)));
  const fuelYear = fuel3 / fuelSpan * 12;
  return { items: items.sort((a, b) => a.first - b.first), total, fuelYear };
}
function monthsWithData(cat, since) {
  return new Set(S.entries.filter(e => e.cat === cat && e.date >= since).map(e => mkey(e.date))).size;
}

/* ================= Напоминания ================= */
function reminderDate(r) {
  if (r.date) return r.date;
  if (r.seasonal) {
    const y = new Date().getFullYear(); let d = `${y}-${r.seasonal}`;
    if (d < addDays(todayISO(), -7)) d = `${y + 1}-${r.seasonal}`;
    return d;
  }
  return null;
}
const upcomingReminders = (days = 30) => S.reminders.map(r => ({ r, d: reminderDate(r) })).filter(x => x.d && daysBetween(todayISO(), x.d) <= days).sort((a, b) => a.d.localeCompare(b.d));

/* ================= Тосты ================= */
let toastT;
function toast(msg) { const t = $('#toast'); t.textContent = msg; t.classList.add('show'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('show'), 2200); }
const haptic = () => { try { navigator.vibrate && navigator.vibrate(8); } catch {} };

/* ================= Листы ================= */
const sheetStack = [];
function openSheet({ title = '', body = '', action = null, onMount = null, onClose = null, cls = '' }) {
  const wrap = document.createElement('div');
  wrap.className = 'sheet-wrap';
  wrap.style.zIndex = 50 + sheetStack.length * 2;
  wrap.innerHTML = `<div class="sheet-backdrop"></div>
    <div class="sheet ${cls}" role="dialog" aria-modal="true" aria-label="${esc(title)}">
      <div class="sheet-head">
        <button class="icon-btn" data-close aria-label="Закрыть">${ic('close')}</button>
        <h3>${esc(title)}</h3>
        ${action ? `<button class="head-act" data-head-act>${esc(action.label)}</button>` : '<span style="width:36px"></span>'}
      </div>
      <div class="sheet-body">${body}</div>
    </div>`;
  $('#sheets').appendChild(wrap);
  document.body.style.overflow = 'hidden';
  const api = {
    el: wrap, body: $('.sheet-body', wrap),
    set(html) { const st = api.body.scrollTop; api.body.innerHTML = html; api.body.scrollTop = st; },
    close() {
      if (api.closed) return; api.closed = true;
      wrap.classList.add('closing'); $('.sheet', wrap).classList.add('closing');
      setTimeout(() => { wrap.remove(); }, 230);
      sheetStack.splice(sheetStack.indexOf(api), 1);
      if (!sheetStack.length) document.body.style.overflow = '';
      onClose && onClose();
    }
  };
  $('.sheet-backdrop', wrap).onclick = api.close;
  $('[data-close]', wrap).onclick = api.close;
  if (action) $('[data-head-act]', wrap).onclick = () => action.fn(api);
  // свайп вниз по шапке
  const head = $('.sheet-head', wrap), sh = $('.sheet', wrap);
  let y0 = null;
  head.addEventListener('touchstart', e => { y0 = e.touches[0].clientY; }, { passive: true });
  head.addEventListener('touchmove', e => { if (y0 == null) return; const dy = Math.max(0, e.touches[0].clientY - y0); sh.style.transform = `translateY(${dy}px)`; }, { passive: true });
  head.addEventListener('touchend', e => { if (y0 == null) return; const dy = e.changedTouches[0].clientY - y0; y0 = null; sh.style.transform = ''; if (dy > 90) api.close(); });
  sheetStack.push(api);
  onMount && onMount(api);
  return api;
}
const closeAllSheets = () => [...sheetStack].reverse().forEach(s => s.close());

/* ================= Графики ================= */
function niceMax(v) { if (v <= 0) return 1; const p = Math.pow(10, Math.floor(Math.log10(v))); const n = v / p; return (n <= 1 ? 1 : n <= 2 ? 2 : n <= 2.5 ? 2.5 : n <= 5 ? 5 : 10) * p; }

/* столбцы по месяцам, сложенные по категориям */
function stackedBars(el, months, { onPick } = {}) {
  const W = Math.max(280, el.clientWidth), H = 190, padL = 34, padB = 22, padT = 10;
  const max = niceMax(Math.max(...months.map(m => m.total), 1));
  const n = months.length, slot = (W - padL) / n, bw = Math.min(28, slot * 0.62);
  const y = (v) => padT + (H - padT - padB) * (1 - v / max);
  const avgV = avg(months.filter(m => m.total > 0).map(m => m.total));
  let s = `<svg class="chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  for (let i = 0; i <= 2; i++) { const v = max * i / 2, yy = y(v); s += `<line class="grid" x1="${padL}" x2="${W}" y1="${yy}" y2="${yy}"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end">${rubK(v)}</text>`; }
  months.forEach((m, i) => {
    const x = padL + slot * i + (slot - bw) / 2;
    let acc = 0;
    const cats = CATEGORIES.filter(c => m.parts[c.id] > 0);
    cats.forEach((c, j) => {
      const v = m.parts[c.id], y1 = y(acc + v), y0 = y(acc);
      const h = Math.max(0, y0 - y1 - (j < cats.length - 1 ? 2 : 0));
      const top = j === cats.length - 1;
      const r = top ? Math.min(4, h, bw / 2) : 0;
      s += top && h > 0
        ? `<path d="M${x},${y0 - 2 * (j > 0 ? 0 : 0)} V${y1 + r} Q${x},${y1} ${x + r},${y1} H${x + bw - r} Q${x + bw},${y1} ${x + bw},${y1 + r} V${y0} Z" fill="var(--c${c.color})"/>`
        : `<rect x="${x}" y="${y1 + (top ? 0 : 2)}" width="${bw}" height="${h}" fill="var(--c${c.color})"/>`;
      acc += v;
    });
    if (n <= 12 || i % 2 === 0) s += `<text x="${x + bw / 2}" y="${H - 6}" text-anchor="middle">${mlabel(m.key, true)}</text>`;
    s += `<rect class="bar-hit" data-i="${i}" x="${padL + slot * i}" y="0" width="${slot}" height="${H - padB}"/>`;
  });
  if (avgV > 0) s += `<line class="avg" x1="${padL}" x2="${W}" y1="${y(avgV)}" y2="${y(avgV)}"/><text x="${W - 2}" y="${y(avgV) - 5}" text-anchor="end">среднее ${rubK(avgV)}</text>`;
  s += '</svg><div class="chart-tip"></div>';
  el.innerHTML = s;
  const tip = $('.chart-tip', el);
  $$('.bar-hit', el).forEach(r => {
    const i = +r.dataset.i, m = months[i];
    const show = () => {
      tip.innerHTML = `<b>${mlabel(m.key)}</b><br>${rub(m.total)}`;
      tip.style.left = Math.min(W - 60, Math.max(60, padL + slot * i + slot / 2)) + 'px';
      tip.style.top = (y(m.total) - 6) + 'px';
      tip.classList.add('show');
    };
    r.addEventListener('pointerenter', show);
    r.addEventListener('pointerleave', () => tip.classList.remove('show'));
    r.addEventListener('click', () => { haptic(); onPick && onPick(m); });
  });
}

/* линейный график по датам: series = [{name, color, pts:[{d, v, label}]}] */
function lineChart(el, series, { fmt = (v) => nf2.format(v), unit = '' } = {}) {
  const all = series.flatMap(s => s.pts);
  if (all.length < 2) { el.innerHTML = '<p class="small muted">Нужно хотя бы две записи, чтобы построить график.</p>'; return; }
  const W = Math.max(280, el.clientWidth), H = 170, padL = 40, padB = 22, padT = 12, padR = 8;
  const ts = all.map(p => parseD(p.d).getTime()); const t0 = Math.min(...ts), t1 = Math.max(...ts) || t0 + 1;
  const vs = all.map(p => p.v); let lo = Math.min(...vs), hi = Math.max(...vs);
  const pad = (hi - lo) * 0.15 || hi * 0.05 || 1; lo -= pad; hi += pad;
  const x = (d) => padL + (W - padL - padR) * ((parseD(d).getTime() - t0) / (t1 - t0 || 1));
  const y = (v) => padT + (H - padT - padB) * (1 - (v - lo) / (hi - lo));
  let s = `<svg class="chart" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">`;
  for (let i = 0; i <= 2; i++) { const v = lo + (hi - lo) * i / 2, yy = y(v); s += `<line class="grid" x1="${padL}" x2="${W - padR}" y1="${yy}" y2="${yy}"/><text x="${padL - 6}" y="${yy + 4}" text-anchor="end">${fmt(v)}</text>`; }
  const d0 = new Date(t0), d1 = new Date(t1);
  s += `<text x="${padL}" y="${H - 6}">${MONTHS_SH[d0.getMonth()]} ${String(d0.getFullYear()).slice(2)}</text><text x="${W - padR}" y="${H - 6}" text-anchor="end">${MONTHS_SH[d1.getMonth()]} ${String(d1.getFullYear()).slice(2)}</text>`;
  series.forEach(se => {
    const pts = [...se.pts].sort((a, b) => a.d.localeCompare(b.d));
    if (pts.length > 1) s += `<polyline fill="none" stroke="var(--c${se.color})" stroke-width="2" stroke-linejoin="round" stroke-linecap="round" points="${pts.map(p => `${x(p.d).toFixed(1)},${y(p.v).toFixed(1)}`).join(' ')}"/>`;
    pts.forEach(p => { s += `<circle cx="${x(p.d)}" cy="${y(p.v)}" r="3" fill="var(--c${se.color})" stroke="var(--surface)" stroke-width="1.5"/>`; });
  });
  s += `<line class="xh" x1="0" x2="0" y1="${padT}" y2="${H - padB}" stroke="var(--text-3)" stroke-width="1" opacity="0"/>`;
  s += `<rect x="${padL}" y="0" width="${W - padL}" height="${H}" fill="transparent" class="hit"/></svg><div class="chart-tip"></div>`;
  el.innerHTML = s;
  const tip = $('.chart-tip', el), xh = $('.xh', el), hit = $('.hit', el);
  const flat = series.flatMap(se => se.pts.map(p => ({ ...p, se })));
  const move = (ev) => {
    const r = el.getBoundingClientRect(); const mx = ev.clientX - r.left;
    let best = null, bd = 1e9; flat.forEach(p => { const dd = Math.abs(x(p.d) - mx); if (dd < bd) { bd = dd; best = p; } });
    if (!best) return;
    const same = flat.filter(p => p.d === best.d);
    xh.setAttribute('x1', x(best.d)); xh.setAttribute('x2', x(best.d)); xh.setAttribute('opacity', .5);
    tip.innerHTML = `<b>${fmtDate(best.d, true)}</b>` + same.map(p => `<br><span style="color:var(--c${p.se.color})">●</span> ${esc(p.se.name)}: ${fmt(p.v)}${unit}${p.label ? ' · ' + esc(p.label) : ''}`).join('');
    tip.style.left = Math.min(W - 80, Math.max(80, x(best.d))) + 'px'; tip.style.top = Math.max(40, y(best.v) - 8) + 'px'; tip.classList.add('show');
  };
  hit.addEventListener('pointermove', move); hit.addEventListener('pointerdown', move);
  hit.addEventListener('pointerleave', () => { tip.classList.remove('show'); xh.setAttribute('opacity', 0); });
}
const legendHTML = (items) => `<div class="legend">${items.map(i => `<span style="--cc:var(--c${i.color})"><i></i>${esc(i.name)}</span>`).join('')}</div>`;

/* ================= Аналитика ================= */
function periodStart() {
  if (UI.period === 'all') return '0000-00-00';
  const n = UI.period === '6m' ? 6 : 12;
  const d = new Date(); d.setDate(1); d.setMonth(d.getMonth() - n + 1); return toISO(d);
}
function monthsSeries(list, startISO) {
  const first = list.length ? list.reduce((m, e) => e.date < m ? e.date : m, todayISO()) : todayISO();
  const s = startISO !== '0000-00-00' ? startISO : first;
  const out = []; const d = parseD(s.slice(0, 7) + '-01'); const end = mkey(todayISO());
  while (mkey(toISO(d)) <= end) { out.push({ key: mkey(toISO(d)), total: 0, parts: {}, items: [] }); d.setMonth(d.getMonth() + 1); if (out.length > 60) break; }
  const idx = Object.fromEntries(out.map((m, i) => [m.key, i]));
  list.forEach(e => { const i = idx[mkey(e.date)]; if (i == null) return; const m = out[i]; m.total += e.amount; m.parts[e.cat] = (m.parts[e.cat] || 0) + e.amount; m.items.push(e); });
  return out;
}
function byCategory(list) {
  const m = {}; list.forEach(e => { m[e.cat] = (m[e.cat] || 0) + e.amount; });
  return CATEGORIES.filter(c => m[c.id]).map(c => ({ c, v: m[c.id] })).sort((a, b) => b.v - a.v);
}
function insights(list, months) {
  const out = [];
  const withData = months.filter(m => m.total > 0);
  const avgM = avg(withData.map(m => m.total));
  // месяцы выше среднего
  const peaks = withData.filter(m => m.total > avgM * 1.3).sort((a, b) => b.total - a.total).slice(0, 2);
  peaks.forEach(m => {
    const top = [...m.items].sort((a, b) => b.amount - a.amount)[0];
    const [y, mm] = m.key.split('-').map(Number);
    out.push({ ic: '📈', html: `В <b>${MONTHS_PREP[mm - 1]}${y !== new Date().getFullYear() ? ' ' + y : ''}</b> траты на ${Math.round((m.total / avgM - 1) * 100)}% выше среднего. Главная причина — <b>${esc(entryTitle(top))}</b> (${rub(top.amount)}).`, act: `month:${m.key}` });
  });
  // топливо: лучшая АЗС
  const fuel = list.filter(e => e.cat === 'fuel' && ppl(e));
  const st = groupBy(fuel.filter(e => e.place), e => e.place.trim());
  const stations = Object.entries(st).filter(([, a]) => a.length >= 2).map(([k, a]) => ({ k, p: avg(a.map(ppl)), n: a.length }));
  if (stations.length >= 2) {
    stations.sort((a, b) => a.p - b.p);
    const b = stations[0], w = stations[stations.length - 1];
    if (w.p - b.p > 0.3) out.push({ ic: '⛽', html: `Выгоднее всего заправляться на <b>${esc(b.k)}</b> — в среднем ${nf2.format(b.p)} ₽/л. Это на ${nf2.format(w.p - b.p)} ₽/л дешевле, чем ${esc(w.k)}: ≈ ${rub((w.p - b.p) * 45)} на каждом баке.`, act: 'cat:fuel' });
  }
  // расход по типам топлива
  const segs = fuelSegments(list); const bt = groupBy(segs, s => s.type || '—');
  const types = Object.entries(bt).filter(([, a]) => sum(a.map(s => s.km)) > 300).map(([k, a]) => ({ k, l: sum(a.map(s => s.liters)) / sum(a.map(s => s.km)) * 100 }));
  if (types.length >= 2) {
    types.sort((a, b) => a.l - b.l);
    out.push({ ic: '🧪', html: `На <b>${esc(types[0].k)}</b> машина тратит ${nf1.format(types[0].l)} л/100 км, на ${esc(types[types.length - 1].k)} — ${nf1.format(types[types.length - 1].l)}. Сравни с разницей в цене за литр!`, act: 'cat:fuel' });
  } else if (segs.length) {
    out.push({ ic: '🚗', html: `Средний расход — <b>${nf1.format(avgConsumption(segs))} л/100 км</b>. Для 1.6 MPI в городе норма 8–10 л, на трассе 6–7.`, act: 'cat:fuel' });
  }
  // мойки
  const wash = groupBy(list.filter(e => e.cat === 'wash' && e.sub), e => e.sub);
  const wtypes = Object.entries(wash).map(([k, a]) => ({ k, p: avg(a.map(e => e.amount)), n: a.length })).filter(x => x.n >= 1).sort((a, b) => a.p - b.p);
  if (wtypes.length >= 2) out.push({ ic: '🫧', html: `${esc(wtypes[0].k)} в среднем стоит <b>${rub(wtypes[0].p)}</b>, ${esc(wtypes[wtypes.length - 1].k).toLowerCase()} — ${rub(wtypes[wtypes.length - 1].p)}. Всего моек за период: ${sum(wtypes.map(w => w.n))}.`, act: 'cat:wash' });
  // спонтанные покупки
  const imp = list.filter(e => e.need === 'impulse');
  if (imp.length) out.push({ ic: '✨', html: `Спонтанные покупки: <b>${rub(sum(imp.map(e => e.amount)))}</b> (${imp.length} шт.). Не страшно — но можно взять на заметку 😉`, act: 'cat:shop' });
  // не брать снова
  const no = list.filter(e => e.rebuy === 'no' && (e.brand || e.title));
  if (no.length) out.push({ ic: '🚫', html: `Не стоит покупать снова: <b>${esc([...new Set(no.map(e => e.brand || e.title))].slice(0, 3).join(', '))}</b>.`, act: 'reviews' });
  // самая дорогая категория
  const bc = byCategory(list.filter(e => e.cat !== 'fuel'));
  if (bc.length) { const t = sum(list.map(e => e.amount)); out.push({ ic: '💡', html: `Кроме топлива, больше всего уходит на «${esc(bc[0].c.name)}» — ${Math.round(bc[0].v / t * 100)}% всех трат.`, act: `cat:${bc[0].c.id}` }); }
  return out;
}
const groupBy = (a, f) => a.reduce((m, x) => { const k = f(x); (m[k] = m[k] || []).push(x); return m; }, {});
function entryTitle(e) {
  if (!e) return '';
  if (e.title) return e.title;
  if (e.cat === 'fuel') return `Заправка ${e.sub || ''}`.trim();
  if (e.tasks && e.tasks.length) { const t = MAINTENANCE.find(x => x.id === e.tasks[0]); if (t) return t.name; }
  return e.sub || catOf(e.cat).name;
}
function entrySub(e) {
  const bits = [];
  if (e.cat === 'fuel' && e.liters) bits.push(`${nf1.format(e.liters)} л × ${nf2.format(ppl(e))} ₽`);
  else if (e.brand) bits.push(e.brand);
  if (e.place) bits.push(e.place);
  if (!bits.length && e.sub && e.title) bits.push(e.sub);
  if (!bits.length) bits.push(catOf(e.cat).name);
  return bits.join(' · ');
}

/* ================= Бензобак ================= */
const clamp01 = (v) => Math.max(0, Math.min(1, v));
function lastPpl() { const e = sorted().find(x => x.cat === 'fuel' && ppl(x)); return e ? ppl(e) : 62; }
function estKmNow() {
  const p = mileagePoints(); if (!p.length) return { km: null, extrapolated: true };
  const last = p.reduce((m, x) => x.km > m.km ? x : m, p[0]);
  const d = Math.max(0, daysBetween(last.date, todayISO()));
  return { km: Math.round(last.km + kmPerDay() * d), extrapolated: d > 0 };
}
function fuelState() {
  const tank = S.car.tank || 55, cons = avgConsumption() || 9, kpd = kmPerDay(), pp = lastPpl();
  const after = (e, a) => e.date > a.date || (e.date === a.date && (e.ts || 0) > (a.ts || 0));
  const fills = S.entries.filter(e => e.cat === 'fuel');
  let anchor = null;
  fills.filter(e => e.fullTank).forEach(e => { if (!anchor || after(e, anchor)) anchor = { date: e.date, ts: e.ts || 0, km: e.mileage || null, liters: tank, src: 'fill' }; });
  if (S.fuelLevel && (!anchor || after(S.fuelLevel, anchor))) anchor = { ...S.fuelLevel, src: 'manual' };
  const base = { tank, cons, kpd, ppl: pp };
  if (!anchor) return { ...base, liters: null };
  const added = sum(fills.filter(e => after(e, anchor)).map(e => e.liters || e.amount / (ppl(e) || pp)));
  const now = estKmNow();
  const driven = anchor.km != null && now.km != null ? Math.max(0, now.km - anchor.km) : kpd * Math.max(0, daysBetween(anchor.date, todayISO()));
  const liters = Math.max(0, Math.min(tank, anchor.liters + added - driven * cons / 100));
  return { ...base, liters, anchor, estimated: now.extrapolated || anchor.km == null };
}
const fuelCalc = (fs, liters) => {
  const range = liters / fs.cons * 100, toFull = Math.max(0, fs.tank - liters);
  return { range, days: range / fs.kpd, toFull, toFullCost: toFull * fs.ppl };
};

const G_L = 2 * Math.PI * 78 * (240 / 360);
function gaugeSVG(id) {
  const pt = (deg, r) => { const a = deg * Math.PI / 180; return [100 + r * Math.sin(a), 100 - r * Math.cos(a)]; };
  let ticks = '';
  for (let i = 0; i <= 8; i++) {
    const deg = -120 + 30 * i, major = i % 4 === 0, [x1, y1] = pt(deg, major ? 58 : 62), [x2, y2] = pt(deg, 67);
    ticks += `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" class="g-tick${major ? ' major' : ''}"/>`;
  }
  const [hx, hy] = pt(-120, 78), [fx, fy] = pt(120, 78), [qx, qy] = pt(0, 46);
  return `<svg viewBox="0 0 200 172" class="gauge" role="img" aria-label="Уровень топлива">
    <defs>
      <linearGradient id="gg-${id}" gradientUnits="userSpaceOnUse" x1="25" y1="0" x2="175" y2="0">
        <stop offset="0" stop-color="var(--bad)"/><stop offset=".3" stop-color="var(--warn)"/><stop offset=".65" stop-color="var(--good)"/><stop offset="1" stop-color="var(--good)"/>
      </linearGradient>
      <filter id="gs-${id}" x="-50%" y="-50%" width="200%" height="200%"><feDropShadow dx="0" dy="2" stdDeviation="2.5" flood-opacity=".35"/></filter>
    </defs>
    <path d="M${hx.toFixed(2)} ${hy.toFixed(2)} A78 78 0 1 1 ${fx.toFixed(2)} ${fy.toFixed(2)}" class="g-track"/>
    <path d="M${hx.toFixed(2)} ${hy.toFixed(2)} A78 78 0 1 1 ${fx.toFixed(2)} ${fy.toFixed(2)}" class="g-fill" stroke="url(#gg-${id})" style="stroke-dasharray:${G_L.toFixed(1)};stroke-dashoffset:${G_L.toFixed(1)}"/>
    ${ticks}
    <text x="${pt(-120, 46)[0].toFixed(1)}" y="${(pt(-120, 46)[1] + 4).toFixed(1)}" class="g-lbl" text-anchor="middle">E</text>
    <text x="${pt(120, 46)[0].toFixed(1)}" y="${(pt(120, 46)[1] + 4).toFixed(1)}" class="g-lbl" text-anchor="middle">F</text>
    <text x="${qx.toFixed(1)}" y="${(qy + 4).toFixed(1)}" class="g-lbl" text-anchor="middle">½</text>
    <g class="g-needle" filter="url(#gs-${id})"><path d="M100 30 L104.5 100 L95.5 100 Z"/><circle cx="100" cy="100" r="9"/><circle cx="100" cy="100" r="3.5" class="g-hub"/></g>
    <text x="100" y="146" class="g-val" text-anchor="middle">—</text>
    <text x="100" y="164" class="g-sub" text-anchor="middle">из ${S.car.tank || 55} л</text>
  </svg>`;
}
function mountGauge(el, { tank, interactive = false, onInput, onCommit }) {
  el.innerHTML = gaugeSVG(Math.random().toString(36).slice(2, 7));
  const svg = $('svg', el), needle = $('.g-needle', svg), fill = $('.g-fill', svg), val = $('.g-val', svg);
  let cur = 0, raf = 0;
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const draw = (f) => {
    cur = f; const c = clamp01(f);
    needle.setAttribute('transform', `rotate(${(-120 + 240 * Math.max(-0.03, Math.min(1.03, f))).toFixed(2)} 100 100)`);
    fill.style.strokeDashoffset = (G_L * (1 - c)).toFixed(1);
    val.textContent = `${Math.round(c * tank)} л`;
    svg.classList.toggle('low', c * tank <= 8);
    onInput && onInput(c);
  };
  const ease = (k) => { const c1 = 1.4, c3 = c1 + 1; return 1 + c3 * Math.pow(k - 1, 3) + c1 * Math.pow(k - 1, 2); };
  let stop = () => {};
  const animateTo = (f, dur = 1100) => new Promise(res => {
    stop();
    if (reduce || !dur || document.hidden) { draw(f); return res(); }
    const f0 = cur, t0 = performance.now(); let done = false;
    const finish = (silent) => { if (done) return; done = true; cancelAnimationFrame(raf); clearTimeout(fb); if (!silent) draw(f); res(); };
    const step = (t) => { if (done) return; const k = Math.min(1, (t - t0) / dur); draw(f0 + (f - f0) * ease(k)); if (k < 1) raf = requestAnimationFrame(step); else finish(); };
    // если вкладка свернута и анимация не идёт — всё равно ставим стрелку на место
    const fb = setTimeout(() => finish(), dur + 200);
    stop = () => finish(true);
    raf = requestAnimationFrame(step);
  });
  if (interactive) {
    svg.classList.add('interactive');
    const fromEv = (ev) => {
      const r = svg.getBoundingClientRect(); const sx = 200 / r.width;
      const dx = (ev.clientX - r.left) * sx - 100, dy = (ev.clientY - r.top) * sx - 100;
      let deg = Math.atan2(dx, -dy) * 180 / Math.PI;
      if (deg > 120 || deg < -120) deg = dx < 0 ? -120 : 120;
      return Math.round(clamp01((deg + 120) / 240) * tank) / tank;
    };
    let drag = false;
    svg.addEventListener('pointerdown', ev => { drag = true; svg.setPointerCapture(ev.pointerId); animateTo(fromEv(ev), 220); });
    svg.addEventListener('pointermove', ev => { if (drag) { stop(); draw(fromEv(ev)); } });
    const end = (ev) => { if (!drag) return; drag = false; const f = ev.type === 'pointercancel' ? clamp01(cur) : fromEv(ev); animateTo(f, 180).then(() => onCommit && onCommit(f)); };
    svg.addEventListener('pointerup', end); svg.addEventListener('pointercancel', end);
  }
  return { draw, animateTo, get: () => clamp01(cur) };
}
function fuelLine(fs, liters) {
  const c = fuelCalc(fs, liters);
  return { range: `≈ ${km(Math.round(c.range / 5) * 5)}`, days: c.days < 1 ? 'меньше дня' : `≈ ${Math.round(c.days)} ${plural(Math.round(c.days), 'день', 'дня', 'дней')}`, c };
}
let gaugeIntroDone = false;
function mountHomeGauge() {
  const el = $('#home-gauge'); if (!el) return;
  const fs = fuelState(); const g = mountGauge(el, { tank: fs.tank });
  if (fs.liters == null) { g.draw(0); return; }
  const target = fs.liters / fs.tank;
  if (!gaugeIntroDone) { gaugeIntroDone = true; g.animateTo(1, 700).then(() => g.animateTo(target, 1200)); }
  else g.animateTo(target, 900);
}

function openFuel() {
  const fs = fuelState();
  let liters = fs.liters ?? fs.tank / 2;
  const info = () => {
    const f = fuelLine(fs, liters), c = f.c;
    return `<div class="fuel-stats">
      <div><div class="label">Запас хода</div><div class="v num">${f.range}</div></div>
      <div><div class="label">Хватит на</div><div class="v num">${f.days}</div></div>
      <div><div class="label">До полного</div><div class="v num">${nf0.format(c.toFull)} л</div><div class="tiny">≈ ${rub(c.toFullCost)}</div></div>
    </div>
    ${liters <= 8 ? `<div class="banner low-banner" style="margin-top:12px"><div class="em">⛽️</div><div><b>Пора на заправку!</b><div class="small">На резерве лучше не ездить: насос охлаждается бензином.</div></div></div>` : ''}`;
  };
  const tripRes = () => {
    const d = num($('#fuel-trip')?.value); if (!d) return '<span class="muted small">Введи расстояние — скажу, хватит ли бензина</span>';
    const need = d * fs.cons / 100, left = liters - need;
    if (left >= 5) return `<b style="color:var(--good)">✓ Доедешь!</b> <span class="small">Останется ≈ ${nf0.format(left)} л (${km(left / fs.cons * 100)})</span>`;
    if (left >= 0) return `<b style="color:var(--warn)">На грани.</b> <span class="small">Приедешь почти пустой — лучше заправиться по пути.</span>`;
    return `<b style="color:var(--bad)">Не хватит.</b> <span class="small">Нужно ещё ≈ ${nf0.format(-left + 5)} л — заправься в дороге.</span>`;
  };
  openSheet({
    title: 'Бензобак',
    body: `
      <div class="gauge-big" id="fuel-gauge"></div>
      <p class="small muted" style="text-align:center;margin:2px 0 12px">${fs.liters == null ? 'Потяни стрелку — покажи, сколько сейчас в баке' : 'Потяни стрелку, если на приборке другое'}</p>
      <div class="opt-row" style="justify-content:center;margin-bottom:14px">
        ${[['E', 0], ['¼', .25], ['½', .5], ['¾', .75], ['Полный', 1]].map(([n, f]) => `<button class="opt" data-lvl="${f}">${n}</button>`).join('')}
      </div>
      <div id="fuel-info">${info()}</div>
      <div class="form-label">Доеду?</div>
      <div class="form-group"><div class="field"><label>Расстояние</label><input inputmode="decimal" id="fuel-trip" placeholder="например, 180"><span class="unit">км</span></div></div>
      <div class="card glass" id="fuel-trip-res" style="margin-top:-4px">${tripRes()}</div>
      <button class="btn block" style="margin-top:14px" data-x="fill">${ic('fuel')} Записать заправку</button>
      <p class="tiny" style="margin:12px 6px">Считаю от последней заправки до полного: расход ${nf1.format(fs.cons)} л/100 км${avgConsumption() ? ' (твой средний)' : ' (примерный, уточнится после пары полных баков)'}, пробег ≈ ${nf0.format(fs.kpd)} км в день${fs.estimated ? ', пробег за последние дни — по прогнозу' : ''}. Бак — ${fs.tank} л.</p>`,
    onMount(sh) {
      const infoEl = $('#fuel-info', sh.el);
      const g = mountGauge($('#fuel-gauge', sh.el), {
        tank: fs.tank, interactive: true,
        onInput: (f) => { liters = f * fs.tank; infoEl.innerHTML = info(); const tr = $('#fuel-trip-res', sh.el); if (tr) tr.innerHTML = tripRes(); },
        onCommit: (f) => saveLevel(f * fs.tank)
      });
      const target = liters / fs.tank;
      g.draw(0); setTimeout(() => g.animateTo(target, 1100), 250);
      const saveLevel = (L) => {
        const now = estKmNow();
        S.fuelLevel = { date: todayISO(), ts: Date.now(), liters: Math.round(L * 10) / 10, km: now.km };
        save(); render(); toast(`В баке ${Math.round(L)} л — запомнила`);
      };
      sh.body.addEventListener('click', ev => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.lvl != null) { const f = +b.dataset.lvl; haptic(); g.animateTo(f, 900).then(() => saveLevel(f * fs.tank)); }
        if (b.dataset.x === 'fill') { const c = fuelCalc(fs, liters); openEntryForm({ cat: 'fuel', liters: String(Math.round(c.toFull)), ppl: String(fs.ppl).replace('.', ','), amount: String(Math.round(c.toFull * fs.ppl)), fullTank: true }); }
      });
      $('#fuel-trip', sh.el).addEventListener('input', () => { $('#fuel-trip-res', sh.el).innerHTML = tripRes(); });
    }
  });
}

/* ================= Экраны ================= */
const views = {};

views.home = () => {
  const cur = currentMileage(), kpd = kmPerDay();
  const thisM = mkey(todayISO()), prevD = new Date(); prevD.setDate(1); prevD.setMonth(prevD.getMonth() - 1); const prevM = mkey(toISO(prevD));
  const tm = sum(S.entries.filter(e => mkey(e.date) === thisM).map(e => e.amount));
  const pm = sum(S.entries.filter(e => mkey(e.date) === prevM).map(e => e.amount));
  const cons = avgConsumption();
  const lastFuel = sorted().find(e => e.cat === 'fuel' && ppl(e));
  const st = allStatuses();
  const attention = st.filter(x => x.status === 'over' || x.status === 'soon').slice(0, 3);
  const noneCount = st.filter(x => x.status === 'none').length;
  const rems = upcomingReminders(30);
  const recent = sorted().slice(0, 5);
  const hr = new Date().getHours();
  const hello = hr < 6 ? 'Доброй ночи' : hr < 12 ? 'Доброе утро' : hr < 18 ? 'Добрый день' : 'Добрый вечер';
  const tip = ARTICLES[(new Date().getDate()) % ARTICLES.length];
  const fc = S.entries.length ? forecastYear() : null;

  return `<div class="view">
    <header class="topbar">
      <div><h1>${hello}!</h1><div class="sub">${fmtDate(todayISO())}, ${['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'][new Date().getDay()]}</div></div>
      <div class="row" style="gap:8px">
        <button class="icon-btn glass cloud-btn" data-act="cloud" aria-label="Облако">${ic('cloud')}<i class="cloud-dot ${window.BibikaSync ? window.BibikaSync.dot() : 'off'}"></i></button>
        <button class="icon-btn glass" data-act="settings" aria-label="Настройки">${ic('sliders')}</button>
      </div>
    </header>

    <section class="hero glass">
      ${CAR_ART}
      <div class="car-name">${esc(S.car.name)} · ${esc(ENGINES[S.car.engine].name.split('·')[0].trim())}</div>
      <div class="mileage num">${cur ? nf0.format(cur) : '—'}<small>км</small></div>
      <div class="stats-row" style="flex-wrap:wrap">
        <span class="pill">${ic('route')} ≈ ${nf0.format(kpd * 30.4)} км/мес</span>
        ${S.car.plate ? `<span class="pill">${esc(S.car.plate)}</span>` : ''}
      </div>
      <button class="btn small btn-mileage" data-act="mileage">${ic('gauge')} Обновить пробег</button>
    </section>

    ${!S.entries.length ? `
      <div class="banner glass" style="margin-top:14px">
        <div class="em">🌸</div>
        <div style="flex:1"><b>Начни с первой записи</b><div class="small muted">Заправка, мойка, ТО — нажми «+» внизу. Или посмотри, как всё выглядит на примере.</div></div>
      </div>
      <button class="btn ghost block" style="margin-top:10px" data-act="demo">${ic('sparkle')} Показать на примере</button>` : ''}

    ${(() => { const fs = fuelState(); const f = fs.liters != null ? fuelLine(fs, fs.liters) : null; return `
    <button class="fuel-card glass ${fs.liters != null && fs.liters <= 8 ? 'is-low' : ''}" data-act="fuel">
      <div class="fg" id="home-gauge"></div>
      <div class="fuel-info">
        <div class="label">В бензобаке</div>
        ${f ? `<div class="big num">≈ ${Math.round(fs.liters)} л</div>
          <div class="small">хватит на <b>${f.range}</b></div>
          <div class="small muted">${f.days} езды</div>
          ${fs.liters <= 8 ? '<div class="low-pill">⛽️ пора заправиться</div>' : `<div class="tiny" style="margin-top:6px">до полного ${nf0.format(f.c.toFull)} л ≈ ${rub(f.c.toFullCost)}</div>`}`
        : `<div class="big">?</div><div class="small muted">Нажми и покажи стрелкой, сколько сейчас бензина</div>`}
      </div>
    </button>`; })()}
    <div class="grid2" style="margin-top:12px">
      <button class="kpi glass" data-act="tab:stats" style="text-align:left">
        <div class="label">${MONTHS[new Date().getMonth()]}</div>
        <div class="value num">${rub(tm)}</div>
        ${pm ? `<div class="delta ${tm > pm ? 'up' : 'down'}">${tm > pm ? '▲' : '▼'} ${rub(Math.abs(tm - pm))} к прошлому</div>` : '<div class="delta muted">траты за месяц</div>'}
      </button>
      <button class="kpi glass" data-act="cat:fuel" style="text-align:left">
        <div class="label">Расход</div>
        <div class="value num">${cons ? nf1.format(cons) : '—'} <span class="small muted">л/100</span></div>
        <div class="delta muted">${lastFuel ? `${esc(lastFuel.sub || '')} ${nf2.format(ppl(lastFuel))} ₽/л` : 'заправляйся до полного'}</div>
      </button>
    </div>

    <div class="chips" style="margin-top:14px">
      <button class="chip" data-act="quick:fuel" style="${cc('fuel')}"><span class="dot"></span>Заправка</button>
      <button class="chip" data-act="quick:wash" style="${cc('wash')}"><span class="dot"></span>Мойка</button>
      <button class="chip" data-act="quick:service" style="${cc('service')}"><span class="dot"></span>ТО / ремонт</button>
      <button class="chip" data-act="quick:parts" style="${cc('parts')}"><span class="dot"></span>Запчасти</button>
      <button class="chip" data-act="quick:shop" style="${cc('shop')}"><span class="dot"></span>Покупка</button>
      <button class="chip" data-act="quick:road" style="${cc('road')}"><span class="dot"></span>Парковка</button>
    </div>

    <div class="wide-2">
    <div>
    <div class="section-title"><h2>Обслуживание</h2><button data-act="maint">Все</button></div>
    ${attention.length || rems.length ? `<div class="list glass">
      ${attention.map(maintItem).join('')}
      ${rems.map(({ r, d }) => { const dd = daysBetween(todayISO(), d); return `<button class="item" data-act="reminders">
        <span class="cat-ico soft">${ic(r.icon || 'bell')}</span>
        <div class="body"><div class="t">${esc(r.title)}</div><div class="s">${fmtDate(d)}</div></div>
        <span class="badge ${dd < 0 ? 'over' : dd <= 7 ? 'soon' : 'ok'}">${relDays(dd)}</span></button>`; }).join('')}
    </div>` : `<div class="card glass"><div class="insight"><div class="ic">💚</div><p>${noneCount === st.length ? 'Отметь, когда последний раз меняли масло, фильтры и свечи — и я буду подсказывать, когда пора снова.' : 'Всё в порядке — ничего срочного. Так держать!'}</p></div>
      ${noneCount ? `<button class="btn ghost small" style="margin-top:12px" data-act="maint">Заполнить историю ТО</button>` : ''}</div>`}

    ${fc && (fc.total || fc.fuelYear) ? `
    <div class="section-title"><h2>Прогноз на год</h2><button data-act="forecast">Подробнее</button></div>
    <button class="card glass" data-act="forecast" style="display:block;width:100%;text-align:left">
      <div class="row"><div class="body" style="flex:1"><div class="small muted">Ожидаемые траты на 12 месяцев</div>
        <div style="font-size:28px;font-weight:800;letter-spacing:-.02em" class="num">≈ ${rub(fc.total + fc.fuelYear)}</div></div>
        <span class="cat-ico soft lg">${ic('sparkle')}</span></div>
      <div class="small muted" style="margin-top:6px">ТО и расходники ≈ ${rub(fc.total)} · топливо ≈ ${rub(fc.fuelYear)}</div>
    </button>` : ''}
    </div>

    <div>
    <div class="section-title"><h2>Последние записи</h2>${recent.length ? '<button data-act="tab:log">Журнал</button>' : ''}</div>
    ${recent.length ? `<div class="list glass">${recent.map(entryItem).join('')}</div>` : `<div class="card glass small muted">Здесь появятся твои траты.</div>`}

    <div class="section-title"><h2>Совет дня</h2><button data-act="tab:tips">Все советы</button></div>
    <button class="card glass art-card" data-act="article:${tip.id}">
      <span class="cat-ico soft lg">${ic(tip.icon)}</span>
      <div style="flex:1"><div class="art-tag">${esc(tip.tag)}</div><div style="font-weight:700;font-size:17px">${esc(tip.title)}</div></div>
      ${ic('chev', 'chev')}
    </button>
    </div>
    </div>
  </div>`;
};

function maintItem(x) {
  const t = x.t;
  let badge = '<span class="badge none">нет данных</span>', sub = 'Отметь, когда делали последний раз';
  if (x.status !== 'none') {
    const parts = [];
    if (x.kmLeft != null) parts.push(x.kmLeft > 0 ? `через ${km(x.kmLeft)}` : `просрочено на ${km(-x.kmLeft)}`);
    if (x.dueDate) parts.push(x.daysLeft > 0 ? `≈ ${fmtDate(x.dueDate)}` : '');
    sub = parts.filter(Boolean).join(' · ') || `делали ${fmtDate(x.last.date, true)}`;
    badge = `<span class="badge ${x.status}">${x.status === 'over' ? 'пора!' : x.status === 'soon' ? relDays(x.daysLeft) : 'ок'}</span>`;
  }
  return `<button class="item mt ${x.status}" data-act="task:${t.id}">
    <span class="cat-ico soft">${ic(t.icon)}</span>
    <div class="body"><div class="t">${esc(t.name)}</div><div class="s">${sub}</div>
    ${x.status !== 'none' ? `<div class="bar"><i style="width:${Math.round(x.frac * 100)}%"></i></div>` : ''}</div>
    ${badge}</button>`;
}

function entryItem(e) {
  return `<button class="item" data-act="entry:${e.id}">
    ${catIco(e.cat)}
    <div class="body"><div class="t">${esc(entryTitle(e))}</div><div class="s">${esc(entrySub(e))}</div></div>
    <div class="amt">${rub(e.amount)}<div class="s">${fmtDate(e.date)}</div></div>
  </button>`;
}

views.log = () => {
  const seg = `<div class="seg" style="margin-bottom:14px">
    <button class="${UI.logSeg === 'entries' ? 'on' : ''}" data-act="logseg:entries">Записи</button>
    <button class="${UI.logSeg === 'reviews' ? 'on' : ''}" data-act="logseg:reviews">Отзывы</button>
  </div>`;
  return `<div class="view">
    <header class="topbar"><div><h1>Журнал</h1><div class="sub">${S.entries.length} ${plural(S.entries.length, 'запись', 'записи', 'записей')} · ${rub(sum(S.entries.map(e => e.amount)))}</div></div>
      <button class="icon-btn glass" data-act="export" aria-label="Экспорт">${ic('upload')}</button></header>
    ${seg}
    ${UI.logSeg === 'entries' ? logEntries() : logReviews()}
  </div>`;
};

function filteredLog() {
  const q = UI.logQ.trim().toLowerCase();
  let list = sorted();
  if (UI.logCat !== 'all') list = list.filter(e => e.cat === UI.logCat);
  if (q) list = list.filter(e => [entryTitle(e), e.brand, e.place, e.note, e.review, e.sub, catOf(e.cat).name].join(' ').toLowerCase().includes(q));
  return list;
}
function logEntries() {
  const list = filteredLog();
  const used = new Set(S.entries.map(e => e.cat));
  const chips = `<div class="chips" style="margin-bottom:6px">
    <button class="chip ${UI.logCat === 'all' ? 'on' : ''}" data-act="logcat:all">Все</button>
    ${CATEGORIES.filter(c => used.has(c.id)).map(c => `<button class="chip ${UI.logCat === c.id ? 'on' : ''}" style="${cc(c.id)}" data-act="logcat:${c.id}"><span class="dot"></span>${esc(c.name)}</button>`).join('')}
  </div>`;
  return `<label class="search glass">${ic('search')}<input type="search" placeholder="Поиск: масло, Лукойл, мойка…" value="${esc(UI.logQ)}" data-bind="logQ"></label>
    ${chips}<div id="log-results">${logResults(list)}</div>`;
}
function logResults(list) {
  const groups = groupBy(list, e => mkey(e.date));
  const body = Object.keys(groups).sort().reverse().map(k => `
    <div class="day-head"><span>${mlabel(k)}</span><span class="num">${rub(sum(groups[k].map(e => e.amount)))}</span></div>
    <div class="list glass">${groups[k].map(entryItem).join('')}</div>`).join('');
  return `${list.length ? body : `<div class="empty"><div class="em">🗒️</div><h3>${S.entries.length ? 'Ничего не нашлось' : 'Пока пусто'}</h3><p>${S.entries.length ? 'Попробуй другой запрос.' : 'Нажми «+», чтобы добавить первую трату.'}</p></div>`}`;
}

function logReviews() {
  const rated = sorted().filter(e => e.rating || e.rebuy || e.review);
  if (!rated.length) return `<div class="empty"><div class="em">⭐️</div><h3>Отзывов пока нет</h3><p>Когда добавляешь масло, шины, мойку или покупку — поставь звёздочки и отметь «куплю снова или нет». Здесь соберётся твой личный рейтинг брендов.</p></div>`;
  const byBrand = groupBy(rated, e => (e.brand || e.title || e.place || entryTitle(e)).trim());
  const rows = Object.entries(byBrand).map(([k, a]) => {
    const r = a.filter(e => e.rating); const last = a[0];
    return { k, a, r: r.length ? avg(r.map(e => e.rating)) : 0, rebuy: last.rebuy, cat: last.cat, spent: sum(a.map(e => e.amount)) };
  }).sort((x, y) => y.r - x.r);
  const fav = rows.filter(x => x.rebuy === 'yes' || x.r >= 4.5).slice(0, 4);
  const bad = rows.filter(x => x.rebuy === 'no' || (x.r && x.r <= 2));
  return `
    ${fav.length ? `<div class="card glass"><div class="small muted" style="font-weight:700">💚 ЛЮБИМЧИКИ</div><div style="font-weight:700;font-size:17px;margin-top:4px">${fav.map(f => esc(f.k)).join(', ')}</div></div>` : ''}
    ${bad.length ? `<div class="card glass"><div class="small muted" style="font-weight:700">🚫 БОЛЬШЕ НЕ БРАТЬ</div><div style="font-weight:700;font-size:17px;margin-top:4px">${bad.map(f => esc(f.k)).join(', ')}</div></div>` : ''}
    <div class="list glass" style="margin-top:12px">${rows.map(x => `
      <button class="item" data-act="entry:${x.a[0].id}">
        ${catIco(x.cat)}
        <div class="body"><div class="t">${esc(x.k)}</div>
          <div class="s">${starsHTML(Math.round(x.r))} ${x.a.length > 1 ? `· ${x.a.length} раза` : ''}</div>
          ${x.a[0].review ? `<div class="mini-note">«${esc(x.a[0].review)}»</div>` : ''}</div>
        ${x.rebuy ? `<span class="review-verdict ${x.rebuy}">${REBUY[x.rebuy].emoji} ${REBUY[x.rebuy].name}</span>` : ''}
      </button>`).join('')}</div>`;
}

views.stats = () => {
  const start = periodStart();
  const list = S.entries.filter(e => e.date >= start);
  const months = monthsSeries(list, start);
  const total = sum(list.map(e => e.amount));
  const mWith = months.filter(m => m.total > 0);
  const pts = mileagePoints().filter(p => p.date >= start);
  const driven = pts.length >= 2 ? Math.max(...pts.map(p => p.km)) - Math.min(...pts.map(p => p.km)) : 0;
  const cats = byCategory(list);
  const ins = insights(list, months);
  const usedCats = CATEGORIES.filter(c => list.some(e => e.cat === c.id));
  if (!S.entries.length) return `<div class="view"><header class="topbar"><div><h1>Статистика</h1></div></header>
    <div class="empty glass card"><div class="em">📊</div><h3>Здесь будет вся аналитика</h3><p>Графики по месяцам, сравнение цен на топливо, самые выгодные сервисы и мойки, прогнозы.</p><button class="btn" data-act="demo">${ic('sparkle')} Показать на примере</button></div></div>`;
  return `<div class="view">
    <header class="topbar"><div><h1>Статистика</h1><div class="sub">куда уходят деньги</div></div></header>
    <div class="seg" style="margin-bottom:14px">
      ${[['6m', '6 месяцев'], ['12m', 'Год'], ['all', 'Всё время']].map(([k, n]) => `<button class="${UI.period === k ? 'on' : ''}" data-act="period:${k}">${n}</button>`).join('')}
    </div>
    <div class="grid2">
      <div class="kpi glass"><div class="label">Всего</div><div class="value num">${rub(total)}</div></div>
      <div class="kpi glass"><div class="label">В месяц</div><div class="value num">${rub(mWith.length ? total / mWith.length : 0)}</div></div>
      <div class="kpi glass"><div class="label">Рубль на км</div><div class="value num">${driven > 100 ? nf1.format(total / driven) + ' ₽' : '—'}</div><div class="delta muted">${driven ? 'проехано ' + km(driven) : 'обновляй пробег'}</div></div>
      <div class="kpi glass"><div class="label">Без топлива</div><div class="value num">${rub(total - sum(list.filter(e => e.cat === 'fuel').map(e => e.amount)))}</div></div>
    </div>

    <div class="wide-2">
    <div>
    <div class="section-title"><h2>По месяцам</h2></div>
    <div class="card glass">
      <div class="chart-wrap" id="ch-months"></div>
      ${legendHTML(usedCats.map(c => ({ name: c.name, color: c.color })))}
      <div class="tiny" style="margin-top:8px">Нажми на столбик — покажу, на что ушли деньги.</div>
    </div>

    <div class="section-title"><h2>Категории</h2></div>
    <div class="list glass">${cats.map(({ c, v }) => `
      <button class="hbar" data-act="cat:${c.id}" style="${cc(c.id)}">
        ${catIco(c.id)}
        <div><div class="name"><span>${esc(c.name)}</span><span class="pct">${Math.round(v / total * 100)}%</span></div><div class="track"><i style="width:${(v / cats[0].v * 100).toFixed(1)}%"></i></div></div>
        <span class="v">${rub(v)}</span>
      </button>`).join('')}</div>
    </div>

    <div>
    ${ins.length ? `<div class="section-title"><h2>Выводы</h2></div>
    ${ins.map(i => `<button class="card glass insight" style="width:100%;text-align:left" data-act="${i.act || ''}"><div class="ic">${i.ic}</div><p>${i.html}</p></button>`).join('')}` : ''}

    ${list.some(e => e.cat === 'fuel' && ppl(e)) ? `<div class="section-title"><h2>Цена топлива</h2><button data-act="cat:fuel">Подробнее</button></div>
    <div class="card glass"><div class="chart-wrap" id="ch-fuel"></div><div id="lg-fuel"></div></div>` : ''}
    </div>
    </div>
  </div>`;
};
function mountStats() {
  const start = periodStart(); const list = S.entries.filter(e => e.date >= start);
  const el = $('#ch-months'); if (el) stackedBars(el, monthsSeries(list, start), { onPick: (m) => openMonth(m) });
  const fe = $('#ch-fuel'); if (fe) { const s = fuelSeries(list); lineChart(fe, s, { unit: ' ₽/л' }); $('#lg-fuel').innerHTML = s.length > 1 ? legendHTML(s) : ''; }
}
function fuelSeries(list) {
  const g = groupBy(list.filter(e => e.cat === 'fuel' && ppl(e)), e => e.sub || 'Топливо');
  const order = ['АИ-95', 'АИ-92', 'АИ-98', 'АИ-100', 'Газ'];
  const colors = [1, 2, 3, 7, 6];
  return Object.keys(g).sort((a, b) => (order.indexOf(a) + 99) % 99 - (order.indexOf(b) + 99) % 99).slice(0, 3).map((k) => ({
    name: k, color: colors[Math.max(0, order.indexOf(k)) % colors.length], pts: g[k].map(e => ({ d: e.date, v: ppl(e), label: e.place || '' }))
  }));
}

views.tips = () => {
  const tags = [...new Set(ARTICLES.map(a => a.tag))];
  const arts = ARTICLES.filter(a => UI.tipTag === 'all' || a.tag === UI.tipTag);
  const eng = ENGINES[S.car.engine], gb = GEARBOXES[S.car.gearbox];
  return `<div class="view">
    <header class="topbar"><div><h1>Советы</h1><div class="sub">для Škoda Octavia A5 · ${S.car.year}</div></div></header>
    <div class="grid2">
      <button class="card glass" data-act="specs" style="text-align:left"><span class="cat-ico" style="--cc:var(--c7)">${ic('car')}</span><div style="font-weight:700;margin-top:10px">Моя Октавия</div><div class="small muted">лампы, шины, жидкости</div></button>
      <button class="card glass" data-act="maint" style="text-align:left;margin-top:0"><span class="cat-ico" style="--cc:var(--c2)">${ic('wrench')}</span><div style="font-weight:700;margin-top:10px">План ТО</div><div class="small muted">что и когда менять</div></button>
      <button class="card glass" data-act="trip" style="text-align:left;margin-top:0"><span class="cat-ico" style="--cc:var(--c1)">${ic('route')}</span><div style="font-weight:700;margin-top:10px">Поездка</div><div class="small muted">сколько выйдет бензина</div></button>
      <button class="card glass" data-act="reminders" style="text-align:left;margin-top:0"><span class="cat-ico" style="--cc:var(--c5)">${ic('bell')}</span><div style="font-weight:700;margin-top:10px">Напоминания</div><div class="small muted">ОСАГО, шины, дренажи</div></button>
    </div>

    <div class="card glass" style="margin-top:12px">
      <div class="small muted" style="font-weight:700">ТВОЯ КОМПЛЕКТАЦИЯ</div>
      <div style="font-weight:700;font-size:17px;margin-top:4px">${esc(eng.name)} · ${esc(gb.name)}</div>
      <div class="spec-row" style="border-top:1px solid var(--line);margin-top:10px"><span>Масло</span><b>${eng.oilL} л · ${esc(eng.oilSpec)}</b></div>
      <div class="spec-row"><span>Топливо</span><b>${esc(eng.fuel)}</b></div>
      <div class="spec-row"><span>Привод ГРМ</span><b>${eng.timing === 'belt' ? 'ремень — менять ≈ 90 тыс. км' : 'цепь — проверять растяжение'}</b></div>
      <div class="spec-row"><span>Коробка</span><b>${esc(gb.note)}</b></div>
    </div>

    <div class="section-title"><h2>Статьи</h2></div>
    <div class="chips" style="margin-bottom:8px">
      <button class="chip ${UI.tipTag === 'all' ? 'on' : ''}" data-act="tiptag:all">Все</button>
      ${tags.map(t => `<button class="chip ${UI.tipTag === t ? 'on' : ''}" data-act="tiptag:${esc(t)}">${esc(t)}</button>`).join('')}
    </div>
    <div class="list glass">${arts.map(a => `<button class="item" data-act="article:${a.id}">
      <span class="cat-ico soft">${ic(a.icon)}</span>
      <div class="body"><div class="t">${esc(a.title)}</div><div class="s">${esc(a.tag)}</div></div>${ic('chev', 'chev')}</button>`).join('')}</div>
    <p class="tiny" style="margin:16px 6px">Советы собраны из руководства по эксплуатации Škoda, регламентов VAG и опыта владельцев. Это ориентиры — точные данные смотри в сервисной книжке и подбирай детали по VIN.</p>
  </div>`;
};

/* ================= Рендер ================= */
let lastW = 0;
function render() {
  const app = $('#app');
  app.innerHTML = views[UI.tab]();
  $$('#tabbar .tab').forEach(b => b.classList.toggle('active', b.dataset.tab === UI.tab));
  if (UI.tab === 'stats') mountStats();
  if (UI.tab === 'home') mountHomeGauge();
  lastW = app.clientWidth;
}
function go(tab) { UI.tab = tab; render(); window.scrollTo({ top: 0, behavior: 'instant' in window ? 'instant' : 'auto' }); }

/* ================= Форма записи ================= */
const PLACE_LABEL = { fuel: 'АЗС', service: 'Сервис', wash: 'Мойка', parts: 'Магазин', shop: 'Магазин', tires: 'Шиномонтаж', docs: 'Компания', road: 'Где', other: 'Где' };
const TITLE_PH = { service: 'Например, замена масла', wash: 'Например, комплекс с воском', parts: 'Например, Castrol Edge 5W-30, 4 л', shop: 'Например, видеорегистратор', tires: 'Например, сезонная переобувка', docs: 'Например, ОСАГО на год', road: 'Например, парковка у ТЦ', other: 'Что это было?' };
const SHOW = {
  brand: ['service', 'parts', 'shop', 'tires', 'wash', 'other'],
  tasks: ['service', 'parts', 'tires'],
  rate: ['fuel', 'service', 'wash', 'parts', 'shop', 'tires', 'other'],
  need: ['shop', 'parts', 'wash', 'other']
};
function suggestions(field, cat) {
  const vals = S.entries.filter(e => (!cat || e.cat === cat) && e[field]).map(e => e[field].trim());
  const cnt = {}; vals.forEach(v => cnt[v] = (cnt[v] || 0) + 1);
  return Object.keys(cnt).sort((a, b) => cnt[b] - cnt[a]).slice(0, 12);
}
function openEntryForm(init = {}, editId = null) {
  const d = Object.assign({ cat: 'fuel', date: todayISO(), amount: '', sub: init.cat === 'fuel' || !init.cat ? S.car.fuel : '', fullTank: true, tasks: [], rating: 0 }, init);
  if (d.cat === 'fuel' && !d.sub) d.sub = S.car.fuel;
  const formHTML = () => {
    const c = catOf(d.cat);
    const isFuel = d.cat === 'fuel';
    const fld = (f, label, type = 'text', extra = '') => `<div class="field"><label>${label}</label><input type="${type}" data-f="${f}" value="${esc(d[f] ?? '')}" ${extra}></div>`;
    return `
    <div class="amount-input">
      <input inputmode="decimal" data-f="amount" placeholder="0" value="${esc(d.amount)}" aria-label="Сумма" autocomplete="off">
      <div class="cur">рублей</div>
    </div>
    <div class="cat-grid">${CATEGORIES.map(k => `<button class="cat-tile ${d.cat === k.id ? 'on' : ''}" style="${cc(k.id)}" data-set="cat" data-v="${k.id}">${catIco(k.id)}<span>${esc(k.name)}</span></button>`).join('')}</div>

    <div class="form-label">${isFuel ? 'Топливо' : 'Тип'}</div>
    <div class="opt-row">${c.subs.map(s => `<button class="opt ${d.sub === s ? 'on' : ''}" data-set="sub" data-v="${esc(s)}">${esc(s)}</button>`).join('')}</div>

    <div class="form-label">Подробности</div>
    <div class="form-group">
      ${isFuel ? fld('liters', 'Литров', 'text', 'inputmode="decimal" placeholder="40"') + fld('ppl', 'Цена за литр', 'text', 'inputmode="decimal" placeholder="62,50"') : `<div class="field"><label>Что</label><input data-f="title" value="${esc(d.title || '')}" placeholder="${esc(TITLE_PH[d.cat] || '')}" list="dl-title"></div>`}
      ${SHOW.brand.includes(d.cat) ? `<div class="field"><label>Бренд</label><input data-f="brand" value="${esc(d.brand || '')}" placeholder="Например, Mobil" list="dl-brand"></div>` : ''}
      <div class="field"><label>${PLACE_LABEL[d.cat]}</label><input data-f="place" value="${esc(d.place || '')}" placeholder="${isFuel ? 'Лукойл на Ленина' : 'Название'}" list="dl-place"></div>
      <div class="field"><label>Дата</label><input type="date" data-f="date" value="${esc(d.date)}" max="${addDays(todayISO(), 1)}"></div>
      <div class="field"><label>Пробег</label><input inputmode="numeric" data-f="mileage" value="${esc(d.mileage ?? '')}" placeholder="${currentMileage() ? nf0.format(currentMileage()) : 'необязательно'}"><span class="unit">км</span></div>
      ${isFuel ? `<div class="field"><label style="flex:1;width:auto">Залила до полного бака</label><label class="switch"><input type="checkbox" data-f="fullTank" ${d.fullTank ? 'checked' : ''}><span></span></label></div>` : ''}
    </div>
    ${isFuel ? '<div class="tiny" style="margin:-6px 6px 10px">Полный бак + пробег — и я посчитаю реальный расход топлива.</div>' : ''}

    ${SHOW.tasks.includes(d.cat) ? `<div class="form-label">Что сделали по регламенту</div>
      <div class="tasks-pick">${applicable().map(t => `<button class="opt ${d.tasks.includes(t.id) ? 'on' : ''}" data-toggle-task="${t.id}">${esc(t.name)}</button>`).join('')}</div>
      <div class="tiny" style="margin:8px 6px 0">Отмеченное попадёт в план ТО — и я напомню, когда менять снова.</div>` : ''}

    ${SHOW.rate.includes(d.cat) ? `<div class="form-label">${isFuel ? 'Как тебе эта АЗС?' : 'Отзыв'}</div>
      <div class="form-group" style="padding:12px 14px">
        <div class="stars-input">${[1, 2, 3, 4, 5].map(i => `<button class="${i <= d.rating ? 'on' : ''}" data-set="rating" data-v="${i}" aria-label="${i} звёзд">${ic('star')}</button>`).join('')}</div>
        <div class="opt-row" style="margin-top:12px">${Object.entries(REBUY).map(([k, r]) => `<button class="opt ${d.rebuy === k ? 'on' : ''}" data-set="rebuy" data-v="${k}">${r.emoji} ${r.name}</button>`).join('')}</div>
        <textarea data-f="review" placeholder="Впечатления: стоит ли брать ещё раз?" style="width:100%;margin-top:12px;border:0;background:transparent;outline:none;min-height:60px;resize:none">${esc(d.review || '')}</textarea>
      </div>` : ''}

    ${SHOW.need.includes(d.cat) ? `<div class="form-label">Насколько было нужно</div>
      <div class="opt-row">${Object.entries(NEED).map(([k, n]) => `<button class="opt ${d.need === k ? 'on' : ''}" data-set="need" data-v="${k}">${n.emoji} ${n.name}</button>`).join('')}</div>` : ''}

    <div class="form-label">Заметка</div>
    <div class="form-group"><div class="field col"><textarea data-f="note" placeholder="Например: мастер советовал через 5 тыс. проверить колодки">${esc(d.note || '')}</textarea></div></div>

    <button class="btn block" data-save style="margin-top:8px">${ic('check')} ${editId ? 'Сохранить' : 'Добавить'}</button>
    ${editId ? `<button class="btn danger block" data-del style="margin-top:10px">${ic('trash')} Удалить запись</button>` : ''}

    <datalist id="dl-place">${suggestions('place', d.cat).map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    <datalist id="dl-brand">${suggestions('brand', d.cat).map(v => `<option value="${esc(v)}">`).join('')}</datalist>
    <datalist id="dl-title">${suggestions('title', d.cat).map(v => `<option value="${esc(v)}">`).join('')}</datalist>`;
  };

  const doSave = (sh) => {
    const amount = num(d.amount) ?? (num(d.liters) && num(d.ppl) ? num(d.liters) * num(d.ppl) : null);
    if (!amount || amount <= 0) { toast('Укажи сумму 💸'); $('[data-f="amount"]', sh.el)?.focus(); return; }
    const e = {
      id: editId || uid(), ts: Date.now(), cat: d.cat, sub: d.sub || '', date: d.date || todayISO(), amount: Math.round(amount * 100) / 100,
      mileage: num(d.mileage) ? Math.round(num(d.mileage)) : null, title: (d.title || '').trim(), brand: (d.brand || '').trim(), place: (d.place || '').trim(),
      note: (d.note || '').trim(), review: (d.review || '').trim(), rating: d.rating || 0, rebuy: d.rebuy || null, need: d.need || null, tasks: SHOW.tasks.includes(d.cat) ? d.tasks : []
    };
    if (d.cat === 'fuel') { e.liters = num(d.liters); e.ppl = num(d.ppl) || (e.liters ? Math.round(e.amount / e.liters * 100) / 100 : null); e.fullTank = !!d.fullTank; e.title = ''; }
    if (!SHOW.brand.includes(d.cat)) e.brand = '';
    if (editId) { const i = S.entries.findIndex(x => x.id === editId); S.entries[i] = e; }
    else S.entries.push(e);
    save(); haptic(); closeAllSheets(); render();
    toast(editId ? 'Сохранено' : 'Записано 💖');
  };

  openSheet({
    title: editId ? 'Редактирование' : 'Новая запись',
    action: { label: 'Готово', fn: doSave },
    body: formHTML(),
    onMount(sh) {
      const syncFuel = (src) => {
        if (d.cat !== 'fuel') return;
        const L = num(d.liters), p = num(d.ppl), a = num(d.amount);
        const set = (f, v) => { d[f] = v; const inp = $(`[data-f="${f}"]`, sh.el); if (inp && document.activeElement !== inp) inp.value = v; };
        if ((src === 'liters' || src === 'ppl') && L && p) set('amount', String(Math.round(L * p * 100) / 100).replace('.', ','));
        else if (src === 'amount' && a && L && !p) set('ppl', String(Math.round(a / L * 100) / 100).replace('.', ','));
        else if (src === 'amount' && a && p && !L) set('liters', String(Math.round(a / p * 100) / 100).replace('.', ','));
      };
      sh.body.addEventListener('input', (ev) => {
        const f = ev.target.dataset.f; if (!f) return;
        d[f] = ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value;
        syncFuel(f);
      });
      sh.body.addEventListener('change', (ev) => { const f = ev.target.dataset.f; if (f && ev.target.type === 'checkbox') d[f] = ev.target.checked; });
      sh.body.addEventListener('click', (ev) => {
        const b = ev.target.closest('button'); if (!b) return;
        if (b.dataset.set) {
          const k = b.dataset.set, v = b.dataset.v;
          if (k === 'rating') d.rating = d.rating === +v ? 0 : +v;
          else if (k === 'cat') { if (d.cat !== v) { d.cat = v; d.sub = v === 'fuel' ? S.car.fuel : ''; } }
          else d[k] = d[k] === v ? (k === 'sub' ? '' : null) : v;
          if (k === 'sub' && d.cat === 'wash' && !d.title) {}
          haptic(); sh.set(formHTML());
        } else if (b.dataset.toggleTask) {
          const id = b.dataset.toggleTask; d.tasks = d.tasks.includes(id) ? d.tasks.filter(x => x !== id) : [...d.tasks, id];
          if (d.cat !== 'fuel' && !d.title && d.tasks.length === 1) d.title = MAINTENANCE.find(t => t.id === id).name;
          haptic(); sh.set(formHTML());
        } else if (b.hasAttribute('data-save')) doSave(sh);
        else if (b.hasAttribute('data-del')) {
          if (confirm('Удалить эту запись?')) { S.entries = S.entries.filter(x => x.id !== editId); save(); closeAllSheets(); render(); toast('Удалено'); }
        }
      });
      if (!editId && !init.amount) setTimeout(() => { const a = $('[data-f="amount"]', sh.el); if (a && window.matchMedia('(pointer:fine)').matches) a.focus(); }, 350);
    }
  });
}

/* ================= Детали записи ================= */
function openEntry(id) {
  const e = S.entries.find(x => x.id === id); if (!e) return;
  const c = catOf(e.cat);
  const row = (k, v) => v ? `<div class="spec-row"><span>${k}</span><b>${v}</b></div>` : '';
  const same = S.entries.filter(x => x.id !== e.id && x.cat === e.cat && ((e.title && x.title === e.title) || (e.sub && x.sub === e.sub && e.cat !== 'fuel'))).sort((a, b) => b.date.localeCompare(a.date)).slice(0, 5);
  openSheet({
    title: c.name,
    body: `
      <div style="text-align:center;padding:8px 0 16px">
        ${catIco(e.cat, 'lg')}
        <div style="font-size:40px;font-weight:800;letter-spacing:-.03em;margin-top:10px" class="num">${rub(e.amount)}</div>
        <div style="font-weight:700;font-size:17px">${esc(entryTitle(e))}</div>
        <div class="muted small">${fmtDate(e.date, true)}</div>
        ${e.rating ? `<div style="margin-top:8px;display:flex;justify-content:center">${starsHTML(e.rating)}</div>` : ''}
      </div>
      <div class="card glass">
        ${row('Тип', esc(e.sub))}
        ${e.cat === 'fuel' ? row('Литров', e.liters ? nf2.format(e.liters) : '') + row('Цена за литр', ppl(e) ? nf2.format(ppl(e)) + ' ₽' : '') + row('Полный бак', e.fullTank ? 'да' : 'нет') : ''}
        ${row('Бренд', esc(e.brand))}
        ${row(PLACE_LABEL[e.cat], esc(e.place))}
        ${row('Пробег', e.mileage ? km(e.mileage) : '')}
        ${row('По регламенту', (e.tasks || []).map(t => esc(MAINTENANCE.find(m => m.id === t)?.name || t)).join(', '))}
        ${row('Нужность', e.need ? NEED[e.need].emoji + ' ' + NEED[e.need].name : '')}
        ${row('Купить снова?', e.rebuy ? REBUY[e.rebuy].emoji + ' ' + REBUY[e.rebuy].name : '')}
      </div>
      ${e.review ? `<div class="card glass"><div class="small muted" style="font-weight:700">ОТЗЫВ</div><p style="margin-top:6px">${esc(e.review)}</p></div>` : ''}
      ${e.note ? `<div class="card glass"><div class="small muted" style="font-weight:700">ЗАМЕТКА</div><p style="margin-top:6px">${esc(e.note)}</p></div>` : ''}
      ${same.length ? `<div class="form-label">Такое же раньше</div><div class="list glass">${same.map(x => `<div class="item"><div class="body"><div class="t">${rub(x.amount)}</div><div class="s">${fmtDate(x.date, true)}${x.place ? ' · ' + esc(x.place) : ''}</div></div>${x.amount < e.amount ? '<span class="badge ok">дешевле</span>' : x.amount > e.amount ? '<span class="badge soon">дороже</span>' : ''}</div>`).join('')}</div>` : ''}
      <div class="grid2" style="margin-top:16px">
        <button class="btn ghost" data-x="edit">${ic('edit')} Изменить</button>
        <button class="btn ghost" data-x="repeat">${ic('copy')} Повторить</button>
      </div>`,
    onMount(sh) {
      sh.body.addEventListener('click', ev => {
        const b = ev.target.closest('[data-x]'); if (!b) return;
        if (b.dataset.x === 'edit') { sh.close(); openEntryForm({ ...e, amount: String(e.amount).replace('.', ','), liters: e.liters ? String(e.liters).replace('.', ',') : '', ppl: e.ppl ? String(e.ppl).replace('.', ',') : '', tasks: [...(e.tasks || [])] }, e.id); }
        if (b.dataset.x === 'repeat') { sh.close(); const { id, ts, date, mileage, rating, review, rebuy, ...rest } = e; openEntryForm({ ...rest, amount: String(e.amount).replace('.', ','), liters: e.liters ? String(e.liters).replace('.', ',') : '', ppl: e.ppl ? String(e.ppl).replace('.', ',') : '', tasks: [...(e.tasks || [])] }); }
      });
    }
  });
}

/* ================= Категория ================= */
function openCategory(cid) {
  const c = catOf(cid);
  const list = S.entries.filter(e => e.cat === cid).sort((a, b) => b.date.localeCompare(a.date));
  const total = sum(list.map(e => e.amount));
  const months = monthsSeries(list, periodStart());
  let extra = '';
  if (cid === 'fuel') {
    const segs = fuelSegments(); const cons = avgConsumption(segs);
    const liters = sum(list.map(e => e.liters || 0));
    const st = Object.entries(groupBy(list.filter(e => e.place && ppl(e)), e => e.place.trim())).map(([k, a]) => ({ k, p: avg(a.map(ppl)), n: a.length, r: avg(a.filter(x => x.rating).map(x => x.rating)) })).sort((a, b) => a.p - b.p);
    const types = Object.entries(groupBy(list.filter(e => ppl(e)), e => e.sub || '—')).map(([k, a]) => {
      const sg = segs.filter(s => s.type === k); const kk = sum(sg.map(s => s.km));
      return { k, p: avg(a.map(ppl)), last: ppl(a[0]), n: a.length, l: kk > 0 ? sum(sg.map(s => s.liters)) / kk * 100 : null };
    });
    types.forEach(t => { t.perKm = t.l ? t.l * t.last / 100 : null; });
    extra = `
      <div class="grid3" style="margin-top:12px">
        <div class="kpi glass"><div class="label">Расход</div><div class="value num" style="font-size:20px">${cons ? nf1.format(cons) : '—'}</div><div class="tiny">л/100 км</div></div>
        <div class="kpi glass"><div class="label">Залито</div><div class="value num" style="font-size:20px">${nf0.format(liters)}</div><div class="tiny">литров</div></div>
        <div class="kpi glass"><div class="label">1 км</div><div class="value num" style="font-size:20px">${cons && types[0] ? nf1.format(cons * types[0].last / 100) : '—'}</div><div class="tiny">₽ на топливо</div></div>
      </div>
      <div class="form-label">Цена за литр</div>
      <div class="card glass"><div class="chart-wrap" id="cat-line"></div><div id="cat-line-lg"></div></div>
      ${types.length ? `<div class="form-label">Какое топливо выгоднее</div>
      <div class="card glass"><table class="tbl"><tr><th>Топливо</th><th class="r">₽/л</th><th class="r">л/100</th><th class="r">₽/км</th></tr>
        ${types.map(t => `<tr><td>${esc(t.k)}</td><td class="r">${nf2.format(t.p)}</td><td class="r">${t.l ? nf1.format(t.l) : '—'}</td><td class="r ${types.filter(x => x.perKm).length > 1 && t.perKm === Math.min(...types.filter(x => x.perKm).map(x => x.perKm)) ? 'best' : ''}">${t.perKm ? nf2.format(t.perKm) : '—'}</td></tr>`).join('')}
      </table><div class="tiny" style="margin-top:8px">₽/км — главное: учитывает и цену, и расход. Для расхода заправляйся до полного и указывай пробег.</div></div>` : ''}
      ${st.length ? `<div class="form-label">АЗС</div><div class="card glass"><table class="tbl"><tr><th>Где</th><th class="r">Средняя</th><th class="r">Раз</th></tr>
        ${st.map((s, i) => `<tr><td>${esc(s.k)} ${s.r ? `<span class="tiny">★${nf1.format(s.r)}</span>` : ''}</td><td class="r ${i === 0 && st.length > 1 ? 'best' : ''}">${nf2.format(s.p)} ₽</td><td class="r">${s.n}</td></tr>`).join('')}</table></div>` : ''}`;
  } else {
    const subs = Object.entries(groupBy(list, e => e.title || e.sub || 'Без названия')).map(([k, a]) => ({ k, a, n: a.length, p: avg(a.map(e => e.amount)), min: a.reduce((m, e) => e.amount < m.amount ? e : m, a[0]), max: a.reduce((m, e) => e.amount > m.amount ? e : m, a[0]) })).sort((a, b) => b.n - a.n || b.p - a.p);
    const rep = subs.filter(s => s.n >= 2);
    const places = Object.entries(groupBy(list.filter(e => e.place), e => e.place.trim())).map(([k, a]) => ({ k, n: a.length, p: avg(a.map(e => e.amount)), r: avg(a.filter(x => x.rating).map(x => x.rating)) })).sort((a, b) => b.n - a.n);
    const brands = Object.entries(groupBy(list.filter(e => e.brand), e => e.brand.trim())).map(([k, a]) => ({ k, n: a.length, p: avg(a.map(e => e.amount)), r: avg(a.filter(x => x.rating).map(x => x.rating)), rebuy: a.sort((x, y) => y.date.localeCompare(x.date))[0].rebuy })).sort((a, b) => b.r - a.r);
    const needs = Object.entries(groupBy(list.filter(e => e.need), e => e.need));
    extra = `
      <div class="form-label">По месяцам</div><div class="card glass"><div class="chart-wrap" id="cat-bars"></div></div>
      ${rep.length ? `<div class="form-label">Сравнение одинаковых трат</div><div class="card glass"><table class="tbl"><tr><th>Что</th><th class="r">Средняя</th><th class="r">Дешевле всего</th></tr>
        ${rep.map(s => `<tr><td>${esc(s.k)}<div class="tiny">${s.n} раз</div></td><td class="r">${rub(s.p)}</td><td class="r"><span class="best">${rub(s.min.amount)}</span><div class="tiny">${esc(s.min.place || fmtDate(s.min.date, true))}</div></td></tr>`).join('')}</table></div>` : ''}
      ${places.length ? `<div class="form-label">${esc(PLACE_LABEL[cid])}</div><div class="card glass"><table class="tbl"><tr><th>Где</th><th class="r">Средний чек</th><th class="r">Оценка</th></tr>
        ${places.map(s => `<tr><td>${esc(s.k)}<div class="tiny">${s.n} раз</div></td><td class="r">${rub(s.p)}</td><td class="r">${s.r ? '★ ' + nf1.format(s.r) : '—'}</td></tr>`).join('')}</table></div>` : ''}
      ${brands.length ? `<div class="form-label">Бренды</div><div class="card glass"><table class="tbl"><tr><th>Бренд</th><th class="r">Оценка</th><th class="r">Снова?</th></tr>
        ${brands.map(s => `<tr><td>${esc(s.k)}<div class="tiny">${s.n} раз · ${rub(s.p)}</div></td><td class="r">${s.r ? '★ ' + nf1.format(s.r) : '—'}</td><td class="r">${s.rebuy ? REBUY[s.rebuy].emoji : '—'}</td></tr>`).join('')}</table></div>` : ''}
      ${needs.length ? `<div class="form-label">Насколько было нужно</div><div class="grid3">${Object.entries(NEED).map(([k, n]) => { const a = list.filter(e => e.need === k); return `<div class="kpi glass"><div class="label">${n.emoji} ${n.name}</div><div class="value num" style="font-size:18px">${rub(sum(a.map(e => e.amount)))}</div><div class="tiny">${a.length} шт.</div></div>`; }).join('')}</div>` : ''}`;
  }
  openSheet({
    title: c.name,
    body: `
      <div class="row" style="padding:6px 2px 4px">${catIco(cid, 'lg')}<div><div style="font-size:30px;font-weight:800;letter-spacing:-.02em" class="num">${rub(total)}</div><div class="small muted">${list.length} ${plural(list.length, 'запись', 'записи', 'записей')} · в среднем ${rub(list.length ? total / list.length : 0)}</div></div></div>
      ${extra}
      <div class="form-label">Все записи</div>
      ${list.length ? `<div class="list glass">${list.slice(0, 40).map(entryItem).join('')}</div>` : '<p class="muted small">Пока нет записей.</p>'}
      <button class="btn block" style="margin-top:16px" data-x="add">${ic('plus')} Добавить в «${esc(c.name)}»</button>`,
    onMount(sh) {
      requestAnimationFrame(() => {
        const bl = $('#cat-bars', sh.el); if (bl) stackedBars(bl, months, { onPick: m => openMonth(m) });
        const ll = $('#cat-line', sh.el); if (ll) { const s = fuelSeries(list); lineChart(ll, s, { unit: ' ₽/л' }); $('#cat-line-lg', sh.el).innerHTML = s.length > 1 ? legendHTML(s) : ''; }
      });
      sh.body.addEventListener('click', ev => { if (ev.target.closest('[data-x="add"]')) openEntryForm({ cat: cid }); });
    }
  });
}

function openMonth(m) {
  const all = monthsSeries(S.entries.filter(e => e.date >= periodStart()), periodStart()).filter(x => x.total > 0);
  const avgM = avg(all.map(x => x.total));
  const cats = byCategory(m.items);
  const top = [...m.items].sort((a, b) => b.amount - a.amount);
  const diff = m.total - avgM;
  openSheet({
    title: mlabel(m.key),
    body: `
      <div style="text-align:center;padding:6px 0 14px"><div style="font-size:40px;font-weight:800;letter-spacing:-.03em" class="num">${rub(m.total)}</div>
      ${avgM && m.total ? `<div class="delta ${diff > 0 ? 'up' : 'down'}" style="font-size:14px">${diff > 0 ? '▲ выше' : '▼ ниже'} среднего на ${rub(Math.abs(diff))} (${Math.round(Math.abs(diff) / avgM * 100)}%)</div>` : ''}</div>
      ${diff > avgM * 0.25 && top[0] ? `<div class="card glass insight"><div class="ic">🔎</div><p>Почему так много: <b>${esc(entryTitle(top[0]))}</b> — ${rub(top[0].amount)}${top[1] && top[1].amount > avgM * 0.2 ? `, а ещё ${esc(entryTitle(top[1]))} — ${rub(top[1].amount)}` : ''}. Без них месяц был бы ≈ ${rub(m.total - top[0].amount - (top[1] && top[1].amount > avgM * 0.2 ? top[1].amount : 0))}.</p></div>` : ''}
      ${cats.length ? `<div class="list glass" style="margin-top:12px">${cats.map(({ c, v }) => `<div class="hbar" style="${cc(c.id)}">${catIco(c.id)}<div><div class="name"><span>${esc(c.name)}</span><span class="pct">${Math.round(v / m.total * 100)}%</span></div><div class="track"><i style="width:${(v / cats[0].v * 100).toFixed(1)}%"></i></div></div><span class="v">${rub(v)}</span></div>`).join('')}</div>` : '<p class="muted">В этом месяце трат нет 🎉</p>'}
      ${top.length ? `<div class="form-label">Все траты месяца</div><div class="list glass">${top.map(entryItem).join('')}</div>` : ''}`
  });
}

/* ================= Обслуживание: экраны ================= */
function openMaint() {
  const build = () => {
    const st = allStatuses();
    return `<p class="small muted" style="margin:0 4px 12px">Сроки посчитаны для <b>${esc(ENGINES[S.car.engine].name)}</b>, ${esc(GEARBOXES[S.car.gearbox].name)} и твоего пробега ≈ ${nf0.format(kmPerDay() * 30.4)} км в месяц. Нажми на пункт, чтобы отметить, когда делали.</p>
      <div class="list glass">${st.map(maintItem).join('')}</div>`;
  };
  openSheet({ title: 'План ТО', body: build(), onMount(sh) { sh.refresh = () => sh.set(build()); } });
}
function openTask(id) {
  const t = MAINTENANCE.find(x => x.id === id); const st = taskStatus(t); const ikm = taskKm(t);
  const hist = S.entries.filter(e => (e.tasks || []).includes(id)).sort((a, b) => b.date.localeCompare(a.date));
  const m = S.maint[id] || {};
  const cost = taskCost(t);
  openSheet({
    title: t.name,
    body: `
      <div class="row" style="margin:4px 2px 14px"><span class="cat-ico soft lg">${ic(t.icon)}</span>
        <div style="flex:1"><div style="font-weight:700">${[ikm ? 'каждые ' + km(ikm) : '', t.months ? `${t.months >= 12 ? (t.months / 12) + ' ' + plural(t.months / 12, 'год', 'года', 'лет') : t.months + ' мес.'}` : ''].filter(Boolean).join(' или ')}</div>
        <div class="small muted">${st.status === 'none' ? 'нет данных о последней замене' : st.status === 'over' ? 'пора делать!' : `следующий раз ${st.dueKm ? 'на ' + km(st.dueKm) : ''} ${st.dueDate ? '≈ ' + fmtDate(st.dueDate, true) : ''}`}</div></div>
        <span class="badge ${st.status}">${st.status === 'none' ? '?' : st.status === 'over' ? 'пора' : st.status === 'soon' ? 'скоро' : 'ок'}</span></div>
      <div class="card glass"><p>${esc(t.why)}</p><p class="small muted" style="margin-top:8px">💡 ${esc(t.tip(S.car))}</p></div>
      <div class="card glass"><div class="spec-row"><span>Стоимость</span><b>${cost.own ? `у тебя в среднем ${rub(cost.v)}` : `ориентир ${rub(t.price[0])}–${rub(t.price[1])}`}</b></div></div>
      <div class="form-label">Последний раз делали</div>
      <div class="form-group">
        <div class="field"><label>Дата</label><input type="date" data-m="date" value="${esc(st.last?.date || m.date || '')}" max="${todayISO()}"></div>
        <div class="field"><label>Пробег</label><input inputmode="numeric" data-m="km" value="${esc(st.last?.km ?? m.km ?? '')}" placeholder="например, 132 000"><span class="unit">км</span></div>
      </div>
      <button class="btn ghost block" data-x="savem">${ic('check')} Сохранить дату</button>
      <button class="btn block" style="margin-top:10px" data-x="log">${ic('plus')} Записать с тратой</button>
      ${hist.length ? `<div class="form-label">История</div><div class="list glass">${hist.map(entryItem).join('')}</div>` : ''}`,
    onMount(sh) {
      sh.body.addEventListener('click', ev => {
        const b = ev.target.closest('[data-x]'); if (!b) return;
        if (b.dataset.x === 'savem') {
          const date = $('[data-m="date"]', sh.el).value, kmv = num($('[data-m="km"]', sh.el).value);
          if (!date) { toast('Укажи хотя бы примерную дату'); return; }
          S.maint[id] = { date, km: kmv ? Math.round(kmv) : null };
          if (kmv && date) S.mileageLog.push({ date, km: Math.round(kmv) });
          save(); sh.close(); sheetStack.forEach(s => s.refresh && s.refresh()); render(); toast('Отмечено ✔︎');
        }
        if (b.dataset.x === 'log') { openEntryForm({ cat: t.id === 'oil' || t.id === 'timing' ? 'service' : 'service', tasks: [id], title: t.name, mileage: currentMileage() || '' }); }
      });
    }
  });
}
function openForecast() {
  const fc = forecastYear();
  openSheet({
    title: 'Прогноз на 12 месяцев',
    body: `<div style="text-align:center;padding:6px 0 14px"><div style="font-size:38px;font-weight:800;letter-spacing:-.03em" class="num">≈ ${rub(fc.total + fc.fuelYear)}</div><div class="small muted">≈ ${rub((fc.total + fc.fuelYear) / 12)} в месяц — столько стоит откладывать</div></div>
      <div class="list glass">
        <div class="item">${catIco('fuel')}<div class="body"><div class="t">Топливо</div><div class="s">по тратам последних 3 месяцев</div></div><div class="amt">${rub(fc.fuelYear)}</div></div>
        ${fc.items.map(i => `<button class="item" data-act="task:${i.t.id}"><span class="cat-ico soft">${ic(i.t.icon)}</span><div class="body"><div class="t">${esc(i.t.name)}${i.n > 1 ? ` × ${i.n}` : ''}</div><div class="s">${i.first <= 0 ? 'уже пора' : relDays(i.first)} · ${i.own ? 'по твоим ценам' : 'ориентир'}</div></div><div class="amt">${rub(i.cost)}</div></button>`).join('')}
      </div>
      <p class="tiny" style="margin:12px 6px">Прогноз строится по регламенту, твоему среднему пробегу и ценам из журнала. Без страховки, налога и непредвиденных ремонтов — на них хорошо иметь подушку ≈ 15–20 тыс. ₽.</p>`
  });
}

/* ================= Прочие листы ================= */
function openMileage() {
  openSheet({
    title: 'Пробег сегодня',
    body: `<div class="amount-input"><input inputmode="numeric" id="mi" placeholder="${nf0.format(currentMileage() || 150000)}" value=""><div class="cur">км на одометре</div></div>
      <p class="small muted" style="text-align:center;margin-bottom:16px">Обновляй раз в пару недель — так прогнозы ТО будут точнее.</p>
      <button class="btn block" id="ms">${ic('check')} Сохранить</button>`,
    onMount(sh) {
      setTimeout(() => $('#mi', sh.el).focus(), 300);
      $('#ms', sh.el).onclick = () => {
        const v = num($('#mi', sh.el).value);
        if (!v || v < 1000) { toast('Введи пробег с одометра'); return; }
        if (v < currentMileage() - 50 && !confirm('Это меньше, чем прошлый пробег. Сохранить?')) return;
        S.mileageLog.push({ date: todayISO(), km: Math.round(v) }); save(); sh.close(); render(); toast('Пробег обновлён');
      };
    }
  });
}
function openArticle(id) {
  const a = ARTICLES.find(x => x.id === id); if (!a) return;
  const build = () => {
    const done = S.checks[id] || [];
    return `<div class="article"><div class="art-tag">${esc(a.tag)}</div><h2 style="font-size:24px;letter-spacing:-.02em;margin:4px 0 12px">${esc(a.title)}</h2>
    ${a.body.map(([type, c]) => type === 'p' ? `<p>${esc(c)}</p>` : type === 'h' ? `<h4>${esc(c)}</h4>` : type === 'li' ? `<ul>${c.map(x => `<li>${esc(x)}</li>`).join('')}</ul>`
      : `<div class="list glass" style="margin-top:6px">${c.map((x, i) => `<button class="check-item ${done.includes(i) ? 'on' : ''}" data-ci="${i}"><span class="box">${done.includes(i) ? ic('check') : ''}</span><span class="txt">${esc(x)}</span></button>`).join('')}</div>
         <div class="row" style="margin-top:10px"><span class="small muted">${done.length} из ${c.length}</span><span class="spacer"></span>${done.length ? '<button class="link small" data-reset>Сбросить</button>' : ''}</div>`).join('')}</div>`;
  };
  openSheet({
    title: '', body: build(), onMount(sh) {
      sh.body.addEventListener('click', ev => {
        const b = ev.target.closest('[data-ci]');
        if (b) { const i = +b.dataset.ci; const d = S.checks[id] || []; S.checks[id] = d.includes(i) ? d.filter(x => x !== i) : [...d, i]; save(); haptic(); sh.set(build()); }
        if (ev.target.closest('[data-reset]')) { S.checks[id] = []; save(); sh.set(build()); }
      });
    }
  });
}
function openSpecs() {
  const eng = ENGINES[S.car.engine];
  openSheet({
    title: 'Моя Октавия',
    body: `<div class="card glass"><div class="small muted" style="font-weight:700">МОТОР</div>
      <div class="spec-row" style="margin-top:6px"><span>Двигатель</span><b>${esc(eng.name)} (${esc(eng.code)})</b></div>
      <div class="spec-row"><span>Масло</span><b>${eng.oilL} л, ${esc(eng.oilSpec)}</b></div>
      <div class="spec-row"><span>Топливо</span><b>${esc(eng.fuel)}</b></div></div>
      ${SPECS.map(g => `<div class="card glass"><div class="small muted" style="font-weight:700">${esc(g.group.toUpperCase())}</div>${g.items.map(([k, v]) => `<div class="spec-row" style="margin-top:2px"><span>${esc(k)}</span><b>${esc(v)}</b></div>`).join('')}</div>`).join('')}
      ${S.car.vin ? `<div class="card glass"><div class="spec-row"><span>VIN</span><b style="font-family:ui-monospace,monospace">${esc(S.car.vin)}</b></div></div>` : ''}
      <p class="tiny" style="margin:12px 6px">Перед покупкой ламп и запчастей сверяйся со старой деталью или подбирай по VIN — комплектации отличаются.</p>`
  });
}
function openTrip() {
  const cons = avgConsumption() || 8.5; const last = sorted().find(e => e.cat === 'fuel' && ppl(e));
  const st = { d: '', c: nf1.format(cons), p: last ? nf2.format(ppl(last)) : '62', back: true, people: 1 };
  const build = () => {
    const d = num(st.d) || 0, c = num(st.c) || 0, p = num(st.p) || 0; const dist = d * (st.back ? 2 : 1);
    const L = dist * c / 100, cost = L * p;
    return `<div class="form-group">
      <div class="field"><label>Расстояние</label><input inputmode="decimal" data-t="d" value="${esc(st.d)}" placeholder="250"><span class="unit">км</span></div>
      <div class="field"><label>Расход</label><input inputmode="decimal" data-t="c" value="${esc(st.c)}"><span class="unit">л/100</span></div>
      <div class="field"><label>Цена литра</label><input inputmode="decimal" data-t="p" value="${esc(st.p)}"><span class="unit">₽</span></div>
      <div class="field"><label style="flex:1;width:auto">Туда и обратно</label><label class="switch"><input type="checkbox" data-t="back" ${st.back ? 'checked' : ''}><span></span></label></div>
      <div class="field"><label>Человек</label><input inputmode="numeric" data-t="people" value="${esc(st.people)}"></div>
    </div>
    <div class="card glass" style="text-align:center" id="trip-res">${tripRes(dist, L, cost, num(st.people) || 1)}</div>
    <p class="tiny" style="margin:10px 6px">Расход подставлен из твоей статистики${avgConsumption() ? '' : ' (пока примерный)'}. На трассе 90–110 км/ч Октавия обычно тратит на 20–30% меньше, чем в городе.</p>`;
  };
  const tripRes = (dist, L, cost, n) => `<div class="small muted">${dist ? km(dist) : 'Введи расстояние'}</div><div style="font-size:36px;font-weight:800;letter-spacing:-.03em" class="num">${rub(cost)}</div><div class="small muted">${nf1.format(L)} л топлива${n > 1 ? ` · по ${rub(cost / n)} с человека` : ''}${L > 50 ? ` · ≈ ${Math.ceil(L / 50)} ${plural(Math.ceil(L / 50), 'заправка', 'заправки', 'заправок')}` : ''}</div>`;
  openSheet({
    title: 'Сколько стоит поездка', body: build(), onMount(sh) {
      const upd = (ev) => { const k = ev.target.dataset.t; if (!k) return; st[k] = ev.target.type === 'checkbox' ? ev.target.checked : ev.target.value; const d = num(st.d) || 0, c = num(st.c) || 0, p = num(st.p) || 0; const dist = d * (st.back ? 2 : 1); const L = dist * c / 100; $('#trip-res', sh.el).innerHTML = tripRes(dist, L, L * p, num(st.people) || 1); };
      sh.body.addEventListener('input', upd); sh.body.addEventListener('change', upd);
    }
  });
}
function openReminders() {
  const build = () => {
    const items = S.reminders.map(r => ({ r, d: reminderDate(r) })).sort((a, b) => (a.d || '9999').localeCompare(b.d || '9999'));
    return `<div class="list glass">${items.map(({ r, d }) => { const dd = d ? daysBetween(todayISO(), d) : null; return `<div class="item rem">
        <span class="cat-ico soft">${ic(r.icon || 'bell')}</span>
        <div class="body"><div class="t">${esc(r.title)}</div><div class="s">${d ? fmtDate(d, true) + ' · ' + relDays(dd) : 'дата не указана'}${r.seasonal ? ' · каждый год' : r.repeat ? ' · повтор раз в год' : ''}</div></div>
        ${r.seasonal ? '' : `<input type="date" data-rd="${r.id}" value="${esc(r.date || '')}" style="width:36px;opacity:.0;position:absolute;right:56px">`}
        ${!r.seasonal ? `<button class="icon-btn" data-redit="${r.id}" aria-label="Дата" style="width:34px;height:34px">${ic('calendar')}</button>` : ''}
        ${d && !r.seasonal ? `<button class="icon-btn" data-rdone="${r.id}" aria-label="Готово" style="width:34px;height:34px;color:var(--good)">${ic('check')}</button>` : ''}
        ${!DEFAULT_REMINDERS.some(x => x.id === r.id) ? `<button class="icon-btn" data-rdel="${r.id}" aria-label="Удалить" style="width:34px;height:34px;color:var(--bad)">${ic('trash')}</button>` : ''}
      </div>`; }).join('')}</div>
      <div class="form-label">Новое напоминание</div>
      <div class="form-group">
        <div class="field"><label>Что</label><input id="rn" placeholder="Например, техосмотр"></div>
        <div class="field"><label>Когда</label><input type="date" id="rdt" value="${addMonths(todayISO(), 1)}"></div>
        <div class="field"><label style="flex:1;width:auto">Повторять каждый год</label><label class="switch"><input type="checkbox" id="rrep"><span></span></label></div>
      </div>
      <button class="btn block" data-radd>${ic('plus')} Добавить</button>`;
  };
  openSheet({
    title: 'Напоминания', body: build(), onMount(sh) {
      sh.body.addEventListener('click', ev => {
        const e = ev.target.closest('button'); if (!e) return;
        if (e.dataset.redit) { const inp = $(`[data-rd="${e.dataset.redit}"]`, sh.el); try { inp.showPicker ? inp.showPicker() : inp.focus(); } catch { inp.focus(); } }
        if (e.dataset.rdone) { const r = S.reminders.find(x => x.id === e.dataset.rdone); r.date = r.repeat ? addMonths(r.date, r.repeat) : null; save(); sh.set(build()); render(); toast(r.date ? `Следующее — ${fmtDate(r.date, true)}` : 'Готово'); }
        if (e.dataset.rdel) { S.reminders = S.reminders.filter(x => x.id !== e.dataset.rdel); save(); sh.set(build()); render(); }
        if (e.hasAttribute('data-radd')) {
          const t = $('#rn', sh.el).value.trim(), d = $('#rdt', sh.el).value;
          if (!t || !d) { toast('Название и дата'); return; }
          S.reminders.push({ id: uid(), title: t, date: d, icon: 'bell', repeat: $('#rrep', sh.el).checked ? 12 : 0 }); save(); sh.set(build()); render(); toast('Напомню 🔔');
        }
      });
      sh.body.addEventListener('change', ev => { const id = ev.target.dataset.rd; if (!id) return; const r = S.reminders.find(x => x.id === id); r.date = ev.target.value || null; save(); sh.set(build()); render(); });
    }
  });
}

function openSettings() {
  const c = S.car;
  openSheet({
    title: 'Настройки',
    action: { label: 'Готово', fn: (sh) => { saveCar(sh); sh.close(); } },
    body: `
      <div class="form-label">Машина</div>
      <div class="form-group">
        <div class="field"><label>Имя</label><input data-c="name" value="${esc(c.name)}" placeholder="Моя Октавия"></div>
        <div class="field"><label>Двигатель</label><select data-c="engine">${Object.entries(ENGINES).map(([k, e]) => `<option value="${k}" ${c.engine === k ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Коробка</label><select data-c="gearbox">${Object.entries(GEARBOXES).map(([k, g]) => `<option value="${k}" ${c.gearbox === k ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Год</label><input data-c="year" inputmode="numeric" value="${esc(c.year)}"></div>
        <div class="field"><label>Госномер</label><input data-c="plate" value="${esc(c.plate)}" placeholder="А123ВС 61" autocapitalize="characters"></div>
        <div class="field"><label>VIN</label><input data-c="vin" value="${esc(c.vin)}" placeholder="TMB…" autocapitalize="characters"></div>
        <div class="field"><label>Объём бака</label><input data-c="tank" inputmode="numeric" value="${esc(c.tank || 55)}"><span class="unit">л</span></div>
        <div class="field"><label>Обычно заправляю</label><select data-c="fuel">${catOf('fuel').subs.map(s => `<option ${c.fuel === s ? 'selected' : ''}>${s}</option>`).join('')}</select></div>
      </div>
      <div class="form-label">Данные</div>
      <div class="list glass">
        <button class="item" data-act="cloud"><span class="cat-ico soft">${ic('cloud')}</span><div class="body"><div class="t">Облако и автокопии</div><div class="s">${window.BibikaSync && window.BibikaSync.user ? 'включено · ' + esc(window.BibikaSync.user.email || '') : 'данные сами сохраняются в облако'}</div></div>${ic('chev', 'chev')}</button>
        <button class="item" data-s="export"><span class="cat-ico soft">${ic('upload')}</span><div class="body"><div class="t">Сохранить копию</div><div class="s">файл с резервной копией всех записей</div></div></button>
        <label class="item" style="cursor:pointer"><span class="cat-ico soft">${ic('download')}</span><div class="body"><div class="t">Восстановить из копии</div><div class="s">загрузить .json файл</div></div><input type="file" accept="application/json,.json" data-s="import" hidden></label>
        <button class="item" data-s="csv"><span class="cat-ico soft">${ic('doc')}</span><div class="body"><div class="t">Таблица для Excel</div><div class="s">CSV со всеми тратами</div></div></button>
        <button class="item" data-s="demo"><span class="cat-ico soft">${ic('sparkle')}</span><div class="body"><div class="t">Загрузить пример</div><div class="s">демо-данные за год, чтобы посмотреть статистику</div></div></button>
        <button class="item" data-s="wipe"><span class="cat-ico soft" style="color:var(--bad);background:rgba(211,59,59,.12)">${ic('trash')}</span><div class="body"><div class="t" style="color:var(--bad)">Удалить все данные</div><div class="s">начать с чистого листа</div></div></button>
      </div>
      <div class="card glass" style="margin-top:14px"><div class="insight"><div class="ic">📲</div><p class="small">Все данные хранятся только на этом устройстве. Чтобы ничего не потерялось, иногда сохраняй копию — например, в «Файлы» или себе в Telegram.<br><br>Добавь Бибику на экран «Домой»: в Safari нажми «Поделиться» → «На экран Домой».</p></div></div>
      <p class="tiny" style="text-align:center;margin-top:16px">Бибика · сделано с любовью 💗</p>`,
    onMount(sh) {
      sh.body.addEventListener('change', async ev => {
        if (ev.target.dataset.s === 'import') {
          const f = ev.target.files[0]; if (!f) return;
          try {
            const data = JSON.parse(await f.text());
            if (!data || !Array.isArray(data.entries)) throw new Error();
            if (!confirm(`Заменить текущие данные копией (${data.entries.length} записей)?`)) return;
            S = Object.assign(defaultState(), data); S.onboarded = true; save(); closeAllSheets(); render(); toast('Данные восстановлены');
          } catch { toast('Это не похоже на копию Бибики'); }
        } else if (ev.target.dataset.c) saveCar(sh);
      });
      sh.body.addEventListener('click', ev => {
        const b = ev.target.closest('[data-s]'); if (!b || b.tagName === 'INPUT') return;
        const s = b.dataset.s;
        if (s === 'export') exportJSON();
        if (s === 'csv') exportCSV();
        if (s === 'demo') { if (!S.entries.length || confirm('Заменить текущие записи примером?')) { loadDemo(); closeAllSheets(); } }
        if (s === 'wipe') { if (confirm(window.BibikaSync && window.BibikaSync.user ? 'Удалить ВСЕ записи и на этом устройстве, и в облаке? Вернуть можно будет только из автокопии.' : 'Удалить ВСЕ записи? Это нельзя отменить. Сначала лучше сохранить копию.')) { if (window.BibikaSync) window.BibikaSync.allowMassDelete(); const car = S.car; S = defaultState(); S.car = car; S.onboarded = true; save(); closeAllSheets(); render(); toast('Всё очищено'); } }
      });
    }
  });
}
function saveCar(sh) {
  $$('[data-c]', sh.el).forEach(i => { S.car[i.dataset.c] = i.dataset.c === 'year' ? (parseInt(i.value) || 2011) : i.dataset.c === 'tank' ? (parseInt(i.value) || 55) : i.value.trim(); });
  if (!S.car.name) S.car.name = 'Моя Октавия';
  save(); render();
}

async function shareOrDownload(blob, name) {
  const file = new File([blob], name, { type: blob.type });
  if (navigator.canShare && navigator.canShare({ files: [file] })) {
    try { await navigator.share({ files: [file], title: name }); return; } catch (e) { if (e.name === 'AbortError') return; }
  }
  const a = document.createElement('a'); a.href = URL.createObjectURL(blob); a.download = name; document.body.appendChild(a); a.click();
  setTimeout(() => { URL.revokeObjectURL(a.href); a.remove(); }, 1000);
}
function exportJSON() { shareOrDownload(new Blob([JSON.stringify(S, null, 1)], { type: 'application/json' }), `bibika-${todayISO()}.json`); }
function exportCSV() {
  const q = (v) => `"${String(v ?? '').replace(/"/g, '""')}"`;
  const rows = [['Дата', 'Категория', 'Тип', 'Что', 'Бренд', 'Место', 'Сумма', 'Литры', 'Цена за литр', 'Пробег', 'Оценка', 'Купить снова', 'Нужность', 'Отзыв', 'Заметка']];
  sorted().reverse().forEach(e => rows.push([e.date, catOf(e.cat).name, e.sub, entryTitle(e), e.brand, e.place, String(e.amount).replace('.', ','), e.liters ? String(e.liters).replace('.', ',') : '', ppl(e) ? String(Math.round(ppl(e) * 100) / 100).replace('.', ',') : '', e.mileage || '', e.rating || '', e.rebuy ? REBUY[e.rebuy].name : '', e.need ? NEED[e.need].name : '', e.review, e.note]));
  shareOrDownload(new Blob(['﻿' + rows.map(r => r.map(q).join(';')).join('\n')], { type: 'text/csv' }), `bibika-${todayISO()}.csv`);
}

/* ================= Приветствие ================= */
function openWelcome() {
  const st = { engine: S.car.engine, gearbox: S.car.gearbox };
  openSheet({
    title: '',
    body: `<div style="text-align:center;padding:4px 0 10px">
        <div style="width:220px;margin:0 auto;position:relative;height:100px">${CAR_ART.replace('class="car-art"', 'style="width:220px"')}</div>
        <h2 style="font-size:28px;letter-spacing:-.02em;margin-top:6px">Привет! Я Бибика 🌸</h2>
        <p class="muted" style="margin-top:6px">Помогу следить за машиной: траты, заправки, ТО, отзывы о запчастях — и подскажу, что и когда менять.</p>
      </div>
      <div class="form-label">Расскажи про машину</div>
      <div class="form-group">
        <div class="field"><label>Как зовём</label><input id="wn" placeholder="Моя Октавия" value=""></div>
        <div class="field"><label>Двигатель</label><select id="we">${Object.entries(ENGINES).map(([k, e]) => `<option value="${k}" ${st.engine === k ? 'selected' : ''}>${esc(e.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Коробка</label><select id="wg">${Object.entries(GEARBOXES).map(([k, g]) => `<option value="${k}" ${st.gearbox === k ? 'selected' : ''}>${esc(g.name)}</option>`).join('')}</select></div>
        <div class="field"><label>Пробег</label><input id="wm" inputmode="numeric" placeholder="например, 145 000"><span class="unit">км</span></div>
      </div>
      <p class="tiny" style="margin:-4px 6px 14px">Двигатель написан в СТС и ПТС (графа «мощность»): 80, 102, 122 или 152 л.с.</p>
      <button class="btn block" id="wgo">Поехали! 🚗</button>
      <button class="btn ghost block" id="wdemo" style="margin-top:10px">${ic('sparkle')} Сначала посмотреть на примере</button>
      ${window.BibikaSync && window.BibikaSync.configured() ? `<button class="btn ghost block" id="wcloud" style="margin-top:10px">${ic('cloud')} У меня уже есть данные — войти</button>` : ''}`,
    onMount(sh) {
      const apply = () => {
        S.car.name = $('#wn', sh.el).value.trim() || 'Моя Октавия';
        S.car.engine = $('#we', sh.el).value; S.car.gearbox = $('#wg', sh.el).value;
        const m = num($('#wm', sh.el).value); if (m) S.mileageLog.push({ date: todayISO(), km: Math.round(m) });
        S.onboarded = true; save();
      };
      $('#wgo', sh.el).onclick = () => { apply(); sh.close(); render(); toast('Готово! Нажми «+», чтобы добавить трату'); };
      $('#wdemo', sh.el).onclick = () => { apply(); sh.close(); loadDemo(); };
      const wc = $('#wcloud', sh.el); if (wc) wc.onclick = () => { S.onboarded = true; save(); sh.close(); window.BibikaSync.open(); };
    },
    onClose() { if (!S.onboarded) { S.onboarded = true; save(); } }
  });
}

/* ================= Демо-данные ================= */
function loadDemo() {
  if (window.BibikaSync && window.BibikaSync.user) { toast('Пример нельзя загрузить, пока включено облако — он заменит настоящие записи'); return; }
  let seed = 7; const rnd = () => (seed = (seed * 16807) % 2147483647) / 2147483647;
  const pick = (a) => a[Math.floor(rnd() * a.length)];
  const E = []; const start = new Date(); start.setMonth(start.getMonth() - 13); start.setDate(3);
  let kmv = 131800; const days = Math.round((Date.now() - start) / DAY);
  const at = (i) => toISO(new Date(start.getTime() + i * DAY));
  const kmAt = (i) => Math.round(131800 + i * 42.5);
  const stations = [['Лукойл', 0.9], ['Роснефть', 0], ['Газпромнефть', 0.6], ['Татнефть', -0.4]];
  const add = (o) => E.push(Object.assign({ id: uid() + E.length, ts: 0, tasks: [], rating: 0, rebuy: null, need: null, brand: '', place: '', title: '', note: '', review: '', sub: '' }, o));
  // топливо
  for (let i = 2; i < days; i += 9 + Math.floor(rnd() * 3)) {
    const [st, dp] = pick(stations); const ai92 = rnd() < 0.22;
    const base = (ai92 ? 56.4 : 61.2) + i / days * 4.3 + dp + (rnd() - .5) * .4;
    const L = Math.round((34 + rnd() * 12) * 10) / 10; const p = Math.round(base * 100) / 100;
    add({ cat: 'fuel', sub: ai92 ? 'АИ-92' : 'АИ-95', date: at(i), mileage: kmAt(i), liters: L, ppl: p, amount: Math.round(L * p * 100) / 100, fullTank: rnd() > .12, place: st, rating: st === 'Татнефть' ? 5 : st === 'Роснефть' ? 3 : 4 });
  }
  // мойки
  for (let i = 5; i < days; i += 9 + Math.floor(rnd() * 8)) {
    const m = parseD(at(i)).getMonth(); const winter = m <= 2 || m >= 10;
    if (rnd() < (winter ? .75 : .5)) add({ cat: 'wash', sub: 'Самомойка', date: at(i), amount: 200 + Math.round(rnd() * 6) * 50, place: 'Самомойка «Капля»', need: 'must' });
    else add({ cat: 'wash', sub: 'Автомойка', title: rnd() < .5 ? 'Комплекс' : 'Кузов + коврики', date: at(i), amount: 900 + Math.round(rnd() * 6) * 100, place: pick(['Автомойка «Блеск»', 'Мойка у ТЦ']), rating: pick([4, 5, 3]), need: 'useful' });
  }
  const dAt = (monthsAgo, day) => { const d = new Date(); d.setMonth(d.getMonth() - monthsAgo); d.setDate(day); return toISO(d); };
  const kmD = (iso) => kmAt(daysBetween(at(0), iso));
  // ТО и расходники
  const o1 = dAt(12, 14), o2 = dAt(6, 20), o3 = dAt(1, 8);
  add({ cat: 'parts', sub: 'Масло моторное', title: 'Масло Shell Helix HX8 5W-40, 5 л', brand: 'Shell', place: 'Exist', date: addDays(o1, -3), amount: 3890, rating: 4, rebuy: 'yes', review: 'Мотор тихий, доливать не пришлось.', need: 'must' });
  add({ cat: 'service', sub: 'Замена масла', title: 'Замена масла и фильтров', place: 'Сервис «Шкода-Мастер»', date: o1, mileage: kmD(o1), amount: 3200, tasks: ['oil', 'air', 'cabin'], rating: 4, note: 'Мастер советовал через полгода проверить колодки.' });
  add({ cat: 'parts', sub: 'Масло моторное', title: 'Масло Lukoil Genesis 5W-40, 5 л', brand: 'Lukoil', place: 'Автомагазин у дома', date: addDays(o2, -2), amount: 2650, rating: 3, rebuy: 'maybe', review: 'Дешевле, но к замене пришлось долить почти литр.', need: 'must' });
  add({ cat: 'service', sub: 'Замена масла', title: 'Замена масла', place: 'Гаражный сервис у Саши', date: o2, mileage: kmD(o2), amount: 1500, tasks: ['oil'], rating: 5, note: 'Быстро и дёшево, но фильтр свой.' });
  add({ cat: 'parts', sub: 'Масло моторное', title: 'Масло Shell Helix HX8 5W-40, 5 л', brand: 'Shell', place: 'Exist', date: addDays(o3, -4), amount: 4290, rating: 5, rebuy: 'yes', need: 'must' });
  add({ cat: 'service', sub: 'Замена масла', title: 'Замена масла', place: 'Гаражный сервис у Саши', date: o3, mileage: kmD(o3), amount: 1700, tasks: ['oil', 'cabin'], rating: 5 });
  const pads = dAt(9, 11);
  add({ cat: 'parts', sub: 'Тормоза', title: 'Колодки передние', brand: 'TRW', place: 'Exist', date: addDays(pads, -2), amount: 3450, rating: 5, rebuy: 'yes', review: 'Не скрипят, пыли мало.', need: 'must' });
  add({ cat: 'service', sub: 'Ремонт', title: 'Замена колодок + стойки стабилизатора', place: 'Сервис «Шкода-Мастер»', date: pads, mileage: kmD(pads), amount: 6800, tasks: ['pads'], rating: 4, note: 'Стук спереди ушёл.' });
  const plugs = dAt(4, 16);
  add({ cat: 'parts', sub: 'Свечи', title: 'Свечи зажигания, 4 шт.', brand: 'NGK', place: 'Exist', date: plugs, amount: 2480, rating: 5, rebuy: 'yes', tasks: ['plugs'], mileage: kmD(plugs), need: 'must' });
  const bf = dAt(10, 22);
  add({ cat: 'service', sub: 'Плановое ТО', title: 'Замена тормозной жидкости', place: 'Сервис «Шкода-Мастер»', date: bf, mileage: kmD(bf), amount: 2200, tasks: ['brakefluid'], rating: 4 });
  add({ cat: 'service', sub: 'Диагностика', title: 'Компьютерная диагностика', place: 'Сервис «Шкода-Мастер»', date: dAt(3, 5), amount: 1200, rating: 3, note: 'Ошибок нет 🙌' });
  add({ cat: 'parts', sub: 'Щётки', title: 'Щётки стеклоочистителя 600+475', brand: 'Bosch Aerotwin', place: 'Ozon', date: dAt(11, 2), amount: 2390, rating: 5, rebuy: 'yes', tasks: ['wipers'], need: 'must' });
  add({ cat: 'parts', sub: 'Жидкости', title: 'Омывайка зимняя, 4 л', brand: 'Sintec', place: 'АЗС', date: dAt(12, 28), amount: 520, rating: 2, rebuy: 'no', review: 'Пахнет ужасно, при −20 замёрзла.', need: 'must' });
  add({ cat: 'parts', sub: 'Жидкости', title: 'Омывайка зимняя, 4 л', brand: 'Liqui Moly', place: 'Ozon', date: dAt(1, 3), amount: 790, rating: 5, rebuy: 'yes', need: 'must' });
  add({ cat: 'service', sub: 'Плановое ТО', title: 'Заправка кондиционера', place: 'Климат-сервис', date: dAt(6, 2), amount: 2900, tasks: ['ac'], rating: 4 });
  // шины
  add({ cat: 'tires', sub: 'Шиномонтаж', title: 'Сезонная переобувка', place: 'Шиномонтаж «Колесо»', date: dAt(13, 25), amount: 2800, rating: 4 });
  add({ cat: 'tires', sub: 'Шиномонтаж', title: 'Сезонная переобувка', place: 'Шиномонтаж «Колесо»', date: dAt(7, 18), amount: 3000, rating: 4 });
  add({ cat: 'tires', sub: 'Развал-схождение', title: 'Развал-схождение', place: 'Шиномонтаж «Колесо»', date: dAt(7, 18), amount: 1800, tasks: ['alignment'], rating: 4 });
  add({ cat: 'tires', sub: 'Шиномонтаж', title: 'Сезонная переобувка', place: 'Шиномонтаж «24»', date: dAt(1, 21), amount: 3200, rating: 3, note: 'Долго ждала, в следующий раз запишусь заранее.' });
  add({ cat: 'tires', sub: 'Хранение', title: 'Хранение шин на сезон', place: 'Шиномонтаж «Колесо»', date: dAt(7, 18), amount: 2400 });
  // документы
  add({ cat: 'docs', sub: 'ОСАГО', title: 'ОСАГО на год', place: 'Ингосстрах', date: dAt(5, 9), amount: 9850 });
  add({ cat: 'docs', sub: 'Транспортный налог', title: 'Транспортный налог', date: dAt(0, 1) <= todayISO() ? dAt(0, 1) : dAt(1, 1), amount: 2550 });
  // покупки
  add({ cat: 'shop', sub: 'Гаджеты', title: 'Видеорегистратор', brand: '70mai', place: 'Wildberries', date: dAt(8, 6), amount: 6990, rating: 5, rebuy: 'yes', need: 'useful', review: 'Классная картинка, крепится на магнит.' });
  add({ cat: 'shop', sub: 'Коврики/чехлы', title: 'Коврики EVA', brand: 'EVA-style', place: 'Ozon', date: dAt(12, 4), amount: 3100, rating: 5, rebuy: 'yes', need: 'useful', review: 'Грязь не прилипает, вытряхнула и всё.' });
  add({ cat: 'shop', sub: 'Ароматизатор', title: 'Ароматизатор', brand: 'Areon', place: 'АЗС', date: dAt(3, 14), amount: 450, rating: 2, rebuy: 'no', need: 'impulse', review: 'Выдохся за неделю.' });
  add({ cat: 'shop', sub: 'Аптечка/огнетушитель', title: 'Новая аптечка', place: 'Ozon', date: dAt(5, 9), amount: 690, need: 'must' });
  add({ cat: 'shop', sub: 'Гаджеты', title: 'Держатель для телефона', brand: 'Baseus', place: 'Wildberries', date: dAt(2, 22), amount: 1290, rating: 4, rebuy: 'yes', need: 'impulse' });
  // парковки
  for (let k = 0; k < 9; k++) add({ cat: 'road', sub: 'Парковка', title: 'Парковка', place: pick(['Центр', 'У ТЦ', 'Аэропорт']), date: at(Math.floor(rnd() * days)), amount: pick([60, 100, 150, 200, 400]) });
  add({ cat: 'road', sub: 'Штраф', title: 'Штраф за скорость', date: dAt(4, 2), amount: 250, note: 'Оплатила со скидкой 50%' });
  S.entries = E.filter(e => e.date <= todayISO());
  S.mileageLog = [{ date: todayISO(), km: kmAt(days) }];
  S.maint = { coolant: { date: dAt(30, 1), km: 108000 }, timing: { date: dAt(26, 10), km: 112000 }, gearbox: { date: dAt(26, 10), km: 112000 }, fuelf: { date: dAt(20, 5), km: 118500 }, belt: { date: dAt(26, 10), km: 112000 }, battery: { date: dAt(13, 1), km: null }, chain: { date: dAt(26, 10), km: 112000 } };
  const rem = S.reminders.find(r => r.id === 'osago'); if (rem) rem.date = addMonths(dAt(5, 9), 12);
  S.onboarded = true; save(); render(); toast('Загружен пример за год ✨');
}

/* ================= События ================= */
const ACTIONS = {
  tab: (v) => go(v),
  settings: () => openSettings(),
  mileage: () => openMileage(),
  cloud: () => { if (window.BibikaSync) window.BibikaSync.open(); else toast('Облако не загрузилось — проверь интернет'); },
  demo: () => { if (!S.entries.length || confirm('Заменить текущие записи примером?')) loadDemo(); },
  quick: (v) => openEntryForm({ cat: v }),
  entry: (v) => openEntry(v),
  task: (v) => openTask(v),
  maint: () => openMaint(),
  forecast: () => openForecast(),
  reminders: () => openReminders(),
  article: (v) => openArticle(v),
  specs: () => openSpecs(),
  trip: () => openTrip(),
  cat: (v) => openCategory(v),
  fuel: () => openFuel(),
  month: (v) => { const m = monthsSeries(S.entries, v + '-01').find(x => x.key === v); if (m) openMonth(m); },
  reviews: () => { closeAllSheets(); UI.tab = 'log'; UI.logSeg = 'reviews'; render(); },
  logseg: (v) => { UI.logSeg = v; render(); },
  logcat: (v) => { UI.logCat = v; render(); },
  period: (v) => { UI.period = v; render(); },
  tiptag: (v) => { UI.tipTag = v; render(); },
  export: () => exportCSV()
};
document.addEventListener('click', (ev) => {
  const el = ev.target.closest('[data-act]'); if (!el || !el.dataset.act) return;
  const [a, ...rest] = el.dataset.act.split(':'); const fn = ACTIONS[a];
  if (fn) { ev.preventDefault(); fn(rest.join(':'), el); }
});
document.addEventListener('input', (ev) => {
  if (ev.target.dataset.bind === 'logQ') {
    UI.logQ = ev.target.value; const r = $('#log-results'); if (r) r.innerHTML = logResults(filteredLog());
  }
});
$$('#tabbar [data-tab]').forEach(b => b.addEventListener('click', () => { haptic(); go(b.dataset.tab); }));
$('#addBtn').addEventListener('click', () => { haptic(); openEntryForm({ cat: 'fuel' }); });
$$('[data-icon]').forEach(s => s.innerHTML = ic(s.dataset.icon));
let rt; window.addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { if (Math.abs($('#app').clientWidth - lastW) > 20) render(); }, 200); });

/* ================= Старт ================= */
load();
render();
if (!S.onboarded) setTimeout(openWelcome, 400);
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
window.__bibika = {
  S: () => S, loadDemo, render, save, toast, openSheet, closeAllSheets, ic, esc, fmtDate, todayISO, plural, $,
  replace(next) { S = Object.assign(defaultState(), next); S.car = Object.assign(defaultState().car, S.car); S.onboarded = true; },
  localKey: STORE_KEY
};
window.dispatchEvent(new Event('bibika:ready'));
})();
