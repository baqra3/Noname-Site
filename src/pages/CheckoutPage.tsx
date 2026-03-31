import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { ArrowLeft, CreditCard, Lock, Check, ShoppingBag } from "lucide-react";
import { CartItem } from "./CartPage";

interface Props {
  cart: CartItem[];
  onNavigate: (page: string) => void;
  onOrderComplete: () => void;
}

function parsePrice(p: string) { return parseFloat(p.replace(/[^0-9.]/g, "")); }
function fmt(n: number) { return "£" + n.toFixed(0); }

function formatCardNumber(val: string) {
  return val.replace(/\D/g, "").slice(0, 16).replace(/(.{4})/g, "$1 ").trim();
}
function formatExpiry(val: string) {
  const digits = val.replace(/\D/g, "").slice(0, 4);
  if (digits.length >= 3) return digits.slice(0, 2) + "/" + digits.slice(2);
  return digits;
}

type Step = "shipping" | "payment" | "success";

export default function CheckoutPage({ cart, onNavigate, onOrderComplete }: Props) {
  const [step, setStep] = useState<Step>("shipping");

  const [shipping, setShipping] = useState({
    firstName: "", lastName: "", email: "", phone: "",
    address: "", city: "", country: "", zip: "",
  });
  const [card, setCard] = useState({ number: "", expiry: "", cvv: "", name: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});

  const subtotal = cart.reduce((a, i) => a + parsePrice(i.price) * i.quantity, 0);
  const shippingCost = subtotal >= 150 ? 0 : 8;
  const total = subtotal + shippingCost;

  function validateShipping() {
    const e: Record<string, string> = {};
    if (!shipping.firstName.trim()) e.firstName = "Required";
    if (!shipping.lastName.trim()) e.lastName = "Required";
    if (!shipping.email.includes("@")) e.email = "Invalid email";
    if (!shipping.address.trim()) e.address = "Required";
    if (!shipping.city.trim()) e.city = "Required";
    if (!shipping.country.trim()) e.country = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function validateCard() {
    const e: Record<string, string> = {};
    if (card.number.replace(/\s/g, "").length < 16) e.number = "Invalid card number";
    if (card.expiry.length < 5) e.expiry = "Invalid expiry";
    if (card.cvv.length < 3) e.cvv = "Invalid CVV";
    if (!card.name.trim()) e.name = "Required";
    setErrors(e);
    return Object.keys(e).length === 0;
  }

  function handlePlaceOrder() {
    if (!validateCard()) return;
    setStep("success");
    onOrderComplete();
  }

  if (step === "success") {
    return (
      <div className="min-h-screen bg-[#0a0a0a] text-white flex items-center justify-center px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center max-w-md"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
            className="w-20 h-20 bg-[#ff0055] rounded-full flex items-center justify-center mx-auto mb-8"
          >
            <Check className="w-10 h-10 text-white" />
          </motion.div>
          <div className="font-graffiti text-6xl text-[#ff0055] mb-4">ORDERED.</div>
          <p className="font-mono text-sm opacity-50 mb-2">
            Thanks, {shipping.firstName}! Your order has been placed.
          </p>
          <p className="font-mono text-xs opacity-30 mb-10">
            Confirmation sent to {shipping.email}
          </p>
          <div className="border border-white/10 p-6 mb-8 text-left space-y-2">
            {cart.map(item => (
              <div key={`${item.productId}-${item.size}`} className="flex justify-between font-mono text-xs">
                <span className="opacity-60">{item.title} × {item.quantity} <span className="opacity-40">({item.size})</span></span>
                <span>{fmt(parsePrice(item.price) * item.quantity)}</span>
              </div>
            ))}
            <div className="border-t border-white/10 pt-2 flex justify-between font-display text-xl">
              <span>Total</span><span className="text-[#ff0055]">{fmt(total)}</span>
            </div>
          </div>
          <button
            onClick={() => onNavigate("home")}
            className="px-8 py-4 bg-white text-black font-display text-xl uppercase hover:bg-[#ff0055] hover:text-white transition-all"
          >
            BACK TO SHOP
          </button>
        </motion.div>
      </div>
    );
  }

  const Field = ({ label, id, value, onChange, placeholder, type = "text", error }: {
    label: string; id: string; value: string; onChange: (v: string) => void;
    placeholder?: string; type?: string; error?: string;
  }) => (
    <div>
      <label className="block font-mono text-[9px] uppercase tracking-widest opacity-40 mb-1">{label}</label>
      <input
        type={type}
        value={value}
        onChange={e => { onChange(e.target.value); setErrors(prev => ({ ...prev, [id]: "" })); }}
        placeholder={placeholder}
        className={`w-full bg-transparent border-b-2 ${error ? "border-[#ff0055]" : "border-white/20 focus:border-[#ff0055]"} outline-none py-2 font-mono text-sm transition-colors placeholder:opacity-20`}
      />
      {error && <p className="text-[#ff0055] font-mono text-[9px] mt-1">{error}</p>}
    </div>
  );

  return (
    <div className="min-h-screen bg-[#0a0a0a] text-white pt-32 px-6 pb-24">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => onNavigate("cart")}
          className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest opacity-50 hover:opacity-100 hover:text-[#ff0055] transition-all mb-12"
        >
          <ArrowLeft className="w-4 h-4" /> Back to Cart
        </button>

        <div className="font-graffiti text-[#ff0055] text-xl mb-1">CHECKOUT</div>
        <h1 className="text-[8vw] md:text-[4vw] font-display uppercase italic leading-none mb-10">
          {step === "shipping" ? "SHIPPING" : "PAYMENT"}
        </h1>

        {/* Step indicator */}
        <div className="flex items-center gap-3 mb-12">
          {(["shipping", "payment"] as const).map((s, i) => (
            <div key={s} className="flex items-center gap-3">
              {i > 0 && <div className={`h-px w-12 ${step === "payment" ? "bg-[#ff0055]" : "bg-white/10"}`} />}
              <div className={`flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest ${step === s ? "text-[#ff0055]" : step === "payment" && s === "shipping" ? "opacity-40" : "opacity-30"}`}>
                <div className={`w-5 h-5 rounded-full border flex items-center justify-center text-[9px] ${step === s ? "border-[#ff0055] text-[#ff0055]" : step === "payment" && s === "shipping" ? "border-white/40 bg-white/10" : "border-white/20"}`}>
                  {step === "payment" && s === "shipping" ? <Check className="w-3 h-3" /> : i + 1}
                </div>
                {s}
              </div>
            </div>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
          {/* Form */}
          <div className="lg:col-span-2">
            <AnimatePresence mode="wait">
              {step === "shipping" && (
                <motion.div key="shipping" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="First Name" id="firstName" value={shipping.firstName} onChange={v => setShipping({ ...shipping, firstName: v })} error={errors.firstName} />
                    <Field label="Last Name"  id="lastName"  value={shipping.lastName}  onChange={v => setShipping({ ...shipping, lastName: v })}  error={errors.lastName} />
                  </div>
                  <Field label="Email" id="email" type="email" value={shipping.email} onChange={v => setShipping({ ...shipping, email: v })} placeholder="you@email.com" error={errors.email} />
                  <Field label="Phone" id="phone" type="tel" value={shipping.phone} onChange={v => setShipping({ ...shipping, phone: v })} placeholder="+1 000 000 0000" />
                  <Field label="Address" id="address" value={shipping.address} onChange={v => setShipping({ ...shipping, address: v })} placeholder="Street address" error={errors.address} />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="City"    id="city"    value={shipping.city}    onChange={v => setShipping({ ...shipping, city: v })}    error={errors.city} />
                    <Field label="ZIP / Postcode" id="zip" value={shipping.zip} onChange={v => setShipping({ ...shipping, zip: v })} />
                  </div>
                  <Field label="Country" id="country" value={shipping.country} onChange={v => setShipping({ ...shipping, country: v })} placeholder="e.g. UK" error={errors.country} />

                  <button
                    onClick={() => { if (validateShipping()) setStep("payment"); }}
                    className="w-full py-4 bg-white text-black font-display text-xl uppercase hover:bg-[#ff0055] hover:text-white transition-all flex items-center justify-center gap-3 mt-4"
                  >
                    CONTINUE TO PAYMENT <ArrowLeft className="w-5 h-5 rotate-180" />
                  </button>
                </motion.div>
              )}

              {step === "payment" && (
                <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="space-y-5">
                  <div className="flex items-center gap-2 font-mono text-[10px] opacity-40 mb-2">
                    <Lock className="w-3 h-3" /> Secured with 256-bit SSL encryption
                  </div>

                  {/* Card preview */}
                  <div className="relative h-44 rounded-none bg-gradient-to-br from-[#1a1a1a] to-[#2a2a2a] border border-white/10 p-6 overflow-hidden"
                    style={{ boxShadow: "4px 4px 0 #ff0055" }}>
                    <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#ff0055]/10 -translate-y-1/2 translate-x-1/2" />
                    <CreditCard className="w-8 h-8 opacity-30 mb-4" />
                    <div className="font-mono text-lg tracking-[0.2em] mb-4">
                      {card.number || "•••• •••• •••• ••••"}
                    </div>
                    <div className="flex justify-between font-mono text-xs opacity-60">
                      <span>{card.name || "FULL NAME"}</span>
                      <span>{card.expiry || "MM/YY"}</span>
                    </div>
                  </div>

                  <Field label="Name on Card" id="name" value={card.name} onChange={v => setCard({ ...card, name: v })} placeholder="As it appears on your card" error={errors.name} />
                  <Field label="Card Number" id="number" value={card.number}
                    onChange={v => setCard({ ...card, number: formatCardNumber(v) })}
                    placeholder="1234 5678 9012 3456" error={errors.number} />
                  <div className="grid grid-cols-2 gap-4">
                    <Field label="Expiry Date" id="expiry" value={card.expiry}
                      onChange={v => setCard({ ...card, expiry: formatExpiry(v) })}
                      placeholder="MM/YY" error={errors.expiry} />
                    <Field label="CVV" id="cvv" value={card.cvv}
                      onChange={v => setCard({ ...card, cvv: v.replace(/\D/g, "").slice(0, 4) })}
                      placeholder="•••" type="password" error={errors.cvv} />
                  </div>

                  <div className="flex gap-3 mt-4">
                    <button onClick={() => setStep("shipping")}
                      className="px-6 py-4 border border-white/20 font-mono text-xs uppercase tracking-widest hover:border-white transition-colors">
                      Back
                    </button>
                    <button onClick={handlePlaceOrder}
                      className="flex-1 py-4 bg-[#ff0055] text-white font-display text-xl uppercase hover:bg-white hover:text-black transition-all flex items-center justify-center gap-3">
                      <Lock className="w-5 h-5" /> PLACE ORDER — {fmt(total)}
                    </button>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Order summary */}
          <div className="lg:col-span-1">
            <div className="border border-white/10 p-5" style={{ boxShadow: "3px 3px 0 #ff0055" }}>
              <h3 className="font-display text-xl uppercase mb-5 flex items-center gap-2">
                <ShoppingBag className="w-4 h-4" /> Your Order
              </h3>
              <div className="space-y-3 mb-5">
                {cart.map(item => (
                  <div key={`${item.productId}-${item.size}`} className="flex gap-3">
                    <div className="w-12 h-16 flex-shrink-0 overflow-hidden border border-white/10">
                      <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-mono text-[10px] uppercase leading-tight mb-0.5">{item.title}</p>
                      <p className="font-mono text-[9px] opacity-30">Size: {item.size} · Qty: {item.quantity}</p>
                    </div>
                    <div className="font-mono text-xs">{fmt(parsePrice(item.price) * item.quantity)}</div>
                  </div>
                ))}
              </div>
              <div className="border-t border-white/10 pt-4 space-y-2 font-mono text-xs">
                <div className="flex justify-between"><span className="opacity-40">Subtotal</span><span>{fmt(subtotal)}</span></div>
                <div className="flex justify-between"><span className="opacity-40">Shipping</span><span>{shippingCost === 0 ? <span className="text-[#ff0055]">FREE</span> : fmt(shippingCost)}</span></div>
                <div className="flex justify-between font-display text-xl pt-2 border-t border-white/10">
                  <span>Total</span><span className="text-[#ff0055]">{fmt(total)}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
