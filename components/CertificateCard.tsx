import Image from 'next/image';
import Link from 'next/link';

interface CertificateCardProps {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
}

export default function CertificateCard({ title, issuer, date, image, link }: CertificateCardProps) {
  const CardContent = (
    <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group">
      <div className="relative w-full h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
      </div>
      <div className="p-5">
        <h3 className="text-base font-semibold text-gray-800 mb-1">{title}</h3>
        <p className="text-blue-600 text-sm font-medium">{issuer}</p>
        <p className="text-gray-400 text-xs mt-1">{date}</p>
        {link && (
          <span className="inline-block mt-3 text-xs text-blue-500 hover:underline">
            Lihat Sertifikat →
          </span>
        )}
      </div>
    </div>
  );

  if (link) {
    return (
      <Link href={link} target="_blank" rel="noopener noreferrer">
        {CardContent}
      </Link>
    );
  }

  return CardContent;
}
