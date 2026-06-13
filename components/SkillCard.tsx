import Image from 'next/image';

interface SkillCardProps {
  name: string;
  icon: string;
  desc: string;
}

export default function SkillCard({ name, icon, desc }: SkillCardProps) {
  return (
    <>
      <style>{`
        .skill-card {
          position: relative;
          background: rgba(255,255,255,0.03);
          border: 1px solid rgba(255,255,255,0.07);
          border-radius: 14px;
          padding: 1.5rem;
          transition: border-color 0.3s ease, background 0.3s ease, transform 0.25s ease;
          overflow: hidden;
        }
        .skill-card::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(135deg, rgba(124,58,237,0.08) 0%, rgba(6,182,212,0.04) 100%);
          opacity: 0;
          transition: opacity 0.3s ease;
          border-radius: inherit;
        }
        .skill-card:hover {
          border-color: rgba(124,58,237,0.35);
          background: rgba(255,255,255,0.05);
          transform: translateY(-3px);
        }
        .skill-card:hover::before { opacity: 1; }
        .skill-icon-wrap {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: rgba(255,255,255,0.05);
          border: 1px solid rgba(255,255,255,0.08);
          display: flex;
          align-items: center;
          justify-content: center;
          margin-bottom: 1rem;
          padding: 10px;
          transition: background 0.3s;
        }
        .skill-card:hover .skill-icon-wrap {
          background: rgba(124,58,237,0.12);
          border-color: rgba(124,58,237,0.2);
        }
        .skill-name {
          font-size: 0.9375rem;
          font-weight: 600;
          color: rgba(255,255,255,0.85);
          margin-bottom: 0.375rem;
        }
        .skill-desc {
          font-size: 0.8125rem;
          color: rgba(255,255,255,0.35);
          line-height: 1.6;
        }
      `}</style>
      <div className="skill-card">
        <div className="skill-icon-wrap">
          <Image src={icon} alt={name} width={32} height={32} style={{ objectFit: 'contain' }} />
        </div>
        <p className="skill-name">{name}</p>
        <p className="skill-desc">{desc}</p>
      </div>
    </>
  );
}
