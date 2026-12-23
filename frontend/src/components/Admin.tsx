"use client";

import { useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState, type FormEvent } from "react";
import { API_BASE_URL } from "@/lib/api";
import { useAuth } from "@/lib/auth";

type Row = Record<string, unknown> & { _id?: string };
const TABS = ["festivals", "heritages", "traditions", "users"] as const;
type Tab = (typeof TABS)[number];

// The fields each record has in the API, with the ones it insists on marked by *.
const FIELDS: Record<Exclude<Tab, "users">, string[]> = {
  festivals: ["name*", "slug*", "origin*", "type*", "date*", "timeOfYear*", "ritualContext*", "description*", "media", "learnMoreLink"],
  heritages: ["name*", "slug*", "city", "stateOrUT", "builtIn", "description", "media", "learnMoreLink"],
  traditions: ["name*", "slug*", "origin*", "type*", "culturalContext*", "description*", "media", "learnMoreLink"],
};
const LONG = new Set(["description", "ritualContext", "culturalContext"]);
const HIDDEN = new Set(["_id", "__v", "password"]);
const words = (key: string) => key.replace(/([a-z])([A-Z])/g, "$1 $2");
const COLUMNS: Record<Tab, string[]> = {
  festivals: ["name", "slug", "origin", "type", "date"],
  heritages: ["name", "slug", "city", "stateOrUT", "builtIn"],
  traditions: ["name", "slug", "origin", "type"],
  users: [],
};

export function Admin() {
  const { user, token } = useAuth();
  const router = useRouter();
  const allowed = Boolean(token && user?.role === "admin");
  const [tab, setTab] = useState<Tab>("festivals");
  const [rows, setRows] = useState<Row[] | null>(null);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<Row | null>(null);

  // The saved sign-in is read in the browser, so wait for it before turning anyone away.
  useEffect(() => {
    if (allowed) return;
    const t = setTimeout(() => router.replace("/"), 2000);
    return () => clearTimeout(t);
  }, [allowed, router]);

  const load = useCallback(
    async (signal?: AbortSignal) => {
      try {
        const res = await fetch(`${API_BASE_URL}/api/${tab === "users" ? "admin/users" : tab}`, { signal, headers: tab === "users" ? { Authorization: `Bearer ${token}` } : {} });
        if (!res.ok) throw new Error();
        setRows(await res.json());
      } catch {
        if (!signal?.aborted) setError("Failed to fetch data.");
      }
    },
    [tab, token],
  );
  useEffect(() => {
    if (!allowed) return;
    const stop = new AbortController();
    // eslint-disable-next-line react-hooks/set-state-in-effect -- fills the table from the API
    void load(stop.signal);
    return () => stop.abort();
  }, [allowed, load]);

  const send = async (method: "POST" | "PUT" | "DELETE", id: string, body?: Row) => {
    const res = await fetch(`${API_BASE_URL}/api/admin/${tab}${id && `/${id}`}`, {
      method,
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${token}` },
      body: body && JSON.stringify(body),
    });
    if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error);
    setError("");
    await load();
  };
  const remove = async (row: Row) => {
    if (!window.confirm(`Are you sure you want to delete this ${tab.slice(0, -1)}?`)) return;
    try {
      await send("DELETE", row._id!);
    } catch {
      setError("Failed to delete item.");
    }
  };

  if (!allowed) return <p className="wrap title-md grid min-h-[70svh] place-items-center text-center font-display" role="alert">Access denied. Redirecting to homepage...</p>;

  const columns = tab === "users" ? Object.keys(rows?.[0] ?? {}).filter((k) => !HIDDEN.has(k)) : COLUMNS[tab];
  return (
    <div className="wrap py-12 lg:py-16">
      <h1 className="title-lg">Admin Dashboard</h1>
      <div className="mt-8 flex flex-wrap gap-x-7 gap-y-1">
        {TABS.map((t) => (
          <button key={t} type="button" aria-pressed={t === tab} onClick={() => { if (t !== tab) { setTab(t); setRows(null); setError(""); } }} className="min-h-11 cursor-pointer text-xl font-medium capitalize aria-pressed:text-rani">
            <span className="thread" aria-current={t === tab || undefined}>{t}</span>
          </button>
        ))}
      </div>
      <div className="mt-10 flex flex-wrap items-center justify-between gap-4">
        <h2 className="title-md capitalize">{tab} Management</h2>
        {tab !== "users" && <button type="button" className="label-btn btn-rani" onClick={() => setEditing({})}>+ Add New</button>}
      </div>
      {error && <p role="alert" className="mt-6 border-l-4 border-rani bg-gulabi/50 px-4 py-3">{error}</p>}
      {!rows && !error && <div className="space-y-4 py-16 text-lg" role="status"><p>Loading...</p><div className="sewing-line" aria-hidden="true" /></div>}
      {rows?.length === 0 && <p className="py-16 text-lg text-ash">No data found for this category.</p>}
      {rows && rows.length > 0 && (
        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[46rem] border-collapse text-left">
            <thead>
              <tr className="border-b-2 border-kajal">
                {columns.map((c) => <th key={c} scope="col" className="px-3 py-3 font-semibold first:pl-0 first-letter:uppercase">{words(c)}</th>)}
                {tab !== "users" && <th scope="col" className="px-3 py-3 font-semibold">Actions</th>}
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={String(r._id)} className="border-b border-kajal/20">
                  {columns.map((c) => <td key={c} className="max-w-[16rem] truncate px-3 py-3 first:pl-0">{String(r[c] ?? "")}</td>)}
                  {tab !== "users" && (
                    <td className="whitespace-nowrap px-3 py-1">
                      <button type="button" className="min-h-11 cursor-pointer pr-5 font-semibold text-neel" onClick={() => setEditing(r)} aria-label={`Edit ${r.name}`}><span className="thread">Edit</span></button>
                      <button type="button" className="min-h-11 cursor-pointer font-semibold text-rani" onClick={() => remove(r)} aria-label={`Delete ${r.name}`}><span className="thread">Delete</span></button>
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
      {editing && tab !== "users" && (
        <Editor key={String(editing._id ?? "new")} tab={tab} row={editing} onClose={() => setEditing(null)} onSave={(body) => send(editing._id ? "PUT" : "POST", editing._id ?? "", body)} />
      )}
    </div>
  );
}

function Editor({ tab, row, onClose, onSave }: { tab: Exclude<Tab, "users">; row: Row; onClose: () => void; onSave: (body: Row) => Promise<void> }) {
  const box = useRef<HTMLDialogElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  useEffect(() => box.current?.showModal(), []);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const body = Object.fromEntries(new FormData(e.currentTarget)) as Row;
    setBusy(true);
    try {
      await onSave(body);
      onClose();
    } catch {
      setError("Failed to save changes.");
      setBusy(false);
    }
  };

  return (
    <dialog ref={box} onClose={onClose} aria-labelledby="editor-title" className="m-auto max-h-[92svh] w-[min(44rem,94vw)] bg-chuna p-[clamp(1.3rem,4vw,2.6rem)] text-kajal backdrop:bg-kajal/70">
      <h2 id="editor-title" className="title-md">{row._id ? `Edit ${tab}` : `Add New ${tab}`}</h2>
      {error && <p role="alert" className="mt-5 border-l-4 border-rani bg-gulabi/50 px-4 py-3">{error}</p>}
      <form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">
        {FIELDS[tab].map((f) => {
          const name = f.replace("*", "");
          const shared = { id: `f-${name}`, name, required: f.endsWith("*"), defaultValue: String(row[name] ?? "") };
          return (
            <div key={name} className={LONG.has(name) ? "sm:col-span-2" : ""}>
              <label htmlFor={shared.id} className="mb-1.5 block font-medium first-letter:uppercase">{words(name)}</label>
              {LONG.has(name) ? <textarea {...shared} rows={4} className="field" /> : <input {...shared} type="text" className="field" />}
            </div>
          );
        })}
        <div className="flex justify-end gap-4 pt-2 sm:col-span-2">
          <button type="button" className="label-btn btn-bare" onClick={() => box.current?.close()}>Cancel</button>
          <button type="submit" disabled={busy} className="label-btn btn-rani">{row._id ? "Save Changes" : "Add"}</button>
        </div>
      </form>
    </dialog>
  );
}
