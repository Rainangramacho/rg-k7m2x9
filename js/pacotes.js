// Desenhos dos pacotes vendidos por dinheiro (Natal, Halloween e Apoiador). Entra logo depois do arte.js e só acrescenta visuais.
{
const { li, sv, ci, bx, em, brilho, tintura, barba, TOPOS } = Arte, TAU = Math.PI * 2, tinta = '#2a1a16';
const estrela = (g, x, y, k, c = '#ffd24a') => em(g, x, y, 0, k, () => sv(g, c, 'M0 -9L3 -3L9 -2L4 2L6 9L0 5L-6 9L-4 2L-9 -2L-3 -3Z', 2));
const pinheiro = (g, x, y, k) => em(g, x, y, 0, k, () => {
  li(g, '#6b4a30', 'M0 2V-5', 4, 1.6);
  for (const [a, w, h] of [[-4, 13, 13], [-13, 10.5, 12], [-21, 8, 12]]) { sv(g, '#2f7d43', `M${-w} ${a}Q0 ${a + 4} ${w} ${a}L0 ${a - h}Z`, 1.8); }
  for (const [u, v, c] of [[-6, -5, '#ffd24a'], [4, -6, '#e8405a'], [-3, -14, '#5fd0e8'], [5, -15, '#ffd24a'], [0, -22, '#e8405a']]) ci(g, c, u, v, 1.9, 1.9, 0);
  estrela(g, 0, -34, .62);
});
const abobora = (g, x, y, k) => em(g, x, y, 0, k, () => {
  for (const [u, r] of [[-6, 7], [6, 7], [0, 7.5]]) ci(g, '#ef8a24', u, -7, r, 8, 1.8);
  li(g, '#4f7d3a', 'M0 -14Q0 -19 4 -20', 3, 1.4); brilho(g, 0, -6, 16, '#ffc23a', .6);
  sv(g, '#ffe25a', 'M-7 -8L-4 -13L-1.5 -8ZM1.5 -8L4 -13L7 -8Z', 0); sv(g, '#ffe25a', 'M-8 -5L-4 -4L-2 -5.5L0 -4L2 -5.5L4 -4L8 -5Q4 1.5 0 1.5Q-4 1.5 -8 -5Z', 0);
});

// ---- torres: pedra, madeira e metal
Object.assign(Arte.TINTAS, {
  'torres-natal': tintura([4, .56, l => l * .82], [146, .42, l => l * .72], [46, .95, () => .62]),
  'torres-halloween': tintura([265, .16, l => l * .52], [25, .85, l => .1 + l * .8], [92, .8, () => .55]),
  'torres-apoiador': tintura([222, .56, l => l * .86], [44, .8, l => .2 + l * .7], [0, 0, () => .97]),
});
Object.assign(Arte.ENFEITE, {
  'torres-natal': g => {
    sv(g, '#fff', 'M-31 21Q-32 14 -22 15Q-12 11 -4 16Q6 13 14 16Q26 12 31 18Q33 23 24 23H-24Z', 1.6); pinheiro(g, -25, 17, .68);
    bx(g, '#f2c037', 16, 9, 14, 11, 1.5, 1.8); li(g, '#c8302c', 'M23 9V20M16 13.5H30', 2.4, 0); li(g, '#c8302c', 'M23 8Q17 2 18 7L23 8Q29 2 28 7Z', 1.8, 0);
  },
  'torres-halloween': g => {
    abobora(g, -24, 20, .78); bx(g, '#f4ecd8', 21, 9, 6, 11, 1.5, 1.6); brilho(g, 24, 4, 12, '#ffb04a', .7); sv(g, '#ffd24a', 'M24 -1Q28 5 24 8Q20 5 24 -1Z', 1);
  },
  'torres-apoiador': g => {
    li(g, '#e3aa2b', 'M-26 19V-6', 2.8, 1.6); ci(g, '#ffe27a', -26, -8, 2.6, 2.6, 1.4); sv(g, '#f7f3e8', 'M-25 -4H-11L-15 2L-11 8H-25Z', 1.8); estrela(g, -20, 2, .42);
    sv(g, '#7fe0ff', 'M18 14L22 8H28L32 14L25 21Z', 1.8); sv(g, '#dff8ff', 'M21 13L23 10H25L24 14Z', 0);
  },
});

// ---- castelos: parede, telhado e bandeira
Object.assign(Arte.CASTELOS, { 'castelo-natal': ['#eadfd6', '#c8302c', '#2f7d43'], 'castelo-halloween': ['#574e69', '#e0741c', '#8fe04a'], 'castelo-apoiador': ['#f8f4ea', '#2b4fb0', '#ffd24a'] });
Object.assign(Arte.ENFEITE_CASTELO, {
  'castelo-natal': (g, t) => {
    for (const [x, y, w] of TOPOS) { const h = w * 1.15, b = w / 2 + 6; sv(g, '#fff', `M${x} ${y - h - 1}L${x + b * .55} ${y - h * .45}Q${x + b * .3} ${y - h * .28} ${x + b * .12} ${y - h * .45}Q${x - b * .1} ${y - h * .2} ${x - b * .28} ${y - h * .45}Q${x - b * .42} ${y - h * .3} ${x - b * .55} ${y - h * .45}Z`, 1.8); }
    for (let i = 0; i < 6; i++) sv(g, '#fff', `M${-55 + i * 19} -59Q${-54 + i * 19} -65 ${-47.5 + i * 19} -65Q${-41 + i * 19} -65 ${-40 + i * 19} -59Z`, 1.6);
    li(g, '#2f7d43', 'M-50 -46Q-34 -32 -18 -44Q0 -34 18 -44Q34 -32 50 -46', 4, 1.6); const L = ['#ffd24a', '#e8405a', '#5fd0e8'];
    [[-42, -40], [-34, -38], [-25, -40], [-10, -40], [0, -39], [10, -40], [25, -40], [34, -38], [42, -40]].forEach(([x, y], i) => { if (Math.sin(t * 3 + i * 2.1) > -.3) brilho(g, x, y + 3, 7, L[i % 3], .8); ci(g, L[i % 3], x, y + 3, 2.8, 3.2, 1.2); });
    for (let i = 0; i < 9; i++) ci(g, '#2f7d43', Math.cos(i * TAU / 9) * 8.5, -13 + Math.sin(i * TAU / 9) * 8.5, 3.6, 3.6, 1.2); sv(g, '#e8405a', 'M0 -5L-7 -9V0ZM0 -5L7 -9V0Z', 1.4);
    for (const s of [-1, 1]) pinheiro(g, s * 42, 16, 1.05); sv(g, '#fff', 'M-62 18Q-58 11 -46 15Q-34 10 -24 16V20H-58ZM62 18Q58 11 46 15Q34 10 24 16V20H58Z', 1.6);
  },
  'castelo-halloween': (g, t) => {
    for (const [x, y] of TOPOS) { brilho(g, x, y + 17, 15, '#9dff4a', .75); bx(g, '#c8ff6a', x - 4, y + 10, 8, 14, 4, 2); }
    li(g, '#ffffffa0', 'M-52 -48L-30 -30M-52 -48L-52 -22M-52 -48L-26 -46M-40 -47Q-40 -40 -43 -40.5Q-47 -36 -52 -36M-31 -46.5Q-32 -35 -36 -35Q-44 -28 -52 -27', 1.3, 0);
    abobora(g, -37, 17, 1.25); abobora(g, 38, 17, 1.05); abobora(g, 55, 19, .7);
    em(g, 74, -92 + Math.sin(t * 2) * 4, 0, 1, () => { brilho(g, 0, 0, 26, '#dff0ff', .4); sv(g, '#f4f8ff', 'M-12 14Q-14 -16 0 -17Q14 -16 12 14L7 9L3 15L-2 9L-7 15Z', 2); for (const x of [-4, 4]) ci(g, tinta, x, -5, 2, 3, 0); ci(g, tinta, 0, 3, 2, 2.6, 0); });
    for (const [x, u, k, f] of [[-70, -104, 1, 0], [-40, -138, .8, 2]]) em(g, x, u + Math.sin(t * 3 + f) * 3, 0, k, () => sv(g, '#1d1822', 'M0 -2L3 -6L4 -2Q10 -9 18 -4Q12 -3 11 2Q7 -1 4 4L0 7L-4 4Q-7 -1 -11 2Q-12 -3 -18 -4Q-10 -9 -4 -2L-3 -6Z', 0));
  },
  'castelo-apoiador': (g, t) => {
    for (const [x, y, w] of TOPOS) { li(g, '#ffd24a', `M${x - w / 2 - 5} ${y - 1}H${x + w / 2 + 5}`, 4, 1.6); if (x) ci(g, '#ffd24a', x, y - w * 1.15 - 3, 4, 4, 1.6); }
    for (const x of [-38, 38]) { sv(g, '#2b4fb0', `M${x - 8} -44H${x + 8}V-12L${x} -18L${x - 8} -12Z`, 2); li(g, '#ffd24a', `M${x - 9} -44H${x + 9}`, 3, 1.4); estrela(g, x, -31, .55); }
    li(g, '#ffd24a', 'M-20 12V-18Q-20 -37 0 -37Q20 -37 20 -18V12', 3.4, 1.6); brilho(g, 0, -84, 26, '#ffe27a', .45 + Math.sin(t * 2) * .15); estrela(g, 0, -79, 1.15);
  },
});

// ---- cabeças
const orelha = (g, c) => sv(g, c, 'M-3 -2L-18 -8L-6 5Z', 2);
const gorro = (g, c, faixa, bola) => { sv(g, c, 'M-11 -7Q-9 -21 3 -20Q12 -18 12 -7Z', 2.4); sv(g, c, 'M-9 -13Q-8 -25 -19 -20Q-23 -16 -21 -9Q-17 -15 -10 -10Z', 2.4); bx(g, faixa, -13, -10.5, 26, 6.5, 3.2, 2.2); ci(g, bola, -21, -7.5, 4, 4, 2); };
Object.assign(Arte.CAB, {
  noel: g => { sv(g, '#fff', 'M-8 0Q1 6 12 1Q15 12 8 17Q3 21 -2 17Q-10 12 -8 0Z', 2.2); sv(g, '#fff', 'M-1 4Q5 1 11 4Q8 8 5 5.6Q2 8 -1 4Z', 1.4); gorro(g, '#d0342e', '#fff', '#fff'); },
  duende: (g, o) => { sv(g, o.pelo, 'M-10 12Q-15 -10 -3 -9Q-6 0 -3 13Z', 2.2); orelha(g, o.pele); gorro(g, '#2f8f4a', '#d0342e', '#ffd24a'); },
  rena: (g, o) => {
    for (const s of [-1, 1]) li(g, '#c99a62', `M${s * 6} -11Q${s * 9} -19 ${s * 15} -26M${s * 9} -18L${s * 17} -18M${s * 12} -23L${s * 8} -29`, 3.2, 1.8);
    barba(g, o.pelo); sv(g, '#8a5a35', 'M-12 1Q-13 -15 0 -16Q13 -15 12 -4Q4 -8 -5 -5Q-7 0 -7 6Z', 2.4); sv(g, '#8a5a35', 'M-9 -8L-20 -9L-11 -2Z', 2); brilho(g, 11, 3, 9, '#ff4a4a', .6); ci(g, '#ef3a3a', 11, 3, 3.6, 3.4, 1.8);
  },
  pinheiro: (g, o) => {
    sv(g, o.pelo, 'M-10 14Q-18 -14 0 -15Q13 -14 11 -3Q4 -9 -2 -7Q-6 0 -3 16Z', 2.2); for (const [x, y, a] of [[-9, -7, -.9], [-4, -11, -.4], [2, -12, .1], [8, -9, .7]]) em(g, x, y, a, 1, () => sv(g, '#2f8f4a', 'M-3.4 2Q-4 -5 0 -8Q4 -5 3.4 2Z', 1.3));
    for (const [x, y] of [[-6, -8], [-1.5, -10], [6, -9]]) ci(g, '#e8405a', x, y, 2, 2, 1); brilho(g, 1, -23, 15, '#ffe27a', .8); estrela(g, 1, -22, .95);
  },
  abobora: g => {
    for (const [x, r] of [[-7, 7.5], [8, 7.5], [.5, 9]]) ci(g, '#ef8a24', x, -1, r, 12, 2.4); li(g, '#4f7d3a', 'M0 -12Q-1 -19 5 -21', 3.8, 1.8); brilho(g, 3, 0, 16, '#ffd23a', .5);
    sv(g, '#ffe66a', 'M-3 -2L0 -8L3.5 -2.4ZM6 -2.4L9 -8L12 -2Z', 0); sv(g, '#ffe66a', 'M-4 2L-1 3.4L1 1.8L3.5 3.6L6 1.8L8.5 3.4L12 2Q9 8.5 4 8.5Q-1 8.5 -4 2Z', 0);
  },
  gata: (g, o) => {
    sv(g, o.pelo, 'M-10 12Q-17 -14 0 -15Q12 -14 10 -4Q3 -9 -3 -6Q-6 2 -3 13Z', 2.2);
    for (const x of [-7, 5]) { sv(g, '#2a2433', `M${x - 5} -10L${x - 3} -23L${x + 6} -13Z`, 2.2); sv(g, '#ff8ab0', `M${x - 2.6} -12L${x - 1.8} -18L${x + 2.6} -13.4Z`, 0); }
    for (const x of [2, 7.4]) { ci(g, '#a8f04a', x, -1, 2.5, 2.8, 1.2); li(g, tinta, `M${x + .3} -2.8V.8`, 1.2, 0); } li(g, tinta, 'M9 4L15 3M9 5.6L15 7M0 4L-6 3M0 5.6L-6 7', 1, 0); ci(g, '#ff8ab0', 5, 3.6, 1.5, 1.1, 0);
  },
  frank: (g, o) => {
    barba(g, o.pelo); for (const s of [-1, 1]) { li(g, '#aab2bd', `M${s * 9} 4H${s * 15}`, 3.4, 1.6); bx(g, '#c5ccd8', s < 0 ? -18 : 14, .6, 4, 7, 1, 1.6); }
    sv(g, o.corcab, 'M-12 1V-16H12V-5L9 -8L6 -4.6L3 -8L0 -4.6L-3 -8L-6 -4L-8 5Z', 2.4);
  },
  noiva: (g, o) => {
    sv(g, '#ffffffd8', 'M-14 24Q-21 -14 0 -18Q15 -17 13 -4Q6 -11 -2 -8Q-6 0 -3 20Z', 2); sv(g, o.pelo, 'M-8 9Q-13 -11 1 -13Q12 -12 10.6 -4Q4 -9 -2 -6.6Q-5 0 -4 9Z', 1.8);
    for (const [x, y, c] of [[-8, -12, '#b45af0'], [-1, -15, '#7a35a8'], [6, -13, '#b45af0']]) { ci(g, c, x, y, 3.6, 3.4, 1.4); ci(g, '#e6b8ff', x, y, 1.3, 1.2, 0); }
  },
  alado: (g, o) => {
    if (o.barba) barba(g, o.barba); sv(g, '#f8f4ea', 'M-12 1Q-13 -14 0 -15Q13 -14 12 -4.5H6.4L4.5 -2L2.6 -4.5H-3.5V6H-10Z', 2.4); li(g, '#ffd24a', 'M-11 -5.5Q0 -9.5 11.6 -6', 3, 1.2);
    for (const s of [-1, 1]) em(g, s * 10, -9, 0, 1, () => sv(g, '#ffd24a', `M0 4Q${s * 3} -4 ${s * 2} -17Q${s * 8} -13 ${s * 9} -8Q${s * 12} -7 ${s * 11} -3Q${s * 11} 2 0 4Z`, 2)); estrela(g, 3, -12, .5, '#7fe0ff');
  },
  louro: (g, o) => {
    sv(g, o.pelo, 'M-11 11Q-17 -14 0 -15Q12 -14 10 -4Q3 -9 -3 -6Q-6 2 -4 12Z', 2.2); for (const [x, y, a] of [[-11, -4, -1.2], [-9, -9, -.8], [-4, -13, -.4], [2, -14, .2], [8, -11, .8]]) em(g, x, y, a, 1, () => sv(g, '#ffd24a', 'M-2.8 2Q-3.6 -4 0 -7.6Q3.6 -4 2.8 2Z', 1.3)); ci(g, '#7fe0ff', 4, -9.4, 2.2, 2.2, 1.1);
  },
  aureola: (g, o) => {
    brilho(g, 0, -4, 25, '#ffe27a', .55); const aro = 'M-18 -4A18 18 0 1 1 18 -4A18 18 0 1 1 -18 -4'; li(g, '#ffd24a', aro, 3, 1.6); for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; ci(g, '#fff3b8', Math.cos(a) * 18, -4 + Math.sin(a) * 18, 2.6, 2.6, 1.2); }
    ci(g, o.pele, 0, 0, 10.5, 9.5, 2.5); for (const x of [2, 7]) { ci(g, '#fff', x, -1, 2.3, 2.8, 1); ci(g, tinta, x + .8, -.6, 1.1, 1.4, 0); }
    sv(g, o.pelo, 'M-10 13Q-17 -13 0 -14Q13 -13 11 -3Q4 -9 -2 -7Q-6 0 -3 15Z', 2.2); li(g, '#ffd24a', 'M-8 -8Q2 -13 11 -7', 2.8, 1.2); estrela(g, 5, -10, .5, '#7fe0ff');
  },
});

// ---- corpos: cada um parte do herói de sempre e troca só o que muda
const vestir = L => { for (const id in L) Arte.GENTE[id] = { ...Arte.GENTE[id.split('-')[0]], ...L[id] }; };
vestir({
  'aldric-natal': { roupa: '#d0342e', calca: '#a32a26', manga: '#d0342e', cab: 'noel', pluma: null, capa: '#2f7d43', escudo: '#2f7d43', cinto: '#2a1a16', peito: g => { li(g, '#fff', 'M1 -27V-14', 4, 1.2); li(g, '#fff', 'M-10 -9.5H10', 3.6, 1.2); } },
  'liana-natal': { roupa: '#2f8f4a', cab: 'duende', pelo: '#e8a24a', capa: '#c8302c', calca: '#d0342e', cinto: '#ffd24a', bota: '#c8302c', peito: g => sv(g, '#fff', 'M-8 -28H9L6 -21L3 -25L0 -20L-3 -25L-6 -21Z', 1.4) },
  'thorin-natal': { roupa: '#8a5a35', cab: 'rena', pelo: '#e0a860', manga: '#a87245', calca: '#5c3a24', bota: '#3a2a26', cinto: '#c8302c' },
  'morgana-natal': { roupa: '#2f7d43', cab: 'pinheiro', pelo: '#8c3a20', luz: '#ffe27a', capa: '#c8302c', peito: g => { li(g, '#ffd24a', 'M-8 -19Q0 -14 9 -19M-10 -10Q0 -5 11 -10', 1.8, 0); for (const [x, y, c] of [[-4, -16, '#e8405a'], [5, -16, '#5fd0e8'], [-6, -7, '#ffd24a'], [2, -6, '#e8405a'], [8, -8, '#5fd0e8']]) ci(g, c, x, y, 2.2, 2.2, 1); } },
  'aldric-halloween': { roupa: '#3a3346', calca: '#2a2433', manga: '#4a4258', cab: 'abobora', semrosto: 1, pluma: null, capa: '#e0741c', escudo: '#e0741c', cinto: '#8fe04a' },
  'liana-halloween': { roupa: '#4a3f5c', cab: 'gata', pelo: '#e0741c', capa: '#5a2f8c', calca: '#2f2838', manga: '#4a3f5c', cinto: '#e0741c', peito: g => ci(g, '#ffd24a', 2, -25, 2.6, 2.6, 1.3) },
  'thorin-halloween': { pele: '#93bf6c', roupa: '#4a4258', cab: 'frank', pelo: '#6a5790', corcab: '#231f2c', manga: '#5f5672', calca: '#3a3346', cinto: '#8a5a35' },
  'morgana-halloween': { pele: '#d6e2f2', roupa: '#e8eef8', cab: 'noiva', pelo: '#5a4a78', luz: '#b6ff7a', capa: '#a9b6d6', peito: g => { li(g, '#b9c6e0', 'M-9 -9L-6 -4L-3 -9L0 -4L3 -9L6 -4L9 -9', 1.6, 0); sv(g, '#7a35a8', 'M0 -25L-5 -28V-22ZM0 -25L5 -28V-22Z', 1.2); } },
  'aldric-apoiador': { roupa: '#f8f4ea', cab: 'alado', pluma: null, capa: '#2b4fb0', escudo: '#2b4fb0', manga: '#e3aa2b', calca: '#2b4fb0', cinto: '#ffd24a', peito: g => estrela(g, 0, -20, .6) },
  'liana-apoiador': { roupa: '#2b4fb0', cab: 'louro', pelo: '#f0cf6a', capa: '#f8f4ea', calca: '#f0e8d4', manga: '#f8f4ea', cinto: '#ffd24a', peito: g => li(g, '#ffd24a', 'M-7 -27L2 -20L8 -27', 2.2, 0) },
  'thorin-apoiador': { roupa: '#2b4fb0', cab: 'alado', barba: '#f0cf6a', manga: '#f8f4ea', calca: '#23407f', cinto: '#ffd24a', capa: '#f8f4ea', peito: g => li(g, '#ffd24a', 'M-9 -26V-14M9 -26V-14', 2.2, 0) },
  'morgana-apoiador': { roupa: '#f8f4ea', cab: 'aureola', semrosto: 1, pelo: '#e8c15a', luz: '#7fe0ff', capa: '#2b4fb0', peito: g => { li(g, '#ffd24a', 'M0 -27V-4', 2.4, 0); li(g, '#2b4fb0', 'M-11 -3.4Q0 0 12 -3.4', 2.4, 0); } },
});

// ---- cena do cartão: o castelo atrás, duas torres e os quatro heróis na frente
Arte.cenaPacote = (g, w, id) => {
  g.scale(w / 330, w / 330); g.translate(0, 45); brilho(g, 0, -40, 150, { natal: '#ffd9a0', halloween: '#b98aff', apoiador: '#ffe27a' }[id], .5);
  em(g, 0, -4, 0, .78, () => Arte.castelo(g, 0, .4, 0, 'castelo-' + id));
  for (const [tipo, x] of [['arqueiro', -98], ['mago', 98]]) em(g, x, -4, 0, .95, () => { Arte.torre(g, tipo, 3, null, 'torres-' + id); Arte.topo(g, { tipo, nivel: 3, esp: null, ang: -.35, tirou: 9, id: 1 }, .4, 'torres-' + id); });
  Object.keys(HEROIS).forEach((h, i) => em(g, [-126, -44, 44, 126][i], [32, 36, 36, 32][i], 0, 1, () => Arte.figura(g, h + '-' + id, .1)));
};

// ---- comemoração do Apoiador na vitória: estandartes, fogos e papel picado dourados, por uns 6 segundos
Arte.festa = (cv, aoEstourar) => {
  const d = Math.min(2, devicePixelRatio || 1), w = cv.clientWidth || innerWidth, h = cv.clientHeight || innerHeight, g = cv.getContext('2d'), CORES = ['#ffd24a', '#fff3b8', '#ffb02e', '#6fa0ff', '#ffffff'], ac = v => Math.random() * v;
  cv.width = w * d; cv.height = h * d; const calma = matchMedia('(prefers-reduced-motion: reduce)').matches;
  // os primeiros fogos tomam a tela toda, antes do cartão aparecer, e os outros ficam dos lados
  const fogos = calma ? [] : Array.from({ length: 14 }, (_, i) => ({ t: i < 6 ? i * .13 : 1.1 + (i - 6) * .5 + ac(.15), x: (i < 6 ? [.5, .28, .72, .4, .62, .18][i] : i % 2 ? .86 + ac(.12) : .02 + ac(.12)) * w, y: h * (.16 + ac(.34)), cor: CORES[i % 4], r: Math.min(w, h) * (.17 + ac(.09)), p: Array.from({ length: 30 }, (_, k) => [k / 30 * TAU + ac(.12), .55 + ac(.45)]) }));
  const papel = calma ? [] : Array.from({ length: 90 }, () => ({ t: ac(3), x: ac(w), v: h * (.24 + ac(.2)), b: 8 + ac(22), f: ac(TAU), q: 3 + ac(4), cor: CORES[Math.floor(ac(5))] }));
  const estandarte = (x, k) => { const W = Math.min(74, w * .095), H = Math.min(h * .72, W * 3.4), y = -H - 20 + (H + 14) * k; em(g, x, y, 0, 1, () => {
    g.fillStyle = '#2b4fb0'; g.strokeStyle = tinta; g.lineWidth = 3; g.lineJoin = 'round'; g.beginPath(); g.moveTo(-W / 2, 0); g.lineTo(W / 2, 0); g.lineTo(W / 2, H); g.lineTo(0, H - W * .38); g.lineTo(-W / 2, H); g.closePath(); g.fill(); g.stroke();
    g.strokeStyle = '#ffd24a'; g.lineWidth = 3; g.beginPath(); g.moveTo(-W / 2 + 7, 4); g.lineTo(-W / 2 + 7, H - 16); g.lineTo(0, H - W * .38 - 11); g.lineTo(W / 2 - 7, H - 16); g.lineTo(W / 2 - 7, 4); g.stroke();
    bx(g, '#ffd24a', -W / 2 - 6, -5, W + 12, 10, 5, 2.4); brilho(g, 0, H * .42, W * .6, '#ffe27a', .5); estrela(g, 0, H * .42, W / 30); }); };
  let ini = 0, para = false; const passo = agora => {
    if (para || !cv.isConnected) return; ini ||= agora; const t = (agora - ini) / 1000; g.setTransform(d, 0, 0, d, 0, 0); g.clearRect(0, 0, w, h); g.lineCap = g.lineJoin = 'round';
    const q = Math.min(1, t / .8), cai = calma ? 1 : 1 + 2.4 * Math.pow(q - 1, 3) + 1.4 * Math.pow(q - 1, 2); for (const x of [Math.max(46, w * .075), w - Math.max(46, w * .075)]) estandarte(x, cai);
    for (const f of fogos) { const u = t - f.t; if (u < 0) continue;
      if (u < .5) { const k = u / .5, y = h - (h - f.y) * (1 - (1 - k) * (1 - k)); g.strokeStyle = '#ffe9a8'; g.globalAlpha = .9; g.lineWidth = 3; g.beginPath(); g.moveTo(f.x, y); g.lineTo(f.x, y + 26 * (1 - k)); g.stroke(); g.globalAlpha = 1; continue; }
      if (!f.ja) { f.ja = true; aoEstourar?.(); } const k = (u - .5) / 1.15; if (k >= 1) continue; const e = 1 - Math.pow(1 - k, 3); if (k < .3) brilho(g, f.x, f.y, f.r * .9, f.cor, (1 - k / .3) * .8);
      g.globalAlpha = 1 - k * k; for (const [a, v] of f.p) { const x = f.x + Math.cos(a) * f.r * v * e, y = f.y + Math.sin(a) * f.r * v * e + 34 * k * k, m = Math.max(0, e - .16); g.strokeStyle = f.cor; g.lineWidth = 2.6; g.beginPath(); g.moveTo(f.x + Math.cos(a) * f.r * v * m, f.y + Math.sin(a) * f.r * v * m + 34 * k * k); g.lineTo(x, y); g.stroke(); g.fillStyle = '#fff'; g.beginPath(); g.arc(x, y, 1.9, 0, TAU); g.fill(); } g.globalAlpha = 1; }
    for (const p of papel) { const u = t - p.t; if (u < 0) continue; const y = u * p.v - 12; if (y > h + 12) continue; g.save(); g.translate(p.x + Math.sin(u * 2.4 + p.f) * p.b, y); g.rotate(u * 3 + p.f); g.scale(1, Math.cos(u * 6 + p.f)); g.fillStyle = p.cor; g.fillRect(-p.q, -p.q * .6, p.q * 2, p.q * 1.2); g.restore(); }
    if (t < (calma ? .1 : 8)) requestAnimationFrame(passo);
  }; requestAnimationFrame(passo); return () => { para = true; };
};
}
