# Site Auxtrat · versão escura (HTML, CSS e JavaScript)

Como abrir: no VS Code, *Arquivo → Abrir pasta* → esta pasta. Instale a extensão **Live Server**, clique com o botão direito em `index.html` e escolha *Open with Live Server*.

## Estrutura

```
index.html                              página inicial
pages/
  estacoes-de-tratamento-de-agua.html   estações de tratamento de água
  canal-desinfeccao-uvc-alta-vazao.html canal aberto UV-C (alta vazão)
  captacao-agua-da-chuva-first-flush.html First Flush (água da chuva)
  filtros-industriais.html              filtros industriais (usa só o CSS compartilhado)
  reuso-de-agua.html                    estações de reúso de água (ETR; usa só o CSS compartilhado)
  camara-fechada-cz-multilampadas.html  câmara UV-C fechada C/Z (usa só o CSS compartilhado)
  esterilizadores-uvc-modelo-cz.html    esterilizador UV-C C/Z monolâmpada (usa só o CSS compartilhado)
  gerador-de-ozonio-para-liquidos.html  Ozontrat para líquidos (usa só o CSS compartilhado)
  gerador-de-ozonio-ozontrat-g30.html   Ozontrat G30, ozônio para ambientes (usa só o CSS compartilhado)
  esterilizador-uvc-modelo-t.html       página do produto (tema escuro)
  tecnologia-uvc.html                   "O que é UV-C?" (ainda no tema claro)
css/
  base.css                              reset e rodapé, usados por todas as páginas
  tema-escuro.css                       cores, cabeçalho, botões e cartões das páginas escuras
  pagina-produto.css                    comum às páginas de produto (abertura, etapas, tabelas, moldura de foto, bloco texto + foto `.bloco-foto` e galeria `.galeria`)
  pages/
    estacoes-de-tratamento-de-agua.css  só da página das estações
    index.css                           só da página inicial
    canal-desinfeccao-uvc-alta-vazao.css canal aberto UV-C
    captacao-agua-da-chuva-first-flush.css First Flush
    esterilizador-uvc-modelo-t.css      só da página do produto
    tecnologia-uvc.css                  só da página "O que é UV-C?"
js/
  menu.js                               menu no celular (páginas escuras)
  index/
    solucoes.js                         mostra uma área de "Soluções" por vez
    carrossel.js                        imagem e texto da abertura
    formulario.js                       validação do formulário de contato
img/canal-aberto/                       fotos e esquema do canal aberto
img/first-flush/                        fotos, desenhos e dimensional do First Flush
img/filtros-industriais/                fotos dos filtros industriais
img/reuso-de-agua/                      fotos das estações de reúso
img/camara-fechada/                     fotos e desenho da câmara UV-C fechada
img/esterilizador-cz/                  fotos do esterilizador UV-C C/Z monolâmpada
img/ozontrat-liquidos/                 fotos do Ozontrat para líquidos
img/ozontrat-g30/                       fotos e painéis do Ozontrat G30
docs/ozontrat-g30/                      folder e relatórios de ensaio (PDF) do G30
img/eta/                                fotos das estações de tratamento
img/                                    logos, banners, desenhos do modelo T e figuras do manual
```

## Convenções

- **Sem estilos inline**: nada de atributo `style` no HTML nem no JavaScript.
- **Ordem do CSS** no `<head>`: `base.css`, depois o tema (se houver), `pagina-produto.css` (em produtos) e o arquivo da página.
- **Onde colocar um estilo**: usado por mais de uma página escura vai em `tema-escuro.css`; usado por uma só vai no arquivo dela em `css/pages/`.
- **Nomes de classe** em português, no padrão BEM: `bloco`, `bloco__elemento`, `bloco--variacao`.
- **Cores** em variáveis CSS, declaradas em `:root`.
- **Ajustes para celular** e para movimento reduzido ficam no final de cada arquivo CSS.
- **Scripts** carregados com `defer`; cada arquivo cuida de uma única função.
- Cabeçalho e rodapé se repetem em cada HTML: ao mudar um link, altere em todas as páginas.
- **Rolagem animada** dos links `#...`: `js/rolagem-suave.js` (carregar em todas as páginas).
- **Entrada ao rolar**: adicione `revelar` (o bloco aparece) ou `escalonar` (os filhos aparecem em sequência) aos blocos; a página precisa do `<script>` que põe a classe `js` no `<html>` e de `js/revelar.js`. O rodapé não usa o efeito. O CSS está em `base.css`.

## Textos e SEO

- Cada página tem um `<title>`, uma `meta description` e um único `<h1>` próprios.
- Atendimento em todo o Brasil é dito só em poucos lugares (descrição da página inicial, "Sobre", perguntas frequentes e dados da empresa para o Google); Joinville aparece como endereço da fábrica. Evitar repetir isso em todas as seções.
- Os textos de "Soluções" e das perguntas frequentes ficam direto no HTML.
- Os dados da empresa para o Google (JSON-LD) estão no `<head>` do `index.html`.
- Antes de publicar: definir o endereço final de cada página (`canonical` e `og:url`), criar `sitemap.xml` e `robots.txt`, incluir uma imagem de compartilhamento (`og:image`) e redirecionar (301) as URLs do site antigo.

## Nova página

1. Criar `pages/nome-da-pagina.html`, usando `../` nos caminhos para `css/`, `js/`, `img/` e `index.html`.
2. Criar `css/pages/nome-da-pagina.css`.
3. Em página de produto, usar `estacoes-de-tratamento-de-agua.html` como modelo e carregar `css/pagina-produto.css`. O arquivo em `css/pages/` só é necessário se a página tiver estilos próprios; sem ele, a página carrega apenas `base.css`, `tema-escuro.css` e `pagina-produto.css`.
4. Atualizar os links que apontam para o site antigo.

## Pendências conhecidas

1. **Formulário**: valida os campos, mas não envia nada. Ligar a um serviço (Formspree, API própria etc.) no `TODO` de `js/index/formulario.js`.
2. **Página "O que é UV-C?"**: passar para o tema escuro, como o resto.
3. **Links de páginas ainda não criadas**: não apontam mais para o site antigo; ficam sem `href`, com `data-em-breve="nome-da-pagina"`, e não fazem nada ao clicar. Ao criar uma página, trocar `role="link" aria-disabled="true" data-em-breve="x"` por `href="pages/x.html"` (ou `../` ou o caminho certo). Para listar o que falta: buscar `data-em-breve` nos HTMLs.
4. **Fotos**: os painéis de Soluções usam recortes dos dois banners; trocar por fotos reais de cada área.
5. **WhatsApp**: número +55 47 98862-5473, usado nos botões `wa.me` (cabeçalho, contato e chamadas finais) e no rodapé. Para trocar o número ou a mensagem inicial, buscar `wa.me` nos HTMLs.
6. **Slide 2 do hero** (reúso em edifícios): o texto é genérico; incluir dados reais da Auxtrat se houver.
7. Fontes via Google Fonts (Oswald, Montserrat, Manrope); para produção, considerar hospedar localmente.
