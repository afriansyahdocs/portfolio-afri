import Image from 'next/image';
import Link from 'next/link';
import SkillCard from '@/components/SkillCard';
import { skills, technologies, databases } from '@/data/skills';

export default function Home() {
  return (
    <>
      {/* Hero Section */}
      <section className="py-16 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col-reverse md:flex-row items-center gap-8 bg-white rounded-xl shadow-sm p-8">
            <div className="md:w-1/2">
              <p className="text-gray-500 text-lg mb-1">Halo 👋</p>
              <h1 className="text-4xl font-bold text-gray-800 mb-4">Saya Afriasyah Septyarno</h1>
              <p className="text-gray-600 mb-3">
                Saya adalah seorang pengembang web yang penuh semangat dan tertarik dengan teknologi terbaru.
                Saya selalu siap menghadapi bug seperti seorang detektif yang mencari petunjuk di dalam kode.
              </p>
              <p className="text-gray-600 mb-6">
                Dalam dunia pengembangan web, saya bermain-main dengan HTML, CSS, dan JavaScript
                seperti seorang pesulap yang mengubah kode menjadi tampilan yang menakjubkan.
              </p>
              <Link
                href="/portfolio"
                className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-colors duration-300"
              >
                Lihat Portfolio Saya
              </Link>
            </div>
            <div className="md:w-1/2 flex justify-center">
              <Image
                src="/img/profile.png"
                alt="Afriasyah Septyarno"
                width={288}
                height={288}
                className="rounded-full object-cover w-64 h-64"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Keahlian</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {skills.map((skill) => (
              <SkillCard key={skill.name} {...skill} />
            ))}
          </div>
        </div>
      </section>

      {/* Technologies Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Teknologi</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {technologies.map((tech) => (
              <SkillCard key={tech.name} {...tech} />
            ))}
          </div>
        </div>
      </section>

      {/* Database Section */}
      <section className="py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6">Database</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4">
            {databases.map((db) => (
              <SkillCard key={db.name} {...db} />
            ))}
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section className="py-12 bg-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-xl shadow-sm p-8">
            <h2 className="text-3xl font-bold text-gray-800 mb-4">Hubungi Saya</h2>
            <p className="text-gray-600 mb-4">Jika Anda memiliki pertanyaan atau ingin berkomunikasi, silakan hubungi saya:</p>
            <ul className="space-y-2 text-gray-700">
              <li><span className="font-semibold">Email:</span> afriansyah1109@gmail.com</li>
              <li><span className="font-semibold">Telepon:</span> +6285861564130</li>
              <li><span className="font-semibold">Alamat:</span> Plosolor RT 02 RW 09, Plosorejo, Matesih, Karanganyar</li>
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
