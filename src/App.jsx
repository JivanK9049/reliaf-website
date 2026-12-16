import { useState, useEffect } from "react";
import { FiChevronDown, FiMenu, FiPhone, FiX } from "react-icons/fi";
import { productPricing } from "./data/products";

const heroImage = "/hero-poster-dawn.png";

export default function ReliafAgrotechWebsite() {
const [cart, setCart] = useState([]);
const [selectedVariants, setSelectedVariants] = useState({});
const [name,setName] = useState("");
const [mobile,setMobile] = useState("");
const [village,setVillage] = useState("");
const [requirement,setRequirement] = useState("");
const [paymentMethod, setPaymentMethod] = useState("Pay after confirmation");
const [loading, setLoading] = useState(false);
const [showMobileMenu, setShowMobileMenu] = useState(false);
const [qualityOpen, setQualityOpen] = useState(false);
const [lang,setLang]=useState("en");
const [productSearch, setProductSearch] = useState("");

useEffect(() => {
  document.title =
    "Reliaf Agrotech Pvt Ltd | Bio Fertilizers & Agricultural Solutions";
}, []);

const translations = {

en:{
title:"Reliaf Agrotech Pvt Ltd",
subtitle:"Trusted by Farmers",
desc:"Empowering Farmers with Modern Agricultural Solutions for Better Growth and Higher Productivity.",

explore:"Explore Products",
contact:"Contact Us",
about:"About Us",

order:"Place Order",
name:"Farmer Name",
mobile:"Mobile Number",
village:"Village / City",
product:"Product Name",
message:"Additional Requirement",
submit:"Submit Order"
},

mr:{
title:"रेलियाफ अ‍ॅग्रोटेक प्रायव्हेट लिमिटेड",

subtitle:"शेतकऱ्यांचा विश्वास, गुणवत्तेची हमी",

desc:"आधुनिक कृषी तंत्रज्ञान आणि उच्च दर्जाच्या उत्पादनांद्वारे शेतकऱ्यांच्या उत्पादनवाढीसाठी आम्ही कटिबद्ध आहोत.",

explore:"उत्पादने पहा",

contact:"संपर्क साधा",

about:"आमच्याविषयी",

order:"ऑर्डर करा",

name:"शेतकऱ्याचे नाव",

mobile:"मोबाईल क्रमांक",

village:"गाव / शहर",

product:"उत्पादनाचे नाव",

message:"अतिरिक्त माहिती",

submit:"ऑर्डर सबमिट करा"
},

hi:{
title:"रेलियाफ एग्रोटेक प्राइवेट लिमिटेड",

subtitle:"किसानों का विश्वास, गुणवत्ता की पहचान",

desc:"आधुनिक कृषि तकनीक और उच्च गुणवत्ता वाले उत्पादों के माध्यम से किसानों की उत्पादकता बढ़ाने के लिए हम प्रतिबद्ध हैं।",

explore:"उत्पाद देखें",

contact:"संपर्क करें",

about:"हमारे बारे में",

order:"ऑर्डर करें",

name:"किसान का नाम",

mobile:"मोबाइल नंबर",

village:"गांव / शहर",

product:"उत्पाद का नाम",

message:"अतिरिक्त जानकारी",

submit:"ऑर्डर सबमिट करें"
}

};

const t = translations[lang];

const products=[

{
  title: "RE STICK",
  image: "/re-stick.jpeg",
  desc: "Natural sticker and spreader that helps spray solutions spread evenly, adhere well and absorb effectively on crop leaves."
},
{
  title: "RE NPK CONSO",
  image: "/re-npk-conso.png",
  desc: "A bio-consortium of Azotobacter, PSB and KMB that supports nutrient availability, soil fertility and productive crop growth."
},
{
  title: "Reliaf Banana King",
  image: "/banana king kit.png",
  desc: "A specialised biological kit for banana crops with PSB, KMB, ZMB and mycorrhiza to support roots, nutrient uptake and yield."
},
{
  title: "Reliaf Sugar King",
  image: "/reliaf-sugar-king.jpeg",
  desc: "A sugarcane-focused biological kit with PSB, KMB, Azotobacter and mycorrhiza for vigorous roots, nutrient uptake and crop quality."
},
{
  title: "Reliaf Pomo King",
  image: "/reliaf-pomo-king.jpeg",
  desc: "A specialised biological crop-care kit designed to support healthy growth, nutrient efficiency and productive pomegranate cultivation."
},
{
  title: "Root Faster 98%",
  image: "/Root Faster.webp",
  desc: "Advanced humic-based formulation for stronger roots, improved nutrient availability, healthier plants and higher yields."
},

{
title:"Reliaf P+",
image:"/p-bacteria.webp",
desc:"Improves phosphorus uptake"
},

{
title:"Reliaf K+",
image:"/k-bacteria.webp",
desc:"Improves potash uptake"
},

{
title:"Reliaf N+",
image:"/n-bacatria.webp",
desc:"Nitrogen fixing bacteria"
},
{
title:"Reliaf Z+",
image:"/z-bacteria.webp",
desc:"Improves zinc availability in soil"
},

{
title:"Setting Plus",
image:"/Seting Plus.webp",
desc:"Supports flowering and fruit setting"
},

{
title:"Humi boost",
image:"/Humi boots.webp",
desc:"Enhances root growth and nutrient absorption"
},

{
title:"All In One",
image:"/all-in-one.webp",
desc:"Complete nutrition for crops"
},
{
title:"Corn Special",
image:"/corn-special.webp",
desc:"Special nutrient formula for corn crop growth, strong roots and higher yield."
},

{
title:"Tur Udid Special",
image:"/tur-udid-special.webp",
desc:"Improves flowering, pod formation and productivity in Tur and Udid crops."
},

{
title:"Cotton Special",
image:"/cotton-special.webp",
desc:"Supports boll development, flowering and healthy cotton growth."
},

{
title:"Fast Spreader",
image:"/fast-spreader.webp",
desc:"Improves spray spreading and absorption on crop leaves."
},

{
title:"Soya Special",
image:"/soya-special.webp",
desc:"Balanced nutrition for soybean crop growth and better production."
},
{
title:"RE TRICO",
image:"/retrico.webp",
desc:"Nature's micro power for healthy crops, stronger roots and higher yields."
},

{
title:"RE BASILA",
image:"/rebacila.webp",
desc:"Beneficial Bacillus formulation for soil health, disease protection and better productivity."
},

{
title:"RE PASILA",
image:"/repaecilo.webp",
desc:"Powerful bio-formulation for nematode management, stronger roots and healthy crop growth."
},

{
title:"RE FLOWER",
image:"/reflower.webp",
desc:"Promotes flowering, pollination, fruit setting and higher crop yield."
},

{
title:"RHIZO MAX",
image:"/rhizomax.webp",
desc:"Advanced root promoter for stronger roots, nutrient uptake and vigorous growth."
},

{
title:"RE SUDO",
image:"/resudo.webp",
desc:"Bio-enriched microbial formulation for healthy soil, stronger plants and higher yields."
},

{
title:"GROW MIX FERT",
image:"/growmixfert.webp",
desc:"Complete multi-nutrient formula for balanced nutrition, better growth and maximum productivity."
},

];
const visibleProducts = products.filter((item) => item.title.toLowerCase().includes(productSearch.trim().toLowerCase()));
const productSlug = (title) => ({
  "Reliaf P+": "reliaf-p-plus",
  "Reliaf K+": "reliaf-k-plus",
  "Reliaf N+": "reliaf-n-plus",
  "Reliaf Z+": "reliaf-z-plus",
  "Humi boost": "humi-boost",
}[title] || title.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""));
const getPricing = (item) => productPricing[productSlug(item.title)] || [];
const getSelectedVariant = (item) => getPricing(item)[selectedVariants[productSlug(item.title)] || 0];
const sameCartItem = (product, item) => product.title === item.title && product.variantKey === item.variantKey;
const addToCart = (item) => {
const variant = getSelectedVariant(item);
if (!variant) return;

setCart((prevCart) => {

const existing = prevCart.find((p) => sameCartItem(p, { ...item, variantKey: variant.key }));

if(existing){

return prevCart.map((p)=>

p.title === item.title && p.variantKey === variant.key
? { ...p, qty: p.qty + 1 }
: p

);

}

return [

...prevCart,

{
...item,
...variant,
variantKey: variant.key,
qty: 1
}

];

});

};
const handleSubmit = async (e) => {
  e.preventDefault();
  setLoading(true);

  if (cart.length === 0) {
    alert("Please select at least one product");
    setLoading(false);
    return;
  }

  try {
    // The database SDK is needed only after a visitor submits an order.
    const { supabase } = await import("./supabase");

    const { error } = await supabase
      .from("orders")
      .insert([
        {
          customer_name: name,
          mobile: mobile,
          village: village,

          product_name: cart
            .map(item => `${item.title} - ${item.packing} (${item.qty})`)
            .join(", "),

          quantity: cart.reduce(
            (total, item) => total + item.qty,
            0
          ),

          amount: cart.reduce((total, item) => total + item.price * item.qty, 0),

          requirement: [requirement, `Preferred payment method: ${paymentMethod}`]
            .filter(Boolean)
            .join(" | "),

          payment_status: "Pending"
        }
      ]);

    if (error) {
  console.log(error);
  throw error;
}

    alert(
      "Thank You! Your order has been submitted successfully."
    );

    setName("");
    setMobile("");
    setVillage("");
    setRequirement("");
    setPaymentMethod("Pay after confirmation");
    setCart([]);

  } catch (err) {

  console.error("Supabase Error:", err);

  alert(
    JSON.stringify(err.message || err)
  );

} finally {

    setLoading(false);

  }
};


return(

<div className="reliaf-home min-h-screen bg-green-50">

{/* MODERN STICKY NAVBAR */}

<header className="home-header sticky top-0 z-50 relative overflow-visible border-b border-slate-200/80 bg-white/95 shadow-[0_8px_30px_rgba(15,23,42,0.07)] backdrop-blur-xl">

<div className="hidden border-b border-green-900/20 bg-green-950 text-xs font-medium text-green-50 md:block">
  <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 py-2">
    <span>Trusted agricultural solutions for healthier, more productive farms</span>
    <a href="tel:8793701270" className="inline-flex items-center gap-2 text-green-100 transition hover:text-white">
      <FiPhone aria-hidden="true" /> +91 87937 01270
    </a>
  </div>
</div>

<div className="
max-w-[1440px]
mx-auto
px-4 py-3 sm:px-6 lg:py-4
flex
items-center
justify-between
gap-4
">

{/* LEFT */}
<div className="relative flex min-w-0 items-center gap-3 shrink-0">
<button
  onClick={() => setShowMobileMenu(!showMobileMenu)}
  aria-label={showMobileMenu ? "Close navigation menu" : "Open navigation menu"}
  aria-expanded={showMobileMenu}
  className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-xl text-green-800 transition hover:border-green-300 hover:bg-green-50 xl:hidden"
>
  {showMobileMenu ? <FiX aria-hidden="true" /> : <FiMenu aria-hidden="true" />}
</button>
<img
  src="/logo.webp"
  alt="Reliaf Agrotech logo"
  className="h-12 w-12 rounded-xl object-cover shadow-sm sm:h-14 sm:w-14"
/>

<div className="min-w-0">
<h2 className="whitespace-nowrap text-base font-extrabold tracking-tight text-green-900 sm:text-xl">
  Reliaf Agrotech
</h2>

  <p className="whitespace-nowrap text-[10px] font-semibold uppercase tracking-[0.12em] text-slate-500 sm:text-xs">
    Trusted By Farmers
  </p>
</div>

</div>

{/* CENTER */}

<nav className="
hidden
xl:flex
items-center
gap-1
text-sm
font-semibold
text-slate-600
flex-1
justify-center
">

<a href="#products" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
Products
</a>

<a
  href="/leadership"
  className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800"
>
  Leadership
</a>
<div className="relative group">
  <button className="inline-flex items-center gap-1 rounded-lg px-3 py-2 font-semibold transition hover:bg-green-50 hover:text-green-800">
    Quality <FiChevronDown aria-hidden="true" className="text-sm" />
  </button>

  <div className="absolute left-0 mt-2 w-64 bg-white shadow-lg rounded-lg opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-300 z-50">
    
    <a
      href="/quality/product-quality"
      className="block border-b border-slate-100 px-4 py-3 text-sm hover:bg-green-50"
    >
      Product Quality
    </a>

    <a
      href="/quality/manufacturing"
      className="block border-b border-slate-100 px-4 py-3 text-sm hover:bg-green-50"
    >
      Manufacturing Quality Check
    </a>

    <a
      href="/quality/farmer-results"
      className="block border-b border-slate-100 px-4 py-3 text-sm hover:bg-green-50"
    >
      Farmer Results
    </a>

    <a
      href="/quality/certifications"
      className="block border-b border-slate-100 px-4 py-3 text-sm hover:bg-green-50"
    >
      Quality Certifications
    </a>

    <a
      href="/quality/lab-testing"
      className="block px-4 py-3 text-sm hover:bg-green-50"
    >
      Lab Testing
    </a>
    

  </div>
</div>
<a href="/careers" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Careers
</a>
<a href="/dealership" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Dealership
</a>
<a href="/farmer-demo" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Farmer Demo
</a>
<a href="/crop-help" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Crop Help
</a>

<a href="/employee-tracking/login" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Employee Login
</a>
<a href="/admin/login" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
  Admin Login
</a>

<a href="/contact" className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800">
Contact
</a>
<a
href="/privacy-policy"
  className="rounded-lg px-3 py-2 transition hover:bg-green-50 hover:text-green-800"
>
  Privacy Policy
</a>


</nav>

{/* RIGHT */}

<div className="flex items-center gap-2 sm:gap-3">

<a
href="tel:8793701270"
className="hidden items-center gap-2 rounded-lg bg-green-700 px-4 py-2.5 text-sm font-bold text-white shadow-sm transition hover:bg-green-800 hover:shadow-md md:flex"
>
<FiPhone aria-hidden="true" /> Call Now

</a>

<select
value={lang}
onChange={(e)=>setLang(e.target.value)}
aria-label="Choose language"
className="h-10 rounded-lg border border-slate-200 bg-slate-50 px-2 text-sm font-semibold text-slate-700 outline-none transition focus:border-green-500 focus:ring-2 focus:ring-green-100 sm:px-3"
>

<option value="en">🇺🇸 EN</option>
<option value="mr">🇮🇳 मराठी</option>
<option value="hi">🇮🇳 हिन्दी</option>

</select>

</div>

</div>

{showMobileMenu && (
  <div className="absolute left-0 right-0 top-full z-[60] border-t border-green-100 bg-white shadow-lg xl:hidden">

<a
  href="#products"
  onClick={() => setShowMobileMenu(false)}
  className="block p-4 border-b"
>
  Products
</a>

    <a
        href="/leadership"
        onClick={() => setShowMobileMenu(false)}
        className="block p-4 border-b"
      >
        Leadership
    </a>
<div className="border-b">
  <button
    onClick={() => setQualityOpen(!qualityOpen)}
    className="w-full flex justify-between items-center py-4 text-green-600 font-semibold"
  >
    Quality
    <span>{qualityOpen ? "▲" : "▼"}</span>
  </button>

  {qualityOpen && (
    <div className="pl-4 pb-3 bg-gray-50">

      <a
        href="/quality/product-quality"
        className="block py-2 text-gray-700"
      >
        Product Quality
      </a>

      <a
        href="/quality/manufacturing"
        className="block py-2 text-gray-700"
      >
        Manufacturing Process
      </a>

      <a
        href="/quality/farmer-results"
        className="block py-2 text-gray-700"
      >
        Farmer Results
      </a>

      <a
        href="/quality/certifications"
        className="block py-2 text-gray-700"
      >
        Quality Certifications
      </a>

      <a
        href="/quality/lab-testing"
        className="block py-2 text-gray-700"
      >
        Lab Testing
      </a>


    </div>
  )}
</div>
    <a
      href="/careers"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Careers
    </a>

    <a
      href="/contact"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Contact
    </a>
    <a
      href="/dealership"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Dealership
    </a>
    <a
      href="/farmer-demo"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Farmer Demo
    </a>
    <a href="/crop-help" onClick={() => setShowMobileMenu(false)} className="block p-4 border-b">Crop Help</a>
    <a
      href="/employee-tracking/login"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Employee Login
    </a>
    <a href="/admin/login" onClick={() => setShowMobileMenu(false)} className="block p-4 border-b">Admin Login</a>
    <a
      href="/privacy-policy"
      onClick={() => setShowMobileMenu(false)}
      className="block p-4 border-b"
    >
      Privacy Policy
    </a>

  </div>
)}
</header>

{/* HERO */}

<section
  className="
  home-hero relative
  min-h-[min(780px,calc(100svh-96px))]
  flex
  items-center
  overflow-hidden
  text-white
  px-5 py-14 md:px-8 md:py-20
  "
>

<img
  src={heroImage}
  alt=""
  aria-hidden="true"
  fetchPriority="high"
  decoding="async"
  className="absolute inset-0 h-full w-full object-cover"
/>
<div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(5,31,20,.88)_0%,rgba(5,38,24,.68)_48%,rgba(5,38,24,.12)_100%)]"></div>
<div className="absolute inset-0 bg-gradient-to-t from-green-950/45 via-transparent to-green-950/15"></div>

<div className="relative z-10 mx-auto w-full max-w-7xl">



{/* HERO CONTENT */}

<div className="hero-content-card max-w-3xl text-left mt-2 md:mt-6">

{/* LEFT SIDE */}

<div>

<p className="mb-4 inline-flex items-center gap-2 rounded-full border border-lime-200/40 bg-green-950/35 px-4 py-2 text-xs font-bold uppercase tracking-[.2em] text-lime-200 backdrop-blur-sm"><span className="h-2 w-2 rounded-full bg-lime-300"></span> Science for every growing season</p>
<h1
  className="
  text-4xl
  md:text-6xl
  font-extrabold
  leading-tight
  text-left
  text-white
  drop-shadow-[0_4px_20px_rgba(0,0,0,0.8)]
  "
>
  Healthy soil.

  <span className="block text-lime-200">Stronger harvests.</span>
</h1>

<p
  className="
  text-base
  md:text-xl
  mt-6
  leading-relaxed
  text-left
  text-white
  max-w-2xl
  drop-shadow-lg
  "
>

{t.desc}

</p>

<div className="flex flex-col sm:flex-row gap-3 mt-8">

  <a
    href="#products"
    className="
    hero-primary-cta bg-lime-300
    text-green-950
    px-7 py-4 rounded-xl
    font-bold
    shadow-xl
    hover:bg-lime-200
    hover:shadow-2xl
    transition
    text-center
    "
  >
    {t.explore}
  </a>

  <a
    href="/contact"
    className="
    border border-white/70
    px-7 py-4 rounded-xl
    font-bold
    hover:bg-white
    hover:text-green-700
    transition
    text-center
    "
  >
    {t.contact}
  </a>

  <a
    href="/leadership"
    className="
    bg-white/10 text-white border border-white/20
    px-7 py-4 rounded-xl backdrop-blur
    font-bold
    hover:scale-105
    transition
    text-center
    "
  >
    Meet Our Leadership Team
  </a>

</div>

<div className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold text-green-50">
  <span>✓ Research-led solutions</span>
  <span>✓ Quality assured</span>
  <span>✓ Built for Indian farms</span>
</div>
</div> 
{/* RIGHT SIDE IMAGE */}



</div>

</div>

</section>

<section className="trust-strip border-b border-green-100 bg-white px-5 py-6 md:px-8">
  <div className="mx-auto grid max-w-7xl gap-5 sm:grid-cols-3 sm:gap-8">
    <div className="flex items-center gap-4"><span className="trust-icon">01</span><div><p className="font-bold text-slate-900">Science-backed agriculture</p><p className="text-sm text-slate-500">Biological and crop nutrition solutions</p></div></div>
    <div className="flex items-center gap-4"><span className="trust-icon">02</span><div><p className="font-bold text-slate-900">Quality at every step</p><p className="text-sm text-slate-500">Manufacturing and lab testing standards</p></div></div>
    <div className="flex items-center gap-4"><span className="trust-icon">03</span><div><p className="font-bold text-slate-900">Support for the grower</p><p className="text-sm text-slate-500">Practical guidance for Indian farms</p></div></div>
  </div>
</section>

<section className="about-showcase px-5 py-16 sm:px-8 sm:py-24">
  <div className="mx-auto grid max-w-7xl items-center gap-10 lg:grid-cols-[1fr_1fr] lg:gap-16">
    <div className="about-photo-wrap"><img src="/research-quality.webp" alt="Agricultural research and product quality at Reliaf Agrotech" loading="lazy" /><div className="about-photo-note"><span className="text-xs font-bold uppercase tracking-[.18em] text-green-700">Our promise</span><p className="mt-1 text-lg font-bold text-slate-900">Better inputs. Stronger farms.</p></div></div>
    <div className="max-w-xl">
      <p className="section-eyebrow">ROOTED IN AGRICULTURE</p>
      <h2 className="mt-4 text-3xl font-black leading-tight text-slate-900 sm:text-4xl">Practical science for a more productive tomorrow.</h2>
      <p className="mt-5 text-base leading-8 text-slate-600">Reliaf Agrotech develops biological and crop nutrition solutions that help farmers care for their soil, support healthy crop growth and make informed choices through the season.</p>
      <div className="mt-7 grid gap-4 sm:grid-cols-2">
        <a href="/quality/lab-testing" className="about-link"><span className="about-link-mark">✳</span><span><b>Research & testing</b><small>Explore our quality process</small></span></a>
        <a href="/quality/farmer-results" className="about-link"><span className="about-link-mark">↗</span><span><b>Farmer experiences</b><small>See results from the field</small></span></a>
      </div>
      <a href="/leadership" className="mt-8 inline-flex items-center gap-2 font-bold text-green-800 transition hover:gap-3">Get to know Reliaf <span aria-hidden="true">→</span></a>
    </div>
  </div>
</section>

{/* PRODUCTS */}

<section id="products" className="product-showcase px-4 py-14 sm:px-6 sm:py-20 bg-white">

<div className="mx-auto mb-10 max-w-3xl text-center" data-aos="fade-up">
  <p className="font-bold tracking-[0.2em] text-green-700">RELIAF SOLUTIONS</p>
  <h2 className="mt-3 text-3xl font-black text-slate-800 md:text-5xl">Products made for healthier crops</h2>
  <p className="mt-4 text-lg leading-8 text-slate-600">Browse crop nutrition and biological solutions. Compare pack sizes and prices, then add products to your enquiry.</p>
  <label className="catalog-search mx-auto mt-6 flex max-w-xl items-center gap-3 rounded-2xl border border-slate-200 bg-white px-4 py-3 text-left shadow-sm">
    <span className="text-lg text-green-700" aria-hidden="true">⌕</span>
    <span className="sr-only">Search products</span>
    <input value={productSearch} onChange={(event) => setProductSearch(event.target.value)} placeholder="Search products by name" className="min-w-0 flex-1 border-0 bg-transparent text-sm text-slate-800 outline-none placeholder:text-slate-400" />
    {productSearch && <button type="button" onClick={() => setProductSearch("")} className="text-sm font-semibold text-green-800">Clear</button>}
  </label>
  <p className="mt-3 text-sm text-slate-500">Showing {visibleProducts.length} of {products.length} products</p>
</div>

{visibleProducts.length ? <div className="mx-auto grid max-w-7xl grid-cols-1 items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3">

{visibleProducts.map((item,index)=>(

<div
key={index}
data-aos="fade-up"
data-aos-delay={(index % 4) * 75}
className="
product-card
group
flex
flex-col
bg-white
rounded-3xl
overflow-hidden
shadow-lg
hover:shadow-2xl
hover:-translate-y-2
transition-all
duration-500
"
>

{/* PRODUCT IMAGE */}

<div className="
bg-gradient-to-b
from-green-50
to-white
p-1
flex
justify-center
items-center
  h-[185px] sm:h-[205px]
  px-4 py-2
overflow-hidden
">

<img
  src={item.image}
  loading="lazy"
  decoding="async"
  alt={item.title}
  className="
  h-full
  w-full
  object-contain
  rounded-xl
  product-image
  scale-[1.025]
  transition-transform
  duration-500
  group-hover:scale-[1.055]
  "
/>

</div>

{/* PRODUCT CONTENT */}

<div className="flex flex-1 flex-col p-4 sm:p-5">

<h3 className="
text-lg
sm:text-xl
font-bold
text-green-800
text-center
leading-tight
">
<a href={`/products/${productSlug(item.title)}`} className="transition hover:text-green-600">{item.title}</a>
</h3>

<p className="
product-description
text-sm
text-gray-600
text-center
mt-2
leading-6
">
{item.desc}
</p>

{getPricing(item).length > 0 && (() => {
  const pricing = getPricing(item);
  const selectedVariant = getSelectedVariant(item);
  return <div className="mt-3 rounded-xl border border-green-100 bg-green-50 p-2.5 text-sm">
    <label className="block font-semibold text-green-800">
      Pack size
      <select
        value={selectedVariants[productSlug(item.title)] || 0}
        onChange={(event) => setSelectedVariants((current) => ({ ...current, [productSlug(item.title)]: Number(event.target.value) }))}
        className="mt-2 w-full rounded-lg border border-green-200 bg-white px-3 py-2 text-slate-700 outline-none focus:border-green-500"
      >
        {pricing.map((variant, variantIndex) => <option key={variant.key} value={variantIndex}>{variant.packing}</option>)}
      </select>
    </label>
    <div className="mt-3 flex flex-wrap items-baseline justify-between gap-2">
      <span className={selectedVariant.mrp > selectedVariant.price ? "text-slate-500 line-through" : "text-slate-500"}>MRP Rs. {selectedVariant.mrp}</span>
      <span className="font-black text-green-700">Price: Rs. {selectedVariant.price}</span>
    </div>
  </div>;
})()}

{/* BUTTONS */}

<div className="flex gap-2 sm:gap-3 mt-3">

{cart.find((p)=>p.title===item.title && p.variantKey === getSelectedVariant(item)?.key) ? (

<div className="
flex
items-center
justify-between
flex-1
bg-green-600
text-white
rounded-xl
overflow-hidden
shadow-lg
">

<button
onClick={() =>

setCart((prev)=>

prev
.map((p)=>

p.title===item.title && p.variantKey === getSelectedVariant(item)?.key
? {...p, qty:p.qty-1}
: p

)
.filter((p)=>p.qty > 0)

)

}
className="
px-5
min-h-12
text-xl
font-bold
"
>

-

</button>

<span className="
font-bold
text-lg
px-3
">

{
cart.find((p)=>p.title===item.title && p.variantKey === getSelectedVariant(item)?.key)?.qty
}

</span>

<button
onClick={() =>

setCart((prev)=>

prev.map((p)=>

p.title===item.title && p.variantKey === getSelectedVariant(item)?.key
? {...p, qty:p.qty+1}
: p

)

)

}
className="
px-5
min-h-12
text-2xl
font-bold
"
>

+

</button>

</div>

) : (

<button
onClick={() => addToCart(item)}
className="
flex-1
bg-green-700
text-white
font-bold
min-h-12
py-3
rounded-xl
button-lift
"
>

🛒 Add To Cart

</button>

)}

<a
href="https://wa.me/918793701270"
target="_blank"
rel="noreferrer"
className="
min-w-[96px]
px-4
border-2
border-green-700
text-green-700
text-center
min-h-12
py-3
rounded-xl
font-semibold
hover:bg-green-700
hover:text-white
transition-all
duration-300
"
>

Inquiry

</a>

</div>

</div>

</div>

))}
</div> : <div className="rounded-2xl border border-dashed border-green-200 bg-white px-6 py-12 text-center text-slate-600">No products match “{productSearch}”. Try another product name.</div>}

</section>



{/* CONTACT */}

<section id="contact" className="hidden" aria-hidden="true">

<div className="
max-w-7xl
mx-auto
grid
grid-cols-1
lg:grid-cols-2
gap-5
items-start
">

<div className="
contact-panel
bg-white
p-5
sm:p-8
rounded-3xl
shadow-xl
w-full
h-full
flex
flex-col
">

<h2 className="
text-3xl
font-bold
text-green-700
mb-10
text-center
">
📍 Office Addresses
</h2>

<div className="space-y-4">

{/* Pune Office */}

<div className="
bg-green-50/80
rounded-2xl
p-5
text-left
">

<h3 className="
text-2xl
font-bold
text-gray-800
mb-4
">
Pune Office
</h3>

<p className="
text-gray-700
leading-7
text-base
sm:text-lg
break-words
">

Mantra City 360, Flat No A803
<br/>

Survey No 389/1A
<br/>

Village Talegaon Dabhade
<br/>

Tal Maval Dist Pune
<br/>

410506

</p>

<a href="https://www.google.com/maps/search/?api=1&query=Mantra+City+360+Talegaon+Dabhade+Pune+410506" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-green-700 px-4 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white">Open in Maps</a>

</div>

{/* Solapur Office */}

<div className="
bg-green-50/80
rounded-2xl
p-5
text-left
">

<h3 className="
text-xl
font-bold
text-gray-800
mb-4
">
Solapur Office
</h3>

<p className="
text-gray-700
leading-7
text-base
sm:text-lg
break-words
">

At Post Lahu
<br/>

Tal Madha Dist Solapur
<br/>

413208

</p>

<a href="https://www.google.com/maps/search/?api=1&query=At+Post+Lahu+Madha+Solapur+413208" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-green-700 px-4 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white">Open in Maps</a>

</div>

{/* Akulgaon Office */}

<div className="
bg-green-50/80
rounded-2xl
p-5
text-left
">

<h3 className="
text-xl
font-bold
text-gray-800
mb-4
">
Akulgaon Office
</h3>

<p className="
text-gray-700
leading-7
text-base
sm:text-lg
break-words
">

House No 384
<br/>

Near Mandir Akulgaon
<br/>

Tal Madha Dist Solapur
<br/>

413208

</p>

<a href="https://www.google.com/maps/search/?api=1&query=Akulgaon+Madha+Solapur+413208" target="_blank" rel="noreferrer" className="mt-4 inline-flex min-h-11 items-center rounded-lg border border-green-700 px-4 text-sm font-bold text-green-700 transition hover:bg-green-700 hover:text-white">Open in Maps</a>

</div>

</div>

</div>

{/* CONTACT SECTION */}

<div className="
flex
flex-col
gap-6
">

{/* CONTACT CARD */}

<div className="
contact-panel
bg-white
p-5
sm:p-8
rounded-3xl
shadow-xl
w-full
">

<h2 className="
text-3xl
font-bold
text-green-700
mb-8
text-center
">
📞 Contact
</h2>

<div className="space-y-6">

<div className="text-left">

<p className="
text-sm
font-semibold
text-gray-500
uppercase
tracking-wide
mb-2
">
Mobile Number
</p>

<div className="grid gap-2 text-base font-semibold text-gray-800 sm:text-lg">
  <a className="min-h-11 rounded-lg bg-green-50 px-4 py-3 transition hover:bg-green-100" href="tel:+918793701270">Call +91 8793701270</a>
  <a className="min-h-11 rounded-lg bg-green-50 px-4 py-3 transition hover:bg-green-100" href="tel:+917774893247">Call +91 7774893247</a>
  <a className="min-h-11 rounded-lg bg-green-50 px-4 py-3 transition hover:bg-green-100" href="tel:+919075330820">Call +91 9075330820</a>
</div>

</div>

<div className="text-left">

<p className="
text-sm
font-semibold
text-gray-500
uppercase
tracking-wide
mb-2
">
Email Address
</p>

<a
href="mailto:reliafagrotech@gmail.com"
className="inline-flex min-h-11 items-center break-all rounded-lg bg-green-50 px-4 py-3 text-base font-semibold text-gray-800 transition hover:bg-green-100"
>
reliafagrotech@gmail.com
</a>

</div>

</div>

</div>

{/* WHATSAPP CARD */}

<div className="
contact-panel
bg-white
 p-5
rounded-3xl
shadow-xl
">

<a
href="https://wa.me/918793701270"
target="_blank"
rel="noreferrer"
className="
bg-green-600
text-white
min-h-12
py-4
rounded-2xl
font-bold
text-center
w-full
block
hover:bg-green-700
transition
shadow-lg
"
>

💬 WhatsApp Support

</a>

</div>
<div className="
contact-panel
bg-white
p-5
rounded-3xl
shadow-xl
">

<div className="
text-center
text-sm
font-semibold
text-gray-500
uppercase
tracking-wide
mb-5
">

Follow Us

</div>

<div className="
mt-6
border-t
border-gray-200
pt-6
"></div>

<div className="
flex
justify-center
gap-4
flex-wrap
">

<a
href="https://instagram.com/reliaf_agro_tech"
target="_blank"
rel="noreferrer"
className="
bg-gradient-to-r
from-pink-500
to-purple-500
text-white
px-5
py-3
rounded-xl
font-semibold
shadow-md
hover:scale-105
hover:shadow-2xl
transition
"
>
📸 Instagram
</a>

<a
href="https://www.youtube.com/@ReliafAgroTechPvtLtd"
target="_blank"
rel="noreferrer"
className="
bg-red-600
text-white
px-5
py-3
rounded-xl
font-semibold
shadow-md
hover:scale-105
hover:shadow-2xl
transition
"
>
▶️ YouTube
</a>


</div>

</div>

</div>
</div>

{/* CART SECTION */}

{cart.length > 0 && (

<section className="py-10 px-6 bg-white">

<div className="max-w-5xl mx-auto">

<h2 className="
text-3xl
font-bold
text-green-700
mb-6
text-center
">

🛒 Selected Products

</h2>

<div className="space-y-4">

{cart.map((item,index)=>(

<div
key={index}
className="
flex
flex-col
md:flex-row
justify-between
md:items-center
gap-4
bg-green-50
p-5
rounded-2xl
shadow
"
>

<div>

<h3 className="font-bold text-lg">
{item.title}
</h3>

<p className="text-gray-600">
Pack: {item.packing} | Quantity: {item.qty}
</p>
<p className="text-sm text-green-700">
MRP Rs. {item.mrp} | Price: Rs. {item.price} each
</p>

</div>

<div className="
flex
items-center
gap-2
flex-wrap
">

<button
onClick={() =>

setCart((prev)=>

prev.map((p)=>

p.title===item.title && p.variantKey === item.variantKey
? {...p, qty:p.qty+1}
: p

)

)

}
className="
bg-green-700
text-white
px-4
py-2
rounded-lg
"
>
+
</button>

<button
onClick={() =>

setCart((prev)=>

prev
.map((p)=>

p.title===item.title && p.variantKey === item.variantKey
? {...p, qty:p.qty-1}
: p

)
.filter((p)=>p.qty > 0)

)

}
className="
bg-yellow-500
text-white
px-4
py-2
rounded-lg
"
>
-
</button>

<button
onClick={() =>
setCart((prev)=>
prev.filter((_,i)=>i!==index)
)
}
className="
bg-red-500
text-white
px-4
py-2
rounded-lg
"
>
Remove
</button>

</div>

</div>

))}

</div>

<div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-green-100 pt-5 text-lg font-bold text-green-800">
  <span>Order total</span>
  <span>Rs. {cart.reduce((total, item) => total + item.price * item.qty, 0)}</span>
</div>

</div>

</section>

)}
</section>

{/* ORDER FORM */}

<section
id="order"
className="bg-green-50 px-4 py-14 sm:px-6 sm:py-20"
>

<div className="max-w-5xl mx-auto">

<div className="text-center mb-10">

<h2 className="text-3xl md:text-5xl font-bold text-green-700">

🛒 {t.order}

</h2>

<p className="text-gray-600 mt-4">

{lang==="en" &&
"Fill details to place order"}

{lang==="mr" &&
"ऑर्डर करण्यासाठी माहिती भरा"}

{lang==="hi" &&
"ऑर्डर करने के लिए जानकारी भरें"}

</p>

</div>



<div className="order-panel bg-white p-5 sm:p-10 rounded-3xl shadow-xl">

<form
onSubmit={handleSubmit}
className="grid grid-cols-1 gap-4 md:grid-cols-2 md:gap-6"
>

<input
type="text"
required
minLength={3}
value={name}
onChange={(e)=>setName(e.target.value)}
placeholder={t.name}
aria-label={t.name}
className="border p-4 rounded-xl"
/>


<input
type="tel"
required
pattern="[0-9]{10}"
maxLength={10}
value={mobile}
onChange={(e)=>
  setMobile(
    e.target.value.replace(/\D/g,"")
  )
}
placeholder={t.mobile}
aria-label={t.mobile}
className="border p-4 rounded-xl"
/>


<input
type="text"
required
value={village}
onChange={(e)=>setVillage(e.target.value)}
placeholder={t.village}
aria-label={t.village}
className="border p-4 rounded-xl"
/>


<div className="
border
p-4
rounded-xl
bg-green-50
">



<p className="font-semibold text-green-700 mb-2">
Selected Products
</p>

{cart.length===0 ? (

<p className="text-gray-500">
No product selected
</p>

):(

cart.map((item,index)=>(

<p key={index}>
{item.title} ({item.packing}) × {item.qty} - Rs. {item.price * item.qty}
</p>

))

)}

</div>


<fieldset className="payment-methods md:col-span-2">
  <legend className="font-semibold text-slate-800">Preferred payment method</legend>
  <p className="mt-1 text-sm text-slate-600">Our team will confirm the order total and payment details before collecting payment.</p>
  <div className="mt-4 grid gap-3 sm:grid-cols-3">
    {["UPI payment", "Bank transfer", "Pay after confirmation"].map((method) => (
      <label key={method} className={`payment-option ${paymentMethod === method ? "payment-option-active" : ""}`}>
        <input
          type="radio"
          name="payment-method"
          value={method}
          checked={paymentMethod === method}
          onChange={(event) => setPaymentMethod(event.target.value)}
          className="sr-only"
        />
        <span className="payment-option-title">{method}</span>
        <span className="payment-option-copy">
          {method === "UPI payment" ? "Pay using any UPI app" : method === "Bank transfer" ? "Receive account details from us" : "We will contact you first"}
        </span>
      </label>
    ))}
  </div>
</fieldset>



<textarea
value={requirement}
onChange={(e)=>setRequirement(e.target.value)}
placeholder={t.message}
aria-label={t.message}
rows="5"
className="border p-4 rounded-xl md:col-span-2"
/>


<button
type="submit"
disabled={loading}
className={`
bg-gradient-to-r
from-green-600
to-green-800
text-white
py-4
rounded-xl
md:col-span-2
font-bold
text-lg
transition
${loading ? "opacity-50 cursor-not-allowed" : "hover:scale-105"}
`}
>

{loading ? "Submitting..." : t.submit}

</button>

</form>

</div>

</div>

</section>
{/* MOBILE STICKY BUTTONS */}
{cart.length > 0 && (
  <div className="fixed bottom-20 left-4 right-4 z-50 flex items-center justify-between gap-3 rounded-2xl border border-green-200 bg-white/95 px-4 py-3 shadow-2xl backdrop-blur md:bottom-5 md:left-auto md:right-5 md:min-w-[360px]">
    <div className="min-w-0">
      <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">Your cart</p>
      <p className="truncate font-bold text-green-800">
        {cart.reduce((total, item) => total + item.qty, 0)} item(s) · Rs. {cart.reduce((total, item) => total + item.price * item.qty, 0)}
      </p>
    </div>
    <a
      href="#order"
      className="shrink-0 rounded-xl bg-green-700 px-4 py-3 text-sm font-bold text-white transition hover:bg-green-800"
    >
      Review Order
    </a>
  </div>
)}
<div className="fixed bottom-0 left-0 w-full bg-white shadow-2xl p-3 flex justify-around md:hidden z-50">

<a
href="tel:8793701270"
className="bg-green-600 text-white px-4 py-3 rounded-xl text-sm font-bold"
>
📞 Call
</a>

<a
href="https://wa.me/918793701270"
target="_blank"
rel="noreferrer"
className="bg-green-500 text-white px-4 py-3 rounded-xl text-sm font-bold"
>
💬 WhatsApp
</a>

<a
href="#products"
className="bg-black text-white px-4 py-3 rounded-xl text-sm font-bold"
>
🛒 Products
</a>

</div>

<footer className="bg-gray-900 text-white py-8 text-center">

<div className="max-w-5xl mx-auto px-4">

<p className="font-bold text-lg">
Reliaf Agrotech Pvt Ltd
</p>

<div className="mt-4 text-sm text-gray-300 space-y-1">

<p>GSTIN: 27AAOCR6086N1ZE</p>

<p>Bio-Fertilizer License: LCFWD2025120498</p>

<p>Bio-Stimulant License: LCBWD1220250148</p>

<p>CIN: U20210PN2025PTC241544</p>

</div>

<a href="/admin/login" className="mt-5 inline-block text-sm font-semibold text-green-300 underline-offset-4 hover:underline">Admin Login</a>

<p className="mt-6 text-gray-400">
© {new Date().getFullYear()} Reliaf Agrotech Pvt Ltd. All Rights Reserved.
</p>

</div>

</footer>

</div>

);

}
