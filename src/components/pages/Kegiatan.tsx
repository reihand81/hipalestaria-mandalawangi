import { ImageWithFallback } from '../figma/ImageWithFallback';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

export function Kegiatan() {
  const activities = [
    {
      id: 1,
      title: 'Pendakian Gunung Semeru',
      date: '15-17 Desember 2025',
      location: 'Jawa Timur',
      participants: '25 peserta',
      duration: '3 hari 2 malam',
      image: 'https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Pendakian ke puncak tertinggi Pulau Jawa dengan pemandangan sunrise yang menakjubkan',
      status: 'Pendaftaran Dibuka'
    },
    {
      id: 2,
      title: 'Program Konservasi Hutan',
      date: '22-23 Desember 2025',
      location: 'Mandalawangi, Jawa Barat',
      participants: '40 peserta',
      duration: '2 hari',
      image: 'https://images.unsplash.com/photo-1762944083591-9303fbb42fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MXx8fHwxNzYzMTI2NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Penanaman 1000 pohon dan pembersihan area hutan di kawasan Mandalawangi',
      status: 'Pendaftaran Dibuka'
    },
    {
      id: 3,
      title: 'Eksplorasi Air Terjun',
      date: '5-6 Januari 2026',
      location: 'Bandung Selatan',
      participants: '20 peserta',
      duration: '2 hari 1 malam',
      image: 'https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Menjelajahi air terjun tersembunyi dengan trekking dan cliff jumping',
      status: 'Segera Dibuka'
    },
    {
      id: 4,
      title: 'Camping Adventure',
      date: '12-14 Januari 2026',
      location: 'Rancabali, Jawa Barat',
      participants: '30 peserta',
      duration: '3 hari 2 malam',
      image: 'https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Berkemah di kawasan pegunungan dengan berbagai kegiatan outdoor',
      status: 'Segera Dibuka'
    },
    {
      id: 5,
      title: 'Pelatihan Survival',
      date: '20-21 Januari 2026',
      location: 'Basecamp Hipalestaria',
      participants: '15 peserta',
      duration: '2 hari 1 malam',
      image: 'https://images.unsplash.com/photo-1669768185505-8c611f00c088?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxoaWtpbmclMjBhZHZlbnR1cmV8ZW58MXx8fHwxNzYzMTUwMzczfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Pelatihan dasar survival dan pertolongan pertama di alam terbuka',
      status: 'Segera Dibuka'
    },
    {
      id: 6,
      title: 'Bersih-Bersih Gunung',
      date: '27-28 Januari 2026',
      location: 'Gunung Papandayan',
      participants: '50 peserta',
      duration: '2 hari',
      image: 'https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      description: 'Aksi bersih-bersih sampah di jalur pendakian Gunung Papandayan',
      status: 'Segera Dibuka'
    }
  ];

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-[60vh] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Activities"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/40"></div>
        </div>
        
        <div className="relative z-10 container mx-auto text-center text-white px-4">
          <h1 className="text-5xl md:text-6xl mb-6 tracking-wide">
            <span className="font-light">KEGIATAN</span>{' '}
            <span className="font-normal">KAMI</span>
          </h1>
          <p className="text-lg md:text-xl max-w-3xl mx-auto opacity-90">
            Ikuti berbagai kegiatan petualangan dan konservasi alam bersama Hipalestaria Mandalawangi
          </p>
        </div>

        {/* Torn Paper Effect */}
        <div className="absolute bottom-0 left-0 right-0 z-10">
          <svg className="w-full h-12 md:h-20 fill-white" preserveAspectRatio="none" viewBox="0 0 1200 120" xmlns="http://www.w3.org/2000/svg">
            <path d="M0 120L50 110C100 100 200 80 300 75C400 70 500 80 600 85C700 90 800 90 900 85C1000 80 1100 70 1150 65L1200 60V120H1150C1100 120 1000 120 900 120C800 120 700 120 600 120C500 120 400 120 300 120C200 120 100 120 50 120H0Z" />
          </svg>
        </div>
      </section>

      {/* Activities Grid */}
      <section className="py-20 px-4">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {activities.map((activity) => (
              <div key={activity.id} className="bg-white shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                <div className="relative h-48">
                  <ImageWithFallback
                    src={activity.image}
                    alt={activity.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute top-4 right-4 bg-white text-slate-800 px-3 py-1 text-xs uppercase tracking-wider">
                    {activity.status}
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="mb-3 uppercase tracking-wider">{activity.title}</h3>
                  <p className="text-slate-600 text-sm mb-4">{activity.description}</p>
                  
                  <div className="space-y-2 mb-4">
                    <div className="flex items-center text-slate-600 text-sm">
                      <Calendar size={16} className="mr-2 text-slate-400" />
                      {activity.date}
                    </div>
                    <div className="flex items-center text-slate-600 text-sm">
                      <MapPin size={16} className="mr-2 text-slate-400" />
                      {activity.location}
                    </div>
                    <div className="flex items-center text-slate-600 text-sm">
                      <Users size={16} className="mr-2 text-slate-400" />
                      {activity.participants}
                    </div>
                    <div className="flex items-center text-slate-600 text-sm">
                      <Clock size={16} className="mr-2 text-slate-400" />
                      {activity.duration}
                    </div>
                  </div>
                  
                  <button className="w-full bg-slate-800 text-white py-2 hover:bg-slate-700 transition-colors uppercase tracking-wider text-sm">
                    Daftar Sekarang
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto text-center max-w-6xl">
          <div className="inline-block border-2 border-slate-800 px-12 py-3 mb-6">
            <h2 className="uppercase tracking-widest">Punya Ide Kegiatan?</h2>
          </div>
          <p className="mb-8 max-w-2xl mx-auto text-slate-600">
            Kami terbuka untuk saran dan ide kegiatan baru. Hubungi kami untuk mendiskusikan kegiatan yang ingin Anda adakan bersama komunitas.
          </p>
          <button className="bg-slate-800 text-white px-10 py-4 hover:bg-slate-700 transition-colors uppercase tracking-widest">
            Hubungi Kami
          </button>
        </div>
      </section>
    </div>
  );
}
