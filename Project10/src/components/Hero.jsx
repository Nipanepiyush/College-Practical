import { useEffect, useState } from 'react';
import { PRODUCTS, formatINR } from '../data/products';

const BANNER_SLIDES = [
  {
    id: 'slide-1',
    eyebrow: 'New Season Collection 2026',
    title: 'Everyday Essentials, Thoughtfully Curated.',
    subtitle:
      'Discover modern electronics, timeless fashion, and home pieces crafted for comfort and style—delivered fast with secure checkout.',
    ctaLabel: 'Explore Electronics',
    category: 'Electronics',
    bgGradient: 'linear-gradient(135deg, #fff7ed 0%, #f3f1ec 55%, #eff6ff 100%)',
    product: PRODUCTS[0],
  },
  {
    id: 'slide-2',
    eyebrow: 'Fashion & Streetwear Drop',
    title: 'Minimalist Style Built for Everyday Motion.',
    subtitle:
      'Step out in breathable knit sneakers, structured leather totes, and heavyweight organic cotton hoodies—flat 15% off with SHOPNEST15.',
    ctaLabel: 'Shop Fashion',
    category: 'Fashion',
    bgGradient: 'linear-gradient(135deg, #fef2f2 0%, #fff7ed 55%, #fefce8 100%)',
    product: PRODUCTS[4],
  },
  {
    id: 'slide-3',
    eyebrow: 'Warm Spaces · Home & Living',
    title: 'Elevate Your Desk & Morning Rituals.',
    subtitle:
      'From Nordic ceramic ambient lamps to artisan pour-over coffee sets and soy candles, transform your space effortlessly.',
    ctaLabel: 'Shop Home & Living',
    category: 'Home & Living',
    bgGradient: 'linear-gradient(135deg, #ecfdf5 0%, #f3f1ec 55%, #fffbeb 100%)',
    product: PRODUCTS[2],
  },
  {
    id: 'slide-4',
    eyebrow: 'Signature Timepieces & Gear',
    title: 'Refined Accessories for Work and Travel.',
    subtitle:
      'Sapphire-glass chronographs, polarized UV400 frames, and weather-repellent travel backpacks ready for every journey.',
    ctaLabel: 'Shop Accessories',
    category: 'Accessories',
    bgGradient: 'linear-gradient(135deg, #eff6ff 0%, #f5f3ff 55%, #faf9f6 100%)',
    product: PRODUCTS[3],
  },
];

export default function Hero({ onShopCategory, onQuickView }) {
  const [activeSlide, setActiveSlide] = useState(0);
  const [paused, setPaused] = useState(false);

  // Automatically slide to the next banner every 5 seconds
  useEffect(() => {
    if (paused) return;

    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
    }, 5000);

    return () => clearInterval(timer);
  }, [paused]);

  const currentSlide = BANNER_SLIDES[activeSlide];

  function handlePrev() {
    setActiveSlide((prev) =>
      prev === 0 ? BANNER_SLIDES.length - 1 : prev - 1
    );
  }

  function handleNext() {
    setActiveSlide((prev) => (prev + 1) % BANNER_SLIDES.length);
  }

  return (
    <section
      className="hero-section"
      style={{ background: currentSlide.bgGradient }}
      aria-roledescription="carousel"
      aria-label="Featured promotions"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      <div className="hero-viewport">
        <div
          className="hero-track"
          style={{ transform: `translateX(-${activeSlide * 100}%)` }}
        >
          {BANNER_SLIDES.map((slide) => (
            <div className="hero-slide-grid" key={slide.id}>
              <div className="hero-copy">
                <span className="hero-eyebrow">{slide.eyebrow}</span>
                <h1 className="hero-title">{slide.title}</h1>
                <p className="hero-subtitle">{slide.subtitle}</p>

                <div className="hero-cta-row">
                  <a
                    href="#catalog"
                    className="btn-hero-primary"
                    onClick={(e) => {
                      e.preventDefault();
                      onShopCategory(slide.category);
                    }}
                  >
                    {slide.ctaLabel}
                  </a>
                  <button
                    type="button"
                    className="btn-hero-secondary"
                    onClick={() => onQuickView(slide.product)}
                  >
                    View Featured Drop
                  </button>
                </div>

                <div className="hero-trust-row">
                  <span>✓ Secure UPI &amp; Card Payments</span>
                  <span>✓ Free Shipping ₹999+</span>
                  <span>✓ 7-Day Easy Returns</span>
                </div>
              </div>

              <div className="hero-visual">
                <div className="hero-spotlight-card">
                  <span className="spotlight-pill">Featured Drop</span>
                  <img
                    src={slide.product.image}
                    alt={slide.product.name}
                    className="spotlight-img"
                    width="420"
                    height="320"
                    fetchPriority="high"
                  />
                  <div className="spotlight-meta">
                    <div>
                      <span className="spotlight-cat">
                        {slide.product.category}
                      </span>
                      <h2 className="spotlight-title">{slide.product.name}</h2>
                    </div>
                    <div className="spotlight-price-wrap">
                      <span className="spotlight-price">
                        {formatINR(slide.product.price)}
                      </span>
                      <button
                        type="button"
                        className="btn-spotlight"
                        onClick={() => onQuickView(slide.product)}
                      >
                        Quick View
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Carousel Controls */}
      <div className="hero-carousel-controls">
        <div className="hero-dots" role="tablist" aria-label="Banner slides">
          {BANNER_SLIDES.map((s, idx) => (
            <button
              key={s.id}
              type="button"
              role="tab"
              aria-selected={idx === activeSlide}
              aria-label={`Show banner ${idx + 1}: ${s.eyebrow}`}
              className={`hero-dot ${idx === activeSlide ? 'active' : ''}`}
              onClick={() => setActiveSlide(idx)}
            />
          ))}
        </div>

        <div className="hero-arrows">
          <button
            type="button"
            className="hero-arrow-btn"
            onClick={handlePrev}
            aria-label="Previous banner"
          >
            ‹
          </button>
          <button
            type="button"
            className="hero-arrow-btn"
            onClick={handleNext}
            aria-label="Next banner"
          >
            ›
          </button>
        </div>
      </div>
    </section>
  );
}
