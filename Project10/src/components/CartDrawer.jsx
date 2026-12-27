import { useEffect, useRef, useState } from 'react';
import { PROMO_CODES, formatINR } from '../data/products';

export default function CartDrawer({
  isOpen,
  cartItems,
  promoCode,
  onApplyPromo,
  onUpdateQty,
  onRemoveItem,
  onCheckout,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [codeInput, setCodeInput] = useState(promoCode || '');
  const [promoFeedback, setPromoFeedback] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const discountRate = PROMO_CODES[promoCode] || 0;
  const discount = Math.round(subtotal * discountRate);
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount === 0 || afterDiscount >= 999 ? 0 : 79;
  const grandTotal = afterDiscount + shipping;

  function handlePromoSubmit(event) {
    event.preventDefault();
    const cleaned = codeInput.trim().toUpperCase();
    if (!cleaned) {
      onApplyPromo('');
      setPromoFeedback('');
      return;
    }

    if (PROMO_CODES[cleaned]) {
      onApplyPromo(cleaned);
      setPromoFeedback(
        `Applied ${cleaned} (${Math.round(PROMO_CODES[cleaned] * 100)}% OFF)!`
      );
    } else {
      setPromoFeedback('Invalid code. Try SHOPNEST15 or WELCOME10.');
    }
  }

  return (
    <dialog
      ref={dialogRef}
      className="cart-drawer-dialog"
      aria-labelledby="cart-drawer-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="drawer-shell">
        <div className="drawer-header">
          <h1 id="cart-drawer-title" className="drawer-title">
            Shopping Cart ({cartItems.reduce((s, i) => s + i.quantity, 0)})
          </h1>
          <button
            type="button"
            className="btn-close-circle"
            onClick={onClose}
            aria-label="Close shopping cart"
            autoFocus
          >
            ✕
          </button>
        </div>

        {cartItems.length === 0 ? (
          <div className="drawer-empty">
            <p className="empty-bag-title">Your ShopNest cart is empty</p>
            <p className="empty-bag-sub">
              Add electronics, fashion, or home essentials to start checking out.
            </p>
            <button type="button" className="btn-primary-lg" onClick={onClose}>
              Browse Products
            </button>
          </div>
        ) : (
          <>
            <div className="drawer-items">
              {cartItems.map((item) => (
                <div key={item.id} className="cart-row">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="cart-thumb"
                    width="72"
                    height="72"
                  />
                  <div className="cart-row-info">
                    <h2 className="cart-item-name">{item.name}</h2>
                    <span className="cart-item-price">
                      {formatINR(item.price)}
                    </span>

                    <div className="cart-row-controls">
                      <div className="card-stepper">
                        <button
                          type="button"
                          className="stepper-btn"
                          onClick={() =>
                            onUpdateQty(item.id, item.quantity - 1)
                          }
                          aria-label={`Decrease ${item.name} quantity`}
                        >
                          −
                        </button>
                        <span className="stepper-val">{item.quantity}</span>
                        <button
                          type="button"
                          className="stepper-btn"
                          onClick={() =>
                            onUpdateQty(item.id, item.quantity + 1)
                          }
                          aria-label={`Increase ${item.name} quantity`}
                        >
                          +
                        </button>
                      </div>

                      <button
                        type="button"
                        className="btn-remove-item"
                        onClick={() => onRemoveItem(item.id)}
                      >
                        Remove
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="drawer-footer">
              <form className="promo-form" onSubmit={handlePromoSubmit}>
                <label htmlFor="promo-input" className="visually-hidden">
                  Promo code
                </label>
                <input
                  id="promo-input"
                  type="text"
                  placeholder="Promo code (SHOPNEST15)"
                  value={codeInput}
                  onChange={(e) => setCodeInput(e.target.value)}
                />
                <button type="submit" className="btn-apply-promo">
                  Apply
                </button>
              </form>
              {promoFeedback && (
                <p className="promo-msg" role="status">
                  {promoFeedback}
                </p>
              )}

              <div className="summary-lines">
                <div className="summary-row">
                  <span>Subtotal</span>
                  <span>{formatINR(subtotal)}</span>
                </div>
                {discount > 0 && (
                  <div className="summary-row text-green">
                    <span>Discount ({promoCode})</span>
                    <span>−{formatINR(discount)}</span>
                  </div>
                )}
                <div className="summary-row">
                  <span>Shipping</span>
                  <span>{shipping === 0 ? 'Free' : formatINR(shipping)}</span>
                </div>
                <div className="summary-row summary-total">
                  <span>Total</span>
                  <span>{formatINR(grandTotal)}</span>
                </div>
              </div>

              <button
                type="button"
                className="btn-primary-lg"
                onClick={onCheckout}
              >
                Proceed to Payment · {formatINR(grandTotal)}
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
