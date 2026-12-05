(function () {
const U = id => 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&w=1400&q=70';
const IM = {
  sky: U('photo-1436491865332-7a61a109cc05'), landing: U('photo-1540962351504-03099e0a754b'),
  wing: U('photo-1464037866556-6812c9d1c72e'), eng1: U('photo-1649886535045-246644def7d4'),
  eng2: U('photo-1744874513109-f68c8e8e8368'), eng3: U('photo-1653937269765-1d848aad3cf3'),
  safety: U('photo-1485310818226-f01c4269687f'), team: U('photo-1764547167443-4419a18e2063'),
  wheel: U('photo-1518276455915-d0dbe7b2e493'), hangar2: U('photo-1737059210461-3e5262d606e6'),
  hangar3: U('photo-1737059217476-d2b021dde621'), tarmac: U('photo-1632099060431-85c610c202df'),
  golden: U('photo-1566212775038-532d06eda485'), engine4: U('photo-1732639839250-df3b47eb27ea'),
  jet: U('photo-1737059217479-1f3ee86b5708')
};
const TYPES = { video: { icon: 'videocam', label: 'Video' }, pdf: { icon: 'picture_as_pdf', label: 'PDF' }, slides: { icon: 'slideshow', label: 'Slides' }, quiz: { icon: 'quiz', label: 'Knowledge check' } };
const CATS = [
  { id: 'fleet', name: 'Our Fleet', img: IM.landing },
  { id: 'basics', name: 'Aircraft Basics', img: IM.eng1 },
  { id: 'safety', name: 'Safety & Environment', img: IM.safety },
  { id: 'career', name: 'Career Pathway', img: IM.team }
];
const C = (id, code, title, cat, type, ata, mins, level, img, desc) => ({ id, code, title, cat, type, ata, mins, level, img, desc });
const COURSES = [
  C('hyd', 'A320 29', 'Hydraulic System Over Servicing Prevention', 'basics', 'video', 29, 45, 'Required', IM.eng2, 'Over servicing hydraulic reservoirs causes fluid venting, contamination and costly delays. Learn why it happens, how to read the quantity indication correctly, and the servicing procedure that prevents it.'),
  C('ctt', 'A321 28', 'Center Tank to Left Tank Transfer', 'fleet', 'video', 28, 20, 'Intermediate', IM.wing),
  C('nav', 'A321 34', 'Nav Database Load Procedure', 'fleet', 'slides', 34, 25, 'Intermediate', IM.golden),
  C('idg', 'A320 24', 'IDG Servicing', 'basics', 'pdf', 24, 30, 'Required', IM.jet),
  C('ref', 'A330 28', 'Automatic Refueling', 'fleet', 'video', 28, 18, 'Foundational', IM.tarmac),
  C('smp', 'A330 29', 'Hydraulic Fluid Sampling', 'basics', 'video', 29, 22, 'Intermediate', IM.engine4),
  C('tire', 'B737 32', 'Main Landing Gear Wheel & Tire Change', 'fleet', 'video', 32, 40, 'Intermediate', IM.wheel),
  C('runup', 'B757 71', 'Engine Run-Up Safety', 'safety', 'slides', 71, 35, 'Required', IM.jet),
  C('fuel', 'ALL 12', 'Ground Servicing: Fueling Safety', 'safety', 'pdf', 12, 15, 'Foundational', IM.safety),
  C('fod', 'ALL 05', 'Foreign Object Debris (FOD) Awareness', 'safety', 'video', 5, 12, 'Required', IM.safety),
  C('door', 'B767 52', 'Cargo Door Rigging', 'fleet', 'pdf', 52, 28, 'Advanced', IM.hangar3),
  C('fire', 'A350 26', 'Fire Detection Loop Testing', 'fleet', 'video', 26, 26, 'Intermediate', IM.hangar2),
  C('start', 'ALL 80', 'Air Turbine Starter Servicing', 'basics', 'pdf', 80, 20, 'Foundational', IM.eng3),
  C('lead', 'CAREER', 'Technician to Lead Technician Pathway', 'career', 'slides', 0, 30, 'Career', IM.team),
  C('insp', 'CAREER', 'Becoming an Inspector (RII)', 'career', 'video', 0, 25, 'Career', IM.hangar2)
];
const HYD_MODS = [
  { title: 'Module 1 · Why over servicing happens', lessons: [
    { id: 'hyd-1', type: 'video', title: 'Event review: reservoir over servicing', dur: 262, img: IM.eng2 },
    { id: 'hyd-2', type: 'pdf', title: 'A320 hydraulic system description' }] },
  { title: 'Module 2 · Correct servicing procedure', lessons: [
    { id: 'hyd-3', type: 'slides', title: 'Reading the reservoir quantity indication' },
    { id: 'hyd-4', type: 'video', title: 'Hands-on: servicing the reservoir', dur: 318, img: IM.eng3 },
    { id: 'hyd-5', type: 'pdf', title: 'Task card: hydraulic reservoir servicing' }] },
  { title: 'Module 3 · Assessment', lessons: [
    { id: 'hyd-6', type: 'slides', title: 'Common errors and how to catch them' },
    { id: 'hyd-7', type: 'quiz', title: 'Knowledge check' }] }
];
const CONTENT = {
  'hyd-2': { pages: [
    { h: '1. System overview', paras: ['The A320 uses three independent hydraulic systems — Green, Blue and Yellow — each with its own reservoir. Normal operating pressure is 3000 psi.', 'Reservoirs are pressurized from engine bleed air to prevent pump cavitation. Fluid quantity is shown on the ECAM HYD page and on the reservoir quantity indicators.'] },
    { h: '2. Why quantity readings change', paras: ['Reservoir level varies with system condition. When accumulators are charged or actuators are extended, fluid leaves the reservoir and the indicated level drops.', 'Servicing to the "full" mark in that condition leaves excess fluid in the system. When pressure is released, the fluid returns and the reservoir overfills.'], warn: 'Only check or service reservoir quantity with the system in the configuration specified by the AMM. Servicing a pressurized system is the leading cause of over servicing.', warnLabel: 'CAUTION' },
    { h: '3. Consequences of over servicing', paras: ['Excess fluid can be expelled through the reservoir relief valve, contaminating the bay and creating a slip and environmental hazard.'], steps: [{ n: 'a', t: 'Fluid venting and spills at the service panel' }, { n: 'b', t: 'False quantity indications on ECAM' }, { n: 'c', t: 'Additional cleanup, inspection and aircraft delay' }] }
  ] },
  'hyd-3': { slides: [
    { title: 'Reading the reservoir quantity indication', bullets: ['Three systems: Green, Blue, Yellow', 'Indications: ECAM HYD page + reservoir gauge', 'Readings depend on system configuration'], img: IM.eng2 },
    { title: 'Set the correct configuration first', bullets: ['System depressurized per AMM', 'Accumulators at pre-charge pressure', 'Flight controls and gear in neutral position'], img: IM.eng3 },
    { title: 'Read against the correct band', bullets: ['Use the gauge band for the current configuration', 'Do not service to the top of the band by eye', 'Cross-check with the ECAM indication'], img: IM.jet },
    { title: 'When in doubt — stop', bullets: ['Unclear reading? Do not add fluid', 'Re-check configuration', 'Contact Maintenance Control'], img: IM.safety }
  ] },
  'hyd-6': { slides: [
    { title: 'Common errors and how to catch them', bullets: ['Most over-servicing events share the same three causes', 'Each one has a simple check'], img: IM.eng1 },
    { title: 'Error 1: Servicing a pressurized system', bullets: ['Check the pressure gauges read zero', 'Confirm the electric pump is off and tagged'], img: IM.eng3 },
    { title: 'Error 2: Wrong gauge band', bullets: ['Match the band to the current configuration', 'Ask a second technician to verify'], img: IM.jet },
    { title: 'Error 3: Skipping the record', bullets: ['Log quantity added on the task card', 'Repeated top-ups can point to a leak'], img: IM.eng2 }
  ] },
  'hyd-7': { qs: [
    { q: 'What is the most common cause of hydraulic over servicing?', opts: ['Using the wrong color of fluid', 'Servicing with the system pressurized or accumulators charged', 'Servicing during night shift'], a: 1 },
    { q: 'Before checking reservoir quantity, the system should be:', opts: ['Configured as specified by the AMM, typically depressurized', 'Pressurized by the engine-driven pump', 'Heated to operating temperature'], a: 0 },
    { q: 'If you find a reservoir over serviced, you should:', opts: ['Leave it — excess fluid is harmless', 'Run the electric pump to settle it', 'Drain to the correct level per the AMM and record it'], a: 2 },
    { q: 'Repeated top-ups of the same system may indicate:', opts: ['A leak that needs troubleshooting', 'Normal fluid consumption', 'A faulty ECAM display only'], a: 0 }
  ] }
};
const CAPTIONS = ['Before servicing, confirm the system configuration.', 'Check the pressure gauge reads zero.', 'Read the quantity against the correct band.', 'Record the amount of fluid added.'];
const fmt = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };

function modsOf(c) {
  if (c.id === 'hyd') return HYD_MODS;
  const t1 = c.type === 'quiz' ? 'video' : c.type;
  const t2 = t1 === 'pdf' ? 'video' : 'pdf';
  return [
    { title: 'Module 1 · Overview', lessons: [
      { id: c.id + '-1', type: t1, title: 'Introduction: ' + c.title, dur: 214, img: c.img },
      { id: c.id + '-2', type: t2, title: c.ata ? 'AMM reference summary — ATA ' + c.ata : 'Reference guide', dur: 188, img: c.img }] },
    { title: 'Module 2 · Procedure & assessment', lessons: [
      { id: c.id + '-3', type: 'slides', title: 'Step-by-step walkthrough' },
      { id: c.id + '-4', type: 'quiz', title: 'Knowledge check' }] }
  ];
}
const flat = c => modsOf(c).flatMap(m => m.lessons);
function contentOf(c, l) {
  if (CONTENT[l.id]) return CONTENT[l.id];
  if (l.type === 'pdf') return { pages: [
    { h: '1. Purpose and scope', paras: ['This document supports the ' + c.title + ' course and summarizes the reference material used on the hangar floor.', 'It is a training aid only. Always perform maintenance using the current revision of the Aircraft Maintenance Manual (AMM) and applicable task cards.'] },
    { h: '2. Warnings and cautions', paras: ['Review all warnings and cautions in the AMM task before starting work. Brief your team on the job scope and hazards.'], warn: 'Make sure the aircraft is correctly configured and all safety devices are installed before you start this task. Failure to do so can cause injury to persons and damage to equipment.', warnLabel: 'WARNING' },
    { h: '3. Procedure summary', paras: ['Complete each step in sequence and record measured values on the task card.'], steps: [{ n: '1', t: 'Confirm AMM revision, effectivity and task card.' }, { n: '2', t: 'Install safety tags and verify aircraft configuration.' }, { n: '3', t: 'Perform the task as written; stop on any discrepancy.' }, { n: '4', t: 'Perform the operational test and restore configuration.' }, { n: '5', t: 'Complete documentation and sign-off.' }] }
  ] };
  if (l.type === 'slides') return { slides: [
    { title: c.title, bullets: [c.code + ' · ' + (c.ata ? 'ATA ' + c.ata : 'Career development'), 'Step-by-step walkthrough', 'About ' + c.mins + ' minutes'], img: c.img },
    { title: 'Before you begin', bullets: ['Confirm current AMM revision and effectivity', 'Review task cards and engineering orders', 'Gather tooling and PPE'], img: IM.eng3 },
    { title: 'Safety first', bullets: ['Install safety tags and lockouts', 'Verify aircraft configuration', 'Establish a clear work area'], img: IM.safety },
    { title: 'Perform the task', bullets: ['Follow each step in sequence', 'Record measured values', 'Stop and escalate on any discrepancy'], img: IM.eng1 },
    { title: 'Close out', bullets: ['Perform operational test', 'Remove tags and restore configuration', 'Complete logbook entry and sign-off'], img: IM.jet }
  ] };
  if (l.type === 'quiz') return { qs: [
    { q: 'Before starting this task, what must you confirm?', opts: ['A verbal OK from a coworker', 'The current AMM revision and task card', 'Notes from the previous shift only'], a: 1 },
    { q: 'If a step cannot be completed as written, you should:', opts: ['Stop, document it, and contact Maintenance Control', 'Use a workaround that achieves the same result', 'Skip it and continue'], a: 0 },
    { q: 'Who may sign off the completed task?', opts: ['Any team member present', 'The flight crew', 'A certificated technician authorized for the task'], a: 2 }
  ] };
  return {};
}

const KEY = 'tou-state';
const DEF = { user: null, done: { 'hyd-1': 1, 'hyd-2': 1, 'hyd-3': 1, 'hyd-4': 1, 'hyd-5': 1, 'idg-1': 1, 'fod-1': 1 }, bookmarks: { hyd: 1 } };
function state() { try { return Object.assign({}, DEF, JSON.parse(localStorage.getItem(KEY) || '{}')); } catch (e) { return Object.assign({}, DEF); } }
function save(p) { const s = Object.assign(state(), p); try { localStorage.setItem(KEY, JSON.stringify(s)); } catch (e) {} return s; }
function url(page, params) {
  const q = params ? Object.keys(params).filter(k => params[k] != null && params[k] !== '').map(k => k + '=' + encodeURIComponent(params[k])).join('&') : '';
  return page + '.dc.html' + (q ? '?' + q : '');
}
function go(page, params) { location.href = url(page, params); }
function param(k) { return new URLSearchParams(location.search).get(k); }
function course(id) { return COURSES.find(c => c.id === id) || COURSES[0]; }
function pct(c, done) { done = done || state().done; const f = flat(c); return Math.round(100 * f.filter(l => done[l.id]).length / f.length); }
function requireUser() { if (!state().user) { location.replace('Login.dc.html'); return false; } return true; }
const AVATAR = 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&h=200&q=80';
function user() { const u = Object.assign({ email: 'fergal@delta.com' }, state().user || {}, { first: 'Fergal', last: '' }); return Object.assign({}, u, { avatar: AVATAR, full: (u.first + ' ' + u.last).trim(), initials: (u.first[0] + (u.last ? u.last[0] : '')).toUpperCase() }); }
function inProgress() { const d = state().done; return COURSES.filter(x => { const p = pct(x, d); return p > 0 && p < 100; }); }
function toggleBookmark(id) { const b = Object.assign({}, state().bookmarks); b[id] = !b[id]; save({ bookmarks: b }); }
function card(x, extra) {
  const st = state(), p = pct(x, st.done), n = flat(x).length;
  return Object.assign({ id: x.id, code: x.code, title: x.title, img: x.img, typeIcon: TYPES[x.type].icon, typeLabel: TYPES[x.type].label,
    meta: n + ' lessons · ' + x.mins + ' min · ' + x.level, barW: p + '%', pct: p, completed: p === 100,
    bmFill: st.bookmarks[x.id] ? 1 : 0, href: url('Course', { id: x.id }), onClick: () => go('Course', { id: x.id }),
    toggleBm: e => { e.stopPropagation(); toggleBookmark(x.id); } }, extra || {});
}
const DUE = { fod: 4, hyd: 13, idg: 20, runup: 32 };
function dueInfo(id) {
  const d = DUE[id]; if (d == null) return null;
  const dt = new Date(Date.now() + d * 864e5);
  return { days: d, urgent: d <= 7, mon: dt.toLocaleDateString('en-US', { month: 'short' }).toUpperCase(), day: dt.getDate(),
    label: d <= 7 ? 'Due in ' + d + ' days' : 'Due ' + dt.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }) };
}
const BULLETINS = [
  { tag: 'SAFETY', date: 'SEP 30', title: 'FOD walk results from ATL Hangar 3 — what we found and what changes' },
  { tag: 'FLEET', date: 'SEP 27', title: 'A321neo borescope task cards updated to Rev 14' },
  { tag: 'CAREER', date: 'SEP 24', title: 'Inspector (RII) applications are open through Oct 31' }
];
function outcomes(c) {
  if (c.id === 'hyd') return ['Explain why reservoir level changes with system configuration', 'Read the quantity indication against the correct band', 'Service and record fluid quantity per the AMM', 'Recognize and correct an over-serviced reservoir'];
  return ['Locate and apply the correct AMM task for this procedure', 'Identify the safety precautions before starting work', 'Perform the procedure step by step', 'Document and sign off the completed task'];
}
function greeting() { const h = new Date().getHours(); return h < 12 ? 'Good morning' : h < 18 ? 'Good afternoon' : 'Good evening'; }
const AREA_ICONS = { fleet: 'flight', basics: 'build', safety: 'health_and_safety', career: 'trending_up' };
window.TOU = { IM, TYPES, CATS, COURSES, CONTENT, CAPTIONS, fmt, modsOf, flat, contentOf, state, save, url, go, param, course, pct, requireUser, user, inProgress, card, toggleBookmark, DUE, dueInfo, BULLETINS, outcomes, greeting, AREA_ICONS, ROLE: 'A&P Technician · ATL' };
})();
