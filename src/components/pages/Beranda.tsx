import { ImageWithFallback } from "../figma/ImageWithFallback";
import { ChevronDown } from "lucide-react";

export function Beranda() {
  const scrollToContent = () => {
    window.scrollTo({
      top: window.innerHeight,
      behavior: "smooth",
    });
  };

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: "smooth", block: "start" });
    } else {
      // fallback: navigate to halaman tentang jika section tidak ada
      if (id === "tentang") {
        window.location.href = "/tentang";
      }
    }
  };

  const btnBase =
    "min-w-[150px] md:min-w-xs text-xs md:text-md h-12 py-2 px-2 text-center uppercase tracking-wider transition-colors";
  const btnBase2 =
    "min-w-[120px] md:min-w-[180px] text-xs md:text-md h-12 py-2 px-2 text-center uppercase tracking-wider transition-colors";
  const headingStyle =
    "inline-block border-2 border-slate-800 px-3 py-3 min-w-xs md:min-w-md text-center";
  const headingText = "uppercase tracking-widest text-xs md:text-xl";

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1604223190546-a43e4c7f29d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGxhbmRzY2FwZXxlbnwxfHx8fDE3NjMwODQxMzZ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Mountain Landscape"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30"></div>
        </div>

        <div className="relative z-10 text-center text-white px-4 max-w-4xl mx-auto">
          <h1 className="mb-4 tracking-wide">
            <span className="text-md md:text-xl lg:text-4xl font-light">
              HIMPUNAN PENCINTA KELESTARIAN ALAM
            </span>
            <br />
            <span className="font-bold text-3xl md:text-4xl lg:text-7xl">
              MANDALAWANGI
            </span>
          </h1>
          <p className="text-lg md:text-xl mb-12 max-w-2xl mx-auto opacity-90 font-thin">
            SMK Merdeka Bandung <br /> Est. '79/84
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <button
              onClick={() => scrollToSection("tentang")}
              className={`${btnBase2} bg-white text-slate-800 hover:bg-slate-100`}
            >
              SELENGKAPNYA
            </button>
            <button
              onClick={() => scrollToSection("kontak")}
              className={`${btnBase2} bg-white/20 backdrop-blur-sm text-white border border-white/40 hover:bg-white/10`}
            >
              KONTAK KAMI
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={scrollToContent}
          className="absolute bottom-1 left-1/2 -translate-x-1/2 z-10 text-white animate-bounce"
        >
          <ChevronDown size={40} strokeWidth={1.5} />
        </button>
      </section>

      {/* Friendly Wildlife Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className={`${headingStyle}`}>
              <h2 className={`${headingText}`}>Sekilas</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Image */}
            <div className="lg:col-span-5">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1501446529957-6226bd447c46?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBwaG90b2dyYXBoeXxlbnwxfHx8fDE3NjMwOTUzOTB8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Lake and Mountains"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Center Text */}
            <div className="lg:col-span-7 flex flex-col justify-between h-full">
              <div className="space-y-4 text-slate-700 mb-6">
                <p>
                  Destinasi wisata alam populer cenderung terkonsentrasi di
                  wilayah utara, dimana aksesnya lebih mudah dijangkau. Wilayah
                  utara juga jauh lebih hangat dibandingkan dengan dataran
                  tinggi selatan yang cenderung sejuk bahkan di musim panas.
                </p>
                <p>
                  Beberapa tempat wisata terkenal di kawasan Mandalawangi
                  termasuk danau yang indah, spot panjat tebing yang menantang,
                  dan kawasan hutan yang asri. Petualang yang lebih berani
                  mungkin ingin mengunjungi danau-danau terpencil atau puncak
                  gunung yang menantang.
                </p>
              </div>

              <div className="text-center">
                <button
                  onClick={() => scrollToSection("tentang")}
                  className={`${btnBase} bg-slate-400 hover:bg-slate-500 text-white`}
                >
                  Selengkapnya
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Feautured Article Section */}
      <section className="py-20 px-4 bg-slate-50">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className={`${headingStyle}`}>
              <h2 className={`${headingText}`}>Artikel Pilihan</h2>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="relative h-96 overflow-hidden group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1669291480580-91b09ac96d2a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb3VudGFpbiUyMGZvcmVzdCUyMG5hdHVyZXxlbnwxfHx8fDE3NjMxNTAzNzN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Mountain hiking"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="uppercase tracking-wider mb-2">
                  Pendakian Gunung
                </h3>
                <p className="text-sm opacity-90">
                  Jelajahi puncak-puncak tertinggi Indonesia
                </p>
              </div>
            </div>

            <div className="relative h-96 overflow-hidden group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1762944083591-9303fbb42fe6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxuYXR1cmUlMjBjb25zZXJ2YXRpb258ZW58MXx8fHwxNzYzMTI2NzI0fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Conservation"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="uppercase tracking-wider mb-2">
                  Konservasi Alam
                </h3>
                <p className="text-sm opacity-90">
                  Berpartisipasi dalam program pelestarian
                </p>
              </div>
            </div>

            <div className="relative h-96 overflow-hidden group">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1719466328694-7e2ab909ee6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxjYW1waW5nJTIwb3V0ZG9vcnxlbnwxfHx8fDE3NjMxMTczMDV8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Camping"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
              <div className="absolute bottom-0 left-0 right-0 p-6 text-white">
                <h3 className="uppercase tracking-wider mb-2">
                  Camping Adventure
                </h3>
                <p className="text-sm opacity-90">
                  Nikmati pengalaman berkemah di alam
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Statistics Section */}
      <section className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 text-center">
            <div className="p-8">
              <div className="text-5xl mb-4 text-slate-800">300+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">
                Anggota
              </p>
            </div>
            <div className="p-8">
              <div className="text-5xl mb-4 text-slate-800">150+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">
                Angkatan
              </p>
            </div>
            <div className="p-8">
              <div className="text-5xl mb-4 text-slate-800">10+</div>
              <p className="text-slate-600 uppercase tracking-wider text-sm">
                Tahun Berdiri
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-32 px-4 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <ImageWithFallback
            src="https://images.unsplash.com/photo-1610044847457-f6aabcbb67d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx3YXRlcmZhbGwlMjBuYXR1cmV8ZW58MXx8fHwxNzYzMTEwNTExfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
            alt="Waterfall"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/50"></div>
        </div>

        <div className="relative z-10 container mx-auto text-center text-white">
          <h2 className="text-4xl md:text-5xl mb-6 tracking-wide">
            <span className="font-light">JOIN US</span>{" "}
            <span className="font-normal">TODAY</span>
          </h2>
          <p className="text-lg mb-12 max-w-2xl mx-auto opacity-90">
            Mari bersama-sama menjaga kelestarian alam Indonesia. Setiap langkah
            kecil Anda membuat perbedaan besar.
          </p>
          <button
            className={`${btnBase} center bg-white text-slate-800 hover:bg-slate-100`}
          >
            INFORMASI PENDAFTARAN
          </button>
        </div>
      </section>

      {/* Kontak Section */}
      <section id="kontak" className="py-20 px-4 bg-white">
        <div className="container mx-auto max-w-6xl">
          <div className="text-center mb-16">
            <div className={`${headingStyle}`}>
              <h2 className={`${headingText}`}>KONTAK</h2>
            </div>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
            {/* Left Column - Contact Info & Form */}
            <div className="flex flex-col col-span-3">
              <h3 className="text-xl font-thin mb-6">Lokasi Kami</h3>
              <div className="w-full h-96 rounded-lg overflow-hidden shadow-md flex-1">
                <iframe
                  title="Google Maps - SMK Merdeka Bandung"
                  width="100%"
                  height="100%"
                  frameBorder="0"
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2617.9456243111604!2d107.63290030013516!3d-6.896865725079179!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e7bac804affd%3A0xf74a3a87dac55320!2sSekolah%20Menengah%20Kejuruan%20Merdeka%20Bandung!5e1!3m2!1sid!2sid!4v1763170762924!5m2!1sid!2sid"
                  allowFullScreen={false}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                />
              </div>
            </div>
            {/* Right Column - Google Maps */}
            <div className="col-span-2">
              <div className="space-y-4 mb-2">
                <p className="text-xl font-thin">Alamat</p>
                <p className="font-thin">
                  Sekolah Menengah Kejuruan Merdeka Bandung <br /> Jl. Pahlawan
                  No.54, Neglasari, Kec. Cibeunying Kaler, Kota Bandung, Jawa
                  Barat 40124
                </p>
                <p className="text-xl font-thin mt-6">Email</p>
                <p className="font-thin">
                  Hipalestaria Mandalawangi <br />
                  info@mandalawangi.example
                </p>
                <p className="text-xl font-thin mt-6">
                  Contact Person WhatsApp
                </p>
                <p className="font-thin">
                  Nama <br />
                  +62 812 3456 7890
                </p>
              </div>

              <div>
                <h3 className="text-xl font-thin mt-6">Kirim Pesan</h3>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    // simple feedback — integrasi backend bisa ditambahkan
                    alert("Pesan terkirim. Terima kasih!");
                    (e.target as HTMLFormElement).reset();
                  }}
                  className="space-y-3"
                >
                  <input
                    required
                    name="name"
                    placeholder="Nama"
                    className="w-full border border-slate-200 px-3 py-2 rounded"
                  />
                  <input
                    required
                    name="email"
                    type="email"
                    placeholder="Email"
                    className="w-full border border-slate-200 px-3 py-2 rounded"
                  />
                  <textarea
                    required
                    name="message"
                    placeholder="Pesan"
                    className="w-full border border-slate-200 px-3 py-2 rounded h-32"
                  />
                  <div>
                    <button
                      type="submit"
                      className={`${btnBase} bg-slate-700 text-white`}
                    >
                      Kirim Pesan
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section id="faq" className="pb-16 px-4 bg-slate-50">
        <div className="container mx-auto max-w-4xl">
          <div className="text-center mb-8">
            <h2 className="text-xl font-thin">FAQ</h2>
          </div>
          <div className="space-y-4">
            <details className="p-4 bg-white border rounded">
              <summary className="font-medium">
                Bagaimana cara bergabung?
              </summary>
              <p className="mt-2 text-slate-600">
                Jika anda adalah siswa SMK Merdeka Bandung, maka anda dapat
                datang ke sekretariat Mandalawangi untuk menanyakan secara
                langsung kepada pengurus Mandalawangi untuk medapatkan informasi
                lebih lanjut.
                <br />
                Jika anda adalah bukan siswa SMK Merdeka Bandung, maka anda
                tidak dapat bergabung.
              </p>
            </details>
            <details className="p-4 bg-white border rounded">
              <summary className="font-medium">
                Apakah saja kegiatan yang dilakukan Mandalawangi?
              </summary>
              <p className="mt-2 text-slate-600">
                Mandalawangi melakukan kegiatan utama seperti pendakian gunung,
                pemanjatan tebing, olah raga arus deras, susur gua, susur
                pantai, dan kegiatan perjalanan alam lainnya.
                <br />
                Selain itu ada juga kegiatan lain seperti konservasi alam,
                bantuan kemanusiaan, kegiatan internal, dan lain lainnya.
              </p>
            </details>
          </div>
        </div>
      </section>
    </div>
  );
}
