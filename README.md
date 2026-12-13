# Espaço SST — SST na prática

Site público de estudo de Segurança e Saúde no Trabalho, de Érico Vinícius.
HTML/CSS/JS puro, sem build: é só publicar esta pasta no GitHub Pages
(repositório `zambria/espaco-sst` → https://zambria.github.io/espaco-sst/).

## Estrutura

- `index.html` — página única; a navegação usa rotas por hash (`#/nrs`, `#/quiz`…)
- `assets/style.css` — visual
- `assets/app.js` — roteador e telas
- `assets/data-nrs.js` — as 36 NRs resumidas
- `assets/data-siglas.js` — glossário de siglas
- `assets/data-quiz.js` — perguntas do quiz
- `assets/data-cenarios.js` — simulações
- `assets/data-podcast.js` — episódios do podcast
- `assets/data-posts.js` — posts (mais recente primeiro)
- `assets/data-aulao.js` — aulas do Aulão SST (gerado, não editar à mão)
- `audio/` — mp3 dos episódios · `img/posts/` — imagens dos posts

## Como adicionar um post novo (rotina diária)

1. Salve a imagem (se houver) em `img/posts/AAAA-MM-DD-assunto.jpg`
   (largura ~1200px, JPG).
2. Abra `assets/data-posts.js` e adicione um objeto **no topo** da lista
   `window.POSTS`, seguindo o modelo dos posts existentes:
   `slug` (sem espaços/acentos), `data`, `titulo`, `resumo`, `imagem`,
   `tags` e `corpo` (um item por parágrafo).
3. Commit e push. O post aparece na página inicial, em `#/posts` e em
   `#/post/<slug>` automaticamente.

## Como adicionar um episódio do podcast

1. Copie o mp3 para `audio/nrNN-seguranca-em-cinco-minutos.mp3`.
2. Em `assets/data-podcast.js`, acrescente um objeto em `episodios` com
   `nr`, `titulo`, `arquivo`, `duracao`, `data`, `topicos` e `perguntas`.
3. Commit e push. O episódio entra na página do podcast e na página da NR;
   a NR sai automaticamente da lista "em breve".

## Como adicionar/editar uma aula do Aulão

As aulas nascem em Markdown em `~/workspace/aulao-sst/aulas/<slug>.md`
(cabeçalho com slug/modulo/resumo/tempo/nrs + corpo em Markdown).
Depois de escrever ou editar, rode:

    python3 ~/workspace/aulao-sst/gerar-dados.py

Isso regenera `assets/data-aulao.js`. Commit e push: a aula aparece em
`#/aulao` e `#/aula/<slug>` automaticamente. Currículo e plano em
`~/workspace/aulao-sst/plano-aulao.md`.

## Aviso

Material de estudo. Não substitui o texto oficial das Normas
Regulamentadoras (Ministério do Trabalho e Emprego).
