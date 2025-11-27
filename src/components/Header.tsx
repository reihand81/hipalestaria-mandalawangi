import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Menu, X, Mountain } from "lucide-react";

interface HeaderProps {
  currentPage: string;
}

export function Header({ currentPage }: HeaderProps) {
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const leftMenuItems = [
    { name: "galeri", id: "galeri" },
    { name: "kegiatan", id: "kegiatan" },
  ];

  const rightMenuItems = [
    { name: "tentang", id: "tentang" },
    { name: "artikel", id: "artikel" },
  ];

  const handleNavigation = (page: string) => {
    const path = page === "beranda" ? "/" : `/${page}`;
    navigate(path);
    setIsMenuOpen(false);
  };

  return (
    <header className="absolute top-0 left-0 right-0 z-50">
      <div className="container mx-auto px-4 py-6">
        {/* Desktop Navigation */}
        <div className="hidden md:flex items-center justify-center gap-6">
          {/* Left Menu */}
          <div className="flex gap-8">
            {leftMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`text-white hover:opacity-80 transition-opacity uppercase tracking-wider text-sm ${
                  currentPage === item.id ? "border-b border-white" : ""
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Logo */}
          <button
            onClick={() => handleNavigation("beranda")}
            className="flex flex-col items-center"
          >
            <img className="h-24" src="/logo.webp" alt="Logo" />
          </button>

          {/* Right Menu */}
          <div className="flex gap-8">
            {rightMenuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`text-white hover:opacity-80 transition-opacity uppercase tracking-wider text-sm ${
                  currentPage === item.id ? "border-b border-white" : ""
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Navigation */}
        <div className="md:hidden flex items-center justify-between">
          <button
            onClick={() => handleNavigation("beranda")}
            className="flex items-center gap-2"
          >
            <div className="w-10 h-10 bg-white/10 backdrop-blur-sm rounded-full flex items-center justify-center border border-white/30">
              <Mountain className="text-white" size={20} />
            </div>
            <div className="text-left">
              <span className="text-xs text-white uppercase">
                H i p a l e s t a r i a
              </span>
              <br />
              <span className="text-white uppercase tracking-wider">
                Mandalawangi
              </span>
            </div>
          </button>

          <button
            className="text-white"
            onClick={() => setIsMenuOpen(!isMenuOpen)}
          >
            {isMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <nav className="md:hidden mt-4 bg-black/50 backdrop-blur-md rounded-lg p-4">
            {[...leftMenuItems, ...rightMenuItems].map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavigation(item.id)}
                className={`block w-full text-left px-4 py-3 text-white hover:bg-white/10 rounded uppercase tracking-wider ${
                  currentPage === item.id ? "bg-white/20" : ""
                }`}
              >
                {item.name}
              </button>
            ))}
          </nav>
        )}
      </div>
    </header>
  );
}
