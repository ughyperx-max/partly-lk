"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";

export default function SignUpPage() {
  const router = useRouter();
  const [form, setForm] = useState({ email:"", name:"", password:"" });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    try {
      const res = await fetch("/api/auth/signup", { method:"POST", headers:{ "Content-Type":"application/json" }, body: JSON.stringify(form) });
      if (!res.ok) {
        const data = await res.json().catch(() => ({}));
        throw new Error(data.error || "Failed to sign up");
      }
      router.push("/auth/signin");
    } catch (err:any) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="container">
      <h1>Create account</h1>
      <form onSubmit={submit} style={{display:"grid", gap:12, maxWidth:420}}>
        <input placeholder="Email" type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})} required />
        <input placeholder="Name" value={form.name} onChange={e=>setForm({...form, name:e.target.value})} />
        <input placeholder="Password" type="password" value={form.password} onChange={e=>setForm({...form, password:e.target.value})} required />
        {error && <p style={{color:"crimson"}}>{error}</p>}
        <button disabled={loading}>{loading ? "Creating…" : "Create account"}</button>
      </form>
      <style jsx>{`
        input, button { padding: 10px; border-radius: 10px; border: 1px solid #cbd5e1; }
        button { background:#0f172a; color:white; font-weight:700; }
      `}</style>
    </div>
  );
}
