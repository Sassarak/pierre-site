import { useEffect, useRef, useState, type Ref } from 'react';
import site from '../content/site.json';
import agendaJson from '../content/agenda.json';
import fotosJson from '../content/fotos.json';
import { dataCurta, embedSpotify, fotoWeb, idYouTube, linkWhatsApp, proximasDatas, type Data, type Foto } from './dados';

const fotos = fotosJson as Foto[];
const datas = proximasDatas(agendaJson as Data[]);
const temWhats = site.whatsapp.replace(/\D/g, '').length >= 12;
const linkContratar = temWhats ? linkWhatsApp(site.whatsapp, site.mensagem_whatsapp) : '#contato';
const externo = temWhats ? { target: '_blank', rel: 'noopener noreferrer' } : {};

const REDES: { chave: keyof typeof site.redes; rotulo: string }[] = [
  { chave: 'instagram', rotulo: 'Instagram' },
  { chave: 'spotify', rotulo: 'Spotify' },
  { chave: 'youtube', rotulo: 'YouTube' },
  { chave: 'soundcloud', rotulo: 'SoundCloud' },
];
const redes = REDES.filter((r) => site.redes[r.chave]);

function BotaoContratar({ classe = '', refLink }: { classe?: string; refLink?: Ref<HTMLAnchorElement> }) {
  return (
    <a ref={refLink} className={`botao botao--principal ${classe}`} href={linkContratar} {...externo}>
      Contratar no WhatsApp <span aria-hidden="true">↗</span>
    </a>
  );
}

function Credito({ foto }: { foto: Foto }) {
  const c = foto.credito?.trim();
  if (c?.startsWith('@')) {
    return (
      <span className="credito">
        foto:{' '}
        <a href={`https://www.instagram.com/${c.slice(1)}/`} target="_blank" rel="noopener noreferrer">
          {c}
        </a>
      </span>
    );
  }
  return <span className="credito">foto: {c || 'autor a identificar'}</span>;
}

function VideoDestaque({ id, numero }: { id: string; numero: number }) {
  const [tocar, setTocar] = useState(false);
  return (
    <div className="video">
      {tocar ? (
        <iframe
          src={`https://www.youtube-nocookie.com/embed/${id}?autoplay=1`}
          title={`Vídeo de show ${numero}`}
          allow="autoplay; encrypted-media; picture-in-picture"
          allowFullScreen
        />
      ) : (
        <button className="video__capa" onClick={() => setTocar(true)} aria-label={`Assistir o vídeo de show ${numero}`}>
          <img src={`https://i.ytimg.com/vi/${id}/hqdefault.jpg`} alt="" loading="lazy" />
          <span className="video__play" aria-hidden="true">▶</span>
        </button>
      )}
    </div>
  );
}

export default function App() {
  const capa = fotos[0];
  const videos = site.videos_youtube.map(idYouTube).filter((v): v is string => !!v);
  const spotify = embedSpotify(site.spotify_artista);
  // A barra fixa só aparece quando o botão da primeira tela sai de vista (sem dois botões iguais na tela).
  const botaoHero = useRef<HTMLAnchorElement>(null);
  const [heroVisivel, setHeroVisivel] = useState(true);
  useEffect(() => {
    const el = botaoHero.current;
    if (!el || !('IntersectionObserver' in window)) return setHeroVisivel(false);
    const obs = new IntersectionObserver(([e]) => setHeroVisivel(e.isIntersecting));
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  return (
    <>
      <header className="hero">
        {capa && (
          <div className="hero__foto">
            <img src={fotoWeb(capa.arquivo)} alt={capa.descricao || site.nome} fetchPriority="high" />
            <Credito foto={capa} />
          </div>
        )}
        <div className="hero__texto container">
          <p className="rotulo">DJ · {site.cidade}</p>
          <h1 className="hero__nome">
            <img src="/logo.webp" alt={site.nome} width={1200} height={427} />
          </h1>
          <p className="hero__chamada">{site.chamada}</p>
          <BotaoContratar refLink={botaoHero} />
        </div>
      </header>

      <main>
        {videos.length > 0 && (
          <section className="secao container" aria-labelledby="t-video">
            <h2 id="t-video" className="display">NA PISTA</h2>
            <div className="videos">
              {videos.map((id, i) => (
                <VideoDestaque key={id} id={id} numero={i + 1} />
              ))}
            </div>
          </section>
        )}

        {site.onde_ja_tocou.length > 0 && (
          <section className="secao container" aria-labelledby="t-tocou">
            <h2 id="t-tocou" className="display">ONDE JÁ TOQUEI</h2>
            <ul className="chips">
              {site.onde_ja_tocou.map((e) => (
                <li key={e}>{e}</li>
              ))}
            </ul>
          </section>
        )}

        {datas.length > 0 && (
          <section className="secao container" aria-labelledby="t-agenda">
            <h2 id="t-agenda" className="display">PRÓXIMAS DATAS</h2>
            <ol className="agenda">
              {datas.map((d) => {
                const { dia, mes } = dataCurta(d.iso);
                return (
                  <li key={d.iso + d.evento} className="agenda__item">
                    <span className="agenda__data display">
                      {dia} <small>{mes}</small>
                    </span>
                    <span className="agenda__info">
                      <strong>{d.evento}</strong>
                      <span>{d.cidade}</span>
                    </span>
                    {d.link && (
                      <a className="botao botao--contorno" href={d.link} target="_blank" rel="noopener noreferrer">
                        ingresso ↗
                      </a>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {(spotify || redes.length > 0) && (
          <section className="secao container" aria-labelledby="t-ouca">
            <h2 id="t-ouca" className="display">
              OUÇA <span className="destaque">AGORA.</span>
            </h2>
            {spotify && (
              <iframe className="spotify" src={spotify} title="Músicas no Spotify" loading="lazy" allow="encrypted-media" />
            )}
          </section>
        )}

        {fotos.length > 1 && (
          <section className="secao container" aria-labelledby="t-fotos">
            <h2 id="t-fotos" className="display">FOTOS</h2>
            <ul className="galeria">
              {fotos.slice(1).map((f) => (
                <li key={f.arquivo}>
                  <img src={fotoWeb(f.arquivo, true)} alt={f.descricao || site.nome} loading="lazy" />
                  <span className="galeria__legenda">
                    {f.evento?.trim() && <>{f.evento} · </>}
                    <Credito foto={f} />
                  </span>
                </li>
              ))}
            </ul>
          </section>
        )}

        <section id="contato" className="secao container contato" aria-labelledby="t-contato">
          <h2 id="t-contato" className="display">
            SUA FESTA, <span className="destaque">MEU SOM.</span>
          </h2>
          {site.bio.trim() && <p>{site.bio}</p>}
          {temWhats ? <BotaoContratar /> : <p className="aviso">Falta cadastrar o WhatsApp de contratação no painel.</p>}
        </section>
      </main>

      <footer className="rodape container">
        {redes.length > 0 && (
          <ul className="rodape__links">
            {redes.map((r) => (
              <li key={r.chave}>
                <a href={site.redes[r.chave]} target="_blank" rel="noopener noreferrer">
                  {r.rotulo} <span aria-hidden="true">↗</span>
                </a>
              </li>
            ))}
          </ul>
        )}
        <p className="rodape__assinatura">
          {site.nome} · {site.cidade}
        </p>
      </footer>

      <div className="barra" data-oculta={heroVisivel} aria-hidden={heroVisivel} inert={heroVisivel}>
        <BotaoContratar classe="barra__botao" />
      </div>
    </>
  );
}
