/* Divide uma lista de lojas em viagens de tempo parecido. Ponto 0 = base. D: matriz de km; n: viagens; h: horas paradas por loja; vel: km/h */
(g => {
  const comp = (D, r) => { let a = 0, t = 0; for (const x of r) { t += D[a][x]; a = x; } return t + D[a][0]; };
  // melhora a ordem de uma viagem: inverte trechos e muda lojas de lugar até não ganhar mais nada
  const ordena = (D, r) => { let o = [...r], c = comp(D, o);
    for (let ok = 1; ok;) { ok = 0;
      for (let i = 0; i < o.length; i++) for (let j = 0; j < o.length; j++) if (i !== j) {
        const t = [[...o.slice(0, i), ...o.slice(i, j + 1).reverse(), ...o.slice(j + 1)]]; if (j < i) t.length = 0;
        const n = [...o], [x] = n.splice(i, 1); n.splice(j, 0, x); t.push(n);
        for (const q of t) { const d = comp(D, q); if (d < c - .01) { o = q; c = d; ok = 1; } } } }
    return o; };
  const divide = (D, n, h, vel) => {
    const N = D.length - 1; n = Math.min(n, N); let s = 7; const al = () => (s = s * 16807 % 2147483647) / 2147483647, it = k => al() * k | 0;
    const hora = r => comp(D, r) / vel + h * r.length;
    // manda a viagem mais longa; depois a soma e a diferença entre elas
    const nota = W => { let M = 0, m = 1e9, t = 0; for (const w of W) { t += w; if (w > M) M = w; if (w < m) m = w; } return M + .5 * t / n + .15 * (M - m); };
    let melhor = null, bn = 1e9;
    for (let v = 0; v < 6; v++) {
      const l = Array.from({ length: N }, (_, i) => i + 1).sort((a, b) => D[0][b] - D[0][a]);
      // sementes: lojas longe da base e longe umas das outras; o resto entra onde aumenta menos o caminho
      const R = [], usa = new Set(), bota = x => { R.push([x]); usa.add(x); }; bota(v % 2 ? 1 + it(N) : l[0]);
      while (R.length < n) bota(l.filter(x => !usa.has(x)).sort((a, b) => Math.min(...R.map(r => D[r[0]][b])) - Math.min(...R.map(r => D[r[0]][a])))[0]);
      for (const x of l) if (!usa.has(x)) { const k = R.map((r, i) => [D[r[0]][x], i]).sort((a, b) => a[0] - b[0])[0][1]; R[k].push(x); }
      for (let i = 0; i < n; i++) R[i] = ordena(D, R[i].slice(0, 200));
      let W = R.map(hora), c = nota(W), B = R.map(r => [...r]), bc = c; const V = 45000;
      for (let i = 0; i < V; i++) {
        const T = 1.2 * Math.pow(.004, i / V), a = it(n), b = it(n), A = R[a], C = R[b], m = al(); let p, q;
        if (a === b) { if (A.length < 2) continue; const i = it(A.length), j = it(A.length); if (i === j) continue;
          if (m < .5) { const u = Math.min(i, j), w = Math.max(i, j); p = [...A.slice(0, u), ...A.slice(u, w + 1).reverse(), ...A.slice(w + 1)]; } else { p = [...A]; const [x] = p.splice(i, 1); p.splice(j, 0, x); }
        } else if (m < .5) { if (A.length < 2) continue; p = [...A]; const [x] = p.splice(it(A.length), 1); q = [...C]; q.splice(it(C.length + 1), 0, x); }
        else if (m < .8) { p = [...A]; q = [...C]; const i = it(A.length), j = it(C.length);[p[i], q[j]] = [q[j], p[i]]; }
        else { const i = it(A.length + 1), j = it(C.length + 1); p = [...A.slice(0, i), ...C.slice(j)]; q = [...C.slice(0, j), ...A.slice(i)]; if (!p.length || !q.length) continue; }
        const wa = W[a], wb = W[b]; W[a] = hora(p); if (q) W[b] = hora(q); const d = nota(W);
        if (d < c || al() < Math.exp((c - d) / T)) { R[a] = p; if (q) R[b] = q; c = d; if (c < bc - 1e-9) { bc = c; B = R.map(r => [...r]); } } else { W[a] = wa; W[b] = wb; }
      }
      B = B.map(r => ordena(D, r)); const f = nota(B.map(hora)); if (f < bn - 1e-9) { bn = f; melhor = B; }
    }
    return melhor;
  };
  /* acha as lojas num texto colado: código ZBRM, nome ou cidade */
  const lista = (texto, lojas, nf, nome) => {
    const ids = new Set, duv = [], nao = [], cod = new Map(lojas.filter(s => s.cod).map(s => [String(s.cod), s]));
    const pal = (t, p) => p.length > 2 && (' ' + t.replace(/[^a-z0-9]+/g, ' ') + ' ').includes(' ' + p.replace(/[^a-z0-9]+/g, ' ').trim() + ' ');
    const acha = q => { const t = nf(q).replace(/rio grande do sul/g, ' ').trim(); if (t.replace(/[^a-z]/g, '').length < 3) return [];
      const c = lojas.filter(s => pal(t, nf(s.cidade))), n = lojas.filter(s => pal(t, nf(nome(s))) || t.length > 3 && pal(nf(nome(s)), t)), x = n.filter(s => c.includes(s)); let r = c.some(s => nf(s.cidade) === t) ? c : x.length ? x : n.length ? n : c;
      if (r.length > 1) { const e = r.filter(s => { const u = nf(s.end || '').split(','); return u[0] && pal(t, u[0].replace(/^(rua|avenida|av|rodovia|travessa)\.? /, '')); }); if (e.length) r = e; }
      return r; };
    for (const linha of String(texto).split(/\r?\n/)) { const l = linha.trim(); if (!l) continue;
      const k = (l.match(/\d{5,7}/g) || []).filter(x => cod.has(x)); if (k.length) { k.forEach(x => ids.add(cod.get(x).id)); continue; }
      const partes = l.split(/[,;\t]+/).map(x => x.trim()).filter(Boolean), cid = partes.length > 1 && partes.every(p => lojas.some(s => nf(s.cidade) === nf(p)));
      for (const p of cid ? partes : [l]) { const r = acha(p); if (r.length === 1) ids.add(r[0].id); else if (r.length) duv.push({ t: p, ids: r.map(s => s.id) }); else if (/[a-zà-ú0-9]{3}/i.test(nf(p).replace(/rio grande do sul/g, ''))) nao.push(p); } }
    return { ids: [...ids], duv, nao };
  };
  g.Divide = { divide, ordena, comp, lista };
})(self);
