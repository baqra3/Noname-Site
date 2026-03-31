import { motion } from "motion/react";
import { ArrowLeft } from "lucide-react";

interface ArchiveProduct {
  id: number;
  title: string;
  tag: string;
  image: string;
  price: string;
}

interface Props {
  onNavigate: (page: string) => void;
}

const DEFAULT_ARCHIVE: ArchiveProduct[] = [
  { id: 1, title: "AW25 HOODED SHELL",   tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-shell-jacket/1000/1200",  price: "£180" },
  { id: 2, title: "SS25 GRAPHIC TEE",     tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-graphic-tee/1000/1200",   price: "£65"  },
  { id: 3, title: "FW24 CARGO PANT",      tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-cargo-pant/1000/1200",    price: "£130" },
  { id: 4, title: "SS24 TRACK JACKET",    tag: "SOLD OUT", image: "https://picsum.photos/seed/archive-track-jacket/1000/1200",  price: "£145" },
];

function load(): ArchiveProduct[] {
  try { const s = localStorage.getItem("noname_archive_products"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_ARCHIVE;
}

export default function ArchivePage({ onNavigate }: Props) {
  const products = load();
  const season = localStorage.getItem("noname_archive_season") || "Season 01 — 2026";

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
          <div className="font-graffiti text-[#ff0055] text-xl mb-2">NONAME</div>
          <h1 className="text-[12vw] md:text-[8vw] font-display uppercase italic leading-none mb-4 opacity-20">
            ARCHIVE
          </h1>
          <p className="font-mono text-xs opacity-40 max-w-md">
            Every piece. Every drop. Every season. These are the records.
          </p>
        </motion.div>

        <div className="border-t-2 border-white/10 pt-8 mb-12">
          <span className="font-mono text-[10px] uppercase tracking-widest opacity-40">{season}</span>
        </div>

        {products.length === 0 ? (
          <div className="text-center py-24">
            <p className="font-graffiti text-4xl opacity-10 mb-2">EMPTY.</p>
            <p className="font-mono text-xs opacity-30">No archive items yet.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            {products.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 44, scale: 0.97 }}
                whileInView={{ opacity: 1, y: 0, scale: 1 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ type: "spring", stiffness: 75, damping: 18, delay: i * 0.06 }}
                className="group"
              >
                <div className="relative aspect-[3/4] overflow-hidden mb-3 border border-white/10 group-hover:border-[#ff0055] transition-colors">
                  <img
                    src={product.image}
                    alt={product.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-[transform,filter] duration-700 ease-[cubic-bezier(0.25,0.46,0.45,0.94)] scale-110 group-hover:scale-100 will-change-transform"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-black/40 group-hover:bg-black/10 transition-all" />
                  {product.tag === "SOLD OUT" && (
                    <div className="absolute inset-0 flex items-center justify-center">
                      <span className="font-graffiti text-white/60 text-2xl rotate-[-20deg]">SOLD OUT</span>
                    </div>
                  )}
                </div>
                <div className="flex justify-between items-start">
                  <div>
                    <h3 className="font-display text-lg uppercase leading-none group-hover:text-[#ff0055] transition-colors">
                      {product.title}
                    </h3>
                    <span className="font-mono text-[9px] opacity-30 uppercase">{product.tag}</span>
                  </div>
                  <span className="font-display text-lg">{product.price}</span>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
