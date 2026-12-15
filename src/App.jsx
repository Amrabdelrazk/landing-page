import { useState } from "react";

const features = [
  { title: "تصميم متجاوب", desc: "يظهر بشكل مثالي على الجوال والحاسوب.", icon: "📱" },
  { title: "سرعة عالية", desc: "أداء ممتاز وتجربة مستخدم سلسة.", icon: "⚡" },
  { title: "SEO جاهز", desc: "بنية صديقة لمحركات البحث.", icon: "🔍" },
  { title: "دعم مستمر", desc: "متابعة بعد التسليم لمدة شهر.", icon: "🛠️" },
];

export default function App() {
  const [form, setForm] = useState({ name: "", phone: "", message: "" });
  const [sent, setSent] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    // هنا يمكنك ربط Formspree أو EmailJS
    console.log(form);
    setSent(true);
  };

  return (
    <div dir="rtl" className="font-sans text-gray-800">
      {/* Navbar */}
      <header className="fixed top-0 w-full bg-white/80 backdrop-blur border-b z-50">
        <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">
          <span className="text-xl font-bold text-indigo-600">موقعك</span>
          <nav className="hidden md:flex gap-6 text-sm">
            <a href="#features" className="hover:text-indigo-600">المميزات</a>
            <a href="#pricing" className="hover:text-indigo-600">الأسعار</a>
            <a href="#contact" className="hover:text-indigo-600">تواصل</a>
          </nav>
          <a href="#contact" className="bg-indigo-600 text-white px-4 py-2 rounded-lg text-sm hover:bg-indigo-700">
            اطلب الآن
          </a>
        </div>
      </header>

      {/* Hero */}
      <section className="pt-28 pb-20 bg-gradient-to-b from-indigo-50 to-white text-center px-4">
        <h1 className="text-4xl md:text-5xl font-extrabold leading-tight">
          نبني لك <span className="text-indigo-600">موقعاً إلكترونياً</span> يبيع عنك
        </h1>
        <p className="mt-4 text-gray-600 max-w-xl mx-auto">
          صفحات هبوط ومتاجر إلكترونية سريعة، متجاوبة، وجاهزة للتحويل — بتسليم خلال 7 أيام.
        </p>
        <div className="mt-8 flex justify-center gap-4">
          <a href="#contact" className="bg-indigo-600 text-white px-6 py-3 rounded-lg hover:bg-indigo-700">
            احصل على عرض سعر
          </a>
          <a href="#features" className="border px-6 py-3 rounded-lg hover:bg-gray-50">
            اعرف المزيد
          </a>
        </div>
      </section>

      {/* Features */}
      <section id="features" className="py-20 max-w-6xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-12">لماذا نحن؟</h2>
        <div className="grid md:grid-cols-4 gap-6">
          {features.map((f) => (
            <div key={f.title} className="p-6 border rounded-xl hover:shadow-lg transition">
              <div className="text-3xl">{f.icon}</div>
              <h3 className="mt-3 font-bold">{f.title}</h3>
              <p className="mt-2 text-sm text-gray-600">{f.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Pricing */}
      <section id="pricing" className="py-20 bg-gray-50 px-4">
        <h2 className="text-3xl font-bold text-center mb-12">الأسعار</h2>
        <div className="max-w-4xl mx-auto grid md:grid-cols-3 gap-6">
          {[
            { name: "صفحة هبوط", price: "1500", items: ["صفحة واحدة", "متجاوبة", "نموذج تواصل", "تسليم 3 أيام"] },
            { name: "موقع تعريفي", price: "3500", items: ["حتى 5 صفحات", "SEO أساسي", "لوحة تحكم بسيطة", "تسليم 7 أيام"], featured: true },
            { name: "متجر إلكتروني", price: "7000", items: ["منتجات وسلة", "دفع إلكتروني", "لوحة إدارة", "تسليم 14 يوم"] },
          ].map((p) => (
            <div key={p.name} className={`p-6 rounded-xl border bg-white ${p.featured ? "border-indigo-600 shadow-lg" : ""}`}>
              {p.featured && <span className="text-xs bg-indigo-600 text-white px-2 py-1 rounded">الأكثر طلباً</span>}
              <h3 className="mt-2 text-xl font-bold">{p.name}</h3>
              <p className="mt-2 text-3xl font-extrabold">{p.price} <span className="text-sm font-normal">جنيه</span></p>
              <ul className="mt-4 space-y-2 text-sm text-gray-600">
                {p.items.map((i) => <li key={i}>✓ {i}</li>)}
              </ul>
              <a href="#contact" className="mt-6 block text-center bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700">
                اطلب
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="py-20 max-w-xl mx-auto px-4">
        <h2 className="text-3xl font-bold text-center mb-8">تواصل معنا</h2>
        {sent ? (
          <div className="p-6 bg-green-50 border border-green-200 rounded-xl text-center">
            ✅ تم الإرسال! سنتواصل معك قريباً.
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4">
            <input
              required
              placeholder="الاسم"
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <input
              required
              placeholder="رقم الهاتف"
              value={form.phone}
              onChange={(e) => setForm({ ...form, phone: e.target.value })}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <textarea
              required
              placeholder="تفاصيل مشروعك"
              rows={4}
              value={form.message}
              onChange={(e) => setForm({ ...form, message: e.target.value })}
              className="w-full border rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-indigo-500"
            />
            <button type="submit" className="w-full bg-indigo-600 text-white py-3 rounded-lg hover:bg-indigo-700">
              أرسل الطلب
            </button>
          </form>
        )}
      </section>

      {/* Footer */}
      <footer className="py-8 text-center text-sm text-gray-500 border-t">
        © {new Date().getFullYear()} موقعك — جميع الحقوق محفوظة
      </footer>
    </div>
  );
}