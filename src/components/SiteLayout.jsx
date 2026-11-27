import { useState } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { categories } from '../Data.jsx';

export function SiteLayout({ user, onLogout, children }) {
  const [search, setSearch] = useState('');
  const [menuOpen, setMenuOpen] = useState(false);
  const cartCount = useSelector((state) => state.shop.cart.reduce((count, item) => count + item.quantity, 0));
  const wishlistCount = useSelector((state) => state.shop.wishlist.length);
  const navigate = useNavigate();

  const submitSearch = (event) => {
    event.preventDefault();
    const query = search.trim();
    if (query) navigate(`/search?q=${encodeURIComponent(query)}`);
    setMenuOpen(false);
  };

  return (
    <>
      <div className="announcement"><span>THE LITTLE THINGS, DELIVERED BETTER</span><span className="announcement-offer">Free delivery on orders over ₹1,499 <i className="bi bi-arrow-right" /></span></div>
      <header className="site-header">
        <div className="container shop-header-main">
          <button className="mobile-menu-toggle" aria-label="Toggle menu" onClick={() => setMenuOpen(!menuOpen)}><i className={`bi ${menuOpen ? 'bi-x-lg' : 'bi-list'}`} /></button>
          <Link className="brand" to="/" aria-label="ShopEase home"><span className="brand-mark"><i className="bi bi-bag-heart-fill" /></span><span>shop<span>ease</span><small>GOOD FINDS. GOOD FEELING.</small></span></Link>
          <form className="search-form" role="search" onSubmit={submitSearch} onClick={() => { if (window.innerWidth <= 600) setMenuOpen(true); }}>
            <i className="bi bi-search" />
            <input aria-label="Search products" placeholder="Search for products, brands and more..." value={search} onChange={(event) => setSearch(event.target.value)} />
            <button type="submit">Search</button>
          </form>
          <div className="header-actions">
            <Link to="/account" className="header-action account-action"><i className="bi bi-person" /><span><small>Hello, {user?.name?.split(' ')[0] || 'there'}</small><b>My account</b></span></Link>
            <Link to="/wishlist" className="header-icon-action" aria-label="Wishlist"><i className="bi bi-heart" />{wishlistCount > 0 && <span className="icon-count">{wishlistCount}</span>}<small>Wishlist</small></Link>
            <Link to="/cart" className="header-icon-action cart-action" aria-label="Shopping cart"><i className="bi bi-bag" /><span className="icon-count">{cartCount}</span><small>My bag</small></Link>
          </div>
        </div>
        <nav className={`category-nav ${menuOpen ? 'nav-open' : ''}`}>
          <div className="container nav-inner">
            <div className="nav-links">
              <NavLink to="/" end onClick={() => setMenuOpen(false)}>Home</NavLink>
              {categories.map((category) => <NavLink key={category.slug} to={`/category/${category.slug}`} onClick={() => setMenuOpen(false)}>{category.name}</NavLink>)}
              <NavLink to="/offers" onClick={() => setMenuOpen(false)} className="sale-link"><i className="bi bi-tag" /> Offers</NavLink>
            </div>
            <div className="nav-utility"><span><i className="bi bi-truck" /> Free shipping over ₹1,499</span><button onClick={onLogout}>Sign out</button></div>
            {menuOpen && <form className="mobile-search" onSubmit={submitSearch}><input value={search} onChange={(event) => setSearch(event.target.value)} placeholder="Search ShopEase" aria-label="Search ShopEase" /><button className="btn btn-primary" type="submit"><i className="bi bi-search" /></button></form>}
          </div>
        </nav>
      </header>
      <main className="page-main">{children}</main>
      <footer className="site-footer">
        <div className="container">
          <div className="footer-main">
            <div className="footer-brand"><Link className="brand brand-light" to="/"><span className="brand-mark"><i className="bi bi-bag-heart-fill" /></span><span>shop<span>ease</span><small>GOOD FINDS. GOOD FEELING.</small></span></Link><p>Thoughtful finds for every part of your everyday.</p><div className="social-links"><a href="https://instagram.com" aria-label="Instagram"><i className="bi bi-instagram" /></a><a href="https://facebook.com" aria-label="Facebook"><i className="bi bi-facebook" /></a><a href="https://pinterest.com" aria-label="Pinterest"><i className="bi bi-pinterest" /></a></div></div>
            <div className="footer-column"><h3>Explore</h3><Link to="/">Home</Link><Link to="/category/electronics">Electronics</Link><Link to="/category/fashion">Fashion</Link><Link to="/offers">Special offers</Link></div>
            <div className="footer-column"><h3>Help & support</h3><Link to="/account">My account</Link><Link to="/orders">Order tracking</Link><Link to="/contact">Contact us</Link><Link to="/about">About ShopEase</Link></div>
            <div className="footer-contact"><h3>We're here for you</h3><p>Questions, ideas, or just saying hello?</p><a href="mailto:hello@shopease.example"><i className="bi bi-envelope" /> hello@shopease.example</a><p><i className="bi bi-telephone" /> +91 80 4567 8900</p><p><i className="bi bi-clock" /> Mon–Sat, 9am–6pm IST</p></div>
          </div>
          <div className="footer-bottom"><span>© {new Date().getFullYear()} ShopEase. Made for everyday living.</span><span>Secure checkout <i className="bi bi-shield-check" /> &nbsp;|&nbsp; Demo store experience</span></div>
        </div>
      </footer>
    </>
  );
}

export function SectionHeading({ eyebrow, title, action, to = '/category/electronics' }) {
  return <div className="section-heading"><div>{eyebrow && <span className="eyebrow">{eyebrow}</span>}<h2>{title}</h2></div>{action && <Link className="text-link" to={to}>{action} <i className="bi bi-arrow-right" /></Link>}</div>;
}
