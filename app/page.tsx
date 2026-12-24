"use client";

import { useEffect, useState } from "react";
declare global {
  interface Window {
    snap?: {
      pay: (
        token: string,
        options?: {
          onSuccess?: (result: unknown) => void;
          onPending?: (result: unknown) => void;
          onError?: (result: unknown) => void;
          onClose?: () => void;
        }
      ) => void;
    };
  }
}

import {
  ArrowUpRight, ChevronDown, Crown, Gem, KeyRound, Menu,
  ShieldCheck, Sparkles, Sword, Zap, X
} from "lucide-react";

const ranks = [
  {
    name: "VIP",
    price: "30.000",
    subtitle: "Langkah awal jadi pemain istimewa.",
    kit: "/kit vip",
    homes: "3",
    commands: [
      "/disposal",
      "/recipe",
      "/hat",
      "/ec",
      "/pv 1–2",
      "/sethome (3 slot)"
    ],
    features: [
      "Kit VIP eksklusif",
      "3 slot /sethome",
      "Rank berlaku permanen"
    ],
    style: "vip",
    label: "STARTER"
  },
  {
    name: "DIVINE",
    price: "55.000",
    subtitle: "Lebih banyak ruang untuk petualangan.",
    kit: "/kit divine",
    homes: "3",
    commands: [
      "/disposal",
      "/recipe",
      "/workbench",
      "/ec",
      "/pv 1–5",
      "/sethome (3 slot)"
    ],
    features: [
      "Kit Divine eksklusif",
      "3 slot /sethome",
      "Rank berlaku permanen"
    ],
    style: "divine",
    label: "POPULAR"
  },
  {
    name: "ULTIMATE",
    price: "72.000",
    subtitle: "Keuntungan ekstra untuk pemain serius.",
    kit: "/kit ultimate",
    homes: "5",
    commands: [
      "/nick",
      "/hat",
      "/recipe",
      "/workbench",
      "/back",
      "/repair (repairall)",
      "/feed",
      "/ec",
      "/sethome (5 slot)"
    ],
    features: [
      "Kit Ultimate eksklusif",
      "5 slot /sethome",
      "10 Legend Keys",
      "10 King Keys",
      "Rank berlaku permanen"
    ],
    style: "ultimate",
    label: "BEST VALUE"
  },
  {
    name: "HEROIC",
    price: "150.000",
    subtitle: "Tunjukkan status tertinggi di WESCOOT.",
    kit: "/kit heroic",
    homes: "5",
    commands: [
      "/nick",
      "/hat",
      "/workbench",
      "/recipe",
      "/condense",
      "/feed",
      "/repair (repairall)",
      "/anvil",
      "/back",
      "/ec",
      "/pv 1–5",
      "/sethome (5 slot)"
    ],
    features: [
      "Kit Heroic eksklusif",
      "5 slot /sethome",
      "10 Legend Keys",
      "10 King Keys",
      "Rank berlaku permanen"
    ],
    style: "heroic",
    label: "ELITE"
  }
];

function BrandMark() {
  return (
    <a className="brand" href="#home" aria-label="WESCOOT Store beranda">
      <img
        src="/wescoot-logo.png"
        alt="WESCOOT Logo"
        className="brand-logo"
      />
      <span>
        WESCOOT<span className="brand-muted"> STORE</span>
        <small>THE OFFICIAL SERVER STORE</small>
      </span>
    </a>
  );
}

export default function Home() {
  const [activeSlide, setActiveSlide] = useState(0);

useEffect(() => {
  const slider = setInterval(() => {
    setActiveSlide((current) => (current + 1) % 2);
  }, 5000);

  return () => clearInterval(slider);
}, []);
  const [selectedRank, setSelectedRank] = useState<(typeof ranks)[number] | null>(null);
  const [edition, setEdition] = useState<"Java" | "Bedrock">("Java");
  const [username, setUsername] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [checkoutError, setCheckoutError] = useState("");
  const [createdOrder, setCreatedOrder] = useState("");

  const normalizedUsername = username.trim();

  const validUsername =
    edition === "Java"
      ? /^[a-zA-Z0-9_]{3,16}$/.test(normalizedUsername)
      : /^\.[a-zA-Z0-9_]{3,16}$/.test(normalizedUsername);

  const openCheckout = (rank: (typeof ranks)[number]) => {
    setSelectedRank(rank);
    setEdition("Java");
    setUsername("");
  };

  return (
    <main>
      <div className="announcement"><Sparkles size={14} /> WELCOME TO WESCOOT STORE <span>•</span> LEVEL UP YOUR ADVENTURE</div>
      <header className="site-header">
        <div className="container nav-wrap">
          <BrandMark />
          <nav className="desktop-nav" aria-label="Navigasi utama">
            <a className="active" href="#home">Home</a>
            <a href="#ranks">Rank Store</a>
            <a href="#benefits">Keuntungan</a>
            <a href="/cek-pesanan">Cek Pesanan</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="nav-cta nav-login" href="/login">
            Login <ArrowUpRight size={16}/>
          </a>
          <button className="mobile-menu" aria-label="Menu"><Menu size={22}/></button>
        </div>
      </header>

<section className="medieval-hero" id="home">
  <img
    src="/medieval-castle.png"
    alt="WESCOOT Medieval Castle"
    className="medieval-background"
  />

  <div className="medieval-overlay" />

  <div className="medieval-content container">
    <div className="medieval-label">
      <Sparkles size={14} />
      THE OFFICIAL WESCOOT SERVER STORE
    </div>

    <h1>
      WESCOOT NETWORK
      <span>Donate Server</span>
    </h1>

    <p>
      Awali petualanganmu di dunia WESCOOT.
      Dapatkan rank permanen, nikmati keuntungan eksklusif,
      dan bangun legendamu di kerajaan Minecraft kami.
    </p>

    <div className="medieval-actions">
      <a className="button button-primary" href="#ranks">
        Jelajahi Rank <ArrowUpRight size={17} />
      </a>

      <a className="button button-ghost" href="#benefits">
        Lihat Keuntungan
      </a>
    </div>

    <div className="medieval-proof">
      <ShieldCheck size={18} />
      <span>
        <b>PERMANENT RANK</b>
        <small>Sekali beli, milik selamanya</small>
      </span>
    </div>
  </div>

  <div className="medieval-bottom-line">
    <span>WESCOOT NETWORK</span>
    <span>✦</span>
    <span>BUILT FOR ADVENTURERS</span>
    <span>✦</span>
    <span>JAVA • BEDROCK</span>
  </div>

</section>

<section className="promo-slider-section">
  <div className="container">
    <div className="promo-slider">

      <div
        className="promo-slider-track"
        style={{
          transform: `translateX(-${activeSlide * 100}%)`,
        }}
      >
        <div className="promo-slide">
          <img
            src="/banners/faction-events.png"
            alt="WESCOOT Network - Drop Party, Arena KoTH, AFK Coins"
          />
        </div>

        <div className="promo-slide">
          <img
            src="/banners/rank-promotion.png"
            alt="WESCOOT Store - Promosi Rank VIP Divine Ultimate Heroic"
          />
        </div>
      </div>

      <button
        type="button"
        className="promo-arrow promo-prev"
        aria-label="Banner sebelumnya"
        onClick={() =>
          setActiveSlide((current) => (current + 1) % 2)
        }
      >
        &#10094;
      </button>

      <button
        type="button"
        className="promo-arrow promo-next"
        aria-label="Banner berikutnya"
        onClick={() =>
          setActiveSlide((current) => (current + 1) % 2)
        }
      >
        &#10095;
      </button>

      <div className="promo-dots">
        {[0, 1].map((index) => (
          <button
            key={index}
            type="button"
            aria-label={`Buka slide ${index + 1}`}
            aria-current={activeSlide === index ? "true" : undefined}
            className={
              activeSlide === index
                ? "promo-dot active"
                : "promo-dot"
            }
            onClick={() => setActiveSlide(index)}
          />
        ))}
      </div>

    </div>
  </div>
</section>

<section className="rank-section" id="ranks">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> CHOOSE YOUR POWER</div><h2>FIND YOUR <span>RANK.</span></h2></div>
            <p>Pilih rank yang cocok dengan gaya bermainmu.<br/>Semua rank berlaku permanen.</p>
          </div>
         
          <div className="rank-grid">
            {ranks.map((rank) => (
              <article className={`rank-card ${rank.style}`} key={rank.name}>
                <div className="rank-card-top">
                  <span className="rank-label">{rank.label}</span>
                  <span className="rank-gem">
                    <Gem size={19} />
                  </span>
                </div>

                <div className="rank-name">{rank.name}</div>
                <p className="rank-subtitle">{rank.subtitle}</p>

                <div className="price">
                  <span>Rp</span>{rank.price}
                  <small> / sekali bayar</small>
                </div>

                <div className="rank-divider"></div>
                <div className="feature-title">YANG KAMU DAPATKAN</div>

                <ul className="feature-list">
                  
{rank.features.map((feature) => (
  <li key={feature}>
    <span className="check">✓</span>
    {feature}
  </li>
))}
</ul>

<div className="rank-commands">
  <div className="rank-commands-heading">
    <span className="command-icon">⚔</span>
    <span>COMMANDS & PRIVILEGES</span>
  </div>

  <div className="rank-command-list">
    {rank.commands.map((command) => (
      <div className="rank-command-item" key={command}>
        <span className="command-arrow">›</span>
        <code>{command}</code>
      </div>
    ))}
  </div>
</div>

<div className="command-chip">
  <span>COMMAND KIT</span>
  <code>{rank.kit}</code>
</div>

                <button
                  className="rank-button"
                  type="button"
                  onClick={() => openCheckout(rank)}
                >
                  Pilih {rank.name} <ArrowUpRight size={16} />
                </button>
              </article>
            ))}
          </div>

       <p className="price-note">
          Harga dalam Rupiah (IDR). Pastikan membaca detail produk sebelum melakukan pembelian.
         </p>
        </div>
      </section>

      <section className="benefits-section container" id="benefits">
        <div className="benefits-visual">
          <div className="benefit-orb"><Crown size={76} strokeWidth={1.1}/><span className="orb-ring"></span></div>
          <div className="benefit-caption"><span className="pulse-dot"/> YOUR ADVENTURE, YOUR RULES</div>
        </div>
        <div className="benefits-copy">
          <div className="eyebrow"><span className="eyebrow-line"/> WHY WESCOOT</div>
          <h2>MORE THAN<br/><span>JUST A RANK.</span></h2>
          <p>Rank WESCOOT dibuat untuk memberi pengalaman bermain yang lebih praktis dan berkesan. Pilih benefit sesuai kebutuhanmu dan nikmati akses rank tanpa masa kedaluwarsa.</p>
          <div className="benefit-points">
            <div><span><ShieldCheck size={19}/></span><section><b>Permanen</b><small>Rank tidak memiliki masa kedaluwarsa.</small></section></div>
            <div><span><Zap size={19}/></span><section><b>Kit Eksklusif</b><small>Akses kit sesuai rank yang kamu miliki.</small></section></div>
            <div><span><KeyRound size={19}/></span><section><b>Bonus Crate Keys</b><small>Ultimate dan Heroic mendapat Legend & King Keys.</small></section></div>
          </div>
        </div>
      </section>

      {selectedRank && (
  <div className="checkout-overlay">
    <div className="checkout-modal">
      <button
        className="checkout-close"
        type="button"
        onClick={() => setSelectedRank(null)}
        aria-label="Tutup checkout"
      >
        <X size={22} />
      </button>

      <div className="eyebrow">WESCOOT STORE CHECKOUT</div>
      <h2>Lengkapi <span>Pesananmu.</span></h2>
      <p className="checkout-description">
        Masukkan informasi akun Minecraft untuk membeli rank.
      </p>

      <div className="checkout-product">
        <span>RANK PILIHAN</span>
        <strong>{selectedRank.name}</strong>
        <b>Rp{selectedRank.price}</b>
        <small>Rank permanen • Sekali bayar</small>
      </div>

      <label className="checkout-label">EDISI MINECRAFT</label>
      <div className="edition-options">
        <button
          type="button"
          className={edition === "Java" ? "edition-option selected" : "edition-option"}
          onClick={() => {
            setEdition("Java");
            setUsername("");
          }}
        >
          Java Edition
        </button>

        <button
          type="button"
          className={edition === "Bedrock" ? "edition-option selected" : "edition-option"}
          onClick={() => {
            setEdition("Bedrock");
            setUsername("");
          }}
        >
          Bedrock Edition
        </button>
      </div>

      <label className="checkout-label" htmlFor="minecraft-username">
        USERNAME MINECRAFT
      </label>

      <input
        id="minecraft-username"
        className="checkout-input"
        type="text"
        value={username}
        onChange={(event) => setUsername(event.target.value)}
        placeholder={edition === "Java" ? "Contoh: Steve" : "Contoh: .Steve"}
        maxLength={17}
        autoComplete="off"
      />

      <p className="checkout-hint">
        {edition === "Java"
          ? "Masukkan username Java tanpa awalan titik."
          : "Masukkan username Floodgate dengan awalan titik (.)."}
      </p>

      {username.length > 0 && !validUsername && (
        <p className="checkout-error">
          {edition === "Java"
            ? "Username Java harus 3–16 karakter, hanya huruf, angka, dan underscore."
            : "Username Bedrock harus diawali titik, diikuti 3–16 karakter huruf, angka, atau underscore."}
        </p>
      )}

      <div className="checkout-total">
        <span>Total pesanan</span>
        <strong>Rp{selectedRank.price}</strong>
      </div>
      
<button
  className="button button-primary checkout-submit"
  type="button"
  disabled={!validUsername || isSubmitting || !!createdOrder}
  onClick={async () => {
    if (!selectedRank || !validUsername || isSubmitting) return;

    setIsSubmitting(true);
    setCheckoutError("");
    setCreatedOrder("");

    try {
      // 1. Membuat pesanan
      const response = await fetch("/api/orders", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          rank_slug: selectedRank.name.toLowerCase(),
          minecraft_username: normalizedUsername,
          minecraft_edition: edition,
        }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Gagal membuat pesanan.");
      }

      const orderNumber = result.order.order_number;

      // 2. Meminta token pembayaran Midtrans
      const paymentResponse = await fetch("/api/payments/create", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          order_number: orderNumber,
        }),
      });

      const paymentResult = await paymentResponse.json();

      if (!paymentResponse.ok) {
        throw new Error(
          paymentResult.error || "Gagal membuat pembayaran."
        );
      }

      const token = paymentResult.token;
      const clientKey = paymentResult.client_key;

      if (!token || !clientKey) {
        throw new Error("Token atau Client Key Midtrans tidak ditemukan.");
      }

      // 3. Membuka Midtrans Snap
      const openPayment = () => {
        if (!window.snap) {
          throw new Error("Midtrans Snap belum berhasil dimuat.");
        }

        window.snap.pay(token, {
          onSuccess: () => {
            setCheckoutError("");
            setCreatedOrder(orderNumber);
          },
          onPending: () => {
            setCreatedOrder(orderNumber);
          },
          onError: () => {
            setCheckoutError(
              "Pembayaran mengalami kendala. Silakan coba lagi."
            );
          },
          onClose: () => {
            setCreatedOrder(orderNumber);
          },
        });
      };

      if (window.snap) {
        openPayment();
      } else {
        const script = document.createElement("script");

        script.src = "https://app.sandbox.midtrans.com/snap/snap.js";
        script.setAttribute("data-client-key", clientKey);

        script.onload = () => {
          try {
            openPayment();
          } catch (error) {
            setCheckoutError(
              error instanceof Error
                ? error.message
                : "Gagal membuka pembayaran."
            );
          }
        };

        script.onerror = () => {
          setCheckoutError("Gagal memuat Midtrans Snap.");
        };

        document.body.appendChild(script);
      }
    } catch (error) {
      setCheckoutError(
        error instanceof Error
          ? error.message
          : "Terjadi kesalahan. Silakan coba lagi."
      );
    } finally {
      setIsSubmitting(false);
    }
  }}
>
  {isSubmitting ? "Menyiapkan Pembayaran..." : "Bayar Sekarang"}
  {!isSubmitting && <ArrowUpRight size={17} />}
</button>

      {checkoutError && (
        <p className="checkout-error">{checkoutError}</p>
      )}

      
{createdOrder && (
  <div className="checkout-success">
    <strong>Pesanan berhasil dibuat!</strong>

    <p>Nomor pesanan: {createdOrder}</p>

    <button
      className="button button-primary checkout-submit"
      type="button"
      disabled={isSubmitting}
      onClick={async () => {
        setIsSubmitting(true);
        setCheckoutError("");

        try {
          const response = await fetch("/api/payments/create", {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              order_number: createdOrder,
            }),
          });

          const result = await response.json();

          if (!response.ok) {
            throw new Error(
              result.error || "Gagal membuka pembayaran."
            );
          }

          if (!result.token || !result.client_key) {
            throw new Error("Token pembayaran tidak ditemukan.");
          }

          if (!window.snap) {
            throw new Error(
              "Midtrans Snap belum dimuat. Silakan muat ulang halaman."
            );
          }

          window.snap.pay(result.token, {
            onSuccess: () => {
              setCheckoutError("");
            },
            onPending: () => {
              setCheckoutError("");
            },
            onError: () => {
              setCheckoutError(
                "Pembayaran mengalami kendala. Silakan coba lagi."
              );
            },
            onClose: () => {},
          });
        } catch (error) {
          setCheckoutError(
            error instanceof Error
              ? error.message
              : "Gagal membuka pembayaran."
          );
        } finally {
          setIsSubmitting(false);
        }
      }}
    >
      {isSubmitting
        ? "Membuka Pembayaran..."
        : "Lanjutkan Pembayaran"}

      {!isSubmitting && <ArrowUpRight size={17} />}
    </button>
  </div>
)}


      <p className="checkout-secure">
        <ShieldCheck size={15} />
        Pastikan username sudah benar sebelum melanjutkan.
      </p>
    </div>
  </div>
)}

      <section className="buy-section" id="cara-beli">
        <div className="container buy-inner">
          <div className="buy-icon"><Sparkles size={27}/></div>
          <div><div className="eyebrow">READY TO UPGRADE?</div><h2>YOUR NEXT CHAPTER <span>STARTS HERE.</span></h2><p>Sistem pembelian online akan segera hadir. Untuk saat ini, hubungi pengelola WESCOOT untuk informasi pembelian.</p></div>
          <a className="button button-primary" href="https://discord.com/" target="_blank" rel="noreferrer">Hubungi Admin <ArrowUpRight size={17}/></a>
        </div>
      </section>

      <section className="faq-section container" id="faq">
        <div className="section-heading faq-heading"><div><div className="eyebrow"><span className="eyebrow-line"/> NEED TO KNOW</div><h2>QUICK <span>ANSWERS.</span></h2></div></div>
        <div className="faq-list">
          <details><summary>Apakah rank memiliki masa berlaku?<ChevronDown size={18}/></summary><p>Tidak. Semua rank VIP, Divine, Ultimate, dan Heroic berlaku permanen.</p></details>
          <details><summary>Apa perbedaan benefit setiap rank?<ChevronDown size={18}/></summary><p>Setiap rank memiliki kit dan batas /sethome berbeda. Ultimate dan Heroic juga mendapatkan bonus 10 Legend Keys dan 10 King Keys.</p></details>
          <details><summary>Apakah pembayaran sudah tersedia di website?<ChevronDown size={18}/></summary><p>Belum. Halaman ini merupakan desain awal toko. Integrasi checkout dan pembayaran akan dibuat pada tahap berikutnya.</p></details>
        </div>
      </section>

      <footer className="site-footer">
        <div className="container footer-main"><BrandMark/><p>Make every block count.</p><a href="#home">Kembali ke atas ↑</a></div>
        <div className="container footer-bottom"><span>© 2026 WESCOOT STORE. ALL RIGHTS RESERVED.</span><span>NOT AN OFFICIAL MINECRAFT PRODUCT.</span></div>
      </footer>
    </main>
  );
}
