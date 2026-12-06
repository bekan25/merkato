import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BadgeCheck, MapPin, PackageCheck, ShieldCheck } from "lucide-react";
import { getProducts } from "@/lib/api";
import type { MerkatoProduct } from "@/lib/types";
import ProductCartAction from "@/components/product-cart-action";

const money=(v:number)=>new Intl.NumberFormat("en-ET",{style:"currency",currency:"ETB",maximumFractionDigits:0}).format(v);
export default async function ProductDetailPage({params}:{params:Promise<{id:string}>}){
 const {id}=await params;const productId=Number(id);
 if(!Number.isSafeInteger(productId)||productId<1)notFound();
 let product:MerkatoProduct|undefined;let unavailable=false;
 try{const result=await getProducts({limit:100});product=(result.items||[]).find(p=>p.id===productId);}catch{unavailable=true;}
 if(!product&&!unavailable)notFound();
 return <main className="min-h-screen bg-[#f5f7f1] text-[#173d2d]">
  <header className="sticky top-0 z-20 border-b border-white/10 bg-[#082f28]/95 text-white backdrop-blur-xl"><div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4"><Link href="/" className="text-2xl font-black tracking-tight">MERKATO<span className="text-[#d5ad61]">.</span></Link><nav className="flex items-center gap-4 text-sm"><Link href="/shop" className="text-white/75 hover:text-white">Shop</Link><Link href="/cart" className="rounded-full bg-[#a0ffe3] px-4 py-2 font-bold text-[#062f28]">Cart</Link></nav></div></header>
  <section className="mx-auto max-w-6xl px-5 py-8 sm:py-12"><Link href="/shop" className="inline-flex items-center gap-2 text-xs font-bold text-emerald-800"><ArrowLeft size={14}/> Back to products</Link>
   {unavailable?<div role="alert" className="mt-8 rounded-2xl border border-amber-200 bg-amber-50 p-7 text-sm leading-6 text-amber-900">Product details are temporarily unavailable because the live catalogue could not be reached. Please try again later.</div>:product&&<div className="mt-7 grid gap-8 lg:grid-cols-[1.05fr_.95fr]">
    <div className="overflow-hidden rounded-[2rem] border border-emerald-950/10 bg-white shadow-sm"><div className="flex aspect-square max-h-[650px] items-center justify-center bg-[#edf1e9] text-8xl">{product.imageUrl?<img src={product.imageUrl} alt={product.name} className="h-full w-full object-cover"/>:product.emoji||"🛍️"}</div></div>
    <div className="flex flex-col justify-center rounded-[2rem] border border-emerald-950/10 bg-white p-6 shadow-sm sm:p-9"><p className="text-[10px] font-black tracking-[.2em] text-emerald-800">{product.category||"MARKETPLACE PRODUCT"}</p><h1 className="mt-3 text-3xl font-black leading-tight tracking-tight sm:text-4xl">{product.name}</h1><p className="mt-5 text-3xl font-black text-emerald-900">{money(product.priceEtb)}</p><div className="mt-5 flex flex-wrap gap-3 text-xs text-slate-600"><span className="inline-flex items-center gap-1.5"><MapPin size={14}/>{product.location||"Location not provided"}</span><span className="inline-flex items-center gap-1.5">{product.sellerVerified?<><BadgeCheck size={14} className="text-emerald-700"/> Verified seller</>:"Seller verification not confirmed"}</span></div>
     <div className="my-6 border-y border-slate-100 py-5"><h2 className="text-sm font-black">Product information</h2><p className="mt-2 whitespace-pre-line text-sm leading-7 text-slate-600">{product.description?.trim()||"The seller has not added a product description yet."}</p></div>
     <div className="mb-6 flex items-start gap-3 rounded-xl bg-[#f2f7f1] p-4"><PackageCheck size={18} className="mt-0.5 shrink-0 text-emerald-800"/><div><p className="text-xs font-bold">Availability</p><p className="mt-1 text-xs leading-5 text-slate-600">{product.stockQuantity===undefined?"Stock quantity has not been confirmed.":product.stockQuantity>0?product.stockQuantity+" unit(s) currently listed as available.":"Currently listed as out of stock."}</p></div></div>
     <ProductCartAction product={product}/>
     <p className="mt-5 flex items-center gap-2 text-[11px] leading-5 text-slate-500"><ShieldCheck size={14} className="shrink-0 text-emerald-800"/> Review seller and payment details before transferring money. MERKATO does not hold your direct seller transfer.</p>
    </div>
   </div>}
  </section>
 </main>;
}
