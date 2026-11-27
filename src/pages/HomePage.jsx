import { useState } from 'react';
import { Link } from 'react-router-dom';
import { categories, products } from '../Data.jsx';
import { ProductGrid } from '../components/ProductCard.jsx';
import { SectionHeading } from '../components/SiteLayout.jsx';

export default function HomePage() {
  const trending = products.filter((product) => product.isBestSeller).slice(0, 8);
  const arrivals = products.filter((product) => product.isNew).slice(0, 8);
  const bestSellers = products.filter((product) => product.rating >= 4.7).slice(8, 16);
  return (
    <div className="home-page">
      <section className="hero-section">
        <div className="container">
          <div className="hero-banner"><div className="hero-content"><span className="hero-kicker"><i className="bi bi-sparkle" /> THE EVERYDAY EDIT</span><h1>Good things<br />find their way <em>home.</em></h1><p>Thoughtful picks for the people, places, and little moments that make your day.</p><Link className="hero-button" to="/category/home-kitchen">Explore the edit <i className="bi bi-arrow-right" /></Link><span className="hero-caption">A little lovely. A little practical. All you.</span></div><div className="hero-photo" /><div className="hero-sticker"><span>GOOD<br />FINDS</span><i className="bi bi-stars" /></div></div>
          <div className="hero-benefits"><span><i className="bi bi-truck" /><b>Free delivery</b> on orders over ₹1,499</span><span><i className="bi bi-arrow-repeat" /><b>Easy returns</b> within 7 days</span><span><i className="bi bi-shield-check" /><b>Shop with confidence</b> every time</span></div>
        </div>
      </section>
      <section className="container category-section"><div className="section-heading"><div><span className="eyebrow">A WORLD OF GOOD FINDS</span><h2>Shop by category</h2></div><Link className="text-link" to="/offers">See all offers <i className="bi bi-arrow-right" /></Link></div><div className="category-grid">{categories.map((category, index) => <Link className="category-tile" to={`/category/${category.slug}`} key={category.slug} style={{ '--category-color': category.color }}><span className="category-art"><img src={categoryArt[index]} alt="" loading="lazy" /></span><span className="category-tile-copy"><i className={`bi ${category.icon}`} /><b>{category.name}</b><small>Explore collection <i className="bi bi-arrow-right" /></small></span></Link>)}</div></section>
      <section className="container product-section"><SectionHeading eyebrow="THE COMMUNITY LOVES THESE" title="Trending right now" action="Shop all" to="/offers" /><ProductGrid items={trending} /></section>
      <section className="feature-strip"><div className="container feature-strip-inner"><div><span className="eyebrow">A LITTLE SOMETHING EXTRA</span><h2>Good days look good<br />on you.</h2><p>Find your new favorite, with prices worth smiling about.</p><Link className="hero-button light-button" to="/offers">Shop special offers <i className="bi bi-arrow-right" /></Link></div><div className="feature-discount"><span>UP TO</span><strong>40<small>%</small></strong><span>OFF SELECT FINDS</span></div></div></section>
      <section className="container product-section"><SectionHeading eyebrow="FRESH FROM OUR EDITORS" title="New to the shelves" action="Explore new arrivals" to="/search?q=new" /><ProductGrid items={arrivals} /></section>
      <section className="container product-section best-seller-section"><SectionHeading eyebrow="THE ONES YOU COME BACK FOR" title="Everyday best sellers" action="See best sellers" to="/offers" /><ProductGrid items={bestSellers} /></section>
      <section className="newsletter-section"><div className="container newsletter-inner"><div><span className="eyebrow">A GOOD THING IN YOUR INBOX</span><h2>Little notes. Lovely finds.</h2><p>Be first to hear about fresh arrivals, thoughtful edits, and 10% off your first order.</p></div><NewsletterForm /></div></section>
    </div>
  );
}

const categoryArt = [
  'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1529139574466-a303027c1d8b?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1556911220-e15b29be8c8f?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1608248543803-ba4f8c70ae0b?auto=format&fit=crop&w=700&q=85',
  'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=700&q=85',
];

function NewsletterForm() {
  const [status, setStatus] = useState('');
  const [email, setEmail] = useState('');
  return <form className="newsletter-form" onSubmit={(event) => { event.preventDefault(); localStorage.setItem('shopease-newsletter', email); setStatus('You’re on the list. Look out for a little something lovely!'); }}><div><i className="bi bi-envelope" /><input required type="email" placeholder="Your email address" value={email} onChange={(event) => setEmail(event.target.value)} aria-label="Your email address" /><button type="submit" aria-label="Subscribe"><i className="bi bi-arrow-right" /></button></div><small>{status || 'By subscribing, you agree to receive ShopEase updates.'}</small></form>;
}

