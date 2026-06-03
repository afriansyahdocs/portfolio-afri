import Image from 'next/image';

interface SkillCardProps {
  name: string;
  icon: string;
  desc: string;
}

export default function SkillCard({ name, icon, desc }: SkillCardProps) {
  return (
    <div className="bg-white overflow-hidden shadow-sm rounded-lg p-6 hover:shadow-md transition-shadow">
      <Image src={icon} alt={name} width={64} height={64} className="mb-4 object-contain" />
      <h3 className="text-lg font-semibold mb-2">{name}</h3>
      <p className="text-gray-600 text-sm">{desc}</p>
    </div>
  );
}
