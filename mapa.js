/* Desenho do mapa em blocos. Roda num Worker (sem travar a tela); se o aparelho não tiver, a página usa as mesmas funções direto. */
(g => {
  const sets = {};
  // projeta [lat, lon] para 0..1 e guarda limites de cada linha
  const prepara = (linhas, tipo) => {
    let n = 0; for (const l of linhas) n += l.length;
    const p = new Float64Array(n * 2), s = new Uint32Array(linhas.length + 1), b = new Float64Array(linhas.length * 4);
    let k = 0;
    linhas.forEach((l, i) => {
      let x0 = 9, y0 = 9, x1 = -9, y1 = -9; s[i] = k;
      for (const [a, o] of l) {
        const x = (o + 180) / 360, r = Math.sin(a * Math.PI / 180), y = .5 - Math.log((1 + r) / (1 - r)) / (4 * Math.PI);
        p[2 * k] = x; p[2 * k + 1] = y; k++;
        if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      }
      b.set([x0, y0, x1, y1], 4 * i);
    });
    s[linhas.length] = k;
    return { p, s, b, t: Uint8Array.from(tipo) };
  };
  // desenha os itens do conjunto cujo tipo está em "quais"
  const traca = (c, S, quais, q, fecha) => {
    const { p, s, b, t } = S, m = 20 / q.e; let tem = false; c.beginPath();
    for (let i = 0; i < t.length; i++) {
      if (!quais.includes(t[i]) || b[4 * i] > q.x1 + m || b[4 * i + 2] < q.x0 - m || b[4 * i + 1] > q.y1 + m || b[4 * i + 3] < q.y0 - m) continue;
      tem = true; let lx = 1e9, ly = 1e9; const f = s[i + 1] - 1;
      for (let k = s[i]; k <= f; k++) {
        const x = (p[2 * k] - q.x0) * q.e, y = (p[2 * k + 1] - q.y0) * q.e;
        if (k === s[i]) c.moveTo(x, y); else if (k < f && Math.abs(x - lx) + Math.abs(y - ly) < 1) continue; else c.lineTo(x, y);
        lx = x; ly = y;
      }
      if (fecha) c.closePath();
    }
    return tem;
  };
  // versões com menos pontos para quando o mapa está afastado (erro abaixo de meio pixel)
  const leve = (S, e) => {
    S.leves ||= {};
    const z = Math.floor(Math.log2(e / 256)); if (z >= 12) return S;
    if (S.leves[z]) return S.leves[z];
    const d = .5 / (256 * 2 ** (z + 1)), p = new Float64Array(S.p.length), s = new Uint32Array(S.s.length); let k = 0;
    for (let i = 0; i < S.t.length; i++) {
      s[i] = k; const f = S.s[i + 1] - 1; let lx = 9, ly = 9;
      for (let j = S.s[i]; j <= f; j++) { const x = S.p[2 * j], y = S.p[2 * j + 1]; if (j === S.s[i] || j === f || Math.abs(x - lx) + Math.abs(y - ly) >= d) { p[2 * k] = lx = x; p[2 * k + 1] = ly = y; k++; } }
    }
    s[S.t.length] = k; return S.leves[z] = { p: p.slice(0, 2 * k), s, b: S.b, t: S.t };
  };
  // x, y: canto em pixels do mundo no zoom z (que pode ser quebrado); w, h: tamanho em pixels de tela
  const bloco = (c, { z: zq, x, y, w, h, r, modo, estr }) => {
    const e = 256 * 2 ** zq, z = Math.round(zq), q = { x0: x / e, y0: y / e, x1: (x + w) / e, y1: (y + h) / e, e };
    c.setTransform(r, 0, 0, r, 0, 0); c.lineJoin = c.lineCap = 'round';
    const linha = (S, t, cor, w, tr) => { if (S && traca(c, leve(S, e), t, q)) { c.strokeStyle = cor; c.lineWidth = w; c.setLineDash(tr || []); c.lineCap = tr || w < 1.3 ? 'butt' : 'round'; c.lineJoin = w < 1.3 ? 'bevel' : 'round'; c.stroke(); c.setLineDash([]); } };
    const as = modo === 'asfalto', f = (a, b) => Math.max(0, Math.min(1, (zq - a) / (b - a)));   // de longe só as rodovias principais
    const suave = (a, ...v) => { if (a > 0) { c.globalAlpha = a; linha(...v); c.globalAlpha = 1; } }, perto = f(9, 10), medio = f(7.2, 8.4), menor = f(8.2, 9.4);
    c.fillStyle = '#1e355f'; c.fillRect(0, 0, w, h);
    if (sets.terra && traca(c, leve(sets.terra, e / 8), [0], q)) { c.strokeStyle = 'rgba(12,23,51,.07)'; for (const l of [38, 28, 18, 9]) { c.lineWidth = l; c.stroke(); } }
    if (sets.terra && traca(c, leve(sets.terra, e), [0], q, 1)) { c.fillStyle = '#fbfcfd'; c.fill('evenodd'); }
    
    // só asfalto: tipo das vias = piso*2 + (rua ? 1 : 0); tipo das rodovias = piso*4 + classe. Piso 0 é asfalto.
    if (as) for (const k in sets) if (k[0] === 'v') { suave(f(12.3, 13.6), sets[k], [1], '#c9d2e0', .9); suave(f(11, 12.5), sets[k], [0], '#a3b0c6', 1); }
    const E = sets.est;
    if (E && (as || estr)) { suave(as ? menor : perto, E, [2, 3], as ? '#a3b0c6' : '#e6eaf0', as ? 1 : .9); suave(medio, E, [1], as ? '#8795b0' : '#d9dfe8', as ? 1.2 : 1); linha(E, [0], as ? '#566b93' : '#c9d1dd', as ? 1.5 + .7 * f(7, 9) + f(12, 15) + 1.5 * f(14.5, 16) : 1.3 + .4 * f(7, 9) + f(12, 15) + 1.5 * f(14.5, 16)); }
  };
  // arredonda as quinas: cada dobra vira uma curva curta (no máximo 40 m para cada lado); [lat, lon] em graus
  const curva = l => {
    if (l.length < 3) return l; const o = [l[0]], C = .866;
    for (let i = 1; i < l.length - 1; i++) {
      const [a, b] = l[i - 1], [p, q] = l[i], [c, d] = l[i + 1], ux = (b - q) * C, uy = a - p, vx = (d - q) * C, vy = c - p, u = Math.hypot(ux, uy), v = Math.hypot(vx, vy);
      const co = u && v ? -(ux * vx + uy * vy) / (u * v) : 1;
      if (co > .997 || co < -.5) { o.push(l[i]); continue; }
      const s = Math.min(.45, .00036 / u), t = Math.min(.45, .00036 / v), A = [p + (a - p) * s, q + (b - q) * s], B = [p + (c - p) * t, q + (d - q) * t], n = co > .97 ? 2 : co > .8 ? 4 : 6;
      for (let k = 0; k <= n; k++) { const w = k / n, x = (1 - w) * (1 - w), y = 2 * w * (1 - w), z = w * w; o.push([x * A[0] + y * p + z * B[0], x * A[1] + y * q + z * B[1]]); }
    }
    o.push(l[l.length - 1]); return o;
  };
  const via = (j, lisa) => { const l = [], t = []; for (const q in j) for (const z of j[q]) { let y = z[0], x = z[1]; const o = [[y / 1e5, x / 1e5]]; for (let i = 2; i < z.length; i += 2) { y += z[i]; x += z[i + 1]; o.push([y / 1e5, x / 1e5]); } l.push(lisa ? curva(o) : o); t.push(+q); } return prepara(l, t); };
  const guarda = (nome, S) => { if (S) sets[nome] = S; else delete sets[nome]; };
  if (typeof document === 'undefined') {
    const fila = []; let ativo = false;
    const roda = () => { const m = fila.shift(); if (!m) { ativo = false; return; }
      const o = new OffscreenCanvas(Math.round(m.w * m.r), Math.round(m.h * m.r)); bloco(o.getContext('2d'), m); const b = o.transferToImageBitmap(); g.postMessage({ id: m.id, b }, [b]); setTimeout(roda); };
    g.onmessage = ({ data: m }) => {
      if (m.teste) { try { new OffscreenCanvas(1, 1).getContext('2d').fillRect(0, 0, 1, 1); g.postMessage({ ok: 1 }); } catch { g.postMessage({ ok: 0 }); } }
      else if (m.via) fetch('v/' + m.via + '.json?v=21').then(r => r.json()).then(j => { const S = via(j); g.postMessage({ id: m.id, b: S }, [S.p.buffer, S.s.buffer, S.b.buffer, S.t.buffer]); }).catch(() => g.postMessage({ id: m.id, b: null }));
      else if (m.nome) guarda(m.nome, m.S);
      else if (m.cancela) { const i = fila.findIndex(f => f.id === m.cancela); if (i >= 0) fila.splice(i, 1); }
      else { fila.push(m); if (!ativo) { ativo = true; setTimeout(roda); } }
    };
  } else g.Mapa = { prepara, via, curva, leve, bloco, guarda };
})(self);
