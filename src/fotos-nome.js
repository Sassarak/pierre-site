// Nome do arquivo leve a partir do nome enviado (usado pelo script e pela página).
export function nomeWeb(arquivo) {
  const base = arquivo.split('/').pop().replace(/\.[^.]+$/, '');
  return base
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-')
    .toLowerCase();
}
