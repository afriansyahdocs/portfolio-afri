'use client';
import { useState } from 'react';
import ProjectCard from '@/components/ProjectCard';
import ProjectModal from '@/components/ProjectModal';
import { projects } from '@/data/projects';

type Project = typeof projects[number];

export default function PortfolioPage() {
  const [selected, setSelected] = useState<Project | null>(null);

  return (
    <>
      <style>{`
        .port-page { min-height: 100vh; padding: 4.5rem 1.5rem 5rem; }
        .port-inner { max-width: 1280px; margin: 0 auto; }
        .port-eyebrow {
          display: inline-flex; align-items: center; gap: 8px;
          font-size: 0.6875rem; font-weight: 600;
          letter-spacing: 0.12em; text-transform: uppercase;
          color: #a78bfa; margin-bottom: 0.75rem;
        }
        .port-eyebrow::before {
          content: ''; display: block;
          width: 20px; height: 1.5px;
          background: linear-gradient(90deg, #7c3aed, #06b6d4);
        }
        .port-title {
          font-size: clamp(1.75rem, 4vw, 2.5rem);
          font-weight: 800; color: white;
          letter-spacing: -0.03em; margin-bottom: 0.625rem; line-height: 1.1;
        }
        .port-title span {
          background: linear-gradient(135deg, #a78bfa, #06b6d4);
          -webkit-background-clip: text; -webkit-text-fill-color: transparent;
          background-clip: text;
        }
        .port-desc {
          font-size: 0.9375rem; color: rgba(255,255,255,0.35);
          line-height: 1.7; max-width: 480px; margin-bottom: 1.25rem;
        }
        .port-count {
          display: inline-flex; align-items: center; gap: 7px;
          font-size: 0.8125rem; font-weight: 500;
          padding: 5px 14px; border-radius: 20px;
          background: rgba(124,58,237,0.1);
          border: 1px solid rgba(124,58,237,0.2);
          color: #a78bfa; margin-bottom: 3rem;
        }
        .port-grid {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(290px, 1fr));
          gap: 1.25rem;
        }
      `}</style>

      <div className="port-page">
        <div className="port-inner">
          <div className="port-eyebrow">Karya Saya</div>
          <h1 className="port-title">Project &amp; <span>Portfolio</span></h1>
          <p className="port-desc">
            Kumpulan project yang pernah saya kerjakan — dari aplikasi web hingga tools interaktif.
          </p>
          <div className="port-count">
            <svg width="14" height="14" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.25 6.75L22.5 12l-5.25 5.25m-10.5 0L1.5 12l5.25-5.25m7.5-3l-4.5 16.5" />
            </svg>
            {projects.length} Projects
          </div>

          <div className="port-grid">
            {projects.map((project) => (
              <ProjectCard
                key={project.id}
                {...project}
                onView={() => setSelected(project)}
              />
            ))}
          </div>
        </div>
      </div>

      {selected && (
        <ProjectModal
          {...selected}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}
