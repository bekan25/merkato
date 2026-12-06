"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, ContactShadows, Environment, OrbitControls, Sparkles } from "@react-three/drei";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ArrowDownRight, ArrowRight, AudioWaveform, BadgeCheck, Check, ChevronDown,
  Heart, Languages, Menu, Minus, Plus, Search, ShieldCheck,
  ShoppingBag, Sparkles as SparklesIcon, Truck, X, Zap
} from "lucide-react";
import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import type { Group } from "three";

export type SpatialProduct = {
  id: number;
  name: string;
  category: string;
  priceEtb: number;
  location: string;
  imageUrl?: string | null;
  emoji?: string;
  sellerVerified?: boolean;
  stockQuantity?: number;
  description?: string | null;
};

type CartLine = { product: SpatialProduct; quantity: number };
const money = (value: number) => new Intl.NumberFormat("en-ET", {
  style: "currency", currency: "ETB", maximumFractionDigits: 0
}).format(value);

const sampleProducts: SpatialProduct[] = [
  { id: -1, name: "Abyss Studio Headphones", category: "Electronics", priceEtb: 4850, location: "Addis Ababa", emoji: "🎧", sellerVerified: true, stockQuantity: 8, description: "Immersive wireless sound with a sculpted, comfortable silhouette." },
  { id: -2, name: "Woven Heritage Tote", category: "Fashion", priceEtb: 1850, location: "Addis Ababa", emoji: "👜", sellerVerified: true, stockQuantity: 12, description: "A contemporary everyday carry inspired by Ethiopian craft." },
  { id: -3, name: "Mono Ceramic Set", category: "Home", priceEtb: 2650, location: "Bishoftu", emoji: "🏺", sellerVerified: false, stockQuantity: 5, description: "Minimal ceramic forms for a calmer home ritual." },
  { id: -4, name: "Orbit Runner", category: "Fashion", priceEtb: 3950, location: "Addis Ababa", emoji: "👟", sellerVerified: true, stockQuantity: 4, description: "Lightweight everyday movement, built for city streets." },
];

function ProductArtifact() {
  const group = useRef<Group>(null);
  useFrame((state, delta) => {
    if (group.current) {
      group.current.rotation.y += delta * 0.22;
      group.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.35) * 0.12;
    }
  });
  return (
    <group ref={group}>
      <mesh>
        <icosahedronGeometry args={[1.08, 2]} />
        <meshPhysicalMaterial color="#8fffe0" roughness={0.12} metalness={0.55} transmission={0.72} thickness={1.2} clearcoat={1} />
      </mesh>
      <mesh scale={0.63} rotation={[0.5, 0.2, 0.1]}>
        <torusKnotGeometry args={[1.05, 0.035, 180, 16, 2, 3]} />
        <meshStandardMaterial color="#b7a2ff" metalness={0.9} roughness={0.18} emissive="#5c43ba" emissiveIntensity={0.7} />
      </mesh>
      <mesh scale={1.42}>
        <icosahedronGeometry args={[1, 1]} />
        <meshBasicMaterial color="#53fbd0" wireframe transparent opacity={0.13} />
      </mesh>
    </group>
  );
}

export function SpatialNavbar({ cartCount }: { cartCount: number }) {
  const [menuOpen, setMenuOpen] = useState(false);
  return (
    <header className="spatial-nav-wrap">
      <nav className="spatial-nav" aria-label="Main navigation">
        <a className="spatial-brand" href="#home"><span className="brand-glyph">M</span><span>MERKATO<span className="brand-dot">.</span><small>SPATIAL COMMERCE</small></span></a>
        <div className="hidden md:flex items-center gap-7 text-[12px] tracking-[.13em] text-white/65">
          <a className="nav-link active" href="#discover">DISCOVER</a><a className="nav-link" href="#collections">COLLECTIONS</a><a className="nav-link" href="/shop">MARKET</a>
        </div>
        <div className="flex items-center gap-2">
          <span className="nav-utility hidden sm:flex" aria-label="Current language: English"><Languages size={15}/> EN</span>
          <a href="/account" className="nav-avatar" aria-label="Open your account">D</a>
          <a href="/cart" className="nav-cart" aria-label={`Cart with ${cartCount} items`}><ShoppingBag size={17}/><span>{cartCount}</span></a>
          <button className="nav-menu md:hidden" type="button" aria-expanded={menuOpen} aria-controls="merkato-mobile-navigation" onClick={() => setMenuOpen(!menuOpen)} aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}>{menuOpen ? <X/> : <Menu/>}</button>
        </div>
      </nav>
      <AnimatePresence>{menuOpen && <motion.div initial={{ opacity: 0, y: -8 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -8 }} id="merkato-mobile-navigation" className="mobile-nav"><a href="#discover" onClick={() => setMenuOpen(false)}>Discover</a><a href="#collections" onClick={() => setMenuOpen(false)}>Collections</a><a href="/shop" onClick={() => setMenuOpen(false)}>Market</a><a href="/account" onClick={() => setMenuOpen(false)}>Account</a></motion.div>}</AnimatePresence>
    </header>
  );
}

export function HolographicHero({ onExplore }: { onExplore: () => void }) {
  const reduced = useReducedMotion();
  return (
    <section id="home" className="spatial-hero">
      <div className="hero-orbit orbit-a"/><div className="hero-orbit orbit-b"/>
      <div className="hero-copy">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="eyebrow"><span className="live-pulse"/> ETHIOPIAN FINDS. ONE MARKETPLACE.</motion.div>
        <motion.h1 initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.85, delay: 0.1 }}>SHOP LOCAL.<br/><span>DISCOVER MORE.</span></motion.h1>
        <p className="hero-description">Discover products from Ethiopian merchants. Explore local finds, compare product details and connect with sellers in one marketplace.</p>
        <div className="flex flex-wrap items-center gap-3 mt-8">
          <button className="primary-cta" onClick={onExplore}>Explore the market <ArrowDownRight size={17}/></button>
          <a href="/register" className="secondary-cta">Become a merchant <ArrowRight size={15}/></a>
        </div>
        <div className="hero-proof"><span><ShieldCheck size={15}/> Local marketplace</span><i/><span><Truck size={15}/> Seller information</span><i/><span><Zap size={15}/> Easy discovery</span></div>
      </div>
      <div className="hero-stage" aria-label="Interactive holographic 3D artwork">
        <div className="stage-label label-top"><span>01 / SPATIAL OBJECT</span><b>MERKATO / FORM</b></div>
        <div className="stage-halo"/>
        <div className="stage-canvas"><Canvas camera={{ position: [0, 0, 4.6], fov: 42 }} dpr={[1, 1.6]} gl={{ alpha: true, antialias: true }}>
          <ambientLight intensity={1.3}/><pointLight position={[4, 4, 4]} intensity={35} color="#72ffe1"/><pointLight position={[-4, -2, 1]} intensity={18} color="#9c78ff"/>
          <Suspense fallback={null}><Environment preset="city"/><Float speed={reduced ? 0 : 1.3} rotationIntensity={0.22} floatIntensity={0.55}><ProductArtifact/></Float><ContactShadows position={[0, -1.7, 0]} opacity={0.3} scale={5} blur={2.5}/></Suspense>
          <Sparkles count={42} scale={4.4} size={2} speed={0.22} color="#9effe9"/>
          <OrbitControls enablePan={false} enableZoom={false} rotateSpeed={0.65} />
        </Canvas></div>
        <div className="spec-card spec-one"><span>FORM FACTOR</span><strong>Fluid / 01</strong><small>Drag to explore</small></div>
        <div className="spec-card spec-two"><span>DISCOVERY</span><strong className="text-emerald-300">Explore / Ethiopia</strong><small>Find products from local sellers</small></div>
        <div className="stage-label label-bottom"><span>ETHIOPIA · 09°01′N</span><b>EST. FOR WHAT’S NEXT</b></div>
      </div>
      <div className="hero-index"><span>SCROLL TO DISCOVER</span><span className="index-line"/></div>
    </section>
  );
}

export function BentoProductCard({ product, index, onAdd, onQuickView }: {
  product: SpatialProduct; index: number; onAdd: (product: SpatialProduct) => void; onQuickView: (product: SpatialProduct) => void;
}) {
  const [liked, setLiked] = useState(false);
  const [variant, setVariant] = useState("Standard");
  const available = product.stockQuantity === undefined || product.stockQuantity > 0;
  return (
    <motion.article layout initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ delay: index * 0.055, duration: 0.5 }} whileHover={{ y: -7 }} className="spatial-product-card">
      <div className="product-visual" onClick={() => onQuickView(product)}>
        {product.imageUrl ? <img src={product.imageUrl} alt={product.name} loading="lazy"/> : <div className="product-emoji">{product.emoji || "✧"}</div>}
        <div className="product-image-glow"/>
        <span className="product-index">0{index + 1} / OBJECT</span>
        <button className={`like-button ${liked ? "liked" : ""}`} onClick={(event) => { event.stopPropagation(); setLiked(!liked); }} aria-label={liked ? "Remove from wishlist" : "Add to wishlist"}><Heart size={16} fill={liked ? "currentColor" : "none"}/></button>
        <button className="quick-view" onClick={(event) => { event.stopPropagation(); onQuickView(product); }}>QUICK VIEW <ArrowDownRight size={13}/></button>
      </div>
      <div className="product-info">
        <div className="flex items-center justify-between gap-2"><span className="product-category">{product.category}</span><span className={`stock-indicator ${available ? "" : "out"}`}><i/>{product.stockQuantity === undefined ? "STOCK CHECK" : available ? `${product.stockQuantity} AVAILABLE` : "OUT OF STOCK"}</span></div>
        <h3>{product.name}</h3>
        <p className="product-location">{product.location} <span>·</span> {product.sellerVerified ? <><BadgeCheck size={12}/> VERIFIED SELLER</> : "LOCAL SELLER"}</p>
        <div className="product-buy-row"><strong>{money(product.priceEtb)}</strong><div className="flex items-center gap-2"><select aria-label="Product variant" value={variant} onChange={(e) => setVariant(e.target.value)}><option>Standard</option><option>Gift option</option></select><button className="add-button" onClick={() => onAdd(product)} disabled={!available} aria-label={`Add ${product.name} to cart`}><Plus size={17}/></button></div></div>
      </div>
    </motion.article>
  );
}

export function NeuralSearchDock({ query, setQuery, mood, setMood, onSearch }: {
  query: string; setQuery: (value: string) => void; mood: string; setMood: (value: string) => void; onSearch: () => void;
}) {
  const [moodsOpen, setMoodsOpen] = useState(false);
  const moods = ["All signals", "Minimal", "Streetwear", "Home calm"];
  return (
    <div className="neural-dock-wrap">
      <AnimatePresence>{moodsOpen && <motion.div initial={{ opacity: 0, y: 12, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: 12 }} className="mood-menu">{moods.map((item) => <button key={item} className={mood === item ? "selected" : ""} onClick={() => { setMood(item); setMoodsOpen(false); }}><SparklesIcon size={14}/>{item}{mood === item && <Check size={14}/>}</button>)}</motion.div>}</AnimatePresence>
      <div className="neural-dock"><div className="dock-signal"><AudioWaveform size={17}/><span>MARKET SEARCH</span></div><form className="dock-form" onSubmit={(event) => { event.preventDefault(); onSearch(); }}><input aria-label="Describe what you want" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search products, brands or locations…"/><button aria-label="Search marketplace" type="submit"><Search size={18}/></button></form><button className="mood-trigger" onClick={() => setMoodsOpen(!moodsOpen)}><SparklesIcon size={15}/><span>{mood}</span><ChevronDown size={13}/></button></div>
      <p className="dock-caption">PRODUCT DISCOVERY <span>·</span> MARKETPLACE SEARCH</p>
    </div>
  );
}

export function SpatialCartDrawer({ open, lines, onClose, onQuantity, onCheckout }: {
  open: boolean; lines: CartLine[]; onClose: () => void; onQuantity: (id: number, delta: number) => void; onCheckout: () => void;
}) {
  const total = lines.reduce((sum, line) => sum + line.product.priceEtb * line.quantity, 0);
  return (
    <AnimatePresence>{open && <>
      <motion.button aria-label="Close cart overlay" className="cart-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}/>
      <motion.aside className="spatial-cart" initial={{ x: "105%", opacity: 0.5 }} animate={{ x: 0, opacity: 1 }} exit={{ x: "105%", opacity: 0.5 }} transition={{ type: "spring", damping: 30, stiffness: 260 }} aria-label="Shopping cart">
        <div className="cart-head"><div><span className="eyebrow">YOUR PERSONAL SPACE</span><h2>Cart <span>({lines.length})</span></h2></div><button className="cart-close" onClick={onClose} aria-label="Close cart"><X/></button></div>
        <div className="cart-lines">{lines.length === 0 ? <div className="cart-empty"><ShoppingBag size={34}/><h3>Your cart is weightless.</h3><p>Add something you love and it will appear here.</p></div> : lines.map(({ product, quantity }) => <div className="cart-line" key={product.id}><div className="cart-thumb">{product.imageUrl ? <img src={product.imageUrl} alt=""/> : product.emoji || "✧"}</div><div className="min-w-0 flex-1"><strong>{product.name}</strong><span>{money(product.priceEtb)}</span><div className="quantity-control"><button onClick={() => onQuantity(product.id, -1)} aria-label="Decrease quantity"><Minus size={12}/></button><b>{quantity}</b><button onClick={() => onQuantity(product.id, 1)} aria-label="Increase quantity"><Plus size={12}/></button></div></div><b className="line-total">{money(product.priceEtb * quantity)}</b></div>)}</div>
        <div className="cart-foot"><div className="flex justify-between text-sm text-white/55"><span>Subtotal</span><span>{money(total)}</span></div><div className="flex justify-between items-center mt-3"><span className="text-white/70">Total</span><strong className="cart-total">{money(total)}</strong></div><button className="checkout-cta" onClick={onCheckout} disabled={!lines.length}>Continue to secure checkout <ArrowRight size={17}/></button><p><ShieldCheck size={13}/> Checkout uses MERKATO’s existing order and payment flow.</p></div>
      </motion.aside>
    </>}</AnimatePresence>
  );
}

export function SpatialStorefront({ products, isPreview = false }: { products: SpatialProduct[]; isPreview?: boolean }) {
  const [cart, setCart] = useState<CartLine[]>([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [submittedQuery, setSubmittedQuery] = useState("");
  const [mood, setMood] = useState("All signals");
  const [activeCategory, setActiveCategory] = useState("All");
  const [quickProduct, setQuickProduct] = useState<SpatialProduct | null>(null);
  const [notice, setNotice] = useState("");
  const categories = useMemo(() => ["All", ...Array.from(new Set(products.map((product) => product.category).filter(Boolean)))], [products]);
  const visibleProducts = useMemo(() => products.filter((product) => {
    const text = `${product.name} ${product.category} ${product.location} ${product.description ?? ""}`.toLowerCase();
    const matchesQuery = !submittedQuery || text.includes(submittedQuery.toLowerCase());
    const matchesCategory = activeCategory === "All" || product.category === activeCategory;
    const matchesMood = mood === "All signals" || (mood === "Minimal" ? /minimal|mono|simple|clean/i.test(text) : mood === "Streetwear" ? /street|shoe|fashion|runner/i.test(text) : /home|ceramic|woven|decor/i.test(text));
    return matchesQuery && matchesCategory && matchesMood;
  }), [products, submittedQuery, activeCategory, mood]);
  const addToCart = (product: SpatialProduct) => {
    const existing = cart.find((line) => line.product.id === product.id);
    const nextQuantity = (existing?.quantity ?? 0) + 1;
    if (product.stockQuantity !== undefined && nextQuantity > product.stockQuantity) {
      setNotice(`Only ${product.stockQuantity} unit(s) are currently available.`);
      window.setTimeout(() => setNotice(""), 2600);
      return;
    }
    const next = existing
      ? cart.map((line) => line.product.id === product.id ? { ...line, quantity: nextQuantity } : line)
      : [...cart, { product, quantity: 1 }];
    setCart(next);
    try {
      sessionStorage.setItem("merkato_cart", JSON.stringify(next.map((line) => ({ productId: line.product.id, quantity: line.quantity }))));
    } catch { /* The in-memory cart remains usable if browser storage is unavailable. */ }
    setNotice(`${product.name} added to your cart`);
    setCartOpen(true);
    window.setTimeout(() => setNotice(""), 2600);
  };
  const quantityChange = (id: number, delta: number) => {
    const line = cart.find((item) => item.product.id === id);
    if (!line) return;
    const nextQuantity = line.quantity + delta;
    if (delta > 0 && line.product.stockQuantity !== undefined && nextQuantity > line.product.stockQuantity) return;
    const next = cart.map((item) => item.product.id === id ? { ...item, quantity: nextQuantity } : item).filter((item) => item.quantity > 0);
    setCart(next);
    try {
      sessionStorage.setItem("merkato_cart", JSON.stringify(next.map((item) => ({ productId: item.product.id, quantity: item.quantity }))));
    } catch { /* The in-memory cart remains usable if browser storage is unavailable. */ }
  };
  const cartCount = cart.reduce((sum, line) => sum + line.quantity, 0);
  useEffect(() => {
    if (!products.length) return;
    try {
      const saved = JSON.parse(sessionStorage.getItem("merkato_cart") || "[]");
      if (!Array.isArray(saved)) return;
      const restored = saved.flatMap((line: { productId?: number; quantity?: number }) => {
        const product = products.find((item) => item.id === line.productId);
        if (!product || !Number.isInteger(line.quantity) || !line.quantity || line.quantity < 1) return [];
        const quantity = product.stockQuantity === undefined ? line.quantity : Math.min(line.quantity, product.stockQuantity);
        return quantity > 0 ? [{ product, quantity }] : [];
      });
      setCart(restored);
      sessionStorage.setItem("merkato_cart", JSON.stringify(restored.map((line) => ({ productId: line.product.id, quantity: line.quantity }))));
    } catch {
      // Keep the storefront usable when browser storage is unavailable or blocked.
    }
  }, [products]);
  return (
    <main className="spatial-shell" data-mood={mood === "All signals" ? "all" : mood.toLowerCase().replaceAll(" ", "-")}>
      <div className="ambient ambient-a"/><div className="ambient ambient-b"/><div className="ambient ambient-c"/>
      <SpatialNavbar cartCount={cartCount}/>
      <HolographicHero onExplore={() => document.getElementById("discover")?.scrollIntoView({ behavior: "smooth" })}/>
      <section id="discover" className="discovery-section">
        <div className="section-heading"><div><span className="eyebrow">01 — THE OPEN MARKET</span><h2>Discover local <em>favourites.</em></h2><p>Explore products and merchants across Ethiopia.</p></div><div className="market-status"><span className="live-pulse"/> {isPreview ? "CATALOGUE UNAVAILABLE" : "LIVE CATALOGUE"} <b>{products.length.toString().padStart(2, "0")} OBJECTS</b></div></div>
        <div className="discovery-toolbar"><div className="category-pills">{categories.map((category) => <button key={category} onClick={() => setActiveCategory(category)} className={activeCategory === category ? "active" : ""}>{category}</button>)}</div><span className="results-count">{visibleProducts.length} RESULTS <span>↘</span></span></div>
        {visibleProducts.length ? <div className="spatial-product-grid">{visibleProducts.map((product, index) => <BentoProductCard key={product.id} product={product} index={index} onAdd={addToCart} onQuickView={setQuickProduct}/>)}</div> : <div className="empty-results"><Search size={24}/><h3>{isPreview ? "Live catalogue temporarily unavailable." : "No matching products found."}</h3><p>{isPreview ? "We could not reach the live product service. Please try again shortly." : "Try another search phrase, mood or category."}</p><button onClick={() => { setQuery(""); setSubmittedQuery(""); setMood("All signals"); setActiveCategory("All"); }}>Reset discovery</button></div>}
      </section>
      <section id="collections" className="collection-banner"><div><span className="eyebrow">02 — THE LOCAL ADVANTAGE</span><h2>Local sellers.<br/><em>More ways to discover.</em></h2><p>Find independent merchants, browse available products and support businesses across Ethiopia.</p><a href="/register">Open your store <ArrowUpRightIcon/></a></div><div className="collection-art"><div className="collection-ring"/><span>ETHIOPIA</span><b>∞</b><small>LOCAL / GLOBAL</small></div></section>
      <footer className="spatial-footer"><a className="spatial-brand" href="#home"><span className="brand-glyph">M</span><span>MERKATO<span className="brand-dot">.</span><small>SPATIAL COMMERCE</small></span></a><span>BUILT FOR THE NEXT CHAPTER OF ETHIOPIAN COMMERCE.</span><span>© {new Date().getFullYear()} MERKATO</span></footer>
      <NeuralSearchDock query={query} setQuery={setQuery} mood={mood} setMood={setMood} onSearch={() => setSubmittedQuery(query.trim())}/>
      <button className="floating-cart" onClick={() => setCartOpen(true)} aria-label={`Open cart, ${cartCount} items`}><ShoppingBag size={19}/><span>{cartCount}</span></button>
      <SpatialCartDrawer open={cartOpen} lines={cart} onClose={() => setCartOpen(false)} onQuantity={quantityChange} onCheckout={() => { window.location.href = "/cart"; }}/>
      <AnimatePresence>{quickProduct && <motion.div className="quick-modal-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setQuickProduct(null)}><motion.div className="quick-modal" initial={{ opacity: 0, scale: 0.92, y: 18 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.96 }} onClick={(event) => event.stopPropagation()}><button className="cart-close" onClick={() => setQuickProduct(null)} aria-label="Close quick view"><X/></button><div className="quick-modal-image">{quickProduct.imageUrl ? <img src={quickProduct.imageUrl} alt={quickProduct.name}/> : quickProduct.emoji || "✧"}</div><div className="quick-modal-copy"><span className="eyebrow">{quickProduct.category} / OBJECT DETAIL</span><h2>{quickProduct.name}</h2><p>{quickProduct.description || "Discover this item from a local MERKATO seller."}</p><span className="quick-modal-location">{quickProduct.location} · {quickProduct.sellerVerified ? "Verified seller" : "Local seller"}</span><strong>{money(quickProduct.priceEtb)}</strong><button className="checkout-cta" disabled={quickProduct.stockQuantity !== undefined && quickProduct.stockQuantity <= 0} onClick={() => { addToCart(quickProduct); setQuickProduct(null); }}>Add to cart <Plus size={17}/></button></div></motion.div></motion.div>}</AnimatePresence>
      <AnimatePresence>{notice && <motion.div className="spatial-toast" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 20 }}><Check size={15}/>{notice}</motion.div>}</AnimatePresence>
    </main>
  );
}

function ArrowUpRightIcon() { return <ArrowRight size={16}/>; }
export { sampleProducts };
