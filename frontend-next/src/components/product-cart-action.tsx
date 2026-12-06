"use client";
import { useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import type { MerkatoProduct } from "@/lib/types";

export default function ProductCartAction({product}:{product:MerkatoProduct}){
 const [quantity,setQuantity]=useState(1);const [message,setMessage]=useState("");
 const stock=product.stockQuantity;
 const unavailable=stock!==undefined&&stock<1;
 function add(){
  try{
   const raw=sessionStorage.getItem("merkato_cart")||"[]";const saved=JSON.parse(raw);
   const lines:Array<{productId:number;quantity:number}>=Array.isArray(saved)?saved.filter((line)=>Number.isSafeInteger(line?.productId)&&line.productId>0&&Number.isSafeInteger(line?.quantity)&&line.quantity>0):[];
   const current=lines.find(x=>x.productId===product.id);const nextQuantity=(current?.quantity||0)+quantity;
   if(stock!==undefined&&nextQuantity>stock){setMessage("Only "+stock+" unit(s) are available.");return;}
   const next=current?lines.map(x=>x.productId===product.id?{...x,quantity:nextQuantity}:x):[...lines,{productId:product.id,quantity}];
   sessionStorage.setItem("merkato_cart",JSON.stringify(next));setMessage("Added to your cart.");
  }catch{setMessage("Your browser could not save the cart. Please try again.");}
 }
 return <div className="grid gap-3">
  <div className="flex items-center gap-3"><span className="text-xs font-bold text-slate-600">Quantity</span><div className="flex items-center overflow-hidden rounded-xl border border-slate-200"><button type="button" onClick={()=>setQuantity(q=>Math.max(1,q-1))} className="h-11 w-11 text-lg hover:bg-slate-50" aria-label="Decrease quantity">−</button><span className="w-10 text-center text-sm font-bold">{quantity}</span><button type="button" onClick={()=>setQuantity(q=>Math.min(stock??99,q+1))} disabled={stock!==undefined&&quantity>=stock} className="h-11 w-11 text-lg hover:bg-slate-50 disabled:opacity-40" aria-label="Increase quantity">+</button></div><span className="text-xs text-slate-500">{stock===undefined?"Stock not confirmed":stock+" available"}</span></div>
  <div className="flex flex-wrap gap-3"><button type="button" disabled={unavailable} onClick={add} className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#073d32] px-6 text-sm font-bold text-white transition hover:bg-[#0c5544] disabled:cursor-not-allowed disabled:opacity-40"><ShoppingBag size={17}/> Add to cart</button><a href="/cart" className="inline-flex h-12 items-center justify-center rounded-xl border border-emerald-900/20 px-5 text-sm font-bold text-emerald-900 hover:bg-emerald-50">View cart</a></div>
  {message&&<p role="status" className="flex items-center gap-2 text-xs font-semibold text-emerald-800"><Check size={14}/>{message}</p>}
 </div>;
}
