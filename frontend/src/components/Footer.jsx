// src/components/Footer.jsx
import { Link } from "react-router-dom";
import { Globe, Mail } from "lucide-react";

// lucide-react dropped brand icons, so LinkedIn ships as an inline SVG.
const LinkedinIcon = ({ size = 18 }) => (
  <svg viewBox="0 0 24 24" fill="currentColor" width={size} height={size} aria-hidden="true">
    <path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z" />
  </svg>
);

export default function Footer() {
  return (
    <footer className="bg-primary text-white py-10 px-8 lg:px-16 w-full">
      <div className="grid gap-8 md:grid-cols-3 w-full">

        {/* Branding */}
        <div className="w-full">
          <h2 className="text-2xl font-bold text-accent">Bharat Sanskriti</h2>
          <p className="mt-2 text-sm text-gray-300 max-w-xs">
            Celebrating India’s rich cultural heritage, traditions, and monuments.
          </p>
        </div>

        {/* Quick Links */}
        <div className="w-full">
          <h3 className="text-lg font-semibold text-accent mb-3">Quick Links</h3>
          <ul className="space-y-2">
            <li><Link to="/" className="hover:text-accent transition-colors">Home</Link></li>
            <li><Link to="/states" className="hover:text-accent transition-colors">States and UTs</Link></li>
            <li><Link to="/heritages" className="hover:text-accent transition-colors">Heritage</Link></li>
            <li><Link to="/about" className="hover:text-accent transition-colors">About</Link></li>
          </ul>
        </div>

        {/* Contact */}
        <div className="w-full">
          <h3 className="text-lg font-semibold text-accent mb-3">Contact Us</h3>
          <p className="flex items-center gap-2 text-gray-200">
            <Mail size={16} className="text-accent shrink-0" />
            <a href="mailto:arpantech1130@gmail.com" className="hover:text-accent transition-colors break-all">
              arpantech1130@gmail.com
            </a>
          </p>

          <p className="mt-4 mb-2 text-sm text-gray-300">Follow us</p>
          <div className="flex gap-3">
            <a
              href="https://arpan-charola-dev.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Visit Arpan's website"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-colors"
            >
              <Globe size={18} />
            </a>
            <a
              href="https://www.linkedin.com/in/arpancharola/"
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Connect on LinkedIn"
              className="flex h-10 w-10 items-center justify-center rounded-full bg-white/10 hover:bg-accent hover:text-primary transition-colors"
            >
              <LinkedinIcon size={18} />
            </a>
          </div>
        </div>
      </div>

      <div className="mt-8 border-t border-gray-600 pt-4 text-center text-sm text-gray-400 w-full">
        © {new Date().getFullYear()} Bharat Sanskriti. All Rights Reserved.
      </div>
    </footer>
  );
}
