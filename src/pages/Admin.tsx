import { Link } from "react-router-dom";
import { useEffect, useMemo, useState, Fragment, type FormEvent } from "react";
import { Check, X, Trash2, ArrowLeft } from "lucide-react";
import {
  collection,
  deleteDoc,
  doc,
  onSnapshot,
  orderBy,
  query,
  updateDoc,
} from "firebase/firestore";
import { db, BOOKINGS } from "@/lib/firebase";

const SESSION_KEY = "mowd_admin_session";

type BookingStatus = "Pending" | "Confirmed" | "Completed" | "Rejected";

interface Booking {
  id: string;
  name: string;
  phone: string;
  email: string;
  address: string;
  preferred_date: string;
  garden_size: string;
  service_tier: string;
  frequency: string;
  source: string;
  notes: string;
  addon_edge: boolean;
  addon_weed: boolean;
  addon_feed: boolean;
  bundle: boolean;
  status: BookingStatus;
  admin_notes: string;
  created_at?: { seconds: number; nanoseconds: number } | null;
}

export default function Admin() {
  const [authed, setAuthed] = useState(false);
  const [user, setUser] = useState("");
  const [pass, setPass] = useState("");
  const [err, setErr] = useState("");

  useEffect(() => {
    document.title = "Admin — mow'd";
    if (sessionStorage.getItem(SESSION_KEY) === "1") setAuthed(true);
  }, []);

  function handleLogin(e: FormEvent) {
    e.preventDefault();
    if (user === "admin" && pass === "mowd2024") {
      sessionStorage.setItem(SESSION_KEY, "1");
      setAuthed(true);
    } else {
      setErr("Invalid credentials");
    }
  }

  if (!authed) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[var(--ink)] px-4">
        <form onSubmit={handleLogin} className="w-full max-w-sm rounded-2xl border border-white/10 bg-black/40 p-8 text-white">
          <Link to="/" className="mb-6 inline-flex items-center gap-2 text-sm text-white/60 hover:text-white">
            <ArrowLeft size={16} /> Back to site
          </Link>
          <h1 className="font-display text-2xl font-bold">
            Admin <span className="text-brand">.</span>
          </h1>
          <p className="mt-1 text-sm text-white/60">Sign in to manage bookings.</p>
          <div className="mt-6 space-y-3">
            <input autoFocus placeholder="Username" value={user} onChange={(e) => setUser(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none" />
            <input type="password" placeholder="Password" value={pass} onChange={(e) => setPass(e.target.value)}
              className="w-full rounded-lg border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-white/40 focus:border-brand focus:outline-none" />
            {err && <p className="text-sm text-red-400">{err}</p>}
            <button className="w-full rounded-full bg-brand px-5 py-3 font-semibold text-brand-foreground">Sign in</button>
          </div>
        </form>
      </div>
    );
  }

  return <Dashboard onLogout={() => { sessionStorage.removeItem(SESSION_KEY); setAuthed(false); }} />;
}

function Dashboard({ onLogout }: { onLogout: () => void }) {
  const [bookings, setBookings] = useState<Booking[]>([]);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [loadErr, setLoadErr] = useState("");

  useEffect(() => {
    const q = query(collection(db, BOOKINGS), orderBy("created_at", "desc"));
    const unsub = onSnapshot(
      q,
      (snap) => {
        setBookings(snap.docs.map((d) => ({ id: d.id, ...(d.data() as Omit<Booking, "id">) })));
        setLoadErr("");
      },
      (e) => {
        console.error(e);
        setLoadErr("Failed to load bookings from Firestore.");
      },
    );
    return () => unsub();
  }, []);

  async function update(id: string, patch: Partial<Booking>) {
    try {
      await updateDoc(doc(db, BOOKINGS, id), patch);
    } catch (e) {
      console.error(e);
      alert("Update failed — check Firestore rules.");
    }
  }

  async function remove(id: string) {
    if (!confirm("Delete this booking?")) return;
    try {
      await deleteDoc(doc(db, BOOKINGS, id));
    } catch (e) {
      console.error(e);
      alert("Delete failed — check Firestore rules.");
    }
  }

  const stats = useMemo(() => ({
    total: bookings.length,
    pending: bookings.filter((b) => b.status === "Pending").length,
    confirmed: bookings.filter((b) => b.status === "Confirmed").length,
    completed: bookings.filter((b) => b.status === "Completed").length,
    rejected: bookings.filter((b) => b.status === "Rejected").length,
  }), [bookings]);

  const statusColors: Record<BookingStatus, string> = {
    Pending: "bg-amber-100 text-amber-800",
    Confirmed: "bg-brand/15 text-brand",
    Completed: "bg-blue-100 text-blue-800",
    Rejected: "bg-red-100 text-red-800",
  };

  return (
    <div className="min-h-screen bg-secondary/30">
      <header className="border-b border-border bg-[var(--ink)] text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-5 sm:px-6">
          <div className="flex items-center gap-4">
            <Link to="/" className="font-display text-xl font-bold">
              mow<span className="text-brand">’</span>d<span className="text-brand">.</span>
            </Link>
            <span className="text-sm text-white/50">Admin Dashboard</span>
          </div>
          <button onClick={onLogout} className="text-sm text-white/70 hover:text-white">Sign out</button>
        </div>
      </header>

      <main className="mx-auto max-w-7xl px-4 py-8 sm:px-6">
        {loadErr && <div className="mb-4 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700">{loadErr}</div>}

        <div className="mb-8 grid gap-3 grid-cols-2 sm:grid-cols-5">
          {[
            { label: "Total", value: stats.total },
            { label: "Pending", value: stats.pending },
            { label: "Confirmed", value: stats.confirmed },
            { label: "Completed", value: stats.completed },
            { label: "Rejected", value: stats.rejected },
          ].map((s) => (
            <div key={s.label} className="rounded-xl border border-border bg-card p-4">
              <div className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">{s.label}</div>
              <div className="mt-1 font-display text-3xl font-bold">{s.value}</div>
            </div>
          ))}
        </div>

        <div className="overflow-hidden rounded-xl border border-border bg-card">
          {bookings.length === 0 ? (
            <div className="p-12 text-center text-muted-foreground">No bookings yet.</div>
          ) : (
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-secondary/60 text-left text-xs uppercase tracking-wider text-muted-foreground">
                  <tr>
                    <th className="px-4 py-3">Name</th>
                    <th className="px-4 py-3 hidden md:table-cell">Contact</th>
                    <th className="px-4 py-3 hidden lg:table-cell">Tier</th>
                    <th className="px-4 py-3">Date</th>
                    <th className="px-4 py-3">Status</th>
                    <th className="px-4 py-3 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-border">
                  {bookings.map((b) => (
                    <Fragment key={b.id}>
                      <tr className="hover:bg-secondary/30">
                        <td className="px-4 py-3">
                          <button onClick={() => setExpanded(expanded === b.id ? null : b.id)} className="font-semibold hover:underline">
                            {b.name}
                          </button>
                          <div className="text-xs text-muted-foreground">
                            {b.created_at ? new Date(b.created_at.seconds * 1000).toLocaleDateString() : "—"}
                          </div>
                        </td>
                        <td className="px-4 py-3 hidden md:table-cell">
                          <div>{b.phone}</div>
                          <div className="text-xs text-muted-foreground">{b.email}</div>
                        </td>
                        <td className="px-4 py-3 hidden lg:table-cell">{b.service_tier?.split("—")[0]}</td>
                        <td className="px-4 py-3">
                          <input type="date" value={b.preferred_date}
                            onChange={(e) => update(b.id, { preferred_date: e.target.value })}
                            className="rounded border border-border bg-background px-2 py-1 text-xs" />
                        </td>
                        <td className="px-4 py-3">
                          <span className={`inline-block rounded-full px-2.5 py-1 text-xs font-semibold ${statusColors[b.status]}`}>
                            {b.status}
                          </span>
                        </td>
                        <td className="px-4 py-3">
                          <div className="flex justify-end gap-1.5">
                            <button onClick={() => update(b.id, { status: "Confirmed" })} title="Accept"
                              className="rounded-md bg-brand/10 p-1.5 text-brand hover:bg-brand/20"><Check size={16} /></button>
                            <button onClick={() => update(b.id, { status: "Rejected" })} title="Reject"
                              className="rounded-md bg-red-100 p-1.5 text-red-700 hover:bg-red-200"><X size={16} /></button>
                            <select value={b.status}
                              onChange={(e) => update(b.id, { status: e.target.value as BookingStatus })}
                              className="rounded-md border border-border bg-background px-1.5 py-1 text-xs">
                              <option>Pending</option>
                              <option>Confirmed</option>
                              <option>Completed</option>
                              <option>Rejected</option>
                            </select>
                            <button onClick={() => remove(b.id)} title="Delete"
                              className="rounded-md bg-secondary p-1.5 text-muted-foreground hover:bg-red-100 hover:text-red-700"><Trash2 size={16} /></button>
                          </div>
                        </td>
                      </tr>
                      {expanded === b.id && (
                        <tr className="bg-secondary/20">
                          <td colSpan={6} className="px-4 py-5">
                            <div className="grid gap-4 md:grid-cols-2">
                              <dl className="space-y-1.5 text-sm">
                                <Row label="Address" value={b.address} />
                                <Row label="Garden size" value={b.garden_size} />
                                <Row label="Tier" value={b.service_tier} />
                                <Row label="Frequency" value={b.frequency} />
                                <Row label="Heard about" value={b.source} />
                                <Row label="Add-ons" value={[b.addon_edge && "Edge", b.addon_weed && "Weed", b.addon_feed && "Feed"].filter(Boolean).join(", ") || "—"} />
                                <Row label="Full Works" value={b.bundle ? "Yes" : "No"} />
                                <Row label="Notes" value={b.notes || "—"} />
                              </dl>
                              <div>
                                <label className="mb-1.5 block text-xs font-semibold uppercase tracking-wider text-muted-foreground">Admin notes</label>
                                <textarea rows={6} defaultValue={b.admin_notes}
                                  onBlur={(e) => { if (e.target.value !== b.admin_notes) update(b.id, { admin_notes: e.target.value }); }}
                                  placeholder="Internal notes — saved on blur."
                                  className="w-full rounded-lg border border-border bg-background p-3 text-sm focus:border-brand focus:outline-none" />
                              </div>
                            </div>
                          </td>
                        </tr>
                      )}
                    </Fragment>
                  ))}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </main>
    </div>
  );
}

function Row({ label, value }: { label: string; value: string }) {
  return (
    <div className="flex gap-2">
      <dt className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wider text-muted-foreground">{label}</dt>
      <dd className="flex-1 break-words">{value}</dd>
    </div>
  );
}
