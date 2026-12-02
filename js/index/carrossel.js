/**
 * Carrossel da abertura: troca a imagem de fundo e o texto com efeito de fade.
 * Cada slide dura 15 segundos e a sequência se repete sem parar.
 * O botão "Pausar" interrompe a troca automática (acessibilidade).
 */
(() => {
  'use strict';

  const INTERVALO_MS = 15000;

  const secao = document.getElementById('topo');
  const primeiraImagem = document.querySelector('.abertura__imagem--1');
  const segundaImagem = document.getElementById('imagem-2');
  const contador = document.getElementById('slide-atual');
  const anterior = document.getElementById('slide-anterior');
  const proximo = document.getElementById('slide-proximo');
  const pausa = document.getElementById('slide-pausa');
  const progresso = document.getElementById('slide-progresso');
  const slides = document.querySelectorAll('.slide');
  if (!secao || !primeiraImagem || !segundaImagem || !contador || !anterior || !proximo || !slides.length) return;

  let atual = 0;
  let pausado = false;
  let temporizador;

  /** Reinicia a barra de progresso para ela durar exatamente um intervalo. */
  const reiniciarProgresso = () => {
    if (!progresso) return;
    progresso.style.setProperty('--duracao', `${INTERVALO_MS}ms`);
    progresso.classList.remove('abertura__progresso-barra--rodando');
    void progresso.offsetWidth; // força o navegador a reiniciar a animação
    progresso.classList.add('abertura__progresso-barra--rodando');
  };

  /**
   * Faz a imagem do slide que entra recomeçar o movimento (zoom e deslocamento).
   * A imagem do slide que sai não é mexida, para não "pular" durante o fade.
   */
  const moverImagem = (imagem) => {
    imagem.classList.remove('abertura__imagem--movimento');
    void imagem.offsetWidth;
    imagem.classList.add('abertura__imagem--movimento');
  };

  const mostrar = (indice) => {
    atual = (indice + slides.length) % slides.length;

    // A primeira imagem fica sempre visível; a segunda aparece por cima dela
    segundaImagem.classList.toggle('abertura__imagem--visivel', atual === 1);
    contador.textContent = String(atual + 1).padStart(2, '0');
    moverImagem(atual === 0 ? primeiraImagem : segundaImagem);

    slides.forEach((slide, i) => {
      const ativo = i === atual;
      slide.classList.toggle('slide--ativo', ativo);
      slide.setAttribute('aria-hidden', String(!ativo));
    });

    reiniciarProgresso();
  };

  /** (Re)inicia a contagem: depois de um clique, o slide novo também dura 15 s. */
  const agendar = () => {
    clearInterval(temporizador);
    if (!pausado) {
      temporizador = setInterval(() => mostrar(atual + 1), INTERVALO_MS);
    }
  };

  const ir = (indice) => {
    mostrar(indice);
    agendar();
  };

  const alternarPausa = () => {
    pausado = !pausado;
    secao.classList.toggle('abertura--pausada', pausado);
    pausa.setAttribute('aria-pressed', String(pausado));
    pausa.setAttribute('aria-label', pausado ? 'Retomar a troca automática do carrossel' : 'Pausar a troca automática do carrossel');
    if (!pausado) reiniciarProgresso(); // ao retomar, o slide atual ganha mais 15 s inteiros
    agendar();
  };

  anterior.addEventListener('click', () => ir(atual - 1));
  proximo.addEventListener('click', () => ir(atual + 1));
  if (pausa) pausa.addEventListener('click', alternarPausa);

  mostrar(0);
  agendar();
})();
