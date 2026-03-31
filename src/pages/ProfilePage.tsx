import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, User, Mail, Edit2, Check, X, ShoppingBag, Heart, LogOut, Trash2 } from "lucide-react";

interface CurrentUser {
  username: string;
  email: string;
}

interface WishlistProduct { id: number; title: string; image: string; price: string; }

interface Props {
  user: CurrentUser;
  onNavigate: (page: string) => void;
  onSignOut: () => void;
  onUpdateUser: (updated: CurrentUser) => void;
  wishlistProducts: WishlistProduct[];
  onToggleWishlist: (id: number) => void;
}

// Simulate some order history
const FAKE_ORDERS = [
  { id: "#NN-0012", item: "NONAME RAW", size: "M", price: "£120", date: "28 Mar 2026", status: "Delivered" },
  { id: "#NN-0008", item: "GRAFFITI CARGO", size: "L", price: "£110", date: "15 Mar 2026", status: "Delivered" },
  { id: "#NN-0021", item: "STREET SPORT HOODIE", size: "M", price: "£95", date: "30 Mar 2026", status: "Shipped" },
];

export default function ProfilePage({ user, onNavigate, onSignOut, onUpdateUser, wishlistProducts, onToggleWishlist }: Props) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState({ username: user.username, email: user.email });
  const [error, setError] = useState("");
  const [tab, setTab] = useState<"orders" | "wishlist">("orders");

  function saveEdit() {
    if (draft.username.trim().length < 2) { setError("Username too short."); return; }
    if (!draft.email.includes("@")) { setError("Invalid email."); return; }
    onUpdateUser({ username: draft.username.trim(), email: draft.email.toLowerCase() });
    setEditing(false);
    setError("");
  }

  function cancelEdit() {
    setDraft({ username: user.username, email: user.email });
    setEditing(false);
    setError("");
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-4xl mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-16"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        {/* Header */}
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-12">
          <div className="font-graffiti text-[#ff0055] text-xl mb-2">YOUR ACCOUNT</div>
          <h1 className="text-[10vw] md:text-[5vw] font-display uppercase italic leading-none">PROFILE</h1>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {/* Left — user card */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="border-2 border-white/10 p-8" style={{ boxShadow: "4px 4px 0 #ff0055" }}>
              {/* Avatar */}
              <div className="w-20 h-20 rounded-full bg-[#ff0055] flex items-center justify-center mb-6">
                <User className="w-10 h-10 text-white" />
              </div>

              {editing ? (
                <div className="space-y-4">
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">Username</label>
                    <input
                      value={draft.username}
                      onChange={(e) => setDraft({ ...draft, username: e.target.value })}
                      className="w-full bg-transparent border-b-2 border-white/30 focus:border-[#ff0055] outline-none py-1 font-mono text-sm transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">Email</label>
                    <input
                      type="email"
                      value={draft.email}
                      onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                      className="w-full bg-transparent border-b-2 border-white/30 focus:border-[#ff0055] outline-none py-1 font-mono text-sm transition-colors"
                    />
                  </div>
                  {error && <p className="text-[#ff0055] font-mono text-xs border-l-2 border-[#ff0055] pl-2">{error}</p>}
                  <div className="flex gap-2 pt-2">
                    <button onClick={saveEdit} className="flex items-center gap-1 px-3 py-1.5 bg-[#ff0055] text-white font-mono text-xs uppercase hover:opacity-90 transition-opacity">
                      <Check className="w-3 h-3" /> Save
                    </button>
                    <button onClick={cancelEdit} className="flex items-center gap-1 px-3 py-1.5 border border-white/20 font-mono text-xs uppercase hover:border-white transition-colors">
                      <X className="w-3 h-3" /> Cancel
                    </button>
                  </div>
                </div>
              ) : (
                <>
                  <div className="mb-1">
                    <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-0.5">Username</div>
                    <div className="font-display text-2xl uppercase">{user.username}</div>
                  </div>
                  <div className="mt-4 mb-6">
                    <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-0.5">Email</div>
                    <div className="font-mono text-sm opacity-60 flex items-center gap-2">
                      <Mail className="w-3 h-3" /> {user.email}
                    </div>
                  </div>
                  <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-4">Member since Mar 2026</div>

                  <button
                    onClick={() => setEditing(true)}
                    className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-[#ff0055] hover:opacity-80 transition-opacity mb-4"
                  >
                    <Edit2 className="w-3 h-3" /> Edit Profile
                  </button>

                  <button
                    onClick={onSignOut}
                    className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-30 hover:opacity-100 hover:text-[#ff0055] transition-all"
                  >
                    <LogOut className="w-3 h-3" /> Sign Out
                  </button>
                </>
              )}
            </div>
          </motion.div>

          {/* Right — orders / wishlist */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="md:col-span-2"
          >
            {/* Tabs */}
            <div className="flex border-b border-white/10 mb-8">
              <button
                onClick={() => setTab("orders")}
                className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-4 pb-3 transition-colors ${
                  tab === "orders" ? "text-[#ff0055] border-b-2 border-[#ff0055]" : "opacity-40 hover:opacity-70"
                }`}
              >
                <ShoppingBag className="w-3 h-3" /> Orders
              </button>
              <button
                onClick={() => setTab("wishlist")}
                className={`flex items-center gap-2 font-mono text-xs uppercase tracking-widest px-4 pb-3 transition-colors ${
                  tab === "wishlist" ? "text-[#ff0055] border-b-2 border-[#ff0055]" : "opacity-40 hover:opacity-70"
                }`}
              >
                <Heart className="w-3 h-3" /> Wishlist
              </button>
            </div>

            {tab === "orders" && (
              <div className="space-y-4">
                {FAKE_ORDERS.map((order, i) => (
                  <motion.div
                    key={order.id}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: i * 0.08 }}
                    className="flex items-center justify-between border border-white/10 p-4 hover:border-white/30 transition-colors"
                  >
                    <div>
                      <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-1">{order.id} · {order.date}</div>
                      <div className="font-display text-xl uppercase">{order.item}</div>
                      <div className="font-mono text-xs opacity-40">Size: {order.size}</div>
                    </div>
                    <div className="text-right">
                      <div className="font-display text-xl mb-1">{order.price}</div>
                      <div className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 ${
                        order.status === "Delivered" ? "bg-white/10 text-white/50" : "bg-[#ff0055]/20 text-[#ff0055]"
                      }`}>
                        {order.status}
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            )}

            {tab === "wishlist" && (
              wishlistProducts.length === 0 ? (
                <div className="text-center py-16 border border-white/5">
                  <Heart className="w-10 h-10 opacity-10 mx-auto mb-4" />
                  <p className="font-mono text-xs opacity-30 uppercase tracking-widest">Nothing saved yet.</p>
                  <button
                    onClick={() => onNavigate("drops")}
                    className="mt-6 font-mono text-xs text-[#ff0055] underline hover:opacity-80 transition-opacity"
                  >
                    Browse drops →
                  </button>
                </div>
              ) : (
                <div className="space-y-3">
                  <p className="font-mono text-[10px] opacity-30 uppercase tracking-widest">{wishlistProducts.length} saved item{wishlistProducts.length !== 1 ? "s" : ""}</p>
                  {wishlistProducts.map(p => (
                    <motion.div key={p.id} initial={{ opacity: 0, x: -10 }} animate={{ opacity: 1, x: 0 }}
                      className="flex items-center gap-4 border border-white/10 p-3 hover:border-white/20 transition-colors group"
                    >
                      <div className="w-12 h-16 flex-shrink-0 overflow-hidden border border-white/10 cursor-pointer" onClick={() => onNavigate(`product-${p.id}`)}>
                        <img src={p.image} alt={p.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300" referrerPolicy="no-referrer" />
                      </div>
                      <div className="flex-1 min-w-0 cursor-pointer" onClick={() => onNavigate(`product-${p.id}`)}>
                        <p className="font-display uppercase text-sm leading-tight truncate">{p.title}</p>
                        <p className="font-mono text-[#ff0055] text-xs mt-0.5">{p.price}</p>
                      </div>
                      <button onClick={() => onToggleWishlist(p.id)} className="text-white/30 hover:text-[#ff0055] transition-colors flex-shrink-0" title="Remove from wishlist">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </motion.div>
                  ))}
                  <button onClick={() => onNavigate("drops")} className="w-full py-3 border border-white/10 font-mono text-xs uppercase tracking-widest opacity-40 hover:opacity-100 hover:border-[#ff0055] hover:text-[#ff0055] transition-all mt-2">
                    Browse more drops →
                  </button>
                </div>
              )
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
