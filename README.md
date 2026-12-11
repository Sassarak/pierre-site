# Site do DJ Pierre o Bom

Página única para fechar datas: WhatsApp na primeira tela e no fim, onde já tocou, agenda, vídeo, Spotify e fotos.

## Como editar (sem código)
1. Entre em **https://app.pagescms.org** com a conta do GitHub e escolha este repositório.
2. **Agenda**: adicione data, evento e cidade. Datas que passaram somem sozinhas do site (fuso de São Paulo). Sem nenhuma data futura, a seção some.
3. **Fotos**: adicione uma foto (JPG/PNG/WebP, do jeito que sair do celular), o fotógrafo (com @ vira link do Instagram), a descrição e, se quiser, o evento. A **1ª da lista é a capa** da primeira tela. Arraste para mudar a ordem.
4. **Textos e links**: nome, frase, bio, WhatsApp, vídeos do YouTube (o 1º fica grande), Spotify, onde já tocou e redes.
5. Salvou = publicou (a Vercel atualiza o site em ~1 minuto).

Campo vazio = a seção não aparece (nada de "em breve").

## Para quem mexe no código
- `npm install`, `npm run dev`, `npm test`, `npm run build`.
- Conteúdo em `content/*.json`; fotos enviadas em `fotos/` (originais). O build gera as versões leves em `public/fotos-web/` (WebP 1600 e 600 px), fora do git.
- Cor de destaque: só `--cor-acento` em `src/estilo.css` (rosa claro #ffb3d1).
