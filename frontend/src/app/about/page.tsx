import type { Metadata } from "next";
import Image from "next/image";
import { GithubIcon, LinkedInIcon, MailIcon } from "@/components/icons";
import { sizeOf } from "@/lib/photo";

const MISSION =
  "We're dedicated to preserving and celebrating India's rich cultural heritage through modern technology. Bharat Sanskriti connects tradition with innovation, making our ancient wisdom accessible to today's generation.";
export const metadata: Metadata = { title: "Our Mission", description: MISSION };

const TEAM = [
  {
    name: "Arpan Charola", shown: "Arpan", role: "Fullstack Developer", photo: "/site/Arpan.png", cloth: "gujarat",
    bio: "Builds Bharat Sanskriti end to end — from the MongoDB data models to the React interface you are using now. He pairs clean engineering with cultural storytelling, and obsesses over the small details that make the experience feel effortless.",
    linkedin: "https://www.linkedin.com/in/arpancharola/", github: "https://github.com/ArpanCharola", email: "mailto:arpantech1130@gmail.com",
  },
  {
    name: "Krish Vyas", shown: "Krish Vyas", role: "Strategist & Cultural Curator", photo: "/site/Krish.png", cloth: "rajasthan",
    bio: "Shapes what Bharat Sanskriti covers and why it matters — curating the heritage, traditions, and festivals featured across the site. He bridges research and product, making sure every story stays accurate and keeps India’s living culture front and center.",
    linkedin: "https://www.linkedin.com/in/krish-vyas-61a1b6251/", github: "https://github.com/Krishvyas99", email: "mailto:krissvyas999@gmail.com",
  },
];
const ICON = "grid size-12 place-items-center border-[1.5px] border-dashed border-current hover:bg-kajal hover:text-chuna";

export default function Page() {
  return (
    <>
      <header className="wrap grid gap-x-14 gap-y-8 py-16 lg:grid-cols-[1fr_1.5fr] lg:py-28">
        <div>
          <p className="text-xl text-ash">Bharat Sanskriti</p>
          <h1 className="title-lg mt-2">Our Mission</h1>
        </div>
        <p className="font-display text-[clamp(1.55rem,2.9vw,2.7rem)] leading-[1.28]">{MISSION}</p>
      </header>

      <section className="pb-24 lg:pb-36">
        <h2 className="title-lg wrap mb-12 lg:mb-16">Meet Our Team</h2>
        <ul className="space-y-16 lg:space-y-0">
          {TEAM.map((m, i) => {
            const [w, h] = sizeOf(m.photo);
            return (
              <li key={m.name} className="grid lg:grid-cols-2">
                <div className={`mat cloth-${m.cloth} ${i % 2 ? "lg:order-2" : ""}`}>
                  <figure className="w-full" style={{ maxWidth: Math.round(w * 0.98) }}>
                    <Image src={m.photo} alt={m.name} width={w} height={h} quality={72} sizes={`min(80vw, ${w}px)`} />
                  </figure>
                </div>
                <div className="flex flex-col justify-center px-[var(--gutter)] pt-10 lg:px-[clamp(2.5rem,5.5vw,6rem)] lg:py-20">
                  <h3 className="text-[clamp(2.4rem,4.4vw,4rem)]">{m.shown}</h3>
                  <p className="mt-3 text-xl font-medium text-rani">{m.role}</p>
                  <p className="lede mt-6 max-w-[52ch]">{m.bio}</p>
                  <div className="mt-8 flex gap-3">
                    <a className={ICON} href={m.linkedin} target="_blank" rel="noopener noreferrer" aria-label={`LinkedIn (${m.shown})`}><LinkedInIcon /></a>
                    <a className={ICON} href={m.github} target="_blank" rel="noopener noreferrer" aria-label={`GitHub (${m.shown})`}><GithubIcon /></a>
                    <a className={ICON} href={m.email} aria-label={`Email (${m.shown})`}><MailIcon /></a>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </section>
    </>
  );
}
