'use client';
import { useState } from 'react';
import CertificateCard from '@/components/CertificateCard';
import CertificateModal from '@/components/CertificateModal';
import { certificates } from '@/data/certificates';

type Certificate = typeof certificates[number];

export default function CertificatesPage() {
  const [selected, setSelected] = useState<Certificate | null>(null);

  return (
    <>
      <style>{`
        .certs-page {
          min-height: 100vh;
          padding: 4.5rem 1.5rem 5rem;
        }
        .certs-inner { max-width: 1280px; margin: 0 auto; }
        .certs-header { margin-bottom: 3rem; }
        .certs-eyebrow {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.6875rem;
          font-weight: 600;
          letter-spacing: 0.12em;
          text-transform: uppercase;
          color: #a78bfa;
          margin-bottom: 0.75rem;
        }
        .certs-eyebrow::before {
          content: '';
          display: block;
          width: 20px; height: 1.5px;
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
        }
        .certs-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 800;
          color: white;
          letter-spacing: -0.03em;
          margin-bottom: 0.625rem;
          line-height: 1.1;
        }
        .certs-title span {
          background: linear-gradient(135deg, #a78bfa, #06b6d4);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .certs-desc {
          font-size: 0.9375rem;
          color: rgba(255,255,255,0.35);
          line-height: 1.7;
          max-width: 480px;
        }
        .certs-count {
          display: inline-flex;
          align-items: center;
          gap: 7px;
          font-size: 0.8125rem;
          font-weight: 500;
          padding: 5px 14px;
          border-radius: 20px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.2);
          color: #a78bfa;
          margin-top: 1.25rem;
        }
        .certs-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(280px, 1fr));
          gap: 1.25rem;
        }
      `}</style>

      <div className="certs-page">
        <div className="certs-inner">
          {/* Header */}
          <div className="certs-header">
            <div className="certs-eyebrow">Pencapaian</div>
            <h1 className="certs-title">
              Sertifikat &amp; <span>Lisensi</span>
            </h1>
            <p className="certs-desc">
              Pelatihan dan kursus yang telah saya selesaikan untuk terus mengembangkan keahlian.
            </p>
            <div className="certs-count">
              <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.26 10.147a60.436 60.436 0 00-.491 6.347A48.627 48.627 0 0112 20.904a48.627 48.627 0 018.232-4.41 60.46 60.46 0 00-.491-6.347m-15.482 0a50.57 50.57 0 00-2.658-.813A59.905 59.905 0 0112 3.493a59.902 59.902 0 0110.399 5.84c-.896.248-1.783.52-2.658.814m-15.482 0A50.697 50.697 0 0112 13.489a50.702 50.702 0 017.74-3.342M6.75 15a.75.75 0 100-1.5.75.75 0 000 1.5zm0 0v-3.675A55.378 55.378 0 0112 8.443m-7.007 11.55A5.981 5.981 0 006.75 15.75v-1.5" />
              </svg>
              {certificates.length} Sertifikat
            </div>
          </div>

          {/* Grid */}
          <div className="certs-grid">
            {certificates.map((cert) => (
              <CertificateCard
                key={cert.id}
                {...cert}
                onView={() => setSelected(cert)}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Modal */}
      {selected && (
        <CertificateModal
          {...selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
