import { Link } from 'react-router-dom'
import {
  ArrowRight,
  ArrowUpRight,
  MessageCircle,
  Flower2,
  Truck,
  Sparkles,
  Gem,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import { categories, products, getWhatsAppLinkGeneral } from '../data/products'
import './Home.css'

// Tampilkan 6 produk unggulan di halaman utama
const featuredProducts = products.slice(0, 6)

// 5 kategori asli beserta jumlah produk & foto asli per kategori
const categoryIndex = categories
  .filter((cat) => cat.id !== 'all')
  .map((cat, idx) => {
    const items = products.filter((p) => p.category === cat.id)
    return {
      num: String(idx + 1).padStart(2, '0'),
      id: cat.id,
      label: cat.label,
      count: items.length,
      image: items[0]?.image || '',
    }
  })

const features = [
  {
    code: 'A.01',
    Icon: Flower2,
    title: 'Bunga Segar Pilihan',
    desc: 'Setiap rangkaian dibuat dari bunga segar pilihan yang dipanen langsung dari kebun terbaik.',
  },
  {
    code: 'A.02',
    Icon: Truck,
    title: 'Pengiriman Cepat',
    desc: 'Layanan pengiriman cepat ke JABODETABEK dan Bandung agar bunga tiba dalam kondisi terbaik.',
  },
  {
    code: 'A.03',
    Icon: Sparkles,
    title: 'Desain Custom',
    desc: 'Kami siap membantu membuat rangkaian bunga sesuai tema dan keinginan Anda.',
  },
  {
    code: 'A.04',
    Icon: Gem,
    title: 'Kualitas Premium',
    desc: 'Setiap produk melewati quality control ketat untuk memastikan kepuasan Anda.',
  },
]

const testimonials = [
  {
    ref: 'REF. PERNIKAHAN',
    rating: '5.0 / 5.0',
    name: 'Siti Rahayu',
    text: 'Bunga untuk pernikahan saya luar biasa indah! Timnya sangat profesional dan bunganya fresh banget.',
  },
  {
    ref: 'REF. GRAND OPENING',
    rating: '5.0 / 5.0',
    name: 'Budi Santoso',
    text: 'Pesan papan bunga untuk grand opening, sangat bagus dan pengiriman tepat waktu. Highly recommended!',
  },
  {
    ref: 'REF. WISUDA',
    rating: '5.0 / 5.0',
    name: 'Dewi Lestari',
    text: 'Bouquet untuk wisuda teman saya cantik sekali, teman saya sangat senang. Terima kasih Asmah Florist!',
  },
]

const tickerItems = [
  'PERNIKAHAN',
  'GRAND OPENING',
  'WISUDA',
  'DUKA CITA',
  'KORPORAT & VIP',
  'BUKA 24 JAM',
  'JABODETABEK & BANDUNG',
]

function Home() {
  return (
    <div className="home-page">
      {/* ====== ARCHITECTURAL SPLIT HERO (12 COLUMNS) ====== */}
      <section className="hero-split">
        {/* Left: 7 Columns */}
        <div className="hero-left">
          <div className="hero-meta-bar">
            <span>INDEX 01 &mdash; JAKARTA, INDONESIA</span>
            <span>TOKO BUNGA TERBAIK</span>
          </div>

          <div className="hero-body">
            <h1 className="hero-title">
              Flower <em className="hero-title-italic">Specialist</em>
              <span className="hero-title-dot">.</span>
            </h1>

            <p className="hero-desc">
              Dari bunga pernikahan hingga papan bunga grand opening — kami hadirkan
              keindahan bunga segar berkualitas tinggi yang akan membuat momen Anda tak terlupakan.
            </p>

            <div className="hero-actions">
              <Link to="/catalog" className="btn-primary hero-btn" id="hero-catalog-btn">
                <span>LIHAT KATALOG</span>
                <ArrowRight size={16} />
              </Link>
              <a
                href={getWhatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp hero-btn"
                id="hero-whatsapp-btn"
              >
                <MessageCircle size={16} />
                <span>PESAN CEPAT WA</span>
              </a>
            </div>
          </div>

          {/* Bottom 3-Column Stats Strip */}
          <div className="hero-stats-strip">
            <div className="hero-stat-cell">
              <span className="hero-stat-value">500+</span>
              <span className="hero-stat-label">Pelanggan Puas</span>
            </div>
            <div className="hero-stat-cell">
              <span className="hero-stat-value">24 Jam</span>
              <span className="hero-stat-label">Siap Melayani</span>
            </div>
            <div className="hero-stat-cell">
              <span className="hero-stat-value">100%</span>
              <span className="hero-stat-label">Bunga Segar</span>
            </div>
          </div>
        </div>

        {/* Right: 5 Columns Full-Bleed Real Flower Photo */}
        <div className="hero-right">
          <div className="hero-photo-frame">
            <img
              src="/StandingFlowerMixAnggrek2.jpeg"
              alt="Rangkaian Bunga Segar Asmah Florist Studio Jakarta"
              className="hero-photo"
            />
          </div>
          <div className="hero-caption-bar">
            <span>FIG. 01 &mdash; STUDIO JAKARTA</span>
            <span>JABODETABEK &amp; BANDUNG</span>
          </div>
        </div>
      </section>

      {/* ====== EDITORIAL TICKER / MARQUEE STRIP ====== */}
      <div className="hero-ticker-bar" aria-label="Layanan dan area pengiriman Asmah Florist">
        <div className="hero-ticker-track">
          {[0, 1].map((dup) => (
            <div key={dup} className="hero-ticker-group" aria-hidden={dup === 1}>
              {tickerItems.map((item) => (
                <span key={`${dup}-${item}`} className="hero-ticker-item">
                  <span>{item}</span>
                  <span className="hero-ticker-sep" aria-hidden="true">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* ====== 01 / INDEKS KATEGORI ====== */}
      <section className="editorial-section">
        <div className="editorial-section-header">
          <div>
            <span className="section-index">01 / INDEKS KATEGORI</span>
            <h2 className="section-heading">Kategori Rangkaian</h2>
          </div>
          <Link to="/catalog" className="section-header-link">
            <span>SEMUA KOLEKSI ({products.length} ITEM)</span>
            <ArrowUpRight size={15} />
          </Link>
        </div>

        <div className="category-index-grid">
          {categoryIndex.map((cat) => (
            <Link
              key={cat.id}
              to={`/catalog?cat=${cat.id}`}
              className="category-index-cell"
            >
              <div className="cat-cell-top">
                <span className="cat-cell-num">{cat.num}</span>
                <span className="cat-cell-count">{cat.count} ITEM</span>
              </div>

              <div className="cat-cell-photo-wrap">
                <img
                  src={cat.image}
                  alt={cat.label}
                  className="cat-cell-photo"
                  loading="lazy"
                />
              </div>

              <div className="cat-cell-bottom">
                <span className="cat-cell-name">{cat.label}</span>
                <ArrowUpRight size={16} className="cat-cell-arrow" />
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* ====== 02 / KOLEKSI UNGGULAN ====== */}
      <section className="editorial-section">
        <div className="editorial-section-header">
          <div>
            <span className="section-index">02 / KOLEKSI UNGGULAN</span>
            <h2 className="section-heading">Koleksi Unggulan</h2>
            <p className="section-lead">
              Temukan rangkaian bunga terbaik kami yang paling diminati pelanggan
            </p>
          </div>
          <Link to="/catalog" className="section-header-link" id="view-all-catalog-btn">
            <span>LIHAT SEMUA PRODUK</span>
            <ArrowRight size={15} />
          </Link>
        </div>

        <div className="featured-products-grid">
          {featuredProducts.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ====== 03 / KEUNGGULAN ASMAH FLORIST ====== */}
      <section className="editorial-section features-sage-section">
        <div className="editorial-section-header features-sage-header">
          <div>
            <span className="section-index">03 / KEUNGGULAN</span>
            <h2 className="section-heading">Keunggulan Asmah Florist</h2>
            <p className="section-lead">
              Kami berkomitmen menghadirkan pengalaman berbelanja bunga terbaik untuk Anda
            </p>
          </div>
        </div>

        <div className="features-editorial-grid">
          {features.map(({ code, Icon, title, desc }) => (
            <div key={code} className="feature-editorial-cell">
              <div className="feature-cell-top">
                <span className="feature-code">{code}</span>
                <Icon size={20} strokeWidth={1.5} className="feature-lucide-icon" />
              </div>
              <h3 className="feature-editorial-title">{title}</h3>
              <p className="feature-editorial-desc">{desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* ====== 04 / TESTIMONI ====== */}
      <section className="editorial-section testimonials-alt-section">
        <div className="editorial-section-header testimonials-alt-header">
          <div>
            <span className="section-index">04 / TESTIMONI</span>
            <h2 className="section-heading">Kata Pelanggan Kami</h2>
            <p className="section-lead">Kepuasan pelanggan adalah prioritas utama kami</p>
          </div>
        </div>

        <div className="testimonials-editorial-grid">
          {testimonials.map((t) => (
            <blockquote key={t.name} className="testimonial-editorial-cell">
              <div className="testimonial-cell-header">
                <span className="testimonial-ref">{t.ref}</span>
                <span className="testimonial-score">{t.rating}</span>
              </div>
              <p className="testimonial-quote">&ldquo;{t.text}&rdquo;</p>
              <footer className="testimonial-author-row">
                <span className="testimonial-monogram">{t.name.charAt(0)}</span>
                <span className="testimonial-author-name">{t.name}</span>
              </footer>
            </blockquote>
          ))}
        </div>
      </section>

      {/* ====== SPLIT CTA BAND (#2C3328) ====== */}
      <section className="cta-split-band">
        <div className="cta-split-left">
          <span className="cta-index">05 / KONSULTASI &amp; PEMESANAN</span>
          <h2 className="cta-split-title">Siap Memesan Bunga Impian Anda?</h2>
          <p className="cta-split-desc">
            Hubungi kami sekarang via WhatsApp untuk konsultasi gratis dan pemesanan langsung.
            Tim kami siap membantu membuat momen Anda menjadi lebih istimewa!
          </p>
        </div>

        <div className="cta-split-right">
          <a
            href={getWhatsAppLinkGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp cta-band-btn"
            id="cta-whatsapp-btn"
          >
            <MessageCircle size={16} />
            <span>CHAT WHATSAPP SEKARANG</span>
          </a>
          <Link to="/catalog" className="cta-band-secondary-btn" id="cta-catalog-btn">
            <span>LIHAT KATALOG DULU</span>
            <ArrowRight size={16} />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
