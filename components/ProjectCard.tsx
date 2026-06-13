'use client';
import Image from 'next/image';

interface ProjectCardProps {
  title: string;
  desc: string;
  image: string;
  link: string;
  tech: string[];
  category: string;
  year: string;
  onView: () => void;
}

export default function ProjectCard({ title, desc, image, tech, category, year, link, onView }: ProjectCardProps) {
  return (
    <>
      <style>{`
        .proj-card {
          position: relative;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          overflow: hidden;
          display: flex;
          flex-direction: column;
          transition: border-color 0.3s, transform 0.25s, background 0.3s;
        }
        .proj-card:hover {
          border-color: rgba(124,58,237,0.35);
          background: rgba(255,255,255,0.05);
          transform: translateY(-4px);
        }
        .proj-preview {
          position: relative;
          width: 100%;
          height: 196px;
          overflow: hidden;
          background: rgba(0,0,0,0.3);
        }
        .proj-preview img {
          transition: transform 0.45s ease !important;
        }
        .proj-card:hover .proj-preview img {
          transform: scale(1.06) !important;
        }
        .proj-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 30%, rgba(10,10,15,0.92) 100%);
          z-index: 1;
          opacity: 0;
          transition: opacity 0.3s;
          display: flex;
          align-items: flex-end;
          padding: 1rem;
        }
        .proj-card:hover .proj-overlay { opacity: 1; }
        .proj-overlay-btn {
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 8px 18px;
          border-radius: 8px;
          background: rgba(124,58,237,0.9);
          border: 1px solid rgba(167,139,250,0.3);
          color: white;
          cursor: pointer;
          transform: translateY(6px);
          transition: transform 0.3s ease, background 0.2s;
        }
        .proj-card:hover .proj-overlay-btn { transform: translateY(0); }
        .proj-cat-badge {
          position: absolute;
          top: 10px; left: 10px;
          z-index: 2;
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          padding: 3px 9px;
          border-radius: 20px;
          background: rgba(6,182,212,0.15);
          border: 1px solid rgba(6,182,212,0.25);
          color: #67e8f9;
        }
        .proj-body {
          padding: 1.125rem 1.25rem 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .proj-title {
          font-size: 1rem;
          font-weight: 700;
          color: rgba(255,255,255,0.88);
          margin-bottom: 0.4rem;
          letter-spacing: -0.01em;
        }
        .proj-desc {
          font-size: 0.8125rem;
          color: rgba(255,255,255,0.35);
          line-height: 1.65;
          margin-bottom: auto;
          padding-bottom: 0.875rem;
        }
        .proj-tech-row {
          display: flex;
          flex-wrap: wrap;
          gap: 5px;
          margin-bottom: 0.875rem;
        }
        .proj-tech-tag {
          font-size: 0.6875rem;
          font-weight: 600;
          padding: 3px 9px;
          border-radius: 6px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.18);
          color: #a78bfa;
        }
        .proj-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.875rem;
          border-top: 1px solid rgba(255,255,255,0.06);
        }
        .proj-year {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.25);
        }
        .proj-detail-btn {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(167,139,250,0.7);
          display: flex;
          align-items: center;
          gap: 4px;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
          transition: color 0.2s;
        }
        .proj-card:hover .proj-detail-btn { color: #a78bfa; }
      `}</style>

      <div className="proj-card">
        {/* Preview */}
        <div className="proj-preview">
          <span className="proj-cat-badge">{category}</span>
          <Image
            src={image}
            alt={title}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            style={{ objectFit: 'cover' }}
          />
          <div className="proj-overlay">
            <button className="proj-overlay-btn" onClick={onView}>
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Lihat Detail
            </button>
          </div>
        </div>

        {/* Body */}
        <div className="proj-body">
          <h3 className="proj-title">{title}</h3>
          <p className="proj-desc">{desc}</p>
          <div className="proj-tech-row">
            {tech.map((t) => (
              <span key={t} className="proj-tech-tag">{t}</span>
            ))}
          </div>
          <div className="proj-footer">
            <div className="proj-year">
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
              </svg>
              {year}
            </div>
            <button className="proj-detail-btn" onClick={onView}>
              Detail
              <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
