import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import Breadcrumbs from "../components/Breadcrumbs";
import ScrollToTop from "../components/ScrollToTop";
import { useLocation, Outlet } from "react-router-dom";

export default function MainLayout() {
  const location = useLocation();
  const isHomePage = location.pathname === "/";

  return (
    <div className="flex flex-col min-h-screen">
      <ScrollToTop />
      <Navbar />
      {/* pt-16 clears the fixed h-16 navbar so page content is never hidden under it.
          Home opts out (it manages its own full-viewport hero offset). */}
      <div className={`flex-1 flex flex-col ${isHomePage ? "" : "pt-16"}`}>
        {!isHomePage && <Breadcrumbs />}
        <main className="flex-1">
          <Outlet />   {/* 👈 renders Home, HeritagesList, etc. */}
        </main>
      </div>
      <Footer />
    </div>
  );
}
