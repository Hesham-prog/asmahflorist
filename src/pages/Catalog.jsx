import { useState, useMemo, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useSearchParams } from 'react-router-dom'
import {
  Search,
  X,
  LayoutGrid,
  List,
  MessageCircle,
  ArrowUpDown,
  ChevronLeft,
  ChevronRight,
  Flower2,
  RotateCcw,
} from 'lucide-react'
import ProductCard from '../components/ProductCard'
import {
  products,
  categories,
  getWhatsAppLink,
  getWhatsAppLinkGeneral,
} from '../data/products'
import './Catalog.css'

const CATEGORY_ORDER = ['all', 'papan', 'anggrek', 'standing', 'vas', 'bouquet']

const orderedCategories = CATEGORY_ORDER
  .map((id) => categories.find((c) => c.id === id))
  .filter(Boolean)

const categoryLabelMap = {
  papan: 'Papan Bunga',
  anggrek: 'Bunga Anggrek',
  standing: 'Standing Flower',
  vas: 'Bunga Vas',
  bouquet: 'Bouquet',
}

const badgeColorMap = {
  red: { bg: '#A63A2E', color: '#FFFFFF' },
  green: { bg: '#3B4D30', color: '#F5F0E6' },
  purple: { bg: '#5B3E6E', color: '#FFFFFF' },
  blue: { bg: '#2E5266', color: '#FFFFFF' },
  orange: { bg: '#9A5B25', color: '#FFFFFF' },
}

const resolveValidCategory = (catParam) => {
  if (!catParam) return 'all'
  return categories.some((c) => c.id === catParam) ? catParam : 'all'
}

function Catalog() {
  const [searchParams, setSearchParams] = useSearchParams()
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState('default')
  const [viewMode, setViewMode] = useState('grid') // 'grid' | 'index'
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [modalIdx, setModalIdx] = useState(0)
  const [modalImgErrors, setModalImgErrors] = useState({})

  const activeCategory = resolveValidCategory(searchParams.get('cat'))

  const handleCategoryChange = (catId) => {
    const nextParams = new URLSearchParams(searchParams)
    if (catId === 'all') {
      nextParams.delete('cat')
    } else {
      nextParams.set('cat', catId)
    }
    setSearchParams(nextParams)
  }

  // Category counts
  const categoryCounts = useMemo(() => {
    const counts = { all: products.length }
    for (const p of products) {
      counts[p.category] = (counts[p.category] || 0) + 1
    }
    return counts
  }, [])

  // Filtered & sorted products
  const filteredProducts = useMemo(() => {
    let result = [...products]

    if (activeCategory !== 'all') {
      result = result.filter((p) => p.category === activeCategory)
    }

    if (searchQuery.trim()) {
      const q = searchQuery.toLowerCase()
      result = result.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.description.toLowerCase().includes(q) ||
          p.tags.some((t) => t.toLowerCase().includes(q))
      )
    }

    if (sortBy === 'price-asc') result.sort((a, b) => a.priceNum - b.priceNum)
    if (sortBy === 'price-desc') result.sort((a, b) => b.priceNum - a.priceNum)

    return result
  }, [activeCategory, searchQuery, sortBy])

  const clearFilters = () => {
    setSearchQuery('')
    setSortBy('default')
    setSearchParams({})
  }

  const hasFilters = Boolean(searchQuery.trim()) || activeCategory !== 'all' || sortBy !== 'default'

  // Modal helpers for Index (List) view
  const openDetailModal = (product) => {
    setSelectedProduct(product)
    setModalIdx(0)
    setModalImgErrors({})
  }

  const closeDetailModal = () => {
    setSelectedProduct(null)
  }

  const modalImages = useMemo(() => {
    if (!selectedProduct) return []
    if (selectedProduct.images && selectedProduct.images.length > 0) {
      return selectedProduct.images
    }
    return selectedProduct.image ? [selectedProduct.image] : []
  }, [selectedProduct])

  useEffect(() => {
    if (!selectedProduct) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedProduct(null)
      } else if (modalImages.length > 1 && e.key === 'ArrowLeft') {
        setModalIdx((prev) => (prev - 1 + modalImages.length) % modalImages.length)
      } else if (modalImages.length > 1 && e.key === 'ArrowRight') {
        setModalIdx((prev) => (prev + 1) % modalImages.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [selectedProduct, modalImages.length])

  const selectedBadge = selectedProduct ? badgeColorMap[selectedProduct.badgeColor] || null : null
  const selectedShowStartingFrom = selectedProduct
    ? selectedProduct.category === 'bouquet' ||
      selectedProduct.category === 'vas' ||
      selectedProduct.showMulaiDari
    : false

  return (
    <div className="catalog-page">
      {/* ====== HEADER BAND ====== */}
      <section className="catalog-header-band">
        <div className="catalog-header-left">
          <span className="catalog-index-label">
            KATALOG LENGKAP / {products.length} ITEM
          </span>
          <h1 className="catalog-title">Indeks Rangkaian Bunga</h1>
          <p className="catalog-subtitle">
            Temukan rangkaian bunga sempurna untuk setiap momen spesial Anda
          </p>
        </div>

        <div className="catalog-header-right">
          <div className="catalog-meta-cell">
            <span className="catalog-meta-key">TAMPIL</span>
            <span className="catalog-meta-val">
              {String(filteredProducts.length).padStart(2, '0')} / {String(products.length).padStart(2, '0')}
            </span>
          </div>
          <div className="catalog-meta-cell">
            <span className="catalog-meta-key">PENGIRIMAN</span>
            <span className="catalog-meta-val">JABODETABEK &amp; BANDUNG</span>
          </div>
        </div>
      </section>

      {/* ====== TOOLBAR BORDER-COLLAPSED ====== */}
      <section className="catalog-toolbar" aria-label="Pencarian dan pengaturan katalog">
        {/* Search Cell */}
        <div className="toolbar-cell toolbar-search-cell">
          <Search size={16} className="toolbar-search-icon" aria-hidden="true" />
          <input
            type="text"
            placeholder="Cari bunga, bouquet, papan bunga..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="toolbar-search-input"
            id="catalog-search"
            aria-label="Cari produk bunga"
          />
          {searchQuery && (
            <button
              type="button"
              className="toolbar-search-clear"
              onClick={() => setSearchQuery('')}
              aria-label="Hapus pencarian"
            >
              <X size={15} />
            </button>
          )}
        </div>

        {/* Sort Cell */}
        <div className="toolbar-cell toolbar-sort-cell">
          <ArrowUpDown size={14} className="toolbar-sort-icon" aria-hidden="true" />
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="toolbar-sort-select"
            id="catalog-sort"
            aria-label="Urutkan produk"
          >
            <option value="default">Urutkan: Unggulan</option>
            <option value="price-asc">Harga: Terendah</option>
            <option value="price-desc">Harga: Tertinggi</option>
          </select>
        </div>

        {/* View Mode Toggle: Grid / Indeks */}
        <div className="toolbar-cell toolbar-view-cell" role="group" aria-label="Mode tampilan">
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'grid' ? 'active' : ''}`}
            onClick={() => setViewMode('grid')}
            aria-pressed={viewMode === 'grid'}
            id="view-toggle-grid"
          >
            <LayoutGrid size={15} />
            <span>GRID</span>
          </button>
          <button
            type="button"
            className={`view-toggle-btn ${viewMode === 'index' ? 'active' : ''}`}
            onClick={() => setViewMode('index')}
            aria-pressed={viewMode === 'index'}
            id="view-toggle-index"
          >
            <List size={15} />
            <span>INDEKS</span>
          </button>
        </div>

        {/* Reset Filter Cell (shown when filters active) */}
        {hasFilters && (
          <button
            type="button"
            className="toolbar-reset-btn"
            onClick={clearFilters}
            id="clear-filters-btn"
          >
            <RotateCcw size={14} />
            <span>RESET</span>
          </button>
        )}
      </section>

      {/* ====== HAIRLINE CATEGORY TABS ====== */}
      <nav className="catalog-category-bar" aria-label="Kategori produk">
        <div className="catalog-category-tabs">
          {orderedCategories.map((cat) => {
            const count = categoryCounts[cat.id] || 0
            const isActive = activeCategory === cat.id
            return (
              <button
                key={cat.id}
                type="button"
                className={`catalog-cat-tab ${isActive ? 'active' : ''}`}
                onClick={() => handleCategoryChange(cat.id)}
                id={`cat-btn-${cat.id}`}
                aria-pressed={isActive}
              >
                <span className="catalog-cat-label">{cat.label}</span>
                <span className="catalog-cat-count">{String(count).padStart(2, '0')}</span>
              </button>
            )
          })}
        </div>
      </nav>

      {/* ====== STATUS BAR ====== */}
      <div className="catalog-results-bar">
        <span className="catalog-results-count">
          MENAMPILKAN {filteredProducts.length} DARI {products.length} RANGKAIAN
          {activeCategory !== 'all' && ` — ${categoryLabelMap[activeCategory] || activeCategory}`}
        </span>
        {hasFilters && (
          <button type="button" className="catalog-clear-link" onClick={clearFilters}>
            HAPUS SEMUA FILTER
          </button>
        )}
      </div>

      {/* ====== PRODUCT DISPLAY: GRID OR INDEX LIST ====== */}
      {filteredProducts.length > 0 ? (
        viewMode === 'grid' ? (
          <section className="catalog-grid" aria-label="Daftar produk tampilan grid">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </section>
        ) : (
          <section className="catalog-index-view" aria-label="Daftar produk tampilan indeks">
            <div className="index-table-head">
              <span>KODE</span>
              <span>RANGKAIAN</span>
              <span>KATEGORI</span>
              <span className="index-col-price">HARGA</span>
              <span className="index-col-actions">AKSI</span>
            </div>

            <div className="index-table-body">
              {filteredProducts.map((product) => {
                const indexCode = `AF-${String(product.id).padStart(2, '0')}`
                const badge = badgeColorMap[product.badgeColor] || null
                const showStartingFrom =
                  product.category === 'bouquet' ||
                  product.category === 'vas' ||
                  product.showMulaiDari
                const thumb =
                  (product.images && product.images.length > 0 && product.images[0]) ||
                  product.image ||
                  ''

                return (
                  <article key={product.id} className="index-row">
                    <div className="index-cell-code">
                      <span className="index-code-text">{indexCode}</span>
                      {product.badge && badge && (
                        <span
                          className="index-status-badge"
                          style={{ backgroundColor: badge.bg, color: badge.color }}
                        >
                          {product.badge}
                        </span>
                      )}
                    </div>

                    <div
                      className="index-cell-main"
                      onClick={() => openDetailModal(product)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault()
                          openDetailModal(product)
                        }
                      }}
                    >
                      <div className="index-thumb-wrap">
                        {thumb ? (
                          <img
                            src={thumb}
                            alt={product.name}
                            className="index-thumb"
                            loading="lazy"
                          />
                        ) : (
                          <Flower2 size={20} strokeWidth={1.25} className="fallback-icon" />
                        )}
                      </div>
                      <div className="index-main-text">
                        <h3 className="index-product-name">{product.name}</h3>
                        <p className="index-product-desc">{product.description}</p>
                      </div>
                    </div>

                    <div className="index-cell-category">
                      <span className="index-cat-tag">
                        {categoryLabelMap[product.category] || product.category}
                      </span>
                    </div>

                    <div className="index-cell-price">
                      {showStartingFrom && (
                        <span className="index-price-label">Mulai dari</span>
                      )}
                      <span className="index-price-value">{product.price}</span>
                    </div>

                    <div className="index-cell-actions">
                      <button
                        type="button"
                        className="product-detail-btn"
                        onClick={() => openDetailModal(product)}
                      >
                        DETAIL
                      </button>
                      <a
                        href={getWhatsAppLink(product.name, product.price)}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="product-order-btn"
                        id={`index-order-${product.id}`}
                      >
                        PESAN
                      </a>
                    </div>
                  </article>
                )
              })}
            </div>
          </section>
        )
      ) : (
        <section className="catalog-empty-state">
          <div className="catalog-empty-icon">
            <Search size={32} strokeWidth={1.3} />
          </div>
          <span className="catalog-empty-code">HASIL: 00 ITEM</span>
          <h3 className="catalog-empty-title">Produk tidak ditemukan</h3>
          <p className="catalog-empty-desc">
            Coba kata kunci lain atau hubungi kami untuk produk yang Anda cari.
          </p>
          <div className="catalog-empty-actions">
            <button type="button" className="btn-secondary" onClick={clearFilters}>
              RESET FILTER
            </button>
            <a
              href={getWhatsAppLinkGeneral()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-whatsapp"
              id="empty-wa-btn"
            >
              <MessageCircle size={16} />
              <span>TANYA ADMIN</span>
            </a>
          </div>
        </section>
      )}

      {/* ====== CUSTOM ORDER SPLIT BAND ====== */}
      <section className="custom-order-band">
        <div className="custom-order-left">
          <div className="custom-order-brand">
            <img
              src="/logo.png"
              alt="Asmah Florist Logo"
              className="custom-order-logo"
            />
            <span className="custom-order-index">LAYANAN CUSTOM / KONSULTASI</span>
          </div>
          <h2 className="custom-order-title">Ingin Bunga Custom?</h2>
          <p className="custom-order-desc">
            Kami siap membuat rangkaian bunga sesuai tema, warna, dan budget Anda!
          </p>
        </div>

        <div className="custom-order-right">
          <a
            href={getWhatsAppLinkGeneral()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-whatsapp custom-order-wa-btn"
            id="custom-order-btn"
          >
            <MessageCircle size={16} />
            <span>KONSULTASI GRATIS</span>
          </a>
          <span className="custom-order-note">
            OP. 24 JAM &mdash; RESPON CEPAT VIA WHATSAPP
          </span>
        </div>
      </section>

      {/* ====== DETAIL MODAL FOR INDEX VIEW ====== */}
      {selectedProduct &&
        createPortal(
          <div className="product-modal-backdrop" onClick={closeDetailModal}>
            <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
              <button
                type="button"
                className="product-modal-close"
                onClick={closeDetailModal}
                aria-label="Tutup"
              >
                <X size={18} />
              </button>

              <div className="product-modal-img-container">
                {!modalImgErrors[modalIdx] && modalImages[modalIdx] ? (
                  <img
                    src={modalImages[modalIdx]}
                    alt={`${selectedProduct.name} - ${modalIdx + 1}`}
                    onError={() =>
                      setModalImgErrors((prev) => ({ ...prev, [modalIdx]: true }))
                    }
                  />
                ) : (
                  <div className="product-img-fallback modal-fallback">
                    <div className="placeholder-content">
                      <Flower2 size={40} strokeWidth={1.25} className="fallback-icon" />
                      <span className="placeholder-note">Foto segera tersedia</span>
                    </div>
                  </div>
                )}

                {modalImages.length > 1 && (
                  <>
                    <button
                      type="button"
                      className="slider-arrow modal-arrow-prev"
                      onClick={() =>
                        setModalIdx(
                          (prev) => (prev - 1 + modalImages.length) % modalImages.length
                        )
                      }
                      aria-label="Foto Sebelumnya"
                    >
                      <ChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="slider-arrow modal-arrow-next"
                      onClick={() =>
                        setModalIdx((prev) => (prev + 1) % modalImages.length)
                      }
                      aria-label="Foto Berikutnya"
                    >
                      <ChevronRight size={18} />
                    </button>
                    <div className="slider-dots modal-dots">
                      {modalImages.map((_, idx) => (
                        <button
                          key={idx}
                          type="button"
                          className={`slider-dot ${idx === modalIdx ? 'active' : ''}`}
                          onClick={() => setModalIdx(idx)}
                          aria-label={`Slide ${idx + 1}`}
                        />
                      ))}
                    </div>
                  </>
                )}
              </div>

              <div className="product-modal-details">
                <div className="modal-meta-top">
                  <span className="product-index-code">
                    AF-{String(selectedProduct.id).padStart(2, '0')} /{' '}
                    {categoryLabelMap[selectedProduct.category] || selectedProduct.category}
                  </span>
                  {selectedProduct.badge && selectedBadge && (
                    <span
                      className="product-status-badge"
                      style={{
                        backgroundColor: selectedBadge.bg,
                        color: selectedBadge.color,
                      }}
                    >
                      {selectedProduct.badge}
                    </span>
                  )}
                </div>

                <h3>{selectedProduct.name}</h3>
                <p>{selectedProduct.description}</p>

                {selectedProduct.tags && selectedProduct.tags.length > 0 && (
                  <div className="product-tags">
                    {selectedProduct.tags.map((tag) => (
                      <span key={tag} className="product-tag">
                        {tag}
                      </span>
                    ))}
                  </div>
                )}

                <div className="modal-bottom-block">
                  <div className="product-price-block">
                    {selectedShowStartingFrom && (
                      <span className="product-price-label">Mulai dari</span>
                    )}
                    <span className="product-modal-price">{selectedProduct.price}</span>
                  </div>

                  <div className="modal-actions-row">
                    <a
                      href={getWhatsAppLink(selectedProduct.name, selectedProduct.price)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-whatsapp modal-order-btn"
                    >
                      <MessageCircle size={16} />
                      Pesan via WhatsApp
                    </a>
                    <button
                      type="button"
                      className="modal-secondary-close-btn"
                      onClick={closeDetailModal}
                    >
                      Tutup
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  )
}

export default Catalog
