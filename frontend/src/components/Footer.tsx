import Link from "next/link";
import { cacheLife } from "next/cache";
import atlas from "@/data/atlas.json";
import { GlobeIcon, LinkedInIcon } from "./icons";

const QUICK = [
  { href: "/", label: "Home" },
  { href: "/states", label: "States and UTs" },
  { href: "/heritages", label: "Heritage" },
  { href: "/about", label: "About" },
];

async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="on-dye relative bg-kajal text-chuna">
      {/* One patch for every state and union territory. */}
      <div className="flex h-16 overflow-hidden sm:h-20" aria-hidden="true">
        {atlas.map((p) => (
          <span key={p.slug} className={`cloth-${p.slug} min-w-9 flex-1 [--weave:.7]`} />
        ))}
      </div>
      <div className="wrap grid gap-x-10 gap-y-12 pb-8 pt-16 md:grid-cols-[1.6fr_1fr_1.2fr]">
        <div>
          <h2 className="title-lg">Bharat Sanskriti</h2>
          <p className="lede mt-4 max-w-[26ch] text-aasmani">Celebrating India’s rich cultural heritage, traditions, and monuments.</p>
        </div>
        <div>
          <h3 className="text-xl text-haldi">Quick Links</h3>
          <ul className="mt-4 space-y-1">
            {QUICK.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="inline-block py-1.5 text-lg">
                  <span className="thread-quiet">{l.label}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-xl text-haldi">Contact Us</h3>
          <p className="mt-4">
            <a href="mailto:arpantech1130@gmail.com" className="inline-block py-1.5 text-lg">
              <span className="thread-quiet">arpantech1130@gmail.com</span>
            </a>
          </p>
          <p className="mt-5 text-aasmani">Follow us</p>
          <div className="mt-2 flex gap-3">
            <a href="https://arpan-charola-dev.vercel.app/" target="_blank" rel="noopener noreferrer" aria-label="Visit Arpan's website" className="grid size-12 place-items-center border-[1.5px] border-dashed border-current hover:bg-haldi hover:text-kajal">
              <GlobeIcon />
            </a>
            <a href="https://www.linkedin.com/in/arpancharola/" target="_blank" rel="noopener noreferrer" aria-label="Connect on LinkedIn" className="grid size-12 place-items-center border-[1.5px] border-dashed border-current hover:bg-haldi hover:text-kajal">
              <LinkedInIcon />
            </a>
          </div>
        </div>
      </div>
      <div className="wrap pb-24 sm:pb-8">
        <div className="seam mb-5 text-chuna/40" />
        <p className="text-aasmani">
          © <Year /> Bharat Sanskriti. All Rights Reserved.
        </p>
      </div>
    </footer>
  );
}
