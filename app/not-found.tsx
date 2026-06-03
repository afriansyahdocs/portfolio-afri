import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center flex-grow py-24 px-4">
      <h1 className="text-9xl font-bold text-blue-600">404</h1>
      <h2 className="text-2xl font-semibold text-gray-800 mt-4 mb-2">Halaman Tidak Ditemukan</h2>
      <p className="text-gray-500 text-center mb-8">
        Halaman yang kamu cari tidak ada atau telah dipindahkan.
      </p>
      <Link
        href="/"
        className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
      >
        Kembali ke Home
      </Link>
    </div>
  );
}
