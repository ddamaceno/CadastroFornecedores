# TASKS - Sistema de Cadastro de Fornecedores

## Visão Geral

| Item | Detalhe |
|------|---------|
| **Prazo final** | 13/07/2026 |
| **Time** | 25 desenvolvedores |
| **Stack** | HTML5 + CSS3 + JavaScript ES6+ (vanilla) |
| **Persistência** | sessionStorage (navegador) |
| **Dependências externas** | Zero |
| **Tipo de aplicação** | SPA com hash-based routing |
| **Responsivo** | Mobile-first (breakpoints: 48rem e 64rem) |

## Data Model — Fornecedor

```javascript
{
  id: string,                // crypto.randomUUID()
  companyName: string,       // Razão Social (required)
  tradeName: string,         // Nome Fantasia (optional)
  document: string,          // CNPJ/CPF (required, apenas dígitos)
  documentType: string,      // 'CNPJ' | 'CPF' (auto: 11=CPF, 14=CNPJ)
  email: string,             // (required)
  phone: string,             // (required, apenas dígitos)
  address: {
    street: string,          // Logradouro (required)
    number: string,          // Número (required)
    complement: string,      // Complemento (optional)
    neighborhood: string,    // Bairro (required)
    city: string,            // Cidade (required)
    state: string,           // Estado/UF (required, 2 letras)
    zipCode: string          // CEP (required, apenas dígitos)
  },
  category: string,          // Categoria de fornecimento
  status: 'ativo' | 'inativo',
  notes: string,             // Observações (optional)
  createdAt: string,         // ISO timestamp
  updatedAt: string          // ISO timestamp
}
```

## Estrutura de Diretórios

```
/
├── index.html               ← Entry point (SPA)
├── TASKS.md                 ← Este arquivo
├── README.md                ← Documentação do projeto
├── QA_SCRIPT.md             ← Plano de testes manuais
├── src/
│   ├── css/
│   │   ├── reset.css        ← Reset CSS
│   │   ├── variables.css    ← CSS Custom Properties
│   │   ├── layout.css       ← Layout grid/header/main
│   │   ├── components.css   ← Botões, badges, spinners
│   │   ├── form.css         ← Form controls
│   │   ├── table.css        ← Tabela responsiva
│   │   ├── filters.css      ← Filter bar
│   │   ├── modal.css        ← Modal overlay/content
│   │   └── responsive.css   ← Media queries
│   ├── js/
│   │   ├── app.js           ← Entry point, router init
│   │   ├── router.js        ← Hash-based SPA router
│   │   ├── data/
│   │   │   ├── storage.js   ← sessionStorage CRUD
│   │   │   └── seed.js      ← Dados mock
│   │   ├── ui/
│   │   │   ├── modal.js     ← Modal component
│   │   │   ├── toast.js     ← Toast notifications
│   │   │   ├── confirm.js   ← Confirm dialog
│   │   │   └── emptyState.js ← Empty/error states
│   │   ├── pages/
│   │   │   ├── listPage.js  ← Listagem com filtros
│   │   │   ├── formPage.js  ← Formulário (criar/editar)
│   │   │   └── detailPage.js ← Detalhes do fornecedor
│   │   └── features/
│   │       ├── validator.js ← CNPJ, CPF, email, etc.
│   │       ├── formatter.js ← Máscaras e formatação
│   │       ├── searchHandler.js ← Busca textual
│   │       ├── filterHandler.js ← Filtros combinados
│   │       ├── sortHandler.js   ← Ordenação por coluna
│   │       ├── pagination.js    ← Paginação client-side
│   │       ├── duplicidade.js   ← Detecção de duplicidade
│   │       └── export.js        ← Exportação CSV
```

## Convenções JavaScript

- **Namespace global:** `window.CadFor = window.CadFor || {}`
- Cada módulo se registra em `window.CadFor.{Modulo}`
- Ex: `window.CadFor.Storage = { getAll, getById, create, update, delete }`
- Navegação via hash: `#list`, `#form`, `#form/{id}`, `#detail/{id}`
- Evento global: `route-change` disparado no `document` com `{ page, params }`
- Zero dependências externas
- Indentação: 2 espaços

## Épicos

| Épico | Tasks | Descrição |
|-------|-------|-----------|
| **EPIC 1** — Foundation | TASK-01 a TASK-04 | Setup, CSS Reset, Layout, Responsivo |
| **EPIC 2** — Design System | TASK-05 a TASK-10 | Botões, Formulários, Tabela, Modal, Filtros, Utilitários |
| **EPIC 3** — JavaScript Core | TASK-11 a TASK-15 | Router, Storage, Validators, Formatters |
| **EPIC 4** — JS UI Components | TASK-16 a TASK-18 | Modal, Toast, Confirm |
| **EPIC 5** — JS Features | TASK-19 a TASK-24 | Search, Filter, Sort, Pagination, Duplicidade, Export |
| **EPIC 6** — JS Pages | TASK-25 a TASK-29 | List, Form (create/edit), Detail, App entry |
| **EPIC 7** — Quality | TASK-30 a TASK-35 | Empty states, A11Y, README, QA Script, Seed, Cross-browser |

---

# Tasks Detalhadas

---

### TASK-01 - Setup do Projeto e index.html
- **Épico:** EPIC 1 - Foundation
- **Dependências:** Nenhuma
- **Responsável:** Tech Lead
- **Esforço estimado:** P

**História de Usuário:**
Como desenvolvedor front-end, quero a estrutura de diretórios e o entry point do projeto configurados para iniciar o desenvolvimento das demais features.

**Critérios de Aceite:**
1. O projeto possui a estrutura de pastas `src/css/`, `src/js/data/`, `src/js/ui/`, `src/js/pages/`, `src/js/features/`
2. O arquivo `index.html` é criado na raiz com `<!DOCTYPE html>` e `<html lang="pt-BR">`
3. A tag `<head>` contém charset UTF-8, viewport `width=device-width, initial-scale=1.0`, title "Cadastro de Fornecedores", e description meta tag
4. Os arquivos CSS são carregados nesta ordem: reset.css, variables.css, layout.css, components.css, form.css, table.css, filters.css, modal.css, responsive.css
5. Os scripts JS são carregados ao final do `<body>` nesta ordem: router.js, data/storage.js, data/seed.js, features/validator.js, features/formatter.js, features/searchHandler.js, features/filterHandler.js, features/sortHandler.js, features/pagination.js, features/duplicidade.js, features/export.js, ui/modal.js, ui/toast.js, ui/confirm.js, ui/emptyState.js, pages/listPage.js, pages/formPage.js, pages/detailPage.js, app.js
6. O `<body>` contém a estrutura semântica:
   - `<header id="app-header" class="app-header" role="banner">` com logo (SVG inline) e `<nav id="main-nav" role="navigation">`
   - `<main id="app-main" class="app-main" role="main">` contendo três containers: `<section id="page-list" class="page" data-page="list">`, `<section id="page-form" class="page" data-page="form">`, `<section id="page-detail" class="page" data-page="detail">`
   - `<div id="toast-container" class="toast-container" aria-live="polite">`
   - `<div id="modal-container" class="modal-container">`
7. O favicon é um SVG inline inserido diretamente no HTML (não arquivo externo)
8. O HTML passa validação W3C sem erros (DOCTYPE, atributos alt, labels, roles ARIA básicas)
9. Não há dependências externas — zero tags `<link>` para CDNs ou fontes externas

**Notas Técnicas:**
- Cada `<section class="page">` começa com `display: none`; a rota ativa recebe classe `active` com `display: block`
- O header deve conter links de navegação para: Listagem (`#list`), Novo Cadastro (`#form`)
- Adicionar comentário HTML no topo: `<!-- Cadastro de Fornecedores v1.0 - SPA Vanilla JS -->`

**Definição de Pronto:**
- [ ] Estrutura de pastas criada conforme especificado
- [ ] index.html completo com todos os elementos, carregamento de CSS/JS e favicon
- [ ] Páginas inicialmente ocultas com classe `page`
- [ ] Testado manualmente: HTML válido, links de navegação funcionais
- [ ] Nenhum arquivo CSS ou JS externo referenciado
- [ ] Verificado em Chrome e Firefox que a estrutura renderiza sem erros no console

---

### TASK-02 - CSS Reset + Variáveis
- **Épico:** EPIC 1 - Foundation
- **Dependências:** TASK-01
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** P

**História de Usuário:**
Como desenvolvedor, quero um CSS reset consistente e um sistema de variáveis centralizado para garantir uniformidade visual e facilitar manutenção.

**Critérios de Aceite:**

*reset.css:*
1. `*, *::before, *::after` têm `box-sizing: border-box` e `margin: 0; padding: 0`
2. `html` tem `font-size: 16px`
3. `body` tem `line-height: 1.5`, `-webkit-font-smoothing: antialiased`
4. `img, picture, video, canvas, svg` têm `display: block` e `max-width: 100%`
5. `input, button, textarea, select` herdam `font` do `inherit`
6. `a` tem `text-decoration: none` e `color` herdado
7. `ul, ol` têm `list-style: none`
8. `h1, h2, h3, h4, h5, h6` têm `font-weight` normal
9. `table` tem `border-collapse: collapse`

*variables.css:*
10. Define `:root` com:
    - **Cores:** `--color-primary` (#2563eb), `--color-primary-hover` (#1d4ed8), `--color-primary-light` (#dbeafe), `--color-primary-dark` (#1e40af), `--color-success` (#16a34a), `--color-success-light` (#dcfce7), `--color-warning` (#d97706), `--color-warning-light` (#fef3c7), `--color-danger` (#dc2626), `--color-danger-light` (#fee2e2), `--color-info` (#0891b2), `--color-info-light` (#cffafe)
    - **Cinza:** `--color-gray-50` (#f9fafb) até `--color-gray-900` (#111827), `--color-white` (#ffffff), `--color-black` (#000000)
    - **Tipografia:** `--font-family` (system font stack), `--font-size-xs` (0.75rem) até `--font-size-3xl` (1.875rem)
    - **Spacing:** `--space-1` (0.25rem) até `--space-16` (4rem)
    - **Border Radius:** `--radius-sm` (0.25rem) até `--radius-full` (9999px)
    - **Shadows:** `--shadow-sm` até `--shadow-xl`
    - **Transitions:** `--transition-fast` (150ms), `--transition-base` (200ms), `--transition-slow` (300ms)
    - **Z-index:** `--z-dropdown` (100), `--z-modal` (200), `--z-toast` (300)
    - **Layout:** `--header-height` (4rem), `--content-max-width` (80rem), `--content-padding` (1.5rem)

**Notas Técnicas:**
- System font stack: `-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, "Helvetica Neue", Arial, sans-serif`
- Comentar cada seção de variáveis com `/* Colors */`, `/* Typography */`, etc.
- Nenhuma regra de layout ou componente deve estar nestes arquivos — apenas reset e variáveis

**Definição de Pronto:**
- [ ] reset.css criado com todas as regras de reset
- [ ] variables.css criado com todas as variáveis no `:root`
- [ ] Ambos carregados no index.html na ordem correta
- [ ] Verificado que as variáveis são acessíveis em elementos filhos
- [ ] Navegador não aponta erro de CSS no console

---

### TASK-03 - Layout Principal CSS
- **Épico:** EPIC 1 - Foundation
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero uma estrutura de layout consistente com header fixo e área de conteúdo centralizada para navegar confortavelmente.

**Critérios de Aceite:**
1. `.app` usa `display: flex; flex-direction: column; min-height: 100vh`
2. `.app-header` é `position: fixed; top: 0; left: 0; right: 0; z-index: var(--z-dropdown); height: var(--header-height)`, com `background: var(--color-white)`, `border-bottom: 1px solid var(--color-gray-200)`, `display: flex; align-items: center; padding: 0 var(--content-padding); gap: var(--space-4)`
3. `.app-header__logo` contém logo SVG com 2rem altura e nome do sistema
4. `.app-header__nav` exibe links em `display: flex; gap: var(--space-1); margin-left: var(--space-8)`
5. Links de navegação com padding `var(--space-2) var(--space-3)`, border-radius `var(--radius-md)`, color `var(--color-gray-600)`, hover com `var(--color-gray-100)`
6. `.app-header__nav-link--active` com background `var(--color-primary-light)` e color `var(--color-primary)`
7. `.app-header__actions` com `margin-left: auto`, flex layout para botão hamburger (oculto em desktop)
8. `.app-main` tem `margin-top: var(--header-height); flex: 1; padding: var(--content-padding); max-width: var(--content-max-width); width: 100%; align-self: center`
9. `.page` tem `display: none`; `.page--active` tem `display: block` com animação fadeIn de 200ms
10. `.page-header` flexível com `justify-content: space-between; flex-wrap: wrap`
11. `.page-title` com `font-size: var(--font-size-2xl); font-weight: 700`
12. `.card` com `background: var(--color-white); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); padding: var(--space-6)`
13. Grid helpers: `.grid-2`, `.grid-3`, `.grid-4` com `display: grid; gap: var(--space-6)`

**Definição de Pronto:**
- [ ] layout.css criado e carregado após variables.css
- [ ] Header fixo, main content centralizado com max-width
- [ ] Sistema de páginas (show/hide) funcionando com classe active
- [ ] Cards e grids renderizando corretamente
- [ ] Testado em viewport 1024px+ (desktop) e 375px (mobile)

---

### TASK-04 - CSS Responsivo
- **Épico:** EPIC 1 - Foundation
- **Dependências:** TASK-03
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** M

**História de Usuário:**
Como usuário mobile, quero que o sistema se adapte ao tamanho da tela para que eu possa cadastrar fornecedores pelo celular confortavelmente.

**Critérios de Aceite:**
1. `@media (max-width: 64rem)` (tablet < 1024px): grids `.grid-3` e `.grid-4` viram `repeat(2, 1fr)`
2. `@media (max-width: 48rem)` (mobile < 768px): `.app-header__nav` fica oculto (`display: none`), com classe `--open` volta a `display: flex` em coluna
3. `@media (max-width: 48rem)`: `.app-header__menu-btn` (hamburger) tem `display: flex` (antes oculto)
4. `@media (max-width: 48rem)`: `.app-main` padding reduzido para `var(--space-4)`
5. `@media (max-width: 48rem)`: `.page-header` muda para `flex-direction: column; align-items: flex-start`
6. `@media (max-width: 48rem)`: grids `.grid-2`, `.grid-3`, `.grid-4` viram `1fr`
7. Botão hamburger com 3 barrinhas (SVG ou spans) que animam em X quando ativo
8. Menu mobile com posição absoluta abaixo do header, fundo branco, shadow

**Definição de Pronto:**
- [ ] responsive.css criado e carregado por último no index.html
- [ ] Header com navegação hamburger funcional em mobile
- [ ] Grids adaptam número de colunas conforme viewport
- [ ] Testado em viewport 375px (iPhone), 768px (iPad), 1024px+ (desktop)
- [ ] Navegação tocável com área mínima de 44x44px

---

### TASK-05 - Sistema de Botões
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero botões consistentes e com indicações visuais claras de ação (primária, secundária, perigo) para entender rapidamente o propósito de cada um.

**Critérios de Aceite:**
1. `.btn` base: `display: inline-flex; align-items: center; gap: var(--space-2); padding: var(--space-2) var(--space-4); font-size: var(--font-size-sm); font-weight: 500; border-radius: var(--radius-md); border: 1px solid transparent; cursor: pointer; transition: all var(--transition-fast); white-space: nowrap; min-height: 2.375rem`
2. `.btn-primary`: bg `var(--color-primary)`, color white. Hover: `var(--color-primary-hover)`
3. `.btn-secondary`: bg white, color `var(--color-gray-700)`, border `var(--color-gray-300)`. Hover: `var(--color-gray-50)`
4. `.btn-success`: bg `var(--color-success)`, color white. Hover: mais escuro
5. `.btn-danger`: bg `var(--color-danger)`, color white. Hover: mais escuro
6. `.btn-ghost`: bg transparent, color `var(--color-gray-600)`. Hover: `var(--color-gray-100)`
7. `.btn-sm`: padding `var(--space-1) var(--space-3)`, font-size `var(--font-size-xs)`, min-height `1.875rem`
8. `.btn-lg`: padding `var(--space-3) var(--space-6)`, font-size `var(--font-size-base)`, min-height `2.75rem`
9. `.btn:disabled`: opacity 0.5, cursor not-allowed, sem hover effects
10. `.btn:focus-visible`: outline 2px solid `var(--color-primary)` com `outline-offset: 2px`

**Notas Técnicas:**
- Usar `focus-visible` em vez de `focus` para não mostrar outline no clique com mouse
- Botões devem funcionar tanto como `<button>` quanto como `<a>`
- Arquivo: `src/css/components.css`

**Definição de Pronto:**
- [ ] Todas as 5 variantes implementadas e testadas
- [ ] Todos os 3 tamanhos implementados
- [ ] Estados hover, focus, disabled, active funcionais

---

### TASK-06 - Form Controls CSS
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero formulários com campos claros, labels legíveis e indicações visuais de erro para preencher dados corretamente.

**Critérios de Aceite:**
1. `.form-group`: `margin-bottom: var(--space-5)`
2. `.form-label`: `display: block; margin-bottom: var(--space-1); font-size: var(--font-size-sm); font-weight: 500; color: var(--color-gray-700)`
3. Campo obrigatório: `.form-label--required::after` com `content: "*"; color: var(--color-danger)`
4. `.form-control` (input, select, textarea): `width: 100%; padding: var(--space-2) var(--space-3); font-size: var(--font-size-sm); border: 1px solid var(--color-gray-300); border-radius: var(--radius-md); transition: border-color var(--transition-fast), box-shadow var(--transition-fast)`
5. Focus: `border-color: var(--color-primary); box-shadow: 0 0 0 3px var(--color-primary-light); outline: none`
6. Error: `.form-control--error` com `border-color: var(--color-danger)`
7. Disabled: `background: var(--color-gray-100); color: var(--color-gray-500); cursor: not-allowed`
8. Select com seta customizada via SVG data URI (`appearance: none`)
9. Textarea com `min-height: 80px; resize: vertical`
10. `.form-error`: `font-size: var(--font-size-xs); color: var(--color-danger); margin-top: var(--space-1)`
11. `.form-row`: `display: flex; gap: var(--space-4); flex-wrap: wrap` com `.form-group` tendo `flex: 1; min-width: 200px`
12. `.form-actions`: `display: flex; gap: var(--space-3); justify-content: flex-end; margin-top: var(--space-6); padding-top: var(--space-4); border-top: 1px solid var(--color-gray-200)`

**Notas Técnicas:**
- Arquivo: `src/css/form.css`
- SVG do select como data URI (não arquivo externo)

**Definição de Pronto:**
- [ ] form.css criado com todas as classes
- [ ] Input, textarea, select com estilos consistentes
- [ ] Estados focus com ring, erro com borda vermelha, disabled visual
- [ ] Select com seta customizada
- [ ] form-row com flex grid, form-actions alinhado à direita

---

### TASK-07 - Tabela CSS
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero visualizar fornecedores em uma tabela organizada, com linhas alternadas e destaque ao passar o mouse, e que funcione bem no celular.

**Critérios de Aceite:**
1. `.table` wrapper com `overflow-x: auto; border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg)`
2. `table` com `width: 100%; border-collapse: collapse; font-size: var(--font-size-sm)`
3. `th`: `padding: var(--space-3) var(--space-4); text-align: left; font-weight: 600; font-size: var(--font-size-xs); text-transform: uppercase; letter-spacing: 0.05em; color: var(--color-gray-500); background: var(--color-gray-50); border-bottom: 2px solid var(--color-gray-200)`
4. `th.sortable`: `cursor: pointer; user-select: none` com indicador de seta via pseudo-elemento
5. `th.sortable.asc::after` seta para cima; `th.sortable.desc::after` seta para baixo
6. `td`: `padding: var(--space-3) var(--space-4); vertical-align: middle; border-bottom: 1px solid var(--color-gray-100)`
7. Zebra striping: `tbody tr:nth-child(even)` com background `var(--color-gray-50)`
8. Hover: `tbody tr:hover` com background `var(--color-primary-light)`
9. Mobile (< 48rem): thead oculto, cada `tr` vira card, `td::before` mostra label via `data-label`
10. `.table__actions`: última coluna com `text-align: right; white-space: nowrap`

**Notas Técnicas:**
- Arquivo: `src/css/table.css`
- Data attributes (`data-label`) são inseridos via JS para o mobile label
- Tabela responsiva vira "card list" em mobile

**Definição de Pronto:**
- [ ] table.css criado com todos os estilos de tabela
- [ ] Zebra striping e hover highlight funcionais
- [ ] Sortable headers com indicadores de seta CSS
- [ ] Responsivo: mobile transforma linhas em cards com data-label

---

### TASK-08 - Modal CSS
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero janelas modais para confirmação e visualização, com animação suave e fundo escurecido para focar na ação.

**Critérios de Aceite:**
1. `.modal-overlay`: `position: fixed; inset: 0; z-index: var(--z-modal); background: rgba(0,0,0,0.5); display: flex; align-items: center; justify-content: center; padding: var(--space-4); opacity: 0; visibility: hidden; transition: all var(--transition-base)`
2. `.modal-overlay.active`: `opacity: 1; visibility: visible`
3. `.modal-content`: `background: white; border-radius: var(--radius-xl); box-shadow: var(--shadow-xl); width: 100%; max-width: 32rem; max-height: 85vh; overflow-y: auto; transform: scale(0.9) translateY(20px); transition: transform var(--transition-base)`
4. `.modal-header`: flex com título e botão X, padding, border-bottom
5. `.modal-body`: padding `var(--space-6)`
6. `.modal-footer`: flex justify-end, gap, padding, border-top
7. `.modal-close`: botão circular com hover, SVG X inline
8. Tamanhos: `.modal-sm` com `max-width: 24rem`, `.modal-lg` com `max-width: 48rem`
9. `body.modal-open`: `overflow: hidden` (trava scroll do fundo)

**Notas Técnicas:**
- Arquivo: `src/css/modal.css`
- Classe `modal-open` no body adicionada via JS

**Definição de Pronto:**
- [ ] modal.css criado com overlay e content
- [ ] Header com título e botão X, body, footer
- [ ] Animação de abertura (fade + scale)
- [ ] 3 tamanhos funcionais (sm, md, lg)
- [ ] Scroll do body travado quando modal aberto

---

### TASK-09 - Filter Bar CSS
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero uma barra de filtros para buscar fornecedores por nome, documento, status e categoria de forma rápida.

**Critérios de Aceite:**
1. `.filter-bar`: `display: flex; align-items: flex-end; gap: var(--space-3); flex-wrap: wrap; padding: var(--space-4); background: var(--color-gray-50); border: 1px solid var(--color-gray-200); border-radius: var(--radius-lg); margin-bottom: var(--space-6)`
2. `.filter-group`: `display: flex; flex-direction: column; gap: var(--space-1); flex: 1; min-width: 160px; max-width: 280px`
3. `.filter-group label`: `font-size: var(--font-size-xs); font-weight: 500; color: var(--color-gray-500); text-transform: uppercase`
4. `.filter-search`: ícone de lupa SVG posicionado absolute à esquerda, input com `padding-left: var(--space-8)`
5. `.filter-actions`: flex alinhado no final, botões
6. Mobile (< 48rem): filtros empilham (`min-width: 100%`)

**Notas Técnicas:**
- Arquivo: `src/css/filters.css`
- SVG da lupa como data URI no CSS

**Definição de Pronto:**
- [ ] filters.css criado com todos os estilos
- [ ] Search input com ícone de lupa
- [ ] Responsivo: empilha em mobile

---

### TASK-10 - Badges, Status e Utilitários
- **Épico:** EPIC 2 - Design System
- **Dependências:** TASK-02
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero indicações visuais claras de status (ativo/inativo), badges e feedback visual de carregamento.

**Critérios de Aceite:**
1. `.badge`: `display: inline-flex; align-items: center; padding: 0.125rem 0.625rem; font-size: var(--font-size-xs); font-weight: 600; border-radius: var(--radius-full); line-height: 1.5`
2. Variantes: `.badge-success` (verde), `.badge-warning` (amarelo), `.badge-danger` (vermelho), `.badge-info` (azul), `.badge-gray` (cinza)
3. `.status` indicator: flex com gap, pseudo-elemento `::before` circular (0.5rem)
4. `.status--ativo::before`: bg `var(--color-success)`
5. `.status--inativo::before`: bg `var(--color-gray-400)`
6. `.empty-state`: centralizado, padding vertical grande, ícone, título, texto, botão
7. `.spinner`: borda circular animada com `@keyframes spin`
8. `.skeleton`: gradiente animado com `@keyframes shimmer`

**Notas Técnicas:**
- Arquivo: `src/css/components.css`
- Todos os SVG devem ser inline ou data URI

**Definição de Pronto:**
- [ ] Badges (5 variantes) implementados
- [ ] Status indicators (ativo/inativo) com bolinha colorida via ::before
- [ ] Empty state centralizado com ícone, título e texto
- [ ] Spinner animado
- [ ] Skeleton loading com shimmer animation

---

### TASK-11 - Router Module (hash-based SPA routing)
- **Épico:** EPIC 3 - JavaScript Core
- **Dependências:** Nenhuma
- **Responsável:** Desenvolvedor JS Pleno
- **Esforço estimado:** M

**História de Usuário:**
Como desenvolvedor, quero um roteador hash-based para navegação SPA entre listagem, formulário e detalhes.

**Critérios de Aceite:**
1. Ao carregar `#list` na URL, dispara evento `route-change` com `{ page: 'list', params: {} }`
2. Ao navegar para `#form`, dispara `{ page: 'form', params: {} }`
3. Ao navegar para `#form/abc-123`, dispara `{ page: 'form', params: { id: 'abc-123' } }`
4. Ao navegar para `#detail/abc-123`, dispara `{ page: 'detail', params: { id: 'abc-123' } }`
5. `CadFor.Router.navigate('#list')` atualiza `window.location.hash` e dispara o evento
6. Router escuta `hashchange` e reage a navegações manuais (botão voltar/avançar)
7. Expõe: `init()`, `navigate(hash)`, `getCurrentRoute()`
8. Evento `route-change` carrega `detail` com `{ page, params, hash }`

**Notas Técnicas:**
- Arquivo: `src/js/router.js`
- `window.CadFor.Router = { init, navigate, getCurrentRoute }`
- Regex sugerido: `/^#(\w+)(?:\/(.+))?$/`
- Usar `CustomEvent('route-change', { detail: { page, params, hash } })`

**Definição de Pronto:**
- [ ] Implementado em src/js/router.js
- [ ] Testado: navegação por hash, botão voltar/avançar, parâmetros extraídos
- [ ] Namespace `window.CadFor.Router` acessível

---

### TASK-12 - Storage Module (sessionStorage CRUD)
- **Épico:** EPIC 3 - JavaScript Core
- **Dependências:** Nenhuma
- **Responsável:** Desenvolvedor JS Pleno
- **Esforço estimado:** G

**História de Usuário:**
Como desenvolvedor, quero um módulo de armazenamento sessionStorage com operações CRUD completas.

**Critérios de Aceite:**
1. `CadFor.Storage.getAll()` retorna array vazio se não houver dados
2. `CadFor.Storage.create(dados)` adiciona fornecedor: gera `id`, `createdAt`, `updatedAt`, `status: 'ativo'`, retorna objeto criado
3. `getAll()` retorna ordenado por `updatedAt` descendente
4. `CadFor.Storage.getById(id)` retorna objeto ou `null`
5. `CadFor.Storage.update(id, novosDados)` faz merge parcial, atualiza `updatedAt`, retorna atualizado ou `null`
6. `CadFor.Storage.delete(id)` remove, retorna `true`/`false`
7. `CadFor.Storage.findByDocument(document)` busca por CNPJ/CPF exato
8. `CadFor.Storage.getAllByFilter({ status, category, search })` aplica filtros AND
9. Chave no sessionStorage: `'cadFornecedores'` (JSON stringify/parse)
10. Geração de ID: `crypto.randomUUID()` com fallback

**Notas Técnicas:**
- Arquivo: `src/js/data/storage.js`
- `window.CadFor.Storage = { getAll, getById, create, update, delete, findByDocument, getAllByFilter }`

**Definição de Pronto:**
- [ ] Implementado em src/js/data/storage.js
- [ ] Testado: criar, ler, atualizar, deletar, filtrar, buscar por documento
- [ ] Casos de borda: sessionStorage vazio, IDs inexistentes

---

### TASK-13 - CNPJ e CPF Validators
- **Épico:** EPIC 3 - JavaScript Core
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor JS Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como desenvolvedor, quero validadores de CNPJ e CPF que verifiquem os dígitos verificadores.

**Critérios de Aceite:**
1. `validarCNPJ('11222333000181')` retorna `true`
2. `validarCNPJ('11222333000199')` retorna `false` (dígitos inválidos)
3. `validarCNPJ('11111111111111')` retorna `false` (sequência inválida)
4. `validarCNPJ('')` retorna `false`
5. `validarCPF('52998224725')` retorna `true`
6. `validarCPF('52998224726')` retorna `false`
7. `validarCPF('11111111111')` retorna `false`
8. `detectarDocumento('52998224725')` retorna `'CPF'` (11 dígitos)
9. `detectarDocumento('11222333000181')` retorna `'CNPJ'` (14 dígitos)
10. `detectarDocumento('123')` retorna `null`
11. `validarDocumento('11222333000181')` retorna `true`
12. Funções aceitam string com ou sem pontuação (limpam apenas dígitos)

**Notas Técnicas:**
- Arquivo: `src/js/features/validator.js`
- Algoritmo CNPJ: pesos 5,4,3,2,9,8,7,6,5,4,3,2 e 6,5,4,3,2,9,8,7,6,5,4,3,2
- Algoritmo CPF: pesos 10..2 e 11..2
- Rejeitar todos dígitos iguais

**Definição de Pronto:**
- [ ] Implementado em src/js/features/validator.js
- [ ] Testado: CNPJ/CPF válido/inválido, detecção automática, borda

---

### TASK-14 - Email, Telefone, CEP Validators
- **Épico:** EPIC 3 - JavaScript Core
- **Dependências:** TASK-12, TASK-13
- **Responsável:** Desenvolvedor JS Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como desenvolvedor, quero validadores de email, telefone, CEP e uma função de validação completa de formulário.

**Critérios de Aceite:**
1. `validarEmail('teste@exemplo.com')` retorna `true`
2. `validarEmail('teste')` retorna `false`
3. `validarTelefone('11999998888')` retorna `true` (11 dígitos)
4. `validarTelefone('1199998888')` retorna `true` (10 dígitos - fixo)
5. `validarTelefone('119999')` retorna `false`
6. `validarCEP('01310930')` retorna `true`
7. `validarCEP('01310')` retorna `false`
8. `validarCampoObrigatorio('texto')` retorna `true`
9. `validarCampoObrigatorio('')` retorna `false`
10. `validarCampoObrigatorio('   ')` retorna `false`
11. `validarFormulario(dados)` retorna `{ valido: bool, erros: { campo: msg } }`
12. Valida todos campos obrigatórios: companyName, document, email, phone, address.street, address.number, address.neighborhood, address.city, address.state, address.zipCode
13. Mensagens de erro padronizadas: 'Campo obrigatório', 'Documento inválido', 'Email inválido', 'Telefone inválido', 'CEP inválido'
14. Ignora campos opcionais ausentes (tradeName, complement, notes)

**Notas Técnicas:**
- Mesmo arquivo: `src/js/features/validator.js`

**Definição de Pronto:**
- [ ] Testado: cada validador individual e função validarFormulario completa
- [ ] Mensagens de erro em português

---

### TASK-15 - Formatters (máscaras e formatação)
- **Épico:** EPIC 3 - JavaScript Core
- **Dependências:** TASK-13, TASK-14
- **Responsável:** Desenvolvedor JS Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero que campos de documento, telefone e CEP sejam formatados automaticamente enquanto digito.

**Critérios de Aceite:**
1. `formatarCNPJ('11222333000181')` → `'11.222.333/0001-81'`
2. `formatarCPF('52998224725')` → `'529.982.247-25'`
3. `formatarTelefone('11999998888')` → `'(11) 99999-8888'`
4. `formatarTelefone('1133334444')` → `'(11) 3333-4444'`
5. `formatarCEP('01310930')` → `'01310-930'`
6. `aplicarMascara(inputElement, 'cpf')` adiciona listener que formata enquanto digita
7. `aplicarMascara(inputElement, 'cnpj')` idem para CNPJ
8. `aplicarMascara(inputElement, 'phone')` idem para telefone
9. `aplicarMascara(inputElement, 'cep')` idem para CEP
10. `formatar(valor, 'cpf')` função genérica por tipo
11. Valor formatado incorretamente retorna string original

**Notas Técnicas:**
- Arquivo: `src/js/features/formatter.js`
- `window.CadFor.Formatter = { formatarCNPJ, formatarCPF, formatarTelefone, formatarCEP, aplicarMascara, formatar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/formatter.js
- [ ] Máscara funcionando em input com digitação
- [ ] Posição do cursor preservada ao formatar

---

### TASK-16 - Modal Component
- **Épico:** EPIC 4 - JS UI Components
- **Dependências:** TASK-11
- **Responsável:** Desenvolvedor JS Pleno
- **Esforço estimado:** G

**História de Usuário:**
Como usuário, quero um componente modal com overlay, focus trap e diferentes tamanhos.

**Critérios de Aceite:**
1. `CadFor.Modal.abrirModal({ title, body, footer, size, onClose, onOpen })` renderiza modal
2. Fecha ao clicar no overlay, no X, no ESC, ou via `fecharModal()`
3. Body aceita string HTML ou elemento DOM
4. Focus trap: TAB循环 entre elementos focáveis do modal
5. Scroll do body desabilitado com modal aberto (`overflow: hidden`)
6. Foco restaurado ao elemento que abriu o modal quando fecha
7. Tamanhos: `'sm'` (max-width 24rem), `'md'` (32rem), `'lg'` (48rem)
8. Callbacks `onOpen` e `OnClose` disparados nos momentos corretos

**Notas Técnicas:**
- Arquivo: `src/js/ui/modal.js`
- `window.CadFor.Modal = { abrirModal, fecharModal }`

**Definição de Pronto:**
- [ ] Implementado em src/js/ui/modal.js
- [ ] Testado: abrir/fechar por todos métodos, focus trap, scroll lock, callbacks

---

### TASK-17 - Toast Notification Component
- **Épico:** EPIC 4 - JS UI Components
- **Dependências:** Nenhuma
- **Responsável:** Desenvolvedor JS Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero notificações temporárias no canto superior direito para feedback de ações.

**Critérios de Aceite:**
1. `CadFor.Toast.mostrarToast({ message, type: 'success'|'error'|'warning'|'info', duration: 3000 })` exibe toast
2. Auto-dismiss após duração (padrão 3s)
3. Múltiplos toasts empilhados simultaneamente
4. Botão X em cada toast para fechar manualmente
5. Animação slide-in da direita, fade-out ao sair
6. Máximo 5 toasts visíveis (remove mais antigo se exceder)
7. Estrutura: `.toast.toast--{type}` com ícone + mensagem + X
8. Container `.toast-container` com `position: fixed; top: 16px; right: 16px; z-index: 10000`

**Notas Técnicas:**
- Arquivo: `src/js/ui/toast.js`
- `window.CadFor.Toast = { mostrarToast, removerToast }`

**Definição de Pronto:**
- [ ] Implementado em src/js/ui/toast.js
- [ ] Testado: diferentes tipos, múltiplos toasts, auto-dismiss, fechar manual

---

### TASK-18 - Confirm Dialog Component
- **Épico:** EPIC 4 - JS UI Components
- **Dependências:** TASK-16
- **Responsável:** Desenvolvedor JS Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero um diálogo de confirmação via Promise para ações destrutivas.

**Critérios de Aceite:**
1. `await CadFor.Confirm.confirmar({ message, title, confirmText, cancelText, variant })` retorna `true` se confirmou, `false` se cancelou
2. Fechar com ESC, overlay, X ou Cancelar retorna `false`
3. `variant: 'danger'` → botão vermelho, `'primary'` → azul
4. Botão confirmar com loading state 200ms (evita duplo clique)
5. Reusa internamente o Modal component (TASK-16)
6. Promise nunca é rejeitada — sempre resolve true/false

**Notas Técnicas:**
- Arquivo: `src/js/ui/confirm.js`
- `window.CadFor.Confirm = { confirmar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/ui/confirm.js
- [ ] Testado: true/false, loading state, variante danger/primary

---

### TASK-19 - Search Handler (busca textual)
- **Épico:** EPIC 5 - JS Features
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero buscar fornecedores digitando um termo textual.

**Critérios de Aceite:**
1. Input de busca na barra de ferramentas da listagem
2. Debounce de 300ms antes de disparar a busca
3. Busca em: companyName, tradeName, document, email, city (case-insensitive)
4. Busca por substring (ex: "silva" encontra "Silva & Cia")
5. Ícone de lupa à esquerda e X à direita para limpar
6. Dispara evento `search-updated` com `{ term }`
7. `buscar(lista, termo)` retorna array filtrado
8. Termo vazio retorna lista original
9. Estado preservado em sessionStorage

**Notas Técnicas:**
- Arquivo: `src/js/features/searchHandler.js`
- `window.CadFor.SearchHandler = { buscar, limparBusca, inicializar }`
- Para acentos: `string.normalize('NFD').replace(/[\u0300-\u036f]/g, '')`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/searchHandler.js
- [ ] Debounce funcional, busca com acentos, botão X limpa

---

### TASK-20 - Filter Handler (filtros combinados)
- **Épico:** EPIC 5 - JS Features
- **Dependências:** TASK-12, TASK-19
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero filtrar fornecedores por status, categoria e período, combinado com busca textual.

**Critérios de Aceite:**
1. Filtros: status (Todos/Ativo/Inativo), categoria (select dinâmico), período (data início/fim)
2. Select de categoria populado dinamicamente das categorias existentes
3. `aplicarFiltros({ status, categoria, dataInicio, dataFim }, lista)` retorna array filtrado
4. Filtros combinados com busca textual (AND lógico)
5. Botão "Limpar Filtros" reseta tudo e recarrega lista
6. Estado salvo em sessionStorage e restaurado ao navegar de volta
7. Dispara evento `filters-updated`

**Notas Técnicas:**
- Arquivo: `src/js/features/filterHandler.js`
- `window.CadFor.FilterHandler = { aplicarFiltros, resetarFiltros, obterFiltros, inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/filterHandler.js
- [ ] Filtros combinados funcionais, select dinâmico, estado preservado

---

### TASK-21 - Sort Handler (ordenação por coluna)
- **Épico:** EPIC 5 - JS Features
- **Dependências:** Nenhuma
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero clicar nos cabeçalhos para ordenar fornecedores, alternando entre crescente e decrescente.

**Critérios de Aceite:**
1. Colunas ordenáveis: companyName, document, email, status, createdAt, category
2. Primeiro clique: ordem crescente (A-Z, 0-9)
3. Segundo clique: ordem decrescente
4. Trocar coluna remove ordenação anterior
5. Apenas uma coluna ordenada por vez
6. Cabeçalho ativo com seta ↑ (crescente) ou ↓ (decrescente)
7. `ordenar(lista, coluna, direcao)` retorna array ordenado
8. null/undefined no final independente da direção
9. Strings com localeCompare('pt-BR') para acentos
10. Estado preservado ao recarregar lista

**Notas Técnicas:**
- Arquivo: `src/js/features/sortHandler.js`
- `window.CadFor.SortHandler = { ordenar, getEstado, setEstado, inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/sortHandler.js
- [ ] Clique ordena alternadamente, setas visíveis, acentos ok

---

### TASK-22 - Pagination Component
- **Épico:** EPIC 5 - JS Features
- **Dependências:** Nenhuma
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero navegar pelos resultados paginados em blocos gerenciáveis.

**Critérios de Aceite:**
1. Paginação client-side: recebe array completo, exibe apenas página atual
2. Itens por página: 10, 20, 50 (padrão: 10)
3. Navegação: « Anterior, botões numerados, Próximo », com "…" para muitas páginas
4. "Anterior" desabilitado na primeira página
5. "Próximo" desabilitado na última página
6. Página atual destacada visualmente
7. Máximo 7 botões visíveis
8. Contador: "Mostrando 1-10 de 47 fornecedores" (singular quando 1)
9. `paginar(lista, pagina, porPagina)` retorna `{ items, totalPaginas, total, paginaAtual, inicio, fim }`
10. Sem controles se lista vazia ou total ≤ itens por página
11. Mudar itens por página volta para página 1
12. Dispara evento `pagination-changed`

**Notas Técnicas:**
- Arquivo: `src/js/features/pagination.js`
- `window.CadFor.Pagination = { paginar, atualizarControles, renderizarPaginacao, inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/pagination.js
- [ ] Navegação funcional, seletor itens/página, contador correto

---

### TASK-23 - Detecção de Duplicidade
- **Épico:** EPIC 5 - JS Features
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero ser alertado se o CNPJ/CPF que estou cadastrando já existe no sistema.

**Critérios de Aceite:**
1. Ao sair do campo CNPJ/CPF (blur), verifica duplicidade
2. Ignora auto-duplicidade na edição (compara ID)
3. Se duplicado: alerta amarelo abaixo do campo: "Este CNPJ/CPF já está cadastrado para [Razão Social]. Deseja continuar?"
4. Alerta não bloqueia preenchimento nem salvamento
5. Alerta removido se campo alterado/limpo
6. `verificarDuplicidade(documento, ignorarId)` chama `Storage.findByDocument`

**Notas Técnicas:**
- Arquivo: `src/js/features/duplicidade.js`
- `window.CadFor.Duplicidade = { verificar, inicializar }`
- ID ignorado obtido via `Router.getCurrentRoute().params.id`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/duplicidade.js
- [ ] Alerta amarelo exibido, não bloqueia, ignora auto-duplicidade

---

### TASK-24 - Exportação CSV
- **Épico:** EPIC 5 - JS Features
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor Front-end Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero exportar a lista de fornecedores (com filtros atuais) para CSV.

**Critérios de Aceite:**
1. Botão "Exportar CSV" na barra de ferramentas
2. Gera CSV com dados VISÍVEIS (filtros aplicados)
3. Headers em português: "Razão Social;Nome Fantasia;CNPJ/CPF;E-mail;Telefone;Logradouro;Número;Complemento;Bairro;Cidade;Estado;CEP;Categoria;Status;Observações;Criado em;Atualizado em"
4. Separador ponto-e-vírgula (;) para Excel pt-BR
5. Endereço aplanado em colunas separadas
6. Campos com ; ou quebra de linha escapados entre aspas duplas
7. Datas formatadas DD/MM/AAAA HH:MM
8. Status como "Ativo" ou "Inativo"
9. Download automático via Blob + URL.createObjectURL
10. Nome do arquivo: "fornecedores-YYYY-MM-DD.csv"
11. UTF-8 com BOM para acentos no Excel
12. Toast "CSV exportado com sucesso!"

**Notas Técnicas:**
- Arquivo: `src/js/features/export.js`
- `window.CadFor.Export = { exportarCSV, inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/features/export.js
- [ ] CSV gerado com dados filtrados, download automático, acentos ok

---

### TASK-25 - List Page (listagem de fornecedores)
- **Épico:** EPIC 6 - JS Pages
- **Dependências:** TASK-19, TASK-20, TASK-21, TASK-22, TASK-24
- **Responsável:** Desenvolvedor Front-end Sênior
- **Esforço estimado:** G

**História de Usuário:**
Como usuário, quero visualizar a lista completa de fornecedores com busca, filtros, ordenação e paginação.

**Critérios de Aceite:**
1. Ao navegar para `#list`, renderiza página de listagem completa
2. Conteúdo: barra de ferramentas (busca + filtros + exportar) + tabela + paginação + contador
3. Colunas: Razão Social, CNPJ/CPF (formatado), E-mail, Categoria, Status (badge), Criado em (DD/MM/AAAA), Ações
4. Ações: 👁 Visualizar, ✏️ Editar, 🗑 Excluir
5. Excluir com confirm dialog, toast "Fornecedor excluído com sucesso!", recarrega lista
6. Lista vazia: empty state "Nenhum fornecedor cadastrado" + botão "Cadastrar Primeiro Fornecedor"
7. Busca sem resultados: empty state "Nenhum fornecedor encontrado" + botão "Limpar Filtros"
8. `renderizarLista()` pública para ser chamada externamente
9. Ao clicar Visualizar → `#detail/{id}`, Editar → `#form/{id}`
10. Responsivo: tabela vira cards em mobile

**Notas Técnicas:**
- Arquivo: `src/js/pages/listPage.js`
- `window.CadFor.ListPage = { renderizarLista, inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/pages/listPage.js
- [ ] Tabela com paginação, busca, filtros, ordenação integrados
- [ ] Excluir com confirmação, empty states, responsivo

---

### TASK-26 - Form Page - Modo Criação
- **Épico:** EPIC 6 - JS Pages
- **Dependências:** TASK-23
- **Responsável:** Desenvolvedor Front-end Sênior
- **Esforço estimado:** G

**História de Usuário:**
Como usuário, quero preencher um formulário completo para cadastrar um novo fornecedor.

**Critérios de Aceite:**
1. Ao navegar para `#form`, renderiza formulário com título "Novo Fornecedor"
2. Seções: Dados Principais (Razão Social, Nome Fantasia, CNPJ/CPF, E-mail, Telefone), Endereço (CEP, Logradouro, Número, Complemento, Bairro, Cidade, Estado - select 27 UFs), Classificação (Categoria - select, Status radio Ativo/Inativo), Observações (textarea)
3. CNPJ/CPF com auto-detecção (11=CPF, 14=CNPJ) e máscara
4. Telefone com máscara (XX) XXXXX-XXXX
5. CEP com máscara XXXXX-XXX
6. Estado select com todas 27 UFs
7. Categoria select com 5+ opções pré-definidas
8. Validação ao submeter: erros inline abaixo de cada campo
9. Botão "Salvar" desabilitado durante submissão
10. Sucesso: `Storage.create()`, toast, navegar para `#list`
11. Botão "Cancelar" volta para `#list`
12. Duplicidade: alerta amarelo mas permite salvar
13. Campo Razão Social recebe foco automático ao carregar

**Notas Técnicas:**
- Arquivo: `src/js/pages/formPage.js`
- `window.CadFor.FormPage = { inicializar, carregarDados }`

**Definição de Pronto:**
- [ ] Implementado em src/js/pages/formPage.js (modo criação)
- [ ] Formulário completo, máscaras, validação inline, salvamento funcional

---

### TASK-27 - Form Page - Modo Edição
- **Épico:** EPIC 6 - JS Pages
- **Dependências:** TASK-26
- **Responsável:** Desenvolvedor Front-end Sênior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero editar dados de um fornecedor já cadastrado.

**Critérios de Aceite:**
1. Ao navegar para `#form/{id}`, renderiza formulário com título "Editar Fornecedor"
2. Botão de submissão: "Atualizar" (não "Salvar")
3. Dados carregados via `Storage.getById(id)` e populados
4. CNPJ/CPF readonly na edição
5. Duplicidade ignora próprio ID
6. Sucesso: `Storage.update()`, toast, navegar para `#list`
7. `updatedAt` atualizado, `createdAt` preservado
8. ID inválido: toast "Fornecedor não encontrado" e redirect para `#list`
9. Mesmas validações do modo criação

**Notas Técnicas:**
- Mesmo arquivo: `src/js/pages/formPage.js`
- Reaproveitar template HTML, alterar título e comportamento

**Definição de Pronto:**
- [ ] Implementado em src/js/pages/formPage.js (modo edição)
- [ ] Formulário populado, CNPJ/CPF readonly, salvamento funcional

---

### TASK-28 - Detail Page (visualização de fornecedor)
- **Épico:** EPIC 6 - JS Pages
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero visualizar todos os detalhes de um fornecedor em modo leitura.

**Critérios de Aceite:**
1. Ao navegar para `#detail/{id}`, carrega e exibe dados do fornecedor
2. Seções: Dados Principais, Endereço, Informações Adicionais
3. Status como badge colorido
4. CNPJ/CPF, telefone, CEP formatados
5. Datas no formato DD/MM/AAAA HH:MM
6. Endereço como texto contínuo
7. Observações vazias: "Sem observações" em itálico cinza
8. Botões: Voltar (`#list`), Editar (`#form/{id}`), Excluir
9. Excluir com confirm + Storage.delete + toast + redirect
10. ID inválido: empty state "Fornecedor não encontrado"

**Notas Técnicas:**
- Arquivo: `src/js/pages/detailPage.js`
- `window.CadFor.DetailPage = { inicializar, carregar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/pages/detailPage.js
- [ ] Todos campos exibidos, formatados, botões funcionais

---

### TASK-29 - App Entry Point (app.js)
- **Épico:** EPIC 6 - JS Pages
- **Dependências:** TASK-11, TASK-25, TASK-26, TASK-27, TASK-28
- **Responsável:** Tech Lead
- **Esforço estimado:** M

**História de Usuário:**
Como desenvolvedor, quero um ponto de entrada centralizado que inicialize todos os módulos.

**Critérios de Aceite:**
1. No `DOMContentLoaded`, executa `inicializarApp()`
2. Inicializa Router com rotas: `#list` → ListPage, `#form` → FormPage, `#form/:id` → FormPage, `#detail/:id` → DetailPage
3. Escuta `route-change` no document, chama página correspondente
4. Se sessionStorage vazio, popula com 3-5 fornecedores mock
5. Links do header configurados para navegação SPA (usar `Router.navigate()`)
6. Menu mobile toggle (hamburger) funcional
7. Erros não capturados (`window.onerror`, `unhandledrejection`): toast "Ocorreu um erro inesperado."
8. Limpa conteúdo ao trocar de rota
9. Link ativo destacado no header conforme rota atual

**Notas Técnicas:**
- Arquivo: `src/js/app.js`
- `window.CadFor.App = { inicializar }`

**Definição de Pronto:**
- [ ] Implementado em src/js/app.js
- [ ] Rotas registradas, dados mock, navegação funcional, erro handler

---

### TASK-30 - Estados Vazios e de Erro
- **Épico:** EPIC 7 - Quality
- **Dependências:** TASK-25
- **Responsável:** Desenvolvedor Front-end Pleno
- **Esforço estimado:** P

**História de Usuário:**
Como usuário, quero feedback visual claro quando a lista está vazia, busca não retorna resultados, ou ocorre um erro.

**Critérios de Aceite:**
1. Lista vazia: empty state com ícone, "Nenhum fornecedor cadastrado", botão "Cadastrar Primeiro Fornecedor"
2. Busca sem resultados: "Nenhum resultado encontrado" com termo da busca, botão "Limpar Filtros"
3. Erro de storage (QuotaExceededError): toast "Espaço de armazenamento esgotado. Exclua alguns registros."
4. Exclusão: confirm dialog "Tem certeza que deseja excluir o fornecedor [nome]? Esta ação não pode ser desfeita."
5. Loading state: skeleton de 3 linhas simulando tabela enquanto carrega
6. Salvar sem alterações: toast "Nenhuma alteração detectada."

**Notas Técnicas:**
- Criar `src/js/ui/emptyState.js` com `renderEmptyState(type, options)`
- Skeleton com CSS @keyframes shimmer

**Definição de Pronto:**
- [ ] Empty states implementados
- [ ] Toast de erro de storage
- [ ] Modal de confirmação de exclusão
- [ ] Skeleton loading

---

### TASK-31 - Acessibilidade (A11Y)
- **Épico:** EPIC 7 - Quality
- **Dependências:** TASK-25, TASK-26, TASK-27, TASK-28, TASK-29
- **Responsável:** Desenvolvedor com foco em acessibilidade
- **Esforço estimado:** M

**História de Usuário:**
Como usuário com deficiência visual ou motora, quero navegar por teclado e com leitores de tela.

**Critérios de Aceite:**
1. Todo input/select/textarea tem `<label>` associado via `for`/`id`
2. Navegação Tab segue ordem lógica (header → filtros → tabela → paginação)
3. Modal: focus trap, fecha com ESC, foco retorna ao elemento que abriu
4. Toasts com `role="alert"` e `aria-live="assertive"`
5. Tabela com `<caption>` ou `aria-label`
6. Botões sem texto (ícones) com `aria-label`
7. Contraste de cores mínimo 4.5:1
8. Skip to content link: "Ir para o conteúdo principal", primeiro elemento focável, visível no foco
9. Mensagens de erro em elemento com `aria-live="polite"`
10. Todas interações funcionais apenas com teclado

**Definição de Pronto:**
- [ ] Todos inputs com label
- [ ] Modal com focus trap
- [ ] Toasts com role="alert"
- [ ] Skip to content link
- [ ] Auditado com axe-core (0 violações críticas/sérias)

---

### TASK-32 - README e Documentação do Projeto
- **Épico:** EPIC 7 - Quality
- **Dependências:** Todas tasks
- **Responsável:** Tech Lead
- **Esforço estimado:** M

**História de Usuário:**
Como desenvolvedor novo no time, quero documentação clara para configurar e entender o projeto em minutos.

**Critérios de Aceite:**
1. README.md com: nome, descrição, stack (HTML5, CSS3, JavaScript ES6+, sessionStorage)
2. Pré-requisitos: navegador moderno (Chrome 90+, Firefox 90+, Safari 15+, Edge 90+)
3. Como executar: abrir index.html no navegador ou Live Server
4. Estrutura de diretórios documentada com árvore visual
5. Arquitetura: namespace `CadFor`, router, fluxo de dados
6. Data model documentado em tabela (campos, tipos, obrigatoriedade, validação)
7. Guia de contribuição: branches (main/develop/feature/fix/docs), issues, PRs, commits semânticos
8. Deploy: GitHub Pages e Netlify

**Definição de Pronto:**
- [ ] README.md completo com todas seções
- [ ] Data model em tabela
- [ ] Guia de contribuição detalhado

---

### TASK-33 - Plano de Testes Manuais (QA Script)
- **Épico:** EPIC 7 - Quality
- **Dependências:** Todas tasks
- **Responsável:** QA
- **Esforço estimado:** M

**História de Usuário:**
Como QA, quero um script de testes manuais para validar o sistema antes do prazo.

**Critérios de Aceite:**
1. `QA_SCRIPT.md` na raiz com casos numerados TC-01 a TC-30+
2. Cobertura mínima:
   - CRUD (6 casos): criar PJ, criar PF, listar, visualizar, editar, excluir
   - Validações (8 casos): CNPJ inválido, CPF inválido, email inválido, obrigatórios vazios, nome curto, telefone inválido, CEP inválido, duplicidade
   - Filtros/Busca (5 casos): busca por nome, busca por documento, filtro status, filtro categoria, combinação
   - Ordenação (3 casos): nome, data, combinado com filtro
   - Paginação (2 casos): navegar entre páginas, última página
   - Estados (3 casos): lista vazia, busca sem resultados, formulário sem alterações
   - Responsivo (2 casos): mobile 375px, tablet 768px
   - Acessibilidade (1 caso): navegação por teclado
3. Cada caso: ID, título, pré-condição, passos numerados, resultado esperado
4. Checklist de regressão no final
5. Ambiente de teste documentado

**Definição de Pronto:**
- [ ] QA_SCRIPT.md criado (mínimo 30 casos)
- [ ] Todos fluxos cobertos, pré-condições detalhadas

---

### TASK-34 - Dados Mock e Seed
- **Épico:** EPIC 7 - Quality
- **Dependências:** TASK-12
- **Responsável:** Desenvolvedor Júnior
- **Esforço estimado:** P

**História de Usuário:**
Como desenvolvedor, quero dados de exemplo ao carregar o sistema pela primeira vez.

**Critérios de Aceite:**
1. Ao primeiro acesso (sessionStorage vazio), cria 5 fornecedores de exemplo
2. Composição: 3 PJ + 2 PF, 3 ativos + 2 inativos, 3+ categorias diferentes
3. Datas variadas nos últimos 30 dias
4. Nomes realistas: "Tech Solutions Ltda", "Maria Oliveira", etc.
5. Seed executado apenas UMA VEZ por sessão (flag `cadfor_seeded` no sessionStorage)
6. Usa `Storage.create()` para inserir
7. Documentos com formato válido mas fictícios

**Notas Técnicas:**
- Arquivo: `src/js/data/seed.js`
- Chamar em `app.js` no DOMContentLoaded, antes do router

**Definição de Pronto:**
- [ ] Seed de 5 fornecedores criado
- [ ] Executado apenas uma vez por sessão
- [ ] Dados variados e realistas

---

### TASK-35 - Testes Cross-browser e Polimento Final
- **Épico:** EPIC 7 - Quality
- **Dependências:** Todas tasks
- **Responsável:** Desenvolvedor Pleno/Sênior
- **Esforço estimado:** M

**História de Usuário:**
Como usuário, quero que o sistema funcione consistentemente em diferentes navegadores.

**Critérios de Aceite:**
1. Testar TODO fluxo CRUD em: Chrome (última), Firefox (última), Safari (última), Edge (última)
2. Testar mobile: Chrome Android, Safari iOS (375px e 414px)
3. Verificar compatibilidade: CSS Grid/Flexbox, sessionStorage, ES6+, CSS Custom Properties
4. Nenhum polyfill externo adicionado
5. Performance: 1000 registros → listagem < 500ms, busca < 200ms, ordenação < 300ms
6. ZERO warnings/errors no console em todos navegadores
7. Remover todos `console.log`, `debugger`, código comentado (+3 linhas)
8. Formatação: indentação 2 espaços, aspas simples JS, aspas duplas HTML, sem trailing whitespace

**Definição de Pronto:**
- [ ] Testado em Chrome, Firefox, Safari, Edge
- [ ] Testado mobile
- [ ] Zero console errors
- [ ] Código limpo e formatado
- [ ] Performance validada com 1000 registros
