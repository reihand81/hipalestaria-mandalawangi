import { ImageWithFallback } from '../figma/ImageWithFallback';
import { useState } from 'react';
import { X } from 'lucide-react';

export function Galeri() {
  const [selectedImage, setSelectedImage] = useState<string | null>(null);

  const galleries = [
    {
      id: 1,
      title: 'Pendakian Gunung Semeru 2024',
      images: [
        'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ]
    },
    {
      id: 2,
      title: 'Program Konservasi Hutan',
      images: [
        'https://images.unsplash.com/photo-1762944083591-9303fbb42fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MXx8fHwxNzYzMTI2NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzYzMTI1NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ]
    },
    {
      id: 3,
      title: 'Camping & Adventure',
      images: [
        'https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
        'https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      ]
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Gallery"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-6 tracking-wide">
            <span className="font-light">GALERI</span>{' '}
            <span className="font-normal">FOTO</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Dokumentasi perjalanan dan kegiatan Hipalestaria Mandalawangi
          </p>
        </div>

        {/* Torn Paper Effect */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg className="w-full h-12 md:h-20 fill-white" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L50 110C100 100 200 80 300 75C400 70 500 80 600 85C700 90 800 90 900 85C1000 80 1100 70 1150 65L1200 60V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" />
          </svg>
        </div>
      </section>

      {/* Gallery Collections */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl space-y-20">
          {galleries.map((gallery) => (
            <div key={gallery.id}>
              <div className="inline-block border-2 border-slate-800 px-8 py-2 mb-8">
                <h2 className="uppercase tracking-widest">{gallery.title}</h2>
              </div>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {gallery.images.map((image, index) => (
                  <div
                    key={index}
                    className="relative h-80 overflow-hidden cursor-pointer group"
                    onClick={() => setSelectedImage(image)}
                  >
                    <ImageWithFallback
                      src={image}
                      alt={`${gallery.title} ${index + 1}`}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                      <span className="text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300 uppercase tracking-wider text-sm">
                        Klik untuk memperbesar
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Masonry Grid - Additional Photos */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-12">
            <div className="inline-block border-2 border-slate-800 px-12 py-3">
              <h2 className="uppercase tracking-widest">Foto Lainnya</h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            <div className="h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Nature"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64 sm:col-span-1 lg:col-span-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mountain"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Waterfall"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64 sm:col-span-2 lg:col-span-1">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Camping"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64 lg:col-span-2">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Nature"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzYzMTI1NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Forest"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1519111275132-f37bc7867081?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxmb3Jlc3QlMjBzdW5zZXR8ZW58MXx8fHwxNzYzMTI1NjQ3fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
            <div className="h-64">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Hiking"
                className="w-full h-full object-cover cursor-pointer hover:opacity-90 transition-opacity"
                onClick={() => setSelectedImage('https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral')}
              />
            </div>
          </div>
        </div>
      </section>

      {/* Lightbox Modal */}
      {selectedImage && (
        <div 
          className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4"
          onClick={() => setSelectedImage(null)}
        >
          <button 
            className="absolute top-4 right-4 text-white hover:text-slate-300"
            onClick={() => setSelectedImage(null)}
          >
            <X size={32} />
          </button>
          <ImageWithFallback
            src={selectedImage}
            alt="Selected"
            className="max-w-full max-h-full object-contain"
          />
        </div>
      )}

      {/* Upload CTA */}
      <section className="py-20 px-4">
        <div className="container mx-auto text-center max-w-6xl">
          <div className="inline-block border-2 border-slate-800 px-12 py-3 mb-6">
            <h2 className="uppercase tracking-widest">Punya Foto Menarik?</h2>
          </div>
          <p className="mb-8 max-w-2xl mx-auto text-slate-600">
            Bagikan momen petualangan Anda bersama kami. Kirim foto-foto terbaik Anda untuk ditampilkan di galeri kami.
          </p>
          <button className="bg-slate-800 text-white px-10 py-4 hover:bg-slate-700 transition-colors uppercase tracking-widest">
            Kirim Foto
          </button>
        </div>
      </section>
    </div>
  );
}
