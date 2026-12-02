/**
 * Seção "Soluções": mostra uma área de aplicação por vez.
 * Todo o conteúdo está no index.html, para que buscadores leiam todas as áreas;
 * sem JavaScript, todas elas ficam visíveis.
 */
(() => {
  'use strict';

  const paineis = [...document.querySelectorAll('.painel')];
  if (!paineis.length) return;

  const selecionar = (selecionado) => {
    paineis.forEach((painel) => {
      const ativo = painel === selecionado;
      painel.setAttribute('aria-pressed', String(ativo));
      document.getElementById(painel.getAttribute('aria-controls')).hidden = !ativo;
    });
  };

  paineis.forEach((painel) => painel.addEventListener('click', () => selecionar(painel)));
  selecionar(paineis[0]);
})();
