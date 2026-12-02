/**
 * Rolagem animada: ao clicar num link que aponta para um ponto da mesma página
 * (por exemplo href="#contato"), a página desliza até o destino em vez de pular.
 *
 * A rolagem é feita aqui (e não só pelo CSS) para funcionar igual em todos os
 * navegadores e acompanhar o tamanho do cabeçalho fixo (scroll-margin-top).
 */
(() => {
  'use strict';

  const DURACAO_MIN_MS = 600;
  const DURACAO_MAX_MS = 1400;

  const raiz = document.documentElement;
  let quadro = null;

  /** Começa devagar, acelera no meio e termina devagar. */
  const suavizar = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

  const parar = () => {
    if (quadro === null) return;
    cancelAnimationFrame(quadro);
    quadro = null;
    raiz.style.removeProperty('scroll-behavior');
  };

  /** Posição final da rolagem, descontando a margem do cabeçalho fixo. */
  const destinoDe = (elemento) => {
    const margem = parseFloat(getComputedStyle(elemento).scrollMarginTop) || 0;
    const topo = elemento.getBoundingClientRect().top + window.scrollY - margem;
    const maximo = raiz.scrollHeight - window.innerHeight;
    return Math.max(0, Math.min(topo, maximo));
  };

  const rolarPara = (destino) => {
    parar();
    const origem = window.scrollY;
    const distancia = destino - origem;
    if (Math.abs(distancia) < 2) return;

    const duracao = Math.min(DURACAO_MAX_MS, Math.max(DURACAO_MIN_MS, Math.abs(distancia) * 0.35));
    const inicio = performance.now();

    // O CSS "scroll-behavior: smooth" suavizaria cada passo e deixaria a rolagem arrastada
    raiz.style.setProperty('scroll-behavior', 'auto');

    const passo = (agora) => {
      const progresso = Math.min(1, (agora - inicio) / duracao);
      window.scrollTo(0, origem + distancia * suavizar(progresso));
      if (progresso < 1) {
        quadro = requestAnimationFrame(passo);
      } else {
        quadro = null;
        raiz.style.removeProperty('scroll-behavior');
      }
    };
    quadro = requestAnimationFrame(passo);
  };

  document.addEventListener('click', (evento) => {
    if (evento.defaultPrevented || evento.button !== 0 || evento.metaKey || evento.ctrlKey || evento.shiftKey || evento.altKey) return;

    const link = evento.target.closest('a[href]');
    if (!link) return;

    // Só links para um ponto da página atual
    const url = new URL(link.href, window.location.href);
    if (!url.hash || url.hash === '#') return;
    if (url.origin !== window.location.origin || url.pathname !== window.location.pathname) return;

    const alvo = document.getElementById(decodeURIComponent(url.hash.slice(1)));
    if (!alvo) return;

    evento.preventDefault();
    rolarPara(destinoDe(alvo));
    history.pushState(null, '', url.hash);

    // Leva o foco do teclado e dos leitores de tela para o destino
    if (!alvo.hasAttribute('tabindex')) alvo.setAttribute('tabindex', '-1');
    alvo.focus({ preventScroll: true });
  });

  // Se a pessoa assumir a rolagem (roda do mouse, toque ou teclado), a animação para
  ['wheel', 'touchstart', 'keydown'].forEach((tipo) => {
    window.addEventListener(tipo, parar, { passive: true });
  });
})();
