import { useState, useEffect } from 'react'
import { createPortal } from 'react-dom'
import { Flower2, MessageCircle, ChevronLeft, ChevronRight, X } from 'lucide-react'
import { getWhatsAppLink } from '../data/products'
import './ProductCard.css'

const badgeColorMap = {
  red: { bg: '#A63A2E', color: '#FFFFFF' },
  green: { bg: '#3B4D30', color: '#F5F0E6' },
  purple: { bg: '#5B3E6E', color: '#FFFFFF' },
  blue: { bg: '#2E5266', color: '#FFFFFF' },
  orange: { bg: '#9A5B25', color: '#FFFFFF' },
}

const categoryLabelMap = {
  papan: 'Papan Bunga',
  anggrek: 'Bunga Anggrek',
  standing: 'Standing Flower',
  vas: 'Bunga Vas',
  bouquet: 'Bouquet',
}

function ProductCard({ product }) {
  // Support multiple images array or fallback to single image
  const images = (product.images && product.images.length > 0)
    ? product.images
    : (product.image ? [product.image] : [])

  const [currentIdx, setCurrentIdx] = useState(0)
  const [modalIdx, setModalIdx] = useState(0)
  const [imgErrors, setImgErrors] = useState({})
  const [hovered, setHovered] = useState(false)
  const [isModalOpen, setIsModalOpen] = useState(false)
  const [touchStartX, setTouchStartX] = useState(null)
  const [modalTouchStartX, setModalTouchStartX] = useState(null)
  const [isPaused, setIsPaused] = useState(false)

  const badge = badgeColorMap[product.badgeColor] || null
  const hasMultipleImages = images.length > 1
  const indexCode = `AF-${String(product.id).padStart(2, '0')}`
  const categoryLabel = categoryLabelMap[product.category] || product.category
  const showStartingFrom = product.category === 'bouquet' || product.category === 'vas' || product.showMulaiDari

  // Auto-slide effect
  useEffect(() => {
    if (!hasMultipleImages || isPaused || hovered || isModalOpen) return

    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % images.length)
    }, 3500)

    return () => clearInterval(interval)
  }, [hasMultipleImages, isPaused, hovered, isModalOpen, images.length])

  // Lock body scroll and listen for Escape and Arrow keys when modal is open
  useEffect(() => {
    if (!isModalOpen) return

    const originalOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (e) => {
      if (e.key === 'Escape') {
        setIsModalOpen(false)
      } else if (hasMultipleImages && e.key === 'ArrowLeft') {
        setModalIdx((prev) => (prev - 1 + images.length) % images.length)
      } else if (hasMultipleImages && e.key === 'ArrowRight') {
        setModalIdx((prev) => (prev + 1) % images.length)
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = originalOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [isModalOpen, hasMultipleImages, images.length])

  const handlePrev = (e) => {
    e.stopPropagation()
    setCurrentIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleNext = (e) => {
    e.stopPropagation()
    setCurrentIdx((prev) => (prev + 1) % images.length)
  }

  const handleModalPrev = (e) => {
    e.stopPropagation()
    setModalIdx((prev) => (prev - 1 + images.length) % images.length)
  }

  const handleModalNext = (e) => {
    e.stopPropagation()
    setModalIdx((prev) => (prev + 1) % images.length)
  }

  const handleTouchStart = (e) => {
    setTouchStartX(e.touches[0].clientX)
    setIsPaused(true)
  }

  const handleTouchEnd = (e) => {
    if (touchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > 35 && hasMultipleImages) {
      if (diff > 0) {
        setCurrentIdx((prev) => (prev + 1) % images.length)
      } else {
        setCurrentIdx((prev) => (prev - 1 + images.length) % images.length)
      }
    }
    setTouchStartX(null)
    setTimeout(() => setIsPaused(false), 2000)
  }

  const handleModalTouchStart = (e) => {
    setModalTouchStartX(e.touches[0].clientX)
  }

  const handleModalTouchEnd = (e) => {
    if (modalTouchStartX === null) return
    const touchEndX = e.changedTouches[0].clientX
    const diff = modalTouchStartX - touchEndX

    if (Math.abs(diff) > 35 && hasMultipleImages) {
      if (diff > 0) {
        setModalIdx((prev) => (prev + 1) % images.length)
      } else {
        setModalIdx((prev) => (prev - 1 + images.length) % images.length)
      }
    }
    setModalTouchStartX(null)
  }

  const handleCardClick = () => {
    setModalIdx(currentIdx)
    setIsModalOpen(true)
  }

  const activeImage = images[currentIdx] || ''
  const hasCurrentError = imgErrors[currentIdx]

  return (
    <>
      <article
        className="product-card"
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
      >
        {/* Header Bar: Index Code + Solid High-Contrast Badge */}
        <div className="product-card-header">
          <span className="product-index-code">{indexCode}</span>
          {product.badge && badge ? (
            <span
              className="product-status-badge"
              style={{ backgroundColor: badge.bg, color: badge.color }}
            >
              {product.badge}
            </span>
          ) : (
            <span className="product-slide-count">
              {images.length > 1 ? `${currentIdx + 1}/${images.length}` : '01/01'}
            </span>
          )}
        </div>

        {/* Image & Slider Wrapper */}
        <div
          className="product-img-wrapper"
          onClick={handleCardClick}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          role="button"
          tabIndex={0}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault()
              handleCardClick()
            }
          }}
          aria-label={`Lihat detail ${product.name}`}
        >
          {!hasCurrentError && activeImage ? (
            <img
              src={activeImage}
              alt={`${product.name} - ${currentIdx + 1}`}
              className="product-img"
              loading="lazy"
              onError={() => setImgErrors((prev) => ({ ...prev, [currentIdx]: true }))}
            />
          ) : (
            <div className="product-img-fallback">
              <div className="placeholder-content">
                <Flower2 size={36} strokeWidth={1.25} className="fallback-icon" />
                <span className="placeholder-note">Foto segera tersedia</span>
              </div>
            </div>
          )}

          {/* Slider Controls */}
          {hasMultipleImages && (
            <>
              <button
                type="button"
                className="slider-arrow slider-arrow-prev"
                onClick={handlePrev}
                aria-label="Foto Sebelumnya"
              >
                <ChevronLeft size={16} />
              </button>
              <button
                type="button"
                className="slider-arrow slider-arrow-next"
                onClick={handleNext}
                aria-label="Foto Berikutnya"
              >
                <ChevronRight size={16} />
              </button>

              <div className="slider-dots" onClick={(e) => e.stopPropagation()}>
                {images.map((_, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`slider-dot ${idx === currentIdx ? 'active' : ''}`}
                    onClick={(e) => {
                      e.stopPropagation()
                      setCurrentIdx(idx)
                    }}
                    aria-label={`Lihat foto ${idx + 1}`}
                  />
                ))}
              </div>
            </>
          )}
        </div>

        {/* Card Body */}
        <div className="product-info">
          <div className="product-meta-row">
            <span className="product-cat-label">{categoryLabel}</span>
            {hasMultipleImages && (
              <span className="product-photo-counter">
                {String(currentIdx + 1).padStart(2, '0')} / {String(images.length).padStart(2, '0')}
              </span>
            )}
          </div>

          <h3 className="product-name">{product.name}</h3>
          <p className="product-desc">{product.description}</p>

          <div className="product-footer">
            <div className="product-price-block">
              {showStartingFrom && (
                <span className="product-price-label">Mulai dari</span>
              )}
              <span className="product-price">{product.price}</span>
            </div>

            <div className="product-actions">
              <button
                type="button"
                className="product-detail-btn"
                onClick={handleCardClick}
              >
                DETAIL
              </button>
              <a
                href={getWhatsAppLink(product.name, product.price)}
                target="_blank"
                rel="noopener noreferrer"
                className="product-order-btn"
                id={`product-order-${product.id}`}
              >
                PESAN
              </a>
            </div>
          </div>
        </div>
      </article>

      {/* Modal Popup Detail */}
      {isModalOpen && createPortal(
        <div className="product-modal-backdrop" onClick={() => setIsModalOpen(false)}>
          <div className="product-modal-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="product-modal-close"
              onClick={() => setIsModalOpen(false)}
              aria-label="Tutup"
            >
              <X size={18} />
            </button>

            {/* Modal Image Container with Slider */}
            <div
              className="product-modal-img-container"
              onTouchStart={handleModalTouchStart}
              onTouchEnd={handleModalTouchEnd}
            >
              {!imgErrors[modalIdx] && images[modalIdx] ? (
                <img
                  src={images[modalIdx]}
                  alt={`${product.name} - ${modalIdx + 1}`}
                  onError={() => setImgErrors((prev) => ({ ...prev, [modalIdx]: true }))}
                />
              ) : (
                <div className="product-img-fallback modal-fallback">
                  <div className="placeholder-content">
                    <Flower2 size={40} strokeWidth={1.25} className="fallback-icon" />
                    <span className="placeholder-note">Foto segera tersedia</span>
                  </div>
                </div>
              )}

              {hasMultipleImages && (
                <>
                  <button
                    type="button"
                    className="slider-arrow modal-arrow-prev"
                    onClick={handleModalPrev}
                    aria-label="Foto Sebelumnya"
                  >
                    <ChevronLeft size={18} />
                  </button>
                  <button
                    type="button"
                    className="slider-arrow modal-arrow-next"
                    onClick={handleModalNext}
                    aria-label="Foto Berikutnya"
                  >
                    <ChevronRight size={18} />
                  </button>
                  <div className="slider-dots modal-dots">
                    {images.map((_, idx) => (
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
                <span className="product-index-code">{indexCode} / {categoryLabel}</span>
                {product.badge && badge && (
                  <span
                    className="product-status-badge"
                    style={{ backgroundColor: badge.bg, color: badge.color }}
                  >
                    {product.badge}
                  </span>
                )}
              </div>

              <h3>{product.name}</h3>
              <p>{product.description}</p>

              {product.tags && product.tags.length > 0 && (
                <div className="product-tags">
                  {product.tags.map((tag) => (
                    <span key={tag} className="product-tag">
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              <div className="modal-bottom-block">
                <div className="product-price-block">
                  {showStartingFrom && (
                    <span className="product-price-label">Mulai dari</span>
                  )}
                  <span className="product-modal-price">{product.price}</span>
                </div>

                <div className="modal-actions-row">
                  <a
                    href={getWhatsAppLink(product.name, product.price)}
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
                    onClick={() => setIsModalOpen(false)}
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
    </>
  )
}

export default ProductCard
