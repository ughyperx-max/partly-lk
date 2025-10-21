"use client";

import { signIn } from "next-auth/react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { useState } from "react";

export default function SignInPage() {
  const params = useSearchParams();
  const callbackUrl = params.get("callbackUrl") || "/";
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError(null);
    const res = await signIn("credentials", { email, password, redirect: false });
    if (res?.error) setError("Invalid email or password.");
    else window.location.href = callbackUrl;
    setLoading(false);
  }

  return (
    <div className="container">
      <h1>Sign in</h1>
      <form onSubmit={handleSubmit} style={{display:"grid", gap:12, maxWidth:420}}>
        <input type="email" placeholder="Email" value={email} onChange={e=>setEmail(e.target.value)} required />
        <input type="password" placeholder="Password" value={password} onChange={e=>setPassword(e.target.value)} required />
        {error && <p style={{color:"crimson"}}>{error}</p>}
        <button disabled={loading}>{loading ? "Signing in…" : "Sign in"}</button>
      </form>
      <p>New here? <Link href="/auth/signup">Create an account</Link></p>
      <style jsx>{`
        input, button { padding: 10px; border-radius: 10px; border: 1px solid #cbd5e1; }
        button { background:#0f172a; color:white; font-weight:700; }
      `}</style>
    </div>
  );
}
