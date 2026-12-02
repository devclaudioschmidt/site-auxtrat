/**
 * Entrada ao rolar: os elementos marcados aparecem (subindo e surgindo)
 * quando entram na tela, uma única vez.
 *
 *   .revelar    o próprio elemento aparece
 *   .escalonar  os filhos diretos aparecem um depois do outro
 *
 * O estado "escondido" só vale com a classe .js no <html> (ver o <head>),
 * então, sem JavaScript, todo o conteúdo continua visível.
 */
(() => {
  'use strict';

  const alvos = document.querySelectorAll('.revelar, .escalonar');
  if (!alvos.length) return;

  const mostrar = (elemento) => elemento.classList.add('visivel');

  // Navegadores muito antigos: mostra tudo de uma vez
  if (!('IntersectionObserver' in window)) {
    alvos.forEach(mostrar);
    return;
  }

  const observador = new IntersectionObserver((entradas) => {
    entradas.forEach((entrada) => {
      if (!entrada.isIntersecting) return;
      mostrar(entrada.target);
      observador.unobserve(entrada.target);
    });
  }, {
    threshold: 0.15, // 15% do elemento precisa estar visível
    rootMargin: '0px 0px -50px 0px' // e um pouco acima do pé da tela
  });

  alvos.forEach((elemento) => {
    // Elemento tão alto que 15% dele nunca caberia na tela: mostra direto
    if (elemento.offsetHeight * 0.15 > window.innerHeight - 50) {
      mostrar(elemento);
      return;
    }
    observador.observe(elemento);
  });
})();
