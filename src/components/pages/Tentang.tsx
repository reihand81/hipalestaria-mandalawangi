import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Target, Eye, Award, Users } from 'lucide-react';

export function Tentang() {
  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Mountain Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-6 tracking-wide">
            <span className="font-light">TENTANG</span>{' '}
            <span className="font-normal">KAMI</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Sebuah komunitas yang lahir dari kecintaan terhadap alam dan komitmen untuk melestarikannya
          </p>
        </div>

        {/* Torn Paper Effect */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg className="w-full h-12 md:h-20 fill-white" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L50 110C100 100 200 80 300 75C400 70 500 80 600 85C700 90 800 90 900 85C1000 80 1100 70 1150 65L1200 60V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" />
          </svg>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block border-2 border-slate-800 px-8 py-2 mb-6">
                <h2 className="uppercase tracking-widest">Cerita Kami</h2>
              </div>
              <p className="text-slate-600 mb-4">
                Hipalestaria Mandalawangi didirikan pada tahun 2015 oleh sekelompok pecinta alam yang memiliki visi yang sama: menjelajahi keindahan alam Indonesia sambil menjaga kelestariannya untuk generasi mendatang.
              </p>
              <p className="text-slate-600 mb-4">
                Nama "Mandalawangi" diambil dari salah satu gunung di Jawa Barat yang menjadi tempat perjalanan pertama kami. Sejak saat itu, kami telah melakukan ratusan pendakian, program konservasi, dan kegiatan edukasi lingkungan.
              </p>
              <p className="text-slate-600">
                Dengan lebih dari 500 anggota aktif, kami terus berkembang dan berkomitmen untuk menjadi garda terdepan dalam pelestarian alam Indonesia.
              </p>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hiking"
                className="w-full h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzYzMTI1NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Forest"
                className="w-full h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Waterfall"
                className="w-full h-48 object-cover rounded-lg"
              />
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Camping"
                className="w-full h-48 object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Vision & Mission */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
            <div className="bg-white p-8 shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 mb-6">
                <Eye className="text-slate-800" size={32} />
              </div>
              <div className="inline-block border-2 border-slate-800 px-6 py-1 mb-4">
                <h2 className="uppercase tracking-widest">Visi Kami</h2>
              </div>
              <p className="text-slate-600">
                Menjadi komunitas pecinta alam terdepan di Indonesia yang menginspirasi dan memberdayakan masyarakat untuk mencintai dan melestarikan alam, serta menciptakan generasi yang peduli terhadap kelestarian lingkungan.
              </p>
            </div>

            <div className="bg-white p-8 shadow-sm">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-slate-100 mb-6">
                <Target className="text-slate-800" size={32} />
              </div>
              <div className="inline-block border-2 border-slate-800 px-6 py-1 mb-4">
                <h2 className="uppercase tracking-widest">Misi Kami</h2>
              </div>
              <ul className="text-slate-600 space-y-2">
                <li>• Mengadakan kegiatan petualangan alam yang edukatif dan berkelanjutan</li>
                <li>• Melakukan program konservasi dan rehabilitasi lingkungan</li>
                <li>• Mengedukasi masyarakat tentang pentingnya pelestarian alam</li>
                <li>• Membangun komunitas pecinta alam yang solid dan bertanggung jawab</li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className="inline-block border-2 border-slate-800 px-12 py-3">
              <h2 className="uppercase tracking-widest">Pencapaian Kami</h2>
            </div>
            <p className="text-slate-600 max-w-2xl mx-auto">
              Perjalanan kami dalam menjaga kelestarian alam Indonesia
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center p-8 bg-slate-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white mb-4">
                <Users className="text-slate-800" size={32} />
              </div>
              <div className="text-5xl mb-2 text-slate-800">500+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">Anggota Aktif</p>
            </div>

            <div className="text-center p-8 bg-slate-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white mb-4">
                <Award className="text-slate-800" size={32} />
              </div>
              <div className="text-5xl mb-2 text-slate-800">150+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">Kegiatan Konservasi</p>
            </div>

            <div className="text-center p-8 bg-slate-50">
              <div className="inline-flex items-center justify-center w-16 h-16 bg-white mb-4">
                <Target className="text-slate-800" size={32} />
              </div>
              <div className="text-5xl mb-2 text-slate-800">50+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">Puncak yang Didaki</p>
            </div>
          </div>
        </div>
      </section>

      {/* Team Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNjMxMjU2NDd8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Forest"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>
        
        <div className="relative z-10 container mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6 tracking-wide">
            <span className="font-light">BERGABUNGLAH</span>{' '}
            <span className="font-normal">DENGAN KAMI</span>
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90">
            Kami selalu terbuka untuk anggota baru yang memiliki passion terhadap alam dan lingkungan. Mari bersama-sama menjaga kelestarian alam Indonesia.
          </p>
          <button className="bg-white text-slate-800 px-10 py-4 hover:bg-slate-100 transition-colors uppercase tracking-widest">
            Daftar Sekarang
          </button>
        </div>
      </section>
    </div>
  );
}
