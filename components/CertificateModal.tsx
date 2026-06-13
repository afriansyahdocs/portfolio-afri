'use client';
import { useEffect } from 'react';
import Image from 'next/image';

interface CertificateModalProps {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  type: 'image' | 'pdf';
  onClose: () => void;
}

export default function CertificateModal({ title, issuer, date, image, link, type, onClose }: CertificateModalProps) {
  const href = link || image;

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = '';
    };
  }, [onClose]);

  return (
    <>
      <style>{`
        .modal-backdrop {
          position: fixed;
          inset: 0;
          z-index: 100;
          background: rgba(0,0,0,0.85);
          backdrop-filter: blur(8px);
          display: flex;
          align-items: center;
          justify-content: center;
          padding: 1.5rem;
          animation: fadeIn 0.2s ease;
        }
        @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
        .modal-box {
          position: relative;
          background: #111118;
          border: 1px solid rgba(124,58,237,0.25);
          border-radius: 20px;
          width: 100%;
          max-width: 680px;
          max-height: 90vh;
          overflow-y: auto;
          animation: slideUp 0.25s cubic-bezier(0.4,0,0.2,1);
        }
        @keyframes slideUp { from { opacity: 0; transform: translateY(20px); } to { opacity: 1; transform: translateY(0); } }
        .modal-header {
          display: flex;
          align-items: flex-start;
          justify-content: space-between;
          padding: 1.5rem 1.5rem 0;
          gap: 1rem;
        }
        .modal-close {
          width: 36px; height: 36px;
          border-radius: 8px;
          border: 1px solid rgba(255,255,255,0.08);
          background: rgba(255,255,255,0.04);
          color: rgba(255,255,255,0.5);
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          flex-shrink: 0;
          transition: background 0.2s, color 0.2s;
        }
        .modal-close:hover {
          background: rgba(255,255,255,0.08);
          color: white;
        }
        .modal-preview {
          margin: 1.25rem 1.5rem;
          border-radius: 12px;
          overflow: hidden;
          border: 1px solid rgba(255,255,255,0.06);
        }
        .modal-img-wrap {
          position: relative;
          width: 100%;
          aspect-ratio: 16/10;
          background: rgba(0,0,0,0.4);
        }
        .modal-pdf-preview {
          width: 100%;
          aspect-ratio: 16/10;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          gap: 12px;
          background: linear-gradient(135deg, rgba(124,58,237,0.06), rgba(6,182,212,0.04));
        }
        .modal-footer {
          padding: 0 1.5rem 1.5rem;
          display: flex;
          align-items: center;
          justify-content: space-between;
          flex-wrap: wrap;
          gap: 0.75rem;
        }
        .modal-meta { display: flex; flex-direction: column; gap: 3px; }
        .modal-issuer {
          font-size: 0.75rem;
          font-weight: 600;
          letter-spacing: 0.07em;
          text-transform: uppercase;
          background: linear-gradient(135deg, #a78bfa, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .modal-title {
          font-size: 1rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          line-height: 1.4;
        }
        .modal-date {
          font-size: 0.75rem;
          color: rgba(255,255,255,0.3);
          margin-top: 2px;
        }
        .modal-open-btn {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8125rem;
          font-weight: 600;
          padding: 0.625rem 1.25rem;
          border-radius: 9px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          color: white;
          text-decoration: none;
          transition: opacity 0.2s;
          white-space: nowrap;
        }
        .modal-open-btn:hover { opacity: 0.87; }
      `}</style>

      <div className="modal-backdrop" onClick={(e) => { if (e.target === e.currentTarget) onClose(); }}>
        <div className="modal-box">
          {/* Header */}
          <div className="modal-header">
            <div style={{ paddingTop: '0.25rem' }}>
              <p style={{ fontSize: '0.6875rem', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.25)', marginBottom: '4px' }}>
                Detail Sertifikat
              </p>
            </div>
            <button className="modal-close" onClick={onClose} aria-label="Tutup">
              <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Preview */}
          <div className="modal-preview">
            {type === 'image' ? (
              <div className="modal-img-wrap">
                <Image
                  src={image}
                  alt={title}
                  fill
                  sizes="680px"
                  style={{ objectFit: 'contain' }}
                />
              </div>
            ) : (
              <div className="modal-pdf-preview">
                <div style={{
                  width: 64, height: 64, borderRadius: 16,
                  background: 'rgba(124,58,237,0.12)',
                  border: '1px solid rgba(124,58,237,0.2)',
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                }}>
                  <svg width="30" height="30" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 00-3.375-3.375h-1.5A1.125 1.125 0 0113.5 7.125v-1.5a3.375 3.375 0 00-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 00-9-9z" />
                  </svg>
                </div>
                <p style={{ fontSize: '0.875rem', color: 'rgba(255,255,255,0.4)', textAlign: 'center', maxWidth: 280, lineHeight: 1.6 }}>
                  File PDF tidak dapat dipratinjau langsung.<br />Klik tombol di bawah untuk membukanya.
                </p>
              </div>
            )}
          </div>

          {/* Footer */}
          <div className="modal-footer">
            <div className="modal-meta">
              <span className="modal-issuer">{issuer}</span>
              <span className="modal-title">{title}</span>
              <span className="modal-date">{date}</span>
            </div>
            <a href={href} target="_blank" rel="noopener noreferrer" className="modal-open-btn">
              Buka File
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6H5.25A2.25 2.25 0 003 8.25v10.5A2.25 2.25 0 005.25 21h10.5A2.25 2.25 0 0018 18.75V10.5m-10.5 6L21 3m0 0h-5.25M21 3v5.25" />
              </svg>
            </a>
          </div>
        </div>
      </div>
    </>
  );
}
