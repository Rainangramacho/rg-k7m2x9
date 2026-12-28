// Tudo o que se balanceia no jogo. Textos sempre em [português, inglês, espanhol].
// Medidas: 1 casa do mapa = 80. alc = alcance, cad = segundos entre ataques, vel = distância por segundo.
globalThis.CASA = 80; globalThis.COLUNAS = 16; globalThis.LINHAS = 9;
globalThis.TOTAL_FASES = 50;

globalThis.REGIOES = [
  { id: 'campos', nome: ['Campos do Reino', 'Kingdom Fields', 'Campos del Reino'], chefe: 'reigoblin' },
  { id: 'floresta', nome: ['Floresta Sombria', 'Gloomwood', 'Bosque Sombrío'], chefe: 'rainha' },
  { id: 'gelo', nome: ['Montanhas Geladas', 'Frozen Peaks', 'Montañas Heladas'], chefe: 'gigante' },
  { id: 'deserto', nome: ['Ruínas do Deserto', 'Desert Ruins', 'Ruinas del Desierto'], chefe: 'farao' },
  { id: 'vulcao', nome: ['Terras de Fogo', 'Lands of Fire', 'Tierras de Fuego'], chefe: 'dragao' },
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
  necromante: { vida: 380, vel: 40, res: .5, ouro: 30, raio: 18, invoca: ['esqueleto', 2, 6], nome: ['Necromante', 'Necromancer', 'Nigromante'], desc: ['Vai levantando esqueletos pelo caminho enquanto estiver vivo', 'He keeps raising skeletons along the way for as long as he lives', 'Va levantando esqueletos por el camino mientras siga vivo'] },
  escaravelho: { vida: 140, vel: 74, arm: .7, ouro: 12, raio: 16, nome: ['Escaravelho', 'Scarab', 'Escarabajo'], desc: ['Corre bastante e tem um casco duro, por isso prefira usar magia', 'It is fast and has a hard shell, so magic works better', 'Corre mucho y tiene un caparazón duro, así que es mejor usar magia'] },
  mumia: { vida: 400, vel: 37, ouro: 18, raio: 19, dano: 22, semveneno: true, nome: ['Múmia', 'Mummy', 'Momia'], desc: ['Já morreu faz tempo, então veneno não faz nada com ela', 'It died a long time ago, so poison does nothing to it', 'Murió hace mucho tiempo, así que el veneno no le hace nada'] },
  golem: { vida: 1150, vel: 28, arm: .55, res: .55, ouro: 46, raio: 30, dano: 55, custa: 3, nome: ['Golem', 'Golem', 'Gólem'], desc: ['É feito de pedra, resiste a quase tudo e tira 3 vidas se chegar ao castelo', 'He is made of stone, resists almost anything and takes 3 lives if he reaches the castle', 'Es de piedra, resiste casi todo y quita 3 vidas si llega al castillo'] },
  salamandra: { vida: 280, vel: 82, arm: .1, res: .4, semgelo: true, ouro: 19, raio: 20, dano: 20, nome: ['Salamandra', 'Salamander', 'Salamandra'], desc: ['Corre bastante e tem o corpo tão quente que o gelo não funciona nela', 'It runs fast, and its body is so hot that frost has no effect', 'Corre mucho y tiene el cuerpo tan caliente que el hielo no le hace nada'] },
  wyvern: { vida: 540, vel: 66, voa: true, arm: .2, res: .2, ouro: 33, raio: 26, custa: 2, nome: ['Wyvern', 'Wyvern', 'Guiverno'], desc: ['É um primo menor do dragão, que voa e tira 2 vidas se chegar ao castelo', 'A smaller cousin of the dragon that flies and takes 2 lives if it reaches the castle', 'Es un primo menor del dragón, que vuela y quita 2 vidas si llega al castillo'] },
  reigoblin: { chefe: true, vida: 2400, vel: 30, arm: .2, ouro: 120, raio: 38, dano: 45, custa: 20, invoca: ['goblin', 3, 7], nome: ['Rei Goblin', 'Goblin King', 'Rey Goblin'], desc: ['Não gosta de lutar sozinho, por isso vive chamando mais goblins', 'He doesn’t like to fight alone, so he keeps calling more goblins', 'No le gusta luchar solo, por eso no para de llamar a más goblins'] },
  rainha: { chefe: true, vida: 4200, vel: 32, res: .35, ouro: 160, raio: 42, dano: 55, custa: 20, invoca: ['filhote', 5, 5], nome: ['Rainha Aranha', 'Spider Queen', 'Reina Araña'], desc: ['Vai botando ovos pelo caminho, e cada um vira mais um filhote para derrotar', 'She lays eggs along the way, and each one is another spiderling to beat', 'Va poniendo huevos por el camino, y de cada uno sale otra cría que derrotar'] },
  gigante: { chefe: true, vida: 7000, vel: 25, arm: .3, res: .2, semgelo: true, ouro: 200, raio: 46, dano: 90, custa: 20, abala: [230, 2.5, 8], nome: ['Gigante de Gelo', 'Frost Giant', 'Gigante de Hielo'], desc: ['Quando ele pisa forte, as torres que estão perto param de funcionar por um tempo', 'When he stomps the ground, nearby towers stop working for a while', 'Cuando pisa fuerte, las torres cercanas dejan de funcionar por un rato'] },
  farao: { chefe: true, vida: 9000, vel: 27, arm: .2, res: .45, semveneno: true, ouro: 240, raio: 40, dano: 70, custa: 20, invoca: ['mumia', 2, 9], regen: 30, nome: ['Faraó Eterno', 'Eternal Pharaoh', 'Faraón Eterno'], desc: ['Recupera vida o tempo todo e ainda acorda múmias para lutar com ele', 'He heals all the time and also wakes up mummies to fight with him', 'Recupera vida todo el tiempo y además despierta momias para que luchen con él'] },
  dragao: { chefe: true, vida: 14000, vel: 26, arm: .4, res: .4, semgelo: true, ouro: 300, raio: 54, dano: 130, custa: 20, abala: [270, 3, 7], invoca: ['salamandra', 2, 11], nome: ['Dragão Ancestral', 'Ancient Dragon', 'Dragón Ancestral'], desc: ['O reino inteiro tem medo dele, porque o seu sopro faz as torres pararem de atacar', 'The whole realm fears him, because his breath makes towers stop attacking', 'Todo el reino le teme, porque su aliento hace que las torres dejen de atacar'] },
};
// quem aparece em cada região e a partir de qual fase dela (1 a 10)
globalThis.ELENCO = [
  { goblin: 1, bandido: 2, lobo: 3, orc: 4, morcego: 5, escudeiro: 7, xama: 8 },
  { goblin: 1, lobo: 1, orc: 1, aranha: 1, esqueleto: 2, morcego: 3, fantasma: 4, xama: 5, ogro: 6, bruxa: 8 },
  { bandido: 1, lobo: 1, troll: 1, escudeiro: 2, gargula: 3, ogro: 4, cavaleiro: 5, necromante: 7, fantasma: 8 },
  { escaravelho: 1, mumia: 2, orc: 1, gargula: 3, bruxa: 4, ogro: 5, golem: 7, necromante: 6, cavaleiro: 8 },
  { salamandra: 1, orc: 1, wyvern: 2, cavaleiro: 2, troll: 3, bruxa: 4, golem: 5, necromante: 6, gargula: 3 },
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

// Academia: melhorias permanentes, pagas com estrelas. Cada uma tem 4 graus.
globalThis.CUSTO_GRAU = [1, 2, 3, 4];
const quatro = t => [t, t, t, t], TORRE4 = [['Dano +10%', 'Damage +10%', 'Daño +10%'], ['Alcance +8%', 'Range +8%', 'Alcance +8%'], ['Dano +15%', 'Damage +15%', 'Daño +15%'], ['Custo −12%', 'Cost −12%', 'Coste −12%']];
const MAGIA4 = [['Efeito +25%', 'Effect +25%', 'Efecto +25%'], ['Recarga −15%', 'Cooldown −15%', 'Recarga −15%'], ['Efeito +25%', 'Effect +25%', 'Efecto +25%'], ['Recarga −20%', 'Cooldown −20%', 'Recarga −20%']];
globalThis.MELHORIAS = {
  ...Object.fromEntries(Object.keys(TORRES).map(id => [id, { grupo: 'torres', nome: TORRES[id].nome, graus: TORRE4 }])),
  ...Object.fromEntries(Object.keys(MAGIAS).map(id => [id, { grupo: 'reino', nome: MAGIAS[id].nome, graus: MAGIA4 }])),
  cofres: { grupo: 'reino', nome: ['Cofres Reais', 'Royal Vault', 'Arcas Reales'], graus: quatro(['Ouro inicial +25', 'Starting gold +25', 'Oro inicial +25']) },
  muralha: { grupo: 'reino', nome: ['Muralhas', 'Walls', 'Murallas'], graus: quatro(['Vidas +2', 'Lives +2', 'Vidas +2']) },
  saque: { grupo: 'reino', nome: ['Saque', 'Plunder', 'Saqueo'], graus: quatro(['Ouro dos inimigos +4%', 'Enemy gold +4%', 'Oro de enemigos +4%']) },
  obras: { grupo: 'reino', nome: ['Mestres de Obras', 'Master Builders', 'Maestros de Obras'], graus: quatro(['Venda de torres +7%', 'Tower resale +7%', 'Venta de torres +7%']) },
  treino: { grupo: 'reino', nome: ['Treino do Herói', 'Hero Training', 'Entrenar al Héroe'], graus: quatro(['Vida e dano do herói +12%', 'Hero health and damage +12%', 'Vida y daño del héroe +12%']) },
  botas: { grupo: 'reino', nome: ['Botas do Herói', 'Hero Boots', 'Botas del Héroe'], graus: quatro(['O herói anda 12% mais rápido', 'Hero moves 12% faster', 'El héroe anda 12% más rápido']) },
  golpes: { grupo: 'reino', nome: ['Golpes Rápidos', 'Swift Strikes', 'Golpes Rápidos'], graus: quatro(['O herói ataca 8% mais rápido', 'Hero attacks 8% faster', 'El héroe ataca 8% más rápido']) },
};
MELHORIAS.quartel.graus = [['Dano e vida +10%', 'Damage and health +10%', 'Daño y vida +10%'], TORRE4[1], ['Dano e vida +15%', 'Damage and health +15%', 'Daño y vida +15%'], TORRE4[3]];

globalThis.xpDaFase = (fase, venceu) => Math.round((60 + fase * 25) * (venceu ? 1 : .35)); // heróis no banco ganham metade

globalThis.MODOS = { novato: { vida: .65, vidas: 20 }, normal: { vida: 1, vidas: 20 }, heroico: { vida: 1.2, vidas: 6 }, infinito: { vida: 1, vidas: 20 } };
globalThis.estrelasPor = (vidas, max) => vidas >= max * .9 ? 3 : vidas >= max * .5 ? 2 : 1;

// q(e) devolve o quanto já foi feito; meta é o necessário. e = estatísticas calculadas em app.js
globalThis.CONQUISTAS = [
  { id: 'primeira', meta: 1, q: e => e.fases, nome: ['Primeira Vitória', 'First Victory', 'Primera Victoria'], desc: ['Vença uma fase', 'Win a stage', 'Gana una fase'] },
  ...REGIOES.map((r, i) => ({ id: 'regiao' + i, meta: (i + 1) * 10, q: e => e.fases, nome: r.nome, desc: [`Vença até a fase ${i * 10 + 10}`, `Win up to stage ${i * 10 + 10}`, `Gana hasta la fase ${i * 10 + 10}`] })),
  { id: 'perfeitas10', meta: 10, q: e => e.perfeitas, nome: ['Muralha Firme', 'Firm Wall', 'Muralla Firme'], desc: ['Ganhe 3 estrelas em 10 fases', 'Get 3 stars on 10 stages', 'Consigue 3 estrellas en 10 fases'] },
  { id: 'perfeitas50', meta: 50, q: e => e.perfeitas, nome: ['Inabalável', 'Unshakable', 'Inquebrantable'], desc: ['Ganhe 3 estrelas em todas as fases', 'Get 3 stars on every stage', 'Consigue 3 estrellas en todas las fases'] },
  { id: 'heroico1', meta: 1, q: e => e.heroicas, nome: ['Prova de Fogo', 'Trial by Fire', 'Prueba de Fuego'], desc: ['Vença uma fase no Heroico', 'Win a stage on Heroic', 'Gana una fase en Heroico'] },
  { id: 'heroico50', meta: 50, q: e => e.heroicas, nome: ['Lenda do Reino', 'Legend of the Realm', 'Leyenda del Reino'], desc: ['Vença todas as fases no Heroico', 'Win every stage on Heroic', 'Gana todas las fases en Heroico'] },
  { id: 'abates500', meta: 500, q: e => e.abates, nome: ['Defensor', 'Defender', 'Defensor'], desc: ['Derrote 500 inimigos', 'Defeat 500 enemies', 'Derrota 500 enemigos'] },
  { id: 'abates10000', meta: 10000, q: e => e.abates, nome: ['Terror das Hordas', 'Bane of Hordes', 'Terror de las Hordas'], desc: ['Derrote 10.000 inimigos', 'Defeat 10,000 enemies', 'Derrota 10.000 enemigos'] },
  { id: 'chefes10', meta: 10, q: e => e.chefes, nome: ['Caçador de Chefes', 'Boss Hunter', 'Cazador de Jefes'], desc: ['Derrote 10 chefes', 'Defeat 10 bosses', 'Derrota 10 jefes'] },
  { id: 'torres300', meta: 300, q: e => e.torres, nome: ['Arquiteto', 'Architect', 'Arquitecto'], desc: ['Construa 300 torres', 'Build 300 towers', 'Construye 300 torres'] },
  { id: 'esp16', meta: 16, q: e => e.especs, nome: ['Mestre de Armas', 'Weapons Master', 'Maestro de Armas'], desc: ['Use as 16 especializações', 'Use all 16 specializations', 'Usa las 16 especializaciones'] },
  { id: 'cedo100', meta: 100, q: e => e.cedo, nome: ['Podem Vir!', 'Bring It On!', '¡Que Vengan!'], desc: ['Chame 100 ondas antes da hora', 'Call 100 waves early', 'Llama 100 oleadas antes de tiempo'] },
  { id: 'magias100', meta: 100, q: e => e.magias, nome: ['Grimório Gasto', 'Worn Grimoire', 'Grimorio Gastado'], desc: ['Lance 100 magias', 'Cast 100 spells', 'Lanza 100 hechizos'] },
  { id: 'heroi20', meta: HEROI_MAX, q: e => e.nivelHeroi, nome: ['Herói Lendário', 'Legendary Hero', 'Héroe Legendario'], desc: ['Leve um herói ao nível 20', 'Get a hero to level 20', 'Lleva un héroe al nivel 20'] },
  { id: 'infinito30', meta: 30, q: e => e.infinito, nome: ['Sem Fim', 'Endless', 'Sin Fin'], desc: ['Chegue à onda 30 no Infinito', 'Reach wave 30 in Endless', 'Llega a la oleada 30 en Infinito'] },
];
