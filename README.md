# 🐾 Atlas de Anatomia Veterinária

Site educacional desenvolvido como projeto de **Iniciação Científica** (iniciado em 01/01/2026) com a finalidade de apoiar e facilitar o estudo extraclasse de Medicina Veterinária, reunindo conteúdo teórico, ilustrações anatômicas ampliáveis, cartões interativos e quizzes de revisão de forma clara, visual e responsiva — agora também com **aplicativo para Android**.

🌐 **Acesse o site:** [https://atlasanatomia.vercel.app/](https://atlasanatomia.vercel.app/)  
📱 **Baixe o app Android:** [GitHub Releases — AppAtlasAnatomia](https://github.com/pehgm/atlas_anatomia/releases/tag/AppAtlasAnatomia)

---

## ✨ Funcionalidades

- **Cabeçalho animado e navegação unificada** (`script_header.js`) com menu suspenso e botões de avançar/voltar entre as seções do atlas.
- **Página Inicial / Sobre nós** (`index.html`) com apresentação do projeto, cartão de informações gerais (data de início, finalidade e equipe) e perfis dos integrantes com links de contato.
- **Menu rápido "Explorar o conteúdo"** na página inicial via `<dialog>` nativo, permitindo escolher diretamente entre *Artrologia*, *Articulações Sinoviais* e *Articulações dos Membros Pélvicos* (fechamento por botão, tecla `Esc` ou clique fora).
- **Seção do App Android** com mockup visual em HTML/SVG, destaques do aplicativo e botão direto para download do `.APK` oficial via GitHub Releases.
- **Galeria com carrossel interativo em Artrologia** (`script_artrologia_slider.js`) com rolagem horizontal (`scroll-snap`), setas, marcadores ativos, pré-visualização das imagens vizinhas e anúncios para leitores de tela.
- **Visualização ampliada de imagens (Lightbox) na mesma página** em **todas** as páginas de conteúdo (`artrologia.html`, `art_sinoviais.html` e `art_pelvicos.html`), sem abrir novas abas/janelas, com fundo desfocado, legendas, navegação por setas/teclado quando há múltiplas imagens, light-dismiss e contenção de rolagem.
- **Cartões interativos "Você Sabia?"** (`cartao_flash.js`) na página de *Articulações dos Membros Pélvicos* com efeito de virar (flip 3D) para revelar curiosidades clínicas.
- **Quizzes de revisão** nas páginas de *Artrologia* (`script_quiz_artrologia.js`) e *Articulações Sinoviais* (`script_quiz_art_s.js`).
- **Design responsivo e acessível** adaptado para desktop e celular, com suporte a **modo escuro** na página inicial e respeito à preferência `prefers-reduced-motion`.

---

## 🆕 Novidades Recentes

- 📱 **Lançamento do App Android** — Nova seção de divulgação na página inicial com botão de download oficial via [GitHub Releases](https://github.com/pehgm/atlas_anatomia/releases/tag/AppAtlasAnatomia).
- 🔎 **Menu "Explorar o conteúdo"** — Agora o botão na página inicial abre um menu modal para escolher o assunto desejado usando as opções do cabeçalho.
- 🖼️ **Carrossel e Lightbox em Artrologia** — As três imagens de articulações fibrosas (*Sutura Plana*, *Sutura Serreada* e *Gonfose*) agora aparecem em rolagem horizontal com pré-visualização lateral no mobile e ampliação sobre a própria página.
- 🔍 **Lightbox em Sinoviais e Pélvicos** — Imagens de *Articulações Sinoviais* e *Articulações dos Membros Pélvicos* deixaram de abrir em links externos e passaram a abrir em modal ampliado na mesma página (`script_lightbox.js`).
- 📱 **Ajustes de layout e mobile na página inicial** — Novo resumo de finalidade justificado, melhor alinhamento da seção *Sobre nós* e remoção da rolagem horizontal indesejada no celular.

---

## 📚 Páginas e Conteúdos

| Página | Descrição |
| --- | --- |
| `index.html` | Apresentação do projeto, equipe, seção do App Android e menu *Explorar o conteúdo*. |
| `artrologia.html` | Classificação das junturas, articulações fibrosas e cartilagíneas, carrossel com lightbox e quiz. |
| `art_sinoviais.html` | Elementos das articulações sinoviais, imagem ampliável em modal e quiz. |
| `art_pelvicos.html` | Articulações coxofemoral e do joelho, cartões *Você Sabia?* e 3 imagens ampliáveis em modal. |

---

## 🗂️ Estrutura do Projeto

```text
├── index.html                  # Página inicial / Sobre nós + seção do App
├── artrologia.html             # Artrologia + carrossel + lightbox + quiz
├── art_sinoviais.html          # Articulações Sinoviais + lightbox + quiz
├── art_pelvicos.html           # Articulações dos Membros Pélvicos + flashcards + lightbox
├── style.css                   # Estilos da página inicial, menu Explorar e seção do App
├── style_artrologia.css        # Estilos de Artrologia, carrossel e lightbox
├── style_art_sinoviais.css     # Estilos de Articulações Sinoviais e lightbox
├── style_art_pelvicos.css      # Estilos de Articulações dos Membros Pélvicos e lightbox
├── script_header.js            # Cabeçalho, menu de navegação e efeitos visuais
├── script_sobre.js             # Animações de entrada e modal Explorar conteúdo
├── script_artrologia_slider.js # Carrossel e lightbox da página de Artrologia
├── script_lightbox.js          # Lightbox compartilhado (Sinoviais e Pélvicos)
├── cartao_flash.js             # Cartões interativos "Você Sabia?"
├── script_quiz_artrologia.js   # Quiz da página de Artrologia
├── script_quiz_art_s.js        # Quiz da página de Articulações Sinoviais
└── assets/                     # Imagens anatômicas, ícones e fotos da equipe
```

---

## 🛠️ Tecnologias Utilizadas

- **HTML5 semântico** (incluindo `<dialog>` nativo e atributos ARIA)
- **CSS3** (Flexbox, Grid, Scroll Snap, variáveis CSS, modo escuro, media queries e animações)
- **JavaScript (ES6+)** puro, sem etapa de build obrigatória

---

## 🚀 Como Executar

### Acessar Online
O site está disponível em: [https://atlasanatomia.vercel.app/](https://atlasanatomia.vercel.app/)

### Aplicativo Android
Baixe a versão `.APK` oficial em: [https://github.com/pehgm/atlas_anatomia/releases/tag/AppAtlasAnatomia](https://github.com/pehgm/atlas_anatomia/releases/tag/AppAtlasAnatomia)

### Executar Localmente
1. Clone este repositório:
   ```bash
   git clone https://github.com/pehgm/atlas_anatomia.git
   ```
2. Abra o arquivo `index.html` no navegador ou utilize uma extensão de servidor local (como o **Live Server** no VS Code).

---

## 👥 Equipe

- **Emilly Giovana Alves Siqueira** — Aluna e desenvolvedora (Direção de Conteúdo) · [@emilly.a.siqueira](https://www.instagram.com/emilly.a.siqueira/)
- **Prof. Dr. Marcos Vinicius Mendes Silva** — Orientador · [@marcaosilvamg](https://www.instagram.com/marcaosilvamg/)
- **Pedro Giúdice** — Web Designer · [@_pehgm_](https://www.instagram.com/_pehgm_/)
