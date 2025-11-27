import { Instagram, Facebook, Twitter, Youtube } from "lucide-react";
import { useNavigate } from "react-router-dom";

export function Footer() {
  const navigate = useNavigate();

  const handleNavigate = (path: string) => {
    navigate(path);
  };

  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
          <div>
            <h3 className="mb-4 uppercase tracking-wider">Tentang Kami</h3>
            <button
              onClick={() => handleNavigate("/tentang")}
              className="text-slate-400 text-sm leading-relaxed hover:text-white transition-colors text-left"
            >
              Hipalestaria Mandalawangi adalah komunitas pecinta alam yang
              berkomitmen untuk melestarikan alam Indonesia.
            </button>
          </div>

          <div>
            <h3 className="mb-4 uppercase tracking-wider">Kontak</h3>
            <p className="text-slate-400 text-sm leading-relaxed">
              Email: info@hipalestaria.org
              <br />
              Telp: +62 812-3456-7890
              <br />
              Mandalawangi, Jawa Barat
            </p>
          </div>

          <div>
            <h3 className="mb-4 uppercase tracking-wider">Link Cepat</h3>
            <ul className="text-slate-400 text-sm space-y-2">
              <li>
                <button
                  onClick={() => handleNavigate("/kegiatan")}
                  className="hover:text-white transition-colors"
                >
                  Program Konservasi
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/kegiatan")}
                  className="hover:text-white transition-colors"
                >
                  Jadwal Pendakian
                </button>
              </li>
              <li>
                <button
                  onClick={() => handleNavigate("/tentang")}
                  className="hover:text-white transition-colors"
                >
                  Volunteer
                </button>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="mb-4 uppercase tracking-wider">Ikuti Kami</h3>
            <div className="flex space-x-4">
              <a href="#" className="hover:text-slate-300 transition-colors">
                <Instagram size={20} />
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                <Facebook size={20} />
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                <Twitter size={20} />
              </a>
              <a href="#" className="hover:text-slate-300 transition-colors">
                <Youtube size={20} />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-800 pt-8 text-center text-slate-500 text-sm">
          <p>&copy; 2025 Hipalestaria Mandalawangi. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
