
# Plataforma Web para ONG — Entrega 1 (HTML5 + Semântica + Formulário)

Este pacote contém uma base completa para a plataforma da ONG, com três páginas semânticas, imagens responsivas e formulário complexo com validação nativa e máscaras (JS).

## Estrutura
```
ong-plataforma/
├── index.html
├── projetos.html
├── cadastro.html
└── assets/
    ├── css/styles.css
    ├── js/masks.js
    └── img/placeholder.svg
```

## Como rodar
Abra `index.html` no navegador. Não há dependências.

## Checklist (Entrega 1)
- [x] 3 páginas semânticas (header/nav/main/section/article/aside/footer)
- [x] Hierarquia correta de títulos (h1/h2/h3)
- [x] Imagens responsivas (picture, width/height, lazy)
- [x] Formulário complexo com: nome, e-mail, CPF, telefone, data de nascimento, endereço, CEP, cidade, estado
- [x] Validação nativa HTML5 (required, pattern, title, maxlength/minlength)
- [x] Máscaras de input (CPF, telefone, CEP) via `assets/js/masks.js`
- [x] Acessibilidade: labels, fieldset/legend, aria-live, foco visível, atalho "Ir para o conteúdo"
- [x] Responsividade mobile-first (CSS)
- [x] SEO básico (title, meta description, semântica)

## Publicação no GitHub Pages
1. Crie um repositório **público** (ex.: `ong-plataforma`).
2. Faça upload de todos os arquivos mantendo a estrutura.
3. Vá em *Settings* → *Pages* → **Build and deployment** → *Source*: **Deploy from a branch**, *Branch*: `main` e pasta `/root`.
4. A página ficará disponível em `https://SEU_USUARIO.github.io/ong-plataforma`.

## Validação (W3C)
Abra https://validator.w3.org/nu/ e valide o conteúdo de cada arquivo HTML (por *File Upload* ou depois pela URL do GitHub Pages).

> Observação: o envio do formulário é simulado (sem backend). Em entregas futuras, integre com API/armazenamento.
