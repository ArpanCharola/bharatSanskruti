import type { Metadata } from "next";
import Link from "next/link";
import { StatePatch } from "@/components/StatePatch";

export const metadata: Metadata = { title: "Page not found" };

export default function NotFound() {
  return (
    <div className="wrap grid min-h-[78svh] items-center gap-10 py-16 lg:grid-cols-2">
      <div>
        <h1 className="title-xl">Page not found</h1>
        <Link href="/" className="label-btn btn-rani mt-10">Home</Link>
      </div>
      <StatePatch slug="rajasthan" className="patch-in mx-auto max-h-[56svh] w-full max-w-xl" />
    </div>
  );
}
