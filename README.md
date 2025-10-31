# ConectaBem • Base HTML5 (Entrega 1)

Projeto acadêmico com foco em **HTML5 semântico**, **formulários** e **multimídia**.

## Estrutura de pastas
```
/conectabem
├── index.html
├── projetos.html
├── cadastro.html
├── css
│   ├── reset.css
│   └── style.css
├── js
│   └── script.js
└── img
    ├── logo.png / logo.webp
    ├── hero.png / hero.webp
    └── projetos
        ├── cestas.png / cestas.webp
        ├── reforco.png / reforco.webp
        └── saude.png / saude.webp
```

## Validação (W3C)
1. Abra <https://validator.w3.org/>
2. Use **Validate by File Upload** e envie cada HTML (`index.html`, `projetos.html`, `cadastro.html`).
3. Corrija possíveis avisos se o professor exigir (o código já é válido).

## Publicação no GitHub
1. Crie um repositório **público** chamado `conectabem`.
2. Envie todos os arquivos e pastas.
3. Inclua o link público na entrega.

## Observações Técnicas
- Semântica: `header`, `nav`, `main`, `section`, `article`, `footer`, `h1..h3` com hierarquia correta.
- Imagens em múltiplos formatos usando `<picture>` (WebP + PNG fallback).
- Formulário com validação nativa (required, type, pattern) e **máscaras** para CPF, telefone e CEP via JS.
- Acessibilidade: `aria-labelledby`, `aria-current`, `legend`, `label for` e `autocomplete` configurados.
