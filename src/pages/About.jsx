import {
  MapPin,
  Phone,
  Mail,
  Clock,
  CheckCircle2,
  Heart,
  Award,
  Users,
  Flower2,
  Gem,
  MessageCircle,
  ArrowUpRight,
} from 'lucide-react'
import { getWhatsAppLinkGeneral } from '../data/products'
import './About.css'

const InstagramIcon = ({ size = 15 }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.6"
    strokeLinecap="round"
    strokeLinejoin="round"
    width={size}
    height={size}
    aria-hidden="true"
  >
    <rect x="2" y="2" width="20" height="20" rx="4" ry="4" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const stats = [
  { num: '500+', label: 'Pelanggan Puas', Icon: Users },
  { num: '2+', label: 'Tahun Pengalaman', Icon: Award },
  { num: '50+', label: 'Jenis Bunga', Icon: Heart },
  { num: '100%', label: 'Bunga Segar', Icon: CheckCircle2 },
]

const values = [
  {
    num: '01',
    Icon: Flower2,
    title: 'Kesegaran',
    desc: 'Setiap bunga dipilih langsung dari kebun terbaik untuk memastikan kesegaran maksimal.',
  },
  {
    num: '02',
    Icon: Gem,
    title: 'Kualitas',
    desc: 'Standard kualitas tinggi yang tidak pernah kami kompromikan untuk kepuasan Anda.',
  },
  {
    num: '03',
    Icon: Heart,
    title: 'Ketulusan',
    desc: 'Setiap rangkaian dibuat dengan tulus dan penuh perhatian seperti untuk keluarga sendiri.',
  },
  {
    num: '04',
    Icon: Clock,
    title: 'Ketepatan',
    desc: 'Pengiriman tepat waktu karena kami tahu setiap momen itu berharga dan tidak bisa diulang.',
  },
]

function About() {
  return (
    <div className="about-page">
      {/* ====== MONOGRAPH HEADER BAND ====== */}
      <section className="about-header-band">
        <div className="about-header-left">
          <span className="about-index-label">03 / TENTANG KAMI &mdash; MONOGRAF</span>
          <h1 className="about-page-title">Kisah di Balik Setiap Bunga</h1>
          <p className="about-page-subtitle">
            Kami bukan sekadar toko bunga. Kami adalah pencerita yang menggunakan bunga
            sebagai bahasa untuk mengungkapkan perasaan terdalam Anda.
          </p>
        </div>

        <div className="about-header-right">
          <div className="about-header-meta-cell">
            <span className="about-meta-key">STUDIO</span>
            <span className="about-meta-val">JAKARTA, INDONESIA</span>
          </div>
          <div className="about-header-meta-cell">
            <span className="about-meta-key">OPERASIONAL</span>
            <span className="about-meta-val">BUKA 24 JAM</span>
          </div>
        </div>
      </section>

      {/* ====== CERITA KAMI (SPLIT 5 COL FOTO + 7 COL NARASI) ====== */}
      <section className="about-story-split">
        {/* Left: 5 Columns Studio Photo */}
        <div className="about-story-media">
          <div className="about-photo-frame">
            <img
              src="/StandingFlowerMixAnggrek1.jpeg"
              alt="Rangkaian Bunga Segar Asmah Florist"
              className="about-photo"
            />
          </div>
          <div className="about-photo-caption">
            <span>FIG. 02 &mdash; ASMAH FLORIST STUDIO</span>
            <span>JAKARTA, INDONESIA</span>
          </div>
        </div>

        {/* Right: 7 Columns Narrative */}
        <div className="about-story-content">
          <div className="about-story-meta">
            <span className="about-story-badge">CERITA KAMI</span>
            <span className="about-story-ref">DOC. 01 / SEJARAH</span>
          </div>

          <h2 className="about-story-title">
            Langkah Kecil yang Dirintis dengan Hati
          </h2>

          <div className="about-story-paragraphs">
            <p>
              Asmah Florist lahir dari kecintaan kami yang mendalam terhadap keindahan alam, khususnya bunga.
              Berdiri sejak lebih dari 2 tahun yang lalu, kami memulai langkah pertama dari sebuah usaha
              kecil yang dirintis dengan penuh semangat dan ketulusan.
            </p>
            <p>
              Meski perjalanan kami masih terbilang muda, setiap pesanan yang datang selalu kami kerjakan
              seperti merangkai bunga untuk keluarga sendiri. Kepercayaan Anda—sekecil apapun acaranya—menjadi
              penyemangat utama bagi kami untuk terus belajar dan bertumbuh memberikan yang terbaik.
            </p>
            <p>
              Melalui karya-karya kami yang sederhana namun bermakna, kami berharap Asmah Florist dapat
              terus hadir membantu Anda merangkai pesan dan kebahagiaan untuk orang-orang tersayang.
            </p>
          </div>

          <div className="about-story-actions">
            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp about-wa-btn"
              id="about-whatsapp-btn"
            >
              <MessageCircle size={16} />
              <span>HUBUNGI KAMI</span>
            </a>
          </div>
        </div>
      </section>

      {/* ====== STATISTIK (4 COL BORDER-COLLAPSED) ====== */}
      <section className="about-stats-section" aria-label="Statistik Asmah Florist">
        <div className="about-stats-grid">
          {stats.map(({ num, label, Icon }, idx) => (
            <div key={label} className="about-stat-cell">
              <div className="about-stat-top">
                <span className="about-stat-code">S.0{idx + 1}</span>
                <Icon size={18} strokeWidth={1.5} className="about-stat-icon" />
              </div>
              <div className="about-stat-num">{num}</div>
              <div className="about-stat-label">{label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* ====== NILAI KAMI (4 COL BERNOMOR 01-04) ====== */}
      <section className="about-values-section">
        <div className="about-section-header">
          <div>
            <span className="about-section-index">01 / NILAI KAMI</span>
            <h2 className="about-section-heading">Komitmen yang Kami Pegang</h2>
            <p className="about-section-lead">
              Nilai-nilai ini menjadi fondasi dari setiap rangkaian bunga yang kami buat
            </p>
          </div>
        </div>

        <div className="about-values-grid">
          {values.map(({ num, Icon, title, desc }) => (
            <article key={num} className="about-value-cell">
              <div className="about-value-top">
                <span className="about-value-num">{num}</span>
                <Icon size={20} strokeWidth={1.5} className="about-value-icon" />
              </div>
              <h3 className="about-value-title">{title}</h3>
              <p className="about-value-desc">{desc}</p>
            </article>
          ))}
        </div>
      </section>

      {/* ====== KONTAK RESMI (SPLIT 2 KOLOM) ====== */}
      <section className="about-contact-section">
        <div className="about-contact-split">
          {/* Left Column: Ajakan + Tombol WA */}
          <div className="about-contact-left">
            <span className="about-contact-index">02 / KONTAK RESMI</span>
            <h2 className="about-contact-title">Informasi Kontak</h2>
            <p className="about-contact-lead">
              Kami siap melayani Anda dengan senang hati untuk konsultasi desain,
              pemesanan mendadak, maupun kebutuhan rangkaian bunga acara spesial Anda.
            </p>

            <div className="about-hours-box">
              <div className="about-hours-header">
                <Clock size={14} />
                <span>JAM OPERASIONAL &amp; AREA PENGIRIMAN</span>
              </div>
              <p className="about-hours-line">Buka 24 Jam &mdash; Siap Melayani</p>
              <p className="about-hours-sub">Pengiriman: JABODETABEK &amp; Bandung</p>
            </div>

            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp about-contact-wa-btn"
              id="about-contact-wa-btn"
            >
              <MessageCircle size={16} />
              <span>CHAT WHATSAPP SEKARANG</span>
            </a>
          </div>

          {/* Right Column: Tabel Baris Kontak */}
          <div className="about-contact-table">
            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="contact-table-row contact-table-link"
              id="contact-phone"
            >
              <div className="contact-row-key">
                <Phone size={15} strokeWidth={1.6} />
                <span>TELEPON / WA</span>
              </div>
              <div className="contact-row-val">
                <span className="contact-mono-val">+62 852-8585-2685</span>
                <ArrowUpRight size={15} className="contact-row-arrow" />
              </div>
            </a>

            <a
              href="mailto:asmahflorist@gmail.com"
              className="contact-table-row contact-table-link"
              id="contact-email"
            >
              <div className="contact-row-key">
                <Mail size={15} strokeWidth={1.6} />
                <span>EMAIL</span>
              </div>
              <div className="contact-row-val">
                <span className="contact-mono-val">asmahflorist@gmail.com</span>
                <ArrowUpRight size={15} className="contact-row-arrow" />
              </div>
            </a>

            <div className="contact-table-row" id="contact-location">
              <div className="contact-row-key">
                <MapPin size={15} strokeWidth={1.6} />
                <span>LOKASI</span>
              </div>
              <div className="contact-row-val">
                <span>Jakarta, Indonesia</span>
              </div>
            </div>

            <a
              href="https://www.instagram.com/asmahflorist/"
              target="_blank"
              rel="noopener noreferrer"
              className="contact-table-row contact-table-link"
              id="contact-instagram"
            >
              <div className="contact-row-key">
                <InstagramIcon size={15} />
                <span>INSTAGRAM</span>
              </div>
              <div className="contact-row-val">
                <span className="contact-mono-val">@asmahflorist</span>
                <ArrowUpRight size={15} className="contact-row-arrow" />
              </div>
            </a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default About
