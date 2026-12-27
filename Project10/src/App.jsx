import { useEffect, useMemo, useState } from 'react';
import { CATEGORIES, PRODUCTS } from './data/products';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import ProductCard from './components/ProductCard';
import ProductModal from './components/ProductModal';
import AuthModal from './components/AuthModal';
import CartDrawer from './components/CartDrawer';
import CheckoutModal from './components/CheckoutModal';
import OrdersModal from './components/OrdersModal';
import './App.css';

const KEYS = {
  users: 'shopnest_users_v1',
  session: 'shopnest_session_v1',
  cart: 'shopnest_cart_v1',
  wishlist: 'shopnest_wishlist_v1',
  orders: 'shopnest_orders_v1',
};

const DEFAULT_USERS = [
  {
    id: 'u-demo',
    name: 'Piyush Nipane',
    email: 'demo@shopnest.com',
    password: 'shopnest123',
  },
];

function readStorage(key, fallback) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [registeredUsers, setRegisteredUsers] = useState(() =>
    readStorage(KEYS.users, DEFAULT_USERS)
  );
  const [user, setUser] = useState(() => readStorage(KEYS.session, null));
  const [cart, setCart] = useState(() => readStorage(KEYS.cart, []));
  const [wishlist, setWishlist] = useState(() => readStorage(KEYS.wishlist, []));
  const [orders, setOrders] = useState(() => readStorage(KEYS.orders, []));

  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [sortBy, setSortBy] = useState('featured');
  const [showWishlistOnly, setShowWishlistOnly] = useState(false);
  const [promoCode, setPromoCode] = useState('');

  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [authModalState, setAuthModalState] = useState({
    open: false,
    mode: 'login',
  });
  const [cartOpen, setCartOpen] = useState(false);
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [pendingCheckout, setPendingCheckout] = useState(false);
  const [toast, setToast] = useState('');

  useEffect(() => {
    localStorage.setItem(KEYS.users, JSON.stringify(registeredUsers));
  }, [registeredUsers]);

  useEffect(() => {
    if (user) {
      localStorage.setItem(KEYS.session, JSON.stringify(user));
    } else {
      localStorage.removeItem(KEYS.session);
    }
  }, [user]);

  useEffect(() => {
    localStorage.setItem(KEYS.cart, JSON.stringify(cart));
  }, [cart]);

  useEffect(() => {
    localStorage.setItem(KEYS.wishlist, JSON.stringify(wishlist));
  }, [wishlist]);

  useEffect(() => {
    localStorage.setItem(KEYS.orders, JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    if (!toast) return;
    const t = setTimeout(() => setToast(''), 3200);
    return () => clearTimeout(t);
  }, [toast]);

  const filteredProducts = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = PRODUCTS.filter((p) => {
      if (showWishlistOnly && !wishlist.includes(p.id)) return false;
      if (selectedCategory !== 'All' && p.category !== selectedCategory) {
        return false;
      }
      if (
        q &&
        !p.name.toLowerCase().includes(q) &&
        !p.category.toLowerCase().includes(q) &&
        !p.description.toLowerCase().includes(q)
      ) {
        return false;
      }
      return true;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.price - b.price);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.price - a.price);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, searchQuery, sortBy, showWishlistOnly, wishlist]);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  function getQtyInCart(productId) {
    return cart.find((i) => i.id === productId)?.quantity || 0;
  }

  function handleAddToCart(product) {
    setCart((prev) => {
      const existing = prev.find((i) => i.id === product.id);
      if (existing) {
        return prev.map((i) =>
          i.id === product.id ? { ...i, quantity: i.quantity + 1 } : i
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setToast(`Added "${product.name}" to cart`);
  }

  function handleUpdateQty(productId, nextQty) {
    if (nextQty <= 0) {
      setCart((prev) => prev.filter((i) => i.id !== productId));
      return;
    }
    setCart((prev) =>
      prev.map((i) => (i.id === productId ? { ...i, quantity: nextQty } : i))
    );
  }

  function handleRemoveFromCart(productId) {
    setCart((prev) => prev.filter((i) => i.id !== productId));
  }

  function handleToggleWishlist(productId) {
    setWishlist((prev) => {
      const exists = prev.includes(productId);
      setToast(exists ? 'Removed from wishlist' : 'Saved to wishlist');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  }

  function handleProceedToCheckout() {
    setCartOpen(false);
    if (!user) {
      setPendingCheckout(true);
      setAuthModalState({ open: true, mode: 'login' });
      setToast('Please sign in to proceed to payment.');
      return;
    }
    setCheckoutOpen(true);
  }

  function handleLoginSuccess(loggedInUser) {
    setUser(loggedInUser);
    setAuthModalState({ open: false, mode: 'login' });
    setToast(`Welcome back, ${loggedInUser.name}!`);
    if (pendingCheckout) {
      setPendingCheckout(false);
      setCheckoutOpen(true);
    }
  }

  function handleRegisterSuccess(newUser) {
    setRegisteredUsers((prev) => [...prev, newUser]);
    setUser(newUser);
    setAuthModalState({ open: false, mode: 'login' });
    setToast(`Account created! Welcome, ${newUser.name}.`);
    if (pendingCheckout) {
      setPendingCheckout(false);
      setCheckoutOpen(true);
    }
  }

  function handleOrderPlaced(order) {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode('');
  }

  return (
    <div className="store-app">
      <Navbar
        selectedCategory={selectedCategory}
        onSelectCategory={(cat) => {
          setShowWishlistOnly(false);
          setSelectedCategory(cat);
        }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        cartCount={cartCount}
        wishlistCount={wishlist.length}
        user={user}
        onOpenCart={() => setCartOpen(true)}
        onOpenAuth={(mode) => setAuthModalState({ open: true, mode })}
        onOpenOrders={() => setOrdersOpen(true)}
        onLogout={() => {
          setUser(null);
          setToast('Signed out of ShopNest.');
        }}
        onToggleWishlistOnly={() => setShowWishlistOnly((prev) => !prev)}
        showWishlistOnly={showWishlistOnly}
      />

      {toast && (
        <div className="toast-floating" role="status" aria-live="polite">
          {toast}
        </div>
      )}

      <main className="store-main">
        <Hero
          onShopCategory={(cat) => {
            setShowWishlistOnly(false);
            setSelectedCategory(cat);
            document
              .getElementById('catalog')
              ?.scrollIntoView({ behavior: 'smooth' });
          }}
          onQuickView={setQuickViewProduct}
        />

        {/* Catalog Section */}
        <section id="catalog" className="catalog-section" aria-labelledby="catalog-heading">
          <div className="catalog-header">
            <div>
              <h2 id="catalog-heading" className="catalog-title">
                {showWishlistOnly
                  ? 'Saved Wishlist'
                  : selectedCategory === 'All'
                  ? 'Curated Products'
                  : selectedCategory}
              </h2>
              <p className="catalog-sub">
                Showing {filteredProducts.length} item
                {filteredProducts.length === 1 ? '' : 's'}
              </p>
            </div>

            <div className="catalog-controls">
              <div className="pill-filter-row" role="group" aria-label="Filter by category">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    className={`filter-pill ${
                      !showWishlistOnly && selectedCategory === cat ? 'active' : ''
                    }`}
                    onClick={() => {
                      setShowWishlistOnly(false);
                      setSelectedCategory(cat);
                    }}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <label htmlFor="sort-select" className="visually-hidden">
                Sort products
              </label>
              <select
                id="sort-select"
                className="sort-select"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="featured">Sort: Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="rating">Top Rated</option>
              </select>
            </div>
          </div>

          {filteredProducts.length === 0 ? (
            <div className="empty-catalog">
              <h3>No products matched your filters</h3>
              <p>Try clearing your search or switching back to all categories.</p>
              <button
                type="button"
                className="btn-primary-lg"
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setShowWishlistOnly(false);
                }}
              >
                Show All Products
              </button>
            </div>
          ) : (
            <div className="products-grid">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  quantityInCart={getQtyInCart(product.id)}
                  isWishlisted={wishlist.includes(product.id)}
                  onAddToCart={handleAddToCart}
                  onUpdateQty={handleUpdateQty}
                  onToggleWishlist={handleToggleWishlist}
                  onQuickView={setQuickViewProduct}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      <footer className="store-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <img
              src="/shopnest-logo.png"
              alt="ShopNest"
              width="48"
              height="48"
              className="footer-logo"
            />
            <div>
              <strong>ShopNest Global</strong>
              <p>Modern Online Shopping Solution · Project 10</p>
            </div>
          </div>

          <div className="footer-badges">
            <span>UPI</span>
            <span>VISA</span>
            <span>Mastercard</span>
            <span>RuPay</span>
          </div>
        </div>
      </footer>

      <ProductModal
        product={quickViewProduct}
        quantityInCart={quickViewProduct ? getQtyInCart(quickViewProduct.id) : 0}
        onAddToCart={handleAddToCart}
        onUpdateQty={handleUpdateQty}
        onClose={() => setQuickViewProduct(null)}
      />

      <AuthModal
        key={authModalState.open ? authModalState.mode : 'closed'}
        isOpen={authModalState.open}
        initialMode={authModalState.mode}
        registeredUsers={registeredUsers}
        onLoginSuccess={handleLoginSuccess}
        onRegisterSuccess={handleRegisterSuccess}
        onClose={() => {
          setAuthModalState({ open: false, mode: 'login' });
          setPendingCheckout(false);
        }}
      />

      <CartDrawer
        isOpen={cartOpen}
        cartItems={cart}
        promoCode={promoCode}
        onApplyPromo={setPromoCode}
        onUpdateQty={handleUpdateQty}
        onRemoveItem={handleRemoveFromCart}
        onCheckout={handleProceedToCheckout}
        onClose={() => setCartOpen(false)}
      />

      <CheckoutModal
        key={checkoutOpen ? 'checkout-open' : 'checkout-closed'}
        isOpen={checkoutOpen}
        user={user}
        cartItems={cart}
        promoCode={promoCode}
        onOrderPlaced={handleOrderPlaced}
        onClose={() => setCheckoutOpen(false)}
      />

      <OrdersModal
        isOpen={ordersOpen}
        orders={orders}
        onClose={() => setOrdersOpen(false)}
      />
    </div>
  );
}
