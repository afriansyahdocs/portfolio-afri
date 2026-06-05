import Image from 'next/image';
import Link from 'next/link';

interface CertificateCardProps {
  title: string;
  issuer: string;
  date: string;
  image: string;
  link: string;
  type: 'image' | 'pdf';
}

export default function CertificateCard({ title, issuer, date, image, link, type }: CertificateCardProps) {
  const href = link || image; // kalau tidak ada link, pakai file langsung

  return (
    <Link href={href} target="_blank" rel="noopener noreferrer">
      <div className="bg-white rounded-lg shadow-sm overflow-hidden hover:shadow-md transition-shadow group cursor-pointer">

        {/* Preview */}
        <div className="relative w-full h-48 overflow-hidden bg-gray-100">
          {type === 'pdf' ? (
            // Tampilan khusus PDF
            <div className="w-full h-full flex flex-col items-center justify-center bg-red-50 group-hover:bg-red-100 transition-colors">
              <svg className="w-12 h-12 text-red-500 mb-2" fill="currentColor" viewBox="0 0 24 24">
                <path d="M14 2H6a2 2 0 00-2 2v16a2 2 0 002 2h12a2 2 0 002-2V8l-6-6zm-1 1.5L18.5 9H13V3.5zM9.5 17h-1v-5h1.5c.8 0 1.5.7 1.5 1.5S10.8 15 10 15h-.5v2zm3.5 0h-1.5v-5H13c1.1 0 2 .9 2 2s-.9 3-2 3zm4-3.5h-1V15h1v1h-1v1h-1v-5h2v.5z"/>
              </svg>
              <span className="text-red-500 text-sm font-semibold">PDF</span>
              <span className="text-gray-400 text-xs mt-1">Klik untuk membuka</span>
            </div>
          ) : (
            // Tampilan gambar biasa
            <Image
              src={image}
              alt={title}
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover group-hover:scale-105 transition-transform duration-300"
            />
          )}
        </div>

        {/* Info */}
        <div className="p-5">
          <h3 className="text-base font-semibold text-gray-800 mb-1">{title}</h3>
          <p className="text-blue-600 text-sm font-medium">{issuer}</p>
          <div className="flex justify-between items-center mt-2">
            <p className="text-gray-400 text-xs">{date}</p>
            <span className={`text-xs px-2 py-1 rounded font-medium ${
              type === 'pdf'
                ? 'bg-red-100 text-red-600'
                : 'bg-green-100 text-green-600'
            }`}>
              {type === 'pdf' ? 'PDF' : 'Image'}
            </span>
          </div>
        </div>
      </div>
    </Link>
  );
}
