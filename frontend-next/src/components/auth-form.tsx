"use client";

import { FormEvent, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight, BadgeCheck, ShieldCheck } from "lucide-react";
import type { AuthUser, MerkatoRole } from "@/lib/types";

type AuthResponse = AuthUser & { token: string; role: string | number };
const API_BASE = (process.env.NEXT_PUBLIC_API_BASE_URL || "/api").replace(/\\/$/, "");
const roles: MerkatoRole[] = ["BUYER", "MERCHANT", "COURIER", "INSPECTOR", "ARBITER", "ADMIN"];
function normalizeRole(role: string | number): MerkatoRole {
  if (typeof role === "number") return roles[role] || "BUYER";
  const normalized = role.toUpperCase() as MerkatoRole;
  return roles.includes(normalized) ? normalized : "BUYER";
}
function destination(role: MerkatoRole) {
  return role === "ADMIN" ? "/admin" : role === "MERCHANT" ? "/merchant" : role === "COURIER" ? "/delivery-partner" : "/dashboard";
}

const fieldClass = "h-11 w-full rounded-xl border border-slate-200 bg-[#fbfcf9] px-4 text-sm text-slate-800 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-emerald-700 focus:ring-4 focus:ring-emerald-700/10";
const labelClass = "grid gap-1.5 text-xs font-semibold text-slate-700";

export function AuthForm({ initialMode = "login" }: { initialMode?: "login" | "register" }) {
  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [adminMode, setAdminMode] = useState(false);
  const [fullName, setFullName] = useState("");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [pin, setPin] = useState("");
  const [role, setRole] = useState<"BUYER" | "MERCHANT">("BUYER");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    if (!adminMode && (!/^\\d{4,8}$/.test(pin) || (mode === "register" && pin.length < 6))) {
      setError(mode === "register" ? "PIN must contain 6 to 8 digits." : "PIN must contain 4 to 8 digits."); return;
    }
    setLoading(true);
    try {
      const endpoint = adminMode ? "/auth/admin-login" : mode === "register" ? "/auth/register" : "/auth/login";
      const body = adminMode ? { email: email.trim(), password } : mode === "register"
        ? { fullName: fullName.trim(), phoneNumber: phoneNumber.trim(), pin, role, faydaIdNumber: null, referralCode: null }
        : { phoneNumber: phoneNumber.trim(), pin };
      const response = await fetch(`${API_BASE}${endpoint}`, { method: "POST", headers: { "Content-Type": "application/json", Accept: "application/json" }, body: JSON.stringify(body) });
      const payload = await response.json().catch(() => ({}));
      if (!response.ok) {
        if (response.status === 409) throw new Error("This phone number already has an account. Please sign in.");
        if (response.status === 423) throw new Error("Too many attempts. Please wait before trying again.");
        throw new Error(payload.message || (adminMode ? "Administrator sign-in failed." : mode === "register" ? "Account could not be created. Check your details." : "Sign-in failed. Check your phone number and PIN."));
      }
      const user = { ...payload, role: normalizeRole(payload.role) } as AuthResponse;
      if (!user.token || !user.userId) throw new Error("The server response did not contain a valid session.");
      sessionStorage.setItem("merkato_access_token", user.token);
      sessionStorage.setItem("merkato_user", JSON.stringify(user));
      window.location.assign(destination(user.role));
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Could not connect to MERKATO. Please try again.");
    } finally { setLoading(false); }
  }

  return (
    <main className="grid min-h-[100svh] bg-[#f5f6ef] lg:grid-cols-[minmax(0,1fr)_minmax(460px,0.92fr)]">
      <aside className="relative flex min-h-[280px] flex-col justify-between overflow-hidden bg-[radial-gradient(circle_at_82%_16%,rgba(213,173,97,.23),transparent_31%),radial-gradient(circle_at_5%_90%,rgba(73,143,108,.22),transparent_35%),linear-gradient(145deg,#052b25,#0b493b)] px-7 py-7 text-white sm:px-10 sm:py-9 lg:min-h-[100svh] lg:px-[clamp(42px,6vw,88px)] lg:py-10">
        <Link href="/" className="relative z-10 w-fit text-xl font-black tracking-tight sm:text-2xl">MERKATO<span className="text-[#e3bd7c]">.</span></Link>
        <div className="relative z-10 my-8 max-w-xl lg:my-4">
          <p className="text-[10px] font-bold tracking-[.24em] text-[#e3c785] sm:text-xs">YOUR MARKET. YOUR PEOPLE.</p>
          <h1 className="mt-4 text-[clamp(2.5rem,5vw,4.8rem)] font-black leading-[1.02] tracking-[-.055em]">Local commerce,<br/><span className="text-[#e3bd7c]">without limits.</span></h1>
          <p className="mt-5 max-w-md text-sm leading-7 text-white/75 sm:text-base sm:leading-8">One account connects you to a growing community of buyers and merchants across Ethiopia.</p>
          <ul className="mt-6 grid gap-3 text-xs text-white/85 sm:mt-8 sm:gap-4 sm:text-sm">
            <li className="flex items-center gap-3"><BadgeCheck size={19} className="shrink-0 text-[#e3bd7c]"/> Discover local products</li>
            <li className="flex items-center gap-3"><BadgeCheck size={19} className="shrink-0 text-[#e3bd7c]"/> Manage your marketplace activity</li>
            <li className="flex items-center gap-3"><BadgeCheck size={19} className="shrink-0 text-[#e3bd7c]"/> Built around secure transactions</li>
          </ul>
        </div>
        <p className="relative z-10 text-[9px] tracking-[.2em] text-white/50">MERKATO · MADE FOR ETHIOPIA</p>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-28 -right-20 h-72 w-72 rounded-full border border-white/10"/>
        <div aria-hidden="true" className="pointer-events-none absolute -bottom-16 -right-8 h-48 w-48 rounded-full border border-[#e3bd7c]/15"/>
      </aside>

      <section className="flex items-center justify-center px-4 py-6 sm:px-8 sm:py-8 lg:min-h-[100svh] lg:px-10 lg:py-5">
        <div className="w-full max-w-[470px] rounded-[1.6rem] border border-white/90 bg-white p-6 shadow-[0_22px_70px_rgba(23,61,45,.09)] sm:rounded-[2rem] sm:p-8">
          <Link href="/" className="mb-5 inline-flex items-center gap-2 text-[11px] font-semibold text-slate-500 transition hover:text-emerald-800"><ArrowLeft size={14}/> Back to marketplace</Link>
          <p className="text-[10px] font-bold tracking-[.2em] text-emerald-800 sm:text-xs">{adminMode ? "ADMINISTRATOR ACCESS" : mode === "register" ? "JOIN THE MARKETPLACE" : "WELCOME BACK"}</p>
          <h2 className="mt-2 text-[1.8rem] font-black leading-tight tracking-[-.04em] text-[#173d2d] sm:text-3xl">{adminMode ? "Administrator sign in" : mode === "register" ? "Create your account" : "Sign in to MERKATO"}</h2>
          <p className="mt-2 text-xs leading-5 text-slate-500 sm:text-sm sm:leading-6">{adminMode ? "Use your approved administrator email and password." : mode === "register" ? "Choose how you want to participate in MERKATO." : "Use your registered phone number and PIN to continue."}</p>

          <form onSubmit={submit} className="mt-5 grid gap-3.5 sm:mt-6 sm:gap-4">
            {adminMode ? (
              <>
                <label className={labelClass}>Administrator email<input required type="email" autoComplete="username" value={email} onChange={e=>setEmail(e.target.value)} placeholder="admin@example.com" className={fieldClass}/></label>
                <label className={labelClass}>Password<input required type="password" autoComplete="current-password" value={password} onChange={e=>setPassword(e.target.value)} className={fieldClass}/></label>
              </>
            ) : (
              <>
                {mode === "register" && <label className={labelClass}>Full name<input required autoComplete="name" value={fullName} onChange={e=>setFullName(e.target.value)} placeholder="Your full name" className={fieldClass}/></label>}
                <label className={labelClass}>Phone number<input required autoComplete="tel" inputMode="tel" value={phoneNumber} onChange={e=>setPhoneNumber(e.target.value)} placeholder="09XXXXXXXX" className={fieldClass}/></label>
                <label className={labelClass}>PIN<input required type="password" inputMode="numeric" autoComplete={mode === "register" ? "new-password" : "current-password"} minLength={mode === "register" ? 6 : 4} maxLength={8} value={pin} onChange={e=>setPin(e.target.value.replace(/\\D/g,"").slice(0,8))} placeholder={mode === "register" ? "6–8 digit PIN" : "Your PIN"} className={fieldClass}/></label>
                {mode === "register" && <label className={labelClass}>I want to join as<select value={role} onChange={e=>setRole(e.target.value as "BUYER"|"MERCHANT")} className={fieldClass}><option value="BUYER">Buyer — discover and shop</option><option value="MERCHANT">Merchant — list my products</option></select></label>}
              </>
            )}
            {error && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-800">{error}</p>}
            <button disabled={loading} className="mt-1 flex h-11 w-full items-center justify-center gap-2 rounded-xl bg-[#073d32] px-5 text-sm font-bold text-white shadow-sm transition hover:-translate-y-0.5 hover:bg-[#0b493b] hover:shadow-md disabled:cursor-wait disabled:opacity-60">{loading ? "Please wait…" : adminMode ? "Administrator sign in" : mode === "register" ? "Create account" : "Sign in securely"} <ArrowRight size={16}/></button>
          </form>

          <div className="mt-4 flex items-start gap-3 rounded-xl border border-emerald-100 bg-emerald-50/70 p-3 sm:mt-5 sm:p-3.5"><ShieldCheck className="mt-0.5 shrink-0 text-emerald-800" size={17}/><p className="text-[10px] leading-[1.55] text-slate-600 sm:text-[11px] sm:leading-5">Your PIN is protected with server-side password hashing. Never share it with anyone.</p></div>
          <div className="mt-5 space-y-2.5 text-center text-[11px] text-slate-500 sm:mt-6 sm:text-xs">
            {!adminMode && <p>{mode === "register" ? "Already have an account?" : "New to MERKATO?"} <button type="button" onClick={()=>{setMode(mode==="register"?"login":"register");setError("");}} className="font-bold text-emerald-800 underline-offset-4 hover:underline">{mode === "register" ? "Sign in" : "Create a buyer or merchant account"}</button></p>}
            <p><button type="button" onClick={()=>{setAdminMode(!adminMode);setMode("login");setError("");}} className="font-semibold text-emerald-800 underline-offset-4 hover:underline">{adminMode ? "← Buyer / Merchant sign in" : "Administrator sign in"}</button></p>
          </div>
        </div>
      </section>
    </main>
  );
}
