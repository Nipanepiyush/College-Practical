import { useEffect, useRef } from 'react';
import { formatINR } from '../data/products';

export default function ProductModal({
  product,
  quantityInCart,
  onAddToCart,
  onUpdateQty,
  onClose,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (product && !dialog.open) {
      dialog.showModal();
    } else if (!product && dialog.open) {
      dialog.close();
    }
  }, [product]);

  if (!product) {
    return (
      <dialog ref={dialogRef} className="shop-dialog" onClose={onClose} />
    );
  }

  return (
    <dialog
      ref={dialogRef}
      className="shop-dialog product-modal"
      aria-labelledby="quickview-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="qv-layout">
        <div className="qv-media">
          <img
            src={product.image}
            alt={product.name}
            className="qv-img"
            width="420"
            height="360"
          />
        </div>

        <div className="qv-body">
          <div className="qv-head">
            <span className="product-cat">{product.category}</span>
            <button
              type="button"
              className="btn-close-circle"
              onClick={onClose}
              aria-label="Close product details"
              autoFocus
            >
              ✕
            </button>
          </div>

          <h1 id="quickview-title" className="qv-title">
            {product.name}
          </h1>

          <div className="qv-rating">
            ★ {product.rating} · {product.reviews} verified reviews
          </div>

          <div className="qv-price-row">
            <strong className="qv-price">{formatINR(product.price)}</strong>
            <span className="price-mrp">{formatINR(product.mrp)}</span>
          </div>

          <p className="qv-desc">{product.description}</p>

          <ul className="qv-highlights">
            {product.highlights.map((item) => (
              <li key={item}>✓ {item}</li>
            ))}
          </ul>

          <div className="qv-actions">
            {quantityInCart > 0 ? (
              <div className="card-stepper stepper-lg">
                <button
                  type="button"
                  className="stepper-btn"
                  onClick={() => onUpdateQty(product.id, quantityInCart - 1)}
                  aria-label="Decrease quantity"
                >
                  −
                </button>
                <span className="stepper-val">{quantityInCart} in cart</span>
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
                className="btn-primary-lg"
                onClick={() => onAddToCart(product)}
              >
                Add to Cart — {formatINR(product.price)}
              </button>
            )}
          </div>
        </div>
      </div>
    </dialog>
  );
}
