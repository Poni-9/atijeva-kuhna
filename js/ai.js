// Gemini: recepti, nadomestki in vprašanja med kuhanjem. Ključ je samo na tej napravi in gre samo na Googlov strežnik.
import { S, save } from './shramba.js';
import { RECEPTI } from './recepti.js';

const API = 'https://generativelanguage.googleapis.com/v1beta/';
const ZNANI = ['gemini-3.8-flash', 'gemini-3.6-flash', 'gemini-3.5-flash-lite', 'gemini-3.1-flash-lite', 'gemini-2.5-flash'];
const TEXT = {
  no: 'AI še ni vklopljen. Ključ vpišeš v nastavitvah.', key: 'Gemini ključa ne sprejme. Preveri ga v nastavitvah.', net: 'Ni povezave do interneta. Recepti v aplikaciji delajo tudi brez nje.',
  busy: 'AI je ta trenutek zaseden. Poskusi čez minuto.', bad: 'AI je vrnil neuporaben odgovor. Poskusi še enkrat.', lim: 'Brezplačni klici AI so za zdaj porabljeni. Poskusi čez nekaj minut ali jutri.',
};
export class AiError extends Error { constructor(c, t) { super(t || TEXT[c]); this.code = c; } }
export const imaAI = () => !!S.key;

async function modeli(key) {
  if (S.models && Date.now() - S.models.at < 6048e5) return S.models.l;
  try {
    const r = await fetch(API + 'models?pageSize=1000', { headers: { 'x-goog-api-key': key }, signal: AbortSignal.timeout(12000) });
    if (!r.ok) return ZNANI;
    const L = ((await r.json()).models || []).map(m => m.name.match(/^models\/(gemini-(\d+(?:\.\d+)?)-flash(-lite)?)$/)).filter(Boolean).sort((a, b) => b[2] - a[2]);
    const l = [...L.filter(m => !m[3]).slice(0, 2), ...L.filter(m => m[3]).slice(0, 2), ...L.filter(m => !m[3]).slice(2, 4)].map(m => m[1]);
    if (!l.length) return ZNANI;
    S.models = { at: Date.now(), l }; save(); return l;
  } catch { return ZNANI; }
}
export function izJson(t) {
  t = t.replace(/```(?:json)?/g, '').trim(); const a = t.search(/[[{]/); if (a < 0) return;
  const e = Math.max(t.lastIndexOf(']'), t.lastIndexOf('}')); try { return JSON.parse(t.slice(a, e + 1)); } catch { }
}
const blok = {};
export async function vprasaj({ text, parts = [], schema, hitro = false, key = S.key }) {
  if (!key) throw new AiError('no');
  if (navigator.onLine === false) throw new AiError('net');
  let L = await modeli(key); if (hitro) L = [...L.filter(m => /lite/.test(m)), ...L.filter(m => !/lite/.test(m))];
  let last = new AiError('lim'), plain = false;
  for (let i = 0; i < L.length; i++) {
    const m = L[i]; if (blok[m] > Date.now()) continue;
    const body = { contents: [{ role: 'user', parts: [...parts, { text }] }] };
    if (schema && !plain) body.generationConfig = { responseMimeType: 'application/json', responseSchema: schema };
    let r; try { r = await fetch(API + 'models/' + m + ':generateContent', { method: 'POST', headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key }, body: JSON.stringify(body), signal: AbortSignal.timeout(75000) }); }
    catch (e) { if (e.name === 'TimeoutError') { last = new AiError('busy'); continue; } throw new AiError('net'); }
    if (r.ok) {
      const j = await r.json().catch(() => ({})), t = (j.candidates?.[0]?.content?.parts || []).filter(p => !p.thought).map(p => p.text || '').join('').trim();
      const x = schema ? izJson(t) : t; if (!x) { last = new AiError('bad'); continue; } return x;
    }
    const e = (await r.json().catch(() => ({}))).error || {}, msg = String(e.message || '');
    if (/API_KEY_INVALID/.test(JSON.stringify(e)) || r.status === 401 || /api key (not valid|expired)/i.test(msg)) throw new AiError('key');
    if (r.status === 400 && schema && !plain) { plain = true; i--; continue; }
    if (r.status === 429) { blok[m] = Date.now() + (/PerDay|limit: 0/i.test(JSON.stringify(e)) ? 36e5 : 6e4); last = new AiError('lim'); continue; }
    if (r.status === 403) { last = new AiError('key', 'Gemini zavrača ta ključ: ' + msg.slice(0, 140)); continue; }
    last = new AiError(r.status >= 500 ? 'busy' : 'bad');
  }
  throw last;
}

const s = { type: 'STRING' }, n = { type: 'NUMBER' }, arr = items => ({ type: 'ARRAY', items });
const obj = (properties, required = Object.keys(properties)) => ({ type: 'OBJECT', properties, required });
const SHEMA = obj({
  ime: s, opis: s, vrsta: { type: 'STRING', enum: ['sladko', 'glavno', 'predjed'] }, minut: n, tezavnost: n, porcije: n,
  sestavine: arr(obj({ id: s, ime: s, kolicina: n, enota: s, nadomestki: arr(s), nujno: { type: 'BOOLEAN' } })),
  oprema: arr(s), koraki: arr(obj({ naslov: s, besedilo: s, sestavine: arr(s), minut: n, namig: s })),
  resitve: arr(s), slika_en: arr(s), druge_ideje: arr(s),
});
const PRAVILA = `Si izkušen domač kuhar in pišeš v slovenščini za hobi kuharja, ki ima rad preproste jedi.
Pravila za recept:
- kuhar je začetnik: izberi najbolj preprosto preverjeno domačo različico; če pa sam želi nekaj zapletenega, mu daj res zahtevnejšo jed, razloženo zelo jasno; razmerja in temperature morajo biti pravilna
- nič posebnega: samo poceni, vsakdanje sestavine, ki jih ima vsaka slovenska trgovina in večina ljudi doma; nobenih eksotičnih ali dragih stvari
- jed mora biti res okusna: povej, kje nastane okus (dobro zapeci, dosoli na koncu, kaj kislega ali masla za konec)
- največ 9 sestavin (brez soli, popra in olja; pri zahtevnejši jedi 12), čim manj posode, nič, kar zahteva spretnost
- brez kuharskih izrazov (blanširaj, deglaziraj, reduciraj, al dente); povej z navadnimi besedami, na kateri ogenj in kaj se mora videti
- želja je lahko narekovana in ima napake pri prepoznavi; razberi smisel. Če je nejasna, izberi najbolj priljubljeno domačo jed, ki ustreza
- samo sestavine iz običajne slovenske trgovine, merske enote g, ml, kos, žlica, žlička, strok, ščepec
- količina je število (za "po okusu" daj 0 in enoto "po okusu")
- vsaka sestavina ima kratek id (npr. "maslo") in 1 do 3 konkretne nadomestke z razmerjem; če nadomestka res ni, prazen seznam
- koraki: 3 do 9, v vsakem eno opravilo, naslov do 4 besede v velelniku, besedilo 1 do 3 kratke povedi, kaj vidiš ali vonjaš, ko je prav; "sestavine" so id-ji, ki jih v koraku rabiš; "minut" samo, kadar se meri čas, sicer 0; namig lahko prazen
- tezavnost 1 do 3, največ 3 samo, če drugače ne gre
- pri mesu, ribah in jajcih napiši varno pečenost (piščanec 74 °C v sredini)
- resitve: 1 do 2 povedi v obliki "Če ..., naredi ..."
- slika_en: 2 angleški imeni jedi za iskanje fotografije, najprej natančno, nato splošno
- druge_ideje: 3 imena drugih jedi, ki ustrezajo isti želji
- besedilo naj bo naravno in brez pretiravanja`;

function vRecept(x) {
  if (!x?.ime || !x.koraki?.length || !x.sestavine?.length) throw new AiError('bad');
  const ids = new Set();
  const ses = x.sestavine.map((a, i) => { let id = String(a.id || 's' + i).toLowerCase().replace(/[^a-z0-9čšž]/g, '') || 's' + i; while (ids.has(id)) id += i; ids.add(id); return { id, star: a.id, ime: a.ime, q: +a.kolicina || 0, e: a.enota || '', sub: (a.nadomestki || []).filter(Boolean), nujno: !!a.nujno }; });
  return {
    id: 'ai' + Date.now().toString(36), ai: true, ime: x.ime, opis: x.opis || '', vrsta: x.vrsta || 'glavno', cas: +x.minut || 30, tez: Math.min(3, Math.max(1, Math.round(x.tezavnost) || 1)), por: Math.max(1, Math.round(x.porcije) || 2),
    ses: ses.map(({ star, ...a }) => a), oprema: x.oprema || [], resitve: x.resitve || [], ideje: x.druge_ideje || [], iskanje: x.slika_en || [x.ime],
    koraki: x.koraki.map(k => ({ h: k.naslov || '', t: k.besedilo || '', i: (k.sestavine || []).map(z => ses.find(a => a.star === z || a.id === z)?.id).filter(Boolean), m: +k.minut || 0, n: k.namig || '' })), ustvarjen: Date.now(),
  };
}
export async function novRecept(zelja, { doma = [], parts = [], bilo = [] } = {}) {
  return vRecept(await vprasaj({ parts, schema: SHEMA, text: `${PRAVILA}\n\n${S.nemara ? 'Tega NE mara in ne sme biti v jedi: ' + S.nemara + '\n' : ''}Želja: ${zelja || 'Predlagaj najboljšo jed iz sestavin na fotografiji.'}\n${parts.length ? 'Na fotografiji je, kar ima na voljo. Uporabi, kar res vidiš.\n' : ''}${doma.length ? 'Doma ima: ' + doma.join(', ') + '. Uporabi to, kadar se ujema z željo.\n' : ''}${bilo.length ? 'Te jedi je že videl in hoče nekaj DRUGEGA: ' + bilo.join(', ') + '.\n' : ''}Izberi eno jed, ki želji najbolj ustreza, in vrni cel recept kot JSON.` }));
}
export async function prilagodi(r, manjka, opis) {
  const x = vRecept(await vprasaj({ schema: SHEMA, text: `${PRAVILA}\n\nPrilagodi ta recept. ${manjka.length ? 'Teh sestavin NI in jih ne smeš uporabiti: ' + manjka.join(', ') + '.' : ''} ${opis || ''}\nOhrani jed čim bolj podobno. V opisu v eni povedi povej, kaj je drugače.\nRecept:\n${kratko(r)}` }));
  return x;
}
export const kratko = r => JSON.stringify({ ime: r.ime, porcije: r.por, sestavine: r.ses.map(a => `${a.q || ''} ${a.e} ${a.ime}`.trim()), koraki: r.koraki.map(k => k.h + ': ' + k.t) });
export const pomoc = (r, korak, q, prej = '') => vprasaj({ hitro: true, text: `Si prijazen in natančen domač kuhar. Odgovori v slovenščini, v največ 4 kratkih povedih, brez oznak za oblikovanje in brez kuharskih izrazov. Najprej povej, kaj naj naredi zdaj. Če gre za varnost hrane, bodi strog.\nRecept: ${kratko(r)}\n${korak ? 'Trenutno je pri koraku: ' + korak + '\n' : ''}${prej ? 'Pogovor do zdaj:\n' + prej + '\n' : ''}Vprašanje: ${q}` });
export const preizkusi = key => { S.models = null; return vprasaj({ text: 'Odgovori samo z besedo: deluje', hitro: true, key }); };

// Fotografija jedi: kandidati s prostih virov, najboljšo izbere AI, ker ključne besede same pogosto zgrešijo.
const get = async u => { const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw 0; return r.json(); };
async function kandidati(q) {
  const W = 'action=query&format=json&origin=*', vse = await Promise.allSettled([
    get('https://www.themealdb.com/api/json/v1/1/search.php?s=' + encodeURIComponent(q)).then(j => (j.meals || []).slice(0, 2).map(m => ({ u: m.strMealThumb, t: m.strMealThumb + '/medium', vir: 'TheMealDB', url: 'https://www.themealdb.com/meal/' + m.idMeal }))),
    get(`https://en.wikipedia.org/w/api.php?${W}&generator=search&gsrlimit=3&gsrsearch=${encodeURIComponent(q)}&prop=pageimages&piprop=thumbnail&pithumbsize=960`).then(j => Object.values(j.query?.pages || {}).filter(p => p.thumbnail).sort((a, b) => a.index - b.index).map(p => ({ u: p.thumbnail.source, t: p.thumbnail.source, vir: 'Wikipedia', url: 'https://en.wikipedia.org/?curid=' + p.pageid }))),
    get(`https://commons.wikimedia.org/w/api.php?${W}&generator=search&gsrnamespace=6&gsrlimit=8&gsrsearch=${encodeURIComponent(q + ' filetype:bitmap')}&prop=imageinfo&iiprop=url%7Cmime%7Cextmetadata&iiextmetadatafilter=Artist%7CLicenseShortName&iiurlwidth=960`).then(j => Object.values(j.query?.pages || {}).sort((a, b) => a.index - b.index).map(p => p.imageinfo?.[0]).filter(i => i && /jpe?g|png|webp/.test(i.mime)).map(i => ({ u: i.thumburl, t: i.thumburl, url: i.descriptionurl, vir: (i.extmetadata?.Artist?.value || '').replace(/<[^>]+>/g, '').trim().slice(0, 50) + ', ' + (i.extmetadata?.LicenseShortName?.value || 'Wikimedia Commons') }))),
  ]);
  return vse.flatMap(v => v.status === 'fulfilled' ? v.value : []);
}
async function majhna(u) {
  const b = await (await fetch(u, { signal: AbortSignal.timeout(12000) })).blob(), im = await createImageBitmap(b), c = document.createElement('canvas'), k = 320 / Math.max(im.width, im.height);
  c.width = im.width * k; c.height = im.height * k; c.getContext('2d').drawImage(im, 0, 0, c.width, c.height); return c.toDataURL('image/jpeg', .7).split(',')[1];
}
export async function najdiSlike(r) {
  let L = []; for (const q of r.iskanje.slice(0, 2)) { L.push(...await kandidati(q)); if (L.length > 7) break; }
  L = L.filter((a, i) => a.u && L.findIndex(b => b.u === a.u) === i).slice(0, 8);
  if (L.length < 2 || !S.key) return L;
  try {
    const ok = (await Promise.all(L.map(async a => { try { return { a, b: await majhna(a.t) }; } catch { return null; } }))).filter(Boolean);
    const parts = ok.flatMap((o, i) => [{ text: `Slika ${i}:` }, { inlineData: { mimeType: 'image/jpeg', data: o.b } }]);
    const x = await vprasaj({ parts, hitro: true, schema: obj({ vrstni_red: arr(n) }), text: `Katere slike kažejo jed "${r.ime}" (${r.iskanje.join(', ')}), pripravljeno za na mizo? Vrni številke od najlepše in najbolj ustrezne naprej. Izpusti slike z napačno jedjo, ljudmi, embalažo ali besedilom. Če ni nobena prava, vrni prazen seznam.` });
    return (x.vrstni_red || []).map(i => ok[i]?.a).filter(Boolean);
  } catch { return L; }
}
export const imena = () => RECEPTI.map(r => r.ime);
