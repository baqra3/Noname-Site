/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, type ElementType } from "react";
import { motion } from "motion/react";
import {
  Package, ShoppingBag, TrendingUp, LogOut, Plus, Edit2, Trash2,
  X, Check, Eye, EyeOff, LayoutDashboard, Settings, Archive,
  MapPin, Tag, Search, Filter, Download, Copy, ArrowRightLeft,
  SortAsc, Globe, BarChart2, Zap, RefreshCw, AlertTriangle,
  Bell, Instagram, Twitter, Linkedin, Facebook, Calendar, Store, Link,
} from "lucide-react";

interface Product {
  id: number;
  title: string;
  tag: string;
  image: string;
  price: string;
}

interface Order {
  id: string;
  customer: string;
  product: string;
  amount: string;
  status: "pending" | "shipped" | "delivered";
  date: string;
}

export interface Stockist {
  id: number;
  city: string;
  country: string;
  name: string;
  address: string;
  hours: string;
}

export interface ArchiveProduct {
  id: number;
  title: string;
  tag: string;
  image: string;
  price: string;
}

export interface TrashProduct {
  id: number;
  title: string;
  image: string;
  originalPrice: string;
  discount: number;
}

const MOCK_ORDERS_DEFAULT: Order[] = [
  { id: "NN-001", customer: "Jake M.",  product: "NONAME RAW",            amount: "£120", status: "delivered", date: "2026-03-28" },
  { id: "NN-002", customer: "Sarah K.", product: "STREET SPORT HOODIE",   amount: "£95",  status: "shipped",   date: "2026-03-29" },
  { id: "NN-003", customer: "Tom B.",   product: "GRAFFITI CARGO",         amount: "£110", status: "pending",   date: "2026-03-30" },
  { id: "NN-004", customer: "Mia R.",   product: "NONAME PERFORMANCE TEE", amount: "£55",  status: "delivered", date: "2026-03-27" },
  { id: "NN-005", customer: "Dan L.",   product: "URBAN TRACK PANTS",      amount: "£85",  status: "shipped",   date: "2026-03-29" },
];

const DEFAULT_STOCKISTS: Stockist[] = [
  { id: 1, city: "LONDON",   country: "UK",     name: "Boxpark Shoreditch",  address: "2-10 Bethnal Green Rd, London E1 6GY",          hours: "Mon–Sat 11–8, Sun 12–6" },
  { id: 2, city: "LONDON",   country: "UK",     name: "Carnaby Street Store",address: "14 Carnaby St, London W1F 9PR",                 hours: "Mon–Sat 10–7, Sun 12–6" },
  { id: 3, city: "NEW YORK", country: "USA",    name: "SoHo Flagship",       address: "127 Prince St, New York, NY 10012",             hours: "Daily 11–8" },
  { id: 4, city: "TOKYO",    country: "JAPAN",  name: "Harajuku District",   address: "6-31-8 Jingumae, Shibuya, Tokyo 150-0001",      hours: "Daily 12–9" },
  { id: 5, city: "TOKYO",    country: "JAPAN",  name: "Shibuya Scramble",    address: "2-21-1 Shibuya, Tokyo 150-0002",                hours: "Daily 11–9" },
  { id: 6, city: "PARIS",    country: "FRANCE", name: "Le Marais",           address: "12 Rue de la Verrerie, 75004 Paris",            hours: "Mon–Sat 11–7:30" },
  { id: 7, city: "BERLIN",   country: "GERMANY",name: "Mitte Concept",       address: "Rosenthaler Str. 40-41, 10178 Berlin",          hours: "Mon–Sat 12–8" },
];

const DEFAULT_PASSWORD = "Nikanika_2017";

type Tab = "dashboard" | "products" | "orders" | "archive" | "trash" | "stockists" | "settings";

const DEFAULT_ARCHIVE: ArchiveProduct[] = [
  { id: 1, title: "AW25 HOODED SHELL",  tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-shell-jacket/1000/1200",  price: "£180" },
  { id: 2, title: "SS25 GRAPHIC TEE",   tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-graphic-tee/1000/1200",   price: "£65"  },
  { id: 3, title: "FW24 CARGO PANT",    tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-cargo-pant/1000/1200",    price: "£130" },
  { id: 4, title: "SS24 TRACK JACKET",  tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-track-jacket/1000/1200",  price: "£145" },
];

const DEFAULT_TRASH: TrashProduct[] = [
  { id: 1, title: "OVERSTOCK HOODIE", image: "https://picsum.photos/seed/trash-hoodie-sale/1000/1200",   originalPrice: "£120", discount: 50 },
  { id: 2, title: "SAMPLE JOGGER",    image: "https://picsum.photos/seed/trash-jogger-sale/1000/1200",   originalPrice: "£85",  discount: 70 },
  { id: 3, title: "DEADSTOCK TEE",    image: "https://picsum.photos/seed/trash-tee-deadstock/1000/1200", originalPrice: "£55",  discount: 60 },
];

function loadStockists(): Stockist[] {
  try { const s = localStorage.getItem("noname_stockists"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_STOCKISTS;
}
function loadArchiveProducts(): ArchiveProduct[] {
  try { const s = localStorage.getItem("noname_archive_products"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_ARCHIVE;
}
function loadTrashProducts(): TrashProduct[] {
  try { const s = localStorage.getItem("noname_trash_products"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_TRASH;
}

export default function AdminPanel({
  products,
  setProducts,
  onExit,
}: {
  products: Product[];
  setProducts: (p: Product[]) => void;
  onExit: () => void;
}) {
  const [authed, setAuthed] = useState(false);
  const [pw, setPw] = useState("");
  const [pwError, setPwError] = useState(false);
  const [showPw, setShowPw] = useState(false);
  const [tab, setTab] = useState<Tab>("dashboard");

  // Orders state
  const [orders, setOrders] = useState<Order[]>(MOCK_ORDERS_DEFAULT);

  // Products
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [showProductForm, setShowProductForm] = useState(false);
  const [formData, setFormData] = useState({ title: "", tag: "NEW", image: "", price: "" });
  const [formError, setFormError] = useState("");

  // Filter / search / sort state
  const [productSearch, setProductSearch] = useState("");
  const [productTagFilter, setProductTagFilter] = useState("ALL");
  const [productSort, setProductSort] = useState<"name"|"price-asc"|"price-desc">("name");
  const [orderSearch, setOrderSearch] = useState("");
  const [orderStatusFilter, setOrderStatusFilter] = useState("ALL");
  const [archiveSearch, setArchiveSearch] = useState("");
  const [trashSearch, setTrashSearch] = useState("");
  const [stockistSearch, setStockistSearch] = useState("");
  const [stockistCountry, setStockistCountry] = useState("ALL");
  const [stockistView, setStockistView] = useState<"table"|"cards">("table");

  // Archive
  const [archiveProducts, setArchiveProducts] = useState<ArchiveProduct[]>(loadArchiveProducts);
  const [archiveSeason, setArchiveSeason] = useState(() => localStorage.getItem("noname_archive_season") || "Season 01 — 2026");
  const [archiveSeasonSaved, setArchiveSeasonSaved] = useState(false);
  const [editingArchive, setEditingArchive] = useState<ArchiveProduct | null>(null);
  const [showArchiveForm, setShowArchiveForm] = useState(false);
  const [archiveForm, setArchiveForm] = useState({ title: "", tag: "SOLD OUT", image: "", price: "" });

  // Trash
  const [trashProducts, setTrashProducts] = useState<TrashProduct[]>(loadTrashProducts);
  const [editingTrash, setEditingTrash] = useState<TrashProduct | null>(null);
  const [showTrashForm, setShowTrashForm] = useState(false);
  const [trashForm, setTrashForm] = useState({ title: "", image: "", originalPrice: "", discount: "60" });

  // Stockists
  const [stockists, setStockists] = useState<Stockist[]>(loadStockists);
  const [editingStockist, setEditingStockist] = useState<Stockist | null>(null);
  const [showStockistForm, setShowStockistForm] = useState(false);
  const [stockistForm, setStockistForm] = useState({ city: "", country: "", name: "", address: "", hours: "" });

  // Settings
  const [newPw, setNewPw] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pwSaved, setPwSaved] = useState(false);
  const [editorialImg, setEditorialImg] = useState(() => localStorage.getItem("noname_editorial_image") || "");
  const [editorialSaved, setEditorialSaved] = useState(false);

  // Store Info
  const [storeName, setStoreName] = useState(() => localStorage.getItem("noname_store_name") || "NONAME");
  const [storeTagline, setStoreTagline] = useState(() => localStorage.getItem("noname_store_tagline") || "Street-certified. Hand-distressed.");
  const [storeEmail, setStoreEmail] = useState(() => localStorage.getItem("noname_store_email") || "info@noname.store");
  const [storeInfoSaved, setStoreInfoSaved] = useState(false);

  // Next Drop Date
  const [dropDate, setDropDate] = useState(() => localStorage.getItem("noname_drop_date") || "2026-04-15");
  const [dropDateSaved, setDropDateSaved] = useState(false);

  // Social Links
  const [socialIg1, setSocialIg1] = useState(() => localStorage.getItem("noname_ig1") || "https://www.instagram.com/nonamebrand/");
  const [socialIg2, setSocialIg2] = useState(() => localStorage.getItem("noname_ig2") || "https://www.instagram.com/sandrooqardava/");
  const [socialTwitter, setSocialTwitter] = useState(() => localStorage.getItem("noname_twitter") || "https://twitter.com/nonamebrand");
  const [socialLinkedin, setSocialLinkedin] = useState(() => localStorage.getItem("noname_linkedin") || "");
  const [socialFacebook, setSocialFacebook] = useState(() => localStorage.getItem("noname_facebook") || "");
  const [socialSaved, setSocialSaved] = useState(false);

  // Announcement Banner
  const [bannerEnabled, setBannerEnabled] = useState(() => localStorage.getItem("noname_banner_enabled") === "true");
  const [bannerText, setBannerText] = useState(() => localStorage.getItem("noname_banner_text") || "🔥 NEW DROP DROPPING SOON — STAY LOCKED IN");
  const [bannerSaved, setBannerSaved] = useState(false);

  useEffect(() => {
    if (sessionStorage.getItem("noname_admin") === "1") setAuthed(true);
  }, []);


  const login = () => {
    const stored = localStorage.getItem("noname_admin_pw") || DEFAULT_PASSWORD;
    if (pw === stored) { sessionStorage.setItem("noname_admin", "1"); setAuthed(true); setPwError(false); }
    else { setPwError(true); }
  };

  const logout = () => { sessionStorage.removeItem("noname_admin"); setAuthed(false); onExit(); };

  // ── Products ──
  const openAddForm = () => {
    setEditingProduct(null);
    setFormData({ title: "", tag: "NEW", image: "", price: "" });
    setFormError("");
    setShowProductForm(true);
  };
  const openEditForm = (p: Product) => {
    setEditingProduct(p);
    setFormData({ title: p.title, tag: p.tag, image: p.image, price: p.price });
    setFormError("");
    setShowProductForm(true);
  };
  const saveProduct = () => {
    if (!formData.title.trim()) { setFormError("Title is required"); return; }
    if (!formData.price.trim()) { setFormError("Price is required"); return; }
    let updated: Product[];
    if (editingProduct) {
      updated = products.map(p => p.id === editingProduct.id ? { ...p, ...formData } : p);
    } else {
      const newId = products.length > 0 ? Math.max(...products.map(p => p.id)) + 1 : 1;
      updated = [...products, { id: newId, ...formData }];
    }
    setProducts(updated);
    localStorage.setItem("noname_products", JSON.stringify(updated));
    setShowProductForm(false);
  };
  const deleteProduct = (id: number) => {
    const updated = products.filter(p => p.id !== id);
    setProducts(updated);
    localStorage.setItem("noname_products", JSON.stringify(updated));
  };

  // ── Archive ──
  const saveArchiveSeason = () => {
    localStorage.setItem("noname_archive_season", archiveSeason);
    setArchiveSeasonSaved(true);
    setTimeout(() => setArchiveSeasonSaved(false), 2000);
  };
  const openAddArchive = () => {
    setEditingArchive(null);
    setArchiveForm({ title: "", tag: "SOLD OUT", image: "", price: "" });
    setShowArchiveForm(true);
  };
  const openEditArchive = (p: ArchiveProduct) => {
    setEditingArchive(p);
    setArchiveForm({ title: p.title, tag: p.tag, image: p.image, price: p.price });
    setShowArchiveForm(true);
  };
  const saveArchiveProduct = () => {
    if (!archiveForm.title.trim() || !archiveForm.price.trim()) return;
    let next: ArchiveProduct[];
    if (editingArchive) {
      next = archiveProducts.map(p => p.id === editingArchive.id ? { ...p, ...archiveForm } : p);
    } else {
      const newId = archiveProducts.length > 0 ? Math.max(...archiveProducts.map(p => p.id)) + 1 : 1;
      next = [...archiveProducts, { id: newId, ...archiveForm }];
    }
    setArchiveProducts(next);
    localStorage.setItem("noname_archive_products", JSON.stringify(next));
    setShowArchiveForm(false);
  };
  const deleteArchiveProduct = (id: number) => {
    const next = archiveProducts.filter(p => p.id !== id);
    setArchiveProducts(next);
    localStorage.setItem("noname_archive_products", JSON.stringify(next));
  };

  // ── Trash ──
  const openAddTrash = () => {
    setEditingTrash(null);
    setTrashForm({ title: "", image: "", originalPrice: "", discount: "60" });
    setShowTrashForm(true);
  };
  const openEditTrash = (p: TrashProduct) => {
    setEditingTrash(p);
    setTrashForm({ title: p.title, image: p.image, originalPrice: p.originalPrice, discount: String(p.discount) });
    setShowTrashForm(true);
  };
  const saveTrashProduct = () => {
    if (!trashForm.title.trim() || !trashForm.originalPrice.trim()) return;
    let next: TrashProduct[];
    const item = { title: trashForm.title, image: trashForm.image, originalPrice: trashForm.originalPrice, discount: parseInt(trashForm.discount) || 60 };
    if (editingTrash) {
      next = trashProducts.map(p => p.id === editingTrash.id ? { ...p, ...item } : p);
    } else {
      const newId = trashProducts.length > 0 ? Math.max(...trashProducts.map(p => p.id)) + 1 : 1;
      next = [...trashProducts, { id: newId, ...item }];
    }
    setTrashProducts(next);
    localStorage.setItem("noname_trash_products", JSON.stringify(next));
    setShowTrashForm(false);
  };
  const deleteTrashProduct = (id: number) => {
    const next = trashProducts.filter(p => p.id !== id);
    setTrashProducts(next);
    localStorage.setItem("noname_trash_products", JSON.stringify(next));
  };

  // ── Stockists ──
  const openAddStockist = () => {
    setEditingStockist(null);
    setStockistForm({ city: "", country: "", name: "", address: "", hours: "" });
    setShowStockistForm(true);
  };
  const openEditStockist = (s: Stockist) => {
    setEditingStockist(s);
    setStockistForm({ city: s.city, country: s.country, name: s.name, address: s.address, hours: s.hours });
    setShowStockistForm(true);
  };
  const saveStockist = () => {
    if (!stockistForm.name.trim() || !stockistForm.city.trim()) return;
    let next: Stockist[];
    if (editingStockist) {
      next = stockists.map(s => s.id === editingStockist.id ? { ...s, ...stockistForm } : s);
    } else {
      const newId = stockists.length > 0 ? Math.max(...stockists.map(s => s.id)) + 1 : 1;
      next = [...stockists, { id: newId, ...stockistForm }];
    }
    setStockists(next);
    localStorage.setItem("noname_stockists", JSON.stringify(next));
    setShowStockistForm(false);
  };
  const deleteStockist = (id: number) => {
    const next = stockists.filter(s => s.id !== id);
    setStockists(next);
    localStorage.setItem("noname_stockists", JSON.stringify(next));
  };

  // ── Settings ──
  const savePassword = () => {
    if (newPw && newPw === confirmPw) {
      localStorage.setItem("noname_admin_pw", newPw);
      setPwSaved(true);
      setNewPw(""); setConfirmPw("");
      setTimeout(() => setPwSaved(false), 2000);
    }
  };

  // ── Helper functions ──
  function duplicateProduct(p: Product) {
    const newId = products.length > 0 ? Math.max(...products.map(x => x.id)) + 1 : 1;
    const copy = { ...p, id: newId, title: p.title + " (COPY)" };
    const updated = [...products, copy];
    setProducts(updated);
    localStorage.setItem("noname_products", JSON.stringify(updated));
  }

  function updateOrderStatus(id: string, status: Order["status"]) {
    setOrders(prev => prev.map(o => o.id === id ? { ...o, status } : o));
  }

  function exportOrdersCSV() {
    const header = "Order ID,Customer,Product,Amount,Date,Status";
    const rows = orders.map(o => `${o.id},${o.customer},${o.product},${o.amount},${o.date},${o.status}`);
    const csv = [header, ...rows].join("\n");
    const blob = new Blob([csv], { type: "text/csv" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a"); a.href = url; a.download = "noname-orders.csv"; a.click();
    URL.revokeObjectURL(url);
  }

  function moveArchiveToDrop(p: ArchiveProduct) {
    const newId = products.length > 0 ? Math.max(...products.map(x => x.id)) + 1 : 1;
    const newProduct: Product = { id: newId, title: p.title, tag: "NEW", image: p.image, price: p.price };
    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("noname_products", JSON.stringify(updated));
    deleteArchiveProduct(p.id);
  }

  function moveTrashToDrop(p: TrashProduct) {
    const newId = products.length > 0 ? Math.max(...products.map(x => x.id)) + 1 : 1;
    const newProduct: Product = { id: newId, title: p.title, tag: "LIMITED", image: p.image, price: p.originalPrice };
    const updated = [...products, newProduct];
    setProducts(updated);
    localStorage.setItem("noname_products", JSON.stringify(updated));
    deleteTrashProduct(p.id);
  }

  const revenue = products
    .filter(p => p.tag !== "SOLD OUT")
    .reduce((sum, p) => sum + (parseInt(p.price.replace(/[^0-9]/g, "")) || 0), 0);

  const statusStyle = (s: Order["status"]) =>
    s === "delivered" ? "bg-green-900/50 text-green-400" :
    s === "shipped"   ? "bg-blue-900/50 text-blue-400" :
                        "bg-yellow-900/50 text-yellow-400";
  const tagStyle = (tag: string) =>
    tag === "SOLD OUT" ? "bg-red-900/50 text-red-400" :
    tag === "LIMITED"  ? "bg-yellow-900/50 text-yellow-400" :
                         "bg-green-900/50 text-green-400";

  // ── Computed filtered/sorted lists ──
  const filteredProducts = products
    .filter(p => productTagFilter === "ALL" || p.tag === productTagFilter)
    .filter(p => p.title.toLowerCase().includes(productSearch.toLowerCase()))
    .sort((a, b) => {
      if (productSort === "price-asc") return parseInt(a.price.replace(/\D/g,"")) - parseInt(b.price.replace(/\D/g,""));
      if (productSort === "price-desc") return parseInt(b.price.replace(/\D/g,"")) - parseInt(a.price.replace(/\D/g,""));
      return a.title.localeCompare(b.title);
    });

  const filteredOrders = orders
    .filter(o => orderStatusFilter === "ALL" || o.status === orderStatusFilter)
    .filter(o => o.customer.toLowerCase().includes(orderSearch.toLowerCase()) || o.product.toLowerCase().includes(orderSearch.toLowerCase()) || o.id.toLowerCase().includes(orderSearch.toLowerCase()));

  const filteredArchive = archiveProducts.filter(p => p.title.toLowerCase().includes(archiveSearch.toLowerCase()));

  const filteredTrash = trashProducts.filter(p => p.title.toLowerCase().includes(trashSearch.toLowerCase()));

  const stockistCountries = ["ALL", ...Array.from(new Set(stockists.map(s => s.country)))];
  const filteredStockists = stockists
    .filter(s => stockistCountry === "ALL" || s.country === stockistCountry)
    .filter(s => s.name.toLowerCase().includes(stockistSearch.toLowerCase()) || s.city.toLowerCase().includes(stockistSearch.toLowerCase()));

  const totalOrderRevenue = orders.reduce((sum, o) => sum + (parseInt(o.amount.replace(/\D/g,"")) || 0), 0);
  const totalTrashSavings = trashProducts.reduce((sum, p) => {
    const orig = parseInt(p.originalPrice.replace(/\D/g,"")) || 0;
    return sum + Math.floor(orig * p.discount / 100);
  }, 0);

  // ── Login ──
  if (!authed) {
    return (
      <div className="min-h-screen bg-[#0a0a0a] flex items-center justify-center grain">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-sm px-6">
          <div className="text-4xl font-graffiti mb-1">NONAME<span className="text-[#ff0055]">.</span></div>
          <div className="text-[10px] font-mono text-white/40 uppercase tracking-widest mb-8">Admin Access</div>
          <div className="border border-white/10 p-6 space-y-4">
            <div className="relative">
              <input
                type={showPw ? "text" : "password"}
                value={pw}
                onChange={e => { setPw(e.target.value); setPwError(false); }}
                onKeyDown={e => e.key === "Enter" && login()}
                placeholder="PASSWORD"
                autoComplete="new-password"
                className={`w-full bg-transparent border ${pwError ? "border-[#ff0055]" : "border-white/20"} px-4 py-3 font-mono text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] pr-10 transition-colors`}
              />
              <button onClick={() => setShowPw(v => !v)} className="absolute right-3 top-1/2 -translate-y-1/2 text-white/30 hover:text-white transition-colors">
                {showPw ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
            {pwError && <p className="text-[#ff0055] text-[10px] font-mono tracking-widest">WRONG PASSWORD</p>}
            <button onClick={login} className="w-full bg-[#ff0055] text-white font-display text-xl py-3 hover:bg-white hover:text-black transition-colors">ENTER</button>
            <button onClick={onExit} className="w-full text-white/30 font-mono text-xs hover:text-white transition-colors pt-1">← Back to site</button>
          </div>
          <p className="text-white/10 text-[9px] font-mono mt-4 text-center">Default password: Nikanika_2017</p>
        </motion.div>
      </div>
    );
  }

  const TABS: { id: Tab; label: string; icon: ElementType }[] = [
    { id: "dashboard",  label: "DASHBOARD",  icon: LayoutDashboard },
    { id: "products",   label: "PRODUCTS",   icon: Package },
    { id: "orders",     label: "ORDERS",     icon: ShoppingBag },
    { id: "archive",    label: "ARCHIVE",    icon: Archive },
    { id: "trash",      label: "TRASH",      icon: Trash2 },
    { id: "stockists",  label: "STOCKISTS",  icon: MapPin },
    { id: "settings",   label: "SETTINGS",   icon: Settings },
  ];

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white font-mono flex">
      {/* Sidebar */}
      <aside className="fixed left-0 top-0 h-full w-52 border-r border-white/10 flex flex-col p-5 z-40 bg-[#0a0a0a]">
        <div className="text-2xl font-graffiti mb-0.5">NONAME<span className="text-[#ff0055]">.</span></div>
        <div className="text-[9px] text-white/30 uppercase tracking-widest mb-8">Admin Panel</div>
        <nav className="flex-1 space-y-0.5">
          {TABS.map(({ id, label, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setTab(id)}
              className={`w-full flex items-center gap-3 px-3 py-2.5 text-[10px] uppercase tracking-wider transition-all ${tab === id ? "bg-[#ff0055] text-white" : "text-white/40 hover:text-white hover:bg-white/5"}`}
            >
              <Icon className="w-3.5 h-3.5 shrink-0" />{label}
            </button>
          ))}
        </nav>
        <button onClick={logout} className="flex items-center gap-2 text-[10px] text-white/30 hover:text-[#ff0055] transition-colors uppercase tracking-wider">
          <LogOut className="w-3.5 h-3.5" />Log out
        </button>
      </aside>

      {/* Main */}
      <main className="ml-52 flex-1 p-8 min-h-screen">
        <div className="flex justify-between items-center mb-8 pb-4 border-b border-white/10">
          <h1 className="text-3xl font-display uppercase tracking-wide">
            {TABS.find(t => t.id === tab)?.label}
          </h1>
          <button onClick={onExit} className="text-[10px] text-white/30 hover:text-white uppercase flex items-center gap-2 transition-colors">
            <Eye className="w-3.5 h-3.5" /> View Site
          </button>
        </div>

        {/* ── DASHBOARD ── */}
        {tab === "dashboard" && (() => {
          // Chart data
          const weekDays = ["Mon","Tue","Wed","Thu","Fri","Sat","Sun"];
          const weekOrders = [2, 1, 3, 2, 4, 3, 1];
          const weekRevenue = [240, 95, 330, 210, 465, 315, 110];
          const maxRevenue = Math.max(...weekRevenue);

          const statusCounts = {
            delivered: orders.filter(o => o.status === "delivered").length,
            shipped:   orders.filter(o => o.status === "shipped").length,
            pending:   orders.filter(o => o.status === "pending").length,
          };
          const total = orders.length;

          // Donut
          const donutR = 54, donutC = 70, circ = 2 * Math.PI * donutR;
          const dDelivered = (statusCounts.delivered / total) * circ;
          const dShipped   = (statusCounts.shipped   / total) * circ;
          const dPending   = (statusCounts.pending   / total) * circ;

          // Line chart points (orders this week)
          const maxOrders = Math.max(...weekOrders);
          const lW = 340, lH = 100;
          const pts = weekOrders.map((v, i) => `${(i / (weekOrders.length - 1)) * lW},${lH - (v / maxOrders) * lH * 0.85}`).join(" ");
          const areaPath = `M0,${lH} L${pts.split(" ").map((p,i) => i === 0 ? `0,${p.split(",")[1]}` : p).join(" L")} L${lW},${lH} Z`;
          const linePath = `M${pts.split(" ").map((p, i) => (i === 0 ? "" : "L") + p).join(" ")}`;

          return (
            <div className="space-y-6">
              {/* Stat cards */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {[
                  { label: "PRODUCTS", value: products.length,    icon: Package,     color: "#ff0055" },
                  { label: "ORDERS",   value: orders.length, icon: ShoppingBag, color: "#ffffff" },
                  { label: "REVENUE",  value: `£${revenue}`,      icon: TrendingUp,  color: "#ff0055" },
                ].map(({ label, value, icon: Icon, color }, i) => (
                  <motion.div key={label} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.1 }}
                    className="border border-white/10 p-6 hover:border-white/20 transition-colors"
                  >
                    <div className="flex justify-between items-start mb-4">
                      <span className="text-[10px] text-white/40 uppercase tracking-widest">{label}</span>
                      <Icon className="w-4 h-4 opacity-60" style={{ color }} />
                    </div>
                    <div className="text-4xl font-display" style={{ color }}>{value}</div>
                  </motion.div>
                ))}
              </div>

              {/* Charts row */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">

                {/* Line chart — Orders this week */}
                <div className="md:col-span-2 border border-white/10 p-5">
                  <div className="text-[10px] text-white/40 uppercase tracking-widest mb-4">Orders This Week</div>
                  <svg viewBox={`0 0 ${lW} ${lH + 20}`} className="w-full" preserveAspectRatio="none" style={{ height: 140 }}>
                    <defs>
                      <linearGradient id="areaGrad" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="#ff0055" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="#ff0055" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Grid lines */}
                    {[0,1,2,3].map(i => (
                      <line key={i} x1="0" y1={i * (lH / 3)} x2={lW} y2={i * (lH / 3)} stroke="white" strokeOpacity="0.05" strokeWidth="1" />
                    ))}
                    {/* Area fill */}
                    <path d={areaPath} fill="url(#areaGrad)" />
                    {/* Line */}
                    <path d={linePath} fill="none" stroke="#ff0055" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    {/* Dots */}
                    {weekOrders.map((v, i) => (
                      <circle key={i}
                        cx={(i / (weekOrders.length - 1)) * lW}
                        cy={lH - (v / maxOrders) * lH * 0.85}
                        r="4" fill="#ff0055" stroke="#0a0a0a" strokeWidth="2"
                      />
                    ))}
                    {/* Day labels */}
                    {weekDays.map((d, i) => (
                      <text key={d} x={(i / (weekDays.length - 1)) * lW} y={lH + 16} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="9" fontFamily="monospace">{d}</text>
                    ))}
                  </svg>
                  <div className="flex justify-between mt-2 font-mono text-[9px] text-white/20">
                    <span>{weekOrders.reduce((a,b)=>a+b,0)} total orders</span>
                    <span>peak: {Math.max(...weekOrders)} on {weekDays[weekOrders.indexOf(Math.max(...weekOrders))]}</span>
                  </div>
                </div>

                {/* Donut chart — Order status */}
                <div className="border border-white/10 p-5 flex flex-col">
                  <div className="text-[10px] text-white/40 uppercase tracking-widest mb-4">Order Status</div>
                  <div className="flex-1 flex flex-col items-center justify-center">
                    <svg viewBox="0 0 140 140" style={{ width: 130, height: 130 }}>
                      <circle cx={donutC} cy={donutC} r={donutR} fill="none" stroke="rgba(255,255,255,0.05)" strokeWidth="14" />
                      {/* Delivered */}
                      <circle cx={donutC} cy={donutC} r={donutR} fill="none" stroke="#22c55e" strokeWidth="14"
                        strokeDasharray={`${dDelivered} ${circ - dDelivered}`}
                        strokeDashoffset={circ * 0.25}
                        strokeLinecap="round" />
                      {/* Shipped */}
                      <circle cx={donutC} cy={donutC} r={donutR} fill="none" stroke="#3b82f6" strokeWidth="14"
                        strokeDasharray={`${dShipped} ${circ - dShipped}`}
                        strokeDashoffset={circ * 0.25 - dDelivered}
                        strokeLinecap="round" />
                      {/* Pending */}
                      <circle cx={donutC} cy={donutC} r={donutR} fill="none" stroke="#eab308" strokeWidth="14"
                        strokeDasharray={`${dPending} ${circ - dPending}`}
                        strokeDashoffset={circ * 0.25 - dDelivered - dShipped}
                        strokeLinecap="round" />
                      <text x={donutC} y={donutC - 5} textAnchor="middle" fill="white" fontSize="18" fontFamily="sans-serif" fontWeight="bold">{total}</text>
                      <text x={donutC} y={donutC + 12} textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="8" fontFamily="monospace">ORDERS</text>
                    </svg>
                    <div className="space-y-1.5 w-full mt-2">
                      {[
                        { label: "Delivered", count: statusCounts.delivered, color: "#22c55e" },
                        { label: "Shipped",   count: statusCounts.shipped,   color: "#3b82f6" },
                        { label: "Pending",   count: statusCounts.pending,   color: "#eab308" },
                      ].map(({ label, count, color }) => (
                        <div key={label} className="flex items-center justify-between font-mono text-[10px]">
                          <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-full" style={{ background: color }} />
                            <span className="text-white/50">{label}</span>
                          </div>
                          <span style={{ color }}>{count}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Bar chart — Revenue this week */}
              <div className="border border-white/10 p-5">
                <div className="text-[10px] text-white/40 uppercase tracking-widest mb-4">Revenue This Week (£)</div>
                <div className="flex items-end gap-2 h-28">
                  {weekRevenue.map((v, i) => (
                    <div key={i} className="flex-1 flex flex-col items-center gap-1">
                      <span className="font-mono text-[8px] text-white/30">£{v}</span>
                      <div
                        className="w-full transition-all"
                        style={{
                          height: `${(v / maxRevenue) * 80}px`,
                          background: i === weekRevenue.indexOf(maxRevenue)
                            ? "#ff0055"
                            : "rgba(255,0,85,0.3)",
                        }}
                      />
                      <span className="font-mono text-[8px] text-white/30">{weekDays[i]}</span>
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-3 font-mono text-[9px] text-white/20 border-t border-white/5 pt-3">
                  <span>Total: £{weekRevenue.reduce((a,b)=>a+b,0)}</span>
                  <span>Avg: £{Math.round(weekRevenue.reduce((a,b)=>a+b,0)/weekRevenue.length)}/day</span>
                  <span>Best: {weekDays[weekRevenue.indexOf(maxRevenue)]} (£{maxRevenue})</span>
                </div>
              </div>

              {/* Recent orders */}
              <div>
                <h2 className="text-xs uppercase tracking-widest text-white/40 mb-3">Recent Orders</h2>
                <div className="border border-white/10 overflow-hidden">
                  <table className="w-full text-[11px]">
                    <thead>
                      <tr className="border-b border-white/10 bg-white/5">
                        {["Order","Customer","Product","Amount","Status"].map(h => (
                          <th key={h} className="text-left p-3 text-white/40 uppercase tracking-wider">{h}</th>
                        ))}
                      </tr>
                    </thead>
                    <tbody>
                      {orders.slice(0,3).map(o => (
                        <tr key={o.id} className="border-b border-white/5 hover:bg-white/5">
                          <td className="p-3 text-[#ff0055] font-bold">{o.id}</td>
                          <td className="p-3">{o.customer}</td>
                          <td className="p-3 text-white/60">{o.product}</td>
                          <td className="p-3">{o.amount}</td>
                          <td className="p-3"><span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider ${statusStyle(o.status)}`}>{o.status}</span></td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
                <button onClick={() => setTab("orders")} className="mt-3 text-[10px] text-white/30 hover:text-[#ff0055] transition-colors uppercase tracking-widest">View all orders →</button>
              </div>
            </div>
          );
        })()}

        {/* ── PRODUCTS ── */}
        {tab === "products" && (
          <div className="space-y-4">
            {/* Stats bar */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: "Total", value: products.length, color: "white" },
                { label: "NEW", value: products.filter(p=>p.tag==="NEW").length, color: "#22c55e" },
                { label: "LIMITED", value: products.filter(p=>p.tag==="LIMITED").length, color: "#eab308" },
                { label: "SOLD OUT", value: products.filter(p=>p.tag==="SOLD OUT").length, color: "#ff0055" },
              ].map(s => (
                <div key={s.label} className="border border-white/10 p-3 text-center">
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{s.label}</div>
                  <div className="text-2xl font-display" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input value={productSearch} onChange={e=>setProductSearch(e.target.value)} placeholder="Search products..." className="w-full bg-white/5 border border-white/10 pl-9 pr-3 py-2 text-[11px] outline-none focus:border-[#ff0055] transition-colors placeholder:text-white/20" />
              </div>
              <select value={productTagFilter} onChange={e=>setProductTagFilter(e.target.value)} className="bg-white/5 border border-white/10 px-3 py-2 text-[11px] outline-none focus:border-[#ff0055] text-white transition-colors">
                <option value="ALL">All Tags</option>
                <option value="NEW">NEW</option>
                <option value="LIMITED">LIMITED</option>
                <option value="SOLD OUT">SOLD OUT</option>
              </select>
              <select value={productSort} onChange={e=>setProductSort(e.target.value as any)} className="bg-white/5 border border-white/10 px-3 py-2 text-[11px] outline-none focus:border-[#ff0055] text-white transition-colors">
                <option value="name">Sort: Name</option>
                <option value="price-asc">Sort: Price ↑</option>
                <option value="price-desc">Sort: Price ↓</option>
              </select>
              <button onClick={openAddForm} className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors ml-auto">
                <Plus className="w-3.5 h-3.5" /> Add Product
              </button>
            </div>
            {filteredProducts.length === 0 ? (
              <div className="border border-white/10 p-12 text-center text-white/30 text-sm">No products found.</div>
            ) : (
              <div className="border border-white/10 overflow-hidden">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      {["Preview","Title","Tag","Price","Actions"].map(h => (
                        <th key={h} className={`p-3 text-white/40 uppercase tracking-wider ${h==="Actions"?"text-right":"text-left"}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredProducts.map(p => (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-3">
                          {p.image ? <img src={p.image} alt={p.title} className="w-10 h-12 object-cover border border-white/10" referrerPolicy="no-referrer" /> : <div className="w-10 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/10 text-[8px]">NO IMG</div>}
                        </td>
                        <td className="p-3 font-bold">{p.title}</td>
                        <td className="p-3">
                          <select value={p.tag} onChange={e => { const updated = products.map(x => x.id===p.id ? {...x,tag:e.target.value} : x); setProducts(updated); localStorage.setItem("noname_products",JSON.stringify(updated)); }} className="bg-transparent border border-white/20 px-2 py-0.5 text-[9px] uppercase tracking-wider outline-none focus:border-[#ff0055] transition-colors cursor-pointer">
                            <option value="NEW">NEW</option>
                            <option value="LIMITED">LIMITED</option>
                            <option value="SOLD OUT">SOLD OUT</option>
                          </select>
                        </td>
                        <td className="p-3 text-[#ff0055]">{p.price}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => duplicateProduct(p)} title="Duplicate" className="text-white/30 hover:text-white transition-colors"><Copy className="w-3.5 h-3.5" /></button>
                            <button onClick={() => openEditForm(p)} className="text-white/30 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                            <button onClick={() => deleteProduct(p.id)} className="text-white/30 hover:text-[#ff0055] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="px-3 py-2 border-t border-white/5 flex justify-between text-[9px] text-white/20 font-mono">
                  <span>Showing {filteredProducts.length} of {products.length} products</span>
                  <span>Total catalogue value: £{products.filter(p=>p.tag!=="SOLD OUT").reduce((s,p)=>s+(parseInt(p.price.replace(/\D/g,""))||0),0)}</span>
                </div>
              </div>
            )}
          </div>
        )}

        {/* ── ORDERS ── */}
        {tab === "orders" && (
          <div className="space-y-4">
            {/* Stats bar */}
            <div className="grid grid-cols-4 gap-3">
              {[
                { label: "Total Orders", value: orders.length, color: "white" },
                { label: "Revenue", value: `£${totalOrderRevenue}`, color: "#ff0055" },
                { label: "Shipped", value: orders.filter(o=>o.status==="shipped").length, color: "#3b82f6" },
                { label: "Pending", value: orders.filter(o=>o.status==="pending").length, color: "#eab308" },
              ].map(s => (
                <div key={s.label} className="border border-white/10 p-3 text-center">
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{s.label}</div>
                  <div className="text-2xl font-display" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input value={orderSearch} onChange={e=>setOrderSearch(e.target.value)} placeholder="Search by customer, product, ID..." className="w-full bg-white/5 border border-white/10 pl-9 pr-3 py-2 text-[11px] outline-none focus:border-[#ff0055] transition-colors placeholder:text-white/20" />
              </div>
              <div className="flex border border-white/10 overflow-hidden">
                {["ALL","pending","shipped","delivered"].map(s => (
                  <button key={s} onClick={()=>setOrderStatusFilter(s)} className={`px-3 py-2 text-[10px] uppercase tracking-wider transition-colors ${orderStatusFilter===s ? "bg-[#ff0055] text-white" : "text-white/40 hover:text-white hover:bg-white/5"}`}>{s}</button>
                ))}
              </div>
              <button onClick={exportOrdersCSV} className="flex items-center gap-2 border border-white/20 text-white/60 px-4 py-2 text-[11px] uppercase tracking-wider hover:border-white hover:text-white transition-colors">
                <Download className="w-3.5 h-3.5" /> Export CSV
              </button>
            </div>
            <div className="border border-white/10 overflow-hidden">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    {["Order ID","Customer","Product","Amount","Date","Status","Action"].map(h => (
                      <th key={h} className="text-left p-3 text-white/40 uppercase tracking-wider">{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredOrders.map(o => (
                    <tr key={o.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-3 text-[#ff0055] font-bold">{o.id}</td>
                      <td className="p-3">{o.customer}</td>
                      <td className="p-3 text-white/60">{o.product}</td>
                      <td className="p-3">{o.amount}</td>
                      <td className="p-3 text-white/40">{o.date}</td>
                      <td className="p-3"><span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider ${statusStyle(o.status)}`}>{o.status}</span></td>
                      <td className="p-3">
                        <select value={o.status} onChange={e=>updateOrderStatus(o.id, e.target.value as Order["status"])} className="bg-transparent border border-white/20 px-2 py-0.5 text-[9px] uppercase outline-none focus:border-[#ff0055] transition-colors cursor-pointer text-white">
                          <option value="pending">Pending</option>
                          <option value="shipped">Shipped</option>
                          <option value="delivered">Delivered</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-3 py-2 border-t border-white/5 flex justify-between text-[9px] text-white/20 font-mono">
                <span>Showing {filteredOrders.length} of {orders.length} orders</span>
                <span>Avg order: £{orders.length ? Math.round(totalOrderRevenue / orders.length) : 0}</span>
              </div>
            </div>
          </div>
        )}

        {/* ── ARCHIVE ── */}
        {tab === "archive" && (
          <div className="space-y-4">
            {/* Season label */}
            <div className="border border-white/10 p-5 flex items-end gap-4">
              <div className="flex-1">
                <label className="block text-[9px] uppercase tracking-widest text-white/40 mb-1">Season Label</label>
                <input value={archiveSeason} onChange={e => setArchiveSeason(e.target.value)}
                  className="w-full bg-transparent border-b border-white/20 focus:border-[#ff0055] outline-none py-1 text-sm transition-colors" />
              </div>
              <button onClick={saveArchiveSeason} className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors whitespace-nowrap">
                {archiveSeasonSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save Label"}
              </button>
            </div>

            {/* Stats bar */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Archive Items", value: archiveProducts.length, color: "white" },
                { label: "Total Archive Value", value: `£${archiveProducts.reduce((s,p)=>s+(parseInt(p.price.replace(/\D/g,""))||0),0)}`, color: "#ff0055" },
              ].map(s => (
                <div key={s.label} className="border border-white/10 p-3 text-center">
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{s.label}</div>
                  <div className="text-2xl font-display" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>

            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input value={archiveSearch} onChange={e=>setArchiveSearch(e.target.value)} placeholder="Search archive..." className="w-full bg-white/5 border border-white/10 pl-9 pr-3 py-2 text-[11px] outline-none focus:border-[#ff0055] transition-colors placeholder:text-white/20" />
              </div>
              <button onClick={openAddArchive} className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors ml-auto">
                <Plus className="w-3.5 h-3.5" /> Add Archive Item
              </button>
            </div>

            <div className="border border-white/10 overflow-hidden">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    {["Preview","Title","Tag","Price","Actions"].map(h => (
                      <th key={h} className={`p-3 text-white/40 uppercase tracking-wider ${h==="Actions"?"text-right":"text-left"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredArchive.map(p => (
                    <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                      <td className="p-3">{p.image ? <img src={p.image} alt={p.title} className="w-10 h-12 object-cover border border-white/10" referrerPolicy="no-referrer" /> : <div className="w-10 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/10 text-[8px]">NO IMG</div>}</td>
                      <td className="p-3 font-bold">{p.title}</td>
                      <td className="p-3"><span className={`px-2 py-0.5 text-[9px] uppercase tracking-wider ${tagStyle(p.tag)}`}>{p.tag}</span></td>
                      <td className="p-3 text-[#ff0055]">{p.price}</td>
                      <td className="p-3 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <button onClick={() => moveArchiveToDrop(p)} title="Move to Drops" className="text-white/30 hover:text-[#ff0055] transition-colors text-[9px] uppercase tracking-wider flex items-center gap-1"><ArrowRightLeft className="w-3.5 h-3.5" /> Drops</button>
                          <button onClick={() => openEditArchive(p)} className="text-white/30 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                          <button onClick={() => deleteArchiveProduct(p.id)} className="text-white/30 hover:text-[#ff0055] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              <div className="px-3 py-2 border-t border-white/5 flex justify-between text-[9px] text-white/20 font-mono">
                <span>Showing {filteredArchive.length} of {archiveProducts.length} items</span>
              </div>
            </div>
          </div>
        )}

        {/* ── TRASH ── */}
        {tab === "trash" && (
          <div className="space-y-4">
            {/* Stats bar */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Sale Items", value: trashProducts.length, color: "white" },
                { label: "Total Savings", value: `£${totalTrashSavings}`, color: "#22c55e" },
              ].map(s => (
                <div key={s.label} className="border border-white/10 p-3 text-center">
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{s.label}</div>
                  <div className="text-2xl font-display" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input value={trashSearch} onChange={e=>setTrashSearch(e.target.value)} placeholder="Search sale items..." className="w-full bg-white/5 border border-white/10 pl-9 pr-3 py-2 text-[11px] outline-none focus:border-[#ff0055] transition-colors placeholder:text-white/20" />
              </div>
              <button onClick={openAddTrash} className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors ml-auto">
                <Plus className="w-3.5 h-3.5" /> Add Sale Item
              </button>
            </div>
            <div className="border border-white/10 overflow-hidden">
              <table className="w-full text-[11px]">
                <thead>
                  <tr className="border-b border-white/10 bg-white/5">
                    {["Preview","Title","Original Price","Discount","Sale Price","Actions"].map(h => (
                      <th key={h} className={`p-3 text-white/40 uppercase tracking-wider ${h==="Actions"?"text-right":"text-left"}`}>{h}</th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {filteredTrash.map(p => {
                    const orig = parseInt(p.originalPrice.replace(/[^0-9]/g, "")) || 0;
                    const sale = "£" + Math.floor(orig * (1 - p.discount / 100));
                    return (
                      <tr key={p.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-3">{p.image ? <img src={p.image} alt={p.title} className="w-10 h-12 object-cover border border-white/10" referrerPolicy="no-referrer" /> : <div className="w-10 h-12 bg-white/5 border border-white/10 flex items-center justify-center text-white/10 text-[8px]">NO IMG</div>}</td>
                        <td className="p-3 font-bold">{p.title}</td>
                        <td className="p-3 text-white/50 line-through">{p.originalPrice}</td>
                        <td className="p-3 text-[#ff0055]">{p.discount}%</td>
                        <td className="p-3 text-[#ff0055] font-bold">{sale}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => moveTrashToDrop(p)} title="Move to Drops" className="text-white/30 hover:text-[#ff0055] transition-colors text-[9px] uppercase tracking-wider flex items-center gap-1"><ArrowRightLeft className="w-3.5 h-3.5" /> Drops</button>
                            <button onClick={() => openEditTrash(p)} className="text-white/30 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                            <button onClick={() => deleteTrashProduct(p.id)} className="text-white/30 hover:text-[#ff0055] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
              <div className="px-3 py-2 border-t border-white/5 flex justify-between text-[9px] text-white/20 font-mono">
                <span>Showing {filteredTrash.length} of {trashProducts.length} items</span>
              </div>
            </div>
          </div>
        )}

        {/* ── STOCKISTS ── */}
        {tab === "stockists" && (
          <div className="space-y-4">
            {/* Stats bar */}
            <div className="grid grid-cols-2 gap-3">
              {[
                { label: "Total Stores", value: stockists.length, color: "white" },
                { label: "Countries", value: new Set(stockists.map(s=>s.country)).size, color: "#ff0055" },
              ].map(s => (
                <div key={s.label} className="border border-white/10 p-3 text-center">
                  <div className="text-[9px] text-white/40 uppercase tracking-widest mb-1">{s.label}</div>
                  <div className="text-2xl font-display" style={{ color: s.color }}>{s.value}</div>
                </div>
              ))}
            </div>
            {/* Toolbar */}
            <div className="flex flex-wrap items-center gap-3">
              <div className="relative flex-1 min-w-48">
                <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-white/30" />
                <input value={stockistSearch} onChange={e=>setStockistSearch(e.target.value)} placeholder="Search stores or cities..." className="w-full bg-white/5 border border-white/10 pl-9 pr-3 py-2 text-[11px] outline-none focus:border-[#ff0055] transition-colors placeholder:text-white/20" />
              </div>
              <select value={stockistCountry} onChange={e=>setStockistCountry(e.target.value)} className="bg-white/5 border border-white/10 px-3 py-2 text-[11px] outline-none focus:border-[#ff0055] text-white transition-colors">
                {stockistCountries.map(c => <option key={c} value={c}>{c === "ALL" ? "All Countries" : c}</option>)}
              </select>
              {/* View toggle */}
              <div className="flex border border-white/10 overflow-hidden">
                <button onClick={()=>setStockistView("table")} className={`px-3 py-2 text-[10px] uppercase tracking-wider transition-colors ${stockistView==="table" ? "bg-[#ff0055] text-white" : "text-white/40 hover:text-white hover:bg-white/5"}`}>Table</button>
                <button onClick={()=>setStockistView("cards")} className={`px-3 py-2 text-[10px] uppercase tracking-wider transition-colors ${stockistView==="cards" ? "bg-[#ff0055] text-white" : "text-white/40 hover:text-white hover:bg-white/5"}`}>Cards</button>
              </div>
              <button onClick={openAddStockist} className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors ml-auto">
                <Plus className="w-3.5 h-3.5" /> Add Stockist
              </button>
            </div>

            {stockistView === "table" ? (
              <div className="border border-white/10 overflow-hidden">
                <table className="w-full text-[11px]">
                  <thead>
                    <tr className="border-b border-white/10 bg-white/5">
                      {["City","Country","Store Name","Address","Hours","Actions"].map(h => (
                        <th key={h} className={`p-3 text-white/40 uppercase tracking-wider ${h==="Actions"?"text-right":"text-left"}`}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {filteredStockists.map(s => (
                      <tr key={s.id} className="border-b border-white/5 hover:bg-white/5 transition-colors">
                        <td className="p-3 font-bold text-[#ff0055]">{s.city}</td>
                        <td className="p-3 text-white/40">{s.country}</td>
                        <td className="p-3">{s.name}</td>
                        <td className="p-3 text-white/40 max-w-xs truncate">{s.address}</td>
                        <td className="p-3 text-white/40">{s.hours}</td>
                        <td className="p-3 text-right">
                          <div className="flex items-center justify-end gap-3">
                            <button onClick={() => openEditStockist(s)} className="text-white/30 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                            <button onClick={() => deleteStockist(s.id)} className="text-white/30 hover:text-[#ff0055] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <div className="px-3 py-2 border-t border-white/5 flex justify-between text-[9px] text-white/20 font-mono">
                  <span>Showing {filteredStockists.length} of {stockists.length} stores</span>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-3">
                {filteredStockists.map(s => (
                  <div key={s.id} className="border border-white/10 p-4 hover:border-white/20 transition-colors space-y-2">
                    <div className="flex justify-between items-start">
                      <div>
                        <div className="text-[#ff0055] text-[9px] uppercase tracking-widest font-mono">{s.city} · {s.country}</div>
                        <div className="font-bold text-sm mt-0.5">{s.name}</div>
                      </div>
                      <div className="flex items-center gap-2 shrink-0">
                        <button onClick={() => openEditStockist(s)} className="text-white/30 hover:text-white transition-colors"><Edit2 className="w-3.5 h-3.5" /></button>
                        <button onClick={() => deleteStockist(s.id)} className="text-white/30 hover:text-[#ff0055] transition-colors"><Trash2 className="w-3.5 h-3.5" /></button>
                      </div>
                    </div>
                    <div className="text-[10px] text-white/40 leading-relaxed">{s.address}</div>
                    <div className="text-[10px] text-white/30 font-mono border-t border-white/5 pt-2">{s.hours}</div>
                  </div>
                ))}
                {filteredStockists.length === 0 && (
                  <div className="col-span-full border border-white/10 p-12 text-center text-white/30 text-sm">No stockists found.</div>
                )}
              </div>
            )}
          </div>
        )}

        {/* ── SETTINGS ── */}
        {tab === "settings" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">

            {/* ── LEFT COLUMN ── */}
            <div className="space-y-6">

              {/* Store Info */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Store className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Store Info</h3>
                </div>
                <div className="space-y-3">
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/30 mb-1">Store Name</label>
                    <input type="text" value={storeName} onChange={e => setStoreName(e.target.value)} placeholder="NONAME"
                      className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/30 mb-1">Tagline</label>
                    <input type="text" value={storeTagline} onChange={e => setStoreTagline(e.target.value)} placeholder="Street-certified."
                      className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                  </div>
                  <div>
                    <label className="block text-[10px] uppercase tracking-widest text-white/30 mb-1">Contact Email</label>
                    <input type="email" value={storeEmail} onChange={e => setStoreEmail(e.target.value)} placeholder="info@noname.store"
                      className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                  </div>
                  <button
                    onClick={() => {
                      localStorage.setItem("noname_store_name", storeName);
                      localStorage.setItem("noname_store_tagline", storeTagline);
                      localStorage.setItem("noname_store_email", storeEmail);
                      setStoreInfoSaved(true);
                      setTimeout(() => setStoreInfoSaved(false), 2000);
                    }}
                    className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    {storeInfoSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save Info"}
                  </button>
                </div>
              </div>

              {/* Next Drop Date */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Calendar className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Next Drop Date</h3>
                </div>
                <p className="text-[10px] text-white/30 tracking-widest mb-3">Controls the countdown timer shown on the site.</p>
                <div className="space-y-3">
                  <input type="date" value={dropDate} onChange={e => setDropDate(e.target.value)}
                    className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff0055] transition-colors [color-scheme:dark]" />
                  <button
                    onClick={() => {
                      localStorage.setItem("noname_drop_date", dropDate);
                      setDropDateSaved(true);
                      setTimeout(() => setDropDateSaved(false), 2000);
                    }}
                    className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    {dropDateSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Set Drop Date"}
                  </button>
                </div>
              </div>

              {/* Change Password */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <EyeOff className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Change Password</h3>
                </div>
                <div className="space-y-3">
                  <input type="password" value={newPw} onChange={e => setNewPw(e.target.value)} placeholder="NEW PASSWORD"
                    className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                  <input type="password" value={confirmPw} onChange={e => setConfirmPw(e.target.value)} placeholder="CONFIRM PASSWORD"
                    className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                  {confirmPw && newPw !== confirmPw && <p className="text-[10px] text-[#ff0055] tracking-widest">PASSWORDS DON'T MATCH</p>}
                  <button onClick={savePassword} disabled={!newPw || newPw !== confirmPw}
                    className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors disabled:opacity-30 disabled:cursor-not-allowed">
                    {pwSaved ? <><Check className="w-3.5 h-3.5" /> SAVED</> : "SAVE PASSWORD"}
                  </button>
                </div>
              </div>
            </div>

            {/* ── RIGHT COLUMN ── */}
            <div className="space-y-6">

              {/* Editorial image */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Tag className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Editorial Section Photo</h3>
                </div>
                <div className="space-y-3">
                  <input
                    type="text"
                    value={editorialImg}
                    onChange={e => setEditorialImg(e.target.value)}
                    placeholder="IMAGE URL"
                    className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors"
                  />
                  {editorialImg && (
                    <img src={editorialImg} alt="Preview" className="w-full h-40 object-cover border border-white/10"
                      referrerPolicy="no-referrer" onError={e => (e.currentTarget.style.display = "none")} />
                  )}
                  <div className="flex gap-2">
                    <button
                      onClick={() => {
                        localStorage.setItem("noname_editorial_image", editorialImg);
                        setEditorialSaved(true);
                        setTimeout(() => setEditorialSaved(false), 2000);
                      }}
                      className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                    >
                      {editorialSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save Photo"}
                    </button>
                    {editorialImg && (
                      <button
                        onClick={() => { setEditorialImg(""); localStorage.removeItem("noname_editorial_image"); }}
                        className="px-4 py-2 text-[11px] uppercase tracking-wider border border-white/20 text-white/40 hover:border-white hover:text-white transition-colors"
                      >
                        Reset
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Link className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Social Links</h3>
                </div>
                <div className="space-y-3">
                  {[
                    { label: "Instagram 1", icon: Instagram, val: socialIg1, set: setSocialIg1, key: "noname_ig1" },
                    { label: "Instagram 2", icon: Instagram, val: socialIg2, set: setSocialIg2, key: "noname_ig2" },
                    { label: "Twitter / X", icon: Twitter, val: socialTwitter, set: setSocialTwitter, key: "noname_twitter" },
                    { label: "LinkedIn", icon: Linkedin, val: socialLinkedin, set: setSocialLinkedin, key: "noname_linkedin" },
                    { label: "Facebook", icon: Facebook, val: socialFacebook, set: setSocialFacebook, key: "noname_facebook" },
                  ].map(({ label, icon: Icon, val, set }) => (
                    <div key={label} className="flex items-center gap-2">
                      <Icon className="w-3.5 h-3.5 text-white/30 flex-shrink-0" />
                      <input type="url" value={val} onChange={e => set(e.target.value)} placeholder={label}
                        className="flex-1 bg-transparent border border-white/20 px-3 py-2 text-xs text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                    </div>
                  ))}
                  <button
                    onClick={() => {
                      localStorage.setItem("noname_ig1", socialIg1);
                      localStorage.setItem("noname_ig2", socialIg2);
                      localStorage.setItem("noname_twitter", socialTwitter);
                      localStorage.setItem("noname_linkedin", socialLinkedin);
                      localStorage.setItem("noname_facebook", socialFacebook);
                      setSocialSaved(true);
                      setTimeout(() => setSocialSaved(false), 2000);
                    }}
                    className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    {socialSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save Links"}
                  </button>
                </div>
              </div>

              {/* Announcement Banner */}
              <div className="border border-white/10 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <Bell className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-white/40">Announcement Banner</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] uppercase tracking-widest text-white/40">Show Banner on Site</span>
                    <button
                      onClick={() => setBannerEnabled(!bannerEnabled)}
                      className={`w-10 h-5 rounded-full relative transition-colors ${bannerEnabled ? "bg-[#ff0055]" : "bg-white/10"}`}
                    >
                      <span className={`absolute top-0.5 w-4 h-4 rounded-full bg-white transition-all ${bannerEnabled ? "left-5" : "left-0.5"}`} />
                    </button>
                  </div>
                  <textarea
                    value={bannerText}
                    onChange={e => setBannerText(e.target.value)}
                    rows={2}
                    placeholder="Banner message..."
                    className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors resize-none"
                  />
                  {bannerEnabled && bannerText && (
                    <div className="bg-[#ff0055]/10 border border-[#ff0055]/30 px-3 py-2 text-[10px] text-[#ff0055] tracking-widest">
                      PREVIEW: {bannerText}
                    </div>
                  )}
                  <button
                    onClick={() => {
                      localStorage.setItem("noname_banner_enabled", String(bannerEnabled));
                      localStorage.setItem("noname_banner_text", bannerText);
                      setBannerSaved(true);
                      setTimeout(() => setBannerSaved(false), 2000);
                    }}
                    className="flex items-center gap-2 bg-[#ff0055] text-white px-4 py-2 text-[11px] uppercase tracking-wider hover:bg-white hover:text-black transition-colors"
                  >
                    {bannerSaved ? <><Check className="w-3.5 h-3.5" /> Saved</> : "Save Banner"}
                  </button>
                </div>
              </div>

              {/* Danger Zone */}
              <div className="border border-[#ff0055]/20 p-6">
                <div className="flex items-center gap-2 mb-5">
                  <AlertTriangle className="w-4 h-4 text-[#ff0055]" />
                  <h3 className="text-xs uppercase tracking-widest text-[#ff0055]/60">Danger Zone</h3>
                </div>
                <div className="space-y-2">
                  <button onClick={() => { if (confirm("Reset all products to defaults?")) { localStorage.removeItem("noname_products"); window.location.reload(); } }}
                    className="w-full flex items-center gap-2 border border-[#ff0055]/30 text-[#ff0055] px-4 py-2.5 text-[11px] uppercase tracking-wider hover:bg-[#ff0055] hover:text-white transition-colors">
                    <Trash2 className="w-3.5 h-3.5" /> Reset Products to Default
                  </button>
                  <button onClick={() => { if (confirm("Delete all registered users?")) { localStorage.removeItem("noname_users"); window.location.reload(); } }}
                    className="w-full flex items-center gap-2 border border-[#ff0055]/30 text-[#ff0055] px-4 py-2.5 text-[11px] uppercase tracking-wider hover:bg-[#ff0055] hover:text-white transition-colors">
                    <Trash2 className="w-3.5 h-3.5" /> Clear All User Accounts
                  </button>
                  <button onClick={() => { if (confirm("Reset all settings to defaults?")) { ["noname_store_name","noname_store_tagline","noname_store_email","noname_banner_enabled","noname_banner_text","noname_ig1","noname_ig2","noname_twitter","noname_linkedin","noname_facebook","noname_drop_date","noname_editorial_image"].forEach(k => localStorage.removeItem(k)); window.location.reload(); } }}
                    className="w-full flex items-center gap-2 border border-[#ff0055]/30 text-[#ff0055] px-4 py-2.5 text-[11px] uppercase tracking-wider hover:bg-[#ff0055] hover:text-white transition-colors">
                    <RefreshCw className="w-3.5 h-3.5" /> Reset All Settings
                  </button>
                </div>
              </div>

            </div>
          </div>
        )}
      </main>

      {/* ── Product Form Modal ── */}
      {showProductForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111] border border-white/10 p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl uppercase">{editingProduct ? "EDIT PRODUCT" : "NEW PRODUCT"}</h3>
              <button onClick={() => setShowProductForm(false)} className="text-white/30 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <input type="text" value={formData.title} onChange={e => { setFormData({ ...formData, title: e.target.value }); setFormError(""); }} placeholder="PRODUCT TITLE"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <select value={formData.tag} onChange={e => setFormData({ ...formData, tag: e.target.value })}
                className="w-full bg-[#111] border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff0055] transition-colors">
                <option value="NEW">NEW</option>
                <option value="LIMITED">LIMITED</option>
                <option value="SOLD OUT">SOLD OUT</option>
              </select>
              <input type="text" value={formData.price} onChange={e => { setFormData({ ...formData, price: e.target.value }); setFormError(""); }} placeholder="PRICE (e.g. £120)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <input type="text" value={formData.image} onChange={e => setFormData({ ...formData, image: e.target.value })} placeholder="IMAGE URL (optional)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              {formData.image && <img src={formData.image} alt="Preview" className="w-full h-32 object-cover border border-white/10" referrerPolicy="no-referrer" onError={e => (e.currentTarget.style.display = "none")} />}
              {formError && <p className="text-[10px] text-[#ff0055] tracking-widest">{formError.toUpperCase()}</p>}
              <button onClick={saveProduct} className="w-full bg-[#ff0055] text-white font-display text-lg py-2.5 hover:bg-white hover:text-black transition-colors">
                {editingProduct ? "SAVE CHANGES" : "ADD PRODUCT"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Archive Form Modal ── */}
      {showArchiveForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111] border border-white/10 p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl uppercase">{editingArchive ? "EDIT ARCHIVE ITEM" : "NEW ARCHIVE ITEM"}</h3>
              <button onClick={() => setShowArchiveForm(false)} className="text-white/30 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <input type="text" value={archiveForm.title} onChange={e => setArchiveForm({ ...archiveForm, title: e.target.value })} placeholder="TITLE"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <select value={archiveForm.tag} onChange={e => setArchiveForm({ ...archiveForm, tag: e.target.value })}
                className="w-full bg-[#111] border border-white/20 px-4 py-2.5 text-sm text-white focus:outline-none focus:border-[#ff0055] transition-colors">
                <option value="SOLD OUT">SOLD OUT</option>
                <option value="LIMITED">LIMITED</option>
                <option value="NEW">NEW</option>
              </select>
              <input type="text" value={archiveForm.price} onChange={e => setArchiveForm({ ...archiveForm, price: e.target.value })} placeholder="PRICE (e.g. £120)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <input type="text" value={archiveForm.image} onChange={e => setArchiveForm({ ...archiveForm, image: e.target.value })} placeholder="IMAGE URL (optional)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              {archiveForm.image && <img src={archiveForm.image} alt="Preview" className="w-full h-32 object-cover border border-white/10" referrerPolicy="no-referrer" onError={e => (e.currentTarget.style.display = "none")} />}
              <button onClick={saveArchiveProduct} className="w-full bg-[#ff0055] text-white font-display text-lg py-2.5 hover:bg-white hover:text-black transition-colors">
                {editingArchive ? "SAVE CHANGES" : "ADD ITEM"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Trash Form Modal ── */}
      {showTrashForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111] border border-white/10 p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl uppercase">{editingTrash ? "EDIT SALE ITEM" : "NEW SALE ITEM"}</h3>
              <button onClick={() => setShowTrashForm(false)} className="text-white/30 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              <input type="text" value={trashForm.title} onChange={e => setTrashForm({ ...trashForm, title: e.target.value })} placeholder="TITLE"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <input type="text" value={trashForm.originalPrice} onChange={e => setTrashForm({ ...trashForm, originalPrice: e.target.value })} placeholder="ORIGINAL PRICE (e.g. £120)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              <div className="flex items-center gap-2">
                <input type="number" min={1} max={99} value={trashForm.discount} onChange={e => setTrashForm({ ...trashForm, discount: e.target.value })} placeholder="DISCOUNT %"
                  className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
                <span className="text-white/40 text-sm shrink-0">% off</span>
              </div>
              <input type="text" value={trashForm.image} onChange={e => setTrashForm({ ...trashForm, image: e.target.value })} placeholder="IMAGE URL (optional)"
                className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors" />
              {trashForm.image && <img src={trashForm.image} alt="Preview" className="w-full h-32 object-cover border border-white/10" referrerPolicy="no-referrer" onError={e => (e.currentTarget.style.display = "none")} />}
              <button onClick={saveTrashProduct} className="w-full bg-[#ff0055] text-white font-display text-lg py-2.5 hover:bg-white hover:text-black transition-colors">
                {editingTrash ? "SAVE CHANGES" : "ADD ITEM"}
              </button>
            </div>
          </motion.div>
        </div>
      )}

      {/* ── Stockist Form Modal ── */}
      {showStockistForm && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4">
          <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }}
            className="bg-[#111] border border-white/10 p-6 w-full max-w-md">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-display text-xl uppercase flex items-center gap-2"><Tag className="w-4 h-4" />{editingStockist ? "EDIT STOCKIST" : "NEW STOCKIST"}</h3>
              <button onClick={() => setShowStockistForm(false)} className="text-white/30 hover:text-white transition-colors"><X className="w-5 h-5" /></button>
            </div>
            <div className="space-y-3">
              {[
                { key: "name",    placeholder: "STORE NAME" },
                { key: "city",    placeholder: "CITY (e.g. LONDON)" },
                { key: "country", placeholder: "COUNTRY (e.g. UK)" },
                { key: "address", placeholder: "FULL ADDRESS" },
                { key: "hours",   placeholder: "OPENING HOURS (e.g. Mon–Sat 10–8)" },
              ].map(({ key, placeholder }) => (
                <input key={key} type="text"
                  value={stockistForm[key as keyof typeof stockistForm]}
                  onChange={e => setStockistForm({ ...stockistForm, [key]: e.target.value })}
                  placeholder={placeholder}
                  className="w-full bg-transparent border border-white/20 px-4 py-2.5 text-sm text-white placeholder:text-white/20 focus:outline-none focus:border-[#ff0055] transition-colors"
                />
              ))}
              <button onClick={saveStockist} className="w-full bg-[#ff0055] text-white font-display text-lg py-2.5 hover:bg-white hover:text-black transition-colors">
                {editingStockist ? "SAVE CHANGES" : "ADD STOCKIST"}
              </button>
            </div>
          </motion.div>
        </div>
      )}
    </div>
  );
}
