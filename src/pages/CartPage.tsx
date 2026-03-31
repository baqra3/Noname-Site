import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, X, Plus, Minus, ShoppingBag, ArrowRight } from "lucide-react";

export interface CartItem {
  productId: number;
  title: string;
  image: string;
  price: string;
  size: string;
  quantity: number;
}

interface Props {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onRemove: (productId: number, size: string) => void;
  onChangeQty: (productId: number, size: string, delta: number) => void;
  onClear: () => void;
}

function parsePrice(p: string): number {
  return parseFloat(p.replace(/[^0-9.]/g, ""));
}

function formatPrice(n: number): string {
  return "£" + n.toFixed(0);
}

export default function CartPage({ cart, onNavigate, onRemove, onChangeQty, onClear }: Props) {
  const subtotal = cart.reduce((acc, item) => acc + parsePrice(item.price) * item.quantity, 0);
  const shipping = subtotal > 0 ? (subtotal >= 150 ? 0 : 8) : 0;
  const total = subtotal + shipping;

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-12"
        >
          <ArrowLeft className="w-4 h-4" /> Continue Shopping
        </button>

        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="mb-10">
          <div className="font-graffiti text-[#ff0055] text-xl mb-1">YOUR BAG</div>
          <h1 className="text-[10vw] md:text-[5vw] font-display uppercase italic leading-none">
            CART
            {cart.length > 0 && (
              <span className="text-[#ff0055] ml-3">{cart.reduce((a, i) => a + i.quantity, 0)}</span>
            )}
          </h1>
        </motion.div>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-32 border border-white/5"
          >
            <ShoppingBag className="w-16 h-16 opacity-10 mx-auto mb-6" />
            <p className="font-graffiti text-3xl opacity-20 mb-2">EMPTY.</p>
            <p className="font-mono text-xs opacity-30 mb-8">Nothing in the bag yet.</p>
            <button
              onClick={() => onNavigate("drops")}
              className="px-8 py-3 bg-white text-black font-display text-xl uppercase hover:bg-[#ff0055] hover:text-white transition-all"
            >
              SHOP THE DROP
            </button>
          </motion.div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Items list */}
            <div className="lg:col-span-2 space-y-0">
              <div className="border-t border-white/10" />
              <AnimatePresence>
                {cart.map((item) => (
                  <motion.div
                    key={`${item.productId}-${item.size}`}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -40, height: 0 }}
                    transition={{ duration: 0.25 }}
                    className="flex gap-5 py-6 border-b border-white/10"
                  >
                    {/* Thumbnail */}
                    <div
                      className="w-24 h-32 flex-shrink-0 overflow-hidden border border-white/10 cursor-pointer hover:border-[#ff0055] transition-colors"
                      onClick={() => onNavigate(`product-${item.productId}`)}
                    >
                      <img
                        src={item.image}
                        alt={item.title}
                        className="w-full h-full object-cover"
                        referrerPolicy="no-referrer"
                      />
                    </div>

                    {/* Info */}
                    <div className="flex-1 min-w-0">
                      <div className="flex justify-between items-start mb-1">
                        <h3 className="font-display text-2xl uppercase leading-none pr-2">{item.title}</h3>
                        <button
                          onClick={() => onRemove(item.productId, item.size)}
                          className="opacity-30 hover:opacity-100 hover:text-[#ff0055] transition-all flex-shrink-0"
                        >
                          <X className="w-4 h-4" />
                        </button>
                      </div>
                      <div className="font-mono text-xs opacity-40 mb-4">SIZE: {item.size}</div>

                      <div className="flex items-center justify-between">
                        {/* Qty */}
                        <div className="flex items-center border border-white/20">
                          <button
                            onClick={() => onChangeQty(item.productId, item.size, -1)}
                            className="px-3 py-1.5 hover:bg-white/10 transition-colors"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="px-4 font-mono text-sm">{item.quantity}</span>
                          <button
                            onClick={() => onChangeQty(item.productId, item.size, 1)}
                            className="px-3 py-1.5 hover:bg-white/10 transition-colors"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <div className="font-display text-2xl">
                          {formatPrice(parsePrice(item.price) * item.quantity)}
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>

              <button
                onClick={onClear}
                className="mt-4 font-mono text-[9px] uppercase tracking-widest opacity-20 hover:opacity-60 hover:text-[#ff0055] transition-all"
              >
                Clear cart
              </button>
            </div>

            {/* Summary */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="lg:col-span-1"
            >
              <div className="border-2 border-white/10 p-6" style={{ boxShadow: "4px 4px 0 #ff0055" }}>
                <h3 className="font-display text-2xl uppercase mb-6">ORDER SUMMARY</h3>

                <div className="space-y-3 mb-6 font-mono text-sm">
                  <div className="flex justify-between">
                    <span className="opacity-50">Subtotal</span>
                    <span>{formatPrice(subtotal)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="opacity-50">Shipping</span>
                    <span>{shipping === 0 ? <span className="text-[#ff0055]">FREE</span> : formatPrice(shipping)}</span>
                  </div>
                  {shipping > 0 && (
                    <p className="text-[9px] opacity-30">Free shipping on orders over £150</p>
                  )}
                  <div className="border-t border-white/10 pt-3 flex justify-between font-bold">
                    <span>Total</span>
                    <span className="text-xl font-display">{formatPrice(total)}</span>
                  </div>
                </div>

                <button onClick={() => onNavigate("checkout")} className="w-full py-4 bg-white text-black font-display text-xl uppercase hover:bg-[#ff0055] hover:text-white transition-all flex items-center justify-center gap-3 mb-3">
                  CHECKOUT <ArrowRight className="w-5 h-5" />
                </button>
                <button
                  onClick={() => onNavigate("drops")}
                  className="w-full py-3 border border-white/20 font-mono text-xs uppercase tracking-widest hover:border-white transition-colors"
                >
                  Continue Shopping
                </button>
              </div>

              {/* Promo code */}
              <div className="mt-4 flex border border-white/10">
                <input
                  type="text"
                  placeholder="PROMO CODE"
                  className="flex-1 bg-transparent px-4 py-3 font-mono text-xs uppercase tracking-widest outline-none placeholder:opacity-20"
                />
                <button className="px-4 font-mono text-xs uppercase tracking-widest text-[#ff0055] hover:opacity-70 transition-opacity border-l border-white/10">
                  Apply
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </div>
    </div>
  );
}
