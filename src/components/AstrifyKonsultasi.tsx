"use client";

import { useState, useMemo, useEffect } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { ArrowLeft, ArrowRight, MessageCircle, Check } from "lucide-react";
import "./AstrifyLanding.css";

const WA_NUMBER = "6283189121617";

type PackageKey = "starter" | "bisnis" | "pos" | "custom";

const PACKAGES: {
  key: PackageKey;
  label: string;
  price: string;
  desc: string;
}[] = [
  {
    key: "starter",
    label: "Starter",
    price: "Rp 350K / proyek",
    desc: "Company profile atau landing page responsif",
  },
  {
    key: "bisnis",
    label: "Bisnis",
    price: "Rp 850K / proyek",
    desc: "Katalog produk digital & checkout WhatsApp",
  },
  {
    key: "pos",
    label: "POS & Sistem",
    price: "Rp 1,350Jt / proyek",
    desc: "Sistem kasir/POS berbasis web, stok & laporan",
  },
  {
    key: "custom",
    label: "Belum yakin",
    price: "Diskusi dulu",
    desc: "Ceritakan kebutuhan usaha, kami bantu pilihkan",
  },
];

export function AstrifyKonsultasi() {
  const searchParams = useSearchParams();
  const initialPkg = useMemo<PackageKey>(() => {
    const p = (searchParams.get("paket") || "").toLowerCase();
    if (p === "starter" || p === "bisnis" || p === "pos" || p === "custom") {
      return p;
    }
    return "bisnis";
  }, [searchParams]);

  const [selectedPkg, setSelectedPkg] = useState<PackageKey>(initialPkg);
  const [name, setName] = useState("");
  const [business, setBusiness] = useState("");
  const [phone, setPhone] = useState("");
  const [notes, setNotes] = useState("");
  const [error, setError] = useState("");
  const [sent, setSent] = useState(false);

  useEffect(() => {
    setSelectedPkg(initialPkg);
  }, [initialPkg]);

  const activePkg = PACKAGES.find((p) => p.key === selectedPkg) || PACKAGES[1];

  const waMessage = useMemo(() => {
    const lines = [
      "Halo Astrify, saya ingin konsultasi pembuatan website.",
      "",
      `• Nama: ${name.trim() || "-"}`,
      `• Nama Usaha / Bidang: ${business.trim() || "-"}`,
      `• No. WhatsApp: ${phone.trim() || "-"}`,
      `• Paket Pilihan: ${activePkg.label} (${activePkg.price})`,
      `• Kebutuhan: ${notes.trim() || "Ingin diskusi konsep dan estimasi."}`,
    ];
    return lines.join("\n");
  }, [name, business, phone, activePkg, notes]);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(waMessage)}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim()) {
      setError("Silakan isi nama Anda terlebih dahulu.");
      return;
    }
    if (!business.trim()) {
      setError("Silakan isi nama atau jenis usaha Anda.");
      return;
    }
    setError("");
    setSent(true);
    window.open(waHref, "_blank", "noopener,noreferrer");
  }

  return (
    <div className="cd js" id="top">
      <header className="site-header is-solid" style={{ position: "fixed" }}>
        <Link
          className="brand"
          href="/"
          aria-label="Astrify, kembali ke beranda"
        >
          <img
            className="brand-logo"
            src="/img/logo/astrify-logo-full.png"
            alt="Astrify Digital Solution"
            width={160}
            height={58}
          />
        </Link>
        <nav className="navgroup" aria-label="Utama">
          <Link href="/#how">Cara Kerja</Link>
          <Link href="/#sample">Proyek</Link>
          <Link href="/#features">Keunggulan</Link>
          <Link href="/#pricing">Harga</Link>
          <Link href="/#faq">FAQ</Link>
        </nav>
        <Link className="btn btn-secondary hdr-cta" href="/">
          <ArrowLeft size={16} aria-hidden="true" />
          Beranda
        </Link>
      </header>

      <main
        style={{
          minHeight: "100svh",
          background:
            "linear-gradient(180deg, #1552C8 0%, #1B63D6 38%, #FCFCFE 38%, #FCFCFE 100%)",
          paddingTop: "clamp(108px, 12vw, 136px)",
          paddingBottom: "80px",
        }}
      >
        <div className="wrap" style={{ maxWidth: "920px" }}>
          <div
            className="hb"
            style={{
              textAlign: "center",
              margin: "0 auto 36px",
              color: "#ffffff",
            }}
          >
            <h1
              className="h"
              style={{ color: "#ffffff", marginBottom: "12px" }}
            >
              Mulai Konsultasi Gratis
            </h1>
            <p
              className="intro"
              style={{ color: "#EDF4FF", maxWidth: "600px", margin: "0 auto" }}
            >
              Ceritakan singkat kebutuhan bisnis Anda. Pesan otomatis disusun
              rapi dan langsung terbuka di WhatsApp Astrify tanpa perlu login.
            </p>
          </div>

          <div
            className="tray"
            style={{
              background: "#EEF2F8",
              borderRadius: "28px",
              padding: "8px",
              boxShadow: "0 24px 60px -24px rgba(11, 18, 32, 0.16)",
            }}
          >
            <div
              className="face"
              style={{
                background: "#FFFFFF",
                borderRadius: "20px",
                border: "1px solid rgba(11, 18, 32, 0.08)",
                padding: "clamp(24px, 4vw, 40px)",
              }}
            >
              <form onSubmit={handleSubmit} noValidate>
                <div style={{ marginBottom: "28px" }}>
                  <p
                    style={{
                      fontSize: "14px",
                      fontWeight: 600,
                      color: "#0B1220",
                      marginBottom: "12px",
                    }}
                  >
                    1. Pilih paket yang paling dekat dengan kebutuhan
                  </p>
                  <div
                    style={{
                      display: "grid",
                      gridTemplateColumns:
                        "repeat(auto-fit, minmax(190px, 1fr))",
                      gap: "10px",
                    }}
                  >
                    {PACKAGES.map((pkg) => {
                      const active = selectedPkg === pkg.key;
                      return (
                        <button
                          key={pkg.key}
                          type="button"
                          onClick={() => setSelectedPkg(pkg.key)}
                          aria-pressed={active}
                          style={{
                            textAlign: "left",
                            padding: "14px 16px",
                            borderRadius: "14px",
                            border: active
                              ? "2px solid #1257E3"
                              : "1px solid rgba(11, 18, 32, 0.12)",
                            background: active ? "#EEF5FF" : "#FFFFFF",
                            cursor: "pointer",
                            transition:
                              "border-color 160ms ease, background 160ms ease",
                          }}
                        >
                          <div
                            style={{
                              display: "flex",
                              alignItems: "center",
                              justifyContent: "space-between",
                              marginBottom: "4px",
                            }}
                          >
                            <span
                              style={{
                                fontSize: "15px",
                                fontWeight: 600,
                                color: active ? "#1257E3" : "#0B1220",
                              }}
                            >
                              {pkg.label}
                            </span>
                            {active && (
                              <span
                                style={{
                                  width: "20px",
                                  height: "20px",
                                  borderRadius: "50%",
                                  background: "#1257E3",
                                  color: "#fff",
                                  display: "inline-flex",
                                  alignItems: "center",
                                  justifyContent: "center",
                                }}
                              >
                                <Check size={12} aria-hidden="true" />
                              </span>
                            )}
                          </div>
                          <p
                            style={{
                              fontSize: "13px",
                              fontWeight: 600,
                              color: "#0B1220",
                              marginBottom: "2px",
                            }}
                          >
                            {pkg.price}
                          </p>
                          <p
                            style={{
                              fontSize: "12px",
                              color: "#5A6475",
                              lineHeight: 1.4,
                            }}
                          >
                            {pkg.desc}
                          </p>
                        </button>
                      );
                    })}
                  </div>
                </div>

                <p
                  style={{
                    fontSize: "14px",
                    fontWeight: 600,
                    color: "#0B1220",
                    marginBottom: "12px",
                  }}
                >
                  2. Informasi singkat usaha Anda
                </p>

                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(240px, 1fr))",
                    gap: "14px",
                    marginBottom: "14px",
                  }}
                >
                  <label style={{ display: "grid", gap: "6px" }}>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#0B1220",
                      }}
                    >
                      Nama Anda <span style={{ color: "#C5221F" }}>*</span>
                    </span>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Contoh: Kevin"
                      required
                      style={{
                        height: "46px",
                        padding: "0 14px",
                        borderRadius: "12px",
                        border: "1px solid rgba(11, 18, 32, 0.16)",
                        fontSize: "15px",
                        color: "#0B1220",
                        background: "#FCFCFE",
                        outline: "none",
                      }}
                    />
                  </label>

                  <label style={{ display: "grid", gap: "6px" }}>
                    <span
                      style={{
                        fontSize: "13px",
                        fontWeight: 500,
                        color: "#0B1220",
                      }}
                    >
                      Nama / Jenis Usaha{" "}
                      <span style={{ color: "#C5221F" }}>*</span>
                    </span>
                    <input
                      type="text"
                      value={business}
                      onChange={(e) => setBusiness(e.target.value)}
                      placeholder="Contoh: Toko Kopi / Laundry / Retail"
                      required
                      style={{
                        height: "46px",
                        padding: "0 14px",
                        borderRadius: "12px",
                        border: "1px solid rgba(11, 18, 32, 0.16)",
                        fontSize: "15px",
                        color: "#0B1220",
                        background: "#FCFCFE",
                        outline: "none",
                      }}
                    />
                  </label>
                </div>

                <label
                  style={{ display: "grid", gap: "6px", marginBottom: "14px" }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#0B1220",
                    }}
                  >
                    Nomor WhatsApp (opsional)
                  </span>
                  <input
                    type="tel"
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="Contoh: 081234567890"
                    style={{
                      height: "46px",
                      padding: "0 14px",
                      borderRadius: "12px",
                      border: "1px solid rgba(11, 18, 32, 0.16)",
                      fontSize: "15px",
                      color: "#0B1220",
                      background: "#FCFCFE",
                      outline: "none",
                    }}
                  />
                </label>

                <label
                  style={{ display: "grid", gap: "6px", marginBottom: "20px" }}
                >
                  <span
                    style={{
                      fontSize: "13px",
                      fontWeight: 500,
                      color: "#0B1220",
                    }}
                  >
                    Ceritakan singkat kebutuhan website Anda
                  </span>
                  <textarea
                    rows={4}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Misalnya: ingin katalog produk yang bisa langsung order ke WhatsApp, atau sistem kasir web sederhana dengan laporan harian..."
                    style={{
                      padding: "12px 14px",
                      borderRadius: "12px",
                      border: "1px solid rgba(11, 18, 32, 0.16)",
                      fontSize: "15px",
                      color: "#0B1220",
                      background: "#FCFCFE",
                      resize: "vertical",
                      lineHeight: 1.5,
                      outline: "none",
                    }}
                  />
                </label>

                {error && (
                  <p
                    role="alert"
                    style={{
                      fontSize: "13px",
                      color: "#C5221F",
                      background: "#FDE7E5",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      marginBottom: "16px",
                    }}
                  >
                    {error}
                  </p>
                )}

                {sent && (
                  <p
                    style={{
                      fontSize: "13px",
                      color: "#176B39",
                      background: "#DFF5E4",
                      padding: "10px 14px",
                      borderRadius: "10px",
                      marginBottom: "16px",
                    }}
                  >
                    Draft pesan WhatsApp sudah terbuka. Jika tab belum muncul,{" "}
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      style={{ textDecoration: "underline", fontWeight: 600 }}
                    >
                      klik di sini untuk membuka WhatsApp
                    </a>
                    .
                  </p>
                )}

                <div
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    alignItems: "center",
                    justifyContent: "space-between",
                    gap: "12px",
                    paddingTop: "8px",
                    borderTop: "1px solid rgba(11, 18, 32, 0.08)",
                  }}
                >
                  <p style={{ fontSize: "13px", color: "#5A6475" }}>
                    Konsultasi awal gratis &amp; tanpa komitmen.
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                    <a
                      href={waHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary"
                      style={{
                        border: "1px solid rgba(11, 18, 32, 0.14)",
                        color: "#0B1220",
                      }}
                    >
                      <MessageCircle size={16} aria-hidden="true" />
                      Chat Langsung
                    </a>
                    <button type="submit" className="btn btn-primary">
                      Kirim ke WhatsApp
                      <span className="disc" aria-hidden="true">
                        <ArrowRight size={15} />
                      </span>
                    </button>
                  </div>
                </div>
              </form>
            </div>
          </div>

          <div
            style={{
              textAlign: "center",
              marginTop: "28px",
              fontSize: "13px",
              color: "#5A6475",
            }}
          >
            Ingin melihat rincian paket lagi?{" "}
            <Link
              href="/#pricing"
              style={{
                color: "#1257E3",
                fontWeight: 600,
                textDecoration: "underline",
              }}
            >
              Kembali ke Harga Paket
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
