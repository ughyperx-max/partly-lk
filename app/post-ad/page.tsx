"use client";

import { useSession } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";

export default function PostAdPage() {
  const { status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === "unauthenticated") router.push("/auth/signin?callbackUrl=/post-ad");
  }, [status, router]);

  const [form, setForm] = useState({
    title: "", make: "", model: "", year: "", priceLKR: "", location: "", description: "", imageUrls: ""
  });
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [ok, setOk] = useState(false);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    setSubmitting(true);
    try {
      const res = await fetch("/api/ads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form)
      });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to create ad");
      }
      setOk(true);
      setForm({ title:"", make:"", model:"", year:"", priceLKR:"", location:"", description:"", imageUrls:"" });
      setTimeout(() => router.push("/seller"), 1000);
    } catch (err:any) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }

  if (status === "loading") return <div className="container"><p>Loading…</p></div>;

  return (
    <div className="container">
      <h1>Post an Ad</h1>
      <p>Each ad costs one token (LKR 500) and runs for 30 days. You can <a href="/pricing">buy tokens here</a>.</p>
      <form onSubmit={submit} style={{display:"grid", gap:12, maxWidth:560}}>
        <input placeholder="Title" required value={form.title} onChange={e=>setForm({...form, title:e.target.value})} />
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr", gap:12}}>
          <input placeholder="Make" required value={form.make} onChange={e=>setForm({...form, make:e.target.value})} />
          <input placeholder="Model" required value={form.model} onChange={e=>setForm({...form, model:e.target.value})} />
        </div>
        <div style={{display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:12}}>
          <input placeholder="Year" required type="number" value={form.year} onChange={e=>setForm({...form, year:e.target.value})} />
          <input placeholder="Price (LKR)" required type="number" value={form.priceLKR} onChange={e=>setForm({...form, priceLKR:e.target.value})} />
          <input placeholder="Location" value={form.location} onChange={e=>setForm({...form, location:e.target.value})} />
        </div>
        <textarea placeholder="Description" rows={5} value={form.description} onChange={e=>setForm({...form, description:e.target.value})} />
        <input placeholder="Image URLs (comma-separated)" value={form.imageUrls} onChange={e=>setForm({...form, imageUrls:e.target.value})} />
        {error && <p style={{color:"crimson"}}>{error}</p>}
        {ok && <p style={{color:"green"}}>Ad created! Redirecting…</p>}
        <button disabled={submitting}>{submitting ? "Posting…" : "Post Ad"}</button>
      </form>
      <style jsx>{`
        input, textarea, button { padding: 10px; border-radius: 10px; border: 1px solid #cbd5e1; }
        button { background:#0f172a; color:white; font-weight:700; }
      `}</style>
    </div>
  );
}
