'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';

interface ProjectModalProps {
  title: string;
  desc: string;
  images: string[];
  link: string;
  tech: string[];
  category: string;
  year: string;
  onClose: () => void;
}

export default function ProjectModal({ title, desc, images, link, tech, category, year, onClose }: ProjectModalProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setActiveIdx((i) => (i + 1) % images.length);
      if (e.key === 'ArrowLeft') setActiveIdx((i) => (i - 1 + images.length) % images.length);
    };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose, images.length]);

  return (
    <>
      <style>{`
        .pm-backdrop {
          position: fixed; inset: 0; z-index: 100;
          background: rgba(0,0,0,0.88);
          backdrop-filter: blur(10px);
          display: flex; align-items: center; justify-content: center;
          padding: 1.5rem;
          animation: pmFade 0.2s ease;
        }
        @keyframes pmFade { from{opacity:0} to{opacity:1} }
        .pm-box {
          position: relative;
          background: #111118;
          border: 1px solid rgba(124,58,237,0.25);
          border-radius: 20px;
          width: 100%; max-width: 780px;
          max-height: 90vh;
          overflow-y: auto;
          animation: pmUp 0.25s cubic-bezier(0.4,0,0.2,1);
          display: flex; flex-direction: column;
        }
        @keyframes pmUp { from{opacity:0;transform:translateY(20px)} to{opacity:1;transform:translateY(0)} }

        /* Carousel */
        .pm-carousel {
          position: relative;
          width: 100%;
          aspect-ratio: 16/9;
          background: rgba(0,0,0,0.5);
          overflow: hidden;
          border-radius: 20px 20px 0 0;
          flex-shrink: 0;
        }
        .pm-carousel-nav {
          position: absolute;
          top: 50%; transform: translateY(-50%);
          z-index: 3;
          width: 36px; height: 36px;
          border-radius: 50%;
          background: rgba(10,10,15,0.7);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.8);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer;
          transition: background 0.2s, border-color 0.2s;
          backdrop-filter: blur(4px);
        }
        .pm-carousel-nav:hover {
          background: rgba(124,58,237,0.5);
          border-color: rgba(124,58,237,0.4);
          color: white;
        }
        .pm-carousel-nav.prev { left: 12px; }
        .pm-carousel-nav.next { right: 12px; }
        .pm-dots {
          position: absolute;
          bottom: 12px; left: 50%; transform: translateX(-50%);
          z-index: 3;
          display: flex; gap: 6px;
        }
        .pm-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: rgba(255,255,255,0.25);
          cursor: pointer;
          transition: background 0.2s, transform 0.2s;
          border: none; padding: 0;
        }
        .pm-dot.active {
          background: white;
          transform: scale(1.3);
        }
        .pm-img-count {
          position: absolute;
          top: 12px; right: 12px;
          z-index: 3;
          font-size: 0.6875rem;
          font-weight: 600;
          padding: 4px 10px;
          border-radius: 20px;
          background: rgba(0,0,0,0.6);
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.6);
          backdrop-filter: blur(4px);
        }

        /* Thumbnails */
        .pm-thumbs {
          display: flex;
          gap: 8px;
          padding: 12px 1.5rem 0;
          overflow-x: auto;
          scrollbar-width: none;
        }
        .pm-thumbs::-webkit-scrollbar { display: none; }
        .pm-thumb {
          position: relative;
          width: 72px; height: 48px;
          border-radius: 7px;
          overflow: hidden;
          flex-shrink: 0;
          border: 2px solid rgba(255,255,255,0.06);
          cursor: pointer;
          transition: border-color 0.2s;
          opacity: 0.5;
          transition: opacity 0.2s, border-color 0.2s;
        }
        .pm-thumb.active {
          border-color: #7c3aed;
          opacity: 1;
        }
        .pm-thumb:hover { opacity: 0.85; }

        /* Content */
        .pm-content {
          padding: 1.5rem;
          display: flex; flex-direction: column; gap: 1.25rem;
        }
        .pm-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          gap: 1rem;
        }
        .pm-close {
          width: 36px; height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.5);
          display: flex; align-items: center; justify-content: center;
          cursor: pointer; flex-shrink: 0;
          transition: background 0.2s, color 0.2s;
        }
        .pm-close:hover { background: rgba(255,255,255,0.08); color: white; }
        .pm-category {
          font-size: 0.6875rem; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          background: linear-gradient(135deg, #a78bfa, #06b6d4);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text; margin-bottom: 0.3rem;
        }
        .pm-title {
          font-size: 1.25rem; font-weight: 700;
          color: rgba(255,255,255,0.9);
          letter-spacing: -0.02em; line-height: 1.3;
        }
        .pm-desc {
          font-size: 0.875rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.75;
        }
        .pm-section-label {
          font-size: 0.6875rem; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(255,255,255,0.25);
          margin-bottom: 0.5rem;
        }
        .pm-tech-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .pm-tech-tag {
          font-size: 0.75rem; font-weight: 600;
          padding: 5px 12px; border-radius: 8px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.18);
          color: #a78bfa;
        }
        .pm-meta-row {
          display: flex; gap: 1.5rem; flex-wrap: wrap;
        }
        .pm-meta-item { display: flex; flex-direction: column; gap: 3px; }
        .pm-meta-label {
          font-size: 0.625rem; font-weight: 600;
          letter-spacing: 0.1em; text-transform: uppercase;
          color: rgba(255,255,255,0.2);
        }
        .pm-meta-value {
          font-size: 0.875rem; font-weight: 500;
          color: rgba(255,255,255,0.65);
        }
        .pm-actions {
          display: flex; gap: 10px; flex-wrap: wrap;
          padding-top: 1rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .pm-btn-primary {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 0.8125rem; font-weight: 600;
          padding: 0.625rem 1.25rem; border-radius: 9px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          color: white; text-decoration: none;
          transition: opacity 0.2s;
        }
        .pm-btn-primary:hover { opacity: 0.87; }
        .pm-btn-primary:disabled,
        .pm-btn-primary.disabled {
          background: rgba(255,255,255,0.06);
          color: rgba(255,255,255,0.25);
          cursor: not-allowed;
          pointer-events: none;
        }
        .pm-btn-ghost {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 0.8125rem; font-weight: 600;
          padding: 0.625rem 1.25rem; border-radius: 9px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.1);
          color: rgba(255,255,255,0.55);
          cursor: pointer;
          transition: border-color 0.2s, color 0.2s;
        }
        .pm-btn-ghost:hover {
          border-color: rgba(124,58,237,0.35);
          color: white;
        }
      `}</style>

      <div className="pm-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="pm-box">

          {/* Carousel */}
          <div className="pm-carousel">
            <Image
              key={activeIdx}
              src={images[activeIdx]}
              alt={`${title} screenshot ${activeIdx + 1}`}
              fill
              sizes="780px"
              style={{ objectFit: 'cover' }}
              priority
            />
            {/* Gradient overlay bottom */}
            <div style={{ position: 'absolute', inset: 0, background: 'linear-gradient(to bottom, transparent 60%, rgba(10,10,15,0.6) 100%)', pointerEvents: 'none', zIndex: 1 }} />

            {/* Counter */}
            {images.length > 1 && (
              <span className="pm-img-count">{activeIdx + 1} / {images.length}</span>
            )}

            {/* Nav arrows */}
            {images.length > 1 && (
              <>
                <button className="pm-carousel-nav prev" onClick={() => setActiveIdx((i) => (i - 1 + images.length) % images.length)}>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
                  </svg>
                </button>
                <button className="pm-carousel-nav next" onClick={() => setActiveIdx((i) => (i + 1) % images.length)}>
                  <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                  </svg>
                </button>
              </>
            )}

            {/* Dots */}
            {images.length > 1 && (
              <div className="pm-dots">
                {images.map((_, i) => (
                  <button key={i} className={`pm-dot${i === activeIdx ? ' active' : ''}`} onClick={() => setActiveIdx(i)} />
                ))}
              </div>
            )}
          </div>

          {/* Thumbnails */}
          {images.length > 1 && (
            <div className="pm-thumbs">
              {images.map((src, i) => (
                <div key={i} className={`pm-thumb${i === activeIdx ? ' active' : ''}`} onClick={() => setActiveIdx(i)}>
                  <Image src={src} alt={`thumb ${i + 1}`} fill sizes="72px" style={{ objectFit: 'cover' }} />
                </div>
              ))}
            </div>
          )}

          {/* Content */}
          <div className="pm-content">
            <div className="pm-header">
              <div>
                <p className="pm-category">{category}</p>
                <h2 className="pm-title">{title}</h2>
              </div>
              <button className="pm-close" onClick={onClose}>
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>

            <p className="pm-desc">{desc}</p>

            {/* Meta */}
            <div className="pm-meta-row">
              <div className="pm-meta-item">
                <span className="pm-meta-label">Tahun</span>
                <span className="pm-meta-value">{year}</span>
              </div>
              <div className="pm-meta-item">
                <span className="pm-meta-label">Kategori</span>
                <span className="pm-meta-value">{category}</span>
              </div>
              <div className="pm-meta-item">
                <span className="pm-meta-label">Status</span>
                <span className="pm-meta-value" style={{ color: link ? '#34d399' : 'rgba(255,255,255,0.35)' }}>
                  {link ? 'Published' : 'Private'}
                </span>
              </div>
            </div>

            {/* Tech Stack */}
            <div>
              <p className="pm-section-label">Tech Stack</p>
              <div className="pm-tech-row">
                {tech.map((t) => (
                  <span key={t} className="pm-tech-tag">{t}</span>
                ))}
              </div>
            </div>

            {/* Actions */}
            <div className="pm-actions">
              {link ? (
                <a href={link} target="_blank" rel="noopener noreferrer" className="pm-btn-primary">
                  Buka Project
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
                  </svg>
                </a>
              ) : (
                <span className="pm-btn-primary disabled">
                  <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M16.5 10.5V6.75a4.5 4.5 0 10-9 0v3.75m-.75 11.25h10.5a2.25 2.25 0 002.25-2.25v-6.75a2.25 2.25 0 00-2.25-2.25H6.75a2.25 2.25 0 00-2.25 2.25v6.75a2.25 2.25 0 002.25 2.25z" />
                  </svg>
                  Private Project
                </span>
              )}
              <button className="pm-btn-ghost" onClick={onClose}>
                Tutup
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
