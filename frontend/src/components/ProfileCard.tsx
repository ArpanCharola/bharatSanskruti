"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { API_BASE_URL } from "@/lib/api";
import { useAuth, type User } from "@/lib/auth";

export function ProfileCard() {
  const { user, token, logout } = useAuth();
  const router = useRouter();
  const [full, setFull] = useState<User | null>(null);

  // Signing in only returns a token, so the email and role are asked for here.
  useEffect(() => {
    if (!token) return;
    const stop = new AbortController();
    fetch(`${API_BASE_URL}/api/auth/profile`, { headers: { Authorization: `Bearer ${token}` }, signal: stop.signal })
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => d && setFull(d.user ?? d))
      .catch(() => {});
    return () => stop.abort();
  }, [token]);

  if (!user) {
    return (
      <div className="w-full max-w-md bg-chuna p-10 text-center">
        <p className="title-md font-display">You are not logged in.</p>
        <Link href="/login" className="label-btn btn-rani mt-8">Log In</Link>
      </div>
    );
  }

  const rows = [
    ["Username", full?.username ?? user.username],
    ["Email", full?.email ?? user.email ?? "N/A"],
    ["Role", full?.role ?? user.role ?? "user"],
  ];
  return (
    <div className="w-full max-w-lg bg-chuna p-[clamp(1.6rem,5vw,3.2rem)]">
      <h1 className="text-[clamp(2.2rem,5vw,3.2rem)]">My Profile</h1>
      <dl className="mt-8">
        {rows.map(([label, value]) => (
          <div key={label} className="flex flex-wrap justify-between gap-x-6 border-b-2 border-dashed border-kajal/35 py-4 text-lg">
            <dt className="text-ash">{label}</dt>
            <dd className="break-all font-semibold">{value}</dd>
          </div>
        ))}
      </dl>
      <button type="button" className="label-btn mt-10 w-full" onClick={() => { logout(); router.push("/"); }}>Logout</button>
    </div>
  );
}
