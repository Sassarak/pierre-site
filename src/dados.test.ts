import { describe, expect, it } from 'vitest';
import { embedSpotify, idYouTube, linkWhatsApp, normalizarData, proximasDatas } from './dados';
import agenda from '../content/agenda.json';
import fotos from '../content/fotos.json';
import site from '../content/site.json';

describe('agenda', () => {
  const lista = [
    { data: '2026-12-01', evento: 'Passou', cidade: 'RP' },
    { data: '2026-12-20', evento: 'B', cidade: 'RP' },
    { data: '15/12/2026', evento: 'A', cidade: 'Franca' },
  ];
  it('esconde datas passadas e ordena', () => {
    expect(proximasDatas(lista, '2026-12-10').map((d) => d.evento)).toEqual(['A', 'B']);
  });
  it('mostra a data de hoje', () => {
    expect(proximasDatas(lista, '2026-12-20').map((d) => d.evento)).toEqual(['B']);
  });
  it('lê os dois formatos', () => {
    expect(normalizarData('05/01/2027')).toBe('2027-01-05');
    expect(normalizarData('2027-01-05')).toBe('2027-01-05');
    expect(normalizarData('amanhã')).toBeNull();
  });
  it('toda data do arquivo é válida e tem evento e cidade', () => {
    for (const d of agenda) {
      expect(normalizarData(d.data), d.data).not.toBeNull();
      expect(d.evento.trim()).not.toBe('');
      expect(d.cidade.trim()).not.toBe('');
    }
  });
});

describe('links', () => {
  it('WhatsApp só com números', () => {
    expect(linkWhatsApp('+55 (16) 99999-0000', 'Oi')).toBe('https://wa.me/5516999990000?text=Oi');
  });
  it('YouTube e Spotify', () => {
    expect(idYouTube('https://youtu.be/dQw4w9WgXcQ')).toBe('dQw4w9WgXcQ');
    expect(idYouTube('https://www.youtube.com/watch?v=dQw4w9WgXcQ&t=3')).toBe('dQw4w9WgXcQ');
    expect(embedSpotify('https://open.spotify.com/intl-pt/artist/abc123?si=x')).toBe('https://open.spotify.com/embed/artist/abc123');
  });
});

describe('conteúdo', () => {
  it('toda foto tem descrição para leitor de tela', () => {
    for (const f of fotos) expect(f.descricao.trim(), f.arquivo).not.toBe('');
  });
  it('todo vídeo é um link de vídeo do YouTube (não de canal)', () => {
    for (const v of site.videos_youtube) expect(idYouTube(v), v).not.toBeNull();
  });
  it('nome preenchido', () => {
    expect(site.nome.trim()).not.toBe('');
  });
});
