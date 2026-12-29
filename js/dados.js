// Tudo o que se balanceia no jogo. Textos sempre em [português, inglês, espanhol].
// Medidas: 1 casa do mapa = 80. alc = alcance, cad = segundos entre ataques, vel = distância por segundo.
globalThis.CASA = 80; globalThis.COLUNAS = 16; globalThis.LINHAS = 9;
globalThis.TOTAL_FASES = 80; // a campanha. As fases 101 a 108 são as secretas, uma por reino, e só elas abrem com Coroas
globalThis.regiaoDe = f => f > 100 ? f - 101 : Math.floor((f - 1) / 10);
globalThis.nivelFase = f => f > 100 ? (f - 101) * 10 + 8 : f; // a fase da campanha com a mesma dificuldade

globalThis.REGIOES = [
  { id: 'campos', nome: ['Campos do Reino', 'Kingdom Fields', 'Campos del Reino'], chefe: 'reigoblin' },
  { id: 'floresta', nome: ['Floresta Sombria', 'Gloomwood', 'Bosque Sombrío'], chefe: 'rainha' },
  { id: 'gelo', nome: ['Montanhas Geladas', 'Frozen Peaks', 'Montañas Heladas'], chefe: 'gigante' },
  { id: 'deserto', nome: ['Ruínas do Deserto', 'Desert Ruins', 'Ruinas del Desierto'], chefe: 'farao' },
  { id: 'vulcao', nome: ['Terras de Fogo', 'Lands of Fire', 'Tierras de Fuego'], chefe: 'dragao' },
  { id: 'praia', nome: ['Ilhas dos Piratas', 'Pirate Isles', 'Islas Piratas'], chefe: 'kraken' },
  { id: 'sombras', nome: ['Reino das Sombras', 'Shadow Realm', 'Reino de las Sombras'], chefe: 'reisombras' },
  { id: 'perdido', nome: ['Reino Perdido', 'Lost Realm', 'Reino Perdido'], chefe: 'colosso' },
];

// fase: quando a torre é liberada. tipo: fis (a armadura reduz), mag (a resistência reduz). ar: acerta voadores.
// n = 3 níveis; esp = 2 especializações, a escolha do nível 4.
globalThis.TORRES = {
  arqueiro: { fase: 1, ar: true, tipo: 'fis', nome: ['Arqueiros', 'Archers', 'Arqueros'], desc: ['Atiram rápido em um inimigo por vez e também acertam os que voam', 'They shoot fast at one enemy at a time and can also hit flyers', 'Disparan rápido a un enemigo por vez y también alcanzan a los que vuelan'],
    n: [{ custo: 70, dano: 11, cad: .75, alc: 200 }, { custo: 90, dano: 20, cad: .68, alc: 215 }, { custo: 140, dano: 34, cad: .6, alc: 235 }],
    esp: [{ id: 'elite', custo: 260, dano: 95, cad: .95, alc: 330, critico: .25, nome: ['Atiradores de Elite', 'Sharpshooters', 'Tiradores de Élite'], desc: ['Atiram de muito longe e, a cada 4 tiros, um costuma causar o triplo do dano', 'They shoot from far away, and about one in 4 shots deals triple damage', 'Disparan desde muy lejos y, de cada 4 tiros, uno suele hacer el triple de daño'] },
      { id: 'patrulha', custo: 250, dano: 34, cad: .55, alc: 230, tiros: 3, nome: ['Patrulha Real', 'Royal Patrol', 'Patrulla Real'], desc: ['Atira em até 3 inimigos ao mesmo tempo', 'Shoots up to 3 enemies at the same time', 'Dispara a hasta 3 enemigos al mismo tiempo'] }] },
  quartel: { fase: 2, tipo: 'fis', nome: ['Quartel', 'Barracks', 'Cuartel'], desc: ['Os soldados seguram os inimigos na estrada enquanto as torres atiram', 'Soldiers hold enemies on the road while your towers shoot', 'Los soldados frenan a los enemigos en el camino mientras las torres disparan'],
    n: [{ custo: 80, dano: 6, cad: 1, alc: 170, vida: 70 }, { custo: 90, dano: 11, cad: 1, alc: 180, vida: 120 }, { custo: 130, dano: 18, cad: .95, alc: 190, vida: 190 }],
    esp: [{ id: 'paladinos', custo: 240, dano: 26, cad: .95, alc: 200, vida: 380, cura: 22, nome: ['Paladinos', 'Paladins', 'Paladines'], desc: ['Aguentam muita pancada e ainda se curam durante a luta', 'They can take a beating and even heal while they fight', 'Aguantan muchos golpes y además se curan mientras luchan'] },
      { id: 'barbaros', custo: 240, dano: 48, cad: .8, alc: 200, vida: 230, giro: true, nome: ['Bárbaros', 'Barbarians', 'Bárbaros'], desc: ['Giram o machado e acertam todo mundo que estiver em volta', 'They swing their axes and hit everyone around them', 'Giran el hacha y golpean a todos los que estén alrededor'] }] },
  mago: { fase: 3, ar: true, tipo: 'mag', nome: ['Torre de Magia', 'Mage Tower', 'Torre de Magia'], desc: ['Lança magias que passam direto pela armadura dos inimigos', 'Casts spells that go right through enemy armor', 'Lanza hechizos que atraviesan la armadura de los enemigos'],
    n: [{ custo: 100, dano: 26, cad: 1.35, alc: 185 }, { custo: 130, dano: 50, cad: 1.3, alc: 200 }, { custo: 190, dano: 86, cad: 1.2, alc: 215 }],
    esp: [{ id: 'arcano', custo: 320, dano: 190, cad: 1.3, alc: 240, quebra: .5, nome: ['Arquimago', 'Archmage', 'Archimago'], desc: ['Bate muito forte e ainda corta as defesas do inimigo pela metade', 'Hits very hard and also cuts the enemy’s defenses in half', 'Golpea muy fuerte y además reduce a la mitad las defensas del enemigo'] },
      { id: 'infernal', custo: 320, dano: 85, cad: 1.2, alc: 215, area: 75, queima: 26, nome: ['Piromante', 'Pyromancer', 'Piromante'], desc: ['Solta bolas de fogo que explodem e deixam os inimigos queimando', 'Throws fireballs that explode and leave enemies burning', 'Lanza bolas de fuego que explotan y dejan a los enemigos ardiendo'] }] },
  canhao: { fase: 5, tipo: 'fis', nome: ['Canhão', 'Cannon', 'Cañón'], desc: ['Acerta vários inimigos de uma vez, mas não alcança os que voam', 'Hits several enemies at once, but can’t reach the ones that fly', 'Golpea a varios enemigos a la vez, pero no alcanza a los que vuelan'],
    n: [{ custo: 125, dano: 32, cad: 1.9, alc: 180, area: 70 }, { custo: 150, dano: 62, cad: 1.8, alc: 190, area: 76 }, { custo: 220, dano: 106, cad: 1.7, alc: 200, area: 84 }],
    esp: [{ id: 'bombarda', custo: 360, dano: 210, cad: 2, alc: 225, area: 115, atordoa: .7, nome: ['Bombarda', 'Bombard', 'Bombarda'], desc: ['Faz uma explosão enorme que deixa os inimigos tontos por um instante', 'Makes a huge blast that leaves enemies dizzy for a moment', 'Provoca una explosión enorme que deja aturdidos a los enemigos por un instante'] },
      { id: 'estilhaco', custo: 350, dano: 100, cad: 1.6, alc: 210, area: 75, cacho: 4, nome: ['Estilhaços', 'Cluster Shot', 'Metralla'], desc: ['Quando a bala cai, ela se parte e causa mais 4 explosões menores', 'When the shell lands, it breaks apart and causes 4 smaller blasts', 'Cuando la bala cae, se parte y causa otras 4 explosiones más pequeñas'] }] },
  gelo: { fase: 8, ar: true, tipo: 'mag', nome: ['Torre de Gelo', 'Frost Tower', 'Torre de Hielo'], desc: ['Deixa os inimigos mais lentos, então as outras torres têm mais tempo para atirar', 'Slows enemies down, so your other towers get more time to shoot', 'Vuelve más lentos a los enemigos, así las otras torres tienen más tiempo para disparar'],
    n: [{ custo: 90, dano: 9, cad: 1.2, alc: 170, area: 55, lento: .35 }, { custo: 110, dano: 17, cad: 1.15, alc: 185, area: 62, lento: .42 }, { custo: 160, dano: 30, cad: 1.1, alc: 200, area: 70, lento: .5 }],
    esp: [{ id: 'nevasca', custo: 300, dano: 34, cad: 1, alc: 195, pulso: true, lento: .6, nome: ['Nevasca', 'Blizzard', 'Ventisca'], desc: ['Solta uma onda de frio que acerta todo mundo que estiver por perto', 'Sends out a wave of cold that hits everyone nearby', 'Suelta una ola de frío que alcanza a todos los que estén cerca'] },
      { id: 'cristal', custo: 300, dano: 70, cad: 1.7, alc: 215, area: 70, lento: .5, congela: 1, nome: ['Cristal Eterno', 'Eternal Crystal', 'Cristal Eterno'], desc: ['Congela os inimigos, que ficam parados por um tempinho', 'Freezes enemies so they can’t move for a little while', 'Congela a los enemigos, que se quedan quietos por un ratito'] }] },
  balista: { fase: 12, ar: true, tipo: 'fis', nome: ['Balista', 'Ballista', 'Balista'], desc: ['Dispara uma lança que atravessa todos os inimigos que estiverem na mesma linha', 'Fires a giant bolt that goes through every enemy in its way', 'Dispara una lanza que atraviesa a todos los enemigos que estén en la misma línea'],
    n: [{ custo: 150, dano: 48, cad: 2.1, alc: 270, linha: true }, { custo: 180, dano: 88, cad: 2, alc: 290, linha: true }, { custo: 260, dano: 150, cad: 1.9, alc: 310, linha: true }],
    esp: [{ id: 'perfuradora', custo: 400, dano: 330, cad: 2.1, alc: 350, linha: true, fura: true, nome: ['Mata-Dragões', 'Dragonslayer', 'Matadragones'], desc: ['A lança é tão forte que nenhuma armadura consegue parar', 'Its bolt is so strong that no armor can stop it', 'Su lanza es tan fuerte que ninguna armadura puede pararla'] },
      { id: 'escorpiao', custo: 390, dano: 105, cad: .75, alc: 300, linha: true, nome: ['Escorpião', 'Scorpion', 'Escorpión'], desc: ['A lança é mais fraca, mas sai mais que o dobro de vezes', 'The bolts are weaker, but it fires more than twice as often', 'La lanza es más débil, pero dispara más del doble de veces'] }] },
  alquimista: { fase: 17, tipo: 'mag', nome: ['Alquimista', 'Alchemist', 'Alquimista'], desc: ['Joga poças de veneno que machucam quem pisa, mesmo com armadura', 'Throws poison pools that hurt anyone who steps in, even with armor', 'Lanza charcos de veneno que dañan a quien los pisa, aunque lleve armadura'],
    n: [{ custo: 110, dano: 12, cad: 2.4, alc: 175, area: 60, poca: 3 }, { custo: 140, dano: 22, cad: 2.3, alc: 185, area: 66, poca: 3.2 }, { custo: 200, dano: 37, cad: 2.2, alc: 200, area: 72, poca: 3.5 }],
    esp: [{ id: 'praga', custo: 330, dano: 60, cad: 2.1, alc: 215, area: 80, poca: 4, contagio: true, nome: ['Mestre da Praga', 'Plague Master', 'Maestro de la Plaga'], desc: ['Quando um inimigo envenenado morre, o veneno passa para quem está perto', 'When a poisoned enemy dies, the poison spreads to those nearby', 'Cuando un enemigo envenenado muere, el veneno pasa a los que están cerca'] },
      { id: 'transmuta', custo: 300, dano: 48, cad: 2.1, alc: 205, area: 75, poca: 3.5, ouro: .4, nome: ['Transmutador', 'Transmuter', 'Transmutador'], desc: ['Você ganha 40% mais ouro quando derrota um inimigo envenenado', 'You get 40% more gold when you defeat a poisoned enemy', 'Ganas 40% más de oro cuando derrotas a un enemigo envenenado'] }] },
  tempestade: { fase: 23, ar: true, tipo: 'mag', nome: ['Torre do Trovão', 'Storm Spire', 'Torre del Trueno'], desc: ['Solta um raio que pula de um inimigo para outro', 'Fires lightning that jumps from one enemy to the next', 'Lanza un rayo que salta de un enemigo a otro'],
    n: [{ custo: 160, dano: 32, cad: 1.6, alc: 190, saltos: 3 }, { custo: 190, dano: 58, cad: 1.55, alc: 200, saltos: 4 }, { custo: 270, dano: 95, cad: 1.5, alc: 215, saltos: 5 }],
    esp: [{ id: 'trovao', custo: 420, dano: 170, cad: 1.6, alc: 225, saltos: 5, atordoa: .5, nome: ['Ira do Trovão', 'Thunder Wrath', 'Ira del Trueno'], desc: ['O raio fica mais forte e ainda deixa os inimigos tontos por um instante', 'The lightning gets stronger and also stuns enemies for a moment', 'El rayo es más fuerte y además aturde a los enemigos por un instante'] },
      { id: 'eterna', custo: 420, dano: 120, cad: 1.2, alc: 230, saltos: 10, nome: ['Tormenta Eterna', 'Endless Storm', 'Tormenta Eterna'], desc: ['O raio continua pulando até acertar 10 inimigos', 'The lightning keeps jumping until it hits 10 enemies', 'El rayo sigue saltando hasta alcanzar a 10 enemigos'] }] },
  // não atira: arma espinhos na estrada, no máximo "guarda" de cada vez
  armadilheiro: { fase: 27, tipo: 'fis', nome: ['Armadilheiro', 'Trapper', 'Trampero'], desc: ['Arma espinhos na estrada e repõe os que foram usados, mas eles não pegam quem voa', 'Sets spikes on the road and replaces the used ones, but they can’t catch flyers', 'Pone pinchos en el camino y repone los usados, pero no atrapan a los que vuelan'],
    n: [{ custo: 110, dano: 70, cad: 2.4, alc: 165, area: 34, guarda: 3 }, { custo: 140, dano: 125, cad: 2.2, alc: 175, area: 36, guarda: 4 }, { custo: 200, dano: 210, cad: 2, alc: 190, area: 38, guarda: 5 }],
    esp: [{ id: 'minas', custo: 370, dano: 290, cad: 2.1, alc: 200, area: 82, guarda: 5, mina: true, nome: ['Minas de Pólvora', 'Powder Mines', 'Minas de Pólvora'], desc: ['A armadilha explode e acerta todo mundo que estiver em volta', 'The trap blows up and hits everyone around it', 'La trampa explota y alcanza a todos los que estén alrededor'] },
      { id: 'lacos', custo: 340, dano: 230, cad: 1.7, alc: 200, area: 42, guarda: 6, prende: 1.5, nome: ['Laços de Caça', 'Hunting Snares', 'Lazos de Caza'], desc: ['Prende o inimigo no lugar por um tempinho, mas os chefes se soltam mais rápido', 'Holds enemies in place for a moment, but bosses break free sooner', 'Atrapa al enemigo por un momento, pero los jefes se sueltan antes'] }] },
  // forte, longe e ritmo: bônus das torres dentro do alcance. Vale só o melhor farol, eles não somam.
  farol: { fase: 37, ar: true, tipo: 'mag', nome: ['Farol Real', 'Royal Beacon', 'Faro Real'], desc: ['A luz deixa as torres vizinhas mais fortes e com mais alcance, e ainda mostra os invisíveis', 'Its light makes nearby towers stronger with longer range, and it reveals the invisible', 'Su luz da más fuerza y alcance a las torres vecinas, y además muestra a los invisibles'],
    n: [{ custo: 140, dano: 14, cad: 1.2, alc: 125, forte: .1, longe: .05 }, { custo: 160, dano: 24, cad: 1.2, alc: 130, forte: .15, longe: .07 }, { custo: 220, dano: 40, cad: 1.1, alc: 135, forte: .2, longe: .1 }],
    esp: [{ id: 'chama', custo: 380, dano: 60, cad: 1, alc: 165, forte: .2, longe: .1, ritmo: .12, nome: ['Chama da Guerra', 'War Flame', 'Llama de Guerra'], desc: ['A luz chega mais longe, e as torres vizinhas também atiram mais rápido', 'The light reaches farther, and nearby towers also shoot faster', 'La luz llega más lejos, y las torres vecinas también disparan más rápido'] },
      { id: 'sagrada', custo: 380, dano: 34, cad: 1, alc: 165, forte: .2, longe: .1, queima: 24, nome: ['Luz Sagrada', 'Holy Light', 'Luz Sagrada'], desc: ['Queima os inimigos que passam pela luz e corta as defesas deles pela metade', 'Burns enemies that walk into the light and cuts their defenses in half', 'Quema a los enemigos que pasan por la luz y reduce sus defensas a la mitad'] }] },
};
globalThis.FASE_ESP = 6; // fase que libera as especializações

globalThis.PAGA = 1.6; // cada inimigo derrotado paga o "ouro" dele vezes isto
// arm/res: fração do dano físico/mágico que o inimigo ignora. ouro também mede o "peso" dele na onda.
globalThis.INIMIGOS = {
  goblin: { vida: 45, vel: 60, ouro: 5, raio: 15, nome: ['Goblin', 'Goblin', 'Goblin'], desc: ['Sozinho não assusta ninguém, mas em bando dá trabalho', 'Alone he scares no one, but a whole pack is trouble', 'Solo no asusta a nadie, pero en grupo da trabajo'] },
  bandido: { vida: 80, vel: 55, arm: .15, ouro: 7, raio: 16, dano: 12, nome: ['Bandido', 'Bandit', 'Bandido'], desc: ['Sabe brigar, por isso costuma dar trabalho para os seus soldados', 'He knows how to fight, so he can give your soldiers a hard time', 'Sabe pelear, por eso suele complicar a tus soldados'] },
  lobo: { vida: 48, vel: 108, ouro: 6, raio: 16, nome: ['Lobo', 'Wolf', 'Lobo'], desc: ['Corre tanto que passa pelas torres antes que elas atirem muito', 'Runs so fast that towers barely have time to shoot', 'Corre tanto que las torres apenas tienen tiempo de disparar'] },
  orc: { vida: 170, vel: 45, arm: .3, ouro: 11, raio: 20, dano: 14, nome: ['Orc', 'Orc', 'Orco'], desc: ['É forte e ainda usa uma armadura de couro que segura parte das flechas', 'He is strong and wears leather armor that stops some of the arrows', 'Es fuerte y además lleva una armadura de cuero que frena parte de las flechas'] },
  morcego: { vida: 55, vel: 78, voa: true, ouro: 7, raio: 14, nome: ['Morcego', 'Bat', 'Murciélago'], desc: ['Como ele voa, seus soldados e canhões não conseguem acertar', 'Since it flies, your soldiers and cannons can’t hit it', 'Como vuela, tus soldados y cañones no pueden alcanzarlo'] },
  escudeiro: { vida: 190, vel: 42, arm: .65, ouro: 14, raio: 20, dano: 14, nome: ['Escudeiro', 'Shieldbearer', 'Escudero'], desc: ['A armadura dele segura quase todas as flechas, então o melhor é usar magia', 'His armor stops most arrows, so magic is your best bet', 'Su armadura frena casi todas las flechas, así que lo mejor es usar magia'] },
  xama: { vida: 150, vel: 48, res: .3, ouro: 15, raio: 17, cura: 14, nome: ['Xamã', 'Shaman', 'Chamán'], desc: ['Vai curando os companheiros pelo caminho, por isso tente derrotar ele primeiro', 'He heals his friends along the way, so try to take him down first', 'Va curando a sus compañeros por el camino, así que intenta derrotarlo primero'] },
  aranha: { vida: 120, vel: 62, res: .25, ouro: 9, raio: 18, filhos: ['filhote', 3], nome: ['Aranha', 'Spider', 'Araña'], desc: ['Quando ela morre, 3 filhotes saem correndo para o castelo', 'When she dies, 3 spiderlings run out toward the castle', 'Cuando muere, 3 crías salen corriendo hacia el castillo'] },
  filhote: { vida: 26, vel: 92, ouro: 1, raio: 10, dano: 3, nome: ['Filhote', 'Spiderling', 'Cría'], desc: ['É fraquinho, mas corre bastante e quase nunca vem sozinho', 'It is tiny and weak, but it runs fast and rarely comes alone', 'Es débil, pero corre mucho y casi nunca viene sola'] },
  esqueleto: { vida: 95, vel: 55, ouro: 9, raio: 16, renasce: true, nome: ['Esqueleto', 'Skeleton', 'Esqueleto'], desc: ['Você derruba, ele se levanta, e só na segunda vez fica no chão', 'You knock him down and he gets back up, but the second time he stays down', 'Lo derribas y se vuelve a levantar, pero a la segunda ya no se mueve'] },
  fantasma: { vida: 120, vel: 58, arm: .8, livre: true, ouro: 13, raio: 17, nome: ['Fantasma', 'Ghost', 'Fantasma'], desc: ['Passa pelo meio dos soldados e quase não sente as flechas, mas magia resolve', 'Walks right through soldiers and barely feels arrows, but magic works well', 'Pasa entre los soldados y casi no siente las flechas, pero la magia sí le hace daño'] },
  ogro: { vida: 640, vel: 34, arm: .1, ouro: 30, raio: 28, dano: 40, custa: 2, nome: ['Ogro', 'Ogre', 'Ogro'], desc: ['É lento, mas aguenta muita pancada e tira 2 vidas se chegar ao castelo', 'He is slow but very tough, and takes 2 lives if he reaches the castle', 'Es lento, pero aguanta mucho y quita 2 vidas si llega al castillo'] },
  bruxa: { vida: 240, vel: 48, res: .6, ouro: 21, raio: 17, trava: 2.5, nome: ['Bruxa', 'Witch', 'Bruja'], desc: ['Joga feitiços nas torres, que ficam um tempo sem atacar', 'She casts spells on your towers, which stop attacking for a while', 'Lanza hechizos a las torres, que dejan de atacar por un rato'] },
  troll: { vida: 440, vel: 46, ouro: 25, raio: 25, dano: 28, regen: 16, nome: ['Troll', 'Troll', 'Trol'], desc: ['Recupera vida enquanto anda, mas para de se curar se for queimado ou envenenado', 'He heals as he walks, but not while he is burning or poisoned', 'Recupera vida mientras camina, pero deja de curarse si está ardiendo o envenenado'] },
  gargula: { vida: 220, vel: 62, voa: true, arm: .5, ouro: 18, raio: 19, nome: ['Gárgula', 'Gargoyle', 'Gárgola'], desc: ['Além de voar, tem a pele de pedra, então flecha faz pouco efeito', 'It flies and also has stone skin, so arrows don’t do much', 'Además de volar, tiene la piel de piedra, así que las flechas le hacen poco'] },
  cavaleiro: { vida: 480, vel: 50, arm: .75, res: .1, ouro: 29, raio: 22, dano: 32, nome: ['Cavaleiro Negro', 'Black Knight', 'Caballero Negro'], desc: ['Vem coberto de aço da cabeça aos pés, mas quase não aguenta magia', 'He is covered in steel from head to toe, but magic gets through easily', 'Viene cubierto de acero de pies a cabeza, pero la magia le hace mucho daño'] },
  caveira: { vida: 75, vel: 74, res: .3, ouro: 8, raio: 15, dano: 9, nome: ['Caveira', 'Flaming Skull', 'Calavera'], desc: ['É rápida e pega fogo verde, e às vezes ela já foi um inimigo que você derrotou', 'It is fast and burns with green fire, and sometimes it used to be an enemy you defeated', 'Es rápida y arde con fuego verde, y a veces fue un enemigo que ya derrotaste'] },
  necromante: { vida: 380, vel: 40, res: .5, ouro: 30, raio: 18, revive: [3, 5, 240], nome: ['Necromante', 'Necromancer', 'Nigromante'], desc: ['Traz de volta como caveiras os inimigos que caíram perto dele, por isso derrote ele primeiro', 'He brings enemies that fell near him back as skulls, so take him down first', 'Trae de vuelta como calaveras a los enemigos caídos cerca de él, así que derrótalo primero'] },
  catapulta: { vida: 330, vel: 32, arm: .35, ouro: 24, raio: 22, dano: 12, custa: 2, semveneno: true, lenha: true, pedra: [270, 2.5, 7], nome: ['Catapulta', 'Catapult', 'Catapulta'], desc: ['Joga pedras que param suas torres por um tempo, mas é de madeira e queima fácil', 'It throws rocks that stop your towers for a while, but it is made of wood and burns easily', 'Lanza piedras que paran tus torres un rato, pero es de madera y arde con facilidad'] },
  samurai: { vida: 330, vel: 60, arm: .3, ouro: 24, raio: 18, dano: 30, apara: true, nome: ['Samurai', 'Samurai', 'Samurái'], desc: ['Corta no ar metade das flechas, então prefira canhões e magia', 'He cuts half of your arrows out of the air, so cannons and magic work better', 'Corta en el aire la mitad de las flechas, así que usa cañones y magia'] },
  ciclope: { vida: 860, vel: 33, arm: .1, res: 1, imune: true, ouro: 40, raio: 29, dano: 48, custa: 3, nome: ['Ciclope', 'Cyclops', 'Cíclope'], desc: ['É muito forte e a magia das torres não machuca ele, então use flechas e canhões', 'He is very strong and tower magic does not hurt him, so use arrows and cannons', 'Es muy fuerte y la magia de las torres no le hace daño, así que usa flechas y cañones'] },
  escaravelho: { vida: 140, vel: 74, arm: .7, ouro: 12, raio: 16, nome: ['Escaravelho', 'Scarab', 'Escarabajo'], desc: ['Corre bastante e tem um casco duro, por isso prefira usar magia', 'It is fast and has a hard shell, so magic works better', 'Corre mucho y tiene un caparazón duro, así que es mejor usar magia'] },
  mumia: { vida: 400, vel: 37, ouro: 18, raio: 19, dano: 22, semveneno: true, nome: ['Múmia', 'Mummy', 'Momia'], desc: ['Já morreu faz tempo, então veneno não faz nada com ela', 'It died a long time ago, so poison does nothing to it', 'Murió hace mucho tiempo, así que el veneno no le hace nada'] },
  golem: { vida: 1150, vel: 28, arm: .55, res: .55, ouro: 46, raio: 30, dano: 55, custa: 3, nome: ['Golem', 'Golem', 'Gólem'], desc: ['É feito de pedra, resiste a quase tudo e tira 3 vidas se chegar ao castelo', 'He is made of stone, resists almost anything and takes 3 lives if he reaches the castle', 'Es de piedra, resiste casi todo y quita 3 vidas si llega al castillo'] },
  salamandra: { vida: 280, vel: 82, arm: .1, res: .4, semgelo: true, ouro: 19, raio: 20, dano: 20, nome: ['Salamandra', 'Salamander', 'Salamandra'], desc: ['Corre bastante e tem o corpo tão quente que o gelo não funciona nela', 'It runs fast, and its body is so hot that frost has no effect', 'Corre mucho y tiene el cuerpo tan caliente que el hielo no le hace nada'] },
  wyvern: { vida: 540, vel: 66, voa: true, arm: .2, res: .2, ouro: 33, raio: 26, custa: 2, nome: ['Wyvern', 'Wyvern', 'Guiverno'], desc: ['É um primo menor do dragão, que voa e tira 2 vidas se chegar ao castelo', 'A smaller cousin of the dragon that flies and takes 2 lives if it reaches the castle', 'Es un primo menor del dragón, que vuela y quita 2 vidas si llega al castillo'] },
  pirata: { vida: 290, vel: 57, arm: .15, ouro: 20, raio: 18, dano: 22, rouba: 12, nome: ['Pirata', 'Pirate', 'Pirata'], desc: ['Rouba suas moedas quando passa perto de uma torre, mas devolve tudo se você derrotar ele', 'He steals your coins when he passes near a tower, but you get them back if you defeat him', 'Te roba monedas cuando pasa cerca de una torre, pero las recuperas si lo derrotas'] },
  peixe: { vida: 250, vel: 60, res: .2, ouro: 20, raio: 18, dano: 20, mergulha: [2, 4.5], nome: ['Homem-Peixe', 'Fishman', 'Hombre Pez'], desc: ['De vez em quando ele mergulha, e enquanto está embaixo ninguém consegue acertar', 'He dives now and then, and while he is under nobody can hit him', 'De vez en cuando se sumerge, y mientras está abajo nadie puede alcanzarlo'] },
  caranguejo: { vida: 430, vel: 44, arm: .85, res: .3, ouro: 27, raio: 23, dano: 26, casco: true, nome: ['Caranguejo Gigante', 'Giant Crab', 'Cangrejo Gigante'], desc: ['O casco segura quase tudo, menos as explosões, então vá de canhão', 'His shell stops almost anything except explosions, so bring cannons', 'Su caparazón frena casi todo menos las explosiones, así que usa cañones'] },
  papagaio: { vida: 125, vel: 82, voa: true, ouro: 14, raio: 15, bomba: 3, nome: ['Papagaio-Bomba', 'Bomb Parrot', 'Loro Bomba'], desc: ['Explode em cima da primeira torre que encontrar, e ela fica um tempo parada', 'It blows up on the first tower it finds, and that tower stops for a while', 'Explota sobre la primera torre que encuentra, y esa torre queda parada un rato'] },
  vampiro: { vida: 430, vel: 54, res: .3, ouro: 28, raio: 18, dano: 34, suga: .07, nome: ['Vampiro', 'Vampire', 'Vampiro'], desc: ['Recupera vida toda vez que bate nos seus soldados ou no herói', 'He heals every time he hits your soldiers or your hero', 'Recupera vida cada vez que golpea a tus soldados o a tu héroe'] },
  lobisomem: { vida: 480, vel: 54, arm: .1, ouro: 28, raio: 21, dano: 34, fera: true, nome: ['Lobisomem', 'Werewolf', 'Hombre Lobo'], desc: ['Quando perde metade da vida ele fica furioso, e aí corre e bate muito mais', 'When he loses half his health he goes wild, and then he runs and hits much harder', 'Cuando pierde la mitad de la vida se enfurece, y entonces corre y golpea mucho más'] },
  assassino: { vida: 240, vel: 68, ouro: 25, raio: 17, dano: 40, oculta: true, nome: ['Assassino', 'Assassin', 'Asesino'], desc: ['Anda invisível até passar perto de uma tocha, de um soldado, do herói ou do seu aliado', 'He walks unseen until he passes near a torch, a soldier, your hero or your ally', 'Camina invisible hasta que pasa cerca de una antorcha, un soldado, tu héroe o tu aliado'] },
  estandarte: { vida: 350, vel: 47, arm: .3, ouro: 27, raio: 18, dano: 18, apressa: 130, nome: ['Porta-Estandarte', 'Standard Bearer', 'Portaestandarte'], desc: ['Quem anda perto dele fica mais rápido, então derrote ele antes dos outros', 'Everyone walking near him gets faster, so defeat him before the others', 'Los que caminan cerca de él van más rápido, así que derrótalo antes que a los demás'] },
  sombra: { vida: 420, vel: 50, res: .5, ouro: 24, raio: 22, dano: 30, nome: ['Cópia Sombria', 'Dark Copy', 'Copia Sombría'], desc: ['É só uma cópia do Rei das Sombras, mas também sabe bater', 'It is only a copy of the Shadow King, but it can fight too', 'Es solo una copia del Rey de las Sombras, pero también sabe pelear'] },
  gosma: { vida: 420, vel: 44, arm: .35, ouro: 24, raio: 22, dano: 22, filhos: ['gosminha', 3], nome: ['Gosma Antiga', 'Ancient Slime', 'Baba Antigua'], desc: ['Quando ela estoura, vira 3 gosmas menores que correm muito mais', 'When it bursts, it turns into 3 smaller slimes that run much faster', 'Cuando revienta, se convierte en 3 babas más pequeñas que corren mucho más'] },
  gosminha: { vida: 120, vel: 80, arm: .15, ouro: 1, raio: 13, dano: 8, nome: ['Gosminha', 'Little Slime', 'Babita'], desc: ['Sobrou de uma gosma maior e está com pressa para chegar ao castelo', 'What is left of a bigger slime, and it is in a hurry to reach the castle', 'Es lo que quedó de una baba más grande y tiene prisa por llegar al castillo'] },
  guardiao: { vida: 460, vel: 44, arm: .3, res: .2, ouro: 34, raio: 22, dano: 34, escudo: [.5, 3.5], semveneno: true, nome: ['Guardião de Cristal', 'Crystal Guardian', 'Guardián de Cristal'], desc: ['O escudo dele volta se ninguém acertar por alguns segundos, então não pare de atirar', 'His shield comes back if nobody hits him for a few seconds, so keep shooting', 'Su escudo vuelve si nadie lo golpea por unos segundos, así que no dejes de disparar'] },
  olho: { vida: 330, vel: 56, voa: true, res: .55, ouro: 27, raio: 19, trava: 2.2, nome: ['Olho Vigia', 'Watching Eye', 'Ojo Vigía'], desc: ['Voa por cima dos soldados e faz parar a torre que ele estiver olhando', 'It flies over your soldiers and stops the tower it is looking at', 'Vuela por encima de los soldados y detiene la torre que esté mirando'] },
  errante: { vida: 400, vel: 42, res: .45, ouro: 32, raio: 18, dano: 24, salta: [130, 5], nome: ['Mago Errante', 'Wandering Mage', 'Mago Errante'], desc: ['Some e aparece mais na frente, por isso não junte todas as torres no mesmo lugar', 'He vanishes and shows up further ahead, so don’t put all your towers in one place', 'Desaparece y aparece más adelante, así que no juntes todas las torres en el mismo lugar'] },
  reigoblin: { chefe: true, vida: 2400, vel: 30, arm: .2, ouro: 120, raio: 38, dano: 45, custa: 20, invoca: ['goblin', 3, 7], nome: ['Rei Goblin', 'Goblin King', 'Rey Goblin'], desc: ['Não gosta de lutar sozinho, por isso vive chamando mais goblins', 'He doesn’t like to fight alone, so he keeps calling more goblins', 'No le gusta luchar solo, por eso no para de llamar a más goblins'] },
  rainha: { chefe: true, vida: 4200, vel: 32, res: .35, ouro: 160, raio: 42, dano: 55, custa: 20, invoca: ['filhote', 5, 5], nome: ['Rainha Aranha', 'Spider Queen', 'Reina Araña'], desc: ['Vai botando ovos pelo caminho, e cada um vira mais um filhote para derrotar', 'She lays eggs along the way, and each one is another spiderling to beat', 'Va poniendo huevos por el camino, y de cada uno sale otra cría que derrotar'] },
  gigante: { chefe: true, vida: 7000, vel: 25, arm: .3, res: .2, semgelo: true, ouro: 200, raio: 46, dano: 90, custa: 20, abala: [230, 2.5, 8], nome: ['Gigante de Gelo', 'Frost Giant', 'Gigante de Hielo'], desc: ['Quando ele pisa forte, as torres que estão perto param de funcionar por um tempo', 'When he stomps the ground, nearby towers stop working for a while', 'Cuando pisa fuerte, las torres cercanas dejan de funcionar por un rato'] },
  farao: { chefe: true, vida: 9000, vel: 27, arm: .2, res: .45, semveneno: true, ouro: 240, raio: 40, dano: 70, custa: 20, invoca: ['mumia', 2, 9], regen: 30, nome: ['Faraó Eterno', 'Eternal Pharaoh', 'Faraón Eterno'], desc: ['Recupera vida o tempo todo e ainda acorda múmias para lutar com ele', 'He heals all the time and also wakes up mummies to fight with him', 'Recupera vida todo el tiempo y además despierta momias para que luchen con él'] },
  dragao: { chefe: true, vida: 14000, vel: 26, arm: .4, res: .4, semgelo: true, ouro: 300, raio: 54, dano: 130, custa: 20, abala: [270, 3, 7], invoca: ['salamandra', 2, 11], nome: ['Dragão Ancestral', 'Ancient Dragon', 'Dragón Ancestral'], desc: ['O reino inteiro tem medo dele, porque o seu sopro faz as torres pararem de atacar', 'The whole realm fears him, because his breath makes towers stop attacking', 'Todo el reino le teme, porque su aliento hace que las torres dejen de atacar'] },
  kraken: { chefe: true, vida: 15000, vel: 25, arm: .2, res: .3, ouro: 340, raio: 50, dano: 130, custa: 20, prende: [330, 3, 4, 7], invoca: ['peixe', 2, 11], nome: ['Kraken', 'Kraken', 'Kraken'], desc: ['Os tentáculos dele agarram as torres, que só voltam a atirar quando ele solta', 'His tentacles grab your towers, which only shoot again when he lets go', 'Sus tentáculos agarran las torres, que solo vuelven a disparar cuando las suelta'] },
  reisombras: { chefe: true, vida: 16500, vel: 26, arm: .35, res: .35, ouro: 400, raio: 44, dano: 140, custa: 20, invoca: ['sombra', 2, 9], nome: ['Rei das Sombras', 'Shadow King', 'Rey de las Sombras'], desc: ['Foi ele quem começou a guerra, e luta criando cópias de si mesmo', 'He is the one who started the war, and he fights by making copies of himself', 'Fue él quien empezó la guerra, y lucha creando copias de sí mismo'] },
  colosso: { chefe: true, vida: 19000, vel: 24, arm: .4, res: .3, semveneno: true, ouro: 440, raio: 48, dano: 150, custa: 20, escudo: [.12, 6], abala: [250, 2.5, 8], invoca: ['guardiao', 1, 11], nome: ['Colosso Esquecido', 'Forgotten Colossus', 'Coloso Olvidado'], desc: ['Dormiu por mil anos guardando o Reino Perdido, e acordou de mau humor', 'He slept for a thousand years guarding the Lost Realm, and he woke up in a bad mood', 'Durmió mil años protegiendo el Reino Perdido, y despertó de mal humor'] },
};
// quem aparece em cada região e a partir de qual fase dela (1 a 10)
globalThis.ELENCO = [
  { goblin: 1, bandido: 2, lobo: 3, orc: 4, morcego: 5, caveira: 6, escudeiro: 7, xama: 8, catapulta: 9 },
  { goblin: 1, lobo: 1, orc: 1, aranha: 1, esqueleto: 2, morcego: 3, fantasma: 4, xama: 5, caveira: 1, ogro: 6, necromante: 7, bruxa: 8, samurai: 9 },
  { bandido: 1, lobo: 1, troll: 1, escudeiro: 2, gargula: 3, ogro: 4, cavaleiro: 5, caveira: 1, samurai: 2, ciclope: 6, necromante: 7, fantasma: 8, catapulta: 9 },
  { escaravelho: 1, mumia: 2, orc: 1, gargula: 3, bruxa: 4, ogro: 5, golem: 7, necromante: 6, cavaleiro: 8, samurai: 1, ciclope: 7, catapulta: 9 },
  { salamandra: 1, orc: 1, wyvern: 2, cavaleiro: 2, troll: 3, bruxa: 4, golem: 5, necromante: 6, gargula: 3, samurai: 7, catapulta: 8, ciclope: 9 },
  { pirata: 1, bandido: 1, orc: 1, escudeiro: 1, peixe: 2, caranguejo: 3, papagaio: 4, xama: 5, ogro: 5, troll: 6, wyvern: 6, catapulta: 7, bruxa: 8, samurai: 8, ciclope: 9 },
  { vampiro: 1, esqueleto: 1, morcego: 1, caveira: 1, cavaleiro: 2, fantasma: 2, lobisomem: 3, necromante: 4, gargula: 4, assassino: 5, bruxa: 6, estandarte: 7, golem: 8, ciclope: 8, samurai: 9 },
  { gosma: 1, escaravelho: 1, vampiro: 1, cavaleiro: 1, guardiao: 2, gargula: 3, olho: 4, estandarte: 4, errante: 5, samurai: 6, necromante: 6, golem: 7, lobisomem: 7, ciclope: 8, wyvern: 9 },
];

globalThis.HEROIS = {
  aldric: { fase: 1, vida: 260, dano: 22, cad: .85, vel: 138, nome: ['Sir Aldric', 'Sir Aldric', 'Sir Aldric'], papel: ['Cavaleiro', 'Knight', 'Caballero'], recarga: 18,
    hab: ['Golpe Giratório', 'Whirlwind', 'Golpe Giratorio'], habDesc: ['Gira a espada, fere e deixa tonto quem está em volta', 'Spins his sword to hurt and stun everyone nearby', 'Gira la espada, hiere y aturde a los que están cerca'] },
  liana: { fase: 11, vida: 170, dano: 26, cad: .66, vel: 153, tiro: 210, nome: ['Liana', 'Liana', 'Liana'], papel: ['Arqueira', 'Ranger', 'Arquera'], recarga: 20,
    hab: ['Chuva de Flechas', 'Arrow Rain', 'Lluvia de Flechas'], habDesc: ['Solta flechas em até 12 inimigos que estiverem por perto', 'She rains arrows on up to 12 enemies nearby', 'Lanza flechas a hasta 12 enemigos que estén cerca'] },
  thorin: { fase: 21, vida: 420, dano: 30, cad: 1.05, vel: 110, nome: ['Durgan', 'Durgan', 'Durgan'], papel: ['Mestre Anão', 'Dwarf Master', 'Maestro Enano'], recarga: 28,
    hab: ['Martelo e Bigorna', 'Hammer and Anvil', 'Martillo y Yunque'], habDesc: ['Faz todas as torres atacarem 50% mais rápido por 8 segundos', 'Makes all towers attack 50% faster for 8 seconds', 'Hace que todas las torres ataquen 50% más rápido por 8 segundos'] },
  morgana: { fase: 31, vida: 200, dano: 44, cad: 1.14, vel: 133, tiro: 190, magico: true, nome: ['Selene', 'Selene', 'Selene'], papel: ['Feiticeira', 'Sorceress', 'Hechicera'], recarga: 24,
    hab: ['Tempestade Arcana', 'Arcane Storm', 'Tormenta Arcana'], habDesc: ['Faz cair raios mágicos que acertam muitos inimigos de uma vez', 'She calls down magic bolts that hit many enemies at once', 'Hace caer rayos mágicos que golpean a muchos enemigos a la vez'] },
};
globalThis.HEROI_MAX = 20;
globalThis.forcaHeroi = (id, nivel, m) => { const h = HEROIS[id], g = k => m?.[k] || 0, f = (1 + .12 * g('treino')) * (1 + .11 * (nivel - 1)); return { vida: h.vida * f, dano: h.dano * f, vel: h.vel * (1 + .12 * g('botas')), cad: h.cad / (1 + .08 * g('golpes')) }; };
globalThis.xpDoNivel = n => Math.round(60 * n ** 1.5); // para sair do nível n

globalThis.MAGIAS = {
  meteoro: { fase: 1, recarga: 45, dano: 90, area: 95, mira: true, nome: ['Meteoros', 'Meteors', 'Meteoros'], desc: ['Faz chover fogo no lugar que você tocar', 'Makes fire rain down wherever you tap', 'Hace llover fuego en el lugar que toques'] },
  reforco: { fase: 4, recarga: 30, vida: 80, dano: 9, dura: 22, mira: true, nome: ['Reforços', 'Reinforcements', 'Refuerzos'], desc: ['Chama dois soldados que lutam ao seu lado por 22 segundos', 'Calls two soldiers who fight by your side for 22 seconds', 'Llama a dos soldados que luchan a tu lado por 22 segundos'] },
  inverno: { fase: 15, recarga: 75, dura: 3.5, nome: ['Inverno Súbito', 'Sudden Winter', 'Invierno Súbito'], desc: ['Congela os inimigos do mapa inteiro por alguns segundos', 'Freezes enemies all over the map for a few seconds', 'Congela a los enemigos de todo el mapa por unos segundos'] },
};

// Aliados: liberados e melhorados na Academia, um por fase. Ninguém ataca eles. dano e cura crescem com a campanha, como as magias.
globalThis.ALIADOS = {
  loboguerra: { fase: 7, custo: [3, 3, 4, 5], vel: 185, dano: 19, cad: .7, nome: ['Lobo de Guerra', 'War Wolf', 'Lobo de Guerra'], desc: ['Corre atrás dos inimigos mais rápidos, e a mordida ainda deixa eles lentos', 'He chases the fastest enemies, and his bite slows them down too', 'Persigue a los enemigos más rápidos, y su mordida además los vuelve lentos'] },
  curandeira: { fase: 10, custo: [3, 3, 4, 5], vel: 125, cura: .15, bencao: .65, cad: 2.4, nome: ['Curandeira', 'Healer', 'Curandera'], desc: ['Cura o herói e os soldados e deixa os golpes deles mais fortes, e o herói ainda volta mais rápido quando cai', 'She heals your hero and soldiers and makes their hits stronger, and the hero comes back faster after falling', 'Cura al héroe y a los soldados y hace más fuertes sus golpes, y el héroe además vuelve más rápido cuando cae'] },
  ferreiro: { fase: 14, custo: [3, 3, 4, 5], vel: 120, ritmo: .3, raio: 150, nome: ['Ferreiro', 'Blacksmith', 'Herrero'], desc: ['Conserta as torres paradas, e quando está tudo bem ele faz a melhor torre e as vizinhas dela atirarem mais rápido', 'He fixes towers that stopped, and when all is well he makes your best tower and the ones around it shoot faster', 'Repara las torres paradas, y cuando todo va bien hace que tu mejor torre y las de alrededor disparen más rápido'] },
  falcao: { fase: 19, custo: [3, 3, 4, 5], vel: 270, dano: 34, cad: .75, voa: true, nome: ['Falcão', 'Falcon', 'Halcón'], desc: ['Só ataca os inimigos que voam, mas nenhum deles consegue fugir', 'He only attacks flying enemies, but none of them can get away', 'Solo ataca a los enemigos que vuelan, pero ninguno logra escapar'] },
  dragaozinho: { fase: 33, custo: [6, 5, 6, 7], vel: 150, dano: 22, queima: 7, cad: 3.6, voa: true, nome: ['Filhote de Dragão', 'Baby Dragon', 'Cría de Dragón'], desc: ['Voa até onde tem mais inimigos juntos e solta fogo neles', 'He flies to where most enemies are gathered and breathes fire on them', 'Vuela hasta donde hay más enemigos juntos y les lanza fuego'] },
};

// Academia: melhorias permanentes, pagas com estrelas. Cada uma tem 4 graus.
globalThis.CUSTO_GRAU = [1, 2, 3, 4]; globalThis.custoGrau = (id, g) => (ALIADOS[id]?.custo || CUSTO_GRAU)[g];
const quatro = t => [t, t, t, t], TORRE4 = [['Dano +10%', 'Damage +10%', 'Daño +10%'], ['Alcance +8%', 'Range +8%', 'Alcance +8%'], ['Dano +15%', 'Damage +15%', 'Daño +15%'], ['Preço em ouro −12%', 'Gold price −12%', 'Precio en oro −12%']];
const magia4 = t => [t, ['Tempo de recarga −15%', 'Recharge time −15%', 'Tiempo de recarga −15%'], t, ['Tempo de recarga −20%', 'Recharge time −20%', 'Tiempo de recarga −20%']];
const MAGIA4 = { meteoro: magia4(['Dano do fogo +25%', 'Fire damage +25%', 'Daño del fuego +25%']), reforco: magia4(['Vida e dano deles +25%', 'Their health and damage +25%', 'Su vida y daño +25%']), inverno: magia4(['Congela por mais tempo +25%', 'Freezes for longer +25%', 'Congela por más tiempo +25%']) };
// O que cada melhoria faz de verdade, mostrado na Academia. Torres e aliados usam a própria descrição.
const EXPLICA = {
  armadilheiro: ['Ele arma espinhos na estrada, e o alcance é até onde as armadilhas podem ficar', 'He sets spikes on the road, and range is how far away the traps can be', 'Pone pinchos en el camino, y el alcance es hasta dónde pueden quedar las trampas'],
  farol: ['A luz fortalece as torres vizinhas, e dois faróis perto da mesma torre não somam', 'The light boosts nearby towers, and two beacons near the same tower don’t add up', 'La luz refuerza las torres vecinas, y dos faros cerca de la misma torre no se suman'],
  quartel: ['Os soldados seguram os inimigos na estrada, e o alcance é até onde você pode mandar eles', 'Soldiers hold enemies on the road, and range is how far away you can send them', 'Los soldados frenan a los enemigos en el camino, y el alcance es hasta dónde puedes enviarlos'],
  meteoro: ['Faz chover fogo no lugar que você tocar, e a recarga é a espera até poder usar de novo', 'Makes fire rain wherever you tap, and recharge is the wait before you can use it again', 'Hace llover fuego donde toques, y la recarga es la espera hasta poder usarlo otra vez'],
  reforco: ['Chama dois soldados por 22 segundos, e a recarga é a espera até poder chamar de novo', 'Calls two soldiers for 22 seconds, and recharge is the wait before you can call again', 'Llama a dos soldados por 22 segundos, y la recarga es la espera hasta poder llamar otra vez'],
  inverno: ['Congela os inimigos do mapa inteiro, mas os chefes só ficam parados metade do tempo', 'Freezes enemies all over the map, but bosses only stay frozen for half the time', 'Congela a los enemigos de todo el mapa, pero los jefes solo quedan quietos la mitad del tiempo'],
  cofres: ['Você começa cada fase com mais ouro, então já dá para construir mais torres antes da primeira onda', 'You start every stage with more gold, so you can build more towers before the first wave', 'Empiezas cada fase con más oro, así puedes construir más torres antes de la primera oleada'],
  muralha: ['São as vidas do castelo, que você perde quando um inimigo chega até ele. No Heroico são sempre 6', 'These are the castle’s lives, which you lose when an enemy reaches it. Heroic always has 6', 'Son las vidas del castillo, que pierdes cuando un enemigo llega hasta él. En Heroico siempre son 6'],
  saque: ['Cada inimigo derrotado deixa mais ouro para você gastar nas torres durante a fase', 'Every enemy you defeat leaves more gold to spend on towers during the stage', 'Cada enemigo derrotado deja más oro para gastar en torres durante la fase'],
  obras: ['Quando você vende uma torre, recebe de volta uma parte maior do ouro que gastou nela', 'When you sell a tower, you get back a bigger part of the gold you spent on it', 'Cuando vendes una torre, recuperas una parte mayor del oro que gastaste en ella'],
  treino: ['O herói aguenta mais pancada e bate mais forte, e isso vale para qualquer herói que você levar', 'Your hero can take more hits and strikes harder, and it works for any hero you take', 'El héroe aguanta más golpes y pega más fuerte, y sirve para cualquier héroe que lleves'],
  botas: ['O herói chega mais rápido no lugar que você tocar, e isso vale para qualquer herói que você levar', 'Your hero gets to where you tap faster, and it works for any hero you take', 'El héroe llega más rápido al lugar que toques, y sirve para cualquier héroe que lleves'],
  golpes: ['O herói dá mais golpes por segundo, e isso vale para qualquer herói que você levar', 'Your hero lands more hits per second, and it works for any hero you take', 'El héroe da más golpes por segundo, y sirve para cualquier héroe que lleves'],
};
globalThis.MELHORIAS = {
  ...Object.fromEntries(Object.keys(TORRES).map(id => [id, { grupo: 'torres', nome: TORRES[id].nome, graus: TORRE4 }])),
  ...Object.fromEntries(Object.keys(MAGIAS).map(id => [id, { grupo: 'reino', nome: MAGIAS[id].nome, graus: MAGIA4[id] }])),
  ...Object.fromEntries(Object.keys(ALIADOS).map(id => [id, { grupo: 'aliados', nome: ALIADOS[id].nome, graus: [['Entra para o time', 'Joins your team', 'Se une al equipo'], id === 'curandeira' ? ['Cura +30%', 'Healing +30%', 'Cura +30%'] : id === 'ferreiro' ? ['Ajuda nas torres +30%', 'Tower boost +30%', 'Ayuda a torres +30%'] : ['Dano +30%', 'Damage +30%', 'Daño +30%'], ['Mais rápido +20%', 'Speed +20%', 'Más rápido +20%'], id === 'curandeira' ? ['Cura +40%', 'Healing +40%', 'Cura +40%'] : id === 'ferreiro' ? ['Ajuda nas torres +40%', 'Tower boost +40%', 'Ayuda a torres +40%'] : ['Dano +40%', 'Damage +40%', 'Daño +40%']] }])),
  cofres: { grupo: 'reino', nome: ['Cofres Reais', 'Royal Vault', 'Arcas Reales'], graus: quatro(['Ouro no começo da fase +25', 'Gold at stage start +25', 'Oro al empezar la fase +25']) },
  muralha: { grupo: 'reino', nome: ['Muralhas', 'Walls', 'Murallas'], graus: quatro(['Vidas do castelo +2', 'Castle lives +2', 'Vidas del castillo +2']) },
  saque: { grupo: 'reino', nome: ['Saque', 'Plunder', 'Saqueo'], graus: quatro(['Ouro por inimigo +4%', 'Gold per enemy +4%', 'Oro por enemigo +4%']) },
  obras: { grupo: 'reino', nome: ['Mestres de Obras', 'Master Builders', 'Maestros de Obras'], graus: quatro(['Ouro de volta na venda +7%', 'Gold back when selling +7%', 'Oro de vuelta al vender +7%']) },
  treino: { grupo: 'reino', nome: ['Treino do Herói', 'Hero Training', 'Entrenar al Héroe'], graus: quatro(['Vida e dano do herói +12%', 'Hero health and damage +12%', 'Vida y daño del héroe +12%']) },
  botas: { grupo: 'reino', nome: ['Botas do Herói', 'Hero Boots', 'Botas del Héroe'], graus: quatro(['O herói anda 12% mais rápido', 'Hero moves 12% faster', 'El héroe anda 12% más rápido']) },
  golpes: { grupo: 'reino', nome: ['Golpes Rápidos', 'Swift Strikes', 'Golpes Rápidos'], graus: quatro(['O herói ataca 8% mais rápido', 'Hero attacks 8% faster', 'El héroe ataca 8% más rápido']) },
};
MELHORIAS.quartel.graus = [['Dano e vida deles +10%', 'Their damage and health +10%', 'Su daño y vida +10%'], TORRE4[1], ['Dano e vida deles +15%', 'Their damage and health +15%', 'Su daño y vida +15%'], TORRE4[3]];
MELHORIAS.farol.graus = [['Força da luz +10%', 'Light strength +10%', 'Fuerza de la luz +10%'], ['Alcance da luz +8%', 'Light range +8%', 'Alcance de la luz +8%'], ['Força da luz +15%', 'Light strength +15%', 'Fuerza de la luz +15%'], TORRE4[3]];
for (const id in MELHORIAS) MELHORIAS[id].desc = EXPLICA[id] || (TORRES[id] || ALIADOS[id]).desc;

globalThis.xpDaFase = (fase, venceu) => Math.round((60 + fase * 25) * (venceu ? 1 : .35)); // heróis no banco ganham metade

// o Novato vai ficando mais leve ao longo da campanha, para continuar sendo um modo de quem está aprendendo
globalThis.vidaDoModo = (modo, fase) => MODOS[modo].vida - (modo === 'novato' ? .15 * Math.min(1, Math.max(0, nivelFase(fase) - 20) / 40) : 0);
globalThis.MODOS = { novato: { vida: .6, vidas: 20 }, normal: { vida: 1, vidas: 20 }, heroico: { vida: 1.05, vidas: 6 }, infinito: { vida: 1, vidas: 20 } };
globalThis.estrelasPor = (vidas, max) => vidas >= max * .9 ? 3 : vidas >= max * .5 ? 2 : 1;

// Tesouro do Reino: quem vence gastando pouco ganha Coroas. sobra = parte do ouro gerado na fase que não foi gasta.
globalThis.coroasPor = (sobra, modo) => { const n = sobra >= .5 ? 3 : sobra >= .35 ? 2 : sobra >= .2 ? 1 : 0; return modo === 'heroico' ? n * 2 : modo === 'novato' ? Math.min(1, n) : n; };
// Pacotes vendidos por dinheiro na loja do Google: só enfeite, nunca força. ref é o preço de referência, usado enquanto a loja não informa o de verdade.
globalThis.PACOTES = {
  natal: { ref: 'R$ 7,90', nome: ['Natal', 'Christmas', 'Navidad'], desc: ['Os 4 heróis, as torres e o castelo prontos para a ceia', 'All 4 heroes, the towers and the castle ready for Christmas', 'Los 4 héroes, las torres y el castillo listos para la cena'] },
  halloween: { ref: 'R$ 7,90', nome: ['Halloween', 'Halloween', 'Halloween'], desc: ['Os 4 heróis, as torres e o castelo em clima de susto', 'All 4 heroes, the towers and the castle looking spooky', 'Los 4 héroes, las torres y el castillo que dan miedo'] },
  apoiador: { ref: 'R$ 9,90', nome: ['Apoiador', 'Supporter', 'Mecenas'], desc: ['Visual da Guarda Real, selo na tela inicial e seu nome nos créditos', 'Royal Guard looks, a supporter badge and your name in the credits', 'Aspecto de la Guardia Real, sello en el inicio y tu nombre en los créditos'] },
};
globalThis.COROAS_CONQUISTA = 10; // cada conquista paga uma vez
globalThis.COROAS_FASE = 6; // o máximo de uma fase: 50% de sobra no Heroico
// Mercado: só aparência, nada aqui muda a força. usa = onde veste (um herói, 'torres' ou 'castelo'). O desenho fica em arte.js.
globalThis.VISUAIS = {
  'aldric-natal': { usa: 'aldric', pacote: 'natal', nome: ['Cavaleiro Noel', 'Santa Knight', 'Caballero Noel'] },
  'liana-natal': { usa: 'liana', pacote: 'natal', nome: ['Duende do Natal', 'Christmas Elf', 'Duende Navideña'] },
  'thorin-natal': { usa: 'thorin', pacote: 'natal', nome: ['Anão Rena', 'Reindeer Dwarf', 'Enano Reno'] },
  'morgana-natal': { usa: 'morgana', pacote: 'natal', nome: ['Dama do Pinheiro', 'Lady of the Pine', 'Dama del Pino'] },
  'torres-natal': { usa: 'torres', pacote: 'natal', nome: ['Torres de Natal', 'Christmas Towers', 'Torres Navideñas'] },
  'castelo-natal': { usa: 'castelo', pacote: 'natal', nome: ['Castelo de Natal', 'Christmas Castle', 'Castillo Navideño'] },
  'aldric-halloween': { usa: 'aldric', pacote: 'halloween', nome: ['Cabeça de Abóbora', 'Pumpkin Head', 'Cabeza de Calabaza'] },
  'liana-halloween': { usa: 'liana', pacote: 'halloween', nome: ['Gata Preta', 'Black Cat', 'Gata Negra'] },
  'thorin-halloween': { usa: 'thorin', pacote: 'halloween', nome: ['Anão Remendado', 'Patchwork Dwarf', 'Enano Remendado'] },
  'morgana-halloween': { usa: 'morgana', pacote: 'halloween', nome: ['Noiva Fantasma', 'Ghost Bride', 'Novia Fantasma'] },
  'torres-halloween': { usa: 'torres', pacote: 'halloween', nome: ['Torres Assombradas', 'Haunted Towers', 'Torres Embrujadas'] },
  'castelo-halloween': { usa: 'castelo', pacote: 'halloween', nome: ['Castelo Assombrado', 'Haunted Castle', 'Castillo Embrujado'] },
  'aldric-apoiador': { usa: 'aldric', pacote: 'apoiador', nome: ['Guarda Real', 'Royal Guard', 'Guardia Real'] },
  'liana-apoiador': { usa: 'liana', pacote: 'apoiador', nome: ['Arqueira Real', 'Royal Archer', 'Arquera Real'] },
  'thorin-apoiador': { usa: 'thorin', pacote: 'apoiador', nome: ['Martelo Real', 'Royal Hammer', 'Martillo Real'] },
  'morgana-apoiador': { usa: 'morgana', pacote: 'apoiador', nome: ['Maga da Luz', 'Mage of Light', 'Maga de la Luz'] },
  'torres-apoiador': { usa: 'torres', pacote: 'apoiador', nome: ['Torres Reais', 'Royal Towers', 'Torres Reales'] },
  'castelo-apoiador': { usa: 'castelo', pacote: 'apoiador', nome: ['Castelo Real', 'Royal Castle', 'Castillo Real'] },
  'aldric-ouro': { usa: 'aldric', preco: 12, nome: ['Armadura Dourada', 'Golden Armor', 'Armadura Dorada'] },
  'aldric-negro': { usa: 'aldric', preco: 18, nome: ['Cavaleiro da Noite', 'Night Knight', 'Caballero de la Noche'] },
  'aldric-samurai': { usa: 'aldric', preco: 8, nome: ['Samurai', 'Samurai', 'Samurái'] },
  'aldric-dragao': { usa: 'aldric', preco: 12, nome: ['Cavaleiro Dragão', 'Dragon Knight', 'Caballero Dragón'] },
  'aldric-rei': { usa: 'aldric', preco: 15, nome: ['Velho Rei', 'Old King', 'Viejo Rey'] },
  'liana-inverno': { usa: 'liana', preco: 12, nome: ['Caçadora do Gelo', 'Frost Huntress', 'Cazadora del Hielo'] },
  'liana-rubra': { usa: 'liana', preco: 18, nome: ['Capuz Rubro', 'Crimson Hood', 'Capucha Carmesí'] },
  'liana-elfa': { usa: 'liana', preco: 8, nome: ['Elfa da Floresta', 'Forest Elf', 'Elfa del Bosque'] },
  'liana-sombra': { usa: 'liana', preco: 12, nome: ['Sombra Veloz', 'Swift Shadow', 'Sombra Veloz'] },
  'liana-pirata': { usa: 'liana', preco: 15, nome: ['Capitã Pirata', 'Pirate Captain', 'Capitana Pirata'] },
  'thorin-magma': { usa: 'thorin', preco: 12, nome: ['Ferreiro do Magma', 'Magma Smith', 'Herrero del Magma'] },
  'thorin-rei': { usa: 'thorin', preco: 18, nome: ['Rei da Montanha', 'Mountain King', 'Rey de la Montaña'] },
  'thorin-inventor': { usa: 'thorin', preco: 8, nome: ['Inventor', 'Inventor', 'Inventor'] },
  'thorin-gelo': { usa: 'thorin', preco: 12, nome: ['Anão do Gelo', 'Ice Dwarf', 'Enano del Hielo'] },
  'thorin-pirata': { usa: 'thorin', preco: 15, nome: ['Barba Negra', 'Blackbeard', 'Barbanegra'] },
  'morgana-mar': { usa: 'morgana', preco: 12, nome: ['Feiticeira do Mar', 'Sea Sorceress', 'Hechicera del Mar'] },
  'morgana-sol': { usa: 'morgana', preco: 18, nome: ['Dama do Sol', 'Lady of the Sun', 'Dama del Sol'] },
  'morgana-bruxa': { usa: 'morgana', preco: 8, nome: ['Bruxa da Lua', 'Moon Witch', 'Bruja de la Luna'] },
  'morgana-druida': { usa: 'morgana', preco: 12, nome: ['Druida', 'Druid', 'Druida'] },
  'morgana-gelo': { usa: 'morgana', preco: 15, nome: ['Rainha do Gelo', 'Ice Queen', 'Reina del Hielo'] },
  'torres-negro': { usa: 'torres', preco: 20, nome: ['Gelo Negro', 'Black Ice', 'Hielo Negro'] },
  'torres-bosque': { usa: 'torres', preco: 25, nome: ['Bosque Antigo', 'Ancient Woods', 'Bosque Antiguo'] },
  'torres-marmore': { usa: 'torres', preco: 30, nome: ['Mármore Real', 'Royal Marble', 'Mármol Real'] },
  'torres-areia': { usa: 'torres', preco: 10, nome: ['Arenito', 'Sandstone', 'Arenisca'] },
  'torres-coral': { usa: 'torres', preco: 12, nome: ['Recife de Coral', 'Coral Reef', 'Arrecife de Coral'] },
  'torres-doce': { usa: 'torres', preco: 14, nome: ['Torres de Doce', 'Candy Towers', 'Torres de Dulce'] },
  'torres-sombra': { usa: 'torres', preco: 15, nome: ['Pedra das Sombras', 'Shadow Stone', 'Piedra Sombría'] },
  'torres-vulcao': { usa: 'torres', preco: 18, nome: ['Rocha de Lava', 'Lava Rock', 'Roca de Lava'] },
  'torres-ouro': { usa: 'torres', preco: 25, nome: ['Ouro Maciço', 'Solid Gold', 'Oro Macizo'] },
  'castelo-rubro': { usa: 'castelo', preco: 15, nome: ['Castelo Rubro', 'Crimson Castle', 'Castillo Carmesí'] },
  'castelo-noite': { usa: 'castelo', preco: 20, nome: ['Fortaleza da Noite', 'Night Fortress', 'Fortaleza de la Noche'] },
  'castelo-ouro': { usa: 'castelo', preco: 25, nome: ['Palácio Dourado', 'Golden Palace', 'Palacio Dorado'] },
  'castelo-bosque': { usa: 'castelo', preco: 8, nome: ['Castelo do Bosque', 'Woodland Castle', 'Castillo del Bosque'] },
  'castelo-mar': { usa: 'castelo', preco: 10, nome: ['Castelo do Mar', 'Sea Castle', 'Castillo del Mar'] },
  'castelo-gelo': { usa: 'castelo', preco: 12, nome: ['Castelo de Gelo', 'Ice Castle', 'Castillo de Hielo'] },
  'castelo-doce': { usa: 'castelo', preco: 14, nome: ['Castelo de Doce', 'Candy Castle', 'Castillo de Dulce'] },
  'castelo-vampiro': { usa: 'castelo', preco: 15, nome: ['Castelo Vampiro', 'Vampire Castle', 'Castillo Vampiro'] },
  'castelo-lava': { usa: 'castelo', preco: 18, nome: ['Castelo de Lava', 'Lava Castle', 'Castillo de Lava'] },
};

// Fases secretas: uma por reino, compradas com Coroas depois de vencer a fase 5 do reino. A regra é aplicada em motor.js.
globalThis.SEGREDOS = {
  101: { preco: 10, regra: 'cinco', nome: ['Posto Avançado', 'The Outpost', 'Puesto Avanzado'], desc: ['Só dá para ter 5 torres ao mesmo tempo', 'You can only have 5 towers at a time', 'Solo puedes tener 5 torres a la vez'] },
  102: { preco: 10, regra: 'semheroi', nome: ['Trilha Esquecida', 'Forgotten Trail', 'Sendero Olvidado'], desc: ['Aqui o herói não pode ir com você', 'Your hero can’t come with you here', 'Aquí tu héroe no puede acompañarte'] },
  103: { preco: 12, regra: 'ouro', nome: ['Cofre Congelado', 'Frozen Vault', 'Cofre Congelado'], desc: ['Todo o ouro vem no começo, e os inimigos não pagam nada', 'All the gold comes at the start, and enemies pay nothing', 'Todo el oro llega al principio, y los enemigos no pagan nada'] },
  104: { preco: 14, regra: 'semmagia', nome: ['Templo Selado', 'Sealed Temple', 'Templo Sellado'], desc: ['As suas magias não funcionam aqui', 'Your spells don’t work here', 'Tus hechizos no funcionan aquí'] },
  105: { preco: 16, regra: 'umavida', nome: ['Ponte de Vidro', 'Glass Bridge', 'Puente de Cristal'], desc: ['O castelo tem só 1 vida, então ninguém pode passar', 'The castle has only 1 life, so nobody can get through', 'El castillo tiene solo 1 vida, así que nadie puede pasar'] },
  106: { preco: 18, regra: 'sempausa', nome: ['Abordagem', 'Boarding Party', 'Abordaje'], desc: ['Quase não tem pausa entre uma onda e outra', 'There is almost no break between waves', 'Casi no hay pausa entre una oleada y otra'] },
  107: { preco: 20, regra: 'breu', nome: ['Breu Total', 'Pitch Black', 'Oscuridad Total'], desc: ['Não tem tocha, só a luz do castelo e dos seus faróis', 'No torches here, only the light of the castle and your beacons', 'No hay antorchas, solo la luz del castillo y de tus faros'] },
  108: { preco: 22, regra: 'runas', nome: ['Círculo de Runas', 'Rune Circle', 'Círculo de Runas'], desc: ['Só dá para construir em cima das runas', 'You can only build on top of the runes', 'Solo puedes construir sobre las runas'] },
};
globalThis.TODAS_FASES = [...Array.from({ length: TOTAL_FASES }, (_, i) => i + 1), ...Object.keys(SEGREDOS).map(Number)];

// q(e) devolve o quanto já foi feito; meta é o necessário. e = estatísticas calculadas em app.js
globalThis.CONQUISTAS = [
  { id: 'primeira', meta: 1, q: e => e.fases, nome: ['Primeira Vitória', 'First Victory', 'Primera Victoria'], desc: ['Vença uma fase', 'Win a stage', 'Gana una fase'] },
  ...REGIOES.map((r, i) => ({ id: 'regiao' + i, meta: (i + 1) * 10, q: e => e.fases, nome: r.nome, desc: [`Vença até a fase ${i * 10 + 10}`, `Win up to stage ${i * 10 + 10}`, `Gana hasta la fase ${i * 10 + 10}`] })),
  { id: 'perfeitas10', meta: 10, q: e => e.perfeitas, nome: ['Muralha Firme', 'Firm Wall', 'Muralla Firme'], desc: ['Ganhe 3 estrelas em 10 fases', 'Get 3 stars on 10 stages', 'Consigue 3 estrellas en 10 fases'] },
  { id: 'perfeitas50', meta: TOTAL_FASES, q: e => e.perfeitas, nome: ['Inabalável', 'Unshakable', 'Inquebrantable'], desc: ['Ganhe 3 estrelas em todas as fases', 'Get 3 stars on every stage', 'Consigue 3 estrellas en todas las fases'] },
  { id: 'heroico1', meta: 1, q: e => e.heroicas, nome: ['Prova de Fogo', 'Trial by Fire', 'Prueba de Fuego'], desc: ['Vença uma fase no Heroico', 'Win a stage on Heroic', 'Gana una fase en Heroico'] },
  { id: 'heroico50', meta: TOTAL_FASES, q: e => e.heroicas, nome: ['Lenda do Reino', 'Legend of the Realm', 'Leyenda del Reino'], desc: ['Vença todas as fases no Heroico', 'Win every stage on Heroic', 'Gana todas las fases en Heroico'] },
  { id: 'abates500', meta: 500, q: e => e.abates, nome: ['Defensor', 'Defender', 'Defensor'], desc: ['Derrote 500 inimigos', 'Defeat 500 enemies', 'Derrota 500 enemigos'] },
  { id: 'abates10000', meta: 10000, q: e => e.abates, nome: ['Terror das Hordas', 'Bane of Hordes', 'Terror de las Hordas'], desc: ['Derrote 10.000 inimigos', 'Defeat 10,000 enemies', 'Derrota 10.000 enemigos'] },
  { id: 'chefes10', meta: 10, q: e => e.chefes, nome: ['Caçador de Chefes', 'Boss Hunter', 'Cazador de Jefes'], desc: ['Derrote 10 chefes', 'Defeat 10 bosses', 'Derrota 10 jefes'] },
  { id: 'torres300', meta: 300, q: e => e.torres, nome: ['Arquiteto', 'Architect', 'Arquitecto'], desc: ['Construa 300 torres', 'Build 300 towers', 'Construye 300 torres'] },
  { id: 'coroas50', meta: 50, q: e => e.coroas, nome: ['Tesoureiro Real', 'Royal Treasurer', 'Tesorero Real'], desc: ['Ganhe 50 Coroas', 'Earn 50 Crowns', 'Gana 50 Coronas'] },
  { id: 'segredos7', meta: 8, q: e => e.segredos, nome: ['Nada Escapa', 'Nothing Escapes You', 'Nada se Escapa'], desc: ['Vença as 8 fases secretas', 'Win the 8 secret stages', 'Gana las 8 fases secretas'] },
  { id: 'esp16', meta: 20, q: e => e.especs, nome: ['Mestre de Armas', 'Weapons Master', 'Maestro de Armas'], desc: ['Use as 20 especializações', 'Use all 20 specializations', 'Usa las 20 especializaciones'] },
  { id: 'cedo100', meta: 100, q: e => e.cedo, nome: ['Podem Vir!', 'Bring It On!', '¡Que Vengan!'], desc: ['Chame 100 ondas antes da hora', 'Call 100 waves early', 'Llama 100 oleadas antes de tiempo'] },
  { id: 'magias100', meta: 100, q: e => e.magias, nome: ['Grimório Gasto', 'Worn Grimoire', 'Grimorio Gastado'], desc: ['Lance 100 magias', 'Cast 100 spells', 'Lanza 100 hechizos'] },
  { id: 'heroi20', meta: HEROI_MAX, q: e => e.nivelHeroi, nome: ['Herói Lendário', 'Legendary Hero', 'Héroe Legendario'], desc: ['Leve um herói ao nível 20', 'Get a hero to level 20', 'Lleva un héroe al nivel 20'] },
  { id: 'aliados5', meta: 5, q: e => e.aliados, nome: ['Amigos do Reino', 'Friends of the Realm', 'Amigos del Reino'], desc: ['Libere os 5 aliados na Academia', 'Unlock all 5 allies at the Academy', 'Libera a los 5 aliados en la Academia'] },
  { id: 'infinito30', meta: 30, q: e => e.infinito, nome: ['Sem Fim', 'Endless', 'Sin Fin'], desc: ['Chegue à onda 30 no Infinito', 'Reach wave 30 in Endless', 'Llega a la oleada 30 en Infinito'] },
];
