import CertificateCard from '@/components/CertificateCard';
import { certificates } from '@/data/certificates';

export const metadata = {
  title: 'Sertifikat — Afriasyah Septyarno',
};

export default function CertificatesPage() {
  return (
    <div className="py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 mb-2">Sertifikat</h1>
          <p className="text-gray-600">Sertifikat pelatihan dan kursus yang telah saya selesaikan.</p>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
          {certificates.map((cert) => (
            <CertificateCard key={cert.id} {...cert} />
          ))}
        </div>
      </div>
    </div>
  );
}
