import { useEffect, useRef, useState } from 'react';
import { PROMO_CODES, formatINR } from '../data/products';

function formatCardNumber(value) {
  const digits = value.replace(/\D/g, '').slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, '$1 ');
}

function formatExpiry(value) {
  const digits = value.replace(/\D/g, '').slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function CheckoutModal({
  isOpen,
  user,
  cartItems,
  promoCode,
  onOrderPlaced,
  onClose,
}) {
  const dialogRef = useRef(null);
  const [step, setStep] = useState('shipping'); // 'shipping' | 'payment' | 'processing' | 'receipt'
  const [paymentMethod, setPaymentMethod] = useState('upi'); // 'upi' | 'card' | 'cod'

  // Shipping fields
  const [fullName, setFullName] = useState(user?.name || '');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [pincode, setPincode] = useState('');

  // Payment fields
  const [upiId, setUpiId] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvv, setCardCvv] = useState('');
  const [cardName, setCardName] = useState(user?.name || '');
  const [error, setError] = useState('');
  const [receipt, setReceipt] = useState(null);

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
  const discount = Math.round(subtotal * (PROMO_CODES[promoCode] || 0));
  const afterDiscount = subtotal - discount;
  const shipping = afterDiscount === 0 || afterDiscount >= 999 ? 0 : 79;
  const grandTotal = afterDiscount + shipping;

  function handleShippingNext(event) {
    event.preventDefault();
    setError('');
    if (
      !fullName.trim() ||
      phone.trim().length < 10 ||
      !address.trim() ||
      !city.trim() ||
      pincode.trim().length < 6
    ) {
      setError('Please complete all shipping fields with a valid 10-digit phone and 6-digit pincode.');
      return;
    }
    setStep('payment');
  }

  function handlePayNow(event) {
    event.preventDefault();
    setError('');

    if (paymentMethod === 'upi') {
      if (!upiId.includes('@') || upiId.trim().length < 5) {
        setError('Please enter a valid UPI ID (e.g., piyush@okaxis).');
        return;
      }
    } else if (paymentMethod === 'card') {
      const rawDigits = cardNumber.replace(/\s/g, '');
      if (rawDigits.length < 16 || cardExpiry.length < 5 || cardCvv.length < 3 || !cardName.trim()) {
        setError('Please enter a valid 16-digit card number, MM/YY expiry, CVV, and cardholder name.');
        return;
      }
    }

    setStep('processing');
    setTimeout(() => {
      const orderId = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
      const txnId =
        paymentMethod === 'cod'
          ? 'COD-DUE-ON-DELIVERY'
          : `PAY_${Date.now().toString(36).toUpperCase()}`;

      const methodLabel =
        paymentMethod === 'upi'
          ? `UPI (${upiId.trim()})`
          : paymentMethod === 'card'
          ? `Card (•••• ${cardNumber.slice(-4)})`
          : 'Cash on Delivery';

      const confirmedOrder = {
        id: orderId,
        transactionId: txnId,
        date: new Date().toLocaleString(),
        customerName: fullName.trim(),
        customerEmail: user?.email || 'guest@shopnest.com',
        shippingAddress: `${address.trim()}, ${city.trim()} - ${pincode.trim()}`,
        paymentMethod: methodLabel,
        paymentStatus: paymentMethod === 'cod' ? 'Confirmed (COD)' : 'Paid',
        total: grandTotal,
        items: cartItems.map((i) => ({
          id: i.id,
          name: i.name,
          quantity: i.quantity,
          price: i.price,
        })),
      };

      setReceipt(confirmedOrder);
      setStep('receipt');
      onOrderPlaced(confirmedOrder);
    }, 1200);
  }

  return (
    <dialog
      ref={dialogRef}
      className="shop-dialog checkout-dialog"
      aria-labelledby="checkout-title"
      closedby="closerequest"
      onClose={onClose}
    >
      <div className="modal-pad">
        <div className="modal-top">
          <h1 id="checkout-title" className="modal-heading">
            {step === 'receipt' ? 'Payment Confirmed' : 'Secure Checkout'}
          </h1>
          <button
            type="button"
            className="btn-close-circle"
            onClick={onClose}
            aria-label="Close checkout"
          >
            ✕
          </button>
        </div>

        {step !== 'receipt' && step !== 'processing' && (
          <div className="checkout-steps">
            <span className={step === 'shipping' ? 'active' : 'done'}>
              1. Shipping
            </span>
            <span className="step-sep">›</span>
            <span className={step === 'payment' ? 'active' : ''}>
              2. Payment ({formatINR(grandTotal)})
            </span>
          </div>
        )}

        {error && (
          <div className="form-error" role="alert" aria-live="polite">
            {error}
          </div>
        )}

        {step === 'shipping' && (
          <form className="checkout-form" onSubmit={handleShippingNext}>
            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="ship-name">Full Name</label>
                <input
                  id="ship-name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  autoComplete="name"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="ship-phone">Phone Number</label>
                <input
                  id="ship-phone"
                  type="tel"
                  inputMode="tel"
                  placeholder="9876543210"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  autoComplete="tel"
                  required
                />
              </div>
            </div>

            <div className="form-group">
              <label htmlFor="ship-addr">Street Address</label>
              <input
                id="ship-addr"
                type="text"
                placeholder="Flat 204, MG Road"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                autoComplete="street-address"
                required
              />
            </div>

            <div className="form-row-2">
              <div className="form-group">
                <label htmlFor="ship-city">City</label>
                <input
                  id="ship-city"
                  type="text"
                  placeholder="Nagpur"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  autoComplete="address-level2"
                  required
                />
              </div>
              <div className="form-group">
                <label htmlFor="ship-pin">Pincode</label>
                <input
                  id="ship-pin"
                  type="text"
                  inputMode="numeric"
                  placeholder="440001"
                  maxLength={6}
                  value={pincode}
                  onChange={(e) => setPincode(e.target.value)}
                  autoComplete="postal-code"
                  required
                />
              </div>
            </div>

            <button type="submit" className="btn-primary-lg">
              Continue to Payment
            </button>
          </form>
        )}

        {step === 'payment' && (
          <form className="checkout-form" onSubmit={handlePayNow}>
            <div className="pay-methods" role="radiogroup" aria-label="Payment method">
              <button
                type="button"
                className={`pay-option ${paymentMethod === 'upi' ? 'active' : ''}`}
                onClick={() => {
                  setPaymentMethod('upi');
                  setError('');
                }}
              >
                <strong>UPI / QR</strong>
                <span>GPay, PhonePe, Paytm</span>
              </button>

              <button
                type="button"
                className={`pay-option ${paymentMethod === 'card' ? 'active' : ''}`}
                onClick={() => {
                  setPaymentMethod('card');
                  setError('');
                }}
              >
                <strong>Card</strong>
                <span>Visa, Mastercard, RuPay</span>
              </button>

              <button
                type="button"
                className={`pay-option ${paymentMethod === 'cod' ? 'active' : ''}`}
                onClick={() => {
                  setPaymentMethod('cod');
                  setError('');
                }}
              >
                <strong>Cash on Delivery</strong>
                <span>Pay at doorstep</span>
              </button>
            </div>

            {paymentMethod === 'upi' && (
              <div className="pay-box">
                <div className="form-group">
                  <label htmlFor="upi-id">Enter UPI ID</label>
                  <input
                    id="upi-id"
                    type="text"
                    placeholder="yourname@okaxis"
                    value={upiId}
                    onChange={(e) => setUpiId(e.target.value)}
                    spellCheck={false}
                    required
                  />
                </div>
                <p className="pay-hint">
                  Instant verification via ShopNest Secure Pay Gateway.
                </p>
              </div>
            )}

            {paymentMethod === 'card' && (
              <div className="pay-box">
                <div className="form-group">
                  <label htmlFor="card-num">Card Number</label>
                  <input
                    id="card-num"
                    type="text"
                    inputMode="numeric"
                    placeholder="4532 8910 2345 6789"
                    value={cardNumber}
                    onChange={(e) =>
                      setCardNumber(formatCardNumber(e.target.value))
                    }
                    autoComplete="cc-number"
                    required
                  />
                </div>
                <div className="form-row-2">
                  <div className="form-group">
                    <label htmlFor="card-exp">Expiry (MM/YY)</label>
                    <input
                      id="card-exp"
                      type="text"
                      inputMode="numeric"
                      placeholder="09/29"
                      value={cardExpiry}
                      onChange={(e) =>
                        setCardExpiry(formatExpiry(e.target.value))
                      }
                      autoComplete="cc-exp"
                      required
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="card-cvv">CVV</label>
                    <input
                      id="card-cvv"
                      type="password"
                      inputMode="numeric"
                      placeholder="123"
                      maxLength={4}
                      value={cardCvv}
                      onChange={(e) =>
                        setCardCvv(e.target.value.replace(/\D/g, ''))
                      }
                      autoComplete="cc-csc"
                      required
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="card-holder">Name on Card</label>
                  <input
                    id="card-holder"
                    type="text"
                    value={cardName}
                    onChange={(e) => setCardName(e.target.value)}
                    autoComplete="cc-name"
                    required
                  />
                </div>
              </div>
            )}

            {paymentMethod === 'cod' && (
              <div className="pay-box">
                <p className="pay-hint">
                  Pay <strong>{formatINR(grandTotal)}</strong> via cash or UPI QR
                  when your order arrives at {city || 'your address'}.
                </p>
              </div>
            )}

            <div className="checkout-btn-row">
              <button
                type="button"
                className="btn-outline"
                onClick={() => setStep('shipping')}
              >
                ← Back
              </button>
              <button type="submit" className="btn-primary-lg flex-1">
                {paymentMethod === 'cod'
                  ? `Place Order · ${formatINR(grandTotal)}`
                  : `Pay ${formatINR(grandTotal)}`}
              </button>
            </div>
          </form>
        )}

        {step === 'processing' && (
          <div className="processing-box" role="status">
            <div className="spinner" aria-hidden="true" />
            <h2>Processing Payment...</h2>
            <p>Connecting securely to ShopNest Payment Gateway.</p>
          </div>
        )}

        {step === 'receipt' && receipt && (
          <div className="receipt-box">
            <div className="receipt-check" aria-hidden="true">
              ✓
            </div>
            <h2>Thank you, {receipt.customerName}!</h2>
            <p className="receipt-sub">
              Your order has been placed successfully.
            </p>

            <div className="receipt-details">
              <div>
                <span>Order ID</span>
                <strong>{receipt.id}</strong>
              </div>
              <div>
                <span>Payment Ref</span>
                <strong>{receipt.transactionId}</strong>
              </div>
              <div>
                <span>Method</span>
                <strong>{receipt.paymentMethod}</strong>
              </div>
              <div>
                <span>Amount</span>
                <strong>{formatINR(receipt.total)}</strong>
              </div>
            </div>

            <button type="button" className="btn-primary-lg" onClick={onClose}>
              Continue Shopping
            </button>
          </div>
        )}
      </div>
    </dialog>
  );
}
