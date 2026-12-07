import { Link } from 'react-router-dom'
import { Home, ShoppingBag } from 'lucide-react'
import './NotFound.css'

function NotFound() {
  return (
    <div className="not-found-page page-wrapper page-wrapper-offset">
      <div className="container not-found-container">
        <div className="not-found-card glass-card animate-fade-up">
          <span className="badge badge-pink">404 • Halaman Tidak Ditemukan</span>

          <div className="not-found-code" aria-hidden="true">
            4<span className="not-found-flower">🌸</span>4
          </div>

          <h1 className="not-found-title">
            Ups, Halaman yang Anda Cari Tidak Ditemukan
          </h1>

          <div className="divider-sage" />

          <p className="not-found-desc">
            Maaf, tautan yang Anda tuju mungkin sudah dipindahkan, dihapus, atau
            alamat URL yang dimasukkan kurang tepat. Yuk kembali menjelajahi
            rangkaian bunga segar kami!
          </p>

          <div className="not-found-actions">
            <Link to="/" className="btn-primary" id="not-found-home-btn">
              <Home size={18} />
              Kembali ke Beranda
            </Link>
            <Link to="/catalog" className="btn-secondary" id="not-found-catalog-btn">
              <ShoppingBag size={18} />
              Lihat Katalog
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}

export default NotFound
