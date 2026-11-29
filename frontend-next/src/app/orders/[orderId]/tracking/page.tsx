"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, MapPin, PackageCheck, RefreshCw, Truck } from "lucide-react";

type Tracking = {
  deliveryId?: string | null;
  orderId: number;
  status: string;
  courierType?: string | null;
  riderName?: string | null;
  riderPhone?: string | null;
  feeEtb?: number;
  dispatchedAt?: string | null;
  deliveredAt?: string | null;
  createdAt?: string | null;
  updatedAt?: string | null;
  deliveryAssigned: boolean;
};

const money = (value?: number) => new Intl.NumberFormat("en-ET", { style: "currency", currency: "ETB", maximumFractionDigits: 0 }).format(value || 0);
const date = (value?: string | null) => value ? new Date(value).toLocaleString() : "Not yet recorded";

export default function OrderTrackingPage() {
  const params = useParams<{ orderId: string }>();
  const orderId = Number(params.orderId);
  const [token, setToken] = useState("");
  const [tracking, setTracking] = useState<Tracking | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const load = useCallback(async () => {
    if (!token || !Number.isSafeInteger(orderId) || orderId <= 0) return;
    setLoading(true);
    setError("");
    try {
      const response = await fetch("/api/commerce/orders/" + orderId + "/delivery", {
        headers: { Accept: "application/json", Authorization: "Bearer " + token },
        cache: "no-store",
      });
      const data = await response.json().catch(() => ({}));
      if (!response.ok) throw new Error(data.message || data.error || "Could not load delivery tracking.");
      setTracking(data);
    } catch (reason) {
      setError(reason instanceof Error ? reason.message : "Tracking request failed.");
    } finally {
      setLoading(false);
    }
  }, [token, orderId]);

  useEffect(() => {
    setToken(sessionStorage.getItem("merkato_access_token") || "");
  }, []);
  useEffect(() => {
    if (token) void load();
  }, [token, load]);

  if (!token) return <main className="grid min-h-screen place-items-center bg-stone-50"><Link href="/login" className="rounded-xl bg-emerald-900 px-5 py-3 font-bold text-white">Sign in to view tracking</Link></main>;

  const status = (tracking?.status || "PENDING").toUpperCase();
  const steps = ["CREATED", "ASSIGNED_COURIER", "PICKED_UP", "IN_TRANSIT", "OUT_FOR_DELIVERY", "DELIVERED"];
  const activeStep = steps.indexOf(status);
  const attentionStatus = status === "FAILED_DELIVERY" || status === "RETURNED_TO_MERCHANT";

  return (
    <main className="min-h-screen bg-[#f4f7f1] px-4 py-9 text-[#18392e]">
      <div className="mx-auto max-w-3xl">
        <Link href="/dashboard" className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-800"><ArrowLeft size={16}/> Back to dashboard</Link>
        <section className="mt-5 rounded-3xl border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-8">
          <div className="flex items-start justify-between gap-4">
            <div><p className="text-xs font-bold tracking-[.2em] text-amber-700">ORDER DELIVERY</p><h1 className="mt-2 text-3xl font-black">Track your order</h1><p className="mt-2 text-sm text-slate-500">Order #{orderId}</p></div>
            <Truck className="text-emerald-800" size={34}/>
          </div>
          <button onClick={() => void load()} disabled={loading} className="mt-5 inline-flex items-center gap-2 rounded-lg border px-4 py-2 text-sm font-semibold disabled:opacity-50"><RefreshCw size={15}/> Refresh status</button>
          {loading && <p className="py-12 text-sm text-slate-500">Loading delivery information…</p>}
          {error && <p role="alert" className="mt-5 rounded-xl bg-red-50 p-4 text-sm text-red-800">{error}</p>}
          {!loading && tracking && <>
            <div className="mt-6 rounded-2xl bg-[#f4f7f1] p-5">
              <p className="text-xs font-bold uppercase tracking-wider text-slate-500">Current delivery status</p>
              <p className="mt-2 text-2xl font-black">{status.replaceAll("_", " ")}</p>
              <p className="mt-2 text-sm text-slate-600">{attentionStatus ? "This delivery needs follow-up. Contact the merchant or MERKATO support for the next step." : tracking.deliveryAssigned ? "A delivery record is assigned to this order." : "A courier has not yet been assigned. Status will update when dispatch is arranged."}</p>
            </div>
            <ol className="mt-7 grid gap-3 sm:grid-cols-3 lg:grid-cols-6">
              {steps.map((step, index) => {
                const complete = status === "DELIVERED" || (activeStep >= 0 && index <= activeStep);
                return <li key={step} className="flex items-center gap-3 sm:block">
                  <span className={"grid h-9 w-9 shrink-0 place-items-center rounded-full " + (complete ? "bg-emerald-900 text-white" : "bg-stone-100 text-slate-400")}>{complete ? <PackageCheck size={17}/> : index + 1}</span>
                  <span className="text-xs font-semibold sm:mt-2 sm:block">{step.replaceAll("_", " ")}</span>
                </li>;
              })}
            </ol>
            <div className="mt-7 grid gap-3 rounded-2xl border p-5 sm:grid-cols-2">
              <div><p className="text-xs text-slate-500">Courier / method</p><strong>{tracking.courierType || "Not assigned"}</strong></div>
              <div><p className="text-xs text-slate-500">Courier name</p><strong>{tracking.riderName || "Not yet available"}</strong></div>
              <div><p className="text-xs text-slate-500">Courier phone</p><strong>{tracking.riderPhone || "Not yet available"}</strong></div>
              <div><p className="text-xs text-slate-500">Delivery fee</p><strong>{money(tracking.feeEtb)}</strong></div>
              <div><p className="text-xs text-slate-500">Dispatched</p><strong className="text-sm">{date(tracking.dispatchedAt)}</strong></div>
              <div><p className="text-xs text-slate-500">Delivered</p><strong className="text-sm">{date(tracking.deliveredAt)}</strong></div>
            </div>
            <p className="mt-5 flex items-start gap-2 text-xs leading-5 text-slate-500"><MapPin size={15} className="mt-0.5 shrink-0"/> Tracking reflects information recorded by MERKATO. External courier GPS/live location is not shown unless a supported provider supplies it.</p>
          </>}
        </section>
      </div>
    </main>
  );
}
