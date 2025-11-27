import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Calendar, User, ArrowRight } from 'lucide-react';

export function Artikel() {
  const articles = [
    {
      id: 1,
      title: 'Tips Mendaki Gunung untuk Pemula',
      excerpt: 'Panduan lengkap bagi Anda yang baru pertama kali mendaki gunung. Mulai dari persiapan fisik hingga perlengkapan yang harus dibawa.',
      author: 'Rizki Pratama',
      date: '10 November 2025',
      category: 'Panduan',
      image: 'https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '5 menit'
    },
    {
      id: 2,
      title: 'Pentingnya Konservasi Hutan Indonesia',
      excerpt: 'Mengapa kita harus peduli terhadap kelestarian hutan? Artikel ini membahas dampak deforestasi dan cara kita berkontribusi.',
      author: 'Siti Nurhaliza',
      date: '8 November 2025',
      category: 'Konservasi',
      image: 'https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzYzMTI1NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '7 menit'
    },
    {
      id: 3,
      title: 'Gunung-Gunung Terbaik di Jawa Barat',
      excerpt: 'Rekomendasi destinasi pendakian gunung di Jawa Barat yang wajib Anda kunjungi, lengkap dengan tingkat kesulitan dan akses.',
      author: 'Ahmad Fauzi',
      date: '5 November 2025',
      category: 'Destinasi',
      image: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '6 menit'
    },
    {
      id: 4,
      title: 'Prinsip Leave No Trace dalam Mendaki',
      excerpt: 'Pelajari prinsip-prinsip penting dalam menjaga kelestarian alam saat melakukan kegiatan outdoor. Jangan tinggalkan jejak!',
      author: 'Devi Lestari',
      date: '2 November 2025',
      category: 'Edukasi',
      image: 'https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '4 menit'
    },
    {
      id: 5,
      title: 'Fotografi Landscape: Tips & Trik',
      excerpt: 'Bagaimana cara mengabadikan keindahan alam dengan sempurna? Simak tips fotografi landscape dari fotografer profesional.',
      author: 'Budi Santoso',
      date: '30 Oktober 2025',
      category: 'Tips',
      image: 'https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '8 menit'
    },
    {
      id: 6,
      title: 'Peralatan Camping yang Wajib Dibawa',
      excerpt: 'Daftar lengkap perlengkapan camping yang essential untuk kenyamanan dan keamanan Anda di alam terbuka.',
      author: 'Rina Wijaya',
      date: '27 Oktober 2025',
      category: 'Panduan',
      image: 'https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      readTime: '6 menit'
    }
  ];

  const categories = ['Semua', 'Panduan', 'Konservasi', 'Destinasi', 'Edukasi', 'Tips'];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1762944083591-9303fbb42fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MXx8fHwxNzYzMTI2NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Articles"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-6 tracking-wide">
            <span className="font-light">ARTIKEL &</span>{' '}
            <span className="font-normal">BLOG</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Baca artikel, tips, dan panduan seputar petualangan alam dan konservasi lingkungan
          </p>
        </div>

        {/* Torn Paper Effect */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg className="w-full h-12 md:h-20 fill-white" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L50 110C100 100 200 80 300 75C400 70 500 80 600 85C700 90 800 90 900 85C1000 80 1100 70 1150 65L1200 60V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" />
          </svg>
        </div>
      </section>

      {/* Categories */}
      <section className="py-8 px-4 border-b">
        <div className="container mx-auto max-w-6xl">
          <div className="flex flex-wrap gap-4 justify-center">
            {categories.map((category) => (
              <button
                key={category}
                className="px-6 py-2 border border-slate-800 text-slate-800 hover:bg-slate-800 hover:text-white transition-colors uppercase tracking-wider text-sm"
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Article */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="bg-slate-50 overflow-hidden grid grid-cols-1 lg:grid-cols-2">
            <div className="relative h-96 lg:h-auto">
              <ImageWithFallback
                src={articles[0].image}
                alt={articles[0].title}
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 left-4 bg-white text-slate-800 px-4 py-1 text-xs uppercase tracking-wider">
                Featured
              </div>
            </div>
            
            <div className="p-8 lg:p-12 flex flex-col justify-center">
              <div className="inline-block text-slate-800 mb-4 text-xs uppercase tracking-wider">{articles[0].category}</div>
              <h2 className="mb-4">{articles[0].title}</h2>
              <p className="text-slate-600 mb-6">{articles[0].excerpt}</p>
              
              <div className="flex items-center text-slate-500 text-xs mb-6 uppercase tracking-wider">
                <User size={14} className="mr-2" />
                <span className="mr-4">{articles[0].author}</span>
                <Calendar size={14} className="mr-2" />
                <span className="mr-4">{articles[0].date}</span>
                <span>{articles[0].readTime}</span>
              </div>
              
              <button className="flex items-center text-slate-800 hover:text-slate-600 uppercase tracking-wider text-sm">
                Baca Selengkapnya <ArrowRight size={20} className="ml-2" />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Articles Grid */}
      <section className="pb-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {articles.slice(1).map((article) => (
              <article key={article.id} className="bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={article.image}
                    alt={article.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 left-4 bg-white text-slate-800 px-3 py-1 text-xs uppercase tracking-wider">
                    {article.category}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="mb-3 uppercase tracking-wider">{article.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{article.excerpt}</p>
                  
                  <div className="flex items-center text-slate-500 text-xs mb-4 uppercase tracking-wider">
                    <User size={14} className="mr-1" />
                    <span className="mr-3">{article.author}</span>
                    <Calendar size={14} className="mr-1" />
                    <span className="mr-3">{article.date}</span>
                    <span>{article.readTime}</span>
                  </div>
                  
                  <button className="flex items-center text-slate-800 hover:text-slate-600 text-xs uppercase tracking-wider">
                    Baca Artikel <ArrowRight size={14} className="ml-2" />
                  </button>
                </div>
              </article>
            ))}
          </div>

          <div className="text-center mt-12">
            <button className="bg-slate-800 text-white px-10 py-4 hover:bg-slate-700 transition-colors uppercase tracking-widest">
              Muat Lebih Banyak
            </button>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="py-20 px-4 bg-slate-900 text-white">
        <div className="container mx-auto text-center max-w-6xl">
          <div className="inline-block border-2 border-white px-12 py-3 mb-6">
            <h2 className="uppercase tracking-widest">Berlangganan Newsletter</h2>
          </div>
          <p className="mb-8 max-w-2xl mx-auto opacity-90">
            Dapatkan artikel terbaru, tips petualangan, dan informasi kegiatan langsung ke email Anda
          </p>
          <div className="max-w-md mx-auto flex gap-4">
            <input
              type="email"
              placeholder="Email Anda"
              className="flex-1 px-4 py-3 text-slate-900 uppercase tracking-wider text-sm"
            />
            <button className="bg-white text-slate-900 px-6 py-3 hover:bg-slate-100 transition-colors uppercase tracking-widest text-sm">
              Subscribe
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
