/**
 * Formulário de contato: validação no navegador.
 * Os dados ainda NÃO são enviados a nenhum serviço (ver TODO abaixo).
 */
(() => {
  'use strict';

  const formulario = document.getElementById('formulario-contato');
  const area = document.getElementById('area-formulario');
  const confirmacao = document.getElementById('confirmacao');
  const voltar = document.getElementById('voltar-formulario');
  if (!formulario || !area || !confirmacao || !voltar) return;

  const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const preenchido = (valor) => valor !== '';

  const regras = [
    { campo: 'campo-nome', erro: 'erro-nome', valido: preenchido },
    { campo: 'campo-email', erro: 'erro-email', valido: (valor) => EMAIL_VALIDO.test(valor) },
    { campo: 'campo-mensagem', erro: 'erro-mensagem', valido: preenchido }
  ];

  /** Valida um campo, mostra ou esconde a mensagem de erro e devolve o resultado. */
  const validar = ({ campo, erro, valido }) => {
    const entrada = document.getElementById(campo);
    const ok = valido(entrada.value.trim());
    entrada.setAttribute('aria-invalid', String(!ok));
    document.getElementById(erro).hidden = ok;
    return ok;
  };

  const mostrarConfirmacao = (mostrar) => {
    area.hidden = mostrar;
    confirmacao.hidden = !mostrar;
  };

  formulario.addEventListener('submit', (evento) => {
    evento.preventDefault();

    // map (e não every direto) para que todos os erros apareçam de uma vez
    const resultados = regras.map(validar);
    if (!resultados.every(Boolean)) return;

    /* TODO: enviar os dados para o serviço de e-mail escolhido (Formspree, API própria etc.) */
    mostrarConfirmacao(true);
  });

  voltar.addEventListener('click', () => {
    formulario.reset();
    mostrarConfirmacao(false);
  });
})();
