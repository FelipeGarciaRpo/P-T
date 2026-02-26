import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import './Landing.css';
import SpiderModel from "../../components/spiderman/spiderman"
import { useMarvelCharacters } from '../../hooks/useMarvelCharacters';


function useScrollReveal(deps = []) {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        if (e.isIntersecting) { e.target.classList.add('revealed'); io.unobserve(e.target); }
      }),
      { threshold: 0.15 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, deps)
}

function Counter({ end, label, suffix = '' }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const started = useRef(false);

  useEffect(() => {
    const io = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true;
        let start = 0;
        const step = end / 60;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 16);
      }
    }, { threshold: 0.5 });
    if (ref.current) io.observe(ref.current);
    return () => io.disconnect();
  }, [end]);

  return (
    <div className="counter-item" ref={ref}>
      <span className="counter-num">{count.toLocaleString()}{suffix}</span>
      <span className="counter-lbl">{label}</span>
    </div>
  );
}

function CharCard({ name, role, img, delay }) {
  return (
    <div className="char-card reveal" style={{ '--delay': `${delay}ms` }}>
      <div className="char-card-img-wrap">
        <img src={img} alt={name} className="char-card-img" />
        <div className="char-card-shimmer" />
      </div>
      <div className="char-card-info">
        <p className="char-card-role">{role}</p>
        <h3 className="char-card-name">{name}</h3>
      </div>
      <div className="char-card-red-line" />
    </div>
  );
}

export default function Landing() {
  const navigate = useNavigate();
  const [spiderLoaded, setSpiderLoaded] = useState(false);
  const { characters } = useMarvelCharacters(); 
  useScrollReveal([characters]);

  const featuredChars = characters.filter((c) => c.category === 'hero');
  console.log(featuredChars, "personajes")

  return (
    <div className="landing-root">
      <nav className="land-nav">
        <div className="land-nav-inner">
          <span className="land-nav-logo">MARVEL</span>
          <div className="land-nav-links">
            <a href="#heroes">Héroes</a>
            <a href="#universe">Universo</a>
            <a href="#stats">Stats</a>
          </div>
          <button className="land-nav-cta" onClick={() => navigate('/login')}>
            Acceder al Portal
          </button>
        </div>
      </nav>

      <section className="land-hero">
        <div className="land-hero-bg">
          <div className="land-hero-noise" />
          <div className="land-hero-grid" />
          {[...Array(20)].map((_, i) => (
            <div key={i} className="land-hero-spark" style={{ '--si': i }} />
          ))}
        </div>

        <div className="land-hero-content">
          <div className="land-hero-text">
            <p className="land-eyebrow">Universo Marvel — Portal Oficial</p>
            <h1 className="land-hero-title">
              <span className="land-title-line">CONOCE</span>
              <span className="land-title-line land-title-red">EL UNIVERSO</span>
              <span className="land-title-line">MARVEL</span>
            </h1>
            <p className="land-hero-sub">
              Explora héroes y villanos. Descubre sus historias,
              poderes y cómics en nuestra base de datos completa.
            </p>
            <div className="land-hero-actions">
              <button className="land-btn-primary" onClick={() => navigate('/login')}>
                Explorar Personajes
                <span className="land-btn-arrow">→</span>
              </button>
              <button className="land-btn-ghost" onClick={() => document.getElementById('heroes')?.scrollIntoView({ behavior: 'smooth' })}>
                Ver Héroes
              </button>
            </div>
          </div>

        {!spiderLoaded && (
          <div className="spider3d-wrap" style={{
            display: 'flex', alignItems: 'center', justifyContent: 'center'
          }}>
            <div style={{ width: '200px', height: '3px', background: '#222', borderRadius: '2px', overflow: 'hidden' }}>
              <div style={{ height: '100%', background: '#e23636', animation: 'cd-fill 1.6s ease-in-out infinite' }} />
            </div>
          </div>
        )}
        <div style={{
          opacity: spiderLoaded ? 1 : 0,
          transition: 'opacity 0.6s ease',
        }}>
          <SpiderModel onLoad={() => setSpiderLoaded(true)} />
        </div>
        </div>

        <div className="land-scroll-hint">
          <div className="land-scroll-dot" />
        </div>
      </section>
      <div className="land-banner" aria-hidden="true">
        {['HÉROES', 'VILLANOS', 'PODERES', 'CÓMICS', 'SERIES', 'UNIVERSO',
          'HÉROES', 'VILLANOS', 'PODERES', 'CÓMICS', 'SERIES', 'UNIVERSO'].map((w, i) => (
          <span key={i} className="land-banner-word">
            {w} <span className="land-banner-sep">✦</span>
          </span>
        ))}
      </div>

      <section className="land-chars" id="heroes">
        <div className="land-section-header reveal">
          <p className="land-section-eyebrow">Los más poderosos</p>
          <h2 className="land-section-title">HÉROES <span className="red">DESTACADOS</span></h2>
          <div className="land-section-line" />
        </div>
        <div className="land-chars-grid">
          {featuredChars.map((c, i) => (
            <CharCard key={c.name} {...c} delay={i * 80} img={c.thumbnail?.path ?? "https://i.annihil.us/u/prod/marvel/i/mg/3/50/526548a343e4b.jpg"}/>
          ))}
        </div>
        <div className="land-chars-cta reveal">
          <button className="land-btn-primary" onClick={() => navigate('/login')}>
            Ver todos los personajes
            <span className="land-btn-arrow">→</span>
          </button>
        </div>
      </section>

      <section className="land-universe" id="universe">
        <div className="land-universe-bg" />
        <div className="land-universe-inner">
          <div className="land-universe-text reveal">
            <p className="land-section-eyebrow">Todo en un solo lugar</p>
            <h2 className="land-section-title">
              CONOCE EL<br /><span className="red">UNIVERSO</span>
            </h2>
            <p className="land-universe-desc">
              Desde los Vengadores hasta los X-Men, pasando por los Guardianes
              de la Galaxia. Nuestra base de datos reúne cada héroe, villano
              y anti-héroe del universo Marvel con sus historias, poderes y
              apariciones en cómics.
            </p>
            <div className="land-universe-features">
              {[['⚡','Poderes detallados'],['📚','Cómics y series'],['🎯','Búsqueda avanzada'],['🔐','Portal exclusivo']].map(([icon, text]) => (
                <div key={text} className="land-feature">
                  <span className="land-feature-icon">{icon}</span>
                  <span>{text}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="land-universe-visual reveal">
            <div className="land-comic-stack">
              {[
                'https://i.annihil.us/u/prod/marvel/i/mg/6/40/5274137e3e2cd.jpg',
                'https://i.annihil.us/u/prod/marvel/i/mg/d/90/526547f509313.jpg',
              ].map((src, i) => (
                <div key={i} className="land-comic-card" style={{ '--ci': i }}>
                  <img src={src} alt="" />
                  <div className="land-comic-gloss" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>
      <section className="wk-section" id="stats">
        <div
          className="wk-bg"
          style={{ backgroundImage: 'url(https://images.unsplash.com/photo-1612036782180-6f0b6cd846fe?q=80&w=2070&auto=format&fit=crop)' }}
        />
        <div className="wk-overlay" />

        <div className="wk-inner">
          <div className="wk-text reveal">
            <p className="land-section-eyebrow">Portal Marvel</p>
            <h2 className="wk-title">
              WE KNOW<br />
              <span className="wk-title-red">COMICS</span>
            </h2>
            <p className="wk-desc">
              Exploramos cada rincón del universo Marvel para traerte la información
              más completa sobre tus héroes y villanos favoritos. Desde la primera
              aparición hasta sus aventuras más épicas.
            </p>
            <button className="land-btn-primary" style={{ marginTop: '2rem' }} onClick={() => navigate('/login')}>
              Explorar ahora
              <span className="land-btn-arrow">→</span>
            </button>
          </div>

          <div className="wk-deco reveal">
            <div className="wk-deco-badge">
              <span className="wk-deco-num">80<sup>+</sup></span>
              <span className="wk-deco-lbl">AÑOS DE<br />HISTORIAS</span>
            </div>
            <div className="wk-deco-ring" />
            <div className="wk-deco-ring wk-deco-ring--2" />
          </div>
        </div>
      </section>

      <section className="land-cta-section">
        <div className="land-cta-bg" />
        <div className="land-cta-inner reveal">
          <p className="land-section-eyebrow">Únete hoy</p>
          <h2 className="land-cta-title">¿LISTO PARA EXPLORAR<br /><span className="red">EL UNIVERSO?</span></h2>
          <button className="land-btn-primary land-btn-xl" onClick={() => navigate('/login')}>
            Acceder al Portal de S.H.I.E.L.D.
            <span className="land-btn-arrow">→</span>
          </button>
        </div>
      </section>
      <footer className="land-footer">
        <div className="land-footer-inner">
          <span className="land-nav-logo" style={{ fontSize: '1.8rem' }}>MARVEL</span>
          <p className="land-footer-sub">Portal de personajes • Prueba técnica</p>
          <p className="land-footer-copy">© {new Date().getFullYear()} — Datos ficticios con fines educativos</p>
        </div>
      </footer>
    </div>
  );
}