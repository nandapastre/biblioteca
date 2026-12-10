# Biblioteca · Nanda Pastre

App (PWA) para catalogar a biblioteca pessoal. Os dados ficam no próprio aparelho (IndexedDB do navegador).

## Como publicar no GitHub Pages
1. Crie um repositório novo (ex.: `biblioteca`).
2. Envie todos os arquivos desta pasta (Add file → Upload files). Ficam todos na raiz, sem subpastas.
3. Settings → Pages → Source: "Deploy from a branch" → branch `main`, pasta `/ (root)` → Save.
4. Em 1–2 minutos o app fica em `https://SEU-USUARIO.github.io/biblioteca/`.

## Instalar no celular
- Android (Chrome): abra o link → menu ⋮ → "Adicionar à tela inicial" / "Instalar app".
- iPhone (Safari): abra o link → Compartilhar → "Adicionar à Tela de Início".

## Importante
- A câmera só funciona em https (o GitHub Pages já é https).
- Cada aparelho tem a sua própria biblioteca. Para levar de um para outro, use Dados e backup → Baixar backup, e Restaurar no outro aparelho.
- Ao mudar o código, troque `biblioteca-v5` para `biblioteca-v6` no `sw.js`.

## Arquivos
- `index.html` — o app inteiro
- `sw.js` — funcionamento offline
- `manifest.webmanifest` + `icon-*.png` — instalação na tela inicial
- `*.woff2` — fontes (funcionam offline)
- `html5-qrcode.min.js` — leitor de código de barras (licença Apache 2.0)
