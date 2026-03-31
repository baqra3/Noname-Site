import { useState, useEffect } from "react";
import { motion } from "motion/react";
import { ArrowLeft, MapPin } from "lucide-react";

interface Stockist { id: number; city: string; country: string; name: string; address: string; hours: string; }

interface Props {
  onNavigate: (page: string) => void;
}

const DEFAULT_STOCKISTS: Stockist[] = [
  {
    city: "LONDON",
    country: "UK",
    stores: [
      { name: "Boxpark Shoreditch", address: "2-10 Bethnal Green Rd, London E1 6GY", hours: "Mon–Sat 11–8, Sun 12–6" },
      { name: "Carnaby Street Store", address: "14 Carnaby St, London W1F 9PR", hours: "Mon–Sat 10–7, Sun 12–6" },
    ],
  },
  { id: 3, city: "NEW YORK", country: "USA",    name: "SoHo Flagship",       address: "127 Prince St, New York, NY 10012",             hours: "Daily 11–8" },
  { id: 4, city: "TOKYO",    country: "JAPAN",  name: "Harajuku District",   address: "6-31-8 Jingumae, Shibuya, Tokyo 150-0001",      hours: "Daily 12–9" },
  { id: 5, city: "TOKYO",    country: "JAPAN",  name: "Shibuya Scramble",    address: "2-21-1 Shibuya, Tokyo 150-0002",                hours: "Daily 11–9" },
  { id: 6, city: "PARIS",    country: "FRANCE", name: "Le Marais",           address: "12 Rue de la Verrerie, 75004 Paris",            hours: "Mon–Sat 11–7:30" },
  { id: 7, city: "BERLIN",   country: "GERMANY",name: "Mitte Concept",       address: "Rosenthaler Str. 40-41, 10178 Berlin",          hours: "Mon–Sat 12–8" },
];

function loadStockists(): Stockist[] {
  try { const s = localStorage.getItem("noname_stockists"); if (s) return JSON.parse(s); } catch { /* ignore */ }
  return DEFAULT_STOCKISTS;
}

// Group flat stockist list by city
function groupByCities(list: Stockist[]) {
  const map = new Map<string, { city: string; country: string; stores: Stockist[] }>();
  for (const s of list) {
    const key = s.city;
    if (!map.has(key)) map.set(key, { city: s.city, country: s.country, stores: [] });
    map.get(key)!.stores.push(s);
  }
  return Array.from(map.values());
}

export default function StockistsPage({ onNavigate }: Props) {
  const [stockists, setStockists] = useState<Stockist[]>(loadStockists);

  // Re-read from localStorage when tab becomes visible (in case admin changed it)
  useEffect(() => {
    const onFocus = () => setStockists(loadStockists());
    window.addEventListener("focus", onFocus);
    return () => window.removeEventListener("focus", onFocus);
  }, []);

  const regions = groupByCities(stockists);

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-16"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-16"
        >
          <div className="font-graffiti text-[#ff0055] text-xl mb-2">FIND US</div>
          <h1 className="text-[12vw] md:text-[8vw] font-display uppercase italic leading-none mb-4">
            STOCKISTS
          </h1>
          <p className="font-mono text-xs opacity-40 max-w-md">
            Certified NONAME retailers worldwide. Buy in person. Feel the fabric.
          </p>
        </motion.div>

        <div className="space-y-16">
          {regions.map((region, i) => (
            <motion.div
              key={region.city}
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <div className="flex items-baseline gap-4 mb-6 border-b border-white/10 pb-4">
                <h2 className="font-display text-4xl uppercase">{region.city}</h2>
                <span className="font-mono text-xs opacity-30 uppercase">{region.country}</span>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {region.stores.map((store, j) => (
                  <motion.div
                    key={j}
                    whileHover={{ y: -2 }}
                    className="border border-white/10 p-6 hover:border-[#ff0055] transition-colors cursor-pointer group"
                    style={{ boxShadow: "0 0 0 0 #ff0055" }}
                  >
                    <div className="flex items-start gap-3 mb-3">
                      <MapPin className="w-4 h-4 text-[#ff0055] mt-0.5 shrink-0" />
                      <div>
                        <h3 className="font-display text-xl uppercase group-hover:text-[#ff0055] transition-colors">
                          {store.name}
                        </h3>
                        <p className="font-mono text-[10px] opacity-50 mt-1 leading-relaxed">{store.address}</p>
                      </div>
                    </div>
                    <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 border-t border-white/5 pt-3 mt-3">
                      {store.hours}
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        <div className="mt-24 border-t border-white/5 pt-12">
          <p className="font-mono text-xs opacity-30">
            Want to stock NONAME?{" "}
            <button
              onClick={() => onNavigate("contact")}
              className="text-[#ff0055] underline hover:opacity-80"
            >
              Get in touch →
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
