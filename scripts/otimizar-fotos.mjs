// Gera versões leves das fotos enviadas pelo painel (pasta fotos/) em public/fotos-web/.
// O Pierre pode subir a foto do jeito que sair do celular: aqui ela vira WebP de 1600 px e 600 px.
import fs from 'node:fs';
import path from 'node:path';
import sharp from 'sharp';
import { nomeWeb } from '../src/fotos-nome.js';

const ORIGEM = 'fotos';
const DESTINO = 'public/fotos-web';
fs.mkdirSync(DESTINO, { recursive: true });

const lista = JSON.parse(fs.readFileSync('content/fotos.json', 'utf8'));
const faltando = lista.filter((f) => !fs.existsSync(path.join(ORIGEM, path.basename(decodeURI(f.arquivo)))));
if (faltando.length) {
  console.error('Fotos citadas em content/fotos.json que não estão na pasta fotos/:');
  for (const f of faltando) console.error(' - ' + f.arquivo);
  process.exit(1);
}

let geradas = 0;
for (const arq of fs.readdirSync(ORIGEM)) {
  if (!/\.(jpe?g|png|webp)$/i.test(arq)) continue;
  const base = nomeWeb(arq);
  for (const [sufixo, largura, qualidade] of [['', 1600, 78], ['-p', 600, 72]]) {
    const saida = path.join(DESTINO, base + sufixo + '.webp');
    if (fs.existsSync(saida) && fs.statSync(saida).mtimeMs >= fs.statSync(path.join(ORIGEM, arq)).mtimeMs) continue;
    await sharp(path.join(ORIGEM, arq)).rotate().resize({ width: largura, withoutEnlargement: true }).webp({ quality: qualidade }).toFile(saida);
    geradas++;
  }
}
console.log(`fotos: ${lista.length} no site, ${geradas} versões geradas agora.`);
