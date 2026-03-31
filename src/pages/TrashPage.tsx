import { motion } from "motion/react";
import { ArrowLeft, Trash2 } from "lucide-react";

interface TrashProduct {
  id: number;
  title: string;
  image: string;
  originalPrice: string;
  discount: number;
}

interface Props {
  onNavigate: (page: string) => void;
}

const DEFAULT_TRASH: TrashProduct[] = [
  { id: 1, title: "OVERSTOCK HOODIE",  image: "https://picsum.photos/seed/trash-hoodie-sale/1000/1200",  originalPrice: "£120", discount: 50 },
  { id: 2, title: "SAMPLE JOGGER",     image: "https://picsum.photos/seed/trash-jogger-sale/1000/1200",  originalPrice: "£85",  discount: 70 },
  { id: 3, title: "DEADSTOCK TEE",     image: "https://picsum.photos/seed/trash-tee-deadstock/1000/1200", originalPrice: "£55",  discount: 60 },
];

function load(): TrashProduct[] {
  try { const s = localStorage.getItem("noname_trash_products"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_TRASH;
}

function salePrice(originalPrice: string, discount: number): string {
  const n = parseInt(originalPrice.replace(/[^0-9]/g, "")) || 0;
  return "£" + Math.floor(n * (1 - discount / 100));
}

export default function TrashPage({ onNavigate }: Props) {
  const items = load();

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-16"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} className="mb-16">
          <div className="flex items-center gap-4 mb-2">
            <Trash2 className="w-8 h-8 text-[#ff0055]" />
            <div className="font-graffiti text-[#ff0055] text-xl">CLEARANCE</div>
          </div>
          <h1 className="text-[12vw] md:text-[8vw] font-display uppercase italic leading-none mb-4">TRASH</h1>
          <p className="font-mono text-xs opacity-40 max-w-md">
            Everything must go. Last units. Final markdown. No returns.
          </p>
        </motion.div>

        {items.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-graffiti text-4xl opacity-10 mb-2">EMPTY.</p>
            <p className="font-mono text-xs opacity-30">No sale items right now.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {items.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 44, scale: 0.97, rotate: -1 }}
                whileInView={{ opacity: 1, y: 0, scale: 1, rotate: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 75, damping: 18, delay: i * 0.07 }}
                className="group relative"
              >
                <div className="absolute top-0 left-0 z-10 bg-[#ff0055] font-mono text-[9px] font-bold px-2 py-1 uppercase">
                  {item.discount}% OFF
                </div>
                <div className="relative aspect-[3/4] overflow-hidden distorted-border mb-4">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-full h-full object-cover transition-[transform,filter] duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] group-hover:scale-110 group-hover:brightness-110 will-change-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-[#ff0055]/5 group-hover:bg-transparent transition-all" />
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="text-2xl font-display uppercase leading-none mb-1 group-hover:text-[#ff0055] transition-colors line-through decoration-[#ff0055]">
                      {item.title}
                    </h3>
                  </div>
                  <div className="text-right">
                    <div className="text-sm font-display opacity-30 line-through">{item.originalPrice}</div>
                    <div className="text-2xl font-display text-[#ff0055]">{salePrice(item.originalPrice, item.discount)}</div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
