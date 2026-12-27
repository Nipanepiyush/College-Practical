import { useEffect, useRef, useState } from 'react';
import { CATEGORIES } from '../data/products';

export default function Navbar({
  selectedCategory,
  onSelectCategory,
  searchQuery,
  onSearchChange,
  cartCount,
  wishlistCount,
  user,
  onOpenCart,
  onOpenAuth,
  onOpenOrders,
  onLogout,
  onToggleWishlistOnly,
  showWishlistOnly,
}) {
  const headerRef = useRef(null);
  const menuRef = useRef(null);
  const [accountOpen, setAccountOpen] = useState(false);

  // Adaptive measurement for responsive navbar popover vs inline layout
  useEffect(() => {
    const header = headerRef.current;
    const menu = menuRef.current;
    if (!header || !menu) return;

    const inner = header.querySelector('.header-inner');
    if (!inner) return;

    function syncLayout() {
      header.classList.add('is-measuring', 'is-wide');
      const fitsInline = inner.scrollWidth <= inner.clientWidth + 2;
      header.classList.toggle('is-wide', fitsInline);

      if (fitsInline) {
        menu.removeAttribute('popover');
      } else {
        menu.setAttribute('popover', 'auto');
      }

      requestAnimationFrame(() => {
        header.classList.remove('is-measuring');
      });
    }

    syncLayout();
    const ro = new ResizeObserver(syncLayout);
    ro.observe(header);
    ro.observe(menu);
    return () => ro.disconnect();
  }, []);

  return (
    <header ref={headerRef} className="site-header">
      {/* Top Promo Strip */}
      <div className="promo-strip">
        <span>
          Free Express Delivery on orders above ₹999 &middot; Use code{' '}
          <strong>SHOPNEST15</strong> for 15% OFF
        </span>
      </div>

      <div className="header-inner">
        {/* Brand Logo */}
        <a
          href="#catalog"
          className="brand-link"
          onClick={(e) => {
            e.preventDefault();
            onSelectCategory('All');
          }}
        >
          <img
            src="/shopnest-logo.png"
            alt="ShopNest Logo"
            className="brand-logo-img"
            width="44"
            height="44"
          />
          <div className="brand-wordmark">
            <span className="brand-name">ShopNest</span>
            <span className="brand-tag">Online Shopping</span>
          </div>
        </a>

        {/* Category Navigation */}
        <nav className="site-nav" aria-label="Product categories">
          <button
            type="button"
            className="menu-button"
            popoverTarget="site-menu"
            popoverTargetAction="toggle"
            aria-controls="site-menu"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" width="18" height="18" aria-hidden="true">
              <path d="M4 6h16M4 12h16M4 18h16" strokeLinecap="round" />
            </svg>
            <span>Shop</span>
          </button>

          <ul ref={menuRef} id="site-menu" className="site-menu" popover="auto">
            {CATEGORIES.map((category) => {
              const isCurrent = !showWishlistOnly && selectedCategory === category;
              return (
                <li key={category}>
                  <button
                    type="button"
                    className="nav-cat-btn"
                    aria-current={isCurrent ? 'page' : undefined}
                    onClick={() => {
                      onSelectCategory(category);
                      if (menuRef.current?.matches(':popover-open')) {
                        menuRef.current.hidePopover();
                      }
                    }}
                  >
                    {category}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Search Input */}
        <search className="header-search">
          <form onSubmit={(e) => e.preventDefault()} className="search-form">
            <label htmlFor="store-search" className="visually-hidden">
              Search products
            </label>
            <input
              id="store-search"
              type="search"
              className="search-input"
              placeholder="Search products..."
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              spellCheck={false}
            />
          </form>
        </search>

        {/* Right Utility Actions */}
        <div className="header-actions">
          <button
            type="button"
            className={`icon-action-btn ${showWishlistOnly ? 'is-active' : ''}`}
            onClick={onToggleWishlistOnly}
            aria-label={`Wishlist (${wishlistCount})`}
            aria-pressed={showWishlistOnly}
            title="View Wishlist"
          >
            <svg viewBox="0 0 24 24" fill={showWishlistOnly ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="1.9" width="20" height="20" aria-hidden="true">
              <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z" />
            </svg>
            {wishlistCount > 0 && (
              <span className="count-badge badge-muted">{wishlistCount}</span>
            )}
          </button>

          <button
            type="button"
            className="icon-action-btn"
            onClick={onOpenCart}
            aria-label={`Shopping cart (${cartCount} items)`}
            title="Open Shopping Cart"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" width="20" height="20" aria-hidden="true">
              <path d="M6 2L3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4z" />
              <path d="M3 6h18" />
              <path d="M16 10a4 4 0 0 1-8 0" />
            </svg>
            {cartCount > 0 && <span className="count-badge">{cartCount}</span>}
          </button>

          {user ? (
            <div className="account-wrap">
              <button
                type="button"
                className="account-pill"
                onClick={() => setAccountOpen((prev) => !prev)}
                aria-expanded={accountOpen}
              >
                <span className="account-avatar" aria-hidden="true">
                  {user.name[0].toUpperCase()}
                </span>
                <span className="account-name">{user.name.split(' ')[0]}</span>
              </button>

              {accountOpen && (
                <div className="account-menu">
                  <div className="account-menu-head">
                    <strong>{user.name}</strong>
                    <span>{user.email}</span>
                  </div>
                  <button
                    type="button"
                    className="account-menu-item"
                    onClick={() => {
                      setAccountOpen(false);
                      onOpenOrders();
                    }}
                  >
                    My Orders
                  </button>
                  <button
                    type="button"
                    className="account-menu-item danger"
                    onClick={() => {
                      setAccountOpen(false);
                      onLogout();
                    }}
                  >
                    Sign Out
                  </button>
                </div>
              )}
            </div>
          ) : (
            <button
              type="button"
              className="btn-signin"
              onClick={() => onOpenAuth('login')}
            >
              Sign In
            </button>
          )}
        </div>
      </div>
    </header>
  );
}
