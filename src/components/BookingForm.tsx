import { useState, type FormEvent } from "react";
import { CheckCircle2 } from "lucide-react";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";
import { db, BOOKINGS } from "@/lib/firebase";

const tiers = [
  "Tier 1 — Small/Front Cut (£20)",
  "Tier 2 — Standard Semi (£28)",
  "Tier 3 — Large Detached (£35–45)",
  "Tier 4 — Premium/Acreage (£60+)",
];

export function BookingForm() {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setError("");
    const form = e.currentTarget;
    const fd = new FormData(form);
    const addons = fd.getAll("addons").map(String);

    const payload = {
      name: String(fd.get("fullName") || ""),
      phone: String(fd.get("phone") || ""),
      email: String(fd.get("email") || ""),
      preferred_date: String(fd.get("preferredDate") || ""),
      address: String(fd.get("address") || ""),
      garden_size: String(fd.get("gardenSize") || ""),
      service_tier: String(fd.get("tier") || ""),
      frequency: String(fd.get("frequency") || ""),
      source: String(fd.get("heardAbout") || ""),
      notes: String(fd.get("notes") || ""),
      addon_edge: addons.some((a) => a.toLowerCase().includes("edge")),
      addon_weed: addons.some((a) => a.toLowerCase().includes("weed")),
      addon_feed: addons.some((a) => a.toLowerCase().includes("feed")),
      bundle: !!fd.get("fullWorks"),
      status: "Pending",
      admin_notes: "",
      created_at: serverTimestamp(),
    };

    try {
      await addDoc(collection(db, BOOKINGS), payload);
      setSubmitted(true);
      form.reset();
    } catch (err) {
      console.error(err);
      setError("Could not submit booking. Please try again or contact us directly.");
    } finally {
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="rounded-2xl border border-brand/30 bg-brand/5 p-8 text-center">
        <CheckCircle2 className="mx-auto mb-4 text-brand" size={48} />
        <h3 className="font-display text-2xl font-bold">Booking request received</h3>
        <p className="mt-2 text-muted-foreground">We'll be in touch within 24 hours to confirm your visit.</p>
        <button onClick={() => setSubmitted(false)} className="mt-6 text-sm font-semibold text-brand underline">
          Submit another booking
        </button>
      </div>
    );
  }

  const inputCls =
    "w-full rounded-lg border border-border bg-background px-4 py-3 text-base outline-none transition focus:border-brand focus:ring-2 focus:ring-brand/20";
  const labelCls = "mb-1.5 block text-sm font-semibold text-foreground";

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Full name</label>
          <input name="fullName" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Telephone</label>
          <input name="phone" type="tel" required className={inputCls} />
        </div>
      </div>

      <div>
        <label className={labelCls}>Email</label>
        <input name="email" type="email" required className={inputCls} />
      </div>

      <div>
        <label className={labelCls}>Home address (with postcode)</label>
        <textarea name="address" required rows={2} className={inputCls} />
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Preferred date</label>
          <input name="preferredDate" type="date" required className={inputCls} />
        </div>
        <div>
          <label className={labelCls}>Garden size</label>
          <select name="gardenSize" required className={inputCls}>
            <option value="">Select…</option>
            <option>Small</option>
            <option>Medium</option>
            <option>Large</option>
            <option>Extra-large</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Service tier</label>
        <select name="tier" required className={inputCls}>
          <option value="">Select tier…</option>
          {tiers.map((t) => <option key={t}>{t}</option>)}
        </select>
      </div>

      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <label className={labelCls}>Visit frequency</label>
          <select name="frequency" required className={inputCls}>
            <option value="">Select…</option>
            <option>One-off</option>
            <option>Weekly</option>
            <option>Fortnightly</option>
          </select>
        </div>
        <div>
          <label className={labelCls}>How did you hear about us?</label>
          <select name="heardAbout" required className={inputCls}>
            <option value="">Select…</option>
            <option>Poster</option>
            <option>Instagram</option>
            <option>Word of mouth</option>
            <option>Other</option>
          </select>
        </div>
      </div>

      <div>
        <label className={labelCls}>Add-ons</label>
        <div className="grid gap-2 sm:grid-cols-3">
          {["Edge clean-up (+£3)", "Weed removal (+£3)", "Lawn feeding (+£4)"].map((a) => (
            <label key={a} className="flex items-center gap-2 rounded-lg border border-border bg-background px-3 py-2.5 text-sm">
              <input type="checkbox" name="addons" value={a} className="h-4 w-4 accent-[color:var(--brand)]" />
              {a}
            </label>
          ))}
        </div>
      </div>

      <label className="flex items-start gap-3 rounded-lg border border-brand/40 bg-brand/5 p-4">
        <input type="checkbox" name="fullWorks" className="mt-0.5 h-5 w-5 accent-[color:var(--brand)]" />
        <span>
          <span className="block font-semibold">Full Works Bundle (+£7)</span>
          <span className="block text-sm text-muted-foreground">Includes all three add-ons — best value.</span>
        </span>
      </label>

      <div>
        <label className={labelCls}>Additional notes</label>
        <textarea name="notes" rows={3} className={inputCls} placeholder="Gate codes, dogs, special requests…" />
      </div>

      {error && <p className="text-sm text-red-600">{error}</p>}

      <button
        type="submit"
        disabled={submitting}
        className="w-full rounded-full bg-brand px-8 py-4 text-base font-semibold text-brand-foreground transition hover:opacity-90 disabled:opacity-60"
      >
        {submitting ? "Sending…" : "Request booking"}
      </button>
    </form>
  );
}
