"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState, type FormEvent } from "react";
import { API_BASE_URL } from "@/lib/api";
import { useAuth } from "@/lib/auth";
import { EyeIcon } from "./icons";

type Notice = { text: string; good: boolean } | null;

const COPY = {
  login: { send: "Log In", busy: "Signing in…", user: "Your username", pass: "Your password", ask: "Don't have an account?", other: "Create an Account", href: "/signup" },
  signup: { send: "Sign Up", busy: "Creating account…", user: "Choose a username", pass: "Create a password", ask: "Already have an account?", other: "Log In", href: "/login" },
};

export function AuthForm({ mode }: { mode: "login" | "signup" }) {
  const copy = COPY[mode];
  const router = useRouter();
  const { login } = useAuth();
  const [show, setShow] = useState(false);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState<Notice>(null);
  const later = useRef<ReturnType<typeof setTimeout>>(undefined);
  useEffect(() => () => clearTimeout(later.current), []);

  async function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = Object.fromEntries(new FormData(e.currentTarget)) as Record<string, string>;
    setNotice(null);
    setBusy(true);
    try {
      const res = await fetch(`${API_BASE_URL}/api/auth/${mode}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      const data = await res.json().catch(() => ({}));
      if (mode === "login") {
        if (res.ok && data.token) {
          login({ username: form.username }, data.token);
          router.push("/");
        } else setNotice({ text: data.message || "Invalid username or password.", good: false });
      } else if (res.ok) {
        setNotice({ text: data.message || "Account created! Redirecting to login…", good: true });
        later.current = setTimeout(() => router.push("/login"), 1500);
      } else setNotice({ text: data.message || "Signup failed. Please try again.", good: false });
    } catch {
      setNotice({ text: mode === "login" ? "Login failed due to a network or server error." : "Signup failed. Please try again.", good: false });
    } finally {
      setBusy(false);
    }
  }

  return (
    <>
      {notice && (
        <p role="alert" className={`mt-7 border-l-4 px-4 py-3 ${notice.good ? "border-mor bg-aasmani/40" : "border-rani bg-gulabi/50"}`}>{notice.text}</p>
      )}
      <form onSubmit={submit} className="mt-8 space-y-5" aria-busy={busy}>
        <div>
          <label htmlFor="username" className="mb-1.5 block font-medium">Username</label>
          <input id="username" name="username" type="text" placeholder={copy.user} required autoComplete="username" autoCapitalize="none" spellCheck={false} className="field" />
        </div>
        {mode === "signup" && (
          <div>
            <label htmlFor="email" className="mb-1.5 block font-medium">Email</label>
            <input id="email" name="email" type="email" placeholder="you@example.com" required autoComplete="email" className="field" />
          </div>
        )}
        <div>
          <label htmlFor="password" className="mb-1.5 block font-medium">Password</label>
          <div className="relative">
            <input id="password" name="password" type={show ? "text" : "password"} placeholder={copy.pass} required autoComplete={mode === "login" ? "current-password" : "new-password"} className="field !pr-14" />
            <button type="button" onClick={() => setShow((v) => !v)} aria-label={show ? "Hide password" : "Show password"} className="absolute inset-y-0 right-0 grid w-13 cursor-pointer place-items-center">
              <EyeIcon off={show} />
            </button>
          </div>
        </div>
        <button type="submit" disabled={busy} className="label-btn btn-rani w-full">{busy ? copy.busy : copy.send}</button>
        {/* The free API can take a minute to wake; the needle shows that it is still working. */}
        <div className={`sewing-line !max-w-none ${busy ? "" : "invisible"}`} aria-hidden="true" />
      </form>
      <p className="mt-8 text-lg text-ash">
        {copy.ask}{" "}
        <Link href={copy.href} className="thread font-semibold text-kajal">{copy.other}</Link>
      </p>
    </>
  );
}
