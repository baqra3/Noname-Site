/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ShoppingBag, Menu, Zap, Skull, Trash2, Instagram, Twitter, Linkedin, Search, X, User, LogOut, Heart, Minus, Plus } from "lucide-react";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

function IgDropdown() {
  const [open, setOpen] = useState(false);
  return (
    <div className="relative">
      <button onClick={() => setOpen(o => !o)} className={`transition-colors ${open ? "text-[#ff0055]" : "hover:text-[#ff0055]"}`}>
        <Instagram className="w-6 h-6" />
      </button>
      <AnimatePresence>
        {open && (
          <>
            <div className="fixed inset-0 z-40" onClick={() => setOpen(false)} />
            <motion.div
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 6 }}
              transition={{ duration: 0.15 }}
              className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 z-50"
            >
              <div className="bg-[#111] border border-white/20 py-1 min-w-[160px]" style={{ boxShadow: "3px 3px 0 #ff0055" }}>
                <a href="https://www.instagram.com/nikabaqradze4/" target="_blank" rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 font-mono text-[10px] uppercase tracking-widest hover:bg-[#ff0055] hover:text-white transition-colors whitespace-nowrap">
                  @nikabaqradze4
                </a>
                <a href="https://www.instagram.com/sandrooqardava/" target="_blank" rel="noopener noreferrer"
                  onClick={() => setOpen(false)}
                  className="block px-4 py-2 font-mono text-[10px] uppercase tracking-widest hover:bg-[#ff0055] hover:text-white transition-colors whitespace-nowrap">
                  @sandrooqardava
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </div>
  );
}
interface CartItem2 { productId: number; title: string; image: string; price: string; size: string; quantity: number; }

function CartDrawer({ cart, onClose, onNavigate, onRemove, onChangeQty }: {
  cart: CartItem2[];
  onClose: () => void;
  onNavigate: (p: string) => void;
  onRemove: (id: number, size: string) => void;
  onChangeQty: (id: number, size: string, delta: number) => void;
}) {
  const total = cart.reduce((sum, item) => {
    const num = parseFloat(item.price.replace(/[^0-9.]/g, ""));
    return isNaN(num) ? sum : sum + num * item.quantity;
  }, 0);
  const currency = cart[0]?.price.replace(/[0-9.,\s]/g, "").trim() || "£";
  const itemCount = cart.reduce((a, i) => a + i.quantity, 0);

  return (
    <>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        className="fixed inset-0 z-[60] bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 34 }}
        className="fixed top-0 right-0 h-full w-full max-w-[420px] z-[70] bg-[#0a0a0a] border-l-2 border-[#ff0055] flex flex-col"
        style={{ boxShadow: "-6px 0 0 rgba(255,0,85,0.15)" }}
      >
        {/* Header */}
        <div className="flex justify-between items-center px-6 py-5 border-b border-white/10">
          <div className="flex items-center gap-3">
            <ShoppingBag className="w-5 h-5 text-[#ff0055]" />
            <span className="font-display text-2xl uppercase tracking-wide">Cart</span>
            {itemCount > 0 && (
              <span className="font-mono text-[10px] opacity-40 uppercase tracking-widest">
                {itemCount} {itemCount === 1 ? "item" : "items"}
              </span>
            )}
          </div>
          <button onClick={onClose} className="text-white/50 hover:text-[#ff0055] transition-colors">
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-4 space-y-3">
          <AnimatePresence initial={false}>
            {cart.length === 0 ? (
              <motion.div key="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-center py-20">
                <ShoppingBag className="w-12 h-12 opacity-10 mx-auto mb-4" />
                <p className="font-mono text-xs opacity-30 uppercase tracking-widest">Your cart is empty</p>
                <button onClick={onClose} className="mt-6 font-mono text-xs text-[#ff0055] underline hover:opacity-70 transition-opacity">
                  Browse Drops →
                </button>
              </motion.div>
            ) : (
              cart.map(item => (
                <motion.div
                  key={`${item.productId}-${item.size}`}
                  initial={{ opacity: 0, x: 30 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 30, height: 0, marginBottom: 0, padding: 0 }}
                  transition={{ duration: 0.2 }}
                  className="flex gap-3 border border-white/10 p-3 hover:border-white/20 transition-colors"
                >
                  <img src={item.image} alt={item.title} className="w-16 h-20 object-cover flex-shrink-0 border border-white/5" referrerPolicy="no-referrer" />
                  <div className="flex-1 min-w-0">
                    <p className="font-display text-sm uppercase leading-tight truncate">{item.title}</p>
                    <p className="font-mono text-[10px] opacity-40 mt-0.5 uppercase tracking-widest">Size: {item.size}</p>
                    <p className="font-mono text-[#ff0055] text-sm mt-1 font-bold">{item.price}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <button
                        onClick={() => onChangeQty(item.productId, item.size, -1)}
                        className="w-6 h-6 flex items-center justify-center border border-white/20 hover:border-[#ff0055] hover:text-[#ff0055] transition-colors"
                      >
                        <Minus className="w-3 h-3" />
                      </button>
                      <span className="font-mono text-sm w-6 text-center">{item.quantity}</span>
                      <button
                        onClick={() => onChangeQty(item.productId, item.size, 1)}
                        className="w-6 h-6 flex items-center justify-center border border-white/20 hover:border-[#ff0055] hover:text-[#ff0055] transition-colors"
                      >
                        <Plus className="w-3 h-3" />
                      </button>
                      <button
                        onClick={() => onRemove(item.productId, item.size)}
                        className="ml-auto text-white/20 hover:text-[#ff0055] transition-colors"
                        title="Remove"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </motion.div>
              ))
            )}
          </AnimatePresence>
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="px-6 py-5 border-t border-white/10 space-y-3">
            <div className="flex justify-between items-center font-mono text-sm border-b border-white/5 pb-3">
              <span className="opacity-40 uppercase tracking-widest text-[10px]">Order Total</span>
              <span className="font-display text-2xl">{currency}{total.toFixed(2)}</span>
            </div>
            <motion.button
              whileTap={{ scale: 0.97 }}
              onClick={() => { onClose(); onNavigate("checkout"); }}
              className="w-full py-4 bg-[#ff0055] text-white font-display text-xl uppercase hover:bg-white hover:text-black transition-all"
            >
              CHECKOUT
            </motion.button>
            <button
              onClick={() => { onClose(); onNavigate("cart"); }}
              className="w-full py-2.5 border border-white/10 font-mono text-[10px] uppercase tracking-widest hover:border-white/40 transition-colors opacity-60 hover:opacity-100"
            >
              View Full Cart
            </button>
          </div>
        )}
      </motion.div>
    </>
  );
}

function FlyParticle({ from, to, onDone }: { from: { x: number; y: number }; to: { x: number; y: number }; onDone: () => void }) {
  return (
    <motion.div
      className="fixed z-[200] pointer-events-none w-8 h-8 rounded-full bg-[#ff0055] flex items-center justify-center"
      style={{ top: 0, left: 0 }}
      initial={{ x: from.x - 16, y: from.y - 16, scale: 1, opacity: 1 }}
      animate={{ x: to.x - 16, y: to.y - 16, scale: 0.25, opacity: 0 }}
      transition={{ duration: 0.55, ease: [0.25, 0.46, 0.45, 0.94] }}
      onAnimationComplete={onDone}
    >
      <ShoppingBag className="w-4 h-4 text-white" />
    </motion.div>
  );
}

import AdminPanel from "./AdminPanel";
import AuthModal from "./AuthModal";
import SmokeCursor from "./SmokeCursor";
import ArchivePage from "./pages/ArchivePage";
import TrashPage from "./pages/TrashPage";
import StockistsPage from "./pages/StockistsPage";
import ContactPage from "./pages/ContactPage";
import ProductPage from "./pages/ProductPage";
import ProfilePage from "./pages/ProfilePage";
import CartPage, { CartItem } from "./pages/CartPage";
import CheckoutPage from "./pages/CheckoutPage";
import ChatBot from "./ChatBot";

interface Product {
  id: number;
  title: string;
  tag: string;
  image: string;
  price: string;
}

const DEFAULT_DROPS: Product[] = [
  { id: 1, title: "NONAME RAW", tag: "LIMITED", image: "https://picsum.photos/seed/skateboard-deck-london/1000/1200", price: "£120" },
  { id: 2, title: "STREET SPORT HOODIE", tag: "NEW", image: "https://picsum.photos/seed/skateboarding-action-shot/1000/1200", price: "£95" },
  { id: 3, title: "URBAN TRACK PANTS", tag: "NEW", image: "https://picsum.photos/seed/skateboard-wheels-street/1000/1200", price: "£85" },
  { id: 4, title: "DISTRESSED STREETWEAR", tag: "SOLD OUT", image: "https://picsum.photos/seed/skateboarding-urban-style/1000/1200", price: "£145" },
  { id: 5, title: "NONAME PERFORMANCE TEE", tag: "NEW", image: "https://picsum.photos/seed/skateboard-art-design/1000/1200", price: "£55" },
  { id: 6, title: "GRAFFITI CARGO", tag: "LIMITED", image: "https://picsum.photos/seed/skateboarding-lifestyle/1000/1200", price: "£110" },
  { id: 7, title: "BLEACH STREET COLLAB", tag: "LIMITED", image: "/bleach.webp", price: "£135" },
];

function loadProducts(): Product[] {
  try {
    const stored = localStorage.getItem("noname_products");
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return DEFAULT_DROPS;
}

function loadCart(): CartItem[] {
  try {
    const stored = localStorage.getItem("noname_cart");
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return [];
}

function saveCart(cart: CartItem[]) {
  localStorage.setItem("noname_cart", JSON.stringify(cart));
}

function loadWishlist(): number[] {
  try { const s = localStorage.getItem("noname_wishlist"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return [];
}
function saveWishlist(w: number[]) { localStorage.setItem("noname_wishlist", JSON.stringify(w)); }

interface CurrentUser { username: string; email: string; }

function loadCurrentUser(): CurrentUser | null {
  try {
    const stored = localStorage.getItem("noname_current_user");
    if (stored) return JSON.parse(stored);
  } catch { /* ignore */ }
  return null;
}

type Page = "home" | "archive" | "trash" | "stockists" | "contact" | "profile" | "cart" | "checkout" | { type: "product"; id: number };
type Lang = "en" | "ka";

// Next drop countdown target — change this date for real drops
const NEXT_DROP = new Date("2026-04-20T12:00:00");

function useCountdown(target: Date) {
  const calc = () => {
    const diff = target.getTime() - Date.now();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
}

const TRANSLATIONS = {
  en: {
    drops: "Drops", archive: "Archive", trash: "Trash", stockists: "Stockists", contact: "Contact",
    signIn: "Sign In", signOut: "Sign Out", signUp: "Sign Up",
    searchPlaceholder: "Search drops or pages...",
    estLondon: "EST. LONDON 2026",
    latestDrops: "LATEST DROPS", searchResults: "SEARCH RESULTS",
    limitedRun: "Limited Run Only", found: "found",
    viewItem: "VIEW ITEM", soldOut: "SOLD OUT",
    noResults: "NOTHING.", noResultsSub: "No drops match",
    rawStreet: "RAW\nSTREET",
    editorialBody: "NONAME is where the street meets the studio. Our gear is hand-distressed and our sports gear is built for the urban athlete. Graffiti in our blood, quality in our thread.",
    joinCrew: "JOIN THE CREW",
    footerTagline: "NONAME STREET & SPORTS.\nGRAFFITI INSPIRED. LONDON BORN.",
    links: "LINKS", social: "SOCIAL",
    findUs: "FIND US — SHOREDITCH, LONDON",
    copyright: "© 2026 NONAME STUDIO",
  },
  ka: {
    drops: "დრაფები", archive: "არქივი", trash: "გაყიდვა", stockists: "მაღაზიები", contact: "კონტაქტი",
    signIn: "შესვლა", signOut: "გასვლა", signUp: "რეგისტრაცია",
    searchPlaceholder: "მოძებნე...",
    estLondon: "დაარსდა. ლონდონი 2026",
    latestDrops: "ბოლო დრაფები", searchResults: "ძიების შედეგები",
    limitedRun: "მხოლოდ შეზღუდული", found: "ნაპოვნი",
    viewItem: "ნახვა", soldOut: "გაყიდულია",
    noResults: "არარაფერი.", noResultsSub: "დრაფი ვერ მოიძებნა",
    rawStreet: "ნედლი\nქუჩა",
    editorialBody: "NONAME — ქუჩა სტუდიასთან შეხვედრის ადგილი. ჩვენი ტანსაცმელი ხელით არის დამუშავებული, სპორტული ტანსაცმელი კი ურბანული სპორტსმენებისთვის. გრაფიტი სისხლში, ხარისხი ძაფში.",
    joinCrew: "შემოგვიერთდი",
    footerTagline: "NONAME ქუჩა და სპორტი.\nგრაფიტით შთაგონებული. ლონდონში შობილი.",
    links: "ბმულები", social: "სოციალური",
    findUs: "გვიპოვე — შორდიჩი, ლონდონი",
    copyright: "© 2026 NONAME სტუდია",
  },
};

export default function App() {
  const [isAdmin, setIsAdmin] = useState(() => window.location.hash === "#admin");
  const [products, setProducts] = useState<Product[]>(loadProducts);
  const [currentUser, setCurrentUser] = useState<CurrentUser | null>(loadCurrentUser);
  const [authModal, setAuthModal] = useState<{ open: boolean; mode: "signin" | "signup" }>({ open: false, mode: "signin" });
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [page, setPage] = useState<Page>("home");
  const [cart, setCart] = useState<CartItem[]>(loadCart);
  const [lang, setLang] = useState<Lang>("en");
  const t = TRANSLATIONS[lang];
  const [wishlist, setWishlist] = useState<number[]>(loadWishlist);
  const countdown = useCountdown(NEXT_DROP);
  const [cartDrawerOpen, setCartDrawerOpen] = useState(false);
  const [cartBounce, setCartBounce] = useState(false);
  const [flyParticles, setFlyParticles] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const cartIconRef = useRef<HTMLButtonElement>(null);

  function handleToggleWishlist(productId: number) {
    setWishlist(prev => {
      const next = prev.includes(productId) ? prev.filter(id => id !== productId) : [...prev, productId];
      saveWishlist(next);
      return next;
    });
  }
  const searchInputRef = useRef<HTMLInputElement>(null);

  const cartCount = cart.reduce((a, i) => a + i.quantity, 0);

  useEffect(() => {
    const onStorage = (e: StorageEvent) => {
      if (e.key === "noname_products") setProducts(loadProducts());
    };
    window.addEventListener("storage", onStorage);
    return () => window.removeEventListener("storage", onStorage);
  }, []);

  useEffect(() => {
    if (searchOpen) { setTimeout(() => searchInputRef.current?.focus(), 50); }
    else { setSearchQuery(""); }
  }, [searchOpen]);

  useEffect(() => {
    const onHash = () => setIsAdmin(window.location.hash === "#admin");
    window.addEventListener("hashchange", onHash);
    return () => window.removeEventListener("hashchange", onHash);
  }, []);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, [page]);

  function scrollToDrops() {
    setTimeout(() => {
      document.getElementById("drops-section")?.scrollIntoView({ behavior: "smooth" });
    }, 80);
  }

  function navigate(target: string | Page) {
    if (target === "drops") {
      if (page === "home") {
        scrollToDrops();
      } else {
        setPage("home");
        setTimeout(() => {
          document.getElementById("drops-section")?.scrollIntoView({ behavior: "smooth" });
        }, 150);
      }
    } else {
      setPage(target as Page);
    }
  }

  function handleAuth(user: CurrentUser) {
    setCurrentUser(user);
    localStorage.setItem("noname_current_user", JSON.stringify(user));
    setAuthModal({ open: false, mode: "signin" });
  }

  function handleSignOut() {
    setCurrentUser(null);
    localStorage.removeItem("noname_current_user");
    setPage("home");
  }

  function handleUpdateUser(updated: CurrentUser) {
    setCurrentUser(updated);
    localStorage.setItem("noname_current_user", JSON.stringify(updated));
    try {
      const users = JSON.parse(localStorage.getItem("noname_users") || "[]");
      const idx = users.findIndex((u: CurrentUser) => u.email === currentUser?.email);
      if (idx !== -1) { users[idx] = { ...users[idx], ...updated }; localStorage.setItem("noname_users", JSON.stringify(users)); }
    } catch { /* ignore */ }
  }

  function handleAddToCart(product: Product, size: string, sourcePos?: { x: number; y: number }) {
    setCart((prev) => {
      const existing = prev.find((i) => i.productId === product.id && i.size === size);
      let next: CartItem[];
      if (existing) {
        next = prev.map((i) =>
          i.productId === product.id && i.size === size ? { ...i, quantity: i.quantity + 1 } : i
        );
      } else {
        next = [...prev, { productId: product.id, title: product.title, image: product.image, price: product.price, size, quantity: 1 }];
      }
      saveCart(next);
      return next;
    });
    // Bounce the cart icon
    setCartBounce(true);
    setTimeout(() => setCartBounce(false), 600);
    // Fire fly particle
    if (sourcePos && cartIconRef.current) {
      const iconRect = cartIconRef.current.getBoundingClientRect();
      const to = { x: iconRect.left + iconRect.width / 2, y: iconRect.top + iconRect.height / 2 };
      const id = Date.now();
      setFlyParticles(prev => [...prev, { id, x: sourcePos.x, y: sourcePos.y }]);
      setTimeout(() => setFlyParticles(prev => prev.filter(p => p.id !== id)), 700);
      // Show drawer after particle lands
      setTimeout(() => setCartDrawerOpen(true), 500);
    }
  }

  function handleRemoveFromCart(productId: number, size: string) {
    setCart((prev) => {
      const next = prev.filter((i) => !(i.productId === productId && i.size === size));
      saveCart(next);
      return next;
    });
  }

  function handleChangeQty(productId: number, size: string, delta: number) {
    setCart((prev) => {
      const next = prev
        .map((i) => i.productId === productId && i.size === size ? { ...i, quantity: i.quantity + delta } : i)
        .filter((i) => i.quantity > 0);
      saveCart(next);
      return next;
    });
  }

  function handleClearCart() {
    setCart([]);
    saveCart([]);
  }

  const PAGE_ROUTES = [
    { label: "Drops", target: "drops", keywords: ["drops", "drop", "shop", "latest"] },
    { label: "Archive", target: "archive", keywords: ["archive", "past", "old", "season"] },
    { label: "Trash", target: "trash", keywords: ["trash", "sale", "clearance", "discount"] },
    { label: "Stockists", target: "stockists", keywords: ["stockists", "stockist", "store", "stores", "location", "where"] },
    { label: "Contact", target: "contact", keywords: ["contact", "message", "email", "reach"] },
    { label: "Cart", target: "cart", keywords: ["cart", "bag", "basket"] },
    { label: "Profile", target: "profile", keywords: ["profile", "account", "me", "user"] },
  ];

  const pageSuggestions = searchQuery.trim()
    ? PAGE_ROUTES.filter((r) =>
        r.keywords.some((k) => k.startsWith(searchQuery.trim().toLowerCase())) ||
        r.label.toLowerCase().startsWith(searchQuery.trim().toLowerCase())
      )
    : [];

  const filteredProducts = searchQuery.trim()
    ? products.filter((p) => p.title.toLowerCase().includes(searchQuery.toLowerCase()))
    : products;

  if (isAdmin) {
    return (
      <AdminPanel
        products={products}
        setProducts={setProducts}
        onExit={() => { window.location.hash = ""; setIsAdmin(false); }}
      />
    );
  }

  const Nav = (
    <>
      {authModal.open && (
        <AuthModal
          mode={authModal.mode}
          onClose={() => setAuthModal({ ...authModal, open: false })}
          onAuth={handleAuth}
          onSwitchMode={(mode) => setAuthModal({ open: true, mode })}
        />
      )}
      <nav className="fixed top-0 w-full z-50 p-6 flex justify-between items-center mix-blend-difference">
        <button
          onClick={() => navigate("home")}
          className="text-4xl font-graffiti tracking-tighter hover:skew-x-12 transition-transform cursor-pointer"
        >
          NONAME<span className="text-[#ff0055]">.</span>
        </button>
        <div className="hidden md:flex items-center gap-8">
          <div className="flex space-x-8 text-[20px] font-bold uppercase tracking-tighter">
            <button onClick={() => navigate("drops")} className="hover:line-through decoration-[#ff0055] decoration-2">{t.drops}</button>
            <button onClick={() => navigate("archive")} className="hover:line-through decoration-[#ff0055] decoration-2">{t.archive}</button>
            <button onClick={() => navigate("trash")} className="hover:line-through decoration-[#ff0055] decoration-2">{t.trash}</button>
            <button onClick={() => navigate("stockists")} className="hover:line-through decoration-[#ff0055] decoration-2">{t.stockists}</button>
          </div>
          {/* Next drop countdown */}
          <div className="border border-white/20 px-6 py-2 flex items-center gap-4">
            <span className="font-mono text-[11px] uppercase tracking-widest opacity-40">{lang === "en" ? "Next Drop" : "შემდეგი"}</span>
            <div className="flex items-center gap-2 font-mono text-[20px] text-[#ff0055]">
              <span>{String(countdown.d).padStart(2, "0")}d</span>
              <span className="opacity-40">:</span>
              <span>{String(countdown.h).padStart(2, "0")}h</span>
              <span className="opacity-40">:</span>
              <span>{String(countdown.m).padStart(2, "0")}m</span>
              <span className="opacity-40">:</span>
              <span>{String(countdown.s).padStart(2, "0")}s</span>
            </div>
          </div>
        </div>
        <div className="flex items-center space-x-4">
          {/* Search */}
          <div className="flex items-center">
            <AnimatePresence>
              {searchOpen && (
                <div className="relative">
                  <motion.input
                    ref={searchInputRef}
                    initial={{ width: 0, opacity: 0 }}
                    animate={{ width: 200, opacity: 1 }}
                    exit={{ width: 0, opacity: 0 }}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                    type="text"
                    value={searchQuery}
                    onChange={(e) => {
                      const q = e.target.value;
                      setSearchQuery(q);
                      // If matches a page name, navigate immediately
                      const pageMap: Record<string, string> = {
                        drops: "drops", archive: "archive", trash: "trash",
                        stockists: "stockists", contact: "contact", cart: "cart", profile: "profile",
                      };
                      const matched = pageMap[q.trim().toLowerCase()];
                      if (matched) {
                        setSearchOpen(false);
                        setSearchQuery("");
                        navigate(matched);
                        return;
                      }
                      // Otherwise filter products on home page
                      if (page !== "home") { setPage("home"); }
                      setTimeout(() => document.getElementById("drops-section")?.scrollIntoView({ behavior: "smooth" }), 150);
                    }}
                    placeholder={t.searchPlaceholder}
                    className="bg-transparent border-b-2 border-white outline-none font-mono text-[10px] tracking-widest placeholder:opacity-30 mr-2"
                    onKeyDown={(e) => {
                      if (e.key === "Escape") { setSearchOpen(false); setSearchQuery(""); }
                      if (e.key === "Enter" && pageSuggestions.length > 0) {
                        setSearchOpen(false);
                        setSearchQuery("");
                        navigate(pageSuggestions[0].target);
                      }
                    }}
                  />
                  {/* Page suggestions dropdown */}
                  {pageSuggestions.length > 0 && searchQuery.trim() && (
                    <div className="absolute top-full left-0 mt-1 bg-[#111] border border-white/20 min-w-full z-50">
                      {pageSuggestions.map((s) => (
                        <button
                          key={s.target}
                          onMouseDown={(e) => { e.preventDefault(); setSearchOpen(false); setSearchQuery(""); navigate(s.target); }}
                          className="block w-full text-left px-3 py-2 font-mono text-[9px] uppercase tracking-widest hover:bg-[#ff0055] hover:text-white transition-colors"
                        >
                          → {s.label}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              )}
            </AnimatePresence>
            <button onClick={() => setSearchOpen(!searchOpen)} className="hover:text-[#ff0055] transition-colors">
              {searchOpen ? <X className="w-5 h-5" /> : <Search className="w-5 h-5" />}
            </button>
          </div>

          {/* Auth */}
          {currentUser ? (
            <div className="flex items-center space-x-2">
              <button onClick={() => navigate("profile")} className="flex items-center gap-2 hover:text-[#ff0055] transition-colors">
                <User className="w-5 h-5" />
                <span className="text-[10px] font-mono uppercase hidden md:inline">{currentUser.username}</span>
              </button>
              <button onClick={handleSignOut} title="Sign Out">
                <LogOut className="w-4 h-4 opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all" />
              </button>
            </div>
          ) : (
            <div className="hidden md:flex items-center space-x-3 text-[10px] font-bold uppercase tracking-tighter">
              <button onClick={() => setAuthModal({ open: true, mode: "signin" })} className="hover:text-[#ff0055] transition-colors">
                {t.signIn}
              </button>
              <button onClick={() => setAuthModal({ open: true, mode: "signup" })} className="border border-white px-3 py-1 hover:bg-white hover:text-black transition-all">
                {t.signUp}
              </button>
            </div>
          )}

          {/* Cart */}
          <motion.button
            ref={cartIconRef}
            onClick={() => setCartDrawerOpen(true)}
            className="relative group"
            animate={cartBounce ? { scale: [1, 1.45, 0.9, 1.1, 1] } : { scale: 1 }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          >
            <ShoppingBag className="w-6 h-6 cursor-pointer group-hover:text-[#ff0055] transition-colors" />
            <AnimatePresence>
              {cartCount > 0 && (
                <motion.span
                  key={cartCount}
                  initial={{ scale: 0, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  exit={{ scale: 0, opacity: 0 }}
                  transition={{ type: "spring", stiffness: 500, damping: 20 }}
                  className="absolute -top-2 -right-2 bg-[#ff0055] text-white text-[8px] font-mono font-bold w-4 h-4 rounded-full flex items-center justify-center"
                >
                  {cartCount}
                </motion.span>
              )}
            </AnimatePresence>
          </motion.button>
          {/* Language toggle */}
          <button
            onClick={() => setLang(l => l === "en" ? "ka" : "en")}
            className="font-mono text-[10px] uppercase tracking-widest border border-white/30 px-2 py-0.5 hover:border-[#ff0055] hover:text-[#ff0055] transition-all"
          >
            {lang === "en" ? "Geo" : "Eng"}
          </button>
          <Menu className="w-6 h-6 cursor-pointer md:hidden" />
        </div>
      </nav>
    </>
  );

  const CartDrawerPortal = (
    <>
      <AnimatePresence>
        {cartDrawerOpen && (
          <CartDrawer
            cart={cart}
            onClose={() => setCartDrawerOpen(false)}
            onNavigate={(p) => { setCartDrawerOpen(false); navigate(p); }}
            onRemove={handleRemoveFromCart}
            onChangeQty={handleChangeQty}
          />
        )}
      </AnimatePresence>
      {flyParticles.map(p => (
        <FlyParticle
          key={p.id}
          from={{ x: p.x, y: p.y }}
          to={cartIconRef.current
            ? { x: cartIconRef.current.getBoundingClientRect().left + cartIconRef.current.getBoundingClientRect().width / 2, y: cartIconRef.current.getBoundingClientRect().top + cartIconRef.current.getBoundingClientRect().height / 2 }
            : { x: window.innerWidth - 60, y: 40 }}
          onDone={() => setFlyParticles(prev => prev.filter(fp => fp.id !== p.id))}
        />
      ))}
    </>
  );

  // Non-home pages
  if (page === "archive") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<ArchivePage onNavigate={navigate} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "trash") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<TrashPage onNavigate={navigate} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "stockists") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<StockistsPage onNavigate={navigate} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "contact") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<ContactPage onNavigate={navigate} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "cart") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<CartPage cart={cart} onNavigate={navigate} onRemove={handleRemoveFromCart} onChangeQty={handleChangeQty} onClear={handleClearCart} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "checkout") return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<CheckoutPage cart={cart} onNavigate={navigate} onOrderComplete={handleClearCart} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  if (page === "profile") {
    if (!currentUser) { setPage("home"); return null; }
    const wishlistProducts = products.filter(p => wishlist.includes(p.id));
    return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<ProfilePage user={currentUser} onNavigate={navigate} onSignOut={handleSignOut} onUpdateUser={handleUpdateUser} wishlistProducts={wishlistProducts} onToggleWishlist={handleToggleWishlist} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  }
  if (typeof page === "object" && page.type === "product") {
    const product = products.find((p) => p.id === page.id);
    if (product) return <div className="grain bg-[#0a0a0a]"><SmokeCursor />{Nav}<ProductPage product={product} allProducts={products} onNavigate={navigate} onProductClick={(id) => setPage({ type: "product", id })} onAddToCart={handleAddToCart} isWishlisted={wishlist.includes(page.id)} onToggleWishlist={handleToggleWishlist} /><ChatBot lang={lang} />{CartDrawerPortal}</div>;
  }

  // Home page
  return (
    <div className="min-h-screen font-mono grain bg-[#0a0a0a] text-white selection:bg-[#ff0055] selection:text-white">
      <SmokeCursor />
      {Nav}

      {/* Hero Section — pure black */}
      <section className="relative h-screen flex flex-col justify-center items-center overflow-hidden pt-20 bg-[#0a0a0a]">
        {/* Subtle radial glow only */}
        <div className="absolute inset-0 pointer-events-none" style={{ background: "radial-gradient(ellipse 70% 60% at 50% 50%, rgba(255,0,85,0.06) 0%, transparent 70%)" }} />

        <div className="z-10 text-center px-6">
          <motion.div
            initial={{ rotate: -5, scale: 0.8, opacity: 0 }}
            animate={{ rotate: 0, scale: 1, opacity: 1 }}
            transition={{ type: "spring", stiffness: 200 }}
            className="mb-4"
          >
            <span className="font-graffiti text-2xl text-[#ff0055] -rotate-12 inline-block">{t.estLondon}</span>
          </motion.div>

          <h1 className="text-[18vw] md:text-[15vw] font-graffiti leading-[0.75] uppercase italic tracking-tighter mb-8 drop-shadow-[8px_8px_0px_rgba(255,0,85,0.5)]">
            NONAME
          </h1>

        </div>

        <motion.div
          animate={{ y: [0, -20, 0], rotate: [0, 5, 0] }}
          transition={{ duration: 4, repeat: Infinity }}
          className="absolute top-1/4 right-10 hidden lg:block"
        >
          <div className="tape" style={{ fontSize: "20px", padding: "6px 20px" }}>baqra</div>
        </motion.div>
        <motion.div
          animate={{ y: [0, 20, 0], rotate: [0, -5, 0] }}
          transition={{ duration: 5, repeat: Infinity }}
          className="absolute bottom-1/4 left-10 hidden lg:block"
        >
          <div className="tape bg-[#ff0055] text-white" style={{ fontSize: "20px", padding: "6px 20px" }}>glokino</div>
        </motion.div>
      </section>

      {/* Marquee */}
      <div className="bg-[#ff0055] text-white py-2 overflow-hidden whitespace-nowrap border-y-4 border-black rotate-1">
        <div className="marquee-track">
          {[...Array(10)].map((_, i) => (
            <span key={i} className="text-2xl md:text-4xl font-graffiti uppercase mx-4">
              * NONAME * STREET SPORTS * GRAFFITI ONLY * LONDON STYLE *
            </span>
          ))}
        </div>
      </div>

      {/* Drops Grid */}
      <section id="drops-section" className="py-24 px-6 max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-60px" }}
          transition={{ type: "spring", stiffness: 70, damping: 18 }}
          className="flex justify-between items-end mb-12"
        >
          <h2 className="text-6xl font-display uppercase italic underline decoration-[#ff0055]">
            {searchQuery.trim() ? t.searchResults : t.latestDrops}
          </h2>
          <div className="font-hand text-xl text-[#ff0055]">
            {searchQuery.trim() ? `${filteredProducts.length} ${t.found}` : t.limitedRun}
          </div>
        </motion.div>

        {filteredProducts.length === 0 && searchQuery.trim() && (
          <div className="text-center py-24">
            <p className="font-graffiti text-4xl opacity-20 mb-4">{t.noResults}</p>
            <p className="font-mono text-xs opacity-40">{t.noResultsSub} "{searchQuery}"</p>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {filteredProducts.map((drop, index) => (
            <motion.div
              key={drop.id}
              initial={{ opacity: 0, y: 48, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ type: "spring", stiffness: 75, damping: 18, delay: index * 0.07 }}
              className="group relative cursor-pointer"
              onClick={() => setPage({ type: "product", id: drop.id })}
            >
              <div className="relative aspect-[3/4] overflow-hidden distorted-border mb-4">
                <img
                  src={drop.image}
                  alt={drop.title}
                  className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110 group-hover:brightness-110 will-change-transform"
                  referrerPolicy="no-referrer"
                />
                <div className={`absolute top-4 right-4 px-3 py-1 font-mono text-[10px] font-bold ${drop.tag === "SOLD OUT" ? "bg-red-600 text-white" : "bg-white text-black"}`}>
                  {drop.tag}
                </div>
                <button
                  onClick={e => { e.stopPropagation(); handleToggleWishlist(drop.id); }}
                  className="absolute top-4 left-4 z-20 w-8 h-8 flex items-center justify-center bg-black/50 backdrop-blur-sm transition-all hover:scale-110"
                >
                  <Heart className={`w-4 h-4 transition-colors ${wishlist.includes(drop.id) ? "fill-[#ff0055] text-[#ff0055]" : "text-white"}`} />
                </button>
                <div className="absolute inset-0 z-10 bg-black/0 group-hover:bg-black/20 transition-all flex items-end justify-center pb-6 opacity-0 group-hover:opacity-100 pointer-events-none">
                  <span className="font-display text-xl uppercase bg-white text-black px-6 py-2">{t.viewItem}</span>
                </div>
              </div>
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-3xl font-display uppercase leading-none mb-1 group-hover:text-[#ff0055] transition-colors">{drop.title}</h3>
                  <div className="flex space-x-2">
                    <Skull className="w-4 h-4 opacity-30" />
                    <Trash2 className="w-4 h-4 opacity-30" />
                  </div>
                </div>
                <div className="text-2xl font-display">{drop.price}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Editorial Section */}
      <section className="py-24 bg-white text-black -rotate-1 w-[110%] -ml-[5%]">
        <div className="max-w-7xl mx-auto px-12 grid grid-cols-1 md:grid-cols-2 gap-12 items-center rotate-1">
          <div className="relative">
            <img
              src={localStorage.getItem("noname_editorial_image") || "https://picsum.photos/seed/skateboarder-jump-london/800/800"}
              alt="NONAME Editorial"
              className="w-full aspect-auto object-contain distorted-border"
              referrerPolicy="no-referrer"
            />
            <div className="absolute -top-6 -right-6 font-graffiti text-4xl text-[#ff0055] rotate-12">NONAME.</div>
          </div>
          <div>
            <h2 className="text-7xl md:text-9xl font-graffiti leading-[0.8] mb-8" style={{ whiteSpace: "pre-line" }}>{t.rawStreet}</h2>
            <p className="text-lg font-mono mb-8 max-w-md">
              {t.editorialBody}
            </p>
            <button
              onClick={() => setAuthModal({ open: true, mode: "signup" })}
              className="flex items-center space-x-4 hover:gap-6 transition-all group"
            >
              <Zap className="w-8 h-8 fill-black group-hover:fill-[#ff0055] transition-colors" />
              <span className="font-graffiti text-2xl underline decoration-black decoration-4 group-hover:decoration-[#ff0055] transition-all">{t.joinCrew}</span>
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="py-24 px-6 border-t-4 border-white/10 mt-24">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-12">
          <div>
            <button
              onClick={() => navigate("home")}
              className="text-6xl font-graffiti tracking-tighter mb-4 block hover:text-[#ff0055] transition-colors"
            >
              NONAME
            </button>
            <p className="font-mono text-xs opacity-50 max-w-xs" style={{ whiteSpace: "pre-line" }}>
              {t.footerTagline}
            </p>
          </div>
          <div className="grid grid-cols-2 gap-12">
            <div>
              <h4 className="font-display text-xl mb-4 text-[#ff0055]">{t.links}</h4>
              <ul className="font-mono text-xs space-y-2 uppercase">
                <li><button onClick={() => navigate("drops")} className="hover:underline hover:text-[#ff0055] transition-colors">{t.drops}</button></li>
                <li><button onClick={() => navigate("archive")} className="hover:underline hover:text-[#ff0055] transition-colors">{t.archive}</button></li>
                <li><button onClick={() => navigate("contact")} className="hover:underline hover:text-[#ff0055] transition-colors">{t.contact}</button></li>
                <li><button onClick={() => navigate("stockists")} className="hover:underline hover:text-[#ff0055] transition-colors">{t.stockists}</button></li>
              </ul>
            </div>
            <div>
              <h4 className="font-display text-xl mb-4 text-[#ff0055]">{t.social}</h4>
              <div className="flex space-x-4">
                <IgDropdown />
                <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">
                  <Twitter className="w-6 h-6" />
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">
                  <Linkedin className="w-6 h-6" />
                </a>
                <a href="#" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">
                  <FacebookIcon />
                </a>
              </div>
            </div>
          </div>
        </div>
        {/* Google Map */}
        <div className="max-w-7xl mx-auto mt-16 border border-white/10 overflow-hidden" style={{ boxShadow: "4px 4px 0 #ff0055" }}>
          <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 px-4 py-2 border-b border-white/10">
            {t.findUs}
          </div>
          <iframe
            src="https://maps.google.com/maps?q=Shoreditch,London,UK&z=15&output=embed"
            width="100%"
            height="280"
            style={{ border: 0, display: "block" }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          />
        </div>

        {/* About Us */}
        <motion.div initial={{ opacity: 0, y: 40 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="max-w-7xl mx-auto mt-16 pt-16 border-t border-white/10">
          <div className="font-graffiti text-[#ff0055] text-xl mb-2">
            {lang === "en" ? "WHO WE ARE" : "ვინ ვართ"}
          </div>
          <h2 className="text-[8vw] md:text-[4vw] font-display uppercase italic leading-none mb-12">
            {lang === "en" ? "ABOUT US" : "ჩვენს შესახებ"}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12 border-t border-white/10 pt-12">
            <div className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#ff0055] mb-3">
                {lang === "en" ? "THE BRAND" : "ბრენდი"}
              </div>
              <p className="font-mono text-sm opacity-60 leading-relaxed">
                {lang === "en"
                  ? "NONAME was born on the streets of London in 2026. We don't follow trends — we make them. Every piece we drop is a statement, not just a garment."
                  : "NONAME დაიბადა ლონდონის ქუჩებზე 2026 წელს. ჩვენ ტენდენციებს არ მივყვებით — ჩვენ ვქმნით მათ. თითოეული ნაჭერი განცხადებაა, არა უბრალო სამოსი."}
              </p>
            </div>
            <div className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#ff0055] mb-3">
                {lang === "en" ? "THE CRAFT" : "ხელოვნება"}
              </div>
              <p className="font-mono text-sm opacity-60 leading-relaxed">
                {lang === "en"
                  ? "Every item is hand-distressed and limited. No mass production, no restocks. Once it's gone, it's gone. Quality over quantity — always."
                  : "თითოეული ნივთი ხელით არის დამუშავებული და შეზღუდული. არ არის მასიური წარმოება, არ არის შევსება. გაქრა — გაქრა. ყოველთვის ხარისხი რაოდენობაზე მაღლა."}
              </p>
            </div>
            <div className="space-y-4">
              <div className="font-mono text-[10px] uppercase tracking-widest text-[#ff0055] mb-3">
                {lang === "en" ? "THE CULTURE" : "კულტურა"}
              </div>
              <p className="font-mono text-sm opacity-60 leading-relaxed">
                {lang === "en"
                  ? "Graffiti. Skateboarding. Street sports. These aren't just aesthetics — they're our roots. NONAME is a lifestyle built for those who live outside the lines."
                  : "გრაფიტი. სკეიტბორდინგი. ქუჩის სპორტი. ეს მხოლოდ ესთეტიკა არ არის — ეს ჩვენი ფესვებია. NONAME ცხოვრების წესია მათთვის, ვინც ხაზებს გარეთ ცხოვრობს."}
              </p>
            </div>
          </div>
        </motion.div>

        <div className="max-w-7xl mx-auto mt-24 pt-8 border-t border-white/5 text-[10px] font-mono opacity-30 flex justify-between">
          <p>{t.copyright}</p>
          <a href="#admin" className="hover:opacity-100 transition-opacity" title="Admin">ADMIN</a>
        </div>
      </footer>
      <ChatBot lang={lang} />
      {CartDrawerPortal}
    </div>
  );
}
