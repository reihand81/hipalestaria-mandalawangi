import { Routes, Route, Navigate } from "react-router-dom";
import { Layout } from "./components/Layout";
import { Beranda } from "./components/pages/Beranda";
import { Tentang } from "./components/pages/Tentang";
import { Kegiatan } from "./components/pages/Kegiatan";
import { Artikel } from "./components/pages/Artikel";
import { Galeri } from "./components/pages/Galeri";

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route path="/" element={<Beranda />} />
        <Route path="/tentang" element={<Tentang />} />
        <Route path="/kegiatan" element={<Kegiatan />} />
        <Route path="/artikel" element={<Artikel />} />
        <Route path="/galeri" element={<Galeri />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
