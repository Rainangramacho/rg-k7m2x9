// Desenha a partida: cenário pronto por baixo, personagens em ordem de profundidade e efeitos por cima.
{
const C = CASA, TAU = Math.PI * 2;
globalThis.Tela = class {
  constructor(cv) { this.cv = cv; this.g = cv.getContext('2d'); this.fx = []; this.t = 0; this.sel = null; this.treme = 0; }
  // lados: espaço dos painéis à esquerda e à direita, em px da tela
  medir(p, lados = 84) {
    const w = this.cv.clientWidth || innerWidth, h = this.cv.clientHeight || innerHeight, d = Math.min(2, devicePixelRatio || 1); this.cv.width = Math.round(w * d); this.cv.height = Math.round(h * d);
    const L = COLUNAS * C, A = LINHAS * C, e = Math.min((h - 4) / A, (w - lados * 2) / L); this.d = d; this.w = w; this.h = h; this.e = e; this.x = (w - L * e) / 2; this.y = (h - A * e) / 2; Arte.ajustar(e * d);
    this.base = Arte.canvas(this.cv.width, this.cv.height); Arte.fundo(this.base.getContext('2d'), this.cv.width, this.cv.height, { x: this.x * d, y: this.y * d, e: e * d }, p.mapa);
  }
  mundo(px, py) { return { x: (px - this.x) / this.e, y: (py - this.y) / this.e }; }
  tela(x, y) { return { x: this.x + x * this.e, y: this.y + y * this.e }; }
  add(dur, f, atraso = 0) { if (this.fx.length < 160) this.fx.push({ t: -atraso, dur, f }); }
  texto(x, y, txt, cor, tam = 20) { this.add(.9, (g, k) => { g.globalAlpha = Math.min(1, 2.4 - k * 2.4); g.font = `900 ${tam}px Nunito,sans-serif`; g.textAlign = 'center'; g.lineWidth = 5; g.strokeStyle = '#2a1a16'; g.lineJoin = 'round'; g.strokeText(txt, x, y - k * 34); g.fillStyle = cor; g.fillText(txt, x, y - k * 34); }); }
  faiscas(x, y, n, cor, forca = 60, tam = 4, sobe = 0) { const P = Array.from({ length: n }, () => { const a = Math.random() * TAU, v = forca * (.4 + Math.random() * .6); return [Math.cos(a) * v, Math.sin(a) * v * .7 - sobe, tam * (.5 + Math.random() * .7)]; }); this.add(.45, (g, k) => { g.fillStyle = cor; g.globalAlpha = 1 - k; for (const [vx, vy, r] of P) { g.beginPath(); g.arc(x + vx * k, y + vy * k + 40 * k * k, r * (1 - k * .5), 0, TAU); g.fill(); } }); }
  anel(x, y, r, cor, dur = .4, l = 6) { this.add(dur, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = cor; g.lineWidth = l * (1 - k) + 1; g.beginPath(); g.ellipse(x, y, r * (.3 + .7 * k), r * (.3 + .7 * k) * .8, 0, 0, TAU); g.stroke(); }); }
  evento(e) {
    const { x, y } = e;
    switch (e.tipo) {
      case 'explosao': { const r = e.r, c = e.fogo ? ['#ff7b22', '#ffd54a'] : ['#e8863a', '#ffe9a8']; this.add(.38, (g, k) => { g.globalAlpha = 1 - k; g.fillStyle = c[0]; g.beginPath(); g.arc(x, y - 6, r * (.35 + .6 * k), 0, TAU); g.fill(); g.fillStyle = c[1]; g.beginPath(); g.arc(x, y - 6, r * (.3 + .3 * k) * (1 - k), 0, TAU); g.fill(); }); if (!e.leve) { this.add(.8, (g, k) => { g.globalAlpha = .45 * (1 - k); g.fillStyle = '#6a5a52'; for (let i = 0; i < 5; i++) { g.beginPath(); g.arc(x + Math.cos(i * 1.3) * r * .4, y - 12 - k * 34 + Math.sin(i * 2.1) * r * .25, 10 + k * 12, 0, TAU); g.fill(); } }); } this.faiscas(x, y, e.leve ? 5 : 9, c[1], r * 1.2, 4, 20); break; }
      case 'raio': { const c = e.roxo ? '#ff8af0' : '#a8ecff', L = e.pts.map((p, i) => { if (!i) return [p]; const a = e.pts[i - 1], o = []; for (let k = 1; k < 5; k++) o.push({ x: a.x + (p.x - a.x) * k / 5 + (Math.random() - .5) * 18, y: a.y + (p.y - a.y) * k / 5 + (Math.random() - .5) * 18 }); return [...o, p]; }).flat(); this.add(.2, (g, k) => { g.globalAlpha = 1 - k * k; g.lineJoin = 'round'; for (const [cor, l] of [[c, 8], ['#fff', 3]]) { g.strokeStyle = cor; g.lineWidth = l * (1 - k * .5); if (l > 5) g.globalAlpha *= .55; g.beginPath(); L.forEach((p, i) => i ? g.lineTo(p.x, p.y) : g.moveTo(p.x, p.y)); g.stroke(); g.globalAlpha = 1 - k * k; } }); break; }
      case 'pulso': this.anel(x, y, e.r, '#dff6ff', .6, 12); break; case 'gelar': this.anel(x, y, e.r, '#c9f0ff', .35); this.faiscas(x, y - 8, 6, '#e8faff', 50, 4); break; case 'frasco': this.faiscas(x, y, 8, '#b8ea5c', 60, 5); break;
      case 'acerto': if (e.crit) { this.faiscas(x, y, 6, '#ffd54a', 60); if (e.valor) this.texto(x, y - 14, e.valor + '!', '#ffd54a', 22); } else this.faiscas(x, y, 3, '#fff2d0', 30, 3); break; case 'magico': this.faiscas(x, y, 6, '#d9a8ff', 46, 4); break; case 'espada': this.faiscas(x, y - 22, 2, '#fff', 26, 2.5); break;
      case 'ouro': this.texto(x, y - 34, '+' + e.valor, '#ffd24a', 18); break; case 'morte': { const q = Arte.quadro(e.inimigo, 0); this.add(.45, (g, k) => { g.globalAlpha = 1 - k; g.translate(x, y - (e.voa ? 40 * (1 - k) : 0)); g.scale(e.dir, 1); g.rotate(-k * 1.4); g.drawImage(q.c, q.x, q.y, q.w, q.h); }); this.faiscas(x, y - 12, 7, INIMIGOS[e.inimigo].chefe ? '#ffd54a' : '#efe6d4', INIMIGOS[e.inimigo].chefe ? 170 : 48, INIMIGOS[e.inimigo].chefe ? 9 : 5, 10); if (INIMIGOS[e.inimigo].chefe) { this.anel(x, y, 260, '#ffd54a', .9, 16); this.treme = .5; } break; }
      case 'construir': case 'vender': this.add(.5, (g, k) => { g.globalAlpha = .7 * (1 - k); g.fillStyle = '#e8dcc4'; for (let i = 0; i < 9; i++) { const a = i * TAU / 9; g.beginPath(); g.arc(x + Math.cos(a) * (24 + 26 * k), y + 14 + Math.sin(a) * (10 + 12 * k) - k * 10, 12 * (1 - k * .5), 0, TAU); g.fill(); } }); break; case 'evoluir': this.anel(x, y + 10, 60, '#ffd54a', .6, 9); this.faiscas(x, y - 30, 14, '#ffe58a', 90, 5, 50); break;
      case 'meteoro': this.add(.45, (g, k) => { const mx = x + (1 - k) * 150, my = y - (1 - k) * 520; g.lineCap = 'round'; for (const [c, l, w] of [['#ff7b2299', 100, 26], ['#ffd54a', 50, 14]]) { g.strokeStyle = c; g.lineWidth = w; g.beginPath(); g.moveTo(mx, my); g.lineTo(mx + l * .28, my - l); g.stroke(); } g.fillStyle = '#5c3a34'; g.beginPath(); g.arc(mx, my, 14, 0, TAU); g.fill(); }, e.atraso); this.treme = .35; break;
      case 'inverno': this.add(.9, (g, k) => { g.globalAlpha = .5 * (1 - k); g.fillStyle = '#d5f1ff'; g.fillRect(-900, -500, 3100, 1800); g.globalAlpha = 1 - k; g.fillStyle = '#fff'; for (let i = 0; i < 60; i++) { g.beginPath(); g.arc((i * 263 % 1700) - 200 + k * 160, (i * 151 % 760) + k * 130, 3 + i % 4, 0, TAU); g.fill(); } }); break;
      case 'ordem': this.anel(x, y, 34, '#8fe07a', .45, 6); break; case 'reforco': case 'volta': this.anel(x, y, 44, '#8fc7ff', .4); break; case 'giro': this.add(.4, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 14 * (1 - k); g.lineCap = 'round'; for (const a of [0, 2.09, 4.19]) { g.beginPath(); g.arc(x, y - 10, e.r * (.6 + .4 * k), a + k * 7, a + k * 7 + 1.3); g.stroke(); } }); break; case 'furia': this.anel(x, y, 420, '#ffb84a', .8, 16); break; case 'habilidade': this.faiscas(x, y - 30, 12, '#ffe58a', 80, 5, 30); break;
      case 'imune': this.texto(x, y - e.alto, ['Imune', 'Immune', 'Inmune'][this.lg || 0], '#d9a8ff', 17); break; case 'aparou': this.add(.22, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = '#fff'; g.lineWidth = 5 * (1 - k); g.lineCap = 'round'; g.beginPath(); g.arc(x, y - 4, 22, -2.4 + k, -.4 + k * 2); g.stroke(); }); this.faiscas(x, y - 6, 4, '#fff2b0', 40, 3); break;
      case 'pedra': this.add(.8, (g, k) => { const a = e.de, px = a.x + (x - a.x) * k, py = a.y + (y - 20 - a.y) * k - Math.sin(k * Math.PI) * 130; g.fillStyle = '#00000030'; g.beginPath(); g.ellipse(x, y + 12, 26 * k, 10 * k, 0, 0, TAU); g.fill(); g.translate(px, py); g.rotate(k * 7); Arte.ci(g, '#8f929c', 0, 0, 13, 12, 3); Arte.ci(g, '#b4b7c0', -3, -4, 4, 3, 0); }); break;
      case 'reviver': this.anel(x, y, 46, '#6dff9a', .6, 8); this.add(.7, (g, k) => { g.globalAlpha = .7 * (1 - k); g.fillStyle = '#7dffb0'; g.beginPath(); g.roundRect(x - 15 * (1 - k), y - 100, 30 * (1 - k), 104, 12); g.fill(); }); this.faiscas(x, y - 14, 9, '#b8ffcf', 60, 5, 40); break;
      case 'cura': this.anel(x, y, 110, '#8af09a', .6); break; case 'invocar': this.anel(x, y, 70, '#a06be0', .5, 9); break; case 'feitico': this.add(.4, (g, k) => { g.globalAlpha = 1 - k; g.strokeStyle = '#c56bff'; g.lineWidth = 6; g.setLineDash([12, 9]); g.beginPath(); g.moveTo(e.de.x, e.de.y); g.lineTo(x, y - 30); g.stroke(); }); break; case 'abalo': this.anel(x, y, e.r, e.fogo ? '#ff8a2a' : '#c9ecff', .6, 20); if (e.fogo) this.faiscas(x, y - 30, 24, '#ffb52e', 230, 11); this.treme = .4; break;
      case 'vida': this.texto(x, y - 60, '♥', '#ff5a4a', 34); this.treme = .25; this.fogo = 1; break; case 'ossos': case 'caiu': this.faiscas(x, y - 10, 7, '#efe8d8', 40, 4); break;
    }
  }
  barra(g, x, y, w, f, cor) { g.fillStyle = '#2a1a16'; g.beginPath(); g.roundRect(x - w / 2 - 2, y - 2, w + 4, 9, 4); g.fill(); g.fillStyle = cor; g.beginPath(); g.roundRect(x - w / 2, y, Math.max(3, w * Math.max(0, f)), 5, 2.5); g.fill(); }
  sombra(g, x, y, r) { g.fillStyle = '#00000038'; g.beginPath(); g.ellipse(x, y, r, r * .4, 0, 0, TAU); g.fill(); }
  personagem(g, tipo, x, y, dir, i, op = {}) { const q = Arte.quadro(tipo, i); g.save(); g.translate(x, y); if (op.gira) g.rotate(op.gira); if (dir < 0) g.scale(-1, 1); if (op.alfa != null) g.globalAlpha = op.alfa; g.drawImage(q.c, q.x, q.y, q.w, q.h); g.restore(); }
  inimigo(g, e) {
    const I = e.I, alto = I.voa ? 40 + Math.sin(this.t * 4 + e.id) * 4 : 0, s = Arte.escala(e.tipo), at = e.bate > 0, passo = I.voa ? this.t * 1.7 + e.id * .3 : e.anda / (30 * s); let i = at && !I.voa ? (e.bate > .12 ? 8 : 9) : Math.floor(((passo % 1) + 1) % 1 * 8);
    if ((e.gelo > 0 || e.atordoa > 0) && !at) i = 0; this.sombra(g, e.x, e.y, I.raio * 1.1);
    if (e.caido > 0) { g.save(); this.personagem(g, e.tipo, e.x, e.y, e.dir, 0, { gira: -1.4 * e.dir * Math.min(1, e.caido * 2) }); g.restore(); return; }
    this.personagem(g, e.tipo, e.x, e.y - alto, e.dir, i); const h = I.raio * 1.3 / 16;
    if (e.gelo > 0) { g.save(); g.translate(e.x, e.y - alto); g.globalAlpha = .62; Arte.sv(g, '#bdeaff', `M${-17 * h} 4L${-20 * h} ${-24 * h}L${-7 * h} ${-46 * h}L${9 * h} ${-48 * h}L${20 * h} ${-22 * h}L${16 * h} 4Z`, 2); g.restore(); }
    else if (e.lentoT > 0) { g.fillStyle = '#cdf1ff'; for (let k = 0; k < 3; k++) { const a = this.t * 2 + k * 2.1; g.beginPath(); g.arc(e.x + Math.cos(a) * I.raio, e.y - 5 - alto + Math.sin(a) * 6, 3.4, 0, TAU); g.fill(); } }
    if (e.fogoT > 0) { g.fillStyle = '#ff9a2a'; for (let k = 0; k < 3; k++) { const f = (this.t * 1.6 + k / 3) % 1; g.globalAlpha = 1 - f; g.beginPath(); g.arc(e.x + (k - 1) * I.raio * .5, e.y - 8 - alto - f * 34 * h, 5 * (1 - f) + 1.5, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    if (e.venT > 0) { g.fillStyle = '#a6e04a'; for (let k = 0; k < 2; k++) { const f = (this.t * 1.1 + k / 2) % 1; g.globalAlpha = 1 - f; g.beginPath(); g.arc(e.x + (k ? 7 : -7), e.y - 16 * h - alto - f * 28, 4, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    const topo = e.y - alto - (I.voa ? 44 : e.tipo === 'lobo' || ['aranha', 'filhote', 'escaravelho', 'salamandra', 'caveira', 'catapulta'].includes(e.tipo) ? 40 : 56) * h * (I.chefe ? 1.05 : 1);
    if (e.atordoa > 0 && !(e.gelo > 0)) for (let k = 0; k < 3; k++) { const a = this.t * 5 + k * 2.1; g.fillStyle = '#ffe46b'; g.beginPath(); g.arc(e.x + Math.cos(a) * 13, topo + 4 + Math.sin(a) * 4, 3.4, 0, TAU); g.fill(); }
    if (e.vida < e.max && !I.chefe) this.barra(g, e.x, topo - 6, 24 + I.raio * .8, e.vida / e.max, e.quebra > 0 ? '#c98aff' : e.vida / e.max > .5 ? '#7ddc4a' : e.vida / e.max > .25 ? '#ffc93a' : '#ff5a4a');
  }
  // herói selecionado: luz e anel dourado no chão, e a bandeira no lugar para onde ele vai
  destaque(g, a) {
    const k = 1 + Math.sin(this.t * 5) * .08; g.save();
    if (a.indo) { g.strokeStyle = '#ffe46bcc'; g.lineWidth = 4; g.setLineDash([4, 12]); g.lineCap = 'round'; g.lineDashOffset = -this.t * 40; g.beginPath(); g.moveTo(a.x, a.y); g.lineTo(a.bx, a.by); g.stroke(); g.setLineDash([]); g.lineWidth = 4; g.strokeStyle = '#ffe46b'; g.beginPath(); g.ellipse(a.bx, a.by, 16 * k, 7 * k, 0, 0, TAU); g.stroke(); }
    if (!a.morto) Arte.brilho(g, a.x, a.y - 26, 66 * k, '#ffd84a', .75); g.fillStyle = '#ffe46b55'; g.beginPath(); g.ellipse(a.x, a.y, 38 * k, 17 * k, 0, 0, TAU); g.fill(); for (const [cor, l] of [['#2a1a16', 9], ['#ffe46b', 5]]) { g.strokeStyle = cor; g.lineWidth = l; g.beginPath(); g.ellipse(a.x, a.y, 38 * k, 17 * k, 0, 0, TAU); g.stroke(); } g.restore();
  }
  pessoa(g, a) {
    if (a.morto) { if (a.heroi) { if (this.sel) this.destaque(g, a); g.save(); g.globalAlpha = .5; this.personagem(g, a.heroi, a.x, a.y, a.dir, 0, { gira: -1.4 }); g.restore(); } return; }
    const tipo = a.heroi || (a.milicia ? 'milicia' : a.torre.nivel > 3 ? TORRES.quartel.esp[a.torre.esp].id : 'soldado'), i = a.bate > 0 ? (a.bate > .12 ? 8 : 9) : a.mexe ? Math.floor(this.t * (a.heroi ? a.vel / 9 : 14) + a.id) % 8 : 0;
    if (a.heroi && this.sel) this.destaque(g, a); else if (a.heroi) { g.strokeStyle = '#ffffffaa'; g.lineWidth = 3; g.beginPath(); g.ellipse(a.x, a.y, 24, 10, 0, 0, TAU); g.stroke(); } this.sombra(g, a.x, a.y, 17); this.personagem(g, tipo, a.x, a.y, a.dir, i); if (a.vida < a.max || a.heroi) this.barra(g, a.x, a.y - (a.heroi ? 88 : 66), a.heroi ? 44 : 30, a.vida / a.max, a.heroi ? '#4ac3ff' : '#6fb4ff');
  }
  tiro(g, s) {
    g.save(); g.translate(s.x, s.y); const a = Math.atan2(s.uy || 0, s.ux || 1);
    if (s.k === 'flecha') { g.rotate(a); Arte.li(g, s.crit ? '#ffd54a' : '#9a6a3a', 'M-16 0H6', 2.6, 1.4); Arte.sv(g, '#eef2f5', 'M14 0L5 -4V4Z', 1.4); Arte.sv(g, '#fff', 'M-18 -4L-12 0L-18 4Z', 1); }
    else if (s.k === 'virote') { g.rotate(a); g.fillStyle = '#ffffff55'; g.fillRect(-70, -3, 60, 6); Arte.li(g, '#8a5a30', 'M-24 0H12', 5, 2); Arte.sv(g, '#eef2f5', 'M28 0L10 -7V7Z', 2.2); }
    else if (s.k === 'bala') Arte.ci(g, '#3d3f4a', 0, 0, 9, 9, 2.5); else if (s.k === 'frasco') { g.rotate(this.t * 9); Arte.bx(g, '#dfe8ec', -3, -14, 6, 9, 1, 2); Arte.ci(g, s.a.ouro ? '#ffd84a' : '#a6e04a', 0, 0, 8, 8, 2.4); }
    else if (s.k === 'gelo') { g.rotate(a); Arte.brilho(g, 0, 0, 20, '#aee9ff', .8); Arte.sv(g, '#c9f2ff', 'M12 0L0 -6L-9 0L0 6Z', 2); } else { const c = s.a?.queima ? '#ff9a3a' : s.a?.quebra ? '#7fb4ff' : s.torre ? '#c98aff' : '#ff8af0'; Arte.brilho(g, 0, 0, 24, c, .9); Arte.ci(g, '#fff', 0, 0, 5, 5, 0); } g.restore();
  }
  // op: { casa:{x,y,ok}, alcance:{x,y,r}, fantasma:{tipo,x,y}, dica:{x,y} }
  desenhar(p, dt, op = {}) {
    this.t += dt; const g = this.g, d = this.d; g.setTransform(1, 0, 0, 1, 0, 0); g.drawImage(this.base, 0, 0); this.treme = Math.max(0, this.treme - dt); const q = op.semTremor ? 0 : this.treme * 12, tx = q ? (Math.random() - .5) * q : 0, ty = q ? (Math.random() - .5) * q : 0; g.setTransform(this.e * d, 0, 0, this.e * d, (this.x + tx) * d, (this.y + ty) * d);
    if (op.casa) { const { x, y, ok } = op.casa; g.fillStyle = ok ? '#ffffff55' : '#ff4a3a55'; g.strokeStyle = ok ? '#fff' : '#ff6a5a'; g.lineWidth = 4; g.beginPath(); g.roundRect(x * C + 4, y * C + 4, C - 8, C - 8, 14); g.fill(); g.stroke(); }
    if (op.dica) { const k = 1 + Math.sin(this.t * 5) * .06, { x, y } = op.dica; g.strokeStyle = '#ffe46b'; g.lineWidth = 6; g.setLineDash([16, 10]); g.beginPath(); g.roundRect((x + .5) * C - 36 * k, (y + .5) * C - 36 * k, 72 * k, 72 * k, 14); g.stroke(); g.setLineDash([]); const by = y * C - 14 + Math.sin(this.t * 5) * 8; Arte.sv(g, '#ffe46b', `M${(x + .5) * C - 14} ${by - 22}h28L${(x + .5) * C} ${by}Z`, 3); }
    for (const s of p.pocas) { g.globalAlpha = Math.min(.62, s.t * 1.2); g.fillStyle = s.ouro ? '#d9c23a' : '#86c93a'; g.beginPath(); g.ellipse(s.x, s.y, s.r, s.r * .72, 0, 0, TAU); g.fill(); g.fillStyle = s.ouro ? '#ffef8a' : '#c3f06a'; for (let i = 0; i < 6; i++) { const f = (this.t * .8 + i / 6) % 1; g.beginPath(); g.arc(s.x + Math.cos(i * 2.4) * s.r * .6, s.y + Math.sin(i * 2.4) * s.r * .4, 7 * Math.sin(f * Math.PI), 0, TAU); g.fill(); } } g.globalAlpha = 1;
    if (p.inimigos.some(e => e.I.revive)) for (const m of p.mortos) { g.globalAlpha = Math.min(1, m.t / 2); Arte.li(g, '#efe8d8', `M${m.x - 11} ${m.y - 3}L${m.x + 9} ${m.y + 4}M${m.x - 10} ${m.y + 4}L${m.x + 10} ${m.y - 3}`, 3.4, 1.6); Arte.ci(g, '#efe8d8', m.x, m.y - 6, 6, 5.4, 1.8); for (const s of [-2, 2.4]) Arte.ci(g, '#2a1a16', m.x + s, m.y - 6, 1.4, 1.7, 0); g.globalAlpha = 1; } // ossos que o necromante ainda pode erguer
    if (op.alcance) { const { x, y, r } = op.alcance; g.fillStyle = '#ffffff22'; g.strokeStyle = '#ffffffcc'; g.lineWidth = 3; g.beginPath(); g.arc(x, y, r, 0, TAU); g.fill(); g.stroke(); }
    const L = []; for (const t of p.torres) L.push([t.y + 14, 0, t]); for (const e of p.inimigos) L.push([e.y + (e.I.voa ? 2000 : 0), 1, e]); for (const a of p.aliados) L.push([a.y, 2, a]); L.push([p.mapa.fim.y + 12, 3]); L.sort((a, b) => a[0] - b[0]);
    for (const [, k, o] of L) {
      if (k === 0) { const f = Arte.quadroTorre(o.tipo, o.nivel, o.esp); g.save(); g.translate(o.x, o.y); g.drawImage(f.c, f.x, f.y, f.w, f.h); Arte.topo(g, o, o.trava > 0 ? 0 : this.t); if (o.trava > 0) { g.globalAlpha = .75; g.strokeStyle = o.tonta ? '#ffe9b0' : '#c56bff'; g.lineWidth = 5; for (let i = 0; i < 3; i++) { g.beginPath(); g.ellipse(0, -10 - i * 22, 32, 11, 0, this.t * 6 + i * 2, this.t * 6 + i * 2 + 4.4); g.stroke(); } } else if (p.furia > 0) Arte.brilho(g, 0, -30, 50, '#ffb84a', .55); g.restore(); }
      else if (k === 1) this.inimigo(g, o); else if (k === 2) this.pessoa(g, o); else { g.save(); g.translate(p.mapa.fim.x, p.mapa.fim.y); g.scale(.95, .95); Arte.castelo(g, p.mapa.regiao, this.t, 1 - p.vidas / p.vidasMax > .3 ? 1 - p.vidas / p.vidasMax : 0); g.restore(); }
    }
    if (op.fantasma) { const { tipo, x, y } = op.fantasma, f = Arte.quadroTorre(tipo, 1, null); g.save(); g.globalAlpha = .75; g.translate((x + .5) * C, (y + .5) * C); g.drawImage(f.c, f.x, f.y, f.w, f.h); Arte.topo(g, { tipo, nivel: 1, esp: null, ang: -.4, tirou: 9, id: 1 }, this.t); g.restore(); }
    if (this.sel && !p.heroi.morto) { const h = p.heroi, y = h.y - 98 + Math.sin(this.t * 6) * 5; Arte.sv(g, '#ffe46b', `M${h.x - 15} ${y - 20}h30L${h.x} ${y}Z`, 4); }
    for (const s of p.tiros) this.tiro(g, s);
    this.fx = this.fx.filter(f => (f.t += dt) < f.dur); for (const f of this.fx) if (f.t >= 0) { g.save(); f.f(g, f.t / f.dur); g.restore(); }
    if (op.mira) { g.save(); g.translate(p.mapa.fim.x, 0); g.restore(); }
  }
};
}
