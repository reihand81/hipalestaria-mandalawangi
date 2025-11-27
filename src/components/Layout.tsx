import { Outlet, useLocation } from "react-router-dom";
import { Header } from "./Header";
import { Footer } from "./Footer";

export function Layout() {
  const location = useLocation();
  const currentPage =
    location.pathname === "/" ? "beranda" : location.pathname.substring(1);

  return (
    <div className="min-h-screen flex flex-col">
      <Header currentPage={currentPage} />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
