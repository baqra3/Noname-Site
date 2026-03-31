import { useState, type MouseEvent } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, ShoppingBag, Ruler, RefreshCw, Heart } from "lucide-react";

interface Product {
  id: number;
  title: string;
  tag: string;
  image: string;
  price: string;
}

interface Props {
  product: Product;
  allProducts: Product[];
  onNavigate: (page: string) => void;
  onProductClick: (id: number) => void;
  onAddToCart: (product: Product, size: string, sourcePos?: { x: number; y: number }) => void;
  isWishlisted: boolean;
  onToggleWishlist: (id: number) => void;
}

const SIZES = ["XS", "S", "M", "L", "XL", "XXL"];

// Extra images per product using different picsum seeds for variety
const EXTRA_IMAGES = [
  "https://picsum.photos/seed/streetwear-detail-1/800/1000",
  "https://picsum.photos/seed/streetwear-back-view/800/1000",
  "https://picsum.photos/seed/fashion-editorial-shot/800/1000",
];

export default function ProductPage({ product, allProducts, onNavigate, onProductClick, onAddToCart, isWishlisted, onToggleWishlist }: Props) {
  const [selectedSize, setSelectedSize] = useState("");
  const [activeImage, setActiveImage] = useState(0);
  const [added, setAdded] = useState(false);
  const [sizeError, setSizeError] = useState(false);

  const images = [product.image, ...EXTRA_IMAGES];
  const related = allProducts.filter((p) => p.id !== product.id).slice(0, 3);

  function handleAddToCart(e: MouseEvent<HTMLButtonElement>) {
    if (!selectedSize) {
      setSizeError(true);
      setTimeout(() => setSizeError(false), 1500);
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const sourcePos = { x: rect.left + rect.width / 2, y: rect.top + rect.height / 2 };
    onAddToCart(product, selectedSize, sourcePos);
    setAdded(true);
    setTimeout(() => setAdded(false), 2000);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-28 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate("drops")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-10"
        >
          <ArrowLeft className="w-4 h-4" /> All Drops
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20">
          {/* Images */}
          <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
            <div className="relative aspect-[3/4] overflow-hidden distorted-border mb-4">
              <motion.img
                key={activeImage}
                src={images[activeImage]}
                alt={product.title}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.3 }}
                className="w-full h-full object-cover"
                referrerPolicy="no-referrer"
              />
              <div
                className={`absolute top-4 right-4 px-3 py-1 font-mono text-[10px] font-bold ${
                  product.tag === "SOLD OUT" ? "bg-red-600 text-white" : "bg-white text-black"
                }`}
              >
                {product.tag}
              </div>
            </div>
            {/* Thumbnails */}
            <div className="grid grid-cols-4 gap-2">
              {images.map((img, i) => (
                <div
                  key={i}
                  onClick={() => setActiveImage(i)}
                  className={`aspect-square overflow-hidden cursor-pointer border-2 transition-all ${
                    activeImage === i ? "border-[#ff0055]" : "border-transparent opacity-50 hover:opacity-80"
                  }`}
                >
                  <img
                    src={img}
                    alt=""
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              ))}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="flex flex-col"
          >
            <div className="font-mono text-[9px] uppercase tracking-widest text-[#ff0055] mb-2">
              NONAME — {product.tag}
            </div>
            <h1 className="font-display text-5xl lg:text-6xl uppercase italic mb-4 leading-none">
              {product.title}
            </h1>
            <div className="font-display text-4xl mb-8">{product.price}</div>

            <p className="font-mono text-xs opacity-50 leading-relaxed mb-10 max-w-sm">
              Hand-distressed. Street-certified. Each piece is individually treated for a raw, authentic finish. No two are exactly alike. Built for the urban athlete — made to be worn hard.
            </p>

            {/* Size */}
            <div className="mb-8">
              <div className="flex justify-between items-center mb-3">
                <span className="font-mono text-[10px] uppercase tracking-widest opacity-60">Select Size</span>
                <button className="flex items-center gap-1 font-mono text-[9px] uppercase opacity-30 hover:opacity-80 hover:text-[#ff0055] transition-all">
                  <Ruler className="w-3 h-3" /> Size guide
                </button>
              </div>
              <div className="grid grid-cols-6 gap-2">
                {SIZES.map((size) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    className={`py-2 font-mono text-xs uppercase border transition-all ${
                      selectedSize === size
                        ? "border-[#ff0055] bg-[#ff0055] text-white"
                        : "border-white/20 hover:border-white"
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
              <AnimatePresence>
                {sizeError && (
                  <motion.p initial={{ opacity: 0, y: -4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}
                    className="font-mono text-[9px] text-[#ff0055] mt-2">
                    ← Please select a size first
                  </motion.p>
                )}
                {!selectedSize && !sizeError && (
                  <p className="font-mono text-[9px] opacity-30 mt-2">Please select a size</p>
                )}
              </AnimatePresence>
            </div>

            {/* Add to cart + wishlist */}
            {product.tag === "SOLD OUT" ? (
              <div className="flex gap-3">
                <button disabled className="flex-1 py-4 border-2 border-white/20 font-display text-2xl uppercase opacity-30 cursor-not-allowed">
                  SOLD OUT
                </button>
                <motion.button
                  onClick={() => onToggleWishlist(product.id)}
                  whileTap={{ scale: 0.9 }}
                  className={`w-14 flex items-center justify-center border-2 transition-all ${isWishlisted ? "border-[#ff0055] bg-[#ff0055]/10" : "border-white/20 hover:border-[#ff0055]"}`}
                >
                  <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-[#ff0055] text-[#ff0055]" : "text-white/50"}`} />
                </motion.button>
              </div>
            ) : (
              <div className="flex gap-3">
                <motion.button
                  onClick={(e) => handleAddToCart(e)}
                  whileTap={{ scale: 0.97 }}
                  className={`flex-1 py-4 font-display text-2xl uppercase flex items-center justify-center gap-3 transition-all ${
                    added ? "bg-[#ff0055] text-white" : "bg-white text-black hover:bg-[#ff0055] hover:text-white"
                  }`}
                >
                  <ShoppingBag className="w-6 h-6" />
                  {added ? "ADDED!" : "ADD TO CART"}
                </motion.button>
                <motion.button
                  onClick={() => onToggleWishlist(product.id)}
                  whileTap={{ scale: 0.9 }}
                  className={`w-14 flex items-center justify-center border-2 transition-all ${isWishlisted ? "border-[#ff0055] bg-[#ff0055]/10" : "border-white/20 hover:border-[#ff0055]"}`}
                >
                  <Heart className={`w-5 h-5 transition-colors ${isWishlisted ? "fill-[#ff0055] text-[#ff0055]" : "text-white/50"}`} />
                </motion.button>
              </div>
            )}

            <div className="flex items-center gap-2 mt-4 font-mono text-[9px] opacity-30">
              <RefreshCw className="w-3 h-3" /> Free returns within 14 days
            </div>

            {/* Details accordion */}
            <div className="mt-10 border-t border-white/10 pt-6 space-y-3">
              {[
                { label: "Material", val: "100% Heavyweight Cotton, 380gsm" },
                { label: "Fit", val: "Oversized — size down for a regular fit" },
                { label: "Care", val: "Cold wash. Do not tumble dry." },
                { label: "Origin", val: "Made in Portugal" },
              ].map((item) => (
                <div key={item.label} className="flex justify-between font-mono text-xs">
                  <span className="opacity-30 uppercase text-[9px] tracking-widest">{item.label}</span>
                  <span className="opacity-60">{item.val}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        {/* Related */}
        {related.length > 0 && (
          <div className="mt-32">
            <div className="flex justify-between items-end mb-8 border-t border-white/10 pt-12">
              <h2 className="font-display text-4xl uppercase italic">YOU MIGHT ALSO LIKE</h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {related.map((p, i) => (
                <motion.div
                  key={p.id}
                  initial={{ opacity: 0, y: 44, scale: 0.97 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  whileHover={{ y: -4 }}
                  viewport={{ once: true, margin: "-60px" }}
                  transition={{ type: "spring", stiffness: 75, damping: 18, delay: i * 0.07 }}
                  className="group cursor-pointer"
                  onClick={() => onProductClick(p.id)}
                >
                  <div className="relative aspect-[3/4] overflow-hidden distorted-border mb-4">
                    <img
                      src={p.image}
                      alt={p.title}
                      className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110 group-hover:brightness-110 will-change-transform"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex justify-between">
                    <h3 className="font-display text-xl uppercase group-hover:text-[#ff0055] transition-colors">
                      {p.title}
                    </h3>
                    <span className="font-display text-xl">{p.price}</span>
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
