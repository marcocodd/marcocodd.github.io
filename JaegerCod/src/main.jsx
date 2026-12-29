import { StrictMode, useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { Button, Container, Col, Modal, Nav, Navbar, Row } from 'react-bootstrap';
import 'bootstrap/dist/css/bootstrap.min.css';
import './style.css';
import { copy, links, gamePublished } from './content.js';

const symbols = {
  globe: <><circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3 12h18"/></>,
  play: <path stroke="none" fill="currentColor" d="M5 3.6a1.6 1.6 0 0 1 2.4-1.4l14 8.4a1.6 1.6 0 0 1 0 2.8l-14 8.4A1.6 1.6 0 0 1 5 20.4z"/>,
  android: <><path d="m6 7-2-3m14 3 2-3"/><path fill="currentColor" stroke="none" fillRule="evenodd" d="M.6 18a11.4 11.4 0 0 1 22.8 0zM6 13a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0m9.6 0a1.2 1.2 0 1 0 2.4 0 1.2 1.2 0 1 0-2.4 0"/></>,
  game: <><path d="M7 5.2h10c2.6 0 3.6 2 4.1 4.5l1.5 7.3c.6 3.2-2.7 4.3-4.4 2.3L15.5 16h-7l-2.7 3.3c-1.7 2-5 1-4.4-2.3l1.5-7.3c.5-2.5 1.5-4.5 4.1-4.5Z"/><path d="M5.2 10.8h4.2m-2.1-2.1v4.2m8.1-1.2h.1m2.5-2.4h.1" strokeWidth="2"/></>,
  expand: <path d="M4 9V4h5m6 0h5v5M4 15v5h5m6 0h5v-5"/>,
  close: <path d="m5 5 14 14m0-14L5 19"/>,
  mail: <><rect x="2" y="5" width="20" height="14" rx="2.5"/><path d="m3 6 9 7 9-7"/></>,
  menu: <path d="M3 6h18M3 12h18M3 18h18"/>,
  store: <g fill="currentColor" stroke="none"><path d="M3 2.1 13 12 3 21.9ZM4.4 1.4l12.2 7-2.8 2.8ZM4.4 22.6l9.4-9.8 2.8 2.8ZM17.8 9.1l3.6 2.1c.7.4.7 1.2 0 1.6l-3.6 2.1L15 12Z"/></g>
};
function Icon({ name, size = 22 }) {
  return <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{symbols[name]}</svg>;
}

function BrandMark({ withTools = false }) {
  // Both views use the same 1600 × 900 artwork. The header shows only the first row.
  return <svg className="brand-mark" viewBox={withTools ? '496 350 640 224' : '496 336 640 128'}
    aria-hidden="true" focusable="false">
    <image href="./media/splash.webp" width="1600" height="900"/>
  </svg>;
}

function Brand({ label, onClick }) {
  return <a className="brand" onClick={onClick} href="#neon-gun-rush" aria-label={'JaegerCod · ' + label}>
    <BrandMark/>
  </a>;
}

function Header({ t, lang, switchTo }) {
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState('neon-gun-rush');
  const sections = [['neon-gun-rush', 'Neon Gun Rush'], ['easy-dough', 'Easy Dough'], ['contatti', t.contact]];
  useEffect(() => {
    const update = () => {
      const atEnd = document.documentElement.scrollHeight - window.scrollY - innerHeight < 4;
      const pizzaTop = document.getElementById('easy-dough').getBoundingClientRect().top;
      if (window.scrollY < 2) setActive('neon-gun-rush');
      else if (atEnd && location.hash === '#contatti') setActive('contatti');
      else setActive(pizzaTop < innerHeight * .45 || atEnd ? 'easy-dough' : 'neon-gun-rush');
    };
    const target = document.getElementById(location.hash.slice(1));
    if (target) target.scrollIntoView({ behavior: 'instant' });
    update();
    window.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    window.addEventListener('hashchange', update);
    return () => {
      window.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('hashchange', update);
    };
  }, []);
  return <Navbar expand="md" className="header" expanded={expanded} onToggle={setExpanded}
    aria-label={t.menu} onKeyDown={e => { if (e.key === 'Escape') setExpanded(false); }}>
    <Container fluid className="measure">
      <Brand label={t.top} onClick={() => setExpanded(false)}/>
      <Navbar.Collapse id="nav">
        <Nav className="nav-main">{sections.map(([key, name]) =>
          <Nav.Link href={'#' + key} key={key} active={active === key} aria-current={active === key ? 'location' : undefined}
            onClick={() => setExpanded(false)}>{name}</Nav.Link>)}
        </Nav>
      </Navbar.Collapse>
      <div className="language" role="group" aria-label={t.language}>
        <Icon name="globe" size={18}/>
        {['it','en'].map(code => <button key={code} type="button" lang={code} aria-label={code === 'it' ? 'Italiano' : 'English'}
          aria-pressed={lang === code} onClick={() => switchTo(code)}>{code.toUpperCase()}</button>)}
      </div>
      <Navbar.Toggle aria-controls="nav" aria-expanded={expanded} label={expanded ? t.close : t.menu}><Icon name={expanded ? 'close' : 'menu'}/></Navbar.Toggle>
    </Container>
  </Navbar>;
}

function Hero({ t, play }) {
  return <section className="hero" aria-labelledby="game-name">
    <img className="cover" src="./media/neon-gun-rush.webp" fetchPriority="high" alt="" width="1796" height="876"/>
    <h1 id="game-name" className="visually-hidden">Neon Gun Rush</h1>
    <div className="platform"><Icon name="android" size={23}/>{gamePublished ? t.live : t.soon}</div>
    <div className="hero-copy">
      <p>{t.intro}</p>
      <div className="hero-actions">
        <Button className="action yellow" onClick={play} aria-haspopup="dialog"><Icon name="play" size={18}/>{t.trailer}</Button>
        {gamePublished
          ? <Button className="action outline" href={links.game}><Icon name="store"/>{t.google}</Button>
          : <Button className="action outline" href="#gameplay"><Icon name="game"/>{t.explore}</Button>}
      </div>
    </div>
  </section>;
}

function Gallery({ lang, t, open }) {
  return <section id="gameplay" aria-labelledby="screens" className="gallery measure">
    <h2 id="screens" className="section-title"><span className="stripes" aria-hidden="true"/>{t.gallery}</h2>
    <div className="shots" role="group" aria-label={t.galleryLabel}>
      {t.shots.map(([key, name, , alt], index) =>
        <button type="button" className={'shot shot-' + key} key={key} aria-label={t.enlarge + ' · ' + name}
          aria-haspopup="dialog" onClick={() => open(index)}>
          <img src={'./media/' + key + '-' + lang + '.webp'} loading="lazy" alt={alt} />
          <span className="shot-name">{name}</span><span className="expand"><Icon name="expand" size={19}/></span>
        </button>)}
    </div>
  </section>;
}

function Viewer({ item, close, select, t, lang }) {
  const video = useRef(null);
  const isTrailer = item === 'trailer';
  const shot = t.shots[item];
  const move = delta => select((item + delta + t.shots.length) % t.shots.length);
  const exit = () => { video.current?.pause(); close(); };
  function navigate(event) {
    if (!shot) return;
    if (event.key === 'ArrowLeft') move(-1);
    if (event.key === 'ArrowRight') move(1);
  }
  return <Modal show={item !== null} centered onHide={exit} animation={false} aria-labelledby="viewer-label"
    onKeyDown={navigate} dialogClassName={isTrailer ? 'film' : 'screen'} className="viewer">
    <button className="dismiss" type="button" aria-label={t.close} onClick={exit}><Icon name="close"/></button>
    {isTrailer && <>
      <h2 id="viewer-label" className="visually-hidden">Neon Gun Rush · Trailer</h2>
      <video ref={video} controls autoPlay playsInline src={'./media/trailer-' + lang + '.mp4'} poster={'./media/poster-' + lang + '.jpg'}/>
    </>}
    {shot && <>
      <img className="full-shot" src={'./media/' + shot[0] + '-' + lang + '.webp'} alt={shot[3]} />
      <div className="caption">
        <div aria-live="polite">
          <h2 id="viewer-label">{shot[1]}</h2>
          <p>{shot[2]}</p>
        </div>
        <div className="paging">
          <Button variant="outline-light" onClick={() => move(-1)}>{t.prev}</Button>
          <span>{item + 1} / {t.shots.length}</span>
          <Button variant="outline-light" onClick={() => move(1)}>{t.next}</Button>
        </div>
      </div>
    </>}
  </Modal>;
}

function EasyDough({ t }) {
  const [chosen, choose] = useState(0);
  const [id, label, description] = t.recipes[chosen];
  return <section id="easy-dough" aria-labelledby="pizza-title" className="dough">
    <Container fluid className="measure">
      <Row className="align-items-center g-0">
        <Col md={7} className="recipe">
          <h2 id="pizza-title"><img width="74" height="74" alt="" loading="lazy" src="./media/icon-easy.webp"/>Easy Dough</h2>
          <p>{t.pizzaIntro}</p>
          <div className="options" role="group" aria-label={t.pizzaGroup}>
            {t.recipes.map(([key, name], i) => <Button variant="light" key={key} aria-pressed={chosen === i} onClick={() => choose(i)}>{name}</Button>)}
          </div>
          <p className="recipe-detail" aria-live="polite">{description}</p>
          <Button className="store" href={links.pizza}><Icon name="store" size={24}/>{t.google}</Button>
        </Col>
        <Col md={5} className="illustration">
          <img key={id} loading="lazy" src={'./media/pizza-' + id + '.webp'} width="1024" height="1024" alt={t.recipeAlt + ' · ' + label}/>
        </Col>
      </Row>
    </Container>
  </section>;
}

function Footer({ t, lang }) {
  return <footer id="contatti" className="measure">
    <div className="signature">
      <h2>{lang === 'it' ? 'Strumenti che uso' : 'Tools I use'}</h2>
      <a href="#neon-gun-rush" aria-label={'JaegerCod · ' + t.top} aria-describedby="tools">
        <BrandMark withTools/>
      </a>
      <span className="visually-hidden" id="tools">React, JavaScript, Java, Spring, PostgreSQL, Unity</span>
      <small>© {new Date().getFullYear()} JaegerCod</small>
    </div>
    <div><h2>{t.contact}</h2><p>{t.write}</p>
      <a className="email" href={'mailto:' + links.email}><Icon name="mail" size={18}/>{links.email}</a>
    </div>
    <div><h2>{t.privacy}</h2>
      <a href={links.gamePrivacy + (lang === 'en' ? 'en.html' : '')}>Neon Gun Rush</a>
      <a href={links.pizzaPrivacy}>Easy Dough</a>
    </div>
  </footer>;
}

function App() {
  const [lang, setLang] = useState(() => new URLSearchParams(location.search).get('lang') === 'en' ? 'en' : 'it');
  const [item, select] = useState(null);
  const t = copy[lang];
  function switchTo(code) {
    setLang(code);
    const url = new URL(location.href);
    if (code === 'en') url.searchParams.set('lang', code);
    else url.searchParams.delete('lang');
    if (/^https?:$/.test(location.protocol)) history.replaceState(null, '', url);
  }
  useEffect(() => {
    document.title = t.title;
    document.documentElement.lang = lang;
    const meta = document.querySelector('meta[name=description]');
    if (meta) meta.content = t.intro + ' ' + t.pizzaIntro;
  }, [lang, t]);
  return <>
    <a className="visually-hidden-focusable skip" href="#main">{t.skip}</a>
    <div id="neon-gun-rush">
      <Header t={t} lang={lang} switchTo={switchTo}/>
      <main id="main">
        <Hero t={t} play={() => select('trailer')}/>
        <Gallery t={t} lang={lang} open={select}/>
        <EasyDough t={t}/>
      </main>
      <Footer t={t} lang={lang}/>
    </div>
    <Viewer item={item} close={() => select(null)} select={select} t={t} lang={lang}/>
  </>;
}

createRoot(document.getElementById('root')).render(<StrictMode><App/></StrictMode>);
