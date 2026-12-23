# Atlas de Anatomia Veterinária

Site educacional desenvolvido como projeto de Iniciação Científica (iniciado em 01/01/2026) com o objetivo de facilitar e apoiar o estudo extraclasse de Anatomia em Medicina Veterinária, reunindo conteúdo teórico, imagens anatômicas e quizzes interativos de forma clara, visual e responsiva.

## 📚 Páginas e Conteúdos

- **`index.html` (Início / Sobre nós)** — Apresentação do projeto, da equipe e menu rápido **Explorar o conteúdo** para acessar diretamente os módulos de estudo.
- **`artrologia.html` (Artrologia)** — Classificação das junturas, articulações fibrosas (sindesmoses, suturas e gonfoses) e cartilagíneas (sincondroses e sínfises), galeria interativa com carrossel e ampliação de imagem em modal, além de quiz de revisão.
- **`art_sinoviais.html` (Articulações Sinoviais)** — Módulo dedicado às articulações sinoviais, acompanhado de quiz interativo (`script_quiz_art_s.js`).
- **`art_pelvicos.html` (Articulações dos Membros Pélvicos)** — Módulo dedicado às articulações dos membros pélvicos com ilustrações anatômicas.

## ✨ Recursos e Novidades

- **Cabeçalho animado e navegação unificada** (`script_header.js`) com menu suspenso e botões de avançar/voltar entre seções.
- **Menu "Explorar o conteúdo"** na página inicial usando `<dialog>` nativo, com fechamento por botão, tecla `Esc` ou clique fora.
- **Galeria interativa em Artrologia** (`script_artrologia_slider.js`) com rolagem horizontal por `scroll-snap`, setas, indicadores e pré-visualização da imagem seguinte no celular e no desktop.
- **Visualização ampliada (Lightbox)** sobre a própria página (sem abrir nova aba/janela), com navegação entre as 3 imagens por botão ou setas do teclado e suporte a `prefers-reduced-motion`.
- **Layout responsivo** adaptado para desktop e dispositivos móveis, com suporte a modo escuro na página inicial.
- **Quizzes interativos** para fixação do conteúdo nas páginas de Artrologia e Articulações Sinoviais.

## 🗂️ Estrutura do Projeto

```text
├── index.html                  # Página inicial / Sobre nós
├── artrologia.html             # Conteúdo de Artrologia + galeria + quiz
├── art_sinoviais.html          # Conteúdo de Articulações Sinoviais + quiz
├── art_pelvicos.html           # Conteúdo de Articulações dos Membros Pélvicos
├── style.css                   # Estilos da página inicial e menu Explorar
├── style_artrologia.css        # Estilos de Artrologia, carrossel e lightbox
├── style_art_sinoviais.css     # Estilos de Articulações Sinoviais
├── style_art_pelvicos.css      # Estilos de Articulações dos Membros Pélvicos
├── script_header.js            # Cabeçalho, menu de navegação e efeitos
├── script_sobre.js             # Animação de entrada e modal Explorar conteúdo
├── script_artrologia_slider.js # Carrossel e lightbox da página de Artrologia
├── script_quiz_artrologia.js   # Quiz da página de Artrologia
├── script_quiz_art_s.js        # Quiz da página de Articulações Sinoviais
└── assets/                     # Imagens anatômicas, ícones e fotos da equipe
```

## 🛠️ Tecnologias Utilizadas

- HTML5 semântico (incluindo `<dialog>` nativo)
- CSS3 (Flexbox, Grid, Scroll Snap, variáveis CSS, media queries e animações)
- JavaScript (ES6+) sem necessidade de build ou dependências externas obrigatórias

## 🚀 Como Executar

### Acessar Online
O site está disponível em: [https://atlasanatomia.vercel.app/](https://atlasanatomia.vercel.app/)

## 👥 Equipe

- **Emilly Giovana Alves Siqueira** — Aluna e desenvolvedora (Direção de Conteúdo) · [@emilly.a.siqueira](https://www.instagram.com/emilly.a.siqueira/)
- **Prof. Dr. Marcos Vinicius Mendes Silva** — Orientador · [@marcaosilvamg](https://www.instagram.com/marcaosilvamg/)
- **Pedro Giúdice** — Web Designer · [@_pehgm_](https://www.instagram.com/_pehgm_/)
