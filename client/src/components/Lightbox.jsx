import { useEffect } from 'react';

export default function Lightbox({ item, onClose }) {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [item, onClose]);

  if (!item) return null;

  return (
    <div
      id="gallery-lightbox"
      className="lightbox open"
      role="dialog"
      aria-modal="true"
      aria-label="Photo preview"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="lightbox-content">
        <button type="button" className="lightbox-close" aria-label="Close preview" onClick={onClose}>
          ×
        </button>
        <img
          src={item.src}
          alt={item.alt}
          className="lightbox-img"
          style={{ width: '100%', maxHeight: '70vh', objectFit: 'contain', background: '#FAF7F2' }}
        />
        <p className="lightbox-caption" style={{ padding: '16px 20px', margin: 0, fontWeight: 500 }}>
          {item.caption}
        </p>
      </div>
    </div>
  );
}
