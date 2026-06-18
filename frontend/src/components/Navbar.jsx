// src/components/Navbar.jsx
import { useState, useEffect, useRef } from "react";
import { Link, useLocation } from "react-router-dom";
import { ChevronDown, Menu, X } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import logo from "../assets/logo.png";

const MORE_LINKS = [
  { to: "/heritages", label: "Heritage" },
  { to: "/traditions", label: "Traditions" },
  { to: "/festivals", label: "Festivals" },
];

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const dropdownRef = useRef(null);

  const { user, logout } = useAuth();
  const location = useLocation();

  // Close the "More" dropdown when clicking outside of it.
  useEffect(() => {
    if (!dropdownOpen) return;
    function handleClickOutside(e) {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) {
        setDropdownOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [dropdownOpen]);

  // Close both menus on every route change.
  useEffect(() => {
    setDropdownOpen(false);
    setMobileOpen(false);
  }, [location.pathname]);

  return (
    <nav className="w-full fixed top-0 left-0 bg-primary text-white shadow-md z-50">
      <div className="flex justify-between items-center h-16 px-6 lg:px-12">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={logo} alt="Bharat Sanskriti Logo" className="h-8 w-8 object-contain" />
          <Link to="/" className="font-bold text-lg tracking-wide">
            Bharat Sanskriti
          </Link>
        </div>

        {/* Desktop Links */}
        <div className="hidden md:flex items-center space-x-6">
          <Link to="/" className="hover:text-accent transition-colors">Home</Link>
          <Link to="/states" className="hover:text-accent transition-colors">States and UTs</Link>
          <Link to="/risk" className="hover:text-accent transition-colors">Risk Radar</Link>
          <Link to="/culture" className="hover:text-accent transition-colors">Culture</Link>

          {/* More dropdown */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setDropdownOpen((open) => !open)}
              aria-haspopup="true"
              aria-expanded={dropdownOpen}
              className="hover:text-accent transition-colors flex items-center gap-1"
            >
              More
              <ChevronDown
                size={16}
                className={`transition-transform duration-200 ${dropdownOpen ? "rotate-180" : ""}`}
              />
            </button>

            <div
              className={`absolute right-0 mt-3 w-44 rounded-xl bg-white text-primary shadow-xl ring-1 ring-black/5 overflow-hidden origin-top-right transition duration-200 ${
                dropdownOpen
                  ? "opacity-100 scale-100 translate-y-0"
                  : "pointer-events-none opacity-0 scale-95 -translate-y-1"
              }`}
            >
              {MORE_LINKS.map((item) => (
                <Link
                  key={item.to}
                  to={item.to}
                  onClick={() => setDropdownOpen(false)}
                  className="block px-4 py-2.5 text-sm font-medium hover:bg-accent/10 hover:text-primary transition-colors"
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <Link to="/about" className="hover:text-accent transition-colors">About</Link>

          {/* User logic */}
          {user ? (
            <div className="flex items-center gap-4">
              <Link to="/profile" className="hover:text-accent font-semibold transition-colors">
                {user.username}
              </Link>
              <button
                onClick={logout}
                className="bg-red-600 px-3 py-1 rounded hover:bg-red-700 transition-colors"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link
              to="/login"
              className="bg-accent text-primary font-semibold px-4 py-1.5 rounded-lg hover:bg-yellow-400 transition-colors"
            >
              Log In / Sign Up
            </Link>
          )}
        </div>

        {/* Hamburger - Mobile */}
        <button
          className="md:hidden p-1"
          onClick={() => setMobileOpen((open) => !open)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={26} /> : <Menu size={26} />}
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="md:hidden bg-primary border-t border-white/10 px-6 py-4 space-y-1">
          {[
            { to: "/", label: "Home" },
            { to: "/states", label: "States and UTs" },
            { to: "/risk", label: "Risk Radar" },
            { to: "/culture", label: "Culture" },
          ].map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 hover:text-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}

          {/* Grouped "More" links */}
          <p className="pt-3 pb-1 text-xs uppercase tracking-wider text-white/50">Explore</p>
          {MORE_LINKS.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              onClick={() => setMobileOpen(false)}
              className="block py-2 pl-3 border-l-2 border-accent/40 hover:text-accent hover:border-accent transition-colors"
            >
              {item.label}
            </Link>
          ))}

          <div className="pt-3 mt-2 border-t border-white/10">
            <Link
              to="/about"
              onClick={() => setMobileOpen(false)}
              className="block py-2 hover:text-accent transition-colors"
            >
              About
            </Link>
            {user ? (
              <>
                <Link
                  to="/profile"
                  onClick={() => setMobileOpen(false)}
                  className="block py-2 hover:text-accent transition-colors"
                >
                  Profile ({user.username})
                </Link>
                <button
                  onClick={() => {
                    logout();
                    setMobileOpen(false);
                  }}
                  className="w-full text-left py-2 text-red-400"
                >
                  Logout
                </button>
              </>
            ) : (
              <Link
                to="/login"
                onClick={() => setMobileOpen(false)}
                className="block py-2 text-accent font-semibold"
              >
                Log In / Sign Up
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
