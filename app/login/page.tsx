"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { PageHeader } from "../../components/page-sections";
import { SiteShell } from "../../components/site-shell";
import { useAuth } from "../../components/AuthContext";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const router = useRouter();
  const { login } = useAuth();

  function handleLogin() {
    login({ name: email.split("@")[0] || "Hanvitha", email });
    router.push("/dashboard");
  }

  return (
    <SiteShell>
      <PageHeader
        eyebrow="Login"
        title="Access your SaaSence workspace"
        description="Log in to review subscriptions, alerts, analytics, and AI recommendations."
      />
      <section className="mx-auto w-full max-w-xl px-6 py-14 lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8">
          <h1 className="text-3xl font-bold text-white">Login</h1>
          <form className="mt-6 space-y-4" onSubmit={(event) => event.preventDefault()}>
            <div>
              <label className="mb-2 block text-sm text-slate-200">Email</label>
              <input type="email" value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-200">Password</label>
              <input type="password" value={password} onChange={(event) => setPassword(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <button type="button" onClick={handleLogin} className="w-full rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950">Login</button>
          </form>
          <div className="mt-5 flex items-center justify-between text-sm text-slate-200">
            <Link href="/contact">Forgot Password</Link>
            <Link href="/register">Register</Link>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
