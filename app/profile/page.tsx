"use client";

import { useState } from "react";
import { SiteShell } from "../../components/site-shell";
import { useAuth } from "../../components/AuthContext";

export default function ProfilePage() {
  const { user, login } = useAuth();
  const [name, setName] = useState(user?.name || "Hanvitha");
  const [email, setEmail] = useState(user?.email || "hanvitha@example.com");
  const [phone, setPhone] = useState("+91 98765 43210");

  function saveProfile() {
    login({ name, email });
  }

  return (
    <SiteShell>
      <section className="mx-auto grid w-full max-w-7xl gap-6 px-6 py-10 lg:grid-cols-[1fr_0.9fr] lg:px-10">
        <div className="rounded-[28px] border border-white/10 bg-slate-950/70 p-8">
          <h1 className="text-3xl font-bold text-white">Personal Information</h1>
          <div className="mt-6 space-y-4">
            <div>
              <label className="mb-2 block text-sm text-slate-200">Name</label>
              <input value={name} onChange={(event) => setName(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-200">Email</label>
              <input value={email} onChange={(event) => setEmail(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <div>
              <label className="mb-2 block text-sm text-slate-200">Phone</label>
              <input value={phone} onChange={(event) => setPhone(event.target.value)} className="w-full rounded-2xl border border-white/10 bg-white/5 px-4 py-3 text-white outline-none" />
            </div>
            <button onClick={saveProfile} className="rounded-full bg-gradient-to-r from-cyan-400 to-violet-500 px-5 py-3 text-sm font-semibold text-slate-950">Save Profile</button>
          </div>
        </div>
        <div className="rounded-[28px] border border-white/10 bg-white/5 p-8">
          <h2 className="text-3xl font-bold text-white">Account Settings</h2>
          <div className="mt-6 space-y-3 text-sm text-slate-100">
            <button className="block w-full rounded-2xl bg-slate-950/70 p-4 text-left">Change Password</button>
            <button className="block w-full rounded-2xl bg-slate-950/70 p-4 text-left">Manage Plan</button>
            <button className="block w-full rounded-2xl bg-slate-950/70 p-4 text-left">Notification Preferences</button>
          </div>
        </div>
      </section>
    </SiteShell>
  );
}
