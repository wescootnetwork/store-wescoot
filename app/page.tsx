import {
  ArrowUpRight, ChevronDown, Crown, Gem, KeyRound, Menu,
  ShieldCheck, Sparkles, Sword, Zap
} from "lucide-react";

const ranks = [
  {
    name: "VIP",
    price: "30.000",
    subtitle: "Langkah awal jadi pemain istimewa.",
    kit: "/kit vip",
    homes: "5",
    features: ["Kit VIP eksklusif", "5 slot /sethome", "Rank berlaku permanen"],
    style: "vip",
    label: "STARTER"
  },
  {
    name: "DIVINE",
    price: "55.000",
    subtitle: "Lebih banyak ruang untuk petualangan.",
    kit: "/kit divine",
    homes: "10",
    features: ["Kit Divine eksklusif", "10 slot /sethome", "Rank berlaku permanen"],
    style: "divine",
    label: "POPULAR"
  },
  {
    name: "ULTIMATE",
    price: "72.000",
    subtitle: "Keuntungan ekstra untuk pemain serius.",
    kit: "/kit ultimate",
    homes: "15",
    features: ["Kit Ultimate eksklusif", "15 slot /sethome", "10 Legend Keys", "10 King Keys", "Rank berlaku permanen"],
    style: "ultimate",
    label: "BEST VALUE"
  },
  {
    name: "HEROIC",
    price: "150.000",
    subtitle: "Tunjukkan status tertinggi di WESCOOT.",
    kit: "/kit heroic",
    homes: "20",
    features: ["Kit Heroic eksklusif", "20 slot /sethome", "10 Legend Keys", "10 King Keys", "Rank berlaku permanen"],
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
            <a href="#faq">FAQ</a>
          </nav>
          <a className="nav-cta" href="#ranks">Lihat Rank <ArrowUpRight size={16}/></a>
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

      <section className="rank-section" id="ranks">
        <div className="container">
          <div className="section-heading">
            <div><div className="eyebrow"><span className="eyebrow-line"/> CHOOSE YOUR POWER</div><h2>FIND YOUR <span>RANK.</span></h2></div>
            <p>Pilih rank yang cocok dengan gaya bermainmu.<br/>Semua rank berlaku permanen.</p>
          </div>
          <div className="rank-grid">
            {ranks.map((rank) => (
              <article className={`rank-card ${rank.style}`} key={rank.name}>
                <div className="rank-card-top"><span className="rank-label">{rank.label}</span><span className="rank-gem"><Gem size={19}/></span></div>
                <div className="rank-name">{rank.name}</div>
                <p className="rank-subtitle">{rank.subtitle}</p>
                <div className="price"><span>Rp</span>{rank.price}<small> / sekali bayar</small></div>
                <div className="rank-divider"></div>
                <div className="feature-title">YANG KAMU DAPATKAN</div>
                <ul className="feature-list">
                  {rank.features.map((feature) => <li key={feature}><span className="check">✓</span>{feature}</li>)}
                </ul>
                <div className="command-chip"><span>COMMAND KIT</span><code>{rank.kit}</code></div>
                <a className="rank-button" href="#cara-beli">Pilih {rank.name} <ArrowUpRight size={16}/></a>
              </article>
            ))}
          </div>
          <p className="price-note">Harga dalam Rupiah (IDR). Pastikan membaca detail produk sebelum melakukan pembelian.</p>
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
