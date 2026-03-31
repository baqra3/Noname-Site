import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { X, Send, MessageCircle } from "lucide-react";

interface Message {
  from: "user" | "bot";
  text: string;
}

type Lang = "en" | "ka";

const FAQS: { keywords: string[]; answer: { en: string; ka: string } }[] = [
  // ── Greetings ──
  {
    keywords: ["hello", "hi", "hey", "sup", "yo", "wassup", "hiya", "howdy", "გამარჯობა", "სალამი", "სალამ"],
    answer: {
      en: "Hey! 👋 Hello! How can I help you today? Feel free to ask me anything about NONAME — drops, shipping, sizing, collabs and more. 🔥",
      ka: "გამარჯობა! 👋 როგორ შემიძლია დაგეხმარო? მკითხეთ ნებისმიერი რამ NONAME-ის შესახებ. 🔥",
    },
  },
  // ── How are you ──
  {
    keywords: ["how are you", "how r you", "you good", "you okay", "how's it going", "what's up", "whats up"],
    answer: {
      en: "I'm doing great, thanks for asking! 😄 Always ready to help. What can I do for you?",
      ka: "კარგად ვარ, გმადლობთ! 😄 ყოველთვის მზად ვარ დასახმარებლად. რით შემიძლია დაგეხმარო?",
    },
  },
  // ── Thanks ──
  {
    keywords: ["thanks", "thank you", "thx", "ty", "appreciate", "cheers", "მადლობა"],
    answer: {
      en: "Anytime! 🙌 If you have more questions, I'm right here. Stay fresh. ✌️",
      ka: "ნებისმიერ დროს! 🙌 თუ კიდევ გაქვთ კითხვები, აქ ვარ. 😎",
    },
  },
  // ── Goodbye ──
  {
    keywords: ["bye", "goodbye", "see you", "later", "take care", "cya", "ნახვამდის", "ნახვამდი"],
    answer: {
      en: "Later! 👋 Come back anytime. Stay fresh, stay NONAME. 🖤",
      ka: "ნახვამდის! 👋 ნებისმიერ დროს დაბრუნდი. 🖤",
    },
  },
  // ── Reactions ──
  {
    keywords: ["cool", "awesome", "nice", "sick", "fire", "lit", "dope", "love it", "amazing", "perfect", "great"],
    answer: {
      en: "Glad you think so! 🔥 Anything else I can help with?",
      ka: "სასიამოვნოა! 🔥 კიდევ რით შემიძლია დაგეხმარო?",
    },
  },
  // ── Help ──
  {
    keywords: ["help", "what can you do", "what do you know", "what can you help", "commands", "options"],
    answer: {
      en: "I can help you with:\n\n🛍️ Drops & products\n📦 Shipping & delivery\n📐 Sizing\n🔄 Returns & refunds\n💳 Payment\n📍 Location & stockists\n🤝 Collabs & press\n👕 Materials & care\n📱 Social media\n🎁 Gifts\n\nJust ask! 💬",
      ka: "მე შემიძლია დაგეხმარო:\n\n🛍️ დრაფები და პროდუქტები\n📦 მიტანა\n📐 ზომები\n🔄 დაბრუნება\n💳 გადახდა\n📍 მდებარეობა\n🤝 კოლაბები\n👕 მასალები\n📱 სოციალური მედია\n🎁 საჩუქრები\n\nუბრალოდ მკითხე! 💬",
    },
  },
  // ── About the brand ──
  {
    keywords: ["who are you", "tell me about", "about you", "about yourself", "what are you", "who is noname", "what is noname", "about noname", "about the brand", "brand", "noname", "about us", "ჩვენს შესახებ"],
    answer: {
      en: "NONAME is a London-born streetwear brand founded in 2026. 🇬🇧\n\nWe create hand-distressed, limited-run clothing inspired by graffiti, skateboarding and urban culture. Every piece is a statement — not just a garment. 🛹🎨",
      ka: "NONAME არის ლონდონში დაბადებული სტრიტვეარ ბრენდი, დაარსებული 2026 წელს. 🇬🇧\n\nჩვენ ვქმნით ხელით დამუშავებულ, შეზღუდული გამოშვების ტანსაცმელს. 🛹🎨",
    },
  },
  // ── Owners ──
  {
    keywords: ["owner", "owners", "founder", "founders", "who made", "who created", "who runs", "who is behind", "behind the brand", "glokino", "baqra", "created by", "made by"],
    answer: {
      en: "NONAME is run by two 20-year-old guys from Georgia — Glokino & Baqra. 🖤\n\nBorn on the streets, built from scratch. Two friends with a vision and no rules. That's NONAME. 🛹🎨",
      ka: "NONAME-ს მართავენ ორი 20 წლის ბიჭი საქართველოდან — გლოკინო და ბაყრა. 🖤\n\nქუჩიდან დაბადებული, ნულიდან შექმნილი. ორი მეგობარი ხედვით და წესების გარეშე. ეს არის NONAME. 🛹🎨",
    },
  },
  // ── History / founding ──
  {
    keywords: ["history", "founded", "when did", "how old", "origin", "story", "started", "beginning"],
    answer: {
      en: "NONAME was founded in 2026 in Shoreditch, London. 🏙️ Born from the streets — graffiti walls, skate parks and raw urban energy. The name says it all: no label, no limit. 🖤",
      ka: "NONAME დაარსდა 2026 წელს შორდიჩში, ლონდონი. 🏙️ დაბადებული ქუჩებიდან — გრაფიტი, სკეიტ-პარკები და ურბანული ენერგია. 🖤",
    },
  },
  // ── Location ──
  {
    keywords: ["where are you", "your location", "find you", "shoreditch", "london", "hq", "address", "based"],
    answer: {
      en: "We're based in Shoreditch, London, UK. 📍 Check the map at the bottom of the homepage to find us.",
      ka: "ჩვენ მდებარეობთ შორდიჩში, ლონდონი. 📍 გვიპოვეთ მთავარი გვერდის ბოლოში მოცემულ რუქაზე.",
    },
  },
  // ── Social media ──
  {
    keywords: ["instagram", "twitter", "facebook", "linkedin", "social", "follow", "social media"],
    answer: {
      en: "Follow us! 📱\n\n📸 Instagram: @nikabaqradze4 / @sandrooqardava\n🐦 Twitter: coming soon\n💼 LinkedIn: coming soon\n📘 Facebook: coming soon\n\nFind the links in the footer! 👇",
      ka: "გამოგვყევი! 📱\n\n📸 Instagram: @nikabaqradze4 / @sandrooqardava\n🐦 Twitter: მალე\n\nბმულები გვერდის ბოლოშია! 👇",
    },
  },
  // ── Contact ──
  {
    keywords: ["contact", "email", "phone", "reach us", "get in touch", "talk to"],
    answer: {
      en: "📧 contact@noname.studio\n📧 press@noname.studio\n📞 +995 577-68-68-78\n\nOr head to the Contact page and drop us a message — we read everything! 👀",
      ka: "📧 contact@noname.studio\n📧 press@noname.studio\n📞 +995 577-68-68-78\n\nან გამოიყენეთ საკონტაქტო გვერდი. ყველას ვპასუხობთ! 👀",
    },
  },
  // ── Shipping ──
  {
    keywords: ["shipping", "delivery", "how long", "arrive", "dispatch", "send", "postage", "მიტანა"],
    answer: {
      en: "🚚 Shipping info:\n\n✅ Free shipping on orders over £150\n📦 Standard shipping: £8\n⏱️ Dispatched within 2–3 business days\n\nWe ship worldwide! 🌍",
      ka: "🚚 მიტანის ინფო:\n\n✅ უფასო მიტანა £150-ზე მეტ შეკვეთებზე\n📦 სტანდარტული მიტანა: £8\n⏱️ იგზავნება 2–3 სამუშაო დღეში\n\nვაგზავნით მსოფლიოს ნებისმიერ წერტილში! 🌍",
    },
  },
  // ── Order tracking ──
  {
    keywords: ["track", "tracking", "where is my order", "order status", "my order", "lost", "not arrived"],
    answer: {
      en: "To track your order, check the confirmation email we sent you 📬 — it has your tracking number.\n\nIf you have issues, contact us at contact@noname.studio and we'll sort it out. 🤝",
      ka: "შეკვეთის სატრეკინგოდ, შეამოწმე დამადასტურებელი ელ.ფოსტა 📬 — იქ არის სატრეკინგო ნომერი.\n\nპრობლემის შემთხვევაში დაგვიკავშირდი: contact@noname.studio 🤝",
    },
  },
  // ── Returns ──
  {
    keywords: ["return", "refund", "exchange", "send back", "wrong item", "damaged", "broken", "policy", "დაბრუნება"],
    answer: {
      en: "🔄 Returns policy:\n\n🚫 Trash/sale items — final sale, no returns\n✅ Full-price drops — contact us within 7 days\n📬 Damaged or wrong item? We'll fix it immediately!\n\nEmail: contact@noname.studio",
      ka: "🔄 დაბრუნების პოლიტიკა:\n\n🚫 Trash/გაყიდვის ნივთები — საბოლოო, დაბრუნება არ ხდება\n✅ სრული ფასის ნივთები — 7 დღის განმავლობაში\n📬 დაზიანებული ნივთი? დაუყოვნებლივ გამოვასწორებთ!\n\nEmail: contact@noname.studio",
    },
  },
  // ── Drops / new releases ──
  {
    keywords: ["drop", "drops", "new release", "latest", "restock", "coming soon", "next drop", "new collection", "ახალი დრაფები", "დრაფები", "დრაფი"],
    answer: {
      en: "🔥 Drops are limited — once they're gone, they're GONE. No restocks ever.\n\nCheck the countdown timer in the nav for the next drop date!\n\nHead to the Drops section on the homepage to shop now. 👀",
      ka: "🔥 დრაფები შეზღუდულია — გაქრა, გაქრა. შევსება არ ხდება.\n\nნავიგაციაში ნახე ქვია-ტაიმერი შემდეგი დრაფის თარიღამდე!\n\nიხილე Drops სექცია მთავარ გვერდზე. 👀",
    },
  },
  // ── Archive ──
  {
    keywords: ["archive", "old collection", "past season", "previous drop", "sold out pieces"],
    answer: {
      en: "🗂️ The Archive holds iconic pieces from past seasons — the drops that shaped NONAME. Visit the Archive page to browse through them. Some pieces are gone forever. 🖤",
      ka: "🗂️ არქივი შეიცავს წარსული სეზონების იკონურ ნაჭრებს. ეწვიეთ არქივის გვერდს. ზოგიერთი ნაჭერი სამუდამოდ გაქრა. 🖤",
    },
  },
  // ── Sale / Trash ──
  {
    keywords: ["sale", "trash", "discount", "clearance", "cheap", "offer", "deal", "reduced"],
    answer: {
      en: "🗑️ The Trash section = final stock at up to 70% off! ⚡\n\nNo returns on sale items — what you see is what you get. Move fast, these won't last.",
      ka: "🗑️ Trash სექცია = დარჩენილი მარაგი 70%-მდე ფასდაკლებით! ⚡\n\nგაყიდვის ნივთებზე დაბრუნება არ ხდება. სწრაფად!",
    },
  },
  // ── Stockists ──
  {
    keywords: ["stockist", "stockists", "where to buy", "retail", "store near", "physical store"],
    answer: {
      en: "🏪 NONAME is stocked at select retailers worldwide.\n\nVisit the Stockists page to find the nearest location to you. 📍",
      ka: "🏪 NONAME ხელმისაწვდომია შერჩეულ საცალო მაღაზიებში მთელ მსოფლიოში.\n\nეწვიეთ Stockists გვერდს. 📍",
    },
  },
  // ── Sizing ──
  {
    keywords: ["size", "sizing", "fit", "measurement", "too big", "too small", "size guide", "xs", "small", "medium", "large", "xl", "ზომები", "ზომა"],
    answer: {
      en: "📐 NONAME runs oversized by design — that's the aesthetic.\n\n👉 When in doubt, size down\n👕 Each product page shows available sizes\n📏 Still unsure? Message us and we'll advise!",
      ka: "📐 NONAME ოვერსაიზია — ეს ჩვენი ესთეტიკაა.\n\n👉 ეჭვის შემთხვევაში, ნაკლები ზომა\n👕 ზომები მითითებულია პროდუქტის გვერდზე\n📏 გაუგებარია? მოგვწერე!",
    },
  },
  // ── Materials ──
  {
    keywords: ["material", "fabric", "cotton", "quality", "made of", "what is it made", "textile", "composition"],
    answer: {
      en: "🧵 We use high-quality heavyweight cotton and premium blends.\n\nEvery piece is hand-distressed and finished by hand — no two are exactly alike. That's the point. 🖤",
      ka: "🧵 ვიყენებთ მაღალი ხარისხის მძიმე ბამბასა და პრემიუმ ნარევებს.\n\nყოველი ნაჭერი ხელით არის დამუშავებული — ორი ერთნაირი არ არსებობს. 🖤",
    },
  },
  // ── Care instructions ──
  {
    keywords: ["wash", "care", "clean", "laundry", "washing", "dry", "iron", "how to wash"],
    answer: {
      en: "🧺 Care tips:\n\n❄️ Cold wash only (30°C max)\n🔄 Turn inside out before washing\n🚫 No tumble dry\n😎 Air dry flat\n🚫 Do not iron prints\n\nTreat it right and it'll last. 🖤",
      ka: "🧺 მოვლის ინსტრუქცია:\n\n❄️ მხოლოდ ცივი რეცხვა (30°C)\n🔄 გარდაბრუნებული\n🚫 სარეცხ მანქანაში გამოშრობა — არა\n😎 ბინაში გაშრობა\n🚫 ბეჭდვაზე არ დაუსვა უთო",
    },
  },
  // ── Price ──
  {
    keywords: ["price", "how much", "cost", "expensive", "affordable", "cheap", "pricing", "value"],
    answer: {
      en: "💰 Our prices range from £55 to £145 depending on the piece.\n\nLimited drops = limited pricing. Quality, craft and exclusivity built in.\n\nCheck individual product pages for exact prices. 🏷️",
      ka: "💰 ჩვენი ფასები: £55-დან £145-მდე, ნაჭრის მიხედვით.\n\nშეზღუდული დრაფი = ექსკლუზიური ფასი. ხარისხი და ხელოვნება ჩადებულია.\n\nზუსტი ფასებისთვის გადახედე პროდუქტის გვერდს. 🏷️",
    },
  },
  // ── Currency ──
  {
    keywords: ["currency", "pounds", "gbp", "euro", "dollar", "usd", "eur", "exchange rate", "currency accepted"],
    answer: {
      en: "💷 All prices are listed in British Pounds (£ GBP).\n\nWe accept international cards — your bank will convert the currency automatically at checkout. 💳",
      ka: "💷 ყველა ფასი მითითებულია ბრიტანულ ფუნტში (£ GBP).\n\nვიღებთ საერთაშორისო ბარათებს — ბანკი ავტომატურად გადაიყვანს ვალუტას. 💳",
    },
  },
  // ── Payment ──
  {
    keywords: ["payment", "card", "pay", "checkout", "visa", "mastercard", "credit card", "debit card"],
    answer: {
      en: "💳 We accept all major credit & debit cards (Visa, Mastercard, Amex).\n\n🔒 Secured with 256-bit SSL encryption.\n\nAdd to cart → Checkout → Done! ✅",
      ka: "💳 ვიღებთ ყველა ძირითად ბარათს (Visa, Mastercard, Amex).\n\n🔒 256-ბიტიანი SSL დაშიფვრა.\n\nდაამატე → Checkout → მზადაა! ✅",
    },
  },
  // ── Gift options ──
  {
    keywords: ["gift", "gift card", "present", "someone else", "gift wrap", "gifting"],
    answer: {
      en: "🎁 Looking for a gift? Any NONAME piece makes a statement.\n\nFor gift enquiries or special packaging, contact us at contact@noname.studio and we'll sort something out. 🖤",
      ka: "🎁 საჩუქარი ეძებ? ნებისმიერი NONAME ნაჭერი შესანიშნავი საჩუქარია.\n\nსაჩუქრის შეფუთვისთვის დაგვიკავშირდი: contact@noname.studio 🖤",
    },
  },
  // ── Newsletter / updates ──
  {
    keywords: ["newsletter", "subscribe", "updates", "notify", "notification", "mailing list", "sign up for"],
    answer: {
      en: "📬 Want to stay in the loop?\n\nCreate an account on NONAME to be first to know about new drops, restocks and exclusive releases. 🔥\n\nHit Sign Up in the top right corner!",
      ka: "📬 გინდა ყველაფრის შესახებ იცოდე?\n\nდარეგისტრირდი NONAME-ზე, რათა პირველმა გაიგო ახალი დრაფების, სეილების შესახებ. 🔥\n\nდააჭირე Sign Up ზედა კუთხეში!",
    },
  },
  // ── Custom orders ──
  {
    keywords: ["custom", "customise", "customize", "personalize", "bespoke", "made to order", "special order"],
    answer: {
      en: "✂️ Interested in custom or bespoke pieces?\n\nWe occasionally do custom work for special projects. Hit us up at press@noname.studio with your idea. 💡",
      ka: "✂️ გაინტერესებს საკუთარი დიზაინი?\n\nზოგჯერ ვაკეთებთ კასტომ ნამუშევრებს. მოგვწერე: press@noname.studio 💡",
    },
  },
  // ── Collab / press ──
  {
    keywords: ["collab", "collaboration", "wholesale", "press", "partner", "partnership", "feature", "magazine"],
    answer: {
      en: "🤝 For collabs, wholesale, press features or partnerships:\n\n📧 press@noname.studio\n\nWe read every message and reply to serious enquiries. 📩",
      ka: "🤝 კოლაბებისთვის, საბითუმო, პრეს და პარტნიორობისთვის:\n\n📧 press@noname.studio\n\nყველა შეტყობინებას ვკითხულობთ. 📩",
    },
  },
  // ── Opening hours ──
  {
    keywords: ["open", "opening hours", "hours", "when are you open", "schedule", "working hours"],
    answer: {
      en: "🕐 We're an online-first brand — the shop is open 24/7! 🌐\n\nFor direct enquiries, our team replies during UK business hours (Mon–Fri, 9am–6pm GMT). 📅",
      ka: "🕐 ჩვენ ონლაინ ბრენდი ვართ — მაღაზია ღიაა 24/7! 🌐\n\nპირდაპირი შეკითხვებისთვის, გუნდი პასუხობს UK სამუშაო საათებში (ორშ–პარ, 9–18 GMT). 📅",
    },
  },
  // ── Sustainability ──
  {
    keywords: ["sustainable", "sustainability", "eco", "environment", "green", "ethical", "organic"],
    answer: {
      en: "🌿 Sustainability matters to us. We produce in small, limited batches — no overproduction, no waste.\n\nHand-distressed by design means fewer resources, more intention. We're always working to do better. ♻️",
      ka: "🌿 მდგრადობა ჩვენთვის მნიშვნელოვანია. ვაწარმოებთ მცირე, შეზღუდული პარტიებით — ზედმეტი წარმოება არ გვაქვს.\n\nყოველთვის ვმუშაობთ უკეთესობისკენ. ♻️",
    },
  },
];

const FALLBACK = {
  en: "Hmm, not sure about that one. 🤔\n\nTry asking about drops, shipping, sizing, returns, payment, collabs or type \"help\" to see everything I can do! 💬",
  ka: "ამაზე დარწმუნებული არ ვარ. 🤔\n\nსცადე იკითხო დრაფების, მიტანის, ზომების, დაბრუნების შესახებ, ან დაწერე \"help\". 💬",
};

const GREETING = {
  en: "Hey! 👋 I'm the NONAME bot.\n\nAsk me anything — drops, shipping, sizing, collabs, materials and more. Or type \"help\" to see all topics. 🔥",
  ka: "გამარჯობა! 👋 მე NONAME-ის ბოტი ვარ.\n\nმკითხე ნებისმიერი რამ, ან დაწერე \"help\" ყველა თემის სანახავად. 🔥",
};

const QUICK_REPLIES = {
  en: ["New drops 🔥", "Shipping 🚚", "Returns 🔄", "Sizing 📐", "About us 🖤"],
  ka: ["ახალი დრაფები 🔥", "მიტანა 🚚", "დაბრუნება 🔄", "ზომები 📐", "ჩვენს შესახებ 🖤"],
};

function matches(query: string, keyword: string): boolean {
  // For single words use word boundaries; for phrases use plain includes
  if (/\s/.test(keyword)) return query.includes(keyword);
  const escaped = keyword.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
  return new RegExp(`(^|[\\s,!?])${escaped}([\\s,!?]|$)`).test(query);
}

function getReply(query: string, lang: Lang): string {
  const q = query.toLowerCase();
  for (const faq of FAQS) {
    const sorted = [...faq.keywords].sort((a, b) => b.length - a.length);
    if (sorted.some((k) => matches(q, k))) {
      return faq.answer[lang];
    }
  }
  return FALLBACK[lang];
}

interface Props {
  lang: Lang;
}

export default function ChatBot({ lang }: Props) {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: GREETING[lang] },
  ]);
  const [input, setInput] = useState("");
  const [typing, setTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setMessages([{ from: "bot", text: GREETING[lang] }]);
  }, [lang]);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function send(text?: string) {
    const msg = (text ?? input).trim();
    if (!msg) return;
    setInput("");
    setMessages((prev) => [...prev, { from: "user", text: msg }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((prev) => [...prev, { from: "bot", text: getReply(msg, lang) }]);
    }, 600 + Math.random() * 400);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50 flex flex-col items-end gap-3">
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="w-80 bg-[#0f0f0f] border border-white/10 flex flex-col"
            style={{ boxShadow: "4px 4px 0 #ff0055", height: 480 }}
          >
            {/* Header */}
            <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-[#111] flex-shrink-0">
              <div>
                <div className="font-graffiti text-[#ff0055] text-base leading-none">NONAME BOT</div>
                <div className="font-mono text-[9px] opacity-30 uppercase tracking-widest mt-0.5">
                  {lang === "en" ? "Ask us anything" : "გვიკითხეთ ნებისმიერი რამ"}
                </div>
              </div>
              <button onClick={() => setOpen(false)} className="opacity-40 hover:opacity-100 hover:text-[#ff0055] transition-all">
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 min-h-0">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[85%] font-mono text-xs leading-relaxed px-3 py-2 whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-[#ff0055] text-white"
                        : "bg-white/5 text-white/80 border border-white/10"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {typing && (
                <div className="flex justify-start">
                  <div className="bg-white/5 border border-white/10 px-3 py-2 flex gap-1 items-center">
                    {[0, 1, 2].map((i) => (
                      <motion.div
                        key={i}
                        className="w-1.5 h-1.5 bg-[#ff0055] rounded-full"
                        animate={{ y: [0, -4, 0] }}
                        transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                      />
                    ))}
                  </div>
                </div>
              )}
              <div ref={bottomRef} />
            </div>

            {/* Quick replies */}
            <div className="px-3 py-2 flex gap-1.5 flex-wrap border-t border-white/5 flex-shrink-0">
              {QUICK_REPLIES[lang].map((q) => (
                <button
                  key={q}
                  onClick={() => send(q)}
                  className="font-mono text-[9px] px-2 py-1 border border-white/20 hover:border-[#ff0055] hover:text-[#ff0055] transition-all uppercase tracking-wide"
                >
                  {q}
                </button>
              ))}
            </div>

            {/* Input */}
            <div className="border-t border-white/10 flex items-center px-3 py-2 gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => { if (e.key === "Enter") send(); }}
                placeholder={lang === "en" ? "Type a question..." : "დასვით კითხვა..."}
                className="flex-1 bg-transparent outline-none font-mono text-xs placeholder:opacity-30 text-white"
              />
              <button
                onClick={() => send()}
                className="text-[#ff0055] hover:opacity-70 transition-opacity disabled:opacity-20"
                disabled={!input.trim()}
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Toggle button */}
      <motion.button
        onClick={() => setOpen((o) => !o)}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        className="w-14 h-14 bg-[#ff0055] flex items-center justify-center text-white"
        style={{ boxShadow: "3px 3px 0 rgba(255,255,255,0.2)" }}
      >
        <AnimatePresence mode="wait">
          {open
            ? <motion.div key="x" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.15 }}><X className="w-6 h-6" /></motion.div>
            : <motion.div key="chat" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }} transition={{ duration: 0.15 }}><MessageCircle className="w-6 h-6" /></motion.div>
          }
        </AnimatePresence>
      </motion.button>
    </div>
  );
}
