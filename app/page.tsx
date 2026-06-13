import Image from 'next/image';
import Link from 'next/link';
import SkillCard from '@/components/SkillCard';
import { skills, technologies, databases } from '@/data/skills';

export default function Home() {
  return (
    <>
      <style>{`
        /* ─── Shared ─── */
        .section-eyebrow {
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
        .section-eyebrow::before {
          content: '';
          display: block;
          width: 20px;
          height: 1.5px;
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
        }
        .section-title {
          font-size: clamp(1.375rem, 3vw, 1.75rem);
          font-weight: 700;
          color: rgba(255,255,255,0.9);
          letter-spacing: -0.02em;
          margin-bottom: 0.5rem;
        }
        .section-subtitle {
          font-size: 0.9375rem;
          color: rgba(255,255,255,0.35);
          margin-bottom: 2.5rem;
        }

        /* ─── Hero ─── */
        .hero-section {
          position: relative;
          padding: 6rem 1.5rem 5rem;
          overflow: hidden;
        }
        .hero-bg-orb {
          position: absolute;
          border-radius: 50%;
          filter: blur(80px);
          pointer-events: none;
        }
        .hero-bg-orb-1 {
          width: 500px; height: 500px;
          background: rgba(124,58,237,0.12);
          top: -150px; left: -100px;
        }
        .hero-bg-orb-2 {
          width: 400px; height: 400px;
          background: rgba(6,182,212,0.08);
          bottom: -100px; right: -50px;
        }
        .hero-inner {
          position: relative;
          max-width: 1280px;
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 3.5rem;
        }
        @media (min-width: 768px) {
          .hero-inner {
            flex-direction: row;
            align-items: center;
          }
          .hero-text { order: 1; flex: 1; }
          .hero-image { order: 2; flex: 0 0 auto; margin-right: 3rem;}
        }
        .hero-greeting {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.8125rem;
          font-weight: 500;
          padding: 5px 14px;
          border-radius: 20px;
          background: rgba(124,58,237,0.12);
          border: 1px solid rgba(124,58,237,0.22);
          color: #a78bfa;
          margin-bottom: 1.25rem;
          letter-spacing: 0.02em;
        }
        .hero-name {
          font-size: clamp(2rem, 5vw, 3.25rem);
          font-weight: 800;
          color: white;
          letter-spacing: -0.03em;
          line-height: 1.1;
          margin-bottom: 0.5rem;
        }
        .hero-name-accent {
          background: linear-gradient(135deg, #a78bfa 0%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .hero-role {
          font-size: clamp(1rem, 2.5vw, 1.25rem);
          font-weight: 500;
          color: rgba(255,255,255,0.4);
          margin-bottom: 1.5rem;
          letter-spacing: -0.01em;
        }
        .hero-role span {
          color: rgba(255,255,255,0.7);
        }
        .hero-desc {
          font-size: 0.9375rem;
          color: rgba(255,255,255,0.4);
          line-height: 1.8;
          max-width: 520px;
          margin-bottom: 2rem;
        }
        .hero-ctas {
          display: flex;
          flex-wrap: wrap;
          gap: 12px;
          align-items: center;
        }
        .btn-primary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.75rem 1.75rem;
          border-radius: 10px;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          color: white;
          text-decoration: none;
          letter-spacing: 0.01em;
          transition: opacity 0.2s, transform 0.2s;
        }
        .btn-primary:hover { opacity: 0.87; transform: translateY(-1px); }
        .btn-secondary {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: 0.875rem;
          font-weight: 600;
          padding: 0.75rem 1.75rem;
          border-radius: 10px;
          background: transparent;
          border: 1px solid rgba(255,255,255,0.12);
          color: rgba(255,255,255,0.7);
          text-decoration: none;
          transition: border-color 0.2s, color 0.2s, background 0.2s;
        }
        .btn-secondary:hover {
          border-color: rgba(124,58,237,0.4);
          color: white;
          background: rgba(124,58,237,0.08);
        }

        /* ─── Profile Image ─── */
        .profile-frame {
          position: relative;
          width: 320px;
          height: 320px;
          flex-shrink: 0;
        }
        .profile-frame::before {
          content: '';
          position: absolute;
          inset: -2px;
          border-radius: 50%;
          background: linear-gradient(135deg, #7c3aed, #06b6d4);
          padding: 2px;
          -webkit-mask: linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0);
          -webkit-mask-composite: xor;
          mask-composite: exclude;
        }
        .profile-frame::after {
          content: '';
          position: absolute;
          inset: -16px;
          border-radius: 50%;
          border: 1px solid rgba(124,58,237,0.15);
        }
        .profile-img {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          object-fit: cover;
        }
        .profile-badge {
          position: absolute;
          bottom: 8px;
          right: 8px;
          display: flex;
          align-items: center;
          gap: 6px;
          font-size: 0.6875rem;
          font-weight: 600;
          padding: 5px 12px;
          border-radius: 20px;
          background: rgba(10,10,15,0.9);
          border: 1px solid rgba(124,58,237,0.3);
          color: #a78bfa;
          backdrop-filter: blur(8px);
          white-space: nowrap;
        }
        .status-dot {
          width: 6px; height: 6px;
          border-radius: 50%;
          background: #10b981;
          box-shadow: 0 0 6px #10b981;
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot { 0%,100%{opacity:1} 50%{opacity:.4} }

        /* ─── Skills ─── */
        .skills-section {
          padding: 5rem 1.5rem;
          position: relative;
        }
        .skills-section-alt {
          background: rgba(255,255,255,0.015);
          border-top: 1px solid rgba(255,255,255,0.04);
          border-bottom: 1px solid rgba(255,255,255,0.04);
        }
        .skills-inner { max-width: 1280px; margin: 0 auto; }
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
          gap: 1rem;
        }

        /* ─── Contact ─── */
        .contact-section {
          padding: 5rem 1.5rem;
          position: relative;
          overflow: hidden;
        }
        .contact-card {
          position: relative;
          max-width: 760px;
          margin: 0 auto;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 20px;
          padding: 3rem;
          overflow: hidden;
        }
        .contact-card::before {
          content: '';
          position: absolute;
          top: -80px; right: -80px;
          width: 280px; height: 280px;
          background: rgba(124,58,237,0.08);
          border-radius: 50%;
          filter: blur(60px);
          pointer-events: none;
        }
        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 12px;
          padding: 1rem 0;
          border-bottom: 1px solid rgba(255,255,255,0.05);
        }
        .contact-item:last-child { border-bottom: none; }
        .contact-icon-box {
          width: 38px; height: 38px;
          border-radius: 9px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.18);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .contact-label {
          font-size: 0.6875rem;
          font-weight: 600;
          color: rgba(255,255,255,0.3);
          letter-spacing: 0.08em;
          text-transform: uppercase;
          margin-bottom: 2px;
        }
        .contact-value {
          font-size: 0.9375rem;
          color: rgba(255,255,255,0.75);
          font-weight: 500;
        }
      `}</style>

      {/* ─── HERO ─── */}
      <section className="hero-section">
        <div className="hero-bg-orb hero-bg-orb-1" />
        <div className="hero-bg-orb hero-bg-orb-2" />

        <div className="hero-inner">
          {/* Text */}
          <div className="hero-text">
            <div className="hero-greeting">
              <span>👋</span> Halo, selamat datang
            </div>
            <h1 className="hero-name">
              Saya{' '}
              <span className="hero-name-accent">Afriasyah</span>
              <br />Septyarno
            </h1>
            <p className="hero-role">
              <span>Full-Stack</span> Web Developer
            </p>
            <p className="hero-desc">
              Saya membangun aplikasi web modern yang cepat, elegan, dan fungsional.
              Dari backend Laravel hingga frontend Next.js — saya siap mengubah ide
              Anda menjadi produk nyata.
            </p>
            <div className="hero-ctas">
              <Link href="/portfolio" className="btn-primary">
                Lihat Portfolio
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link href="mailto:afriansyah1109@gmail.com" className="btn-secondary">
                Hire Me
                <svg width="16" height="16" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                </svg>
              </Link>
            </div>
          </div>

          {/* Image */}
          <div className="hero-image">
            <div className="profile-frame">
              <Image
                src="/img/profile.png"
                alt="Afriasyah Septyarno"
                width={320}
                height={320}
                className="profile-img"
                priority
              />
              <div className="profile-badge">
                <span className="status-dot" />
                Open to Work
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ─── SKILLS ─── */}
      <section className="skills-section skills-section-alt">
        <div className="skills-inner">
          <div className="section-eyebrow">Keahlian</div>
          <h2 className="section-title">Yang saya kuasai</h2>
          <p className="section-subtitle">Teknologi dan tools yang saya gunakan sehari-hari</p>
          <div className="skills-grid">
            {skills.map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── TECHNOLOGIES ─── */}
      <section className="skills-section">
        <div className="skills-inner">
          <div className="section-eyebrow">Framework & Tools</div>
          <h2 className="section-title">Teknologi</h2>
          <p className="section-subtitle">Ekosistem yang saya gunakan untuk membangun produk</p>
          <div className="skills-grid">
            {technologies.map((tech) => (
              <SkillCard key={tech.name} {...tech} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── DATABASE ─── */}
      <section className="skills-section skills-section-alt">
        <div className="skills-inner">
          <div className="section-eyebrow">Data</div>
          <h2 className="section-title">Database</h2>
          <p className="section-subtitle">Sistem manajemen data yang saya andalkan</p>
          <div className="skills-grid">
            {databases.map((db) => (
              <SkillCard key={db.name} {...db} />
            ))}
          </div>
        </div>
      </section>

      {/* ─── CONTACT ─── */}
      <section className="contact-section">
        <div style={{ maxWidth: '1280px', margin: '0 auto' }}>
          <div style={{ textAlign: 'center', marginBottom: '2.5rem' }}>
            <div className="section-eyebrow" style={{ justifyContent: 'center' }}>Kontak</div>
            <h2 className="section-title">Mari Berkolaborasi</h2>
            <p className="section-subtitle">Punya proyek menarik? Saya siap mendengarnya.</p>
          </div>

          <div className="contact-card">
            {[
              {
                icon: (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M21.75 6.75v10.5a2.25 2.25 0 01-2.25 2.25h-15a2.25 2.25 0 01-2.25-2.25V6.75m19.5 0A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25m19.5 0v.243a2.25 2.25 0 01-1.07 1.916l-7.5 4.615a2.25 2.25 0 01-2.36 0L3.32 8.91a2.25 2.25 0 01-1.07-1.916V6.75" />
                  </svg>
                ),
                label: 'Email',
                value: 'afriansyah1109@gmail.com',
              },
              {
                icon: (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z" />
                  </svg>
                ),
                label: 'Telepon',
                value: '+62 858-6156-4130',
              },
              {
                icon: (
                  <svg width="18" height="18" fill="none" viewBox="0 0 24 24" stroke="#a78bfa" strokeWidth={1.5}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z" />
                  </svg>
                ),
                label: 'Lokasi',
                value: 'Karanganyar, Jawa Tengah',
              },
            ].map((item) => (
              <div className="contact-item" key={item.label}>
                <div className="contact-icon-box">{item.icon}</div>
                <div>
                  <div className="contact-label">{item.label}</div>
                  <div className="contact-value">{item.value}</div>
                </div>
              </div>
            ))}

            <div style={{ marginTop: '2rem', display: 'flex', gap: '12px', flexWrap: 'wrap' }}>
              <Link href="mailto:afriansyah1109@gmail.com" className="btn-primary">
                Kirim Email
                <svg width="15" height="15" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2.5}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3" />
                </svg>
              </Link>
              <Link href="https://github.com/afriansyahdocs" target="_blank" rel="noopener noreferrer" className="btn-secondary">
                GitHub Profile
              </Link>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
