import { useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useMarvelCharacterById } from '../../hooks/useMarvelCharacterById';
import { useMarvelCharacters } from '../../hooks/useMarvelCharacters';
import './CharacterDetail.css';
import CharacterModel from '../../components/characterModel';
// import CharacterModel1 from '../../components/characterModel1';
// import CharacterModel2 from '../../components/characterModel2';
// import CharacterModel3 from '../../components/characterModel3';
// import CharacterModel4 from '../../components/characterModel4';
// import CharacterModel5 from '../../components/characterModel5';
// import CharacterModel6 from '../../components/characterModel6';
// import CharacterModel7 from '../../components/characterModel7';
// import CharacterModel8 from '../../components/characterModel8';
// import CharacterModel9 from '../../components/characterModel9';
// import CharacterModel10 from '../../components/characterModel10';
// import CharacterModel11 from '../../components/characterModel11';
// import CharacterModel12 from '../../components/characterModel12';
// import CharacterModel13 from '../../components/characterModel13';


// const MODEL_MAP = {
//   1: CharacterModel1,   2: CharacterModel2,   3: CharacterModel3,
//   4: CharacterModel4,   5: CharacterModel5,   6: CharacterModel6,
//   7: CharacterModel7,   8: CharacterModel8,   9: CharacterModel9,
//   10: CharacterModel10, 11: CharacterModel11, 12: CharacterModel12,
//   13: CharacterModel13,
// };

function SimilarCard({ character, onClick }) {
  const img = character.imageUrls?.[0] ?? character.thumbnail?.path ?? '';
  return (
    <div className="similar-card" onClick={() => onClick(character.id)}>
      <div className="similar-card-img-wrap">
        <img src={img} alt={character.name} />
        <div className="similar-card-overlay" />
      </div>
      <div className="similar-card-info">
        <p className="similar-card-name">{character.name}</p>
      </div>
      <div className="similar-card-line" />
    </div>
  );
}

export default function CharacterDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { character, loading } = useMarvelCharacterById(id);
  const { characters } = useMarvelCharacters();
  const [modelLoaded, setModelLoaded] = useState(false);

const similar = characters
  .filter((c) => c.id !== Number(id) && c.category === character?.category)
  .sort((a, b) => a.name.localeCompare(b.name))
  .slice(0, 4);


  const handleSimilarClick = (newId) => {
    setModelLoaded(false);
    navigate(`/character/${newId}`);
  };

  if (loading) {
    return (
      <div className="cd-loader">
        <div className="cd-loader-logo">MARVEL</div>
        <div className="cd-loader-bar"><div className="cd-loader-fill" /></div>
        <p className="cd-loader-text">Cargando personaje...</p>
      </div>
    );
  }

  if (!character) {
    return (
      <div className="cd-loader">
        <p className="cd-loader-text">Personaje no encontrado</p>
        <button className="cd-back-btn" onClick={() => navigate('/dashboard')}>
          ← Volver
        </button>
      </div>
    );
  }

  const img = `${character.thumbnail.path}/portrait_uncanny.${character.thumbnail.extension}`;
  // const CharacterModel = MODEL_MAP[Number(id)];

  return (
    <div className="cd-root">

      <header className="cd-navbar">
        <div className="cd-navbar-inner">
          <span className="cd-logo">MARVEL</span>
          <button className="cd-back-btn" onClick={() => navigate('/dashboard')}>
            ← Volver al portal
          </button>
        </div>
      </header>

      <section className="cd-hero">
        <div
          className="cd-hero-bg"
          style={{ backgroundImage: `url(${img})` }}
        />
        <div className="cd-hero-overlay" />
        <div className="cd-hero-grid" />

        <div className="cd-hero-inner">
          <div className="cd-hero-text">
            <p className="cd-eyebrow">Universo Marvel</p>
            <h1 className="cd-hero-name">{character.name}</h1>
            {character.comics?.available > 0 && (
              <div className="cd-badge">
                <span className="cd-badge-num">{character.comics.available}</span>
                <span className="cd-badge-lbl">apariciones en cómics</span>
              </div>
            )}

            <div className="cd-divider" />

            <p className="cd-description">
              {character.description
                ? character.description
                : 'Este personaje no tiene descripción disponible en la base de datos de Marvel.'}
            </p>
            {character.series?.available > 0 && (
              <div className="cd-meta">
                <span className="cd-meta-label">Series</span>
                <span className="cd-meta-value">{character.series.available}</span>
              </div>
            )}
            {character.stories?.available > 0 && (
              <div className="cd-meta">
                <span className="cd-meta-label">Historias</span>
                <span className="cd-meta-value">{character.stories.available}</span>
              </div>
            )}
          </div>

          <div className="cd-hero-model">
            {!modelLoaded && (
              <div className="cd-model-loader">
                <div className="cd-loader-bar" style={{ width: '160px' }}>
                  <div className="cd-loader-fill" />
                </div>
              </div>
            )}
            <div style={{
              opacity: modelLoaded ? 1 : 0,
              transition: 'opacity 0.6s ease',
              width: '100%',
              height: '100%',
            }}>
              <CharacterModel
                characterId={id}
                onLoad={() => setModelLoaded(true)}
              />
              {/* {CharacterModel && <CharacterModel onLoad={() => setModelLoaded(true)} />} */}
            </div>
          </div>

        </div>
      </section>

      {similar.length > 0 && (
        <section className="cd-similar">
          <div className="cd-similar-header">
            <p className="cd-eyebrow">Descubre más</p>
            <h2 className="cd-similar-title">
              PERSONAJES <span className="cd-red">SIMILARES</span>
            </h2>
            <div className="cd-similar-line" />
          </div>
          <div className="cd-similar-grid">
            {similar.map((c) => (
              <SimilarCard
                key={c.id}
                character={c}
                onClick={handleSimilarClick}
              />
            ))}
          </div>
        </section>
      )}
      <footer className="cd-footer">
        <span className="cd-logo" style={{ fontSize: '1.6rem' }}>MARVEL</span>
        <p>© {new Date().getFullYear()} — Datos ficticios con fines educativos</p>
      </footer>

    </div>
  );
}