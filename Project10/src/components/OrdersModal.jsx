import { useEffect, useRef } from 'react';
import { formatINR } from '../data/products';

export default function OrdersModal({ isOpen, orders, onClose }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) {
      dialog.showModal();
    } else if (!isOpen && dialog.open) {
      dialog.close();
    }
  }, [isOpen]);

  return (
    <dialog
      ref={dialogRef}
      className="shop-dialog orders-dialog"
      aria-labelledby="orders-modal-title"
      closedby="any"
      onClose={onClose}
    >
      <div className="modal-pad">
        <div className="modal-top">
          <h1 id="orders-modal-title" className="modal-heading">
            My Orders ({orders.length})
          </h1>
          <button
            type="button"
            className="btn-close-circle"
            onClick={onClose}
            aria-label="Close orders"
            autoFocus
          >
            ✕
          </button>
        </div>

        {orders.length === 0 ? (
          <p className="orders-empty">
            You haven&apos;t placed any orders yet. Complete a checkout to see
            your payment receipt here.
          </p>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article key={order.id} className="order-card">
                <div className="order-head">
                  <div>
                    <strong>{order.id}</strong>
                    <span className="order-date">{order.date}</span>
                  </div>
                  <span className="order-status-pill">
                    {order.paymentStatus}
                  </span>
                </div>

                <ul className="order-items-mini">
                  {order.items.map((item) => (
                    <li key={item.id}>
                      <span>
                        {item.name} × {item.quantity}
                      </span>
                      <span>{formatINR(item.price * item.quantity)}</span>
                    </li>
                  ))}
                </ul>

                <div className="order-foot">
                  <span>
                    {order.paymentMethod} · Ref: {order.transactionId}
                  </span>
                  <strong>Total: {formatINR(order.total)}</strong>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </dialog>
  );
}
