import { useMemo, useState } from 'react';
import { Link, Route, Routes, useLocation, useNavigate, useParams, useSearchParams } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { categories, findProduct, formatPrice, products } from '../Data.jsx';
import { addToCart, changeQuantity, clearCart, createOrder, removeFromCart, toggleWishlist } from '../store.jsx';
import { ProductCard, ProductGrid } from '../components/ProductCard.jsx';
import Stars from '../components/Stars.jsx';
import HomePage from './HomePage.jsx';
import { SectionHeading } from '../components/SiteLayout.jsx';

export default function CatalogPages({ user, onLogin }) {
  return <Routes>
    <Route path="/" element={<HomePage />} />
    <Route path="/category/:categorySlug" element={<ListingPage />} />
    <Route path="/search" element={<ListingPage />} />
    <Route path="/offers" element={<ListingPage offers />} />
    <Route path="/product/:productId" element={<ProductDetails />} />
    <Route path="/cart" element={<CartPage />} />
    <Route path="/checkout" element={<CheckoutPage />} />
    <Route path="/order-confirmation" element={<OrderConfirmation />} />
    <Route path="/wishlist" element={<WishlistPage />} />
    <Route path="/account" element={<AccountPage user={user} onLogin={onLogin} />} />
    <Route path="/orders" element={<OrdersPage />} />
    <Route path="/about" element={<AboutPage />} />
    <Route path="/contact" element={<ContactPage />} />
    <Route path="*" element={<NotFound />} />
  </Routes>;
}

function Breadcrumb({ items }) {
  return <div className="breadcrumb-row"><Link to="/">Home</Link>{items.map((item, index) => <span key={`${item.label}-${index}`}><i className="bi bi-chevron-right" />{item.to ? <Link to={item.to}>{item.label}</Link> : <span>{item.label}</span>}</span>)}</div>;
}

function couponAmount(subtotal, code) {
  if (code === 'WELCOME10') return Math.round(subtotal * 0.1);
  if (code === 'EASE15') return Math.round(subtotal * 0.15);
  return 0;
}

function ListingPage({ offers = false }) {
  const { categorySlug } = useParams();
  const [params] = useSearchParams();
  const searchTerm = params.get('q') || '';
  const category = categories.find((entry) => entry.slug === categorySlug);
  const [maxPrice, setMaxPrice] = useState(100000);
  const [minRating, setMinRating] = useState(0);
  const [discountOnly, setDiscountOnly] = useState(offers);
  const filtered = useMemo(() => {
    let result = products.filter((product) => (!category || product.categorySlug === category.slug)
      && (!searchTerm || `${product.name} ${product.category} ${product.description}`.toLowerCase().includes(searchTerm.toLowerCase()))
      && product.price <= maxPrice
      && product.rating >= minRating
      && (!discountOnly || product.discount >= 25));
    return result;
  }, [category, searchTerm, maxPrice, minRating, discountOnly]);
  const title = searchTerm ? `Results for “${searchTerm}”` : offers ? 'A little something extra' : category?.name || 'Shop all';

  return <div className="container listing-page">
    <Breadcrumb items={[{ label: title }]} />
    <div className="listing-intro"><div><span className="eyebrow">{searchTerm ? 'YOUR SEARCH' : offers ? 'GOOD FINDS, LOVELY PRICES' : 'THOUGHTFULLY PICKED FOR YOU'}</span><h1>{title}</h1><p>{searchTerm ? `Find your next favorite from our collection.` : offers ? 'Discover lovely things at even lovelier prices.' : category ? `Explore our ${category.name.toLowerCase()} collection, carefully picked for the everyday.` : 'A considered collection of things to make every day a little better.'}</p></div><div className="listing-count">{filtered.length} <span>thoughtful finds</span></div></div>
    <div className="listing-toolbar"><button className="filter-mobile-toggle" onClick={(event) => event.currentTarget.nextElementSibling.classList.toggle('filters-visible')}><i className="bi bi-sliders" /> Filters</button><span>Showing <b>{filtered.length}</b> {filtered.length === 1 ? 'find' : 'finds'}</span></div>
    <div className="listing-layout"><aside className="filter-sidebar"><div className="filter-heading"><h3>Refine your finds</h3><button onClick={() => { setMaxPrice(100000); setMinRating(0); setDiscountOnly(offers); }}>Clear all</button></div><div className="filter-group"><h4>Departments</h4>{categories.map((entry) => <Link className={`filter-category ${category?.slug === entry.slug ? 'active' : ''}`} key={entry.slug} to={`/category/${entry.slug}`}><i className={`bi ${entry.icon}`} />{entry.name}<i className="bi bi-chevron-right" /></Link>)}</div><div className="filter-group"><h4>Price range</h4><div className="price-range-label"><span>₹0</span><strong>{formatPrice(maxPrice)}</strong></div><input className="form-range" type="range" min="500" max="100000" step="1000" value={maxPrice} onChange={(event) => setMaxPrice(Number(event.target.value))} aria-label="Maximum price" /><div className="price-range-note">Up to {formatPrice(maxPrice)}</div></div><div className="filter-group"><h4>Customer rating</h4>{[0, 4, 4.5].map((rating) => <label className="filter-radio" key={rating}><input type="radio" name="rating" checked={minRating === rating} onChange={() => setMinRating(rating)} />{rating === 0 ? 'All ratings' : <>{rating}+ <span className="filter-stars">★★★★★</span></>}</label>)}</div><div className="filter-group"><h4>Special picks</h4><label className="filter-checkbox"><input type="checkbox" checked={discountOnly} onChange={(event) => setDiscountOnly(event.target.checked)} /> 25% off or more</label></div></aside><div className="listing-results"><ProductGrid items={filtered} emptyMessage="No products match these filters. Try broadening your search." /></div></div>
  </div>;
}

function ProductDetails() {
  const { productId } = useParams();
  const product = findProduct(productId);
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.shop.wishlist.some((entry) => entry.id === product?.id));
  const [quantity, setQuantity] = useState(1);
  if (!product) return <NotFound />;
  const related = products.filter((item) => item.categorySlug === product.categorySlug && item.id !== product.id).slice(0, 4);
  return <div className="container product-detail-page"><Breadcrumb items={[{ label: product.category, to: `/category/${product.categorySlug}` }, { label: product.name }]} /><div className="product-detail"><div className="detail-image-wrap"><span className="discount-badge">{product.discount}% off</span><img src={product.image} alt={product.name} /></div><div className="detail-copy"><span className="eyebrow">{product.category}</span><h1>{product.name}</h1><div className="detail-rating"><Stars rating={product.rating} /><a href="#reviews">{product.reviewCount.toLocaleString('en-IN')} reviews</a></div><div className="detail-price">{formatPrice(product.price)} <del>{formatPrice(product.originalPrice)}</del> <span>Save {product.discount}%</span></div><p className="detail-description">{product.description}</p><div className="stock-status"><i className="bi bi-check-circle-fill" /> In stock — only {product.stock} left</div><div className="detail-quantity"><span>Quantity</span><div><button onClick={() => setQuantity(Math.max(1, quantity - 1))} aria-label="Decrease quantity">−</button><b>{quantity}</b><button onClick={() => setQuantity(Math.min(product.stock, quantity + 1))} aria-label="Increase quantity">+</button></div></div><div className="detail-actions"><button className="btn-primary-wide" onClick={() => dispatch(addToCart({ product, quantity }))}><i className="bi bi-bag-plus" /> Add to bag</button><button className={`detail-wishlist ${saved ? 'is-saved' : ''}`} onClick={() => dispatch(toggleWishlist(product))} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><i className={`bi ${saved ? 'bi-heart-fill' : 'bi-heart'}`} /></button></div><div className="delivery-promise"><i className="bi bi-truck" /><span><b>Complimentary delivery</b><br />on orders over ₹1,499</span><i className="bi bi-arrow-return-left" /><span><b>Easy 7-day returns</b><br />shop with confidence</span></div></div></div><section className="review-section" id="reviews"><SectionHeading eyebrow="KIND WORDS FROM OUR COMMUNITY" title={`Reviews for ${product.name}`} /><div className="reviews-summary"><strong>{product.rating}</strong><Stars rating={product.rating} /><span>Based on {product.reviewCount.toLocaleString('en-IN')} reviews</span></div><div className="review-grid">{product.reviews.map((review, index) => <article className="review-card" key={`${review.name}-${index}`}><Stars rating={review.rating} label={false} /><p>“{review.text}”</p><b>{review.name}</b><small><i className="bi bi-patch-check-fill" /> Verified purchase</small></article>)}</div></section><section className="product-section related-section"><SectionHeading eyebrow="MORE TO LOVE" title="You might also like" action="See all" to={`/category/${product.categorySlug}`} /><ProductGrid items={related} /></section></div>;
}

function CartPage() {
  const cart = useSelector((state) => state.shop.cart);
  const dispatch = useDispatch();
  const [couponInput, setCouponInput] = useState('');
  const [coupon, setCoupon] = useState(() => localStorage.getItem('shopease-coupon') || '');
  const [couponMessage, setCouponMessage] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = couponAmount(subtotal, coupon);
  const delivery = subtotal === 0 || subtotal >= 1499 ? 0 : 99;
  const total = subtotal - discount + delivery;
  const applyCoupon = (event) => {
    event.preventDefault();
    const value = couponInput.trim().toUpperCase();
    if (!['WELCOME10', 'EASE15'].includes(value)) { setCoupon(''); localStorage.removeItem('shopease-coupon'); setCouponMessage('That code didn’t work. Try WELCOME10 or EASE15.'); return; }
    setCoupon(value);
    localStorage.setItem('shopease-coupon', value);
    setCouponMessage(`${value} applied — ${value === 'WELCOME10' ? '10%' : '15%'} off your order.`);
  };
  return <div className="container cart-page"><Breadcrumb items={[{ label: 'Your bag' }]} /><div className="page-title-row"><div><span className="eyebrow">YOUR GOOD FINDS</span><h1>Your shopping bag <span>({cart.reduce((count, item) => count + item.quantity, 0)} items)</span></h1></div><Link className="text-link" to="/">Continue shopping <i className="bi bi-arrow-right" /></Link></div>{cart.length === 0 ? <div className="empty-cart"><div className="empty-cart-icon"><i className="bi bi-bag" /></div><h2>Your bag is taking a little break.</h2><p>When you find something you love, it’ll be right here.</p><Link className="btn-primary-wide" to="/">Discover good finds</Link></div> : <div className="cart-layout"><div className="cart-items"><div className="cart-free-shipping"><i className="bi bi-truck" />{subtotal >= 1499 ? 'Lovely! Your delivery is on us.' : `You’re ${formatPrice(1499 - subtotal)} away from complimentary delivery.`}<div className="shipping-progress"><span style={{ width: `${Math.min(100, subtotal / 1499 * 100)}%` }} /></div></div>{cart.map((item) => <article className="cart-item" key={item.id}><Link to={`/product/${item.id}`}><img src={item.image} alt={item.name} /></Link><div className="cart-item-info"><span>{item.category}</span><Link to={`/product/${item.id}`}><h3>{item.name}</h3></Link><small>{item.stock > 0 ? 'In stock and ready to ship' : 'Out of stock'}</small><div className="cart-quantity"><button aria-label={`Decrease ${item.name} quantity`} onClick={() => dispatch(changeQuantity({ id: item.id, amount: -1 }))}>−</button><span>{item.quantity}</span><button aria-label={`Increase ${item.name} quantity`} onClick={() => dispatch(changeQuantity({ id: item.id, amount: 1 }))} disabled={item.quantity >= item.stock}>+</button></div></div><div className="cart-item-price"><strong>{formatPrice(item.price * item.quantity)}</strong><small>{formatPrice(item.price)} each</small><button onClick={() => dispatch(removeFromCart(item.id))}><i className="bi bi-trash3" /> Remove</button></div></article>)}<Link className="continue-shopping" to="/"><i className="bi bi-arrow-left" /> Keep exploring</Link></div><aside className="order-summary"><h2>Order summary</h2><form className="coupon-form" onSubmit={applyCoupon}><label htmlFor="coupon">Have a good-find code?</label><div><input id="coupon" value={couponInput} onChange={(event) => setCouponInput(event.target.value)} placeholder="Enter code" /><button type="submit">Apply</button></div>{couponMessage && <small className={coupon ? 'coupon-success' : 'coupon-error'}>{couponMessage}</small>}<small>Try <b>WELCOME10</b> or <b>EASE15</b></small></form><div className="summary-line"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div><div className="summary-line"><span>Discount{coupon && <small> ({coupon})</small>}</span><b className="discount-total">{discount ? `−${formatPrice(discount)}` : '—'}</b></div><div className="summary-line"><span>Delivery</span><b>{delivery === 0 ? 'Free' : formatPrice(delivery)}</b></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><small className="tax-note">Inclusive of all applicable taxes</small><Link to="/checkout" className="btn-primary-wide checkout-link">Continue to checkout <i className="bi bi-arrow-right" /></Link><p className="secure-checkout"><i className="bi bi-lock" /> Safe & secure checkout</p><div className="payment-icons"><i className="bi bi-credit-card" /><i className="bi bi-wallet2" /><i className="bi bi-shield-check" /></div></aside></div>}</div>;
}

function CheckoutPage() {
  const cart = useSelector((state) => state.shop.cart);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const [error, setError] = useState('');
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const coupon = localStorage.getItem('shopease-coupon') || '';
  const discount = couponAmount(subtotal, coupon);
  const delivery = subtotal >= 1499 || subtotal === 0 ? 0 : 99;
  const total = subtotal - discount + delivery;
  const placeOrder = (event) => {
    event.preventDefault();
    if (!cart.length) { setError('Your bag is empty. Add a find before checking out.'); return; }
    const formData = new FormData(event.currentTarget);
    const orderId = `SE${Date.now().toString().slice(-9)}`;
    dispatch(createOrder({ id: orderId, date: new Date().toISOString(), items: cart, total, status: 'Confirmed', address: { name: formData.get('name'), street: formData.get('address'), city: formData.get('city'), pin: formData.get('pin'), phone: formData.get('phone') } }));
    dispatch(clearCart());
    localStorage.removeItem('shopease-coupon');
    navigate('/order-confirmation', { state: { orderId } });
  };
  if (!cart.length) return <div className="container checkout-page"><Breadcrumb items={[{ label: 'Checkout' }]} /><div className="empty-cart"><div className="empty-cart-icon"><i className="bi bi-bag-check" /></div><h2>Your bag is empty</h2><p>Add something you love before checking out.</p><Link className="btn-primary-wide" to="/">Find your next favorite</Link></div></div>;
  return <div className="container checkout-page"><Breadcrumb items={[{ label: 'Your bag', to: '/cart' }, { label: 'Checkout' }]} /><div className="page-title-row"><div><span className="eyebrow">ALMOST YOURS</span><h1>Delivery details</h1></div><span className="checkout-step"><i className="bi bi-lock" /> Secure checkout</span></div>{error && <div className="auth-message error">{error}</div>}<form onSubmit={placeOrder} className="checkout-layout"><div className="checkout-form-card"><h2>Where should we send your finds?</h2><p>We’ll deliver to your doorstep, with care.</p><div className="checkout-fields"><label>Full name<input required name="name" autoComplete="name" defaultValue="" /></label><label>Mobile number<input required name="phone" type="tel" pattern="[0-9]{10}" autoComplete="tel" /></label><label className="checkout-full">Address<input required name="address" autoComplete="street-address" placeholder="House / flat, street, area" /></label><label>City<input required name="city" autoComplete="address-level2" /></label><label>PIN code<input required name="pin" inputMode="numeric" pattern="[0-9]{6}" autoComplete="postal-code" /></label></div><div className="checkout-payment"><h3>Payment method</h3><label className="payment-option"><input type="radio" checked readOnly /> <span><b>Pay on delivery</b><small>Pay by cash or UPI when your order arrives</small></span><i className="bi bi-cash-coin" /></label><label className="payment-option disabled-payment"><input type="radio" disabled /> <span><b>Online payment</b><small>Not available in this local demo</small></span><i className="bi bi-credit-card" /></label></div></div><aside className="order-summary checkout-summary"><h2>Your order</h2><div className="checkout-order-items">{cart.map((item) => <div key={item.id}><img src={item.image} alt="" /><span>{item.name}<small>Qty: {item.quantity}</small></span><b>{formatPrice(item.price * item.quantity)}</b></div>)}</div><div className="summary-line"><span>Subtotal</span><b>{formatPrice(subtotal)}</b></div>{discount > 0 && <div className="summary-line"><span>Discount <small>({coupon})</small></span><b className="discount-total">−{formatPrice(discount)}</b></div>}<div className="summary-line"><span>Delivery</span><b>{delivery === 0 ? 'Free' : formatPrice(delivery)}</b></div><div className="summary-total"><span>Total</span><strong>{formatPrice(total)}</strong></div><button type="submit" className="btn-primary-wide">Place your order <i className="bi bi-arrow-right" /></button><small className="tax-note">By placing your order, you agree to our terms of service.</small></aside></form></div>;
}

function OrderConfirmation() {
  const [params] = useSearchParams();
  const location = useLocation();
  const orders = useSelector((state) => state.shop.orders);
  const order = orders.find((entry) => entry.id === (location.state?.orderId || params.get('id'))) || orders[0];
  if (!order) return <div className="container empty-cart"><h2>No recent order found</h2><Link className="btn-primary-wide" to="/">Continue shopping</Link></div>;
  return <div className="container confirmation-page"><div className="confirmation-check"><i className="bi bi-check-lg" /></div><span className="eyebrow">ALL WRAPPED UP</span><h1>Your good finds are on their way.</h1><p>Thank you for shopping with ShopEase. We’re getting everything ready for you.</p><div className="confirmation-card"><div><span>Order number</span><b>{order.id}</b></div><div><span>Order date</span><b>{new Date(order.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</b></div><div><span>Order total</span><b>{formatPrice(order.total)}</b></div><div><span>Delivering to</span><b>{order.address.name}, {order.address.city} {order.address.pin}</b></div></div><p className="confirmation-demo"><i className="bi bi-info-circle" /> This demo order is saved in your browser. No payment was collected.</p><div className="confirmation-actions"><Link className="btn-primary-wide" to="/orders">View your orders</Link><Link className="text-link" to="/">Keep exploring <i className="bi bi-arrow-right" /></Link></div></div>;
}

function WishlistPage() {
  const wishlist = useSelector((state) => state.shop.wishlist);
  return <div className="container listing-page"><Breadcrumb items={[{ label: 'Your wishlist' }]} /><div className="listing-intro"><div><span className="eyebrow">SAVED FOR A LITTLE LATER</span><h1>Your wishlist</h1><p>All the good finds you’ve had your eye on.</p></div><div className="listing-count">{wishlist.length} <span>saved finds</span></div></div><ProductGrid items={wishlist} emptyMessage="Tap the heart on a product to save it for later." /></div>;
}

function AccountPage({ user, onLogin }) {
  const [saved, setSaved] = useState('');
  const [details, setDetails] = useState({ name: user?.name || '', mobile: user?.mobile || '' });
  const submit = (event) => {
    event.preventDefault();
    const nextUser = { ...user, ...details };
    onLogin(nextUser);
    setSaved('Your details have been saved.');
  };
  return <div className="container account-page"><Breadcrumb items={[{ label: 'My account' }]} /><span className="eyebrow">YOUR SHOP EASE</span><h1>My account</h1><div className="account-layout"><aside className="account-menu"><Link className="active" to="/account"><i className="bi bi-person" /> Account details</Link><Link to="/orders"><i className="bi bi-box-seam" /> My orders</Link><Link to="/wishlist"><i className="bi bi-heart" /> Wishlist</Link><Link to="/cart"><i className="bi bi-bag" /> Shopping bag</Link></aside><form className="account-card" onSubmit={submit}><h2>Your details</h2><p>Keep your account information up to date.</p>{saved && <div className="auth-message success"><i className="bi bi-check-circle" />{saved}</div>}<label>Full name<input required minLength="2" value={details.name} onChange={(event) => setDetails({ ...details, name: event.target.value })} /></label><label>Email address<input disabled value={user?.email || ''} /></label><label>Mobile number<input type="tel" pattern="[0-9]{10}" value={details.mobile || ''} onChange={(event) => setDetails({ ...details, mobile: event.target.value })} /></label><button className="btn-primary-wide">Save changes</button></form></div></div>;
}

function OrdersPage() {
  const orders = useSelector((state) => state.shop.orders);
  return <div className="container account-page"><Breadcrumb items={[{ label: 'My orders' }]} /><span className="eyebrow">THE GOOD THINGS YOU ORDERED</span><h1>My orders</h1>{orders.length === 0 ? <div className="empty-cart"><div className="empty-cart-icon"><i className="bi bi-box-seam" /></div><h2>No orders just yet</h2><p>Your next favorite is only a little browse away.</p><Link className="btn-primary-wide" to="/">Explore the shop</Link></div> : <div className="orders-list">{orders.map((order) => <article className="order-card" key={order.id}><div className="order-card-head"><div><small>ORDER PLACED</small><b>{new Date(order.date).toLocaleDateString('en-IN', { dateStyle: 'medium' })}</b></div><div><small>ORDER NUMBER</small><b>{order.id}</b></div><div><small>ORDER TOTAL</small><b>{formatPrice(order.total)}</b></div><span className="order-status"><i className="bi bi-check-circle-fill" /> {order.status}</span></div><div className="order-card-items">{order.items.map((item) => <Link to={`/product/${item.id}`} key={item.id}><img src={item.image} alt={item.name} /><span><b>{item.name}</b><small>Qty: {item.quantity}</small></span></Link>)}</div><p className="order-delivery"><i className="bi bi-geo-alt" /> Delivering to {order.address.name}, {order.address.city} {order.address.pin}</p></article>)}</div>}</div>;
}

function AboutPage() {
  return <div className="about-page"><div className="container"><Breadcrumb items={[{ label: 'About us' }]} /><section className="about-hero"><span className="eyebrow">A THOUGHTFUL WAY TO SHOP</span><h1>We believe the little things<br />make a <em>lovely</em> everyday.</h1><p>ShopEase is a home for the good finds — well-made, well-loved, and chosen to bring a little more joy to the everyday.</p></section><div className="about-values"><article><i className="bi bi-heart" /><h2>Picked with care</h2><p>Every find is selected for thoughtful design, everyday usefulness, and the kind of quality you can feel.</p></article><article><i className="bi bi-brightness-high" /><h2>Made for real life</h2><p>Good design should make your day easier, more comfortable, and a little more yours.</p></article><article><i className="bi bi-people" /><h2>People come first</h2><p>From the makers behind each product to the people who bring it home, we care about everyone in the journey.</p></article></div><section className="about-note"><span className="eyebrow">A GOOD PLACE TO BEGIN</span><h2>Find a little something that feels like you.</h2><Link className="btn-primary-wide" to="/">Explore the collection <i className="bi bi-arrow-right" /></Link></section></div></div>;
}

function ContactPage() {
  const [sent, setSent] = useState(false);
  const submit = (event) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const messages = JSON.parse(localStorage.getItem('shopease-contact-messages') || '[]');
    localStorage.setItem('shopease-contact-messages', JSON.stringify([{ ...fields, createdAt: new Date().toISOString() }, ...messages]));
    setSent(true);
    event.currentTarget.reset();
  };
  return <div className="container contact-page"><Breadcrumb items={[{ label: 'Contact us' }]} /><div className="contact-intro"><span className="eyebrow">WE’RE ALWAYS HAPPY TO HELP</span><h1>Let’s talk.</h1><p>Questions, a good idea, or just a hello? We’d love to hear from you.</p></div><div className="contact-layout"><form className="contact-form" onSubmit={submit}><h2>Send us a note</h2>{sent && <div className="auth-message success"><i className="bi bi-check-circle" />Your message has been saved. We’ll be in touch soon.</div>}<label>Your name<input name="name" required /></label><label>Email address<input name="email" type="email" required /></label><label>What can we help with?<select name="topic" defaultValue="General question"><option>General question</option><option>Order help</option><option>Returns and exchanges</option><option>Product question</option><option>Something else</option></select></label><label>Your message<textarea name="message" rows="5" minLength="10" required /></label><button className="btn-primary-wide">Send your message <i className="bi bi-arrow-right" /></button></form><aside className="contact-info"><h2>Here when you need us.</h2><p>Our lovely support team is around Monday to Saturday, 9am–6pm IST.</p><a href="mailto:hello@shopease.example"><i className="bi bi-envelope" /> hello@shopease.example</a><a href="tel:+918045678900"><i className="bi bi-telephone" /> +91 80 4567 8900</a><div className="contact-response"><i className="bi bi-chat-heart" /><span><b>A real person, always.</b><br />We usually reply within one business day.</span></div></aside></div></div>;
}

function NotFound() {
  return <div className="container not-found"><span className="not-found-code">404</span><span className="eyebrow">A LITTLE OFF THE PATH</span><h1>This page wandered off.</h1><p>We couldn’t find what you were looking for, but there are plenty of good finds back at the shop.</p><Link className="btn-primary-wide" to="/">Back to ShopEase <i className="bi bi-arrow-right" /></Link></div>;
}
