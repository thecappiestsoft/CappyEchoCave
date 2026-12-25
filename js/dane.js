/* CappyEchoCave – komnaty, motywy i porównywanie kształtu melodii. Czysta matematyka.
   Motyw to napis: cyfry 1–8 to kryształy (do–do), „_” wydłuża dźwięk, „~” to zjeżdżalnia między dwoma dźwiękami. */
(function (g) {
  const EC = g.EC = g.EC || {}, GAMA = EC.GAMA = [60, 62, 64, 65, 67, 69, 71, 72];
  EC.KOL = ['#e8434f', '#ff8a2b', '#ffd23c', '#8fd14f', '#1fa88d', '#7a5be0', '#ff6fb0', '#ff7a6b']; EC.NAZWY = ['do', 're', 'mi', 'fa', 'so', 'la', 'si', 'do'];
  /* napis -> [{ st, n, dl, sl? }]; dl w uderzeniach, sl – półton końca zjeżdżalni */
  EC.czytaj = s => { const w = []; for (const m of s.matchAll(/([1-8])(?:~([1-8]))?(_*)/g)) w.push({ st: +m[1] - 1, n: GAMA[m[1] - 1], dl: (m[2] ? 3 : 1) + m[3].length, ...(m[2] ? { sl: GAMA[m[2] - 1], st2: +m[2] - 1 } : {}) }); return w; };
  EC.dlugosc = m => m.reduce((s, q) => s + q.dl, 0);
  EC.KOMNATY = [
    { id: 'wejscie', t: 'Wejście|Entrance', p: 'Wysoko i nisko|High and low', bpm: 66, m: ['1_8_', '7_2_', '3_8_1_', '8_2_6_'] },
    { id: 'slizg', t: 'Zjeżdżalnia|Slide', p: 'Głos jedzie jak po zjeżdżalni|Your voice slides', bpm: 72, m: ['1~8', '7~2', '2~6 8~3', '6~1 3~8'] },
    { id: 'kukulka', t: 'Kukułka|Cuckoo', p: 'Ku-ku!|Cuck-oo!', bpm: 80, m: ['5 3', '8 6 8 6', '4 2 4', '5 5 3 3'] },
    { id: 'krysztaly', t: 'Trzy kryształy|Three crystals', p: 'Trzy dźwięki w kolejce|Three sounds in a row', bpm: 84, m: ['5 3 6', '4 6 8', '7 5 2', '5 6 8 3'] },
    { id: 'krople', t: 'Krople|Water drops', p: 'Dźwięki długie i krótkie|Long and short sounds', bpm: 92, m: ['5__3', '2 7__', '6 4 8__', '7__5 2'], rytm: 1 },
    { id: 'jezioro', t: 'Podziemne jezioro|Underground lake', p: 'W górę i w dół|Up and down', bpm: 88, m: ['1 3 5_', '8 6 4_', '2 4 6 8_', '7 5 3 5 7_'] },
    { id: 'grzyby', t: 'Świecące grzyby|Glowing mushrooms', p: 'Coraz dłuższe melodie|Longer tunes', bpm: 92, m: ['5 6 8 6_', '3 3 5 7_', '1 3 5 8 6_', '8 6 4 2 1_'] },
    { id: 'final', t: 'Komnata piosenek|Song chamber', p: 'Zaśpiewajmy całą piosenkę|Let’s sing a whole song', bpm: 96, m: ['1 2 3 1', '3 4 5_', '1 2 3 1 3 4 5_', '5 3 3 4 2 2 1 3 5_'] }
  ];
  const med = a => { const b = [...a].sort((x, y) => x - y); return b.length ? b[b.length >> 1] : 0; };
  /* najlepszy podział śladu na k równych w sobie kawałków (programowanie dynamiczne) */
  EC.podziel = (a, k) => {
    const N = Math.min(72, a.length), x = Array.from({ length: N }, (_, i) => a[Math.floor((i + .5) * a.length / N)]), mn = Math.max(1, Math.floor(N / k / 5)), K = [], S = [];
    const koszt = (i, j) => { const b = x.slice(i, j), m = med(b); return b.reduce((s, q) => s + Math.min(3, Math.abs(q - m)), 0); }, C = Array.from({ length: N + 1 }, (_, i) => Array.from({ length: N + 1 }, (_, j) => j - i >= mn ? koszt(i, j) : Infinity));
    for (let c = 0; c <= k; c++) { K.push(new Array(N + 1).fill(Infinity)); S.push(new Array(N + 1).fill(0)); } K[0][0] = 0; for (let c = 1; c <= k; c++) for (let j = 1; j <= N; j++) for (let i = 0; i < j; i++) { const v = K[c - 1][i] + C[i][j]; if (v < K[c][j]) { K[c][j] = v; S[c][j] = i; } }
    if (!isFinite(K[k][N])) return null; const w = []; let j = N; for (let c = k; c > 0; c--) { const i = S[c][j]; w.unshift({ n: med(x.slice(i, j)), dl: (j - i) / N }); j = i; } return { w, blad: K[k][N] / N };
  };
  /* ślad: półtony kolejnych ramek z głosem; wynik 0–1. Liczy się kierunek, nie oktawa ani czystość */
  EC.porownaj = (slad, motyw, rytm) => {
    if (slad.length < 8) return 0; if (motyw.some(q => q.sl != null)) { const k = motyw.length, L = slad.length; let s = 0; motyw.forEach((q, i) => { const b = slad.slice(Math.floor(L * i / k), Math.floor(L * (i + 1) / k)), z = Math.max(2, Math.floor(b.length / 4)), d = med(b.slice(-z)) - med(b.slice(0, z)), e = Math.sign(q.sl - q.n); s += d * e > 2 ? 1 : d * e > 1 ? .5 : 0; }); return s / k; }
    const p = EC.podziel(slad, motyw.length); return p ? EC.nuty(p.w, motyw, rytm) * (p.blad > 1.4 ? .6 : 1) : 0;
  };
  /* te same liczby nut (z kryształów albo z podziału głosu) */
  EC.nuty = (a, b, rytm) => {
    if (a.length !== b.length) { const n = Math.min(a.length, b.length); if (n < 2) return 0; return EC.nuty(a.slice(0, n), b.slice(0, n)) * n / Math.max(a.length, b.length); } if (b.length < 2) return 1; let s = 0, w = 0;
    for (let i = 1; i < b.length; i++) { const d = b[i].n - b[i - 1].n, q = a[i].n - a[i - 1].n, wg = d ? 1 : .5; w += wg; s += wg * (d ? (q * Math.sign(d) > .7 ? 1 : q * Math.sign(d) > .3 ? .5 : 0) : Math.abs(q) < 1.3 ? 1 : 0); } let r = s / w;
    if (rytm && a[0].dl) { let d = 0, z = 0; for (let i = 0; i < b.length; i++) for (let j = i + 1; j < b.length; j++) if (b[i].dl !== b[j].dl) { z++; d += (a[i].dl - a[j].dl) * (b[i].dl - b[j].dl) > 0; } if (z) r = r * .7 + .3 * d / z; } return r;
  };
  EC.ocen = q => q >= .7 ? 2 : q >= .4 ? 1 : 0;
  /* rytm z klaśnięć: chwile uderzeń -> 0–1 */
  EC.rytm = (t, wz) => { if (t.length < 2 || Math.abs(t.length - wz.length) > 1) return 0; if (t.length !== wz.length) return .5; const o = a => a.slice(1).map((q, i) => q - a[i]), a = o(t), b = o(wz), sa = a.reduce((x, y) => x + y, 0), sb = b.reduce((x, y) => x + y, 0), e = a.reduce((s, q, i) => s + Math.abs(q / sa - b[i] / sb), 0); return Math.max(0, 1 - e * 1.4); };
  EC.RYTMY = [[0, 1, 2], [0, 1, 1.5, 2], [0, .5, 1, 2], [0, 1, 2, 2.5, 3], [0, .5, 1, 1.5, 2, 3], [0, 1.5, 2, 3], [0, .5, 1, 2, 2.5, 3], [0, 1, 1.5, 2, 3, 3.5, 4]];
  EC.losy = z => () => { z = (z + 0x6D2B79F5) | 0; let t = Math.imul(z ^ (z >>> 15), 1 | z); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
  if (typeof module !== 'undefined') module.exports = EC;
})(typeof window !== 'undefined' ? window : globalThis);
