/**
 * Menu principal no celular: abre, fecha e atualiza o estado para leitores de tela.
 */
(() => {
  'use strict';

  const botao = document.getElementById('menu-botao');
  const menu = document.getElementById('menu-principal');
  if (!botao || !menu) return;

  const definirAberto = (aberto) => {
    menu.classList.toggle('menu--aberto', aberto);
    botao.setAttribute('aria-expanded', String(aberto));
  };

  botao.addEventListener('click', () => {
    definirAberto(!menu.classList.contains('menu--aberto'));
  });

  // Fecha o menu depois que um link é escolhido
  menu.addEventListener('click', (evento) => {
    if (evento.target.closest('a')) definirAberto(false);
  });
})();
