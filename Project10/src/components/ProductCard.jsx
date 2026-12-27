import { formatINR } from '../data/products';

export default function ProductCard({
  product,
  quantityInCart,
  isWishlisted,
  onAddToCart,
  onUpdateQty,
  onToggleWishlist,
  onQuickView,
}) {
  const discountPct = Math.round(
    ((product.mrp - product.price) / product.mrp) * 100
  );

  return (
    <article className="product-card">
      <div className="product-media">
        <button
          type="button"
          className="product-img-btn"
          onClick={() => onQuickView(product)}
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={product.image}
            alt={product.name}
            className="product-img"
            loading="lazy"
            width="360"
            height="270"
          />
        </button>

        {product.badge && <span className="product-badge">{product.badge}</span>}
        {discountPct > 0 && (
          <span className="discount-badge">-{discountPct}%</span>
        )}

        <button
          type="button"
          className={`wishlist-btn ${isWishlisted ? 'active' : ''}`}
          onClick={() => onToggleWishlist(product.id)}
          aria-label={
            isWishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={isWishlisted}
        >
          <svg viewBox="0 0 24 24" fill={isWishlisted ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2" width="17" height="17" aria-hidden="true">
            <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
          </svg>
        </button>
      </div>

      <div className="product-body">
        <div className="product-meta-top">
          <span className="product-cat">{product.category}</span>
          <span className="product-rating">
            ★ {product.rating}{' '}
            <span className="review-count">({product.reviews})</span>
          </span>
        </div>

        <h3 className="product-title">
          <button
            type="button"
            className="title-btn"
            onClick={() => onQuickView(product)}
          >
            {product.name}
          </button>
        </h3>

        <div className="product-footer">
          <div className="price-group">
            <strong className="price-now">{formatINR(product.price)}</strong>
            <span className="price-mrp">{formatINR(product.mrp)}</span>
          </div>

          {quantityInCart > 0 ? (
            <div className="card-stepper" aria-label={`Quantity for ${product.name}`}>
              <button
                type="button"
                className="stepper-btn"
                onClick={() => onUpdateQty(product.id, quantityInCart - 1)}
                aria-label="Decrease quantity"
              >
                −
              </button>
              <span className="stepper-val">{quantityInCart}</span>
              <button
                type="button"
                className="stepper-btn"
                onClick={() => onUpdateQty(product.id, quantityInCart + 1)}
                aria-label="Increase quantity"
              >
                +
              </button>
            </div>
          ) : (
            <button
              type="button"
              className="btn-add-cart"
              onClick={() => onAddToCart(product)}
            >
              Add to Cart
            </button>
          )}
        </div>
      </div>
    </article>
  );
}
