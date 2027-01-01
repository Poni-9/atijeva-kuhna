// Stanje na napravi. Predpona loči aplikacijo od drugih na isti domeni.
const K = 'atijeva-kuhna:v1';
const ZAC = { ime: 'ati', key: '', nemara: 'koščki paradižnika (gladka mezga ali omaka je v redu)', fav: [], doma: null, nakup: [], moji: [], imam: {}, ocene: {}, opombe: {}, skuhano: [], por: {}, glas: false };
export const S = (() => { try { return { ...ZAC, ...JSON.parse(localStorage.getItem(K) || '{}') }; } catch { return { ...ZAC }; } })();
export function save() { try { localStorage.setItem(K, JSON.stringify(S)); return true; } catch { return false; } }
// Lastne fotografije so prevelike za localStorage
const db = () => new Promise((ok, no) => { const r = indexedDB.open('atijeva-kuhna', 1); r.onupgradeneeded = () => r.result.createObjectStore('slike'); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); });
const tx = async (m, f) => { const d = await db(); return new Promise((ok, no) => { const r = f(d.transaction('slike', m).objectStore('slike')); r.onsuccess = () => ok(r.result); r.onerror = () => no(r.error); }); };
export const slike = { daj: k => tx('readonly', s => s.get(k)).catch(() => null), shrani: (k, v) => tx('readwrite', s => s.put(v, k)), brisi: k => tx('readwrite', s => s.delete(k)).catch(() => { }), vse: async () => { try { const k = await tx('readonly', s => s.getAllKeys()), v = await tx('readonly', s => s.getAll()); return Object.fromEntries(k.map((x, i) => [x, v[i]])); } catch { return {}; } } };
// Safari in aplikacija na začetnem zaslonu imata ločen localStorage, predpomnilnik pa skupen
export const prenos = {
  async shrani(k) { try { await (await caches.open('ak-prenos')).put('kljuc', new Response(k)); } catch { } },
  async daj() { try { return await (await (await caches.open('ak-prenos')).match('kljuc'))?.text() || ''; } catch { return ''; } },
};
