import { useState, useEffect } from "react";

const FORMSPREE_ID = "YOUR_FORM_ID";
const WHATSAPP = "201000000000";

const content = {
  ar: {
    dir: "rtl",
    brand: "أمر ديف",
    nav: { features: "المميزات", portfolio: "أعمالي", process: "كيف أعمل", pricing: "الأسعار", contact: "تواصل" },
    cta: "اطلب الآن",
    badge: "متاح للعمل الآن",
    hero: {
      title1: "نبني لك",
      highlight: "موقعاً إلكترونياً",
      title2: "يبيع عنك",
      desc: "صفحات هبوط ومتاجر إلكترونية سريعة، متجاوبة، وجاهزة للتحويل — بتسليم خلال 7 أيام.",
      btn1: "احصل على عرض سعر",
      btn2: "شوف أعمالي",
    },
    mockup: { url: "your-store.com", title: "متجرك الإلكتروني" },
    tech: ["React", "Tailwind", "Vite", "JavaScript", "SEO", "UI/UX", "Responsive"],
    stats: [
      { value: "+20", label: "مشروع تم تسليمه" },
      { value: "7", label: "أيام متوسط التسليم" },
      { value: "100%", label: "رضا العملاء" },
      { value: "24/7", label: "دعم فني" },
    ],
    featuresTitle: "لماذا نحن؟",
    features: [
      { title: "تصميم متجاوب", desc: "يظهر بشكل مثالي على الجوال والحاسوب." },
      { title: "سرعة عالية", desc: "أداء ممتاز وتجربة مستخدم سلسة." },
      { title: "SEO جاهز", desc: "بنية صديقة لمحركات البحث." },
      { title: "دعم مستمر", desc: "متابعة بعد التسليم لمدة شهر." },
    ],
    portfolioTitle: "أعمال سابقة",
    projects: [
      { title: "صفحة هبوط لمطعم", desc: "تصميم متجاوب مع نموذج حجز طاولات." },
      { title: "متجر إلكتروني صغير", desc: "عرض منتجات + سلة تسوق + دفع عند الاستلام." },
      { title: "لوحة تحكم إدارية", desc: "إدارة طلبات وعملاء مع إحصائيات بسيطة." },
    ],
    processTitle: "كيف أعمل؟",
    steps: [
      { num: "1", title: "تواصل", desc: "تبعتلي تفاصيل مشروعك عبر النموذج أو الواتساب." },
      { num: "2", title: "عرض", desc: "أرد عليك بعرض سعر ومدة تسليم واضحة." },
      { num: "3", title: "تنفيذ", desc: "أبدأ الشغل وأبعتلك تحديثات دورية." },
      { num: "4", title: "تسليم", desc: "أسلمك الموقع جاهز + دعم لمدة شهر." },
    ],
    testimonialsTitle: "آراء العملاء",
    testimonials: [
      { name: "أحمد محمد", role: "صاحب مطعم", text: "الموقع طلع أحسن من اللي كنت متوقعه، والطلبات زادت فعلاً." },
      { name: "سارة علي", role: "صاحبة متجر ملابس", text: "التسليم كان في الوقت المحدد، والدعم بعد التسليم ممتاز." },
    ],
    pricingTitle: "الأسعار",
    featured: "الأكثر طلباً",
    currency: "جنيه",
    pricing: [
      { name: "صفحة هبوط", price: "1500", items: ["صفحة واحدة", "متجاوبة", "نموذج تواصل", "تسليم 3 أيام"] },
      { name: "موقع تعريفي", price: "3500", items: ["حتى 5 صفحات", "SEO أساسي", "لوحة تحكم بسيطة", "تسليم 7 أيام"], featured: true },
      { name: "متجر إلكتروني", price: "7000", items: ["منتجات وسلة", "دفع إلكتروني", "لوحة إدارة", "تسليم 14 يوم"] },
    ],
    orderBtn: "اطلب",
    ctaBanner: { title: "جاهز تبدأ مشروعك؟", desc: "تواصل معي الآن واحصل على استشارة مجانية.", btn: "تواصل عبر واتساب" },
    contactTitle: "تواصل معنا",
    form: { name: "الاسم", phone: "رقم الهاتف", message: "تفاصيل مشروعك", submit: "أرسل الطلب", sending: "جاري الإرسال...", success: "✅ تم الإرسال! سنتواصل معك قريباً.", error: "حدث خطأ، حاول مرة أخرى أو تواصل عبر الواتساب." },
    footer: "جميع الحقوق محفوظة",
  },
  en: {
    dir: "ltr",
    brand: "AmrDev",
    nav: { features: "Features", portfolio: "Portfolio", process: "Process", pricing: "Pricing", contact: "Contact" },
    cta: "Order Now",
    badge: "Available for work",
    hero: {
      title1: "We build you a",
      highlight: "website",
      title2: "that sells for you",
      desc: "Fast, responsive, conversion-ready landing pages & e-commerce stores — delivered in 7 days.",
      btn1: "Get a Quote",
      btn2: "See My Work",
    },
    mockup: { url: "your-store.com", title: "Your Online Store" },
    tech: ["React", "Tailwind", "Vite", "JavaScript", "SEO", "UI/UX", "Responsive"],
    stats: [
      { value: "20+", label: "Projects Delivered" },
      { value: "7", label: "Days Avg. Delivery" },
      { value: "100%", label: "Client Satisfaction" },
      { value: "24/7", label: "Support" },
    ],
    featuresTitle: "Why Us?",
    features: [
      { title: "Responsive Design", desc: "Looks perfect on mobile and desktop." },
      { title: "Blazing Fast", desc: "Great performance and smooth UX." },
      { title: "SEO Ready", desc: "Search-engine-friendly structure." },
      { title: "Ongoing Support", desc: "One month of follow-up after delivery." },
    ],
    portfolioTitle: "Previous Work",
    projects: [
      { title: "Restaurant Landing Page", desc: "Responsive design with table booking form." },
      { title: "Small E-commerce Store", desc: "Product listing + cart + cash on delivery." },
      { title: "Admin Dashboard", desc: "Manage orders & clients with simple analytics." },
    ],
    processTitle: "How I Work",
    steps: [
      { num: "1", title: "Contact", desc: "Send me your project details via the form or WhatsApp." },
      { num: "2", title: "Quote", desc: "I reply with a clear price and delivery time." },
      { num: "3", title: "Build", desc: "I start working and send you regular updates." },
      { num: "4", title: "Deliver", desc: "I hand over the ready site + one month support." },
    ],
    testimonialsTitle: "Testimonials",
    testimonials: [
      { name: "Ahmed Mohamed", role: "Restaurant Owner", text: "The site turned out better than expected, and orders actually increased." },
      { name: "Sara Ali", role: "Clothing Store Owner", text: "Delivered on time, and post-delivery support is excellent." },
    ],
    pricingTitle: "Pricing",
    featured: "Most Popular",
    currency: "EGP",
    pricing: [
      { name: "Landing Page", price: "1500", items: ["One page", "Responsive", "Contact form", "3-day delivery"] },
      { name: "Business Website", price: "3500", items: ["Up to 5 pages", "Basic SEO", "Simple dashboard", "7-day delivery"], featured: true },
      { name: "E-commerce Store", price: "7000", items: ["Products & cart", "Online payment", "Admin panel", "14-day delivery"] },
    ],
    orderBtn: "Order",
    ctaBanner: { title: "Ready to start your project?", desc: "Contact me now and get a free consultation.", btn: "Chat on WhatsApp" },
    contactTitle: "Contact Me",
    form: { name: "Name", phone: "Phone", message: "Project details", submit: "Send Request", sending: "Sending...", success: "✅ Sent! I'll contact you soon.", error: "Something went wrong, try again or contact via WhatsApp." },
    footer: "All rights reserved",
  },
};

const featureIcons = [
  <svg key="1" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="14" rx="2" /><path d="M8 21h8M12 18v3" /></svg>,
  <svg key="2" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M13 2L4 14h7l-1 8 9-12h-7l1-8z" /></svg>,
  <svg key="3" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><circle cx="11" cy="11" r="7" /><path d="M21 21l-4.3-4.3" /></svg>,
  <svg key="4" className="w-7 h-7" fill="none" stroke="currentColor" strokeWidth="1.8" viewBox="0 0 24 24"><path d="M14.7 6.3a4 4 0 00-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 005.4-5.4l-2.5 2.5-2-2 2.5-2.5z" /></svg>,
];

export default function App() {
  const [lang, setLang] = useState("ar");
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const t = content[lang];

  useEffect(() => {
    const els = document.querySelectorAll("[data-animate]");
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.style.opacity = "1";
            e.target.style.transform = "translateY(0)";
            io.unobserve(e.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = "all 0.7s ease";
      io.observe(el);
    });
    return () => io.disconnect();
  }, [lang]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    try {
      const res = await fetch(`https://formspree.io/f/${FORMSPREE_ID}`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });
      if (!res.ok) throw new Error("fail");
      setSent(true);
    } catch {
      setError(t.form.error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div dir={t.dir} className="font-sans bg-[#07070f] text-gray-200 min-h-screen selection:bg-indigo-500/40">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-[#07070f]/80 backdrop-blur-xl border-b border-white/10 z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <span className="text-xl font-bold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
            {t.brand}
          </span>
          <nav className="hidden md:flex gap-6 text-sm text-gray-300">
            <a href="#features" className="hover:text-white transition">{t.nav.features}</a>
            <a href="#portfolio" className="hover:text-white transition">{t.nav.portfolio}</a>
            <a href="#process" className="hover:text-white transition">{t.nav.process}</a>
            <a href="#pricing" className="hover:text-white transition">{t.nav.pricing}</a>
            <a href="#contact" className="hover:text-white transition">{t.nav.contact}</a>
          </nav>
          <div className="flex items-center gap-3">
            <button
              onClick={() => setLang(lang === "ar" ? "en" : "ar")}
              className="text-xs border border-white/20 px-3 py-1.5 rounded-lg hover:bg-white/10 transition"
            >
              {lang === "ar" ? "EN" : "عربي"}
            </button>
            <a href="#contact" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-4 py-2 rounded-lg text-sm hover:opacity-90 transition">
              {t.cta}
            </a>
          </div>
        </div>
      </header>

      {/* Hero */}
      <section className="relative pt-32 pb-20 overflow-hidden">
        <div className="absolute inset-0 pointer-events-none">
          <div className="absolute -top-20 right-1/4 w-96 h-96 bg-indigo-600/30 rounded-full blur-[120px]" />
          <div className="absolute top-40 left-1/4 w-96 h-96 bg-purple-600/25 rounded-full blur-[120px]" />
          <div
            className="absolute inset-0 opacity-[0.07]"
            style={{
              backgroundImage: "linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
            }}
          />
        </div>

        <div className="relative max-w-6xl mx-auto px-4 grid lg:grid-cols-2 gap-12 items-center">
          <div data-animate>
            <span className="inline-flex items-center gap-2 text-xs bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-gray-300">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse-dot" />
              {t.badge}
            </span>
            <h1 className="mt-5 text-4xl md:text-6xl font-extrabold leading-[1.15]">
              {t.hero.title1}{" "}
              <span className="bg-gradient-to-r from-indigo-400 via-purple-400 to-pink-400 bg-clip-text text-transparent">
                {t.hero.highlight}
              </span>{" "}
              {t.hero.title2}
            </h1>
            <p className="mt-5 text-gray-400 max-w-xl text-lg">{t.hero.desc}</p>
            <div className="mt-8 flex flex-wrap gap-4">
              <a href="#contact" className="bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-7 py-3 rounded-xl font-semibold shadow-lg shadow-indigo-900/50 hover:opacity-90 transition">
                {t.hero.btn1}
              </a>
              <a href="#portfolio" className="border border-white/15 px-7 py-3 rounded-xl font-semibold hover:bg-white/5 transition">
                {t.hero.btn2}
              </a>
            </div>
          </div>

          {/* Mockup */}
          <div data-animate className="relative">
            <div className="rounded-2xl border border-white/10 bg-[#0d0d1a] shadow-2xl shadow-indigo-950/60 overflow-hidden">
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/10 bg-white/[0.03]">
                <span className="w-3 h-3 rounded-full bg-red-500/80" />
                <span className="w-3 h-3 rounded-full bg-yellow-500/80" />
                <span className="w-3 h-3 rounded-full bg-green-500/80" />
                <div className="flex-1 mx-3 bg-white/5 rounded-md px-3 py-1 text-xs text-gray-400" dir="ltr">
                  {t.mockup.url}
                </div>
              </div>
              <div className="p-6">
                <div className="h-3 w-24 bg-indigo-500/40 rounded mb-4" />
                <div className="h-6 w-3/4 bg-white/10 rounded mb-3" />
                <div className="h-3 w-1/2 bg-white/5 rounded mb-6" />
                <div className="grid grid-cols-3 gap-3">
                  {[0, 1, 2].map((i) => (
                    <div key={i} className="h-24 rounded-xl bg-gradient-to-br from-indigo-500/20 to-purple-500/10 border border-white/5" />
                  ))}
                </div>
                <div className="mt-6 h-9 w-32 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-lg" />
              </div>
            </div>
            <div className="absolute -inset-1 -z-10 bg-gradient-to-r from-indigo-600/30 to-purple-600/30 blur-2xl rounded-3xl" />
          </div>
        </div>
      </section>

      {/* Tech marquee */}
      <section className="border-y border-white/10 py-6 overflow-hidden">
        <div className="flex gap-12 animate-marquee whitespace-nowrap w-max">
          {[...t.tech, ...t.tech].map((tech, i) => (
            <span key={i} className="text-gray-500 font-semibold tracking-wide">{tech}</span>
          ))}
        </div>
      </section>

      {/* Stats */}
      <section className="py-12 px-4">
        <div className="max-w-5xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {t.stats.map((s) => (
            <div key={s.label} data-animate>
              <div className="text-3xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">{s.value}</div>
              <div className="text-sm text-gray-500 mt-1">{s.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-animate>{t.featuresTitle}</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {t.features.map((f, i) => (
            <div key={f.title} data-animate className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] hover:bg-white/[0.06] hover:-translate-y-1 transition">
              <div className="text-indigo-400">{featureIcons[i]}</div>
              <h3 className="mt-4 font-bold text-white">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Portfolio */}
      <section id="portfolio" className="py-20 bg-white/[0.02] border-y border-white/10 px-4">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-animate>{t.portfolioTitle}</h2>
          <div className="grid md:grid-cols-3 gap-6">
            {t.projects.map((p) => (
              <div key={p.title} data-animate className="group rounded-2xl overflow-hidden border border-white/10 bg-[#0d0d1a] hover:border-indigo-500/40 transition">
                <div className="h-48 bg-gradient-to-br from-indigo-600/30 to-purple-600/20 flex items-center justify-center group-hover:scale-105 transition duration-500">
                  <span className="text-4xl opacity-60">🖥️</span>
                </div>
                <div className="p-5">
                  <h3 className="font-bold text-white">{p.title}</h3>
                  <p className="mt-1 text-sm text-gray-400">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section id="process" className="py-20 max-w-4xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-animate>{t.processTitle}</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {t.steps.map((s) => (
            <div key={s.num} data-animate className="p-6 rounded-2xl border border-white/10 bg-white/[0.03] text-center hover:border-indigo-500/40 transition">
              <div className="w-12 h-12 mx-auto rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-white text-lg">
                {s.num}
              </div>
              <h3 className="mt-4 font-bold text-white">{s.title}</h3>
              <p className="mt-2 text-sm text-gray-400">{s.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-white/[0.02] border-y border-white/10 px-4">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-animate>{t.testimonialsTitle}</h2>
          <div className="grid md:grid-cols-2 gap-6">
            {t.testimonials.map((tm) => (
              <div key={tm.name} data-animate className="p-6 rounded-2xl border border-white/10 bg-white/[0.03]">
                <div className="text-yellow-400 text-lg">★★★★★</div>
                <p className="mt-3 text-gray-300">"{tm.text}"</p>
                <div className="mt-4 flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-r from-indigo-600 to-purple-600 flex items-center justify-center font-bold text-white">
                    {tm.name.charAt(0)}
                  </div>
                  <div>
                    <p className="font-bold text-sm text-white">{tm.name}</p>
                    <p className="text-xs text-gray-500">{tm.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 max-w-5xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-12" data-animate>{t.pricingTitle}</h2>
        <div className="grid md:grid-cols-3 gap-6">
          {t.pricing.map((p) => (
            <div key={p.name} data-animate className={`p-6 rounded-2xl border bg-white/[0.03] transition hover:-translate-y-1 ${p.featured ? "border-indigo-500 shadow-2xl shadow-indigo-950/60 scale-[1.02]" : "border-white/10"}`}>
              {p.featured && <span className="inline-block mb-2 text-xs bg-gradient-to-r from-indigo-600 to-purple-600 text-white px-3 py-1 rounded-full">{t.featured}</span>}
              <h3 className="text-xl font-bold text-white">{p.name}</h3>
              <p className="mt-2 text-4xl font-extrabold bg-gradient-to-r from-indigo-400 to-purple-400 bg-clip-text text-transparent">
                {p.price} <span className="text-sm font-normal text-gray-500">{t.currency}</span>
              </p>
              <ul className="mt-5 space-y-2 text-sm text-gray-400">
                {p.items.map((i) => <li key={i}>✓ {i}</li>)}
              </ul>
              <a href="#contact" className="mt-6 block text-center bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 transition">
                {t.orderBtn}
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-16 bg-gradient-to-r from-indigo-600 to-purple-700 text-center px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-white" data-animate>{t.ctaBanner.title}</h2>
        <p className="mt-3 text-indigo-100" data-animate>{t.ctaBanner.desc}</p>
        <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer" className="mt-6 inline-block bg-white text-indigo-700 px-8 py-3 rounded-xl font-bold hover:bg-indigo-50 transition">
          {t.ctaBanner.btn}
        </a>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 max-w-xl mx-auto px-4">
        <h2 className="text-3xl md:text-4xl font-bold text-center mb-8" data-animate>{t.contactTitle}</h2>
        {sent ? (
          <div className="p-6 bg-green-500/10 border border-green-500/30 rounded-2xl text-center text-green-400">
            {t.form.success}
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4" data-animate>
            <input required placeholder={t.form.name} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <input required placeholder={t.form.phone} value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            <textarea required placeholder={t.form.message} rows={4} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-indigo-500" />
            {error && <p className="text-red-400 text-sm">{error}</p>}
            <button type="submit" disabled={loading}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold hover:opacity-90 disabled:opacity-60 transition">
              {loading ? t.form.sending : t.form.submit}
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t border-white/10">
        © {new Date().getFullYear()} {t.brand} — {t.footer}
      </footer>

      {/* Floating WhatsApp */}
      <a href={`https://wa.me/${WHATSAPP}`} target="_blank" rel="noreferrer"
        className="fixed bottom-6 left-6 bg-green-500 text-white w-14 h-14 rounded-full flex items-center justify-center shadow-xl hover:bg-green-600 transition z-50"
        aria-label="WhatsApp">
        <svg viewBox="0 0 24 24" fill="currentColor" className="w-7 h-7">
          <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
        </svg>
      </a>
    </div>
  );
}