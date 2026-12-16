import { useEffect, useState, type FormEvent } from "react"
import { ArrowDown, ArrowLeft, Check, Menu, PackageCheck, X } from "lucide-react"
import { MotionReveal, MotionItem } from "@/components/MotionReveal"

type Product = { id: string; name: string; category: string; price: number; description: string; image: string; colors: string[] }

const products: Product[] = [
  { id: "layan", name: "محفظة ليان", category: "المحافظ", price: 189, description: "جيوب منظمة بحجم مريح", image: "/assets/product-layan-wallet.webp", colors: ["أسود", "جملي", "عنابي"] },
  { id: "nada", name: "محفظة ندى", category: "المحافظ", price: 219, description: "طيّة أنيقة للمناسبات", image: "/assets/product-nada-wallet.webp", colors: ["أسود", "عاجي", "بني"] },
  { id: "salma", name: "حقيبة سلمى", category: "الحقائب", price: 349, description: "رفيقة المشاوير اليومية", image: "/assets/product-salma-bag.webp", colors: ["أسود", "جملي", "زيتي"] },
  { id: "reem", name: "حقيبة ريم", category: "الحقائب", price: 399, description: "تصميم مدمج للسهرة", image: "/assets/product-reem-bag.webp", colors: ["أسود", "ذهبي داكن", "عنابي"] },
  { id: "mira", name: "سوار ميرا", category: "التفاصيل الصغيرة", price: 129, description: "لمسة رقيقة للمعصم", image: "/assets/product-mira-bracelet.webp", colors: ["ذهبي", "فضي", "روز غولد"] },
  { id: "lana", name: "مشبك لانا", category: "التفاصيل الصغيرة", price: 89, description: "تثبيت أنيق للشعر", image: "/assets/product-lana-hair-clip.webp", colors: ["أسود", "ذهبي", "صدفي"] },
]
const collections = [
  { title: "المحافظ", text: "أناقة عملية لكل يوم", image: "/assets/collection-wallets.webp", target: "products" },
  { title: "الحقائب", text: "مساحة لما يهمك", image: "/assets/collection-bags.webp", target: "products" },
  { title: "التفاصيل الصغيرة", text: "اللمسة التي تكمّل الإطلالة", image: "/assets/collection-small-details.webp", target: "products" },
]

function EditorialAccessoriesHero() {
  return <section className="relative px-4 pt-24 sm:px-7 sm:pt-28 lg:px-10 lg:pt-32">
    <div className="hero-frame relative mx-auto flex min-h-[76svh] max-w-[1480px] items-end overflow-hidden rounded-[1.4rem] sm:min-h-[82svh] sm:rounded-[2rem]">
      <img src="/assets/accessories-hero.webp" alt="اختيارات Aurateck من الإكسسوارات النسائية" className="absolute inset-0 h-full w-full object-cover object-center" />
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-black/10" />
      <div className="relative z-10 max-w-3xl px-6 pb-10 pt-28 text-white sm:px-12 sm:pb-16 lg:px-20 lg:pb-20">
        <p className="mb-5 text-xs tracking-[.28em] text-[#d8b18a]">AURATECK · MOROCCO</p>
        <h1 className="max-w-3xl text-5xl font-medium leading-[1.12] tracking-[-.04em] sm:text-7xl lg:text-[6.6rem]">Aurateck للإكسسوارات<br /><span className="text-[#e4c6a7]">تفاصيل صغيرة، حضور لا يُنسى.</span></h1>
        <p className="mt-6 max-w-lg text-base leading-8 text-white/80 sm:text-lg">محافظ وحقائب وقطع مختارة لترافق إطلالتك كل يوم.</p>
        <a href="#products" className="mt-8 inline-flex min-h-12 items-center gap-4 border-b border-[#d8b18a] pb-2 text-sm font-medium transition-colors hover:text-[#e4c6a7]">اكتشفي المجموعة <ArrowLeft size={17} /></a>
      </div>
      <div className="absolute bottom-7 end-7 hidden items-center gap-3 text-xs tracking-widest text-white/75 md:flex"><span className="h-px w-12 bg-white/60" /> EDITION 01</div>
    </div>
  </section>
}

function CompactCollectionsMenu() {
  const [open, setOpen] = useState(false)
  const links = [["المجموعة", "#collections"], ["المنتجات", "#products"], ["قصتنا", "#story"], ["اطلبي الآن", "#order"]]
  return <section id="collections" className="scroll-mt-24 px-5 pb-16 pt-10 sm:px-8 lg:pb-24">
    <nav className="sticky top-3 z-40 mx-auto mb-16 flex max-w-6xl items-center justify-between rounded-full border border-white/10 bg-[#11100f]/90 px-5 py-3 shadow-lg backdrop-blur-xl sm:px-8" aria-label="القائمة الرئيسية">
      <a href="#top" className="font-display text-lg tracking-[.12em]">AURATECK<span className="ms-2 text-xs text-[#c49a73]">إكسسوارات نسائية</span></a>
      <button type="button" onClick={() => setOpen(!open)} className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 transition-colors hover:border-[#c49a73] md:hidden" aria-label={open ? "إغلاق القائمة" : "فتح القائمة"}>{open ? <X size={18} /> : <Menu size={18} />}</button>
      <div className={`${open ? "absolute inset-x-3 top-16 flex flex-col rounded-2xl border border-white/10 bg-[#11100f] p-4 shadow-xl" : "hidden"} gap-5 text-sm text-white/75 md:static md:flex md:flex-row md:items-center md:bg-transparent md:p-0 md:shadow-none`}>
        {links.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)} className="transition-colors hover:text-[#d8b18a]">{label}</a>)}
      </div>
    </nav>
    <div className="mx-auto max-w-6xl">
      <MotionReveal><div className="mb-9 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="section-kicker">اختاري ما يشبهك</p><h2 className="section-title mt-3">ثلاث طرق لتكملي حكايتك.</h2></div><p className="max-w-sm text-sm leading-7 text-white/55">قطع يومية بتفاصيل مقصودة، تختارينها على مهل وتنسّقينها بطريقتك.</p></div></MotionReveal>
      <div className="grid gap-4 md:grid-cols-3">{collections.map((item, index) => <MotionReveal key={item.title} delay={index * 0.08}><a href={`#${item.target}`} className={`collection-tile group relative block overflow-hidden rounded-2xl ${index === 1 ? "md:mt-10" : index === 2 ? "md:mt-20" : ""}`}><img src={item.image} alt={item.title} className="h-64 w-full object-cover transition-transform duration-700 group-hover:scale-[1.04] sm:h-72" /><div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent" /><div className="absolute inset-x-5 bottom-5"><span className="text-xs text-[#e0bb97]">0{index + 1} / COLLECTION</span><h3 className="mt-2 text-2xl font-medium text-white">{item.title}</h3><p className="mt-1 text-sm text-white/70">{item.text}</p></div></a></MotionReveal>)}</div>
    </div>
  </section>
}

function CuratedProductEdit({ onChoose }: { onChoose: (p: Product) => void }) {
  return <section id="products" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-36"><div className="mx-auto max-w-6xl"><MotionReveal><div className="mb-12 flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="section-kicker">مختارة بعناية · 06 قطع</p><h2 className="section-title mt-3">إضافة صغيرة، فرق كبير.</h2></div><p className="max-w-xs text-sm leading-7 text-white/55">كل قطعة لها طابعها؛ اختاري لونك ثم أكملي طلبك بخطوات بسيطة.</p></div></MotionReveal>
      <div className="grid grid-cols-2 gap-x-4 gap-y-12 sm:gap-x-7 lg:grid-cols-3 lg:gap-y-16">{products.map((p, i) => <MotionReveal key={p.id} delay={(i % 3) * 0.06}><article className={`product-row group ${i % 3 === 1 ? "lg:mt-9" : ""}`}><a href="#order" onClick={() => onChoose(p)} className="product-image relative block overflow-hidden rounded-xl bg-[#181615]"><img src={p.image} alt={p.name} className="aspect-[.84] w-full object-cover transition-transform duration-700 group-hover:scale-[1.035]" /><span className="absolute bottom-3 start-3 rounded-full border border-white/25 bg-black/35 px-3 py-1 text-[10px] tracking-wide text-white backdrop-blur">{p.category}</span></a><div className="flex items-start justify-between gap-2 pt-4"><div><h3 className="text-lg font-medium sm:text-xl">{p.name}</h3><p className="mt-1 text-xs leading-6 text-white/55 sm:text-sm">{p.description}</p></div><span className="shrink-0 text-sm text-[#dfb995]">{p.price} درهم</span></div><button type="button" onClick={() => onChoose(p)} className="mt-4 inline-flex items-center gap-2 border-b border-white/20 pb-1 text-xs transition-colors hover:border-[#d8b18a] hover:text-[#e4c6a7]">اطلبيها الآن <ArrowLeft size={14} /></button></article></MotionReveal>)}</div>
    </div></section>
}

function LumaBrandStory() {
  return <section id="story" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-36"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[1.08fr_.92fr] md:gap-20"><MotionReveal><div className="relative"><img src="/assets/brand-curation.webp" alt="اختيار قطع لوما بعناية" className="aspect-[1.12] w-full rounded-2xl object-cover" /><span className="absolute -bottom-5 end-5 border border-[#c49a73]/45 bg-[#171513] px-5 py-3 text-xs tracking-wide text-[#dfb995]">اختيارات تحمل بصمتك</span></div></MotionReveal><MotionReveal delay={0.12}><div className="md:pt-12"><p className="section-kicker">عن Aurateck</p><h2 className="section-title mt-4">الجمال في ما<br />يُرافقك كل يوم.</h2><p className="mt-7 max-w-md text-base leading-8 text-white/65">في لوما، نختار الإكسسوارات التي تجمع بين جمال التفاصيل وسهولة الاستخدام. قطع تحبين حملها، وتهدينها بثقة.</p><div className="mt-10 grid grid-cols-3 border-y border-white/10 py-5 text-xs leading-6 text-white/60"><span>اختيارات مدروسة</span><span className="border-s border-white/10 px-3">تفاصيل عملية</span><span className="border-s border-white/10 px-3">جاهزة للإهداء</span></div></div></MotionReveal></div></section>
}

function GiftReadyDetails() {
  const details = ["خامات مختارة بعناية", "قطع سهلة التنسيق", "تغليف أنيق يصلح للإهداء"]
  return <section className="px-5 py-24 sm:px-8 md:py-36"><div className="mx-auto grid max-w-6xl items-center gap-10 md:grid-cols-[.85fr_1.15fr] md:gap-20"><MotionReveal><div className="md:order-2"><img src="/assets/gift-ready-packaging.webp" alt="تغليف أنيق لإكسسوارات Aurateck" className="aspect-[1.2] w-full rounded-2xl object-cover" /></div></MotionReveal><MotionReveal delay={0.1}><div className="md:order-1"><p className="section-kicker">هدية من القلب</p><h2 className="section-title mt-4">تفاصيل تستحق الاقتراب.</h2><ul className="mt-8 divide-y divide-white/10">{details.map((detail, i) => <li key={detail} className="flex items-center gap-5 py-5"><span className="text-xs text-[#c49a73]">0{i + 1}</span><span className="text-base">{detail}</span><Check size={16} className="ms-auto text-[#c49a73]" /></li>)}</ul><p className="mt-5 text-sm leading-7 text-white/55">تُعرض الألوان المتاحة مع كل منتج، لتختاري ما يلائم ذوقك.</p></div></MotionReveal></div></section>
}

function SimpleOrderRequest({ selected, onSelect }: { selected: Product; onSelect: (p: Product) => void }) {
  const [color, setColor] = useState(selected.colors[0])
  const [quantity, setQuantity] = useState("1")
  const [notice, setNotice] = useState("")
  useEffect(() => { setColor(selected.colors[0]) }, [selected])
  const submit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    if (!form.reportValidity()) return
    setNotice("اكتمل التحقق المحلي من الحقول. لم يُرسل الطلب ولم يُحفظ؛ هذه نسخة تصميمية فقط.")
  }
  return <section id="order" className="scroll-mt-20 px-5 py-24 sm:px-8 md:py-36"><div className="mx-auto max-w-6xl"><MotionReveal><div className="mb-10"><p className="section-kicker">خطوة أخيرة</p><h2 className="section-title mt-3">قطعتك، على ذوقك.</h2><p className="mt-4 text-sm text-white/55">أكملي التفاصيل أدناه — يمكنك تغيير اختيارك في أي وقت.</p></div></MotionReveal><div className="grid overflow-hidden rounded-2xl border border-white/10 bg-[#121110] md:grid-cols-[.78fr_1.22fr]"><MotionReveal><aside className="relative min-h-[360px] overflow-hidden p-7 sm:p-10"><img src={selected.image} alt={selected.name} className="absolute inset-0 h-full w-full object-cover opacity-55 transition-opacity" /><div className="absolute inset-0 bg-gradient-to-t from-[#11100f] via-[#11100f]/40 to-black/10" /><div className="relative flex h-full min-h-[300px] flex-col justify-end"><span className="text-xs text-[#dfb995]">اختيارك الحالي</span><h3 className="mt-2 text-3xl">{selected.name}</h3><p className="mt-2 text-sm text-white/65">{selected.price} درهم · {selected.description}</p><label className="mt-7 text-xs text-white/65">اختاري منتجاً آخر</label><select aria-label="اختاري منتجاً" value={selected.id} onChange={e => { const next = products.find(p => p.id === e.target.value); if (next) onSelect(next) }} className="mt-2 w-full max-w-xs rounded-lg border border-white/20 bg-[#171513] px-3 py-3 text-sm text-white outline-none focus:border-[#c49a73]">{products.map(p => <option key={p.id} value={p.id}>{p.name} — {p.price} درهم</option>)}</select><div className="mt-5 flex items-center gap-2 text-xs text-white/60"><PackageCheck size={15} className="text-[#c49a73]" /> تغليف أنيق يصلح للإهداء</div></div></aside></MotionReveal><MotionReveal delay={0.08}><form onSubmit={submit} className="grid content-start gap-4 p-6 sm:grid-cols-2 sm:p-10" dir="rtl">
      <label className="field-label">الاسم الكامل<input required minLength={2} autoComplete="name" placeholder="اكتبي اسمك الكامل" className="field-input" /></label>
      <label className="field-label">رقم الهاتف<input required inputMode="tel" autoComplete="tel" pattern="[0-9+٠-٩ ]{8,16}" placeholder="06 00 00 00 00" className="field-input" /></label>
      <label className="field-label">المدينة<input required autoComplete="address-level2" placeholder="مثال: الدار البيضاء" className="field-input" /></label>
      <label className="field-label">العنوان<input required autoComplete="street-address" placeholder="الحي والشارع ورقم المنزل" className="field-input" /></label>
      <label className="field-label">اللون<select value={color} onChange={e => setColor(e.target.value)} className="field-input">{selected.colors.map(c => <option key={c}>{c}</option>)}</select></label>
      <label className="field-label">الكمية<input type="number" min="1" max="10" required value={quantity} onChange={e => setQuantity(e.target.value)} className="field-input" /></label>
      <label className="field-label sm:col-span-2">ملاحظات اختيارية<textarea rows={3} placeholder="أي تفصيل تودين إضافته؟" className="field-input resize-y" /></label>
      <div className="sm:col-span-2"><button type="submit" className="inline-flex min-h-12 w-full items-center justify-center gap-3 rounded-lg bg-[#c49a73] px-6 text-sm font-medium text-[#17120f] transition-colors hover:bg-[#dfb995] sm:w-auto">تأكيد الطلب <ArrowLeft size={16} /></button>{notice && <p role="status" className="mt-4 max-w-lg text-sm leading-6 text-[#dfb995]">{notice}</p>}<p className="mt-4 text-xs leading-6 text-white/40">في نسخة التصميم، نتحقق من الحقول محلياً فقط؛ لا يُرسل الطلب ولا يُحفظ.</p></div>
    </form></MotionReveal></div></div></section>
}

function CustomerVoices() {
  const voices = [["أحببت تفاصيل المحفظة وتنسيقها السهل مع إطلالاتي اليومية.", "أمينة"], ["التغليف أنيق، والحقيبة تبدو جميلة كهدية.", "سارة"]]
  return <section className="px-5 py-24 sm:px-8 md:py-36"><div className="mx-auto max-w-6xl"><MotionReveal><div className="mb-10 flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between"><div><p className="section-kicker">أصوات قريبة</p><h2 className="section-title mt-3">آراء عميلاتنا.</h2></div><p className="text-xs text-white/45">شهادات تجريبية — تُستبدل بمراجعات حقيقية بعد الإطلاق.</p></div></MotionReveal><div className="grid gap-8 md:grid-cols-2">{voices.map(([quote, name], i) => <MotionReveal key={name} delay={i * 0.08}><blockquote className="border-t border-white/15 py-7"><span className="text-xs tracking-[.2em] text-[#c49a73]">0{i + 1} / عينة</span><p className="mt-6 max-w-xl text-2xl leading-[1.8] text-white/85">«{quote}»</p><footer className="mt-6 text-xs text-white/50">— {name} · شهادة تجريبية</footer></blockquote></MotionReveal>)}</div></div></section>
}

function DeliveryAndContactFooter() {
  return <footer id="contact" className="border-t border-white/10 px-5 pb-8 pt-14 sm:px-8"><div className="mx-auto max-w-6xl"><div className="flex flex-col gap-6 border-b border-white/10 pb-10 sm:flex-row sm:items-center sm:justify-between"><div><p className="section-kicker">التوصيل داخل المغرب</p><p className="mt-3 max-w-xl text-sm leading-7 text-white/65">تُؤكَّد تكلفة التوصيل ومدته عند تأكيد الطلب، بحسب المدينة.</p></div><a href="#order" className="inline-flex items-center gap-3 text-sm transition-colors hover:text-[#dfb995]">طريقة الطلب <ArrowDown size={15} /></a></div><div className="flex flex-col gap-7 py-8 md:flex-row md:items-center md:justify-between"><div><span className="font-display text-xl tracking-[.14em]">AURATECK</span><p className="mt-2 text-xs text-white/45">تفاصيل صغيرة، حضور لا يُنسى.</p></div><div className="flex flex-wrap gap-x-6 gap-y-3 text-xs text-white/55"><a href="#products" className="transition-colors hover:text-white">المنتجات</a><a href="#order" className="transition-colors hover:text-white">طريقة الطلب</a><a href="tel:[رقم الهاتف]" className="transition-colors hover:text-white">[رقم الهاتف]</a><a href="mailto:[البريد الإلكتروني]" className="transition-colors hover:text-white">[البريد الإلكتروني]</a><a href="#contact" className="transition-colors hover:text-white">سياسة الخصوصية</a></div></div><div className="border-t border-white/10 pt-5 text-[10px] text-white/35">© 2026 Aurateck · معلومات التواصل أمثلة قابلة للاستبدال</div></div></footer>
}

export default function Index() {
  const [selected, setSelected] = useState<Product>(products[0])
  const [scrolled, setScrolled] = useState(false)
  useEffect(() => { const onScroll = () => setScrolled(window.scrollY > 36); window.addEventListener("scroll", onScroll, { passive: true }); return () => window.removeEventListener("scroll", onScroll) }, [])
  const choose = (p: Product) => { setSelected(p); document.getElementById("order")?.scrollIntoView({ behavior: "smooth" }) }
  return <main id="top" className="min-h-screen overflow-hidden bg-background text-foreground" dir="rtl"><header className={`fixed inset-x-0 top-0 z-50 transition-all duration-500 ${scrolled ? "border-b border-white/10 bg-[#10100f]/90 py-2 backdrop-blur-xl" : "bg-transparent py-4"}`}><div className="mx-auto flex max-w-[1480px] items-center justify-between px-7 sm:px-12"><a href="#top" className="font-display text-xl tracking-[.16em]">AURATECK<span className="ms-2 text-xs tracking-normal text-[#d8b18a]">إكسسوارات</span></a><a href="#order" className="inline-flex items-center gap-2 border-b border-[#c49a73]/80 pb-1 text-xs transition-colors hover:text-[#dfb995]">اطلبي قطعتك <ArrowLeft size={14} /></a></div></header><EditorialAccessoriesHero /><CompactCollectionsMenu /><CuratedProductEdit onChoose={choose} /><LumaBrandStory /><GiftReadyDetails /><SimpleOrderRequest selected={selected} onSelect={setSelected} /><CustomerVoices /><DeliveryAndContactFooter /></main>
}
