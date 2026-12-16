import { useState } from "react";
import { Helmet } from "react-helmet-async";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";

const copy = {
  en: { title: "Get expert help for your crop", intro: "Share a clear photo and our agriculture team will review it and get back to you.", name: "Your name", mobile: "Mobile number", village: "Village", crop: "Crop", problem: "What are you noticing?", photo: "Crop photo", photoHelp: "Take a photo in good light. JPG, PNG or WebP, up to 8 MB.", submit: "Send for expert review", sending: "Sending…", success: "Your crop question has been sent. Our team will contact you soon.", privacy: "We use your details only to respond to this crop question.", required: "Please add a crop photo up to 8 MB.", back: "Back to home", examples: "Show the whole plant and a close-up of the affected part if possible." },
  mr: { title: "तुमच्या पिकासाठी तज्ज्ञांचा सल्ला घ्या", intro: "पिकाचा स्पष्ट फोटो पाठवा. आमचे कृषी तज्ज्ञ तपासून तुम्हाला संपर्क करतील.", name: "तुमचे नाव", mobile: "मोबाईल क्रमांक", village: "गाव", crop: "पीक", problem: "पिकात काय समस्या दिसत आहे?", photo: "पिकाचा फोटो", photoHelp: "चांगल्या प्रकाशात फोटो घ्या. JPG, PNG किंवा WebP, कमाल ८ MB.", submit: "तज्ज्ञांकडे पाठवा", sending: "पाठवत आहे…", success: "तुमचा प्रश्न पाठवला आहे. आमची टीम लवकरच संपर्क करेल.", privacy: "तुमची माहिती या पीक समस्येच्या उत्तरासाठीच वापरली जाईल.", required: "कृपया ८ MB पर्यंतचा पिकाचा फोटो जोडा.", back: "मुख्यपृष्ठावर परत जा", examples: "शक्य असल्यास संपूर्ण झाड आणि बाधित भागाचा जवळून फोटो घ्या." },
  hi: { title: "अपनी फसल के लिए विशेषज्ञ सलाह पाएँ", intro: "फसल की साफ़ तस्वीर भेजें। हमारी कृषि टीम जाँच करके आपसे संपर्क करेगी।", name: "आपका नाम", mobile: "मोबाइल नंबर", village: "गाँव", crop: "फसल", problem: "फसल में क्या समस्या दिख रही है?", photo: "फसल की तस्वीर", photoHelp: "अच्छी रोशनी में तस्वीर लें। JPG, PNG या WebP, अधिकतम ८ MB.", submit: "विशेषज्ञ को भेजें", sending: "भेज रहे हैं…", success: "आपका सवाल भेज दिया गया है। हमारी टीम जल्द संपर्क करेगी।", privacy: "आपकी जानकारी केवल इस फसल संबंधी सवाल के जवाब के लिए उपयोग होगी।", required: "कृपया ८ MB तक की फसल की तस्वीर जोड़ें।", back: "मुखपृष्ठ पर लौटें", examples: "संभव हो तो पूरे पौधे और प्रभावित हिस्से की नज़दीकी तस्वीर लें।" },
};

export default function CropHelp() {
  const [lang, setLang] = useState("mr");
  const [form, setForm] = useState({ farmer_name: "", mobile: "", village: "", crop_name: "", problem_description: "" });
  const [photo, setPhoto] = useState(null);
  const [saving, setSaving] = useState(false);
  const [message, setMessage] = useState("");
  const t = copy[lang];

  async function submit(event) {
    event.preventDefault();
    const formElement = event.currentTarget;
    setMessage("");
    if (!photo || !photo.type.startsWith("image/") || photo.size > 8 * 1024 * 1024) { setMessage(t.required); return; }
    setSaving(true);
    try {
      const ext = photo.name.split(".").pop()?.toLowerCase() || "jpg";
      const path = `${crypto.randomUUID()}.${ext}`;
      const { error: uploadError } = await supabase.storage.from("crop-help-images").upload(path, photo, { contentType: photo.type, upsert: false });
      if (uploadError) throw uploadError;
      const image_url = supabase.storage.from("crop-help-images").getPublicUrl(path).data.publicUrl;
      const { error } = await supabase.from("crop_help_requests").insert({ ...form, image_url, language: lang });
      if (error) throw error;
      setForm({ farmer_name: "", mobile: "", village: "", crop_name: "", problem_description: "" });
      setPhoto(null);
      formElement.reset();
      setMessage(t.success);
    } catch (error) { setMessage(error.message || "Unable to send your request. Please try again."); }
    finally { setSaving(false); }
  }

  const field = (key, label, props = {}) => <label className="grid gap-2 text-sm font-bold text-slate-700" htmlFor={key}>{label}<input id={key} name={key} required value={form[key]} onChange={(e) => setForm({ ...form, [key]: e.target.value })} className="min-h-12 rounded-xl border border-slate-200 bg-white px-4 text-base font-normal outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100" {...props} /></label>;

  return <main className="min-h-screen bg-[#f5f7ef] px-4 py-6 sm:px-6 sm:py-10"><Helmet><title>Crop Help | Reliaf Agrotech</title><meta name="description" content="Send a crop photo to Reliaf Agrotech experts and get practical advice." /></Helmet><div className="mx-auto max-w-5xl overflow-hidden rounded-[2rem] bg-white shadow-xl shadow-green-950/10"><header className="flex flex-wrap items-center justify-between gap-4 border-b border-green-100 px-5 py-4 sm:px-9"><Link to="/" className="inline-flex items-center gap-3 font-extrabold text-green-900"><img src="/logo.webp" alt="" className="h-11 w-11 rounded-xl object-contain" />Reliaf Agrotech</Link><div className="flex items-center gap-3"><Link to="/" className="hidden text-sm font-semibold text-slate-600 hover:text-green-700 sm:block">{t.back}</Link><label className="sr-only" htmlFor="crop-language">Choose language</label><select id="crop-language" value={lang} onChange={(e) => setLang(e.target.value)} className="min-h-11 rounded-xl border border-slate-200 bg-white px-3 font-semibold"><option value="mr">मराठी</option><option value="hi">हिन्दी</option><option value="en">English</option></select></div></header><div className="grid lg:grid-cols-[.9fr_1.1fr]"><section className="bg-gradient-to-br from-green-950 via-green-900 to-emerald-800 px-6 py-9 text-white sm:px-10 sm:py-12"><span className="inline-flex rounded-full border border-lime-200/30 bg-white/10 px-3 py-1.5 text-xs font-bold tracking-wide text-lime-100">RELIAF CROP CARE</span><h1 className="mt-6 text-3xl font-black leading-tight sm:text-4xl">{t.title}</h1><p className="mt-4 text-base leading-7 text-green-50/90">{t.intro}</p><div className="mt-9 rounded-2xl border border-white/15 bg-white/10 p-5"><div className="text-2xl" aria-hidden="true">🌱</div><p className="mt-2 font-bold">{t.photo}</p><p className="mt-1 text-sm leading-6 text-green-50/80">{t.examples}</p></div><p className="mt-8 text-xs leading-5 text-green-50/70">{t.privacy}</p></section><section className="px-5 py-7 sm:px-9 sm:py-10"><h2 className="text-xl font-extrabold text-slate-900">{t.photo}</h2><p className="mt-1 text-sm text-slate-500">{t.photoHelp}</p>{message && <p role="status" className={`mt-5 rounded-xl p-4 text-sm font-semibold ${message === t.success ? "bg-green-50 text-green-800" : "bg-amber-50 text-amber-900"}`}>{message}</p>}<form onSubmit={submit} className="mt-6 grid gap-5 sm:grid-cols-2">{field("farmer_name", t.name, { autoComplete: "name" })}{field("mobile", t.mobile, { type: "tel", inputMode: "tel", autoComplete: "tel", pattern: "[+0-9 ()-]{8,16}" })}{field("village", t.village, { autoComplete: "address-level2" })}{field("crop_name", t.crop)}<label className="grid gap-2 text-sm font-bold text-slate-700 sm:col-span-2" htmlFor="problem_description">{t.problem}<textarea id="problem_description" required rows="3" value={form.problem_description} onChange={(e) => setForm({ ...form, problem_description: e.target.value })} className="rounded-xl border border-slate-200 px-4 py-3 text-base font-normal outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100" /></label><label className="grid cursor-pointer gap-2 rounded-2xl border-2 border-dashed border-green-300 bg-green-50/70 p-4 text-sm font-bold text-green-900 sm:col-span-2" htmlFor="crop-photo"><span>{t.photo} *</span><input id="crop-photo" required type="file" accept="image/jpeg,image/png,image/webp" capture="environment" onChange={(e) => setPhoto(e.target.files?.[0] || null)} className="block w-full text-sm file:mr-4 file:rounded-lg file:border-0 file:bg-green-700 file:px-4 file:py-2 file:font-bold file:text-white" />{photo && <span className="truncate text-xs font-medium text-green-800">{photo.name}</span>}</label><button disabled={saving} className="min-h-14 rounded-xl bg-green-700 px-5 text-base font-extrabold text-white shadow-lg shadow-green-900/15 transition hover:bg-green-800 disabled:cursor-wait disabled:opacity-70 sm:col-span-2">{saving ? t.sending : t.submit}</button></form></section></div></div></main>;
}
