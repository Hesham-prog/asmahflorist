import { Link } from 'react-router-dom'
import { Flower2, Phone, Mail, MapPin, Clock, ArrowUpRight } from 'lucide-react'
import { getWhatsAppLinkGeneral } from '../data/products'
import './Footer.css'

// Instagram SVG icon
const InstagramIcon = ({ size = 16 }) => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" width={size} height={size}>
    <rect x="2" y="2" width="20" height="20" rx="4" ry="4" />
    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
    <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
  </svg>
)

const footerCategories = [
  { num: '01', label: 'Papan Bunga', to: '/catalog?cat=papan' },
  { num: '02', label: 'Bunga Anggrek', to: '/catalog?cat=anggrek' },
  { num: '03', label: 'Bunga Vas', to: '/catalog?cat=vas' },
  { num: '04', label: 'Bouquet', to: '/catalog?cat=bouquet' },
  { num: '05', label: 'Standing Flower', to: '/catalog?cat=standing' },
]

function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="footer">
      <div className="footer-shell">
        <div className="footer-grid">
          {/* Column 00: Brand */}
          <div className="footer-col footer-brand">
            <span className="footer-col-index">00 / BRAND</span>
            <div className="footer-logo">
              <div className="footer-logo-icon">
                <Flower2 size={18} strokeWidth={1.75} />
              </div>
              <div>
                <span className="footer-logo-name">Asmah Florist</span>
                <span className="footer-logo-tagline">FLOWER SPECIALIST</span>
              </div>
            </div>
            <p className="footer-desc">
              Toko bunga pilihan yang menghadirkan rangkaian bunga segar berkualitas tinggi
              untuk setiap momen spesial Anda.
            </p>
            <div className="footer-social">
              <a
                href="https://www.instagram.com/asmahflorist/"
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn"
                id="footer-instagram"
                aria-label="Instagram"
              >
                <InstagramIcon size={16} />
                <span>@asmahflorist</span>
              </a>
              <a
                href={getWhatsAppLinkGeneral()}
                target="_blank"
                rel="noopener noreferrer"
                className="social-btn whatsapp"
                id="footer-whatsapp"
                aria-label="WhatsApp"
              >
                <Phone size={15} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>

          {/* Column 01: Navigasi */}
          <div className="footer-col">
            <span className="footer-col-index">01 / NAVIGASI</span>
            <h4 className="footer-col-title">Peta Situs</h4>
            <ul className="footer-links">
              <li>
                <Link to="/">
                  <span>Beranda</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              <li>
                <Link to="/catalog">
                  <span>Katalog Bunga</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
              <li>
                <Link to="/about">
                  <span>Tentang Kami</span>
                  <ArrowUpRight size={14} />
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 02: Kategori */}
          <div className="footer-col">
            <span className="footer-col-index">02 / KATEGORI</span>
            <h4 className="footer-col-title">Koleksi Bunga</h4>
            <ul className="footer-links">
              {footerCategories.map((cat) => (
                <li key={cat.num}>
                  <Link to={cat.to}>
                    <span className="footer-cat-row">
                      <span className="footer-cat-num">{cat.num}</span>
                      <span>{cat.label}</span>
                    </span>
                    <ArrowUpRight size={14} />
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 03: Kontak & Jam Buka */}
          <div className="footer-col">
            <span className="footer-col-index">03 / KONTAK &amp; JAM BUKA</span>
            <h4 className="footer-col-title">Hubungi Studio</h4>
            <ul className="footer-contact">
              <li>
                <Phone size={15} />
                <a
                  href={getWhatsAppLinkGeneral()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="footer-contact-mono"
                >
                  +62 852-8585-2685
                </a>
              </li>
              <li>
                <Mail size={15} />
                <a href="mailto:asmahflorist@gmail.com">asmahflorist@gmail.com</a>
              </li>
              <li>
                <MapPin size={15} />
                <span>Jakarta, Indonesia</span>
              </li>
            </ul>
            <div className="footer-hours">
              <div className="hours-badge">
                <Clock size={13} />
                <span>JAM OPERASIONAL</span>
              </div>
              <p>Buka 24 Jam — Siap Melayani</p>
              <p>Pengiriman: JABODETABEK &amp; Bandung</p>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="footer-bottom">
          <p>
            &copy; {currentYear} <strong>Asmah Florist</strong>. Semua hak dilindungi.
          </p>
          <p className="footer-meta">
            JAKARTA STUDIO &mdash; FLOWER SPECIALIST
          </p>
        </div>
      </div>
    </footer>
  )
}

export default Footer
