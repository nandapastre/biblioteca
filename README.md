# Biblioteca · Nanda Pastre

App para catalogar a biblioteca pessoal e acompanhar as leituras. Funciona no navegador e pode ser instalado na tela inicial do celular. Endereço: https://nandapastre.github.io/biblioteca/

## O que ele faz
- Cadastro de livros pelo código de barras (ISBN), com busca automática de título, autor e capa.
- Livros físicos, e-books e audiolivros. Os digitais aparecem na estante, mas não contam como livros da casa.
- Cronômetro de leitura, páginas lidas e estimativa de quanto falta. O status muda sozinho: lendo, lido, relendo.
- Estante virtual com os livros em pé, além de capas e lista.
- Playlist do livro tocando durante a leitura. Ela pausa com o cronômetro (Spotify e YouTube) e fecha quando a leitura termina.
- Ficha do livro com nota, resenha, citações e playlists. Também registra empréstimos e de quem é cada livro.
- Sorteio do próximo livro.
- Cartão de leitura do dia, da semana, do mês ou do ano para compartilhar, no visual do tema escolhido.
- Quatro temas (Biblioteca, Inconfidentes, Windows 95 e Y2K), cada um com versão clara e escura.

## Onde ficam os dados
Tudo fica só no aparelho, guardado pelo navegador. Nada vai para este repositório nem para outro servidor.

Isso tem uma consequência: se o navegador apagar os dados ou o celular quebrar, a biblioteca some. Por isso:
- Faça backup de vez em quando em Dados e backup → Baixar backup, e guarde o arquivo no Drive. O app lembra se passar de 30 dias.
- Para levar a biblioteca para outro aparelho, use Restaurar com esse arquivo.
- Instalado na tela inicial, o app tem menos chance de ter os dados limpos pelo navegador.

O app usa a internet só para buscar dados do livro pelo ISBN (BrasilAPI, Google Books e Open Library) e para tocar playlists (Spotify, YouTube, Apple Music, Deezer). Sem internet, ele abre e funciona normalmente, menos essas duas coisas.

## Instalar no celular
- Android (Chrome): abra o link, toque no menu ⋮ e em "Instalar app".
- iPhone (Safari): abra o link, toque em Compartilhar e em "Adicionar à Tela de Início".

## Para quem mexe no código
- Tudo fica na raiz, sem subpastas. O app inteiro está em `index.html`.
- `sw.js` guarda os arquivos para o app abrir sem internet. A cada mudança publicada, aumente o número em `const CACHE = 'biblioteca-vNN'`; senão os celulares continuam com a versão antiga.
- O service worker só é registrado em https. Para testar localmente, use `python3 -m http.server` e registre à mão no console, se precisar testar o modo offline.
- Publicação: GitHub Pages, branch `main`, pasta raiz.

## Arquivos
- `index.html`: o app
- `sw.js`: funcionamento offline
- `manifest.webmanifest` e `icon-*.png`: instalação na tela inicial
- `*.woff2`: fontes (Cormorant Garamond, EB Garamond, Raleway, Inter, Special Elite, Courier Prime, Barlow Condensed, Newsreader, Fredoka), todas sob a licença SIL Open Font License ou Apache 2.0
- `html5-qrcode.min.js`: leitor de código de barras (Apache 2.0)
