"use client";

import { useState } from "react";
import Link from "next/link";

type Order = {
  order_number: string;
  minecraft_username: string;
  minecraft_edition: string;
  rank_slug: string;
  rank_price: number;
  payment_status: string;
  created_at: string;
  paid_at: string | null;
};

function formatPrice(price: number) {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(price);
}

function formatDate(date: string) {
  return new Date(date).toLocaleString("id-ID", {
    dateStyle: "long",
    timeStyle: "short",
  });
}

function getStatus(status: string) {
  switch (status.toLowerCase()) {
    case "paid":
      return { label: "Pembayaran Berhasil", className: "paid" };
    case "pending":
    case "waiting":
      return { label: "Menunggu Pembayaran", className: "pending" };
    case "failed":
    case "expire":
    case "expired":
    case "deny":
    case "cancel":
      return {
        label: "Pembayaran Gagal / Kedaluwarsa",
        className: "failed",
      };
    default:
      return {
        label: status || "Status Tidak Diketahui",
        className: "unknown",
      };
  }
}

export default function CekPesananPage() {
  const [orderNumber, setOrderNumber] = useState("");
  const [username, setUsername] = useState("");
  const [order, setOrder] = useState<Order | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSearch(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setLoading(true);
    setError("");
    setOrder(null);

    try {
      const response = await fetch("/api/orders/lookup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_number: orderNumber.trim(),
          minecraft_username: username.trim(),
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Pesanan tidak ditemukan.");
      }

      setOrder(data.order);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Terjadi kesalahan. Silakan coba lagi."
      );
    } finally {
      setLoading(false);
    }
  }

  const status = order ? getStatus(order.payment_status) : null;

  return (
    <main className="order-track-page">
      <div className="order-track-card">
        <Link href="/" className="order-track-back">
          ← Kembali ke WESCOOT STORE
        </Link>

        <div className="order-track-heading">
          <span className="order-track-label">WESCOOT NETWORK</span>
          <h1>Cek Pesanan</h1>
          <p>
            Masukkan nomor pesanan dan username Minecraft untuk
            melihat status pembayaran kamu.
          </p>
        </div>

        <form className="order-track-form" onSubmit={handleSearch}>
          <label htmlFor="order-number">Nomor Pesanan</label>
          <input
            id="order-number"
            type="text"
            placeholder="Contoh: WSC-..."
            value={orderNumber}
            onChange={(event) => setOrderNumber(event.target.value)}
            required
          />

          <label htmlFor="minecraft-username">Username Minecraft</label>
          <input
            id="minecraft-username"
            type="text"
            placeholder="Masukkan username Minecraft"
            value={username}
            onChange={(event) => setUsername(event.target.value)}
            required
          />

          <button
            type="submit"
            className="order-track-submit"
            disabled={loading}
          >
            {loading ? "Mencari Pesanan..." : "Cari Pesanan"}
          </button>
        </form>

        {error && (
          <div className="order-track-error">{error}</div>
        )}

        {order && status && (
          <section className="order-track-result">
            <div className="order-result-heading">
              <h2>Detail Pesanan</h2>
              <span className={`order-status-badge ${status.className}`}>
                {status.label}
              </span>
            </div>

            <div className="order-result-row">
              <span>Nomor Pesanan</span>
              <strong>{order.order_number}</strong>
            </div>

            <div className="order-result-row">
              <span>Username Minecraft</span>
              <strong>{order.minecraft_username}</strong>
            </div>

            <div className="order-result-row">
              <span>Edisi</span>
              <strong>{order.minecraft_edition}</strong>
            </div>

            <div className="order-result-row">
              <span>Rank</span>
              <strong>{order.rank_slug.toUpperCase()}</strong>
            </div>

            <div className="order-result-row">
              <span>Total Pembayaran</span>
              <strong>{formatPrice(order.rank_price)}</strong>
            </div>

            <div className="order-result-row">
              <span>Tanggal Pesanan</span>
              <strong>{formatDate(order.created_at)}</strong>
            </div>

            {order.paid_at && (
              <div className="order-result-row">
                <span>Tanggal Pembayaran</span>
                <strong>{formatDate(order.paid_at)}</strong>
              </div>
            )}
          </section>
        )}

        <p className="order-track-note">
          Pastikan nomor pesanan dan username Minecraft sesuai
          dengan data saat checkout.
        </p>
      </div>
    </main>
  );
}
