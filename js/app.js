import { RECEPTI } from './recepti.js';
import { SESTAVINE, PREDALI, OSNOVA, POGOSTO } from './sestavine.js';
import { S, save, slike, prenos } from './shramba.js';
import * as AI from './ai.js';

const $ = (s, e = document) => e.querySelector(s), app = $('#app'), okno = $('#list');
const esc = t => String(t ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);
const url = u => /^(https:\/\/|data:image\/|blob:|img\/)/.test(u || '') ? esc(u) : '';
const IK = {
  knjiga: '<path d="M12 6c-2-1.6-5-2-8-2v14c3 0 6 .4 8 2 2-1.6 5-2 8-2V4c-3 0-6 .4-8 2zM12 6v14"/>', dom: '<path d="M6 3h12a1 1 0 0 1 1 1v17H5V4a1 1 0 0 1 1-1zM5 10h14M9 6v1.5M9 13v3"/>',
  kapa: '<path d="M7 14.5A4.5 4.5 0 1 1 8 6a4.5 4.5 0 0 1 8 0 4.5 4.5 0 1 1 1 8.5V20H7zM7 17h10"/>', kos: '<path d="M4 9h16l-1.6 10.5H5.600zM8 9l3-5M16 9l-3-5"/>', srce: '<path d="M12 20s-8-4.8-8-10.5A4.4 4.4 0 0 1 12 7a4.4 4.4 0 0 1 8 2.5C20 15.2 12 20 12 20z"/>',
  nazaj: '<path d="M15 5l-7 7 7 7"/>', naprej: '<path d="M9 5l7 7-7 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', da: '<path d="M5 12.5l4.5 4.5L19 7.5"/>', ura: '<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>', plus: '<path d="M12 5v14M5 12h14"/>', minus: '<path d="M5 12h14"/>',
  isci: '<circle cx="11" cy="11" r="6.5"/><path d="M16 16l4.5 4.5"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.5 11.5a6.5 6.5 0 0 0 13 0M12 18v3"/>', foto: '<path d="M4 8h3.5L9 5.5h6L16.5 8H20v11H4z"/><circle cx="12" cy="13" r="3.3"/>', zob: '<circle cx="12" cy="12" r="3"/><path d="M12 3v3M12 18v3M3 12h3M18 12h3M5.6 5.600l2.1 2.100M16.3 16.300l2.1 2.100M18.4 5.600l-2.1 2.100M7.7 16.300l-2.1 2.1"/>',
  zvok: '<path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5zM15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/>', luc: '<path d="M9 17.5h6M10 20.5h4M8.5 14.5a5.8 5.8 0 1 1 7 0V17h-7z"/>', menj: '<path d="M4 9h14l-3.5-3.5M20 15H6l3.5 3.5"/>', zvezda: '<path d="M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9-5.2-2.8-5.2 2.8 1-5.900L3.5 9.700l5.9-.8z"/>',
  kdo: '<circle cx="9" cy="8.5" r="3.5"/><path d="M3 19.5c0-3.5 2.7-5.5 6-5.5s6 2 6 5.5M16 5.300a3.5 3.5 0 0 1 0 6.400M17.5 14.300c2.2.7 3.5 2.5 3.5 5.2"/>', tez: '<path d="M5 19v-4M12 19V10M19 19V5"/>', smet: '<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>', deli: '<path d="M12 15V4M8 7.5L12 3.5l4 4M6 12v8h12v-8"/>', zvon: '<path d="M6 16.5V11a6 6 0 0 1 12 0v5.5l1.5 2h-15zM10.5 21h3"/>', vpr: '<path d="M4 5h16v11H11l-4.5 4v-4H4z"/>',
};
const ik = n => `<svg class="i" viewBox="0 0 24 24" aria-hidden="true">${IK[n]}</svg>`;
const ren = t => t.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '');
const TEZ = ['', 'Lahko', 'Srednje', 'Zapleteno'];
if (!S.doma) S.doma = [...OSNOVA];
let foto = {}; // lastne fotografije

/* ---------- tipkovnica ---------- */
// Ko je odprta, se meni in spodnji gumbi umaknejo, polje pa pride v vidni del zaslona.
const polje = () => { const e = document.activeElement; return e?.matches?.('textarea,input:not([type=file])') ? e : null; };
const visina = () => visualViewport?.height || innerHeight; let polna = visina(), sirina = innerWidth, tk;
const pokazi = () => { const e = polje(); e?.scrollIntoView({ block: e.id === 'isk' ? 'start' : 'center' }); };
function tipkovnica() {
  if (innerWidth !== sirina) { sirina = innerWidth; polna = visina(); } polna = Math.max(polna, visina());
  const on = !!polje() && visina() < polna * .78, bil = document.body.classList.contains('tipka');
  if (on !== bil) document.body.classList.toggle('tipka', on); if (on) requestAnimationFrame(pokazi);
}
(window.visualViewport || window).addEventListener('resize', tipkovnica);
document.addEventListener('focusin', () => { clearTimeout(tk); tipkovnica(); });
// Zamik, da se gumb pod prstom ne premakne, preden se dotik konča
document.addEventListener('focusout', () => { clearTimeout(tk); tk = setTimeout(tipkovnica, 250); });
document.addEventListener('pointerdown', e => { if (e.target.closest('.pos')) e.preventDefault(); });

/* ---------- količine ---------- */
const ENOTE = {};
for (const v of ['žlica žlici žlice žlic žlice', 'žlička žlički žličke žličk žličke', 'strok stroka stroki strokov stroka', 'list lista listi listov lista', 'kos kosa kosi kosov kosa', 'rezina rezini rezine rezin rezine', 'vejica vejici vejice vejic vejice', 'vrečka vrečki vrečke vrečk vrečke', 'glava glavi glave glav glave', 'glavica glavici glavice glavic glavice', 'steblo stebli stebla stebel stebla', 'ščepec ščepca ščepci ščepcev ščepca', 'pest pesti pesti pesti pesti', 'listič lističa lističi lističev lističa', 'zavitek zavitka zavitki zavitkov zavitka']) { const o = v.split(' '); o.forEach(x => ENOTE[x] = o); ENOTE[o[0]] = o; }
ENOTE.liste = ENOTE.list; ENOTE.stroke = ENOTE.strok;
function kol(a, f = 1) {
  if (!a.q) return a.e || 'po okusu';
  let q = a.q * f, t;
  if (/^(g|ml)$/.test(a.e)) q = q > 20 ? Math.round(q / 5) * 5 : Math.round(q); else if (/^(kg|l|dl|cm)$/.test(a.e)) q = Math.round(q * 10) / 10 || .1; else if (/^(ščep|kos|list|glav)/.test(a.e) && q > 2) q = Math.round(q); else if (/^(ščep|list)/.test(a.e)) q = Math.max(1, Math.round(q)); else q = Math.max(.25, Math.round(q * 4) / 4);
  const c = Math.floor(q), d = q - c, z = { .25: '¼', .5: '½', .75: '¾' }[d];
  t = z && !/^(kg|l|dl|cm|g|ml)$/.test(a.e) ? (c || '') + z : String(q).replace('.', ',');
  const o = ENOTE[a.e], e = o ? (d ? o[4] : [null, o[0], o[1], o[2], o[2]][c % 100 > 4 ? 9 : c % 100] || o[3]) : a.e;
  return (t + ' ' + e).trim();
}
const recept = id => RECEPTI.find(r => r.id === id) || S.moji.find(r => r.id === id);
const baza = id => id.split('.')[0];
const por = r => S.por[r.id] || r.por, fak = r => por(r) / r.por;
// 1 = imam (privzeto), 's2' = nimam in uporabim tretji nadomestek, 0 = nimam in nadomestka ni
const stanje = (r, a) => { const v = S.imam[r.id]?.[a.id]; return v === undefined || v === null || v === 1 ? 1 : a.sub.length ? (typeof v === 'string' && a.sub[+v.slice(1)] ? v : 's0') : 0; };
const zam = (r, a) => { const v = stanje(r, a); return typeof v === 'string' ? a.sub[+v.slice(1)] : ''; };
const manjka = r => r.ses.filter(a => !['sol', 'poper'].includes(baza(a.id)) && !S.doma.includes(baza(a.id)) && !(r.ai && S.doma.some(d => ren(SESTAVINE[d]?.[0] || '') === ren(a.ime)))).filter((a, i, l) => l.findIndex(b => baza(b.id) === baza(a.id)) === i);
const vsi = () => [...S.moji, ...RECEPTI];
const casT = m => m < 60 ? m + ' min' : (Math.floor(m / 60) + ' h ' + (m % 60 ? m % 60 + ' min' : '')).trim();
const sl = (r, mala) => foto[r.id] || (r.ai ? r.slike?.[r.izbrana || 0]?.u : `img/${r.id}${mala ? '-s' : ''}.webp`);
const img = (r, mala, lazy = true) => url(sl(r, mala)) ? `<img src="${url(sl(r, mala))}" alt="${esc(r.ime)}" ${lazy ? 'loading="lazy"' : ''} decoding="async" data-slika>` : `<span class="brez">${ik('kapa')}</span>`;
document.addEventListener('error', e => { if (e.target.dataset?.slika !== undefined) { const s = document.createElement('span'); s.className = 'brez'; s.innerHTML = ik('kapa'); e.target.replaceWith(s); } }, true);

let tt; function toast(t) { const e = $('#toast'); e.textContent = t; e.classList.add('on'); clearTimeout(tt); tt = setTimeout(() => e.classList.remove('on'), 3200); }
function odpri(h) { okno.innerHTML = `<div class="okno">${h}</div>`; if (!okno.open) okno.showModal(); }
okno.addEventListener('click', e => { if (e.target === okno) okno.close(); });

/* ---------- pogledi ---------- */
const krožniki = () => {
  const h = new Date().getHours();
  const L = h < 11 ? ['palacinke', 'jajca', 'snite', 'smuti', 'prazenec'] : h < 16 ? ['makaroni', 'smetanov', 'ameriske', 'palacinke', 'kolac'] : ['makaroni', 'tiramisu', 'alfredo', 'burger', 'rebrca'];
  const d = Math.floor(Date.now() / 864e5), ost = RECEPTI.filter(r => !L.includes(r.id)); return [...L.map(recept), ost[d * 7 % ost.length], ost[(d * 7 + 11) % ost.length]];
};
const pozdrav = () => { const h = new Date().getHours(); return h < 10 ? 'Dobro jutro' : h < 18 ? 'Dober dan' : 'Dober večer'; };
// Filtri se seštevajo: »danes nekaj zapletenega« + »sladko«
const TEZAV = [[0, 'Vse'], [1, 'Lahko'], [2, 'Srednje'], [3, 'Zapleteno']];
const FIL = [['sladko', 'Sladko'], ['slano', 'Slano'], ['hitro', 'Do 30 minut'], ['meso', 'Z mesom'], ['testenine', 'Testenine'], ['predjed', 'Juhe in priloge'], ['otroci', 'Za otroke'], ['praznik', 'Za goste'], ['brezmesa', 'Brez mesa'], ['brezpecice', 'Brez pečice'], ['fav', 'Priljubljene'], ['moji', 'Iz AI']];
const PAR = { sladko: 'slano', slano: 'sladko', meso: 'brezmesa', brezmesa: 'meso' };
let tezF = 0, filF = new Set(), isk = '', trakPoz = 0;
const imaMeso = r => r.ses.some(a => SESTAVINE[baza(a.id)]?.[1] === 'M' || (r.ai && /piščan|govej|svinj|mleto|slanin|šunk|klobas|ribj|losos|puran/i.test(a.ime)));
const POGOJ = { sladko: r => r.vrsta === 'sladko', slano: r => r.vrsta !== 'sladko', hitro: r => r.cas <= 30 && !r.cakanje, meso: imaMeso, brezmesa: r => !imaMeso(r), predjed: r => r.vrsta === 'predjed', testenine: r => /makaron|testenin|špaget|lazanj|njok|rezanc|carbonara/i.test(r.ime), brezpecice: r => !/pečic|°C\. Peci|Peci na \d{3}/i.test(r.koraki.map(k => k.t).join(' ')), fav: r => S.fav.includes(r.id), moji: r => r.ai };
const filtriraj = () => vsi().filter(r => (!tezF || r.tez === tezF) && [...filF].every(f => (POGOJ[f] || (x => x.oznake?.includes(f)))(r)));
function zadetki(q, L = vsi()) {
  const w = ren(q).split(/[^a-z0-9]+/).filter(x => x.length > 2 && !['nekaj', 'kaj', 'bi', 'rad', 'jedel', 'hocem', 'imam', 'brez', 'zelim', 'recept', 'naredi', 'hitro', 'hitrega', 'lahko', 'mogoce', 'danes', 'samo', 'nekaj', 'dobrega'].includes(x));
  if (!w.length) return [];
  return L.map(r => { const i = ren(r.ime), s = ren(r.ses.map(a => a.ime).join(' ')), o = ren(r.opis + ' ' + r.vrsta); let t = 0; for (const x of w) { const k = x.startsWith('piscan') ? 'piscan' : x.startsWith('cesn') ? 'ces' : x.startsWith('jajc') ? 'jaj' : x.length > 5 ? x.slice(0, -2) : x.length > 4 ? x.slice(0, -1) : x; if (i.includes(k)) t += 5; else if (s.includes(k)) t += 2; else if (o.includes(k)) t += 1; } return { r, t }; }).filter(a => a.t).sort((a, b) => b.t - a.t);
}
const jed = (r, pod, izDoma) => `<button class="jed" data-a="odpri" ${izDoma ? 'data-doma' : ''} data-id="${r.id}"><div class="s">${img(r, true)}${S.fav.includes(r.id) ? `<span class="sr">${ik('srce')}</span>` : ''}</div><h3>${esc(r.ime)}</h3>${pod || `<p>${casT(r.cas)}${r.cakanje ? ', nato ' + esc(r.cakanje) : ''}</p>`}</button>`;
const steviloJedi = n => n + (n % 100 === 1 ? ' jed' : n % 100 === 2 || n % 100 === 3 || n % 100 === 4 ? ' jedi' : ' jedi');
const filtri = () => `<h2 class="fh">Danes bi nekaj</h2><div class="preklop tez" role="group" aria-label="Težavnost">${TEZAV.map(([n, t]) => `<button data-a="tez" data-n="${n}" aria-pressed="${n === tezF}">${t}</button>`).join('')}</div><div class="cipi" role="group" aria-label="Kakšna jed">${FIL.map(([k, t]) => `<button class="c" data-a="fil" data-id="${k}" aria-pressed="${filF.has(k)}">${t}</button>`).join('')}</div>`;
function seznam() {
  const L = isk.trim() ? zadetki(isk).map(a => a.r) : filtriraj();
  const ai = isk.trim() ? `<div class="pas"><h2>${L.length ? 'Ni pravo?' : 'Tega še ni med recepti'}</h2><button class="g moder" data-a="vprasaj">${ik('kapa')}AI naj poišče: ${esc(isk.trim().slice(0, 40))}</button></div>` : '';
  if (!L.length && !ai) return `<div class="prazno"><p>${filF.has('fav') && !S.fav.length ? 'Pri receptu se dotakni srčka in shranil se bo sem.' : filF.has('moji') && !S.moji.length ? 'Tukaj se zbirajo recepti, ki ti jih najde AI.' : 'Takšne jedi ni med recepti.'}</p>${AI.imaAI() && !filF.has('fav') && !filF.has('moji') ? `<button class="g moder" data-a="aiFilter">${ik('kapa')}AI naj jo poišče</button>` : ''}<button class="g" data-a="pocistiF">Pokaži vse jedi</button></div>`;
  const vrh = ai ? '' : `<div class="stev"><span>${steviloJedi(L.length)}</span><button class="g mali glavni" data-a="zreb">${ik('menj')}Izberi ti</button></div>`;
  return `${vrh}<div class="mreza">${L.map(r => jed(r)).join('')}</div>${ai}`;
}
function domov() {
  const K = krožniki();
  app.innerHTML = `<header class="uvod prt"><div class="glava pad"><h1>${pozdrav()}, ${esc(S.ime)}.<br>Kaj bo danes?</h1><a class="krog" href="#/nastavitve" aria-label="Nastavitve">${ik('zob')}</a></div>
  <div class="trak" aria-label="Predlogi za danes">${K.map(r => `<button data-a="odpri" data-id="${r.id}" aria-label="${esc(r.ime)}"><div class="kroznik">${img(r, false, false)}</div></button>`).join('')}</div>
  <div class="pod pad"><h2></h2><p></p><div class="pik">${K.map(() => '<i></i>').join('')}</div></div></header>
  <div class="pad"><label class="isk">${ik('isci')}<span class="skrit">Išči recept</span><input id="isk" type="search" enterkeyhint="search" autocomplete="off" placeholder="Išči jed" value="${esc(isk)}"></label>${Rec ? `<button class="g glavni sirok" style="margin-top:12px" data-a="povej">${ik('mic')}Povej, kaj bi jedel</button>` : `<a class="g glavni sirok" style="margin-top:12px" href="#/ai">${ik('kapa')}AI naj predlaga</a>`}</div>
  ${namesti()}
  <div id="filt">${filtri()}</div><div id="sez">${seznam()}</div>`;
  const t = $('.trak'), P = [...t.children], pik = [...app.querySelectorAll('.pik i')]; let bil = -1, caka = false;
  const mirno = matchMedia('(prefers-reduced-motion:reduce)').matches;
  const narisi = () => {
    caka = false; const sr = t.scrollLeft + t.clientWidth / 2; let n = 0, naj = 1e9;
    P.forEach((p, i) => { const d = (p.offsetLeft + p.offsetWidth / 2 - sr) / p.offsetWidth; if (Math.abs(d) < naj) { naj = Math.abs(d); n = i; } if (!mirno && Math.abs(d) < 2) p.firstElementChild.style.transform = `translateY(${Math.min(1.5, d * d) * 34}px) rotate(${d * 70}deg) scale(${1 - Math.min(1, Math.abs(d)) * .16})`; });
    if (n !== bil) { bil = n; const r = K[n]; $('.pod h2').textContent = r.ime; $('.pod p').textContent = r.opis; pik.forEach((x, i) => x.classList.toggle('on', i === n)); } trakPoz = t.scrollLeft;
  };
  t.scrollLeft = trakPoz; t.addEventListener('scroll', () => { if (!caka) { caka = true; requestAnimationFrame(narisi); } }, { passive: true }); narisi();
  $('#isk').addEventListener('input', e => { isk = e.target.value; $('#sez').innerHTML = seznam(); });
  $('#isk').addEventListener('keydown', e => { if (e.key === 'Enter') e.target.blur(); });
}

let domaP = 'zaloga', vseSes = false;
const ploscica = k => { const on = S.doma.includes(k); return `<button class="pl" data-a="zaloga" data-id="${k}" aria-pressed="${on}"><span class="k">${ik('da')}</span>${esc(SESTAVINE[k][0].replace(/ \(.*| v pločevinki| v rezinah| z dobro skorjo/g, ''))}</button>`; };
const gumbDoma = () => { const n = vsi().filter(r => manjka(r).length < 3).length; return `<button class="g glavni sirok" data-a="domaP" data-id="jedi">${n ? `Pokaži, kaj lahko skuham (${n})` : 'Pokaži, čemu sem najbližje'}</button>`; };
function doma() {
  if (domaP === 'jedi') {
    const L = vsi().map(r => ({ r, m: manjka(r) })).sort((a, b) => a.m.length - b.m.length || !!b.r.oznake?.includes('lahko') - !!a.r.oznake?.includes('lahko') || a.r.cas - b.r.cas);
    const pod = a => !a.m.length ? '<p class="da">Imaš vse</p>' : `<p class="ne">Manjka: ${esc(a.m.slice(0, 3).map(x => x.ime.toLowerCase()).join(', '))}${a.m.length > 3 ? ' in še ' + (a.m.length - 3) : ''}</p>`;
    app.innerHTML = `<header class="top"><h1>To lahko skuhaš</h1></header><div class="pad vrsta" style="margin-top:8px"><button class="g mali" data-a="domaP" data-id="zaloga">${ik('nazaj')}Spremeni, kaj imam</button>${AI.imaAI() ? `<button class="g mali moder" data-a="izZaloge">${ik('kapa')}AI naj predlaga</button>` : ''}</div><div class="mreza">${L.slice(0, 15).map(a => jed(a.r, pod(a), true)).join('')}</div>`; return;
  }
  app.innerHTML = `<header class="top"><h1>Kaj imaš doma?</h1><p>Dotakni se tega, kar imaš. Ostalo pusti.</p></header>
  <div class="pad">${Rec ? `<button class="g moder sirok" style="margin:10px 0 18px" data-a="povejDoma">${ik('mic')}Povej, kaj imaš</button>` : ''}
  ${vseSes ? Object.entries(PREDALI).map(([p, ime]) => `<h2 class="pn">${ime}</h2><div class="pls">${Object.entries(SESTAVINE).filter(([, v]) => v[1] === p).map(([k]) => ploscica(k)).join('')}</div>`).join('') : `<div class="pls">${[...new Set([...POGOSTO, ...S.doma.filter(k => SESTAVINE[k] && !['sol', 'poper', 'olje'].includes(k))])].map(ploscica).join('')}</div>`}
  <div style="display:grid;gap:10px;margin-top:22px"><button class="g sirok" data-a="vseSes">${vseSes ? 'Pokaži samo najpogostejše' : 'Pokaži še druge sestavine'}</button><button class="g sirok" data-a="pocisti">Začni znova</button></div></div>
  <div class="zac"><div id="gd">${gumbDoma()}</div></div><div style="height:80px"></div>`;
}
// Kar pove na glas, spremenimo v kljukice. »Nimam mleka« kljukico odstrani.
const VZDEVKI = { sir: 'cedar', meso: 'mleto', mlet: 'mleto', piscan: 'prsi', testenin: 'spageti', makaron: 'spageti', cesn: 'cesen', popr: 'poper', jajc: 'jajca', jajec: 'jajca', smetan: 'smetana', toast: 'kruh', salam: 'sunka', jogurt: 'jogurt', paradiznik: 'paradiznik', cokolad: 'cokolada', mok: 'moka', riz: 'riz', papri: 'paprika', olj: 'olje', kis: 'kis', slanin: 'slanina', gob: 'gobe', jabol: 'jabolka', koruz: 'koruza', orehe: 'orehi', orehi: 'orehi', skut: 'kremnisir' };
function razberi(t) {
  let da = true; const o = new Map();
  for (const w of ren(t).split(/[^a-z]+/).filter(Boolean)) {
    if (/^(nimam|nimamo|brez|zmanjkalo|ni)$/.test(w)) { da = false; continue; } if (/^(imam|imamo|je|ampak|pa)$/.test(w)) { da = w === 'pa' ? da : true; continue; } if (w.length < 3) continue;
    const v = Object.keys(VZDEVKI).filter(k => w.startsWith(k)).sort((a, b) => b.length - a.length)[0], st = w.length > 4 ? w.slice(0, -1) : w;
    const k = v && w.length - v.length < 5 ? VZDEVKI[v] : st.length > 2 && Object.keys(SESTAVINE).find(k => ren(SESTAVINE[k][0].split('(')[0]).split(/[^a-z]+/).some(x => x.length > 3 && x.startsWith(st)));
    if (k) o.set(k, da);
  }
  return o;
}

function vrstica(r, a) {
  const v = stanje(r, a), z = zam(r, a), ok = v === 1, brez = /^izpusti|^(brez|pol|v |za )[^:]*:/i.test(z), kupi = S.nakup.some(n => n.ime === a.ime && !n.ok);
  return `<li class="${ok ? 'ima' : 'nima'}"><button class="r" data-a="imam" data-id="${esc(a.id)}" aria-pressed="${ok}"><span class="k">${ik(ok ? 'da' : 'x')}</span><span class="im"><b>${esc(a.ime)}</b><small>${esc(kol(a, fak(r)))}</small></span><span class="nm">${ok ? 'Imam' : 'Nimam'}</span></button>
  ${ok ? '' : `<div class="nado"><p>${z ? `${brez ? '' : 'Vzemi raje: '}<b>${esc(z)}</b>` : a.nujno ? 'Brez tega jed ne uspe. Dodaj na nakup.' : 'Nič hudega, to lahko izpustiš.'}</p><div class="vrsta">${a.sub.length > 1 ? `<button class="g mali" data-a="drugo" data-id="${esc(a.id)}">${ik('menj')}Tudi tega nimam</button>` : ''}<button class="g mali" data-a="kupi" data-id="${esc(a.id)}" ${kupi ? 'disabled' : ''}>${ik(kupi ? 'da' : 'kos')}${kupi ? 'Na nakupu' : 'Kupil bom'}</button></div></div>`}</li>`;
}
function stroski(r) {
  const n = r.ses.filter(a => stanje(r, a) !== 1).length;
  return `<p class="pomo">${n ? 'Zamenjave so že zapisane v korakih.' : 'Dotakni se samo tistega, česar nimaš.'}</p>${n > 1 && AI.imaAI() ? `<button class="g sirok" style="margin-top:12px" data-a="prilagodi">${ik('kapa')}Naj AI naredi recept brez tega</button>` : ''}`;
}
const zvezde = r => `<div class="zvez" role="group" aria-label="Ocena">${[1, 2, 3, 4, 5].map(n => `<button data-a="oceni" data-n="${n}" aria-label="${n} od 5" class="${n <= (S.ocene[r.id] || 0) ? 'on' : ''}">${ik('zvezda')}</button>`).join('')}</div>`;
function slikaR(r) {
  const s = r.slike?.[r.izbrana || 0], lastna = foto[r.id];
  return `${url(sl(r)) ? img(r, false, false) : `<div class="cak">${r.isce ? `<div class="vrti"><div class="kroznik"><span class="brez">${ik('kapa')}</span></div></div>Iščem fotografijo jedi` : `${ik('foto')}Za to jed ni prave fotografije. Ko jo skuhaš, jo slikaj.`}</div>`}
  <div class="nad"><button class="krog" data-a="nazaj" aria-label="Nazaj">${ik('nazaj')}</button><span></span>${r.ai && r.slike?.length > 1 && !lastna ? `<button class="krog" data-a="drugaSlika" aria-label="Druga fotografija">${ik('menj')}</button>` : ''}<button class="krog" data-a="srce" aria-pressed="${S.fav.includes(r.id)}" aria-label="Priljubljeno">${ik('srce')}</button></div>
  ${s && !lastna ? `<a class="vir" href="${url(s.url)}" target="_blank" rel="noopener">Foto: ${esc(s.vir)}</a>` : ''}`;
}
function pogledR(r) {
  app.innerHTML = `<article class="recept"><div class="slika" id="sl">${slikaR(r)}</div><div class="telo pad"><h1>${esc(r.ime)}</h1><p class="op">${esc(r.opis)}</p>
  <div class="dej"><span>${ik('ura')}${casT(r.cas)}</span><span>${ik('tez')}${TEZ[r.tez]}</span>${r.cakanje ? `<span>${ik('zvon')}${esc(r.cakanje)}</span>` : ''}</div>
  ${r.ai ? `<div class="niTo"><button class="g moder" data-a="drugega">${ik('menj')}Najdi drugega</button><button class="g" data-a="spremeni">${ik(Rec ? 'mic' : 'vpr')}Spremeni</button></div><p class="pomo">Recept je sestavil AI, zato ga prej na hitro preberi.</p>` : ''}
  <section class="odsek"><div class="gl"><h2>Kaj rabiš</h2><div class="por"><button data-a="por" data-n="-1" aria-label="Manj porcij">${ik('minus')}</button><span id="por"></span><button data-a="por" data-n="1" aria-label="Več porcij">${ik('plus')}</button></div></div><div id="ses"></div></section>
  <section class="odsek"><h2>Pripomočki</h2><ul class="opr">${r.oprema.map(o => `<li>${esc(o)}</li>`).join('')}</ul></section>
  <section class="odsek"><h2>Kako gre</h2><ol class="kor">${r.koraki.map(k => `<li><h3>${esc(k.h)}</h3><p>${esc(k.t)}${k.m ? ` <b>${casT(k.m)}.</b>` : ''}</p></li>`).join('')}</ol></section>
  <section class="resi"><h2>Če gre kaj narobe</h2>${r.resitve.map(x => `<p>${esc(x)}</p>`).join('')}<button class="g mali" style="margin-top:14px;background:var(--bela)" data-a="pomoc">${ik('vpr')}Vprašaj kuharja</button></section>
  ${r.ideje?.length ? `<section class="odsek"><h2>Še kaj podobnega</h2><div class="vrsta" style="margin-top:14px">${r.ideje.map(x => `<button class="c" data-a="ideja" data-id="${esc(x)}">${esc(x)}</button>`).join('')}</div></section>` : ''}
  <section class="odsek"><h2>Moja ocena in opomba</h2>${zvezde(r)}<label class="skrit" for="opo">Opomba</label><textarea id="opo" placeholder="Naslednjič manj sladkorja …">${esc(S.opombe[r.id] || '')}</textarea>
  <div class="vrsta" style="margin-top:14px"><button class="g mali" data-a="slikaj">${ik('foto')}Slikaj svojo jed</button>${foto[r.id] ? `<button class="g mali" data-a="brisiSliko">${ik('smet')}Vrni prejšnjo sliko</button>` : ''}<button class="g mali" data-a="deli">${ik('deli')}Pošlji recept</button>${r.ai ? `<button class="g mali" data-a="brisiR">${ik('smet')}Izbriši recept</button>` : ''}</div></section></div></article>
  <div class="zac"><div><button class="g glavni sirok" data-a="kuhaj">Začni kuhati</button></div></div>`;
  osvezi(r); $('#opo').addEventListener('input', e => { S.opombe[r.id] = e.target.value; save(); });
  if (r.ai && !r.slike && !r.isce) fotke(r);
}
function osvezi(r) { const n = por(r); $('#por').textContent = n + (n === 1 ? ' porcija' : n === 2 ? ' porciji' : n < 5 ? ' porcije' : ' porcij'); $('#ses').innerHTML = stroski(r) + `<ul class="ses">${r.ses.map(a => vrstica(r, a)).join('')}</ul>${fak(r) > 1.3 && r.vrsta === 'sladko' ? '<p class="pomo">Za več porcij vzemi večji pekač, ne višjega. Čas peke preverjaj sproti.</p>' : ''}`; }
async function fotke(r) {
  r.isce = true; if (tren === r.id) $('#sl') && ($('#sl').innerHTML = slikaR(r));
  try { r.slike = (await AI.najdiSlike(r)).map(({ u, vir, url }) => ({ u, vir, url })); r.izbrana = 0; } catch { }
  delete r.isce; save(); if (tren === r.id && $('#sl')) $('#sl').innerHTML = slikaR(r);
}

/* ---------- kuhanje ---------- */
let kor = 0, pult = new Set(), zbujen = null, glasovi = [];
try { const g = () => { glasovi = speechSynthesis.getVoices().filter(v => /^sl/i.test(v.lang)); }; g(); speechSynthesis.addEventListener?.('voiceschanged', g); } catch { }
const govori = t => { try { speechSynthesis.cancel(); const u = new SpeechSynthesisUtterance(t); u.lang = 'sl-SI'; u.voice = glasovi[0]; u.rate = .95; speechSynthesis.speak(u); } catch { } };
const buden = async on => { try { if (on) { if (!zbujen && document.visibilityState === 'visible') { zbujen = await navigator.wakeLock.request('screen'); zbujen.addEventListener('release', () => zbujen = null); } } else { await zbujen?.release(); zbujen = null; } } catch { } };
document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') { if (document.body.classList.contains('kuha')) buden(true); tik(); } });
function kuhanje(r, smer = 1) {
  const N = r.koraki.length, k = r.koraki[kor - 1], f = fak(r);
  const rab = a => { const z = zam(r, a); return `<span class="${z ? 'z' : ''}">${esc(z || a.ime)}${` <em>${z ? 'namesto ' : ''}${esc(kol(a, f))}</em>`}</span>`; };
  let t;
  if (kor === 0) t = `<p class="st">Pred začetkom</p><h1>Daj vse na pult</h1><ul class="pult">${[...r.oprema.map((o, i) => ['o' + i, esc(o)]), ...r.ses.map(a => [a.id, zam(r, a) ? esc(zam(r, a)) : `${esc(a.ime)}, ${esc(kol(a, f))}`])].map(([id, x]) => `<li><button data-a="pult" data-id="${esc(id)}" aria-pressed="${pult.has(id)}"><i>${ik('da')}</i><span>${x}</span></button></li>`).join('')}</ul>`;
  else if (kor > N) t = `<div class="kroznik">${img(r, false, false)}</div><h1>Dober tek, ${esc(S.ime)}!</h1><p class="t">Kako je uspelo?</p>${zvezde(r)}<button class="g" data-a="slikaj">${ik('foto')}Slikaj svojo jed</button>`;
  else t = `<p class="st">Korak ${kor} od ${N}</p><h1>${esc(k.h)}</h1>${k.i.length ? `<div class="rabis">${k.i.map(i => r.ses.find(a => a.id === i)).filter(Boolean).map(rab).join('')}</div>` : ''}<p class="t">${esc(k.t)}</p>${k.m ? `<button class="ura" data-a="ura" id="ura"></button>` : ''}${k.n ? `<div class="nmg">${ik('luc')}<p>${esc(k.n)}</p></div>` : ''}`;
  app.innerHTML = `<div class="kuh prt"><div class="vr"><button class="krog" data-a="koncaj" aria-label="Zapri kuhanje">${ik('x')}</button><div class="nap" aria-hidden="true">${r.koraki.map((_, i) => `<i class="${i < kor ? 'on' : ''}"></i>`).join('')}</div>${kor && kor <= N && glasovi.length ? `<button class="krog" data-a="beri" aria-label="Preberi naglas">${ik('zvok')}</button>` : ''}<button class="krog" data-a="pomoc" aria-label="Pomoč">${ik('vpr')}</button></div>
  <div class="korak ${kor > N ? 'konec' : ''} ${smer < 0 ? 'nazaj' : ''}">${t}</div><div class="dno">${kor ? `<button class="krog" data-a="korak" data-n="-1" aria-label="Prejšnji korak">${ik('nazaj')}</button>` : ''}<button class="g glavni" data-a="${kor > N ? 'konec' : 'korak'}" data-n="1">${kor === 0 ? 'Vse imam, začniva' : kor < N ? 'Naprej' : kor === N ? 'Gotovo' : 'Zapri'}</button></div></div>`;
  scrollTo(0, 0); tik(); if (S.glas && k && glasovi.length) govori(`${k.h}. ${k.t}`);
}
let sx = 0, sy = 0;
app.addEventListener('touchstart', e => { sx = e.touches[0].clientX; sy = e.touches[0].clientY; }, { passive: true });
app.addEventListener('touchend', e => { if (!document.body.classList.contains('kuha')) return; const dx = e.changedTouches[0].clientX - sx, dy = e.changedTouches[0].clientY - sy; if (Math.abs(dx) > 70 && Math.abs(dx) > 2 * Math.abs(dy)) premik(dx < 0 ? 1 : -1); }, { passive: true });
function premik(n) { const r = recept(tren), m = kor + n; if (m < 0 || m > r.koraki.length + 1) return; kor = m; S.kje = { id: r.id, kor, at: Date.now() }; if (kor > r.koraki.length) { S.skuhano = [...S.skuhano, { id: r.id, at: Date.now() }].slice(-200); delete S.kje; } save(); kuhanje(r, n); }

/* ---------- štoparice ---------- */
S.ure = (S.ure || []).filter(u => u.konec > Date.now() - 36e5);
let zv = null, piska = 0;
const mmss = s => { s = Math.max(0, Math.ceil(s)); const h = Math.floor(s / 3600); return (h ? h + ':' : '') + String(Math.floor(s / 60) % 60).padStart(h ? 2 : 1, '0') + ':' + String(s % 60).padStart(2, '0'); };
function pisk() { try { const t = zv.currentTime; [0, .22, .44].forEach((d, i) => { const o = zv.createOscillator(), g = zv.createGain(); o.frequency.value = [880, 1108, 1318][i]; g.gain.setValueAtTime(.0001, t + d); g.gain.exponentialRampToValueAtTime(.5, t + d + .02); g.gain.exponentialRampToValueAtTime(.0001, t + d + .2); o.connect(g).connect(zv.destination); o.start(t + d); o.stop(t + d + .22); }); } catch { } navigator.vibrate?.([300, 120, 300]); }
function tik() {
  const z = Date.now(), c = $('#casi'), r = document.body.classList.contains('kuha') ? recept(tren) : null, tu = r && r.id + ':' + kor;
  const vidne = S.ure.filter(u => u.id !== tu || u.konec <= z), h = vidne.map(u => `<div class="ts ${u.konec <= z ? 'gotov' : ''}"><span>${u.konec <= z ? 'Čas je! ' : ''}${esc(u.ime)}</span><strong>${u.konec <= z ? '' : mmss((u.konec - z) / 1000)}</strong><button data-a="ustavi" data-id="${esc(u.id)}" aria-label="Ustavi štoparico">${ik(u.konec <= z ? 'da' : 'x')}</button></div>`).join('');
  if (c._h !== h) c.innerHTML = c._h = h;
  const g = $('#ura'); if (g && r) { const k = r.koraki[kor - 1], u = S.ure.find(x => x.id === tu), p = u ? Math.max(0, (u.konec - z) / (u.dol * 1000)) : 1; const gh = `<span class="kr" style="--p:${p}"><span>${ik('ura')}</span></span><span>${u ? (u.konec <= z ? 'Čas je potekel' : 'Teče, dotik doda 1 min') : 'Začni odštevati'}<strong>${u ? mmss((u.konec - z) / 1000) : casT(k.m)}</strong></span>`; if (g._h !== gh) g.innerHTML = g._h = gh; }
  if (S.ure.some(u => u.konec <= z) && z - piska > 2500) { piska = z; pisk(); }
}
setInterval(() => { if (S.ure.length) tik(); }, 500);

/* ---------- AI ---------- */
let fotoAI = null, delaAI = false, napaka = '', zadnja = null;
const PREDLOGI = ['Hitra večerja', 'Nekaj sladkega', 'Testenine', 'Nekaj s piščancem', 'Juha', 'Nedeljsko kosilo', 'Nekaj zapletenega', 'Za otroke'];
const Rec = window.SpeechRecognition || window.webkitSpeechRecognition;
// Posluša, sproti kaže besede, in ko utihne, sam nadaljuje. V polju nič ne ostane.
let uho = null;
function poslusaj(naslov, primer, f) {
  if (!Rec) return vpisi(naslov, primer, f);
  let t = '', konec = false; try { speechSynthesis.cancel(); } catch { }
  odpri(`<div class="uho"><h2>${esc(naslov)}</h2><div class="mik">${ik('mic')}</div><p class="sl" aria-live="polite">${esc(primer)}</p><button class="g glavni sirok" data-a="dovolj">Končal sem</button><button class="g sirok" data-a="zapri">Prekliči</button></div>`);
  const r = uho = new Rec(); r.lang = 'sl-SI'; r.interimResults = true; r.continuous = false;
  // Android isti stavek včasih vrne večkrat, vsakič malo daljšega
  r.onresult = e => { let o = ''; for (const x of e.results) { const y = x[0].transcript.trim(); o = !o || ren(y).startsWith(ren(o)) ? y : ren(o).includes(ren(y)) ? o : o + ' ' + y; } t = o; const p = $('.uho .sl'); if (p) { p.textContent = t; p.classList.add('on'); } };
  r.onerror = e => { if (konec || uho !== r) return; konec = true; if (e.error === 'aborted') return; if (/not-allowed|service|language|network|audio-capture/.test(e.error)) { vpisi(naslov, primer, f, e.error === 'not-allowed' ? 'Mikrofon ni dovoljen, zato napiši.' : 'Govor tukaj ne dela. Napiši ali uporabi mikrofon na tipkovnici.'); } else tiho(); };
  r.onend = () => { if (konec || uho !== r) return; konec = true; uho = null; if (!t) return tiho(); okno.close(); f(t); };
  const tiho = () => { const u = $('.uho'); if (!u || !okno.open) return; $('.sl', u).textContent = 'Nisem te slišal.'; $('.mik', u).classList.add('spi'); const g = $('[data-a=dovolj]', u); g.textContent = 'Poskusi še enkrat'; g.dataset.a = 'znovaGlas'; A.znovaGlas = () => poslusaj(naslov, primer, f); };
  try { r.start(); } catch { vpisi(naslov, primer, f); }
}
function vpisi(naslov, primer, f, opomba = '') {
  odpri(`<form id="vp" style="display:grid;gap:16px"><h2>${esc(naslov)}</h2>${opomba ? `<p class="pomo">${esc(opomba)}</p>` : ''}<label class="skrit" for="vpt">${esc(naslov)}</label><input class="polje" id="vpt" placeholder="${esc(primer)}" autocomplete="off" enterkeyhint="go"><button class="g glavni sirok">Naprej</button><button type="button" class="g sirok" data-a="zapri">Prekliči</button></form>`);
  $('#vp').addEventListener('submit', e => { e.preventDefault(); const v = $('#vpt').value.trim(); if (v) { okno.close(); f(v); } }); $('#vpt').focus();
}
okno.addEventListener('close', () => { const u = uho; uho = null; try { u?.abort(); } catch { } });

function ai() {
  app.innerHTML = `<header class="top"><h1>Kaj bi jedel?</h1></header><div class="pad" style="display:grid;gap:16px">
  ${napaka ? `<div class="opoz" role="alert"><p>${esc(napaka)}</p>${zadnja && AI.imaAI() ? '<button class="g mali" style="margin-top:10px;background:var(--bela)" data-a="znova">Poskusi znova</button>' : ''}</div>` : ''}
  ${Rec ? `<button class="vmik" data-a="povej"><span>${ik('mic')}</span>Pritisni in povej</button>` : ''}
  <form class="isk" id="zf"><label class="skrit" for="zelja">Želja</label><input id="zelja" placeholder="${Rec ? 'Ali napiši' : 'Napiši, kaj bi jedel'}" autocomplete="off" enterkeyhint="go"><button class="krog pos" aria-label="Najdi recept">${ik('naprej')}</button></form>
  <div class="dva"><button class="g" data-a="fotoAI">${ik('foto')}Slikaj, kaj imaš</button><button class="g" data-a="izZaloge">${ik('dom')}Kar imam doma</button></div></div>
  <section class="predal"><h2>Ali samo izberi</h2><div class="pls">${PREDLOGI.map(p => `<button class="pl" data-a="predlog">${p}</button>`).join('')}</div></section>
  ${AI.imaAI() ? '' : `<div class="pas"><h2>AI še ni vklopljen</h2><p>Zdaj iščem samo med ${RECEPTI.length} recepti v aplikaciji. S ključem najde katerokoli jed.</p><a class="g moder" href="#/nastavitve">Vklopi AI</a></div>`}`;
  napaka = '';
  $('#zf').addEventListener('submit', e => { e.preventDefault(); const i = $('#zelja'), v = i.value.trim(); i.value = ''; i.blur(); if (v) isci(v); });
}
// Ena pot za govor, pisanje, predloge in »najdi drugega«
async function isci(zelja, { doma = false, slika = null, bilo = [], namesto = null } = {}) {
  isk = '';
  if (!AI.imaAI()) {
    const _t = r => r.tez === 3, lahek = r => r.oznake.includes('lahko'), LOK = { 'Hitra večerja': r => r.cas <= 30 && r.vrsta === 'glavno' && r.oznake.includes('lahko'), 'Nekaj sladkega': r => r.vrsta === 'sladko', 'Nedeljsko kosilo': r => ['piscanec', 'zrezek', 'smetanov', 'golaz'].includes(r.id), 'Nekaj zapletenega': _t, 'Za otroke': r => r.oznake.includes('otroci'), 'Testenine': r => r.oznake.includes('testenine') || r.id === 'pesto', 'Juha': r => /juha|enolon/i.test(r.ime) };
    const z = slika ? [] : LOK[zelja] ? RECEPTI.filter(LOK[zelja]).sort(() => Math.random() - .5).sort((a, b) => lahek(b) - lahek(a)) : doma ? vsi().sort((a, b) => manjka(a).length - manjka(b).length) : zadetki(zelja, RECEPTI).sort((a, b) => (b.t >= 5) - (a.t >= 5) || lahek(b.r) - lahek(a.r)).map(a => a.r);
    if (!z.length) return odpri(`<h2>Tega še nimam</h2><p>${slika ? 'Sliko lahko prepozna samo AI.' : `Za »${esc(zelja)}« ni recepta v aplikaciji.`} Ko je AI vklopljen, ga poišče sam.</p><a class="g moder sirok" href="#/nastavitve">Vklopi AI</a><button class="g sirok" data-a="zapri">Zapri</button>`);
    return odpri(`<h2>Poskusi to</h2><div class="mreza" style="padding:0">${z.slice(0, 3).map(r => jed(r)).join('')}</div><button class="g sirok" data-a="zapri">Zapri</button>`);
  }
  zadnja = [zelja, { doma, slika, bilo, namesto }];
  await delo(async () => { const r = await AI.novRecept(zelja, { bilo, doma: doma ? S.doma.map(k => SESTAVINE[k]?.[0]).filter(Boolean) : [], parts: slika ? [{ inlineData: { mimeType: 'image/jpeg', data: slika.split(',')[1] } }] : [] }); r.zelja = zelja; r.doma = doma; r.bilo = [...bilo, r.ime].slice(-12); return r; }, zelja && !doma ? `»${esc(zelja)}«` : 'Gledam, kaj imaš', namesto);
}
async function delo(f, naslov, namesto = null) {
  if (delaAI) return; delaAI = true; okno.open && okno.close(); scrollTo(0, 0); const od = location.hash;
  const V = [...RECEPTI].sort(() => Math.random() - .5); let i = 0;
  app.innerHTML = `<div class="nal" role="status"><div class="vrti"><div class="kroznik"><img src="img/${V[0].id}-s.webp" alt=""></div></div><h2>${naslov}</h2><p>Iščem najboljši recept. Trenutek.</p></div>`;
  const t = setInterval(() => { const m = $('.vrti img'); if (m) m.src = `img/${V[++i % V.length].id}-s.webp`; }, 1400);
  try {
    const r = await f(), st = namesto && recept(namesto);
    // Zavrnjen predlog ne ostane med recepti, razen če ga je že označil
    if (st?.ai && !S.fav.includes(st.id) && !S.ocene[st.id] && !S.opombe[st.id] && !foto[st.id] && !S.skuhano.some(x => x.id === st.id)) S.moji = S.moji.filter(x => x.id !== st.id);
    S.moji = [r, ...S.moji].slice(0, 60); if (!save()) toast('Na telefonu zmanjkuje prostora, recept se ne bo shranil.');
    fotoAI = zadnja = null; delaAI = false;
    if (location.hash !== od) toast('Recept je pripravljen: ' + r.ime); else if (namesto) location.replace('#/r/' + r.id); else location.hash = '#/r/' + r.id;
    fotke(r);
  } catch (e) { delaAI = false; napaka = e.message || 'Ni uspelo.'; if (location.hash === od) { if (od.startsWith('#/ai')) ai(); else { const n = napaka; napaka = ''; pot(); toast(n); } } }
  clearInterval(t);
}
const HITRA = ['Preredko je', 'Pregosto je', 'Preslano je', 'Zažgalo se je', 'Kako vem, da je gotovo?'];
let pogovor = [];
function pomoc(r) {
  pogovor = [];
  odpri(`<h2>Kaj je narobe?</h2>${AI.imaAI() ? `<div class="vrsta">${HITRA.map(h => `<button class="c" data-a="hitro">${h}</button>`).join('')}</div><div id="odg" aria-live="polite"></div>${Rec ? `<button class="g glavni sirok" data-a="vprGlas">${ik('mic')}Povej, kaj je</button>` : ''}<form class="isk" id="vf"><label class="skrit" for="vpr">Vprašanje</label><input id="vpr" placeholder="Ali napiši" autocomplete="off" enterkeyhint="send"><button class="krog pos" aria-label="Vprašaj">${ik('naprej')}</button></form>` : ''}${r.resitve.map(x => `<p>${esc(x)}</p>`).join('')}<button class="g sirok" data-a="zapri">Zapri</button>`);
  $('#vf')?.addEventListener('submit', e => { e.preventDefault(); const v = $('#vpr').value.trim(); $('#vpr').value = ''; if (v) poslji(r, v); });
}
async function poslji(r, q) {
  const o = $('#odg'), k = document.body.classList.contains('kuha') && r.koraki[kor - 1], p = { q, a: '' }; if (!o) return;
  const prej = pogovor.slice(-3).map(x => `${x.q}\n${x.a}`).join('\n'); pogovor.push(p);
  const d = document.createElement('div'); d.className = 'odg'; d.innerHTML = `<b>${esc(q)}</b><p>Razmišljam …</p>`; o.append(d); d.scrollIntoView({ block: 'nearest' });
  try { p.a = (await AI.pomoc(r, k ? k.h + ': ' + k.t : '', q, prej)).replace(/\*+/g, ''); } catch (e) { p.a = e.message; } $('p', d).textContent = p.a; d.scrollIntoView({ block: 'nearest' });
}

/* ---------- nakup, nastavitve ---------- */
function nakup() {
  const L = S.nakup;
  app.innerHTML = `<header class="top"><h1>Nakup</h1><p>${L.length ? 'Ko daš v voziček, se dotakni.' : 'Seznam je prazen.'}</p></header><form class="pad" id="dod" style="display:flex;gap:10px;margin-top:8px"><label class="skrit" for="nov">Dodaj na seznam</label><input class="polje" id="nov" placeholder="Dodaj še kaj" enterkeyhint="done" autocomplete="off"><button class="g moder" aria-label="Dodaj">${ik('plus')}</button></form>
  ${L.length ? `<div class="pad"><ul class="ses" style="margin-top:22px">${L.map((n, i) => `<li class="${n.ok ? 'ima' : ''}"><div class="r"><button class="im" data-a="kupljeno" data-n="${i}" aria-pressed="${!!n.ok}"><span class="k">${ik('da')}</span><span><b>${esc(n.ime)}</b>${n.za ? `<small>${esc(n.za)}</small>` : ''}</span></button><button class="nm" style="color:var(--siva)" data-a="odstrani" data-n="${i}" aria-label="Odstrani ${esc(n.ime)}">${ik('x')}</button></div></li>`).join('')}</ul><div style="display:grid;gap:10px;margin-top:22px"><button class="g moder sirok" data-a="vZalogo" ${L.some(n => n.ok) ? '' : 'disabled'}>Kupljeno daj v zalogo</button><button class="g sirok" data-a="deliNakup">${ik('deli')}Pošlji seznam</button></div></div>` : '<div class="prazno"><p>Pri receptu se dotakni tistega, česar nimaš, in pritisni Kupil bom.</p><a class="g moder" href="#/">Poglej recepte</a></div>'}`;
  $('#dod').addEventListener('submit', e => { e.preventDefault(); const v = $('#nov').value.trim(); if (v) { S.nakup.push({ ime: v }); save(); nakup(); meni(); $('#nov').focus(); } });
}
let vabilo = null; addEventListener('beforeinstallprompt', e => { e.preventDefault(); vabilo = e; if (pogled === 'domov') domov(); }); addEventListener('appinstalled', () => { vabilo = null; S.nam = 1; save(); pot(); });
const samostojna = () => matchMedia('(display-mode: standalone)').matches || navigator.standalone;
const jeIOS = () => 'standalone' in navigator && navigator.maxTouchPoints > 1;
const namesti = vedno => samostojna() || (S.nam && !vedno) || !(vabilo || jeIOS() || vedno) ? '' : `<div class="pas" style="${vedno ? 'margin:0' : ''}"><h2>Daj me na telefon</h2><p>${vabilo ? 'Aplikacija dobi svojo ikono in dela tudi brez interneta.' : jeIOS() ? 'V Safariju pritisni gumb za deljenje, nato Dodaj na začetni zaslon.' : 'V meniju brskalnika izberi Namesti aplikacijo ali Dodaj na začetni zaslon.'}</p><div class="vrsta">${vabilo ? '<button class="g moder" data-a="namesti">Namesti</button>' : ''}${vedno ? '' : '<button class="g" style="background:var(--bela)" data-a="neNamesti">Skrij</button>'}</div></div>`;
function nastavitve() {
  app.innerHTML = `<header class="top"><button class="krog" data-a="nazaj" aria-label="Nazaj" style="margin:0 0 14px -6px">${ik('nazaj')}</button><h1>Nastavitve</h1></header><div class="nast">${namesti(true)}
  <section><label>Kako naj te kličem?<input class="polje" id="ime" value="${esc(S.ime)}" maxlength="20" autocomplete="off"></label></section>
  <section><label>Česa ne maraš?<input class="polje" id="nemara" value="${esc(S.nemara)}" autocomplete="off"></label><p class="pomo">AI tega ne bo dal v recept.</p></section>
  <section><h2>AI kuhar</h2><p>${S.key ? 'AI je vklopljen.' : 'Ključ dobiš brezplačno pri Googlu. Shrani se samo na tem telefonu.'}</p><p><a href="https://aistudio.google.com/apikey" target="_blank" rel="noopener">Odpri Google AI Studio</a></p><label>Gemini ključ<input class="polje" id="kljuc" type="password" autocomplete="off" autocapitalize="none" spellcheck="false" placeholder="${S.key ? 'Shranjen' : 'Prilepi ključ'}"></label>
  <button class="g moder sirok" data-a="kljuc">Shrani in preizkusi</button>${S.key ? `<button class="g sirok" data-a="delikljuc">${ik('deli')}Pošlji aplikacijo z vklopljenim AI</button><p class="pomo">V povezavi je tvoj ključ. Pošlji jo samo osebi, ki ji zaupaš.</p><button class="g sirok" data-a="brezkljuca">Izklopi AI</button>` : ''}</section>
  ${glasovi.length ? `<section><h2>Kuhanje</h2><button class="stikalo" role="switch" data-a="glas" aria-checked="${S.glas}"><i></i>Vsak korak preberi naglas</button></section>` : ''}
  <section><h2>Fotografije</h2><p>Stalni recepti imajo fotografije z <a href="https://unsplash.com/license" target="_blank" rel="noopener">Unsplasha</a>. Pri receptih iz AI je vir zapisan na sliki.</p></section></div>`;
  $('#nemara').addEventListener('input', e => { S.nemara = e.target.value.trim(); save(); });
  $('#ime').addEventListener('input', e => { S.ime = e.target.value.trim() || 'ati'; save(); });
}

/* ---------- pot ---------- */
let tren = null, pogled = '', globina = 0; const visine = {};
function meni() {
  const n = S.nakup.filter(x => !x.ok).length;
  $('#nav').innerHTML = '<div>' + [['', 'knjiga', 'Recepti'], ['doma', 'dom', 'Doma'], ['ai', 'kapa', 'AI kuhar'], ['nakup', 'kos', 'Nakup']].map(([h, i, t]) => `<a href="#/${h}" ${(h || 'domov') === pogled || (!h && pogled === 'r') ? 'aria-current="page"' : ''}>${ik(i)}${t}${h === 'nakup' && n ? `<b>${n}</b>` : ''}</a>`).join('') + '</div>';
}
let bilo = '', bilaDoma = false;
function pot() {
  visine[bilo] = scrollY; const h = location.hash || '#/'; bilo = h; const [, p, id] = h.split('/');
  document.body.classList.remove('kuha'); document.body.classList.toggle('rec', h.startsWith('#/r/')); okno.open && okno.close(); try { speechSynthesis.cancel(); } catch { }
  const r = recept(id); tren = r?.id || null; pogled = p || 'domov'; if (pogled !== 'domov') isk = ''; if (pogled !== 'doma') domaP = pogled === 'r' && bilaDoma ? domaP : 'zaloga'; bilaDoma = pogled === 'doma' || (pogled === 'r' && bilaDoma);
  if (p === 'r' && r) pogledR(r);
  else if (p === 'k' && r) { document.body.classList.add('kuha'); kor = S.kje?.id === r.id && Date.now() - S.kje.at < 432e5 ? Math.min(S.kje.kor, r.koraki.length) : 0; pult = new Set(); kuhanje(r); buden(true); }
  else if (p === 'doma') doma(); else if (p === 'ai') ai(); else if (p === 'nakup') nakup(); else if (p === 'nastavitve') nastavitve(); else { pogled = 'domov'; domov(); }
  if (p !== 'k') buden(false); meni(); tik(); scrollTo(0, ['r', 'k'].includes(p) ? 0 : visine[h] || 0);
}
addEventListener('hashchange', () => { globina++; pot(); });

const izberi = kamera => new Promise(ok => { const i = document.createElement('input'); i.type = 'file'; i.accept = 'image/*'; i.onchange = async () => { const f = i.files[0]; if (!f) return ok(null); try { const b = await createImageBitmap(f), k = Math.min(1, 1000 / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = b.width * k; c.height = b.height * k; c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); ok(c.toDataURL('image/jpeg', .82)); } catch { toast('Te slike ne morem odpreti. Poskusi z drugo.'); ok(null); } }; i.click(); });
async function deli(d) { try { if (navigator.share) return await navigator.share(d); await navigator.clipboard.writeText([d.text, d.url].filter(Boolean).join('\n')); toast('Kopirano.'); } catch (e) { if (e.name !== 'AbortError') toast('Deljenje ni uspelo.'); } }
const nast = (r, id, v) => { const o = S.imam[r.id] ||= {}; if (v === undefined) delete o[id]; else o[id] = v; save(); osvezi(r); };
const dodajN = (ime, za, k) => { if (!S.nakup.some(n => n.ime === ime && !n.ok)) S.nakup.push({ ime, za, k }); save(); meni(); };

const A = {
  odpri: e => {
    const r = recept(e.dataset.id); okno.open && okno.close();
    if (e.dataset.doma !== undefined) { const m = manjka(r).map(a => baza(a.id)); S.imam[r.id] = Object.fromEntries(r.ses.filter(a => m.includes(baza(a.id))).map(a => [a.id, 's0'])); save(); }
    location.hash = '#/r/' + r.id;
  },
  povej: () => poslusaj('Povej, kaj bi jedel', 'Na primer: nekaj s piščancem', t => isci(t)),
  povejDoma: () => poslusaj('Povej, kaj imaš', 'Na primer: jajca, moko in mleko', t => { const o = razberi(t); if (!o.size) return toast('Tega nisem prepoznal. Poskusi še enkrat.'); for (const [k, da] of o) S.doma = da ? [...new Set([...S.doma, k])] : S.doma.filter(x => x !== k); save(); doma(); const d = x => [...o].filter(([, da]) => da === x).map(([k]) => SESTAVINE[k][0].toLowerCase()).join(', '); toast([d(true) && 'Imaš: ' + d(true) + '.', d(false) && 'Nimaš: ' + d(false) + '.'].filter(Boolean).join(' ')); }),
  dovolj: () => { try { uho?.stop(); } catch { } }, vseSes: () => { vseSes = !vseSes; doma(); scrollTo(0, 0); },
  znova: () => zadnja && isci(...zadnja),
  drugega: () => { const r = recept(tren); isci(r.zelja || 'Nekaj podobnega kot ' + r.ime, { doma: r.doma, bilo: r.bilo || [r.ime], namesto: r.id }); },
  spremeni: () => { const r = recept(tren); poslusaj('Kaj naj spremenim?', 'Na primer: brez smetane', t => { if (!AI.imaAI()) return toast('Za to v nastavitvah vklopi AI.'); delo(async () => { const n = await AI.prilagodi(r, [], 'Kuhar želi to spremembo: ' + t); n.zelja = (r.zelja || r.ime) + ', ' + t; n.bilo = [...(r.bilo || []), n.ime]; return n; }, `»${esc(t)}«`, r.id); }); },
  hitro: e => poslji(recept(tren), e.textContent),
  vprGlas: () => { const r = recept(tren); poslusaj('Povej, kaj je narobe', 'Na primer: krema je preredka', t => { pomoc(r); poslji(r, t); }); },
  fil: e => { const k = e.dataset.id; if (filF.has(k)) filF.delete(k); else { filF.add(k); filF.delete(PAR[k]); if (k === 'predjed' || k === 'testenine') filF.delete('sladko'); if (k === 'sladko') { filF.delete('predjed'); filF.delete('testenine'); } } A.noviF(); },
  tez: e => { tezF = +e.dataset.n; A.noviF(); },
  noviF: () => { isk = ''; if ($('#isk')) $('#isk').value = ''; const x = $('#filt .cipi')?.scrollLeft || 0; $('#filt').innerHTML = filtri(); $('#filt .cipi').scrollLeft = x; $('#sez').innerHTML = seznam(); },
  pocistiF: () => { tezF = 0; filF.clear(); A.noviF(); },
  zreb: () => { const L = filtriraj(), r = L[Math.floor(Math.random() * L.length)]; if (r) location.hash = '#/r/' + r.id; },
  aiFilter: () => isci('Nekaj: ' + [tezF && TEZAV[tezF][1].toLowerCase(), ...[...filF].map(f => FIL.find(x => x[0] === f)[1].toLowerCase())].filter(Boolean).join(', ')),
  vprasaj: () => isci(isk.trim()),
  nazaj: () => globina ? history.back() : location.hash = '#/',
  domaP: e => { domaP = e.dataset.id; doma(); scrollTo(0, 0); },
  zaloga: e => { const k = e.dataset.id, on = !S.doma.includes(k); S.doma = on ? [...S.doma, k] : S.doma.filter(x => x !== k); save(); e.setAttribute('aria-pressed', on); $('#gd').innerHTML = gumbDoma(); },
  pocisti: () => { S.doma = ['sol', 'poper', 'olje']; save(); doma(); scrollTo(0, 0); },
  izZaloge: () => isci('Najboljša preprosta jed iz tega, kar imam doma', { doma: true }),
  imam: e => { const r = recept(tren), id = e.dataset.id, a = r.ses.find(x => x.id === id); nast(r, id, stanje(r, a) === 1 ? (a.sub.length ? 's0' : 0) : undefined); },
  drugo: e => { const r = recept(tren), a = r.ses.find(x => x.id === e.dataset.id), n = +String(stanje(r, a)).slice(1) + 1; if (n >= a.sub.length) toast('To so vse zamenjave, začenjam od začetka.'); nast(r, a.id, 's' + n % a.sub.length); },
  kupi: e => { const r = recept(tren), a = r.ses.find(x => x.id === e.dataset.id); dodajN(a.ime, `${kol(a, fak(r))} za ${r.ime}`, baza(a.id)); osvezi(r); toast('Dodano na nakup.'); },
  prilagodi: () => { const r = recept(tren); if (!AI.imaAI()) return toast('Za to v nastavitvah vklopi AI.'); delo(() => AI.prilagodi(r, r.ses.filter(a => stanje(r, a) !== 1).map(a => a.ime)), 'Prilagajam recept'); },
  por: e => { const r = recept(tren); S.por[r.id] = Math.min(40, Math.max(1, por(r) + +e.dataset.n)); save(); osvezi(r); },
  srce: e => { const on = !S.fav.includes(tren); S.fav = on ? [...S.fav, tren] : S.fav.filter(x => x !== tren); save(); e.setAttribute('aria-pressed', on); },
  drugaSlika: () => { const r = recept(tren); r.izbrana = ((r.izbrana || 0) + 1) % r.slike.length; save(); $('#sl').innerHTML = slikaR(r); },
  ideja: e => isci(e.dataset.id),
  oceni: e => { S.ocene[tren] = +e.dataset.n; save(); app.querySelectorAll('[data-a=oceni]').forEach(b => b.classList.toggle('on', +b.dataset.n <= S.ocene[tren])); },
  slikaj: async () => { const id = tren, d = await izberi(); if (!d) return; foto[id] = d; try { await slike.shrani(id, d); } catch { toast('Slike ni bilo mogoče shraniti.'); } const r = recept(id); if (document.body.classList.contains('kuha')) kuhanje(r); else if (tren === id) { const y = scrollY; pogledR(r); scrollTo(0, y); } toast('Slika je zdaj pri receptu.'); },
  brisiSliko: async () => { delete foto[tren]; await slike.brisi(tren); const y = scrollY; pogledR(recept(tren)); scrollTo(0, y); },
  deli: () => { const r = recept(tren), f = fak(r); deli({ title: r.ime, text: `${r.ime}\n\n${r.ses.map(a => `- ${a.ime}, ${kol(a, f)}`).join('\n')}\n\n${r.koraki.map((k, i) => `${i + 1}. ${k.h}. ${k.t}${k.m ? ` (${casT(k.m)})` : ''}`).join('\n')}`, ...(r.ai ? {} : { url: location.href }) }); },
  brisiR: () => odpri(`<h2>Izbrišem ta recept?</h2><p>Recepta ne bo mogoče vrniti.</p><button class="g moder sirok" data-a="brisiDa">Izbriši</button><button class="g sirok" data-a="zapri">Obdrži</button>`),
  brisiDa: () => { const id = tren; S.moji = S.moji.filter(r => r.id !== id); S.fav = S.fav.filter(x => x !== id); delete foto[id]; slike.brisi(id); save(); okno.close(); location.hash = '#/'; },
  kuhaj: () => { zvok(); location.hash = '#/k/' + tren; },
  korak: e => { zvok(); premik(+e.dataset.n); }, konec: () => location.hash = '#/r/' + tren, koncaj: () => location.hash = '#/r/' + tren,
  pult: e => { const id = e.dataset.id, on = !pult.has(id); on ? pult.add(id) : pult.delete(id); e.setAttribute('aria-pressed', on); },
  beri: () => { const k = recept(tren).koraki[kor - 1]; govori(`${k.h}. ${k.t} ${k.n}`); },
  ura: () => { zvok(); const r = recept(tren), k = r.koraki[kor - 1], id = r.id + ':' + kor, u = S.ure.find(x => x.id === id); if (u && u.konec > Date.now()) { u.konec += 6e4; u.dol += 60; } else { S.ure = S.ure.filter(x => x.id !== id); S.ure.push({ id, ime: k.h, dol: k.m * 60, konec: Date.now() + k.m * 6e4 }); } save(); tik(); },
  ustavi: e => { S.ure = S.ure.filter(u => u.id !== e.dataset.id); save(); tik(); },
  pomoc: () => pomoc(recept(tren)), zapri: () => okno.close(),
  predlog: e => isci(e.textContent), fotoAI: async () => { const d = await izberi(); if (d) isci('', { slika: d }); },
  kupljeno: e => { const n = S.nakup[+e.dataset.n]; n.ok = !n.ok; save(); const y = scrollY; nakup(); scrollTo(0, y); meni(); }, odstrani: e => { S.nakup.splice(+e.dataset.n, 1); save(); nakup(); meni(); },
  vZalogo: () => { for (const n of S.nakup.filter(x => x.ok)) { const k = n.k && SESTAVINE[n.k] ? n.k : Object.keys(SESTAVINE).find(k => ren(SESTAVINE[k][0]) === ren(n.ime)); if (k) { if (!S.doma.includes(k)) S.doma.push(k); for (const o of Object.values(S.imam)) for (const i in o) if (baza(i) === k) delete o[i]; } } S.nakup = S.nakup.filter(x => !x.ok); save(); nakup(); meni(); toast('Zaloga je posodobljena.'); },
  deliNakup: () => deli({ title: 'Nakup', text: S.nakup.filter(n => !n.ok).map(n => `- ${n.ime}${n.za ? ' (' + n.za + ')' : ''}`).join('\n') }),
  namesti: async () => { vabilo?.prompt(); await vabilo?.userChoice; vabilo = null; pot(); }, neNamesti: () => { S.nam = 1; save(); $('.pas')?.remove(); },
  kljuc: async e => { const v = $('#kljuc').value.trim(); if (!v) return toast('Najprej prilepi ključ.'); e.disabled = true; e.textContent = 'Preizkušam …'; try { await AI.preizkusi(v); S.key = v; save(); prenos.shrani(v); nastavitve(); toast('AI kuhar dela.'); } catch (x) { toast(x.message); e.disabled = false; e.textContent = 'Shrani in preizkusi'; } },
  delikljuc: () => deli({ title: 'Atijeva kuhna', text: 'Odpri in si jo dodaj na začetni zaslon:', url: location.origin + location.pathname + '#ai=' + btoa(S.key) }),
  brezkljuca: () => { S.key = ''; save(); prenos.shrani(''); nastavitve(); toast('AI je izklopljen, ključ je odstranjen s telefona.'); }, glas: e => { S.glas = !S.glas; save(); e.setAttribute('aria-checked', S.glas); },
};
const zvok = () => { try { zv ||= new (window.AudioContext || window.webkitAudioContext)(); zv.resume(); } catch { } };
document.addEventListener('click', e => { const b = e.target.closest('[data-a]'); if (b && A[b.dataset.a]) A[b.dataset.a](b); });

(async () => {
  const m = location.hash.match(/^#ai=(.+)/); if (m) { try { S.key = atob(decodeURIComponent(m[1])); save(); prenos.shrani(S.key); } catch { } history.replaceState(null, '', location.pathname + '#/'); }
  else if (!S.key && samostojna()) { const k = await prenos.daj(); if (k) { S.key = k; save(); } }
  for (const r of S.moji) delete r.isce;
  foto = await slike.vse(); pot(); if (m) toast('AI kuhar je vklopljen.');
  navigator.storage?.persist?.(); if ('serviceWorker' in navigator) navigator.serviceWorker.register('sw.js').catch(() => { });
})();
