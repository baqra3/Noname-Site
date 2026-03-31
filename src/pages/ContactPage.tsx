import { useState } from "react";
import { motion } from "motion/react";
import { ArrowLeft, Send, Instagram, Twitter, Linkedin, Phone } from "lucide-react";

function FacebookIcon() {
  return (
    <svg viewBox="0 0 24 24" width="24" height="24" fill="currentColor">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"/>
    </svg>
  );
}

interface Props {
  onNavigate: (page: string) => void;
}

export default function ContactPage({ onNavigate }: Props) {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sent, setSent] = useState(false);

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    // Simulate send
    setSent(true);
  }

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-7xl mx-auto">
        <button
          onClick={() => onNavigate("home")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-16"
        >
          <ArrowLeft className="w-4 h-4" /> Back
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-24">
          {/* Left */}
          <motion.div initial={{ opacity: 0, x: -30 }} animate={{ opacity: 1, x: 0 }}>
            <div className="font-graffiti text-[#ff0055] text-xl mb-2">HIT US UP</div>
            <h1 className="text-[10vw] md:text-[6vw] font-display uppercase italic leading-none mb-8">
              CONTACT
            </h1>
            <p className="font-mono text-sm opacity-50 mb-12 max-w-xs leading-relaxed">
              For wholesale, press, collabs, or just to say what's up — we read every message.
            </p>

            <div className="space-y-6">
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-1">Email</div>
                <div className="font-mono text-sm">contact@noname.studio</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-1">Press</div>
                <div className="font-mono text-sm">press@noname.studio</div>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-1">Phone</div>
                <a href="tel:+995577686878" className="font-mono text-sm flex items-center gap-2 hover:text-[#ff0055] transition-colors">
                  <Phone className="w-3.5 h-3.5" /> +995 577-68-68-78
                </a>
              </div>
              <div>
                <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 mb-1">HQ</div>
                <div className="font-mono text-sm">Shoreditch, London, UK</div>
              </div>
            </div>

            <div className="flex gap-4 mt-12">
              <a href="https://www.instagram.com/nikabaqradze4/" target="_blank" rel="noopener noreferrer" className="hover:text-[#ff0055] transition-colors">
                <Instagram className="w-6 h-6" />
              </a>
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
          </motion.div>

          {/* Right — form */}
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
            {sent ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="border-2 border-[#ff0055] p-12 text-center"
                style={{ boxShadow: "6px 6px 0 #ff0055" }}
              >
                <div className="font-graffiti text-6xl text-[#ff0055] mb-4">SENT.</div>
                <p className="font-mono text-sm opacity-50">We'll get back to you soon.</p>
                <button
                  onClick={() => { setSent(false); setForm({ name: "", email: "", subject: "", message: "" }); }}
                  className="mt-8 font-mono text-xs uppercase tracking-widest opacity-40 hover:opacity-100 hover:text-[#ff0055] transition-all"
                >
                  Send another →
                </button>
              </motion.div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6">
                {[
                  { label: "Name", key: "name", type: "text", placeholder: "your name" },
                  { label: "Email", key: "email", type: "email", placeholder: "you@email.com" },
                  { label: "Subject", key: "subject", type: "text", placeholder: "collab / press / general" },
                ].map((field) => (
                  <div key={field.key}>
                    <label className="block font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">
                      {field.label}
                    </label>
                    <input
                      type={field.type}
                      value={form[field.key as keyof typeof form]}
                      onChange={(e) => setForm({ ...form, [field.key]: e.target.value })}
                      placeholder={field.placeholder}
                      required
                      className="w-full bg-transparent border-b-2 border-white/20 focus:border-[#ff0055] outline-none py-2 font-mono text-sm transition-colors placeholder:opacity-20"
                    />
                  </div>
                ))}

                <div>
                  <label className="block font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">
                    Message
                  </label>
                  <textarea
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    placeholder="what's on your mind..."
                    required
                    rows={5}
                    className="w-full bg-transparent border-b-2 border-white/20 focus:border-[#ff0055] outline-none py-2 font-mono text-sm transition-colors resize-none placeholder:opacity-20"
                  />
                </div>

                <button
                  type="submit"
                  className="flex items-center gap-3 px-8 py-4 bg-white text-black font-display text-xl uppercase hover:bg-[#ff0055] hover:text-white transition-all transform hover:-translate-y-0.5"
                >
                  SEND IT <Send className="w-5 h-5" />
                </button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
