import type { Metadata } from "next";
import { ProfileCard } from "@/components/ProfileCard";

export const metadata: Metadata = { title: "My Profile", robots: { index: false } };

export default function Page() {
  return (
    <div className="cloth-night grid min-h-[78svh] place-items-center px-5 py-16 [--weave:1.6]">
      <ProfileCard />
    </div>
  );
}
