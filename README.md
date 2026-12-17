# Portfólio de Álvaro Domingues

React, TypeScript e Vite. O HTML é gerado pronto no build, então buscadores e prévias de link leem o conteúdo.

```bash
npm install
npm run dev      # desenvolvimento
npm run build    # gera a pasta dist/, pronta para publicar
```

## Atualizar o conteúdo

Todo o texto está em `src/content.ts`. Ao preencher `email`, `whatsapp` ou `resume`, o botão correspondente aparece no site.
Trabalhos e projetos principais entram sozinhos no topo do site, com a frase de `headline`.
As telas dos projetos ficam em `public/img` (WebP, 1600 px de largura).

## Publicar

Cada push na branch `main` publica o site em https://alvarodomingues.dev pelo GitHub Actions.
