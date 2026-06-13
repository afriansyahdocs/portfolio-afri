'use client';
import Image from 'next/image';

interface CertificateCardProps {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  type: 'image' | 'pdf';
  onView: () => void;
}

export default function CertificateCard({ title, issuer, date, image, type, onView }: CertificateCardProps) {
  return (
    <>
      <style>{`
        .cert-card {
          position: relative;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 16px;
          overflow: hidden;
          transition: border-color 0.3s ease, transform 0.25s ease, background 0.3s ease;
          cursor: pointer;
          display: flex;
          flex-direction: column;
        }
        .cert-card:hover {
          border-color: rgba(124,58,237,0.35);
          background: rgba(255,255,255,0.05);
          transform: translateY(-4px);
        }
        .cert-preview {
          position: relative;
          width: 100%;
          height: 180px;
          overflow: hidden;
          background: rgba(0,0,0,0.3);
        }
        .cert-preview-overlay {
          position: absolute;
          inset: 0;
          background: linear-gradient(to bottom, transparent 40%, rgba(10,10,15,0.85) 100%);
          z-index: 1;
          opacity: 0;
          transition: opacity 0.3s ease;
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cert-card:hover .cert-preview-overlay { opacity: 1; }
        .cert-preview-btn {
          display: flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 9px 20px;
          border-radius: 8px;
          background: rgba(124,58,237,0.9);
          border: 1px solid rgba(167,139,250,0.3);
          color: white;
          backdrop-filter: blur(4px);
          transform: translateY(6px);
          transition: transform 0.3s ease, background 0.2s;
        }
        .cert-card:hover .cert-preview-btn { transform: translateY(0); }
        .cert-preview-btn:hover { background: rgba(124,58,237,1); }
        .cert-pdf-bg {
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          background: linear-gradient(135deg, rgba(124,58,237,0.08), rgba(6,182,212,0.05));
          gap: 8px;
        }
        .cert-pdf-icon {
          width: 52px; height: 52px;
          border-radius: 12px;
          background: rgba(124,58,237,0.15);
          border: 1px solid rgba(124,58,237,0.2);
          display: flex;
          align-items: center;
          justify-content: center;
        }
        .cert-type-badge {
          position: absolute;
          top: 10px;
          right: 10px;
          z-index: 2;
          font-size: 0.625rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          padding: 3px 9px;
          border-radius: 20px;
          text-transform: uppercase;
        }
        .cert-type-img {
          background: rgba(6,182,212,0.15);
          border: 1px solid rgba(6,182,212,0.25);
          color: #67e8f9;
        }
        .cert-type-pdf {
          background: rgba(124,58,237,0.15);
          border: 1px solid rgba(124,58,237,0.25);
          color: #a78bfa;
        }
        .cert-body {
          padding: 1.125rem 1.25rem 1.25rem;
          display: flex;
          flex-direction: column;
          flex: 1;
        }
        .cert-issuer {
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.08em;
          text-transform: uppercase;
          color: #7c3aed;
          background: linear-gradient(135deg, #a78bfa, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          margin-bottom: 0.375rem;
        }
        .cert-title {
          font-size: 0.9375rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          line-height: 1.45;
          margin-bottom: auto;
          padding-bottom: 0.875rem;
        }
        .cert-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          padding-top: 0.875rem;
          border-top: 1px solid rgba(255,255,255,0.06);
          margin-top: 0.875rem;
        }
        .cert-date {
          display: flex;
          align-items: center;
          gap: 5px;
          font-size: 0.75rem;
          color: rgba(255,255,255,0.3);
        }
        .cert-open-link {
          font-size: 0.75rem;
          font-weight: 600;
          color: rgba(167,139,250,0.7);
          display: flex;
          align-items: center;
          gap: 4px;
          transition: color 0.2s;
          background: none;
          border: none;
          cursor: pointer;
          padding: 0;
        }
        .cert-card:hover .cert-open-link { color: #a78bfa; }
      `}</style>

      <div className="cert-card" onClick={onView}>
        {/* Preview Area */}
        <div className="cert-preview">
          <span className={`cert-type-badge ${type === 'pdf' ? 'cert-type-pdf' : 'cert-type-img'}`}>
            {type === 'pdf' ? 'PDF' : 'Image'}
          </span>

          {type === 'image' ? (
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, 33vw"
              style={{ objectFit: 'cover', transition: 'transform 0.4s ease' }}
            />
          ) : (
            <div className="cert-pdf-bg">
              <div className="cert-pdf-icon">
                <svg width="24" height="24" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={1.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                </svg>
              </div>
              <span style={{ fontSize: '0.75rem', color: 'rgba(255,255,255,0.3)' }}>Dokumen PDF</span>
            </div>
          )}

          <div className="cert-preview-overlay">
            <div className="cert-preview-btn">
              <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M2.036 12.322a1.012 1.012 0 010-.639C3.423 7.51 7.36 4.5 12 4.5c4.638 0 8.573 3.007 9.963 7.178.07.207.07.431 0 .639C20.577 16.49 16.64 19.5 12 19.5c-4.641 0-8.573-3.007-9.963-7.178z" />
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
              Lihat Detail
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="cert-body">
          <p className="cert-issuer">{issuer}</p>
          <p className="cert-title">{title}</p>
          <div className="cert-footer">
            <div className="cert-date">
              <svg width="12" height="12" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6.75 3v2.25M17.25 3v2.25M3 18.75V7.5a2.25 2.25 0 012.25-2.25h13.5A2.25 2.25 0 0121 7.5v11.25m-18 0A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75m-18 0v-7.5A2.25 2.25 0 015.25 9h13.5A2.25 2.25 0 0121 9v7.5" />
              </svg>
              {date}
            </div>
            <span className="cert-open-link">
              Buka
              <svg width="11" height="11" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
              </svg>
            </span>
          </div>
        </div>
      </div>
    </>
  );
}
