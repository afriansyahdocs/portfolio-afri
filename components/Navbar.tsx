'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { href: '/', label: 'Home' },
    { href: '/portfolio', label: 'Portfolio' },
    { href: '/certificates', label: 'Sertifikat' },
  ];

  return (
    <>
      <style>{`
        .nav-root {
          position: sticky;
          top: 0;
          z-index: 50;
          background: rgba(10, 10, 15, 0.85);
          backdrop-filter: blur(16px);
          -webkit-backdrop-filter: blur(16px);
          border-bottom: 1px solid rgba(255,255,255,0.06);
          transition: box-shadow 0.3s ease, background 0.3s ease;
        }
        .nav-root.scrolled {
          background: rgba(10, 10, 15, 0.97);
          box-shadow: 0 4px 32px rgba(0,0,0,0.5);
        }
        .brand-text {
          font-size: 1.25rem;
          font-weight: 700;
          letter-spacing: -0.02em;
          background: linear-gradient(135deg, #a78bfa 0%, #06b6d4 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          transition: opacity 0.2s;
        }
        .brand-text:hover { opacity: 0.85; }
        .nav-link {
          position: relative;
          font-size: 0.875rem;
          font-weight: 500;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          padding: 0.5rem 0;
          letter-spacing: 0.01em;
          transition: color 0.2s ease;
        }
        .nav-link::after {
          content: '';
          position: absolute;
          bottom: -2px;
          left: 0;
          right: 0;
          height: 2px;
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
          border-radius: 2px;
          transform: scaleX(0);
          transform-origin: left;
          transition: transform 0.3s cubic-bezier(0.4,0,0.2,1);
        }
        .nav-link:hover {
          color: rgba(255,255,255,0.9);
        }
        .nav-link:hover::after { transform: scaleX(1); }
        .nav-link.active {
          color: #ffffff;
        }
        .nav-link.active::after { transform: scaleX(1); }
        .hamburger {
          display: flex;
          flex-direction: column;
          gap: 5px;
          width: 24px;
          cursor: pointer;
          background: none;
          border: none;
          padding: 4px;
        }
        .hamburger span {
          display: block;
          height: 1.5px;
          background: rgba(255,255,255,0.7);
          border-radius: 2px;
          transition: all 0.3s cubic-bezier(0.4,0,0.2,1);
          transform-origin: center;
        }
        .hamburger.open span:nth-child(1) {
          transform: translateY(6.5px) rotate(45deg);
        }
        .hamburger.open span:nth-child(2) { opacity: 0; transform: scaleX(0); }
        .hamburger.open span:nth-child(3) {
          transform: translateY(-6.5px) rotate(-45deg);
        }
        .mobile-menu {
          overflow: hidden;
          transition: max-height 0.35s cubic-bezier(0.4,0,0.2,1), opacity 0.3s ease;
          max-height: 0;
          opacity: 0;
        }
        .mobile-menu.open { max-height: 300px; opacity: 1; }
        .mobile-link {
          display: block;
          font-size: 0.9375rem;
          font-weight: 500;
          color: rgba(255,255,255,0.55);
          text-decoration: none;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          transition: color 0.2s, background 0.2s;
          letter-spacing: 0.01em;
        }
        .mobile-link:hover {
          color: white;
          background: rgba(255,255,255,0.05);
        }
        .mobile-link.active {
          color: white;
          background: linear-gradient(135deg, rgba(124,58,237,0.15), rgba(6,182,212,0.1));
          border-left: 2px solid #7c3aed;
        }
      `}</style>

      <nav className={`nav-root${scrolled ? ' scrolled' : ''}`}>
        <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0 1.5rem' }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', height: '64px' }}>
            
            {/* Brand */}
            <Link href="/" className="brand-text">
              Afriasyah<span style={{ background: 'none', WebkitTextFillColor: 'rgba(255,255,255,0.4)', color: 'rgba(255,255,255,0.4)' }}> Septyarno</span>
            </Link>

            {/* Desktop Links */}
            <div style={{ display: 'flex', gap: '2.5rem', alignItems: 'center' }} className="hidden-mobile">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`nav-link${pathname === link.href ? ' active' : ''}`}
                >
                  {link.label}
                </Link>
              ))}
              <Link
                href="mailto:afriansyah1109@gmail.com"
                style={{
                  fontSize: '0.8125rem',
                  fontWeight: 600,
                  padding: '0.5rem 1.25rem',
                  borderRadius: '8px',
                  background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                  color: 'white',
                  textDecoration: 'none',
                  letterSpacing: '0.02em',
                  transition: 'opacity 0.2s, transform 0.2s',
                }}
                onMouseEnter={e => { (e.currentTarget as HTMLElement).style.opacity = '0.85'; (e.currentTarget as HTMLElement).style.transform = 'translateY(-1px)'; }}
                onMouseLeave={e => { (e.currentTarget as HTMLElement).style.opacity = '1'; (e.currentTarget as HTMLElement).style.transform = 'translateY(0)'; }}
              >
                Hire Me
              </Link>
            </div>

            {/* Hamburger */}
            <button
              className={`hamburger${isOpen ? ' open' : ''} show-mobile`}
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle navigation"
            >
              <span /><span /><span />
            </button>
          </div>

          {/* Mobile Menu */}
          <div className={`mobile-menu show-mobile${isOpen ? ' open' : ''}`}>
            <div style={{ paddingBottom: '1rem', display: 'flex', flexDirection: 'column', gap: '4px' }}>
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`mobile-link${pathname === link.href ? ' active' : ''}`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
              <div style={{ marginTop: '8px', paddingTop: '12px', borderTop: '1px solid rgba(255,255,255,0.06)' }}>
                <Link
                  href="mailto:afriansyah1109@gmail.com"
                  style={{
                    display: 'inline-block',
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    padding: '0.625rem 1.5rem',
                    borderRadius: '8px',
                    background: 'linear-gradient(135deg, #7c3aed, #06b6d4)',
                    color: 'white',
                    textDecoration: 'none',
                  }}
                  onClick={() => setIsOpen(false)}
                >
                  Hire Me
                </Link>
              </div>
            </div>
          </div>
        </div>
      </nav>

      <style>{`
        @media (min-width: 768px) {
          .hidden-mobile { display: flex !important; }
          .show-mobile { display: none !important; }
        }
        @media (max-width: 767px) {
          .hidden-mobile { display: none !important; }
          .show-mobile { display: flex !important; }
          .show-mobile.mobile-menu { display: block !important; }
        }
      `}</style>
    </>
  );
}
