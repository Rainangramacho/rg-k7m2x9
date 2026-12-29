// Só na versão para iPhone (instalada pelo Safari). Entra antes dos outros scripts.
globalThis.TESTES = true; // mostra o Sandbox nos Ajustes. O app Android não tem este arquivo, então lá a opção não existe
{
  // Música: o iPhone ignora o volume do <audio>, então ele passa por um controle próprio. Um elemento só, para continuar liberado depois do primeiro toque.
  let el, ctx, ganho;
  globalThis.Audio = function (src) {
    if (!el) {
      el = document.createElement('audio'); el.preload = 'auto'; ctx = new (globalThis.AudioContext || globalThis.webkitAudioContext)(); ganho = ctx.createGain(); ctx.createMediaElementSource(el).connect(ganho).connect(ctx.destination);
      Object.defineProperty(el, 'volume', { get: () => ganho.gain.value, set: v => { ganho.gain.value = v; } });
    }
    el.src = src.replace('.ogg', '.m4a'); return el;
  };
  globalThis.Musica = { get el() { return el; }, get ctx() { return ctx; } }; // usado só pelos testes
  const abrir = () => { globalThis.Som?.abrir(); if (ctx && ctx.state !== 'running' && !document.hidden) ctx.resume().catch(() => {}); };
  for (const t of ['pointerup', 'touchend', 'click']) addEventListener(t, abrir, true); // o iPhone só libera o som ao soltar o dedo
  addEventListener('gesturestart', e => e.preventDefault()); addEventListener('dblclick', e => e.preventDefault());

  // tela acesa durante a partida
  let trava, quer = false; const acender = async () => { try { if (quer && !trava && !document.hidden) { trava = await navigator.wakeLock?.request('screen'); trava?.addEventListener('release', () => { trava = null; }); if (!quer) { trava?.release(); } } } catch { } };
  document.addEventListener('visibilitychange', acender); addEventListener('DOMContentLoaded', () => { Plataforma.acesa = v => { quer = v; if (v) acender(); else trava?.release(); }; });

  const instalado = navigator.standalone || matchMedia('(display-mode: standalone)').matches, l = (navigator.language || 'en').slice(0, 2), T = (pt, en, es) => l === 'pt' ? pt : l === 'es' ? es : en;
  addEventListener('load', () => {
    const faixa = document.createElement('div'); faixa.id = 'instalar'; document.body.append(faixa);
    const diz = (t, ms) => { faixa.textContent = t; faixa.hidden = false; if (ms) setTimeout(() => { faixa.hidden = true; }, ms); }; faixa.hidden = true; faixa.onclick = () => { faixa.hidden = true; };
    if (!instalado) diz(T('Para instalar, toque em Compartilhar e depois em "Adicionar à Tela de Início"', 'To install, tap Share and then "Add to Home Screen"', 'Para instalar, toca Compartir y luego "Añadir a pantalla de inicio"'));
    navigator.storage?.persist?.().catch(() => {});
    if ('serviceWorker' in navigator) { const novo = !navigator.serviceWorker.controller; navigator.serviceWorker.register('sw.js').then(() => navigator.serviceWorker.ready).then(() => { document.documentElement.dataset.offline = 'sim'; if (novo && instalado) diz(T('Pronto, agora o jogo também abre sem internet', 'Done, the game now opens offline too', 'Listo, ahora el juego también abre sin internet'), 4000); }).catch(() => {}); }
  });
}
