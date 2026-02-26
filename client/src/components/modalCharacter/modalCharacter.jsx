import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BookOutlined, VideoCameraOutlined, ReadOutlined, ArrowRightOutlined,
} from '@ant-design/icons';
import './modalCharacter.css';

export default function ModalCharacter({ character, onClose }) {
  const navigate = useNavigate();
  const [visible, setVisible] = useState(false);

  useEffect(() => { requestAnimationFrame(() => setVisible(true)); }, []);

  useEffect(() => {
    document.body.style.overflow = 'hidden';
    return () => { document.body.style.overflow = ''; };
  }, []);

  const handleClose = () => {
    setVisible(false);
    setTimeout(onClose, 340);
  };

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') handleClose(); };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  const goToDetail = () => {
    handleClose();
    setTimeout(() => navigate(`/character/${character.id}`), 340);
  };

  if (!character) return null;
  const imgSrc = character.imageUrls?.[0] ?? character.thumbnail?.path ?? null;

  return (
    <div
      className={`cm-backdrop${visible ? ' cm-backdrop--in' : ''}`}
      onClick={handleClose}
    >
      <div
        className={`cm-panel${visible ? ' cm-panel--in' : ''}`}
        onClick={(e) => e.stopPropagation()}
      >
        <button className="cm-close" onClick={handleClose} aria-label="Cerrar">✕</button>
        <div className="cm-img-wrap">
          {imgSrc ? (
            <img src={imgSrc} alt={character.name} className="cm-img" />
          ) : (
            <div className="cm-img-fallback">
              <span>{character.name[0]}</span>
            </div>
          )}
          <div className="cm-img-overlay" />

          <div className="cm-hero-info">
            <p className="cm-eyebrow">Universo Marvel</p>
            <h2 className="cm-name">{character.name}</h2>
          </div>
        </div>

        <div className="cm-body">
          <p className="cm-desc">
            {character.description || 'Este personaje no cuenta con descripción en la base de datos de Marvel.'}
          </p>
          <div className="cm-stats">
            <div className="cm-stat">
              <BookOutlined className="cm-stat-icon" />
              <span className="cm-stat-num">{character.comics?.available ?? 0}</span>
              <span className="cm-stat-lbl">Cómics</span>
            </div>
            <div className="cm-stat">
              <ReadOutlined className="cm-stat-icon" />
              <span className="cm-stat-num">{character.series?.available ?? 0}</span>
              <span className="cm-stat-lbl">Series</span>
            </div>
            <div className="cm-stat">
              <VideoCameraOutlined className="cm-stat-icon" />
              <span className="cm-stat-num">{character.stories?.available ?? 0}</span>
              <span className="cm-stat-lbl">Historias</span>
            </div>
          </div>

          <button className="cm-detail-btn" onClick={goToDetail}>
            Ver página completa
            <ArrowRightOutlined className="cm-detail-arrow" />
          </button>

        </div>
      </div>
    </div>
  );
}