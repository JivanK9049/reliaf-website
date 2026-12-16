import { useCallback, useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { jsPDF } from "jspdf";
import { supabase } from "../supabase";

const csvCell = (value) => `"${String(value ?? "").replaceAll('"', '""')}"`;

function downloadRecord(item) {
  const fields = ["Request ID", "Farmer", "Mobile", "Village", "Crop", "Problem", "Photo URL", "Language", "Expert advice", "Status", "Submitted", "Answered"];
  const values = [item.id, item.farmer_name, item.mobile, item.village, item.crop_name, item.problem_description, item.image_url, item.language, item.expert_advice, item.status, item.created_at, item.answered_at];
  const blob = new Blob([`\uFEFF${fields.map(csvCell).join(",")}\r\n${values.map(csvCell).join(",")}`], { type: "text/csv;charset=utf-8" });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url;
  link.download = `crop-help-${item.id}.csv`;
  link.click();
  URL.revokeObjectURL(url);
}

async function downloadPdf(item) {
  const pdf = new jsPDF({ unit: "mm", format: "a4" });
  const margin = 18;
  const width = pdf.internal.pageSize.getWidth() - margin * 2;
  let y = 20;
  const addText = (label, value) => {
    const lines = pdf.splitTextToSize(`${label}: ${value || "—"}`, width);
    if (y + lines.length * 6 > 278) { pdf.addPage(); y = 20; }
    pdf.setFont("helvetica", "bold");
    pdf.text(`${label}:`, margin, y);
    pdf.setFont("helvetica", "normal");
    const labelWidth = pdf.getTextWidth(`${label}: `);
    const wrapped = pdf.splitTextToSize(String(value || "—"), width - labelWidth);
    pdf.text(wrapped, margin + labelWidth, y);
    y += Math.max(7, wrapped.length * 6 + 2);
  };

  pdf.setFont("helvetica", "bold");
  pdf.setFontSize(18);
  pdf.text("Reliaf Agrotech - Crop Help Record", margin, y);
  y += 12;
  pdf.setFontSize(10);
  addText("Request ID", item.id);
  addText("Farmer", item.farmer_name);
  addText("Mobile", item.mobile);
  addText("Village", item.village);
  addText("Crop", item.crop_name);
  addText("Language", item.language);
  addText("Status", item.status);
  addText("Submitted", item.created_at ? new Date(item.created_at).toLocaleString() : "");
  addText("Problem", item.problem_description);
  addText("Expert advice", item.expert_advice);
  if (y > 165) { pdf.addPage(); y = 20; }
  pdf.setFont("helvetica", "bold");
  pdf.text("Submitted crop photo", margin, y);
  y += 5;
  try {
    const response = await fetch(item.image_url);
    if (!response.ok) throw new Error("Photo could not be loaded");
    const blob = await response.blob();
    const dataUrl = await new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result);
      reader.onerror = reject;
      reader.readAsDataURL(blob);
    });
    const format = blob.type.includes("png") ? "PNG" : "JPEG";
    pdf.addImage(dataUrl, format, margin, y, width, 90, undefined, "FAST");
  } catch {
    pdf.setFont("helvetica", "normal");
    pdf.text("Photo could not be embedded. View the photo at:", margin, y + 8);
    pdf.splitTextToSize(item.image_url, width).forEach((line, index) => pdf.text(line, margin, y + 14 + index * 5));
  }
  pdf.save(`crop-help-${item.id}.pdf`);
}

export default function CropHelpAdmin() {
  const [items, setItems] = useState([]);
  const [advice, setAdvice] = useState({});
  const [statusDraft, setStatusDraft] = useState({});
  const [loading, setLoading] = useState(true);
  const [savingId, setSavingId] = useState(null);
  const [deletingId, setDeletingId] = useState(null);
  const [error, setError] = useState("");
  const load = useCallback(async () => {
    setLoading(true);
    const { data, error: loadError } = await supabase.from("crop_help_requests").select("*").order("created_at", { ascending: false });
    if (loadError) setError(loadError.message);
    else { setItems(data || []); setError(""); }
    setLoading(false);
  }, []);
  useEffect(() => {
    const timer = window.setTimeout(() => { load(); }, 0);
    return () => window.clearTimeout(timer);
  }, [load]);

  async function save(item) {
    const nextStatus = statusDraft[item.id] || item.status || "New";
    const nextAdvice = advice[item.id] ?? item.expert_advice ?? "";
    setSavingId(item.id); setError("");
    const response = await supabase.from("crop_help_requests").update({ expert_advice: nextAdvice, status: nextStatus, answered_at: nextStatus === "New" ? null : (item.answered_at || new Date().toISOString()) }).eq("id", item.id);
    if (response.error) setError(response.error.message);
    else { await load(); }
    setSavingId(null);
  }

  async function removeRecovered(item) {
    if (item.status !== "Recovered") return;
    if (!window.confirm(`Delete the recovered crop request from ${item.farmer_name}? This cannot be undone.`)) return;
    setDeletingId(item.id); setError("");
    const { error: deleteError } = await supabase.from("crop_help_requests").delete().eq("id", item.id);
    if (deleteError) setError(deleteError.message);
    else setItems((current) => current.filter((entry) => entry.id !== item.id));
    setDeletingId(null);
  }

  return <main className="min-h-screen bg-slate-50 px-4 py-8 sm:px-7"><div className="mx-auto max-w-6xl">
    <header className="flex flex-wrap items-center justify-between gap-4"><div><Link to="/admin/reliaf-dashboard" className="text-sm font-bold text-green-700">← Admin dashboard</Link><h1 className="mt-2 text-3xl font-black text-slate-900">Crop help requests</h1><p className="mt-1 text-slate-600">Review farmer photos, send advice, and track follow-up.</p></div><button onClick={load} className="rounded-xl border border-slate-200 bg-white px-4 py-3 font-bold text-slate-700 hover:bg-slate-100">Refresh</button></header>
    {error && <p role="alert" className="mt-6 rounded-xl bg-red-50 p-4 font-semibold text-red-800">{error}</p>}
    {loading ? <p className="py-12 text-center text-slate-500">Loading requests…</p> : items.length === 0 ? <p className="mt-8 rounded-2xl bg-white p-8 text-center text-slate-500 shadow-sm">No crop questions yet.</p> : <div className="mt-7 grid gap-5">{items.map((item) => {
      const draftStatus = statusDraft[item.id] || item.status || "New";
      const statusTone = item.status === "Recovered" ? "bg-slate-100 text-slate-700" : item.status === "Answered" ? "bg-green-100 text-green-800" : item.status === "Follow-up" ? "bg-blue-100 text-blue-800" : "bg-amber-100 text-amber-800";
      return <article key={item.id} className="grid overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm md:grid-cols-[260px_1fr]"><a href={item.image_url} target="_blank" rel="noreferrer" className="block min-h-56 bg-green-50"><img src={item.image_url} alt={`Crop submitted by ${item.farmer_name}`} className="h-full max-h-80 w-full object-cover" /></a><div className="p-5 sm:p-6"><div className="flex flex-wrap items-start justify-between gap-3"><div><h2 className="text-xl font-extrabold text-slate-900">{item.farmer_name} <span className="text-sm font-semibold text-slate-500">· {item.crop_name}</span></h2><p className="mt-1 text-sm text-slate-600">{[item.village, item.mobile].filter(Boolean).join(" · ")}</p><p className="mt-1 text-xs text-slate-400">{new Date(item.created_at).toLocaleString()} · {item.language?.toUpperCase()}</p></div><span className={`rounded-full px-3 py-1 text-xs font-bold ${statusTone}`}>{item.status}</span></div>
        <p className="mt-4 whitespace-pre-wrap text-sm leading-6 text-slate-700">{item.problem_description}</p>{item.expert_advice && <p className="mt-3 rounded-xl bg-green-50 p-3 text-sm leading-6 text-green-900"><strong>Saved advice: </strong>{item.expert_advice}</p>}
        <label className="mt-4 grid gap-2 text-sm font-bold text-slate-700">Expert advice<textarea rows="3" value={advice[item.id] ?? item.expert_advice ?? ""} onChange={(e) => setAdvice({ ...advice, [item.id]: e.target.value })} placeholder="Write the recommended next steps…" className="rounded-xl border border-slate-200 px-4 py-3 font-normal outline-none focus:border-green-600 focus:ring-4 focus:ring-green-100" /></label>
        <div className="mt-4 flex flex-wrap items-end gap-3"><label className="grid gap-2 text-sm font-bold text-slate-700">Request status<select value={draftStatus} onChange={(e) => setStatusDraft({ ...statusDraft, [item.id]: e.target.value })} className="min-h-11 rounded-xl border border-slate-200 bg-white px-3"><option>New</option><option>Answered</option><option>Follow-up</option><option>Recovered</option></select></label><button onClick={() => save(item)} disabled={savingId === item.id || (draftStatus !== "New" && !(advice[item.id] ?? item.expert_advice ?? "").trim())} className="min-h-11 rounded-xl bg-green-700 px-5 py-3 font-bold text-white hover:bg-green-800 disabled:opacity-50">{savingId === item.id ? "Saving…" : "Save advice & status"}</button><a href={`https://wa.me/${(item.mobile || "").replace(/\D/g, "")}`} target="_blank" rel="noreferrer" className="inline-flex min-h-11 items-center rounded-xl border border-green-200 px-4 py-3 font-bold text-green-800 hover:bg-green-50">Contact on WhatsApp</a><button onClick={() => downloadRecord(item)} className="min-h-11 rounded-xl border border-slate-200 px-4 py-3 font-bold text-slate-700 hover:bg-slate-50">Download CSV</button><button onClick={() => downloadPdf(item)} className="min-h-11 rounded-xl border border-green-200 px-4 py-3 font-bold text-green-800 hover:bg-green-50">Download PDF with photo</button>{(item.status === "Recovered" || draftStatus === "Recovered") && <div className="grid gap-1"><button onClick={() => removeRecovered(item)} disabled={item.status !== "Recovered" || deletingId === item.id} title={item.status !== "Recovered" ? "Save the Recovered status first" : "Delete this recovered request"} className="min-h-11 rounded-xl border border-red-200 px-4 py-3 font-bold text-red-700 hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50">{deletingId === item.id ? "Deleting…" : "Delete recovered request"}</button>{item.status !== "Recovered" && <span className="text-xs text-slate-500">Save as Recovered first to enable deletion.</span>}</div>}</div>
      </div></article>;
    })}</div>}
  </div></main>;
}
