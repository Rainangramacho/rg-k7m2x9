// Regras do jogo, sem desenho nem som. A tela lê o estado da Partida e esvazia p.evs (acontecimentos para efeitos e sons).
{
const C = CASA, DIR = { R: [1, 0], L: [-1, 0], U: [0, -1], D: [0, 1] };
globalThis.sorteador = s => () => { s |= 0; s = s + 0x6D2B79F5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; };
const dist = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const escondido = e => e.fundo > 0 || e.oculto; // mergulhado ou invisível: ninguém mira nele
const id3 = e => e.id % 3; // para nem todos pularem juntos
const naTela = p => p.x > 0 && p.y > 0 && p.x < COLUNAS * C && p.y < LINHAS * C;

// Lê um mapa: caminhos suavizados em pontos a cada 8 de distância, casas de estrada e obstáculos.
const guardados = {};
globalThis.lerMapa = fase => guardados[fase] ??= montarMapa(MAPAS_SECRETOS[fase] || MAPAS[fase - 1], fase, regiaoDe(fase));
globalThis.montarMapa = (desenho, fase, regiao) => {
  const estrada = new Set(), vias = desenho.split('|').map(txt => {
    const [ini, ...passos] = txt.split(' '); let [x, y] = ini.split(',').map(Number); const cantos = [[x, y]]; estrada.add(x + ',' + y);
    { const [dx, dy] = DIR[passos[0][0]]; cantos[0] = [x - dx * 4, y - dy * 4]; } // a estrada vem de fora da tela
    const fora = (a, b) => a < 0 || b < 0 || a >= COLUNAS || b >= LINHAS;
    for (const p of passos) { const [dx, dy] = DIR[p[0]], n = +p.slice(1); for (let i = 0; i < n; i++) { x += dx; y += dy; estrada.add(x + ',' + y); } if (p === passos.at(-1) && fora(x, y)) { x -= dx; y -= dy; } cantos.push([x, y]); }
    const P = cantos.map(([a, b]) => ({ x: (a + .5) * C, y: (b + .5) * C })), crus = [P[0]], R = 34;
    for (let i = 1; i < P.length - 1; i++) {
      const a = P[i - 1], b = P[i], c = P[i + 1], la = dist(a, b), lc = dist(b, c);
      const p1 = { x: b.x + (a.x - b.x) / la * R, y: b.y + (a.y - b.y) / la * R }, p2 = { x: b.x + (c.x - b.x) / lc * R, y: b.y + (c.y - b.y) / lc * R };
      for (let k = 0; k <= 8; k++) { const t = k / 8, u = 1 - t; crus.push({ x: u * u * p1.x + 2 * u * t * b.x + t * t * p2.x, y: u * u * p1.y + 2 * u * t * b.y + t * t * p2.y }); }
    }
    crus.push(P.at(-1));
    const pts = []; let sobra = 0;
    for (let i = 1; i < crus.length; i++) {
      const a = crus[i - 1], b = crus[i], l = dist(a, b), ux = (b.x - a.x) / (l || 1), uy = (b.y - a.y) / (l || 1); let d = sobra;
      for (; d < l; d += 8) pts.push({ x: a.x + ux * d, y: a.y + uy * d, ux, uy }); sobra = d - l;
    }
    return { pts, total: (pts.length - 1) * 8, cantos };
  });
  const r = sorteador(fase * 7919), obst = new Map(), fim = vias[0].cantos.at(-1);
  const perto = (x, y) => [[1, 0], [-1, 0], [0, 1], [0, -1]].some(([a, b]) => estrada.has((x + a) + ',' + (y + b)));
  for (let y = 0; y < LINHAS; y++) for (let x = 0; x < COLUNAS; x++) {
    const k = x + ',' + y; if (estrada.has(k)) continue; const v = r();
    if (Math.abs(x - fim[0]) <= 1 && Math.abs(y - fim[1]) <= 1) obst.set(k, 'castelo'); // espaço do castelo
    else if (v < (perto(x, y) ? .1 : .3)) obst.set(k, r() < .65 ? 'arvore' : 'pedra');
  }
  // ilhas e terras de fogo: o canto longe da estrada vira mar ou lava, porque dali nenhuma torre ajudaria
  if (regiao === 4 || regiao === 5) for (let y = 0; y < LINHAS; y++) for (let x = 0; x < COLUNAS; x++) { let longe = true; for (let a = -2; a < 3; a++) for (let b = -2; b < 3; b++) if (estrada.has((x + a) + ',' + (y + b))) longe = false; if (longe && !obst.has(x + ',' + y)) obst.set(x + ',' + y, 'pedra'); }
  const noite = regiao === 6, tochas = []; if (noite && SEGREDOS[fase]?.regra !== 'breu') { // de noite, as torres longe das tochas enxergam menos
    const L = []; for (let y = 1; y < LINHAS; y++) for (let x = 0; x < COLUNAS; x++) { const k = x + ',' + y; if (!estrada.has(k) && obst.get(k) !== 'castelo' && perto(x, y)) L.push([r() - (obst.has(k) ? 1 : 0), x, y]); }
    for (const [, x, y] of L.sort((a, b) => a[0] - b[0])) if (tochas.length < 3 && tochas.every(t => Math.hypot(t.cx - x, t.cy - y) > 4.6) && Math.hypot(fim[0] - x, fim[1] - y) > 3) { obst.set(x + ',' + y, 'tocha'); tochas.push({ cx: x, cy: y, x: (x + .5) * C, y: (y + .5) * C }); }
  }
  // Reino Perdido: 3 casas com runas (10 na fase secreta, onde só dá para construir nelas), que deixam mais forte a torre construída em cima
  const runas = [], so = SEGREDOS[fase]?.regra === 'runas'; if (regiao === 7) { const L = []; for (let y = 1; y < LINHAS; y++) for (let x = 0; x < COLUNAS; x++) { const k = x + ',' + y; if (!estrada.has(k) && obst.get(k) !== 'castelo' && perto(x, y)) L.push([r(), x, y]); }
    for (const [, x, y] of L.sort((a, b) => a[0] - b[0])) if (runas.length < (so ? 10 : 3) && runas.every(t => Math.hypot(t.cx - x, t.cy - y) > (so ? 1.5 : 4)) && Math.hypot(fim[0] - x, fim[1] - y) > 3) { obst.delete(x + ',' + y); runas.push({ cx: x, cy: y, x: (x + .5) * C, y: (y + .5) * C }); }
  }
  return { fase, regiao, vias, estrada, obst, tochas, noite, runas, fim: vias[0].pts.at(-1) };
};
globalThis.naVia = (via, d) => via.pts[Math.max(0, Math.min(via.pts.length - 1, Math.round(d / 8)))];

globalThis.RUNA = .2; // quanto a runa aumenta o dano da torre, ou a força do farol
globalThis.LUZ = 200; // até onde a tocha e o castelo iluminam
// Nas ilhas com dois caminhos, uma onda a cada três vem com a maré alta. Devolve o caminho coberto, ou -1.
globalThis.mareDe = (fase, i) => regiaoDe(fase) === 5 && i > 0 && i % 3 === 2 && lerMapa(fase).vias.length > 1 ? Math.floor(i / 3) % 2 : -1;
globalThis.totalOndas = fase => fase > 70 ? Math.min(18, 5 + Math.round(nivelFase(fase) * .28)) : 5 + Math.round(fase * .28);
// Onda i (a partir de 0): lista de grupos { tipo, n, cada, espera, via }
globalThis.montarOnda = (fase, i, modo = 'normal') => {
  const reg = regiaoDe(fase), nivel = nivelFase(fase), k = (nivel - 1) % 10 + 1, r = sorteador(fase * 1000 + i * 17 + 5), n = totalOndas(fase), sem = modo === 'infinito', nv = lerMapa(fase).vias.length, el = ELENCO[reg];
  const pool = Object.keys(el).filter(id => el[id] <= k), novo = fase < 101 && (k > 1 || reg > 4) && Object.keys(el).find(id => el[id] === k);
  const prog = sem ? Math.min(1, i / 12) : i / (n - 1), grupos = []; let peso = (34 + nivel * 2.3) * (1 + .24 * Math.min(i, 30));
  const chefe = sem ? i % 10 === 9 && REGIOES[(reg + Math.floor(i / 10)) % (reg > 6 ? 8 : 7)].chefe : k === 10 && i === n - 1 && REGIOES[reg].chefe;
  if (chefe) { grupos.push({ tipo: chefe, n: 1, cada: 1, espera: 3, via: 0 }); peso *= .55; }
  const qtd = Math.min(pool.length, 1 + Math.floor(r() * 1.4 + prog * 2)), usados = new Set(), caro = (a, b) => INIMIGOS[a].ouro - INIMIGOS[b].ouro; let espera = 0;
  for (let g = 0; g < qtd; g++) {
    const sobram = pool.filter(id => !usados.has(id)).sort(caro); let cand = sobram.filter(id => INIMIGOS[id].ouro <= peso / qtd * 1.3); if (!cand.length) cand = sobram.slice(0, 1);
    let tipo = cand[Math.min(cand.length - 1, Math.floor(Math.pow(r(), 1.3 - prog * .7) * cand.length))];
    if (g === 0 && novo && (i === 1 || i === Math.floor(n * .7))) tipo = novo; // o inimigo que estreia na fase sempre aparece
    usados.add(tipo);
    const e = INIMIGOS[tipo], q = Math.max(1, Math.min(26, Math.round(peso / qtd / e.ouro))), cada = Math.max(.35, 34 / e.vel * (1.5 - prog * .5) + e.ouro * .025);
    grupos.push({ tipo, n: q, cada, espera, via: nv > 1 ? (i + g) % nv : 0 }); espera += Math.min(12, q * cada * .6) + 1.5;
  }
  const m = mareDe(fase, i); if (m >= 0) for (const g of grupos) g.via = 1 - m;
  return grupos;
};

// Todo o ouro que os inimigos da fase pagariam, para a regra do Cofre Congelado
const ouroDaFase = (fase, modo) => { let s = 0; for (let i = 0; i < totalOndas(fase); i++) for (const g of montarOnda(fase, i, modo)) s += g.n * INIMIGOS[g.tipo].ouro * PAGA; return s; };

globalThis.graus = (m, id) => m?.[id] || 0;
globalThis.fatorMagia = g => ({ efeito: 1 + .25 * ((g > 0) + (g > 2)), recarga: (g > 1 ? .85 : 1) * (g > 3 ? .8 : 1) });

globalThis.Partida = class {
  constructor({ fase, modo = 'normal', melhorias = {}, heroi = 'aldric', nivelHeroi = 1, liberadas = fase, forca, fim, ajudante }) {
    Object.assign(this, { fase, modo, melhorias, liberadas, mapa: lerMapa(fase), regra: SEGREDOS[fase]?.regra, base: (forca ?? forcaDe(fase, modo)) * vidaDoModo(modo, fase), fim: fim ?? fimDe(fase), ondas: modo === 'infinito' ? Infinity : totalOndas(fase) });
    this.vidasMax = this.vidas = MODOS[modo].vidas + (modo === 'heroico' ? 0 : 2 * graus(melhorias, 'muralha'));
    if (this.regra === 'umavida') this.vidasMax = this.vidas = 1;
    this.ouro = Math.min(420, 170 + nivelFase(fase) * 7) + 25 * graus(melhorias, 'cofres'); if (this.regra === 'ouro') this.ouro += Math.round(ouroDaFase(fase, modo) * .5 / 50) * 50;
    this.gerado = this.ouro; this.vendido = 0; // para saber quanto do ouro sobrou no fim
    // pronto = hora em que a próxima onda vem sozinha
    Object.assign(this, { t: 0, onda: 0, pronto: Infinity, fila: [], inimigos: [], torres: [], aliados: [], tiros: [], pocas: [], armas: [], mortos: [], evs: [], acoes: [], estado: 'jogando', abates: 0, chefes: 0, vistos: new Set(), furia: 0, id: 0, recargaHeroi: 0 });
    this.magias = Object.fromEntries(Object.keys(MAGIAS).filter(m => this.regra !== 'semmagia' && MAGIAS[m].fase <= liberadas).map(m => [m, 0]));
    const h = HEROIS[heroi], p = naVia(this.mapa.vias[0], this.mapa.vias[0].total * .55);
    this.heroi = this.aliado({ heroi, x: p.x, y: p.y, ...forcaHeroi(heroi, nivelHeroi, melhorias), tiro: h.tiro, magico: h.magico, revive: 15 }); if (this.regra === 'semheroi') { this.semHeroi = true; this.heroi.morto = Infinity; }
    const gr = ALIADOS[ajudante] ? graus(melhorias, ajudante) : 0, A = ALIADOS[ajudante]; this.ajudante = gr ? { id: ajudante, x: p.x - 40, y: p.y + 20, dir: 1, esp: 1, bate: 0, voa: A.voa, forca: (1 + (gr > 1 ? .3 : 0) + (gr > 3 ? .4 : 0)), rapido: gr > 2 ? 1.2 : 1, vel: A.vel * (gr > 2 ? 1.2 : 1), alvo: null } : null;
  }
  sobra() { return Math.max(0, Math.min(1, (this.ouro - this.vendido) / this.gerado)); } // o ouro de torre vendida não conta
  ev(tipo, x, y, extra) { if (this.evs.length < 400) this.evs.push({ tipo, x, y, ...extra }); }
  aliado(o) { const a = { id: ++this.id, max: o.vida, bx: o.x, by: o.y, esp: 0, morto: 0, dir: 1, alvo: null, vel: 90, ...o }; this.aliados.push(a); return a; }
  depois(t, f) { this.acoes.push({ t: this.t + t, f }); }

  // ---- torres ----
  cheio() { return this.regra === 'cinco' && this.torres.length >= 5; }
  runa(cx, cy) { return this.mapa.runas.some(r => r.cx === cx && r.cy === cy); }
  livre(x, y) { const k = x + ',' + y; return x >= 0 && y >= 0 && x < COLUNAS && y < LINHAS && (this.regra !== 'runas' || this.runa(x, y)) && !this.mapa.estrada.has(k) && !this.mapa.obst.has(k) && !this.torres.some(t => t.cx === x && t.cy === y); }
  preco(tipo, nivel = 1, esp = 0) { const T = TORRES[tipo], c = nivel > 3 ? T.esp[esp].custo : T.n[nivel - 1].custo; return Math.round(c * (graus(this.melhorias, tipo) > 3 ? .88 : 1) / 5) * 5; }
  escuro(cx, cy) { const L = this.mapa.tochas, x = (cx + .5) * C, y = (cy + .5) * C; return this.mapa.noite && ![...L, this.mapa.fim, ...this.torres.filter(t => t.tipo === 'farol')].some(t => Math.hypot(t.x - x, t.y - y) < LUZ); }
  farolDe(cx, cy) { let m = null; for (const t of this.torres) if (t.tipo === 'farol' && (t.cx !== cx || t.cy !== cy) && Math.hypot(t.cx - cx, t.cy - cy) * C <= t.a.alc && (!m || t.a.forte > m.a.forte || t.a.forte === m.a.forte && t.a.ritmo)) m = t; return m; }
  iluminar() { // um farol mudou: refaz os números das outras torres
    for (const t of this.torres) if (t.tipo !== 'farol') { t.a = this.atributos(t.tipo, t.nivel, t.esp, t.cx, t.cy); if (t.tipo === 'quartel') for (const a of this.aliados) if (a.torre === t) a.dano = t.a.dano; }
  }
  atributos(tipo, nivel, esp, cx, cy) {
    const T = TORRES[tipo], a = { ...(nivel > 3 ? T.esp[esp] : T.n[nivel - 1]) }, g = graus(this.melhorias, tipo), f = 1 + (g > 0 ? .1 : 0) + (g > 2 ? .15 : 0);
    if (cx != null && this.runa(cx, cy)) { a.runa = true; a.dano *= 1 + RUNA; if (a.vida) a.vida *= 1 + RUNA; if (a.forte) a.forte *= 1 + RUNA; } a.dano *= f; if (a.vida) a.vida *= f; if (g > 1) a.alc *= 1.08; if (tipo === 'farol') { a.forte *= f; a.longe *= f; if (a.ritmo) a.ritmo *= f; return a; }
    if (cx != null && tipo !== 'quartel' && this.escuro(cx, cy)) a.alc *= .78; const L = cx != null && this.farolDe(cx, cy)?.a; if (L) { a.dano *= 1 + L.forte; a.luz = L.forte; if (tipo !== 'quartel') { a.alc *= 1 + L.longe; if (L.ritmo) a.cad /= 1 + L.ritmo; } } return a;
  }
  construir(tipo, cx, cy, gratis) {
    const c = this.preco(tipo); if (this.estado !== 'jogando' || this.cheio() || TORRES[tipo].fase > this.liberadas || !this.livre(cx, cy) || (!gratis && this.ouro < c)) return null;
    if (!gratis) this.ouro -= c;
    const t = { id: ++this.id, tipo, cx, cy, x: (cx + .5) * C, y: (cy + .5) * C, nivel: 1, esp: null, gasto: c, rec: 0, mira: 'primeiro', ang: -.5, trava: 0, tirou: 9, abates: 0, feito: 0, a: this.atributos(tipo, 1, null, cx, cy) };
    this.torres.push(t); if (tipo === 'quartel') this.tropa(t); if (tipo === 'farol') this.iluminar(); this.ev('construir', t.x, t.y, { torre: tipo }); return t;
  }
  podeEsp() { return this.liberadas >= FASE_ESP; }
  evoluir(t, esp) {
    const n = t.nivel + 1; if (n > 4 || (n === 4 && (esp == null || !this.podeEsp()))) return false; const c = this.preco(t.tipo, n, esp); if (this.ouro < c) return false;
    this.ouro -= c; t.gasto += c; t.nivel = n; if (n === 4) t.esp = esp; t.a = this.atributos(t.tipo, n, t.esp, t.cx, t.cy); if (t.tipo === 'quartel') this.tropa(t); if (t.tipo === 'farol') this.iluminar(); for (const o of this.armas) if (o.torre === t) o.a = t.a;
    this.ev('evoluir', t.x, t.y); return true;
  }
  valorVenda(t) { return Math.round(t.gasto * (.7 + .07 * graus(this.melhorias, 'obras'))); }
  vender(t) { this.ouro += this.valorVenda(t); this.vendido += this.valorVenda(t); this.torres = this.torres.filter(o => o !== t); for (const a of this.aliados) if (a.torre === t) a.fora = true; this.armas = this.armas.filter(a => a.torre !== t); if (t.tipo === 'farol') this.iluminar(); this.ev('vender', t.x, t.y); }
  tropa(t) {
    if (!t.ponto) { let m = null, md = 1e9; for (const v of this.mapa.vias) for (const p of v.pts) { const d = dist(p, t); if (d < md && naTela(p)) { md = d; m = p; } } t.ponto = { x: m.x, y: m.y }; }
    const meus = this.aliados.filter(a => a.torre === t);
    for (let i = 0; i < 3; i++) {
      const a = meus[i] || this.aliado({ torre: t, x: t.x, y: t.y, vida: 1, revive: 9 }), pos = [[-20, -12], [20, -10], [0, 18]][i];
      a.bx = t.ponto.x + pos[0]; a.by = t.ponto.y + pos[1]; a.max = t.a.vida; if (!a.morto) a.vida = a.max; a.dano = t.a.dano; a.cad = t.a.cad; a.cura = t.a.cura; a.giro = t.a.giro; a.arm = t.a.cura ? .4 : 0;
    }
  }
  reunir(t, x, y) { // muda o ponto de encontro do quartel para a estrada mais próxima do toque
    let m = null, md = 70; for (const v of this.mapa.vias) for (const p of v.pts) { const d = Math.hypot(p.x - x, p.y - y); if (d < md && dist(p, t) <= t.a.alc && naTela(p)) { md = d; m = p; } }
    if (!m) return false; const meus = this.aliados.filter(a => a.torre === t), vidas = meus.map(a => a.vida);
    t.ponto = { x: m.x, y: m.y }; this.tropa(t); meus.forEach((a, i) => { a.vida = vidas[i]; }); this.ev('ordem', m.x, m.y); return true;
  }

  // ---- ondas ----
  proxima() { return this.onda < this.ondas ? montarOnda(this.fase, this.onda, this.modo) : null; }
  mare() { return mareDe(this.fase, this.podeChamar() ? this.onda : Math.max(0, this.onda - 1)); }
  // a força dos inimigos cresce ao longo da fase: a primeira onda vem com a base e a última com base x fim
  forcaEm(i) { if (this.modo === 'infinito') return this.base; const q = Math.min(1, Math.max(0, i) / (this.ondas - 1)); return this.base * (1 + (this.fim - 1) * q * q); }
  get forca() { return this.forcaEm(this.onda - 1); }
  podeChamar() { return this.estado === 'jogando' && this.onda < this.ondas && (!this.onda || this.pronto < Infinity && !this.fila.length); }
  bonus() { return this.onda && this.pronto < Infinity ? Math.round(Math.max(0, this.pronto - this.t) * 1.2) : 0; }
  chamarOnda(auto) {
    if (!auto && !this.podeChamar()) return false; const g = this.proxima(); if (!g) return false; this.ponto = this.guardar();
    if (!auto && this.onda) { const b = this.bonus(); this.ouro += b; this.gerado += b; this.ev('cedo', 0, 0, { valor: b }); }
    const i = this.onda++; let fim = this.t;
    for (const s of g) for (let k = 0; k < s.n; k++) { const t = this.t + s.espera + k * s.cada; this.fila.push({ t, tipo: s.tipo, via: s.via, onda: i }); fim = Math.max(fim, t); }
    this.fila.sort((a, b) => a.t - b.t); this.pronto = this.onda < this.ondas ? fim + (this.regra === 'sempausa' ? 3 : 16) : Infinity;
    this.ev('onda', 0, 0, { n: this.onda, chefe: g.some(s => INIMIGOS[s.tipo].chefe) }); return true;
  }
  nascer(tipo, via, d = 0, onda = 0, filho) {
    const I = INIMIGOS[tipo], cresc = this.modo === 'infinito' ? (1 + .06 * onda) * Math.pow(1.045, Math.max(0, onda - 8)) : 1 + .05 * onda, F = I.chefe ? Math.sqrt(this.base * this.forcaEm(onda)) : this.forcaEm(onda), v = I.vida * F * cresc, id = ++this.id;
    const e = { id, tipo, I, via, d, onda, forca: F, vida: v, max: v, off: I.chefe ? 0 : ((id * 37) % 41 - 20) * .8, esp: 0, lento: 0, lentoT: 0, gelo: 0, atordoa: 0, ven: 0, venT: 0, fogo: 0, fogoT: 0, quebra: 0, rel: 3 + id % 3, oculto: !!I.oculta, fundo: 0, mer: id % 3, filho, dir: 1, dor: 0, anda: id * 13 % 60 };
    if (I.escudo) { e.esc = e.escM = v * I.escudo[0]; e.ult = -99; }
    this.situar(e); this.inimigos.push(e); if (!this.vistos.has(tipo)) { this.vistos.add(tipo); this.ev('novo', 0, 0, { inimigo: tipo }); } return e;
  }
  situar(e) { const p = naVia(this.mapa.vias[e.via], e.d); e.x = p.x - p.uy * e.off; e.y = p.y + p.ux * e.off; if (Math.abs(p.ux) > .3) e.dir = p.ux > 0 ? 1 : -1; e.ux = p.ux; e.uy = p.uy; }
  falta(e) { return this.mapa.vias[e.via].total - e.d; }

  // ---- dano ----
  ferir(e, dano, tipo, op = {}) { // tipo: fis, mag ou puro (ignora defesas)
    if (e.vida <= 0 || e.caido > 0 || e.fundo > 0) return; e.oculto = false; if (tipo === 'mag' && e.I.imune) { if (!(e.avisa > this.t)) { e.avisa = this.t + 1.2; this.ev('imune', e.x, e.y, { alto: e.I.raio * 4 }); } return; } const q = e.quebra > 0 ? .5 : 1;
    if (tipo === 'fis' && !op.fura) dano *= 1 - (e.I.arm || 0) * q; else if (tipo === 'mag') dano *= 1 - (e.I.res || 0) * q;
    if (e.escM) { e.ult = this.t; if (e.esc > 0) { const q = Math.min(e.esc, dano); e.esc -= q; dano -= q; if (op.torre) op.torre.feito += q; if (e.esc <= 0) this.ev('quebrou', e.x, e.y, { alto: e.I.raio * 1.6 }); if (dano <= 0) return; } }
    if (op.torre) op.torre.feito += Math.min(dano, e.vida); e.vida -= dano; e.dor = .1; if (e.vida <= 0) this.morrer(e, op.torre);
  }
  morrer(e, torre) {
    e.vida = 0;
    if (e.I.renasce && !e.voltou) { e.voltou = true; e.vida = e.max * .5; e.atordoa = e.caido = 1.3; e.venT = e.fogoT = 0; this.ev('ossos', e.x, e.y); return; }
    e.fora = true; this.abates++; if (torre) torre.abates++; if (e.I.chefe) this.chefes++;
    if (!e.filho && this.regra !== 'ouro') { const g = Math.max(1, Math.round(e.I.ouro * PAGA * (1 + .04 * graus(this.melhorias, 'saque')) * (1 + (e.venT > 0 && e.venOuro || 0)))) + (e.roubo || 0); this.ouro += g; this.gerado += g - (e.roubo || 0); this.ev('ouro', e.x, e.y, { valor: g }); }
    if (!e.filho && !e.I.chefe && !['caveira', 'catapulta'].includes(e.tipo) && naTela(e)) this.mortos.push({ x: e.x, y: e.y, d: e.d, via: e.via, onda: e.onda, max: e.max, t: 9 }); // o necromante pode trazer de volta
    this.ev('morte', e.x, e.y, { inimigo: e.tipo, dir: e.dir, voa: e.I.voa });
    if (e.I.filhos) for (let i = 0; i < e.I.filhos[1]; i++) this.nascer(e.I.filhos[0], e.via, Math.max(0, e.d - 12 + i * 12), e.onda, true);
    if (e.venT > 0 && e.contagio) this.pocas.push({ x: e.x, y: e.y, r: 60, t: 2, dura: 2, dps: e.ven * .8, contagio: true, torre: e.venTorre });
  }
  noRaio(x, y, r, chao) { return this.inimigos.filter(e => e.vida > 0 && !(e.fundo > 0) && !(chao && e.I.voa) && Math.hypot(e.x - x, e.y - y) <= r + e.I.raio * .5); }
  esfriar(e, f, t, congela) {
    if (e.I.semgelo) return; if (e.I.chefe) f *= .5; if (e.lentoT <= 0 || f >= e.lento) e.lento = f; e.lentoT = Math.max(e.lentoT, t);
    if (congela && !(e.imune > this.t)) { e.gelo = congela * (e.I.chefe ? .3 : 1); e.imune = this.t + e.gelo + 2; }
  }
  atordoar(e, t) { if (e.imuneA > this.t) return; e.atordoa = Math.max(e.atordoa, t * (e.I.chefe ? .3 : 1)); e.imuneA = this.t + t + 1.6; }
  explodir(x, y, r, dano, tipo, op) {
    for (const e of this.noRaio(x, y, r, op.chao)) { this.ferir(e, dano * (Math.hypot(e.x - x, e.y - y) < r * .5 ? 1 : .7), tipo === 'fis' && e.I.casco ? 'puro' : tipo, op); if (op.atordoa) this.atordoar(e, op.atordoa); if (op.queima && !(tipo === 'mag' && e.I.imune)) { e.fogo = Math.max(e.fogoT > 0 ? e.fogo : 0, op.queima); e.fogoT = 3; } }
  }

  escolher(t, n = 1) {
    const T = TORRES[t.tipo], L = this.inimigos.filter(e => e.vida > 0 && !(e.caido > 0) && !escondido(e) && (T.ar || !e.I.voa) && Math.hypot(e.x - t.x, e.y - t.y) <= t.a.alc && e.x > -20 && e.y > -20 && e.x < COLUNAS * C + 20 && e.y < LINHAS * C + 20); if (!L.length) return L;
    const nota = t.mira === 'forte' ? e => -e.vida : t.mira === 'ultimo' ? e => -this.falta(e) : t.tipo === 'gelo' ? e => this.falta(e) + (e.lentoT > .4 || e.I.semgelo ? 300 : 0) : e => this.falta(e);
    const foge = e => T.tipo === 'mag' && t.tipo !== 'gelo' && e.I.imune ? 1 : 0; return L.sort((a, b) => foge(a) - foge(b) || nota(a) - nota(b)).slice(0, n); // magia só mira em quem é imune se não houver outro
  }
  // põe uma armadilha no ponto da estrada mais longe das outras
  armadilhar(t) {
    const a = t.a; let n = 0; for (const o of this.armas) if (o.torre === t) n++; if (n >= a.guarda) return false; let m = null, melhor = 27;
    for (const v of this.mapa.vias) for (let i = t.id % 4; i < v.pts.length - 8; i += 4) { const p = v.pts[i]; if (dist(p, t) > a.alc || !naTela(p)) continue; let d = 150 - dist(p, t) * .3; for (const o of this.armas) d = Math.min(d, dist(o, p)); if (d > melhor) { melhor = d; m = p; } }
    if (!m) return true; const lado = ((t.feitas = (t.feitas || 0) + 1) % 3 - 1) * 9; this.armas.push({ x: m.x - m.uy * lado, y: m.y + m.ux * lado, t: 0, a, torre: t }); t.tirou = 0; t.ang = Math.atan2(m.y - t.y, m.x - t.x); this.ev('tiro', t.x, t.y, { torre: t.tipo }); return true;
  }
  passoArmas(dt) {
    for (const o of this.armas) {
      if ((o.t += dt) < .4 || !this.inimigos.some(e => e.vida > 0 && !e.fora && !e.I.voa && !(e.fundo > 0) && !(e.caido > 0) && Math.hypot(e.x - o.x, e.y - o.y) < 20 + e.I.raio * .3)) continue;
      o.fora = true; const a = o.a, op = { torre: o.torre };
      if (a.mina) { this.explodir(o.x, o.y, a.area, a.dano, 'fis', { ...op, chao: true }); this.ev('explosao', o.x, o.y, { r: a.area }); continue; }
      for (const e of this.noRaio(o.x, o.y, a.area, true)) { this.ferir(e, a.dano, 'fis', op); if (a.prende && e.vida > 0 && !(e.imuneA > this.t)) { this.atordoar(e, a.prende); e.laco = this.t + e.atordoa; } } this.ev('mordeu', o.x, o.y);
    }
    this.armas = this.armas.filter(o => !o.fora);
  }
  atirar(t) {
    if (t.tipo === 'armadilheiro') return this.armadilhar(t);
    if (t.tipo === 'farol' && t.a.queima) { // Luz Sagrada: pega todo mundo que está na luz
      const L = this.noRaio(t.x, t.y, t.a.alc); if (!L.length) return false; for (const e of L) { this.ferir(e, t.a.dano, 'puro', { torre: t }); e.quebra = Math.max(e.quebra, 1.4); e.fogo = Math.max(e.fogoT > 0 ? e.fogo : 0, t.a.queima); e.fogoT = 1.4; } t.tirou = 0; this.ev('sagrada', t.x, t.y, { r: t.a.alc }); return true;
    }
    const a = t.a, alvos = this.escolher(t, a.tiros || 1); if (!alvos.length) return false; const e = alvos[0], tipo = TORRES[t.tipo].tipo, y0 = t.y - 46; t.ang = Math.atan2(e.y - t.y + 26, e.x - t.x); t.tirou = 0;
    if (t.tipo === 'farol') { this.ferir(e, a.dano, 'mag', { torre: t }); this.ev('feixe', e.x, e.y - (e.I.voa ? 40 : 10), { de: { x: t.x, y: t.y - 62 } }); }
    else if (a.linha) this.tiros.push({ k: 'virote', x: t.x, y: y0 + 16, ux: Math.cos(t.ang), uy: Math.sin(t.ang), resta: a.alc + 90, vel: 900, dano: a.dano, op: { fura: a.fura, torre: t }, ja: new Set() });
    else if (a.saltos) {
      const pts = [{ x: t.x, y: y0 - 14 }], ja = new Set(); let at = e, d = a.dano;
      for (let i = 0; i < a.saltos && at; i++) {
        ja.add(at); pts.push({ x: at.x, y: at.y - (at.I.voa ? 40 : 10) }); this.ferir(at, d, 'mag', { torre: t }); if (a.atordoa) this.atordoar(at, a.atordoa); d *= .88;
        const de = at; at = this.inimigos.filter(o => o.vida > 0 && !escondido(o) && !ja.has(o) && dist(o, de) < 125).sort((p, q) => dist(p, de) - dist(q, de))[0];
      }
      this.ev('raio', e.x, e.y, { pts });
    } else if (a.pulso) { for (const o of this.noRaio(t.x, t.y, a.alc)) { this.ferir(o, a.dano, 'mag', { torre: t }); this.esfriar(o, a.lento, 1.6); } this.ev('pulso', t.x, t.y, { r: a.alc }); }
    else if (t.tipo === 'canhao' || t.tipo === 'alquimista') { // mira onde o alvo vai estar
      const voo = .35 + dist(e, t) / 520, par = e.bloq || e.gelo > 0 || e.atordoa > 0, p = naVia(this.mapa.vias[e.via], e.d + (par ? 0 : e.I.vel * (e.lentoT > 0 ? 1 - e.lento : 1) * voo));
      this.tiros.push({ k: t.tipo === 'canhao' ? 'bala' : 'frasco', x0: t.x, y0, x: t.x, y: y0, tx: p.x - p.uy * e.off, ty: p.y + p.ux * e.off, voo, t: 0, a, torre: t });
    } else for (const o of alvos) {
      const crit = a.critico && (t.n = (t.n || 0) + 1) % Math.round(1 / a.critico) === 0;
      this.tiros.push({ k: t.tipo === 'mago' ? 'orbe' : t.tipo === 'gelo' ? 'gelo' : 'flecha', x: t.x, y: y0, alvo: o, vel: t.tipo === 'arqueiro' ? 720 : 430, dano: a.dano * (crit ? 3 : 1), crit, tipo, a, torre: t });
    }
    this.ev('tiro', t.x, t.y, { torre: t.tipo }); return true;
  }
  impacto(s) {
    const a = s.a, op = { torre: s.torre };
    if (s.k === 'bala') {
      this.explodir(s.tx, s.ty, a.area, a.dano, 'fis', { ...op, atordoa: a.atordoa, chao: true }); this.ev('explosao', s.tx, s.ty, { r: a.area });
      for (let i = 0; i < (a.cacho || 0); i++) { const g = i * 6.283 / a.cacho + .7, x = s.tx + Math.cos(g) * 58, y = s.ty + Math.sin(g) * 58; this.depois(.14 + i * .05, () => { this.explodir(x, y, 52, a.dano * .45, 'fis', { ...op, chao: true }); this.ev('explosao', x, y, { r: 44, leve: true }); }); }
    } else if (s.k === 'frasco') { this.pocas.push({ x: s.tx, y: s.ty, r: a.area, t: a.poca, dura: a.poca, dps: a.dano, contagio: a.contagio, ouro: a.ouro, torre: s.torre }); this.ev('frasco', s.tx, s.ty); }
    else if (s.k === 'gelo') { for (const e of this.noRaio(s.x, s.y, a.area)) { this.ferir(e, a.dano, 'mag', op); this.esfriar(e, a.lento, 2, a.congela); } this.ev('gelar', s.x, s.y, { r: a.area }); }
    else if (a?.area) { this.explodir(s.x, s.y, a.area, s.dano, 'mag', { ...op, queima: a.queima }); this.ev('explosao', s.x, s.y, { r: a.area, fogo: true, leve: true }); }
    else if (s.k === 'flecha' && s.alvo.I.apara && !(s.alvo.gelo > 0 || s.alvo.atordoa > 0) && (s.alvo.corte = (s.alvo.corte || 0) + 1) % 2 === 0) { s.alvo.bate = .25; this.ev('aparou', s.x, s.y - 6); } // o samurai corta uma flecha sim, uma não
    else { const e = s.alvo; this.ferir(e, s.dano, s.tipo, op); if (a?.quebra) e.quebra = 4; this.ev(s.k === 'orbe' ? 'magico' : 'acerto', s.x, s.y - 10, { crit: s.crit, valor: s.crit ? Math.round(s.dano) : 0 }); }
  }

  // ---- magias e herói ----
  poder() { return 1 + .035 * (this.liberadas - 1); } // as magias acompanham o avanço na campanha
  magia(id, x, y) {
    if (!(this.magias[id] <= 0) || this.estado !== 'jogando') return false; const M = MAGIAS[id], f = fatorMagia(graus(this.melhorias, id)), n = this.poder();
    if (id === 'meteoro') for (let i = 0; i < 6; i++) {
      const g = i * 2.4, r = i ? 45 : 0, mx = x + Math.cos(g) * r, my = y + Math.sin(g) * r; this.ev('meteoro', mx, my, { atraso: i * .13 });
      this.depois(.45 + i * .13, () => { this.explodir(mx, my, M.area, M.dano * f.efeito * n / 2, 'puro', { queima: 10 * n }); this.ev('explosao', mx, my, { r: 70, fogo: true }); });
    }
    if (id === 'reforco') {
      let m = null, md = 110; for (const v of this.mapa.vias) for (const p of v.pts) { const d = Math.hypot(p.x - x, p.y - y); if (d < md) { md = d; m = p; } } if (!m) return false;
      for (const s of [-16, 16]) this.aliado({ x: m.x + s, y: m.y + s * .5, vida: M.vida * f.efeito * n * 1.2, dano: M.dano * f.efeito * n, cad: 1, ate: this.t + M.dura, milicia: true }); this.ev('reforco', m.x, m.y);
    }
    if (id === 'inverno') { for (const e of this.inimigos) if (!e.I.semgelo) e.gelo = M.dura * f.efeito * (e.I.chefe ? .5 : 1); this.ev('inverno', 0, 0); }
    this.magias[id] = M.recarga * f.recarga; return true;
  }
  moverHeroi(x, y) { const h = this.heroi; h.bx = Math.max(20, Math.min(COLUNAS * C - 20, x)); h.by = Math.max(30, Math.min(LINHAS * C - 20, y)); h.indo = true; this.soltar(h); this.ev('ordem', h.bx, h.by); }
  habilidade() {
    const h = this.heroi, d = h.dano * 4; if (this.recargaHeroi > 0 || h.morto || this.estado !== 'jogando') return false;
    if (h.heroi === 'thorin') { if (!this.inimigos.length) return false; this.furia = 8; this.ev('furia', h.x, h.y); }
    else {
      const r = { aldric: 110, liana: 280, morgana: 190 }[h.heroi], L = this.noRaio(h.x, h.y, r, h.heroi === 'aldric').slice(0, h.heroi === 'liana' ? 12 : 99); if (!L.length) return false;
      if (h.heroi === 'aldric') { for (const e of L) { this.ferir(e, d, 'fis'); this.atordoar(e, 1.5); } this.ev('giro', h.x, h.y, { r }); }
      if (h.heroi === 'liana') for (const e of L) this.tiros.push({ k: 'flecha', x: h.x, y: h.y - 20, alvo: e, vel: 700, dano: d, tipo: 'fis', crit: true });
      if (h.heroi === 'morgana') for (const e of L) { this.ferir(e, d, 'mag'); this.ev('raio', e.x, e.y, { roxo: true, pts: [{ x: e.x + 20, y: e.y - 260 }, { x: e.x, y: e.y }] }); }
    }
    this.recargaHeroi = HEROIS[h.heroi].recarga; this.ev('habilidade', h.x, h.y); return true;
  }
  soltar(a) { if (a.alvo?.bloq === a) a.alvo.bloq = null; a.alvo = null; }

  passoAliado(a, dt) {
    if (a.ate && this.t > a.ate) a.fora = true; if (a.fora) { this.soltar(a); return; }
    if (a.morto > 0) { a.morto -= dt; if (a.morto <= 0) { a.morto = 0; a.vida = a.max; if (a.torre) { a.x = a.torre.x; a.y = a.torre.y; } this.ev('volta', a.x, a.y); } return; }
    a.esp -= dt; a.bate = Math.max(0, (a.bate || 0) - dt); a.vida = Math.min(a.max, a.vida + (a.cura || (a.alvo ? 0 : a.max * .06)) * dt);
    if (a.indo) { if (this.andar(a, a.bx, a.by, dt)) a.indo = false; return; }
    if (a.alvo && (a.alvo.fora || a.alvo.vida <= 0 || escondido(a.alvo) || Math.hypot(a.alvo.x - a.bx, a.alvo.y - a.by) > 130)) this.soltar(a);
    if (!a.alvo || a.alvo.bloq !== a) { // procura alguém solto; se não há, ajuda um colega
      let m = null, mn = 1e9;
      for (const e of this.inimigos) { if (e.vida <= 0 || e.I.voa || e.I.livre || escondido(e) || !naTela(e)) continue; const d = Math.hypot(e.x - a.bx, e.y - a.by); if (d > 85) continue; const nt = d + (e.bloq && e.bloq !== a ? 500 : 0) + (e.I.chefe ? 300 : 0); if (nt < mn) { mn = nt; m = e; } }
      if (m && m !== a.alvo) { this.soltar(a); a.alvo = m; } if (m && !m.bloq && !m.I.chefe) m.bloq = a; // chefes ninguém segura
    }
    const e = a.alvo; a.mexe = false;
    if (e) {
      const lado = e.bloq === a ? 1 : -1, r = e.I.raio + 12, tx = e.x + (Math.abs(e.ux) > .3 ? e.ux * lado * r : 0) + (lado < 0 ? a.id % 3 * 9 - 9 : 0), ty = e.y + e.uy * r * lado + (lado < 0 ? 8 : 0);
      if (this.andar(a, tx, ty, dt) || Math.hypot(a.x - e.x, a.y - e.y) < r + 6) {
        a.dir = e.x > a.x ? 1 : -1;
        if (a.esp <= 0) { a.esp = a.cad; a.bate = .25; if (a.giro) for (const o of this.noRaio(a.x, a.y, 48, true)) this.ferir(o, a.dano * (1 + (this.bencao || 0)) * (o === e ? 1 : .6), 'fis'); else this.ferir(e, a.dano * (1 + (this.bencao || 0)), a.magico ? 'mag' : 'fis'); this.ev('espada', a.x, a.y); }
      }
    } else {
      this.andar(a, a.bx, a.by, dt); const x = a.tiro && a.esp <= 0 && this.noRaio(a.x, a.y, a.tiro).filter(e => !e.oculto).sort((p, q) => this.falta(p) - this.falta(q))[0];
      if (x) { a.esp = a.cad; a.bate = .25; a.dir = x.x > a.x ? 1 : -1; this.tiros.push({ k: a.magico ? 'orbe' : 'flecha', x: a.x, y: a.y - 24, alvo: x, vel: 600, dano: a.dano * (1 + (this.bencao || 0)), tipo: a.magico ? 'mag' : 'fis' }); this.ev('tiro', a.x, a.y, { torre: a.magico ? 'mago' : 'arqueiro' }); }
    }
  }
  andar(a, x, y, dt) { const d = Math.hypot(x - a.x, y - a.y), p = a.vel * dt; if (d <= p + 1) { a.x = x; a.y = y; a.mexe = false; return true; } a.x += (x - a.x) / d * p; a.y += (y - a.y) / d * p; if (Math.abs(x - a.x) > 2) a.dir = x > a.x ? 1 : -1; a.mexe = true; return false; }

  // ---- aliado da Academia ----
  passoAjudante(a, dt) {
    const A = ALIADOS[a.id], h = this.heroi, f = a.forca * this.poder(); a.esp -= dt; a.bate = Math.max(0, a.bate - dt); a.mexe = false; this.servida = null; this.bencao = a.id === 'curandeira' ? A.bencao * a.forca : 0;
    const casa = (dx, dy) => { if (Math.hypot(h.x + dx - a.x, h.y + dy - a.y) > 8) this.andar(a, h.x + dx, h.y + dy, dt); }, vale = e => e && !e.fora && e.vida > 0 && !escondido(e) && naTela(e), golpe = () => { a.esp = A.cad / a.rapido; a.bate = .25; };
    if (a.id === 'loboguerra' || a.id === 'falcao') { // persegue um inimigo por vez
      const voa = a.id === 'falcao'; if (!vale(a.alvo)) a.alvo = this.inimigos.filter(e => vale(e) && !!e.I.voa === voa).sort((p, q) => q.I.vel - p.I.vel || this.falta(p) - this.falta(q))[0]; const e = a.alvo;
      if (!e) { if (voa) this.andar(a, h.x + Math.cos(this.t) * 70, h.y + Math.sin(this.t) * 40, dt); else casa(-38, 14); return; }
      const lado = a.x < e.x ? -1 : 1, r = e.I.raio + 10; this.andar(a, e.x + lado * r, e.y + 3, dt); if (Math.hypot(a.x - e.x, a.y - e.y) < r + 12) { a.dir = -lado; if (a.esp <= 0) { golpe(); this.ferir(e, A.dano * f, 'fis', { fura: voa }); if (!voa) this.esfriar(e, .3, 1); this.ev(voa ? 'acerto' : 'espada', e.x, e.y - (voa ? 40 : 0)); } }
    } else if (a.id === 'curandeira') {
      const L = this.aliados.filter(o => !o.morto && !o.fora && o.vida < o.max * .85).sort((p, q) => p.vida / p.max - q.vida / q.max), m = L[0]; if (h.morto > 0) h.morto = Math.max(.01, h.morto - dt * .6 * a.forca);
      if (m) { if (Math.hypot(m.x - a.x, m.y - a.y) > 70) this.andar(a, m.x, m.y, dt); else { a.dir = m.x > a.x ? 1 : -1; if (a.esp <= 0) { golpe(); for (const o of this.aliados) if (!o.morto && dist(o, a) < 120) o.vida = Math.min(o.max, o.vida + o.max * A.cura * a.forca); this.ev('cura', a.x, a.y); } } } else casa(-40, 16);
    } else if (a.id === 'ferreiro') {
      const ruim = this.torres.filter(t => t.trava > 0).sort((p, q) => dist(p, a) - dist(q, a))[0]; if (ruim) a.alvo = ruim; else if (!this.torres.includes(a.alvo) || !(a.olha > this.t)) { a.olha = this.t + 6; a.alvo = this.torres.filter(t => t.tipo !== 'quartel').sort((p, q) => q.feito - p.feito)[0]; }
      const t = a.alvo; if (!t) { casa(-40, 16); return; } if (!this.andar(a, t.x - 32, t.y + 22, dt)) { a.obra = 0; return; } a.dir = 1; if (a.esp <= 0) { a.esp = .6; a.bate = .25; }
      if (t.trava > 0) { a.obra = (a.obra || 0) + dt * a.rapido; if (a.obra > .5) { a.obra = 0; t.trava = 0; this.ev('consertou', t.x, t.y); } } else this.servida = t;
    } else { // filhote de dragão: vai para onde tem mais gente junta
      if (!vale(a.alvo) || a.esp > A.cad / a.rapido - .1) { let m = null, n = 0; for (const e of this.inimigos) if (vale(e)) { const q = this.noRaio(e.x, e.y, 62).length + e.d / 1e5; if (q > n) { n = q; m = e; } } a.alvo = m; } const e = a.alvo; if (!e) { casa(-44, -6); return; }
      const lado = a.x < e.x ? -1 : 1, d = Math.hypot(a.x - e.x, a.y - e.y); if (d > 95) this.andar(a, e.x + lado * 80, e.y - 10, dt); if (d <= 110) { a.dir = -lado; if (a.esp <= 0) { golpe(); a.bate = .4; this.explodir(e.x, e.y, 62, A.dano * f, 'puro', { queima: A.queima * f }); this.ev('sopro', e.x, e.y, { de: { x: a.x - lado * 18, y: a.y - 48 } }); } }
    }
  }

  passoInimigo(e, dt) {
    const I = e.I; if (e.fundo > 0) e.fundo -= dt;
    if (e.oculto && ([...this.aliados, this.ajudante].some(a => a && !a.morto && Math.hypot(a.x - e.x, a.y - e.y) < 95) || this.mapa.tochas.some(t => dist(t, e) < 150) || this.torres.some(t => t.tipo === 'farol' && dist(t, e) < LUZ))) { e.oculto = false; this.ev('revelado', e.x, e.y); } e.dor -= dt; e.quebra -= dt; if (e.caido > 0) e.caido -= dt;
    if (e.venT > 0) { e.venT -= dt; this.ferir(e, e.ven * dt, 'puro', { torre: e.venTorre }); } if (e.fogoT > 0) { e.fogoT -= dt; this.ferir(e, e.fogo * dt * (e.I.lenha ? 2.5 : 1), 'puro'); } if (e.fora) return;
    if (I.regen && !(e.venT > 0) && !(e.fogoT > 0)) e.vida = Math.min(e.max, e.vida + I.regen * e.forca * dt);
    if (e.escM && e.esc < e.escM && this.t - e.ult > I.escudo[1]) { e.esc = e.escM; this.ev('escudo', e.x, e.y, { r: I.raio * 1.8 }); }
    if (e.gelo > 0) { e.gelo -= dt; return; } if (e.atordoa > 0) { e.atordoa -= dt; return; }
    if (e.lentoT > 0) e.lentoT -= dt; const brava = I.fera && e.vida < e.max * .5, f = (e.lentoT > 0 ? 1 - e.lento : 1) * (e.pressa > this.t ? 1.35 : 1) * (brava ? 1.6 : 1); if (brava && !e.brava) { e.brava = true; this.ev('furioso', e.x, e.y); } e.rel -= dt;
    if (I.mergulha && !e.bloq && !(e.fundo > 0) && (e.mer += dt) > I.mergulha[1] && naTela(e)) { e.mer = 0; e.fundo = I.mergulha[0]; this.ev('mergulho', e.x, e.y); } if (e.bate > 0) e.bate -= dt;
    if (I.salta && !e.bloq && (e.salto = (e.salto ?? id3(e)) + dt) > I.salta[1] && naTela(e) && this.falta(e) > I.salta[0] + 90) { const de = { x: e.x, y: e.y }; e.salto = 0; e.d += I.salta[0]; this.situar(e); this.ev('salto', e.x, e.y, { de }); }
    if (e.rel <= 0 && naTela(e)) this.poderInimigo(e, I);
    if (I.chefe) { e.esp -= dt; if (e.esp <= 0) { const L = this.aliados.filter(a => !a.morto && Math.hypot(a.x - e.x, a.y - e.y) < 80); if (L.length) { e.esp = 1.6; e.bate = .3; for (const a of L) this.ferirAliado(a, I.dano); } } }
    const a = e.bloq; if (a) {
      const d = Math.hypot(a.x - e.x, a.y - e.y); if (a.morto || a.fora || a.alvo !== e) e.bloq = null;
      else if (d < I.raio + 24) { e.esp -= dt * f; e.dir = a.x > e.x ? 1 : -1; if (e.esp <= 0) { e.esp = 1.1; e.bate = .25; this.ferirAliado(a, (I.dano || 8) * (brava ? 1.5 : 1)); if (I.suga) { e.vida = Math.min(e.max, e.vida + e.max * I.suga); this.ev('suga', e.x, e.y); } } return; } else if (d < 60) return;
    }
    e.d += I.vel * f * dt; e.anda += I.vel * f * dt; this.situar(e);
    if (e.d >= this.mapa.vias[e.via].total) { e.fora = true; e.vida = 0; this.vidas = Math.max(0, this.vidas - (I.custa || 1)); this.ev('vida', e.x, e.y, { quem: e.tipo }); if (this.vidas <= 0 && this.estado === 'jogando') { this.estado = 'derrota'; this.ev('derrota', e.x, e.y); } }
  }
  poderInimigo(e, I) {
    e.rel = 1.5;
    if (I.cura) { let q = 0; for (const o of this.noRaio(e.x, e.y, 110)) if (o !== e && o.vida < o.max) { o.vida = Math.min(o.max, o.vida + I.cura * 1.5 * e.forca); q++; } if (q) this.ev('cura', e.x, e.y); }
    if (I.rouba) { const t = (e.roubos || 0) < 3 && this.ouro > 0 && this.torres.find(t => dist(t, e) < 135); if (t) { const q = Math.min(this.ouro, I.rouba); e.roubos = (e.roubos || 0) + 1; e.roubo = (e.roubo || 0) + q; this.ouro -= q; e.rel = 4; this.ev('roubo', e.x, e.y, { valor: q }); } else e.rel = .5; }
    if (I.bomba) { e.rel = .15; const t = this.torres.find(t => t.trava <= 0 && dist(t, e) < 100); if (t) { e.fora = true; e.vida = 0; t.trava = I.bomba; t.tonta = true; this.ev('explosao', t.x, t.y - 30, { r: 60 }); return; } }
    if (I.apressa) { e.rel = .5; for (const o of this.noRaio(e.x, e.y, I.apressa)) if (!o.I.apressa && !o.I.chefe) o.pressa = this.t + .8; }
    if (I.prende && (e.vez = !e.vez)) { const [alc, n, dura, pausa] = I.prende, L = this.torres.filter(t => t.trava <= 0 && dist(t, e) < alc).sort((a, b) => dist(a, e) - dist(b, e)).slice(0, n); e.rel = pausa; e.bate = .4; for (const t of L) { t.trava = dura; t.tonta = false; t.preso = this.t + dura; this.ev('tentaculo', t.x, t.y); } return; }
    if (I.revive) { // traz de volta, onde caíram, os mortos mais perto do castelo
      const [q, pausa, alc] = I.revive, L = this.mortos.filter(m => Math.hypot(m.x - e.x, m.y - e.y) < alc).sort((a, b) => b.d - a.d).slice(0, q); if (!L.length) e.rel = .6; else { e.rel = pausa; e.bate = .4; this.ev('invocar', e.x, e.y); }
      for (const m of L) { const c = this.nascer('caveira', m.via, m.d, m.onda, true); c.max = c.vida = Math.max(c.max * .7, m.max * .4); c.atordoa = .7; this.ev('reviver', m.x, m.y); } if (L.length) this.mortos = this.mortos.filter(m => !L.includes(m));
    }
    if (I.pedra) { // a pedra cai depois de um tempo no ar, para a torre e fere quem está perto dela
      const [alc, para, pausa] = I.pedra, t = this.torres.filter(t => t.trava <= 0 && dist(t, e) < alc).sort((a, b) => dist(a, e) - dist(b, e))[0];
      if (!t) e.rel = .6; else { e.rel = pausa; e.bate = .4; e.dir = t.x > e.x ? 1 : -1; this.ev('pedra', t.x, t.y, { de: { x: e.x, y: e.y - 40 } }); this.depois(.8, () => { if (this.torres.includes(t)) { t.trava = Math.max(t.trava, para); t.tonta = true; } for (const a of this.aliados) if (!a.morto && Math.hypot(a.x - t.x, a.y - t.y) < 60) this.ferirAliado(a, I.dano * 2); this.ev('explosao', t.x, t.y, { r: 46, leve: true }); }); }
    }
    if (I.trava) { const t = this.torres.filter(t => t.trava <= 0 && dist(t, e) < 190).sort((a, b) => dist(a, e) - dist(b, e))[0]; if (t) { t.trava = I.trava; t.tonta = false; e.rel = 6; this.ev('feitico', t.x, t.y, { de: { x: e.x, y: e.y - 20 } }); } }
    if (I.abala && !(I.invoca && (e.vez = !e.vez))) { for (const t of this.torres) if (dist(t, e) < I.abala[0]) t.trava = I.abala[1]; e.rel = I.abala[2]; e.bate = .4; this.ev('abalo', e.x, e.y, { r: I.abala[0], fogo: e.tipo === 'dragao' }); }
    else if (I.invoca) { for (let k = 0; k < I.invoca[1]; k++) this.nascer(I.invoca[0], e.via, Math.max(0, e.d - 20 + k * 22), e.onda, true); e.rel = I.abala ? I.abala[2] : I.prende ? I.prende[3] * .6 : I.invoca[2]; this.ev('invocar', e.x, e.y); }
  }
  ferirAliado(a, d) { a.vida -= d * (1 - (a.arm || 0)) * Math.sqrt(this.forca); if (a.vida <= 0) { this.soltar(a); this.ev('caiu', a.x, a.y, { heroi: a.heroi }); if (a.milicia) a.fora = true; else a.morto = a.revive; } }

  passo(dt) {
    if (this.estado !== 'jogando') return; this.t += dt;
    if (this.t >= this.pronto) this.chamarOnda(true);
    while (this.fila.length && this.fila[0].t <= this.t) { const s = this.fila.shift(); this.nascer(s.tipo, s.via, 0, s.onda); }
    if (this.acoes.length) { const v = this.acoes.filter(a => a.t <= this.t); if (v.length) { this.acoes = this.acoes.filter(a => a.t > this.t); v.forEach(a => a.f()); } }
    for (const m in this.magias) if (this.magias[m] > 0) this.magias[m] -= dt; if (this.recargaHeroi > 0) this.recargaHeroi -= dt; if (this.furia > 0) this.furia -= dt;
    for (const e of [...this.inimigos]) if (!e.fora) this.passoInimigo(e, dt);
    for (const a of this.aliados) this.passoAliado(a, dt); if (this.ajudante) this.passoAjudante(this.ajudante, dt);
    for (const t of this.torres) { t.tirou += dt; if (t.trava > 0) { t.trava -= dt; continue; } if (t.tipo === 'quartel') continue; t.rec -= dt * (this.furia > 0 ? 1.5 : 1) * (this.servida && dist(t, this.servida) < ALIADOS.ferreiro.raio ? 1 + ALIADOS.ferreiro.ritmo * this.ajudante.forca : 1); if (t.rec <= 0) t.rec = this.atirar(t) ? t.a.cad : .08; }
    if (this.armas.length) this.passoArmas(dt); for (const s of this.tiros) this.passoTiro(s, dt);
    for (const p of this.pocas) { p.t -= dt; for (const e of this.noRaio(p.x, p.y, p.r, true)) if (!e.I.semveneno) { if (!(e.venT > 0) || p.dps >= e.ven) { e.ven = p.dps; e.venOuro = p.ouro; e.contagio = p.contagio; e.venTorre = p.torre; } e.venT = 1.2; } }
    if (this.mortos.length) { for (const m of this.mortos) m.t -= dt; this.mortos = this.mortos.filter(m => m.t > 0); }
    const vivo = o => !o.fora; this.tiros = this.tiros.filter(vivo); this.pocas = this.pocas.filter(p => p.t > 0); this.inimigos = this.inimigos.filter(vivo); if (this.aliados.some(a => a.fora)) this.aliados = this.aliados.filter(vivo);
    if (this.estado !== 'jogando' || this.fila.length || this.inimigos.length) return;
    if (this.onda >= this.ondas) { this.estado = 'vitoria'; this.estrelas = this.modo === 'novato' ? 1 : estrelasPor(this.vidas, this.vidasMax); this.ev('vitoria', 0, 0); }
    else if (this.pronto < Infinity && this.pronto - this.t > 8) this.pronto = this.t + 8; // limpou tudo: a próxima não demora
  }
  passoTiro(s, dt) {
    const p = s.vel * dt;
    if (s.k === 'virote') { s.x += s.ux * p; s.y += s.uy * p; s.resta -= p; for (const e of [...this.inimigos]) if (e.vida > 0 && !s.ja.has(e) && Math.hypot(e.x - s.x, e.y - 10 - s.y) < e.I.raio + 18) { s.ja.add(e); this.ferir(e, s.dano, 'fis', s.op); this.ev('acerto', e.x, e.y - 10); } if (s.resta <= 0) s.fora = true; }
    else if (s.voo) { s.t += dt; const u = Math.min(1, s.t / s.voo); s.x = s.x0 + (s.tx - s.x0) * u; s.y = s.y0 + (s.ty - s.y0) * u - Math.sin(u * Math.PI) * 90; if (u >= 1) { s.fora = true; this.impacto(s); } }
    else {
      const e = s.alvo; if (!e.fora || s.tx == null) { s.tx = e.x; s.ty = e.y - (e.I.voa ? 42 : e.I.raio * .7); } const d = Math.hypot(s.tx - s.x, s.ty - s.y);
      if (d <= p + 4) { s.fora = true; if (!e.fora || s.a?.area) { s.x = e.x; s.y = e.y; this.impacto(s); } } else { s.ux = (s.tx - s.x) / d; s.uy = (s.ty - s.y) / d; s.x += s.ux * p; s.y += s.uy * p; }
    }
  }

  // Ponto de retomada: tirado no intervalo antes de uma onda; ao voltar, ela recomeça do início.
  guardar() { return { v: 1, fase: this.fase, modo: this.modo, onda: this.onda, vidas: this.vidas, ouro: this.ouro, gerado: this.gerado, vendido: this.vendido, abates: this.abates, chefes: this.chefes, heroi: this.heroi.heroi, ajudante: this.ajudante?.id, hx: this.heroi.bx, hy: this.heroi.by, magias: { ...this.magias }, torres: this.torres.map(t => [t.tipo, t.cx, t.cy, t.nivel, t.esp, t.gasto, t.mira, t.ponto]), inimigos: this.inimigos.map(e => [e.tipo, e.via, e.d, e.vida, e.onda, e.filho, e.voltou]) }; }
  retomar(g) {
    for (const [tipo, cx, cy, nivel, esp, gasto, mira, ponto] of g.torres) {
      const t = this.construir(tipo, cx, cy, true); if (!t) continue; Object.assign(t, { nivel, esp, gasto, mira, ponto, a: this.atributos(tipo, nivel, esp, cx, cy) });
      if (tipo === 'quartel') { this.tropa(t); for (const a of this.aliados) if (a.torre === t) { a.x = a.bx; a.y = a.by; } }
    }
    this.iluminar(); Object.assign(this, { onda: g.onda, vidas: g.vidas, ouro: g.ouro, vendido: g.vendido || 0, gerado: g.gerado || g.ouro + g.torres.reduce((s, t) => s + t[5], 0), abates: g.abates, chefes: g.chefes }); for (const m in this.magias) this.magias[m] = g.magias[m] || 0;
    Object.assign(this.heroi, { x: g.hx, y: g.hy, bx: g.hx, by: g.hy }); 
    for (const [tipo, via, d, vida, onda, filho, voltou] of g.inimigos || []) { const e = this.nascer(tipo, via, d, onda, filho); Object.assign(e, { vida, voltou, max: Math.max(e.max, vida) }); }
    this.evs = []; if (this.onda) this.pronto = this.t + 12;
  }
};
}
