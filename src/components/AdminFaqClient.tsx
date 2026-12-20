"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Trash2 } from "lucide-react";
import { useToast } from "./ToastProvider";
import type { FaqDef } from "@/lib/types";

export function AdminFaqClient({ initialFaqs }: { initialFaqs: FaqDef[] }) {
  const router = useRouter();
  const { pushToast } = useToast();
  const [faqs, setFaqs] = useState(initialFaqs);
  const [category, setCategory] = useState("Umum");
  const [question, setQuestion] = useState("");
  const [answer, setAnswer] = useState("");
  const [saving, setSaving] = useState(false);

  async function handleAdd(e: React.FormEvent) {
    e.preventDefault();
    setSaving(true);
    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ category, question, answer, isActive: true }),
      });
      const data = await res.json();
      if (!res.ok) {
        pushToast("error", data.error ?? "Gagal menambah FAQ.");
      } else {
        setFaqs((prev) => [...prev, data.faq]);
        setQuestion("");
        setAnswer("");
        pushToast("success", "FAQ baru ditambahkan.");
        router.refresh();
      }
    } catch {
      pushToast("error", "Gangguan koneksi.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    try {
      const res = await fetch(`/api/admin/faqs?id=${encodeURIComponent(id)}`, {
        method: "DELETE",
      });
      if (!res.ok) {
        pushToast("error", "Gagal menghapus FAQ.");
        return;
      }
      setFaqs((prev) => prev.filter((f) => f.id !== id));
      pushToast("info", "FAQ dihapus.");
      router.refresh();
    } catch {
      pushToast("error", "Gangguan koneksi.");
    }
  }

  return (
    <div className="space-y-6">
      <form onSubmit={handleAdd} className="surface-card p-6 space-y-4">
        <h2 className="text-base font-semibold text-[#101828]">Tambah FAQ Baru</h2>
        <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
          <div className="space-y-1.5">
            <label htmlFor="faq-cat" className="block text-sm font-medium text-[#101828]">
              Kategori
            </label>
            <input
              id="faq-cat"
              type="text"
              required
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              className="field-input"
            />
          </div>
          <div className="space-y-1.5 md:col-span-2">
            <label htmlFor="faq-q" className="block text-sm font-medium text-[#101828]">
              Pertanyaan
            </label>
            <input
              id="faq-q"
              type="text"
              required
              placeholder="Pertanyaan yang sering diajukan pengguna"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
              className="field-input"
            />
          </div>
        </div>
        <div className="space-y-1.5">
          <label htmlFor="faq-a" className="block text-sm font-medium text-[#101828]">
            Jawaban
          </label>
          <textarea
            id="faq-a"
            rows={3}
            required
            placeholder="Jawaban yang jelas dan spesifik"
            value={answer}
            onChange={(e) => setAnswer(e.target.value)}
            className="field-input resize-y"
          />
        </div>
        <button type="submit" disabled={saving} className="btn-primary">
          {saving ? "Menyimpan..." : "Tambah FAQ"}
        </button>
      </form>

      <div className="surface-card divide-y divide-[#E5E7EB]">
        {faqs.map((faq) => (
          <div key={faq.id} className="flex items-start justify-between gap-4 p-5">
            <div className="space-y-1">
              <p className="text-xs font-medium text-[#0667C2]">{faq.category}</p>
              <h3 className="text-sm font-semibold text-[#101828]">{faq.question}</h3>
              <p className="text-sm leading-relaxed text-[#475467]">{faq.answer}</p>
            </div>
            <button
              type="button"
              onClick={() => handleDelete(faq.id)}
              aria-label={`Hapus FAQ ${faq.question}`}
              className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-[8px] border border-[#FECDCA] text-[#B42318] hover:bg-[#FEF3F2]"
            >
              <Trash2 className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}
