import { nomeWeb } from './fotos-nome.js';

export type Data = { data: string; evento: string; cidade: string; link?: string };
export type Foto = { arquivo: string; evento?: string; credito?: string; descricao?: string };

/** Hoje no fuso de São Paulo, como AAAA-MM-DD. */
export function hojeSP(agora = new Date()): string {
  return new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Sao_Paulo' }).format(agora);
}

/** Aceita AAAA-MM-DD (o painel grava assim) ou dd/mm/aaaa. */
export function normalizarData(d: string): string | null {
  const iso = /^(\d{4})-(\d{2})-(\d{2})/.exec(d);
  if (iso) return `${iso[1]}-${iso[2]}-${iso[3]}`;
  const br = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(d.trim());
  if (br) return `${br[3]}-${br[2]}-${br[1]}`;
  return null;
}

/** Só datas de hoje em diante, em ordem. As que passaram saem sozinhas. */
export function proximasDatas(agenda: Data[], hoje = hojeSP()): (Data & { iso: string })[] {
  return agenda
    .map((d) => ({ ...d, iso: normalizarData(d.data) ?? '' }))
    .filter((d) => d.iso && d.iso >= hoje && d.evento?.trim())
    .sort((a, b) => a.iso.localeCompare(b.iso));
}

const MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];
export function dataCurta(iso: string): { dia: string; mes: string } {
  const [, m, d] = iso.split('-');
  return { dia: d, mes: MESES[Number(m) - 1] };
}

export function linkWhatsApp(numero: string, mensagem: string): string {
  const n = numero.replace(/\D/g, '');
  return `https://wa.me/${n}?text=${encodeURIComponent(mensagem)}`;
}

export function idYouTube(url: string): string | null {
  const m = /(?:youtu\.be\/|v=|shorts\/|embed\/)([\w-]{11})/.exec(url);
  return m ? m[1] : null;
}

export function embedSpotify(url: string): string | null {
  const m = /open\.spotify\.com\/(?:intl-[a-z]+\/)?(artist|album|track|playlist)\/(\w+)/.exec(url);
  return m ? `https://open.spotify.com/embed/${m[1]}/${m[2]}` : null;
}

export function fotoWeb(arquivo: string, pequena = false): string {
  return `/fotos-web/${nomeWeb(decodeURI(arquivo))}${pequena ? '-p' : ''}.webp`;
}
