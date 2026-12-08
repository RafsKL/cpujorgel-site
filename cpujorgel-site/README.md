# Cpujorgel Informática — site institucional

Site oficial da **Cpujorgel Informática**, assistência técnica de celulares, notebooks e computadores no Imirim, em São Paulo, desde 2005. A loja também é Agência de Envios Mercado Livre.

**No ar:** [cpujorgel.com.br](https://cpujorgel.com.br)

![Página inicial no computador](docs/preview-desktop.jpg)

<p align="center">
  <img src="docs/preview-celular.jpg" alt="Página inicial no celular" width="280">
</p>

## Destaques

- **Banner com troca suave (crossfade):** três temas, cada um com sua imagem. Tem setas, bolinhas com barra de progresso, arrastar com o dedo ou o mouse e navegação pelo teclado.
- **Tema que acompanha o conteúdo:** no slide da Agência Mercado Livre, o banner e o cabeçalho ficam amarelos. Ao rolar a página, o cabeçalho volta a ser azul.
- **Animações ao rolar:** os textos aparecem palavra por palavra, os cartões entram com desfoque e as imagens se revelam como uma cortina. Tudo isso desfaz ao voltar a rolagem.
- **Cada tópico do menu cabe na tela:** um ajuste em JavaScript reduz a seção quando a janela é baixa, para que nada fique cortado em nenhuma resolução.
- **Menu de celular:** botão de três barras que vira um X, fecha ao tocar fora ou ao apertar Esc.
- **Acessibilidade:** HTML semântico, `aria-*` no banner e no menu, foco visível e respeito à preferência de "reduzir movimento" do sistema.
- **SEO local:** dados estruturados `ElectronicsStore` (JSON-LD) com endereço, horário e avaliação, além de Open Graph, `canonical`, `sitemap.xml` e `robots.txt`.
- **Desempenho:** sem frameworks e sem etapa de build. Imagens em WebP, scripts com `defer` e a imagem principal com `fetchpriority="high"`.

## Tecnologias

HTML5, CSS3 (variáveis, grid, `clip-path`, media queries) e JavaScript puro (IntersectionObserver e Pointer Events). Hospedagem na Vercel e domínio no Registro.br.

## Estrutura

```
index.html        Conteúdo da página (textos, seções, links, dados para o Google)
css/style.css     Visual: cores, fonte, espaçamentos, animações e responsivo
js/main.js        Comportamento: banner, menu, animações ao rolar e encaixe na tela
imagens/          Fotos do banner (.webp), logo, ícone do site e do WhatsApp
robots.txt        Permissão para os buscadores
sitemap.xml       Mapa do site para o Google
docs/             Imagens deste README
```

## Rodar no computador

Não precisa instalar nada: abra o `index.html` no navegador. Se preferir um servidor local:

```bash
npx serve .
```

## Onde mudar cada coisa

| Quero mudar…                      | Arquivo         | Onde                                                        |
|-----------------------------------|-----------------|-------------------------------------------------------------|
| Textos, telefone, horário         | `index.html`    | procure o texto atual e troque                              |
| Cores da marca                    | `css/style.css` | bloco `:root` no topo (`--ink`, `--cyan`, `--label`)        |
| Amarelo do destaque Mercado Livre | `css/style.css` | `body[data-slide="1"]` e `.ml-band`                         |
| Fonte do site                     | `css/style.css` | `--font` no `:root` e o link do Google Fonts no `index.html` |
| Tempo de troca do banner          | `js/main.js`    | `INTERVALO_MS` (em milissegundos)                           |
| Fotos do banner                   | `imagens/`      | substitua `bancada.webp` ou `acessorios.webp` mantendo o nome |

O horário também aparece nos dados para o Google, dentro de `<script type="application/ld+json">` no `index.html` (campos `opens` e `closes`). Ao mudar o horário, atualize os dois lugares.

## Publicação

O repositório está ligado à Vercel: cada alteração enviada para a branch `main` vai para o ar automaticamente em cerca de 30 segundos.

## Autor

Desenvolvido por **Rafael Oliveira Absy**.
[LinkedIn](https://www.linkedin.com/in/rafael-oliveira-absy-357499364) · [rafaeloliveiraabsy@gmail.com](mailto:rafaeloliveiraabsy@gmail.com)

O código está aqui como portfólio. A marca, os textos e as fotos pertencem à Cpujorgel Informática.
