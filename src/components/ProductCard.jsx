import { Link } from 'react-router-dom';
import { useDispatch, useSelector } from 'react-redux';
import { addToCart, toggleWishlist } from '../store.jsx';
import { formatPrice } from '../Data.jsx';

export function ProductCard({ product, compact = false }) {
  const dispatch = useDispatch();
  const saved = useSelector((state) => state.shop.wishlist.some((item) => item.id === product.id));
  return (
    <article className={`product-card ${compact ? 'product-card-compact' : ''}`}>
      <div className="product-card-image">
        <Link to={`/product/${product.id}`} aria-label={`View ${product.name}`}><img src={product.image} alt={product.name} loading="lazy" /></Link>
        <span className="discount-badge">{product.discount}% off</span>
        {product.isNew && <span className="new-badge">NEW</span>}
        <button className={`wishlist-button ${saved ? 'is-saved' : ''}`} onClick={() => dispatch(toggleWishlist(product))} aria-label={saved ? 'Remove from wishlist' : 'Add to wishlist'}><i className={`bi ${saved ? 'bi-heart-fill' : 'bi-heart'}`} /></button>
        <button className="quick-add" onClick={() => dispatch(addToCart({ product }))}><i className="bi bi-bag-plus" /> Add to bag</button>
      </div>
      <div className="product-card-copy">
        <span className="product-category">{product.category}</span>
        <Link to={`/product/${product.id}`} className="product-name">{product.name}</Link>
        <div className="product-rating"><span><i className="bi bi-star-fill" /> {product.rating}</span><small>({product.reviewCount.toLocaleString('en-IN')})</small></div>
        <div className="product-prices"><strong>{formatPrice(product.price)}</strong><del>{formatPrice(product.originalPrice)}</del><span>{product.discount}% off</span></div>
      </div>
    </article>
  );
}

export function ProductGrid({ items, emptyMessage = 'Try adjusting your filters to find what you’re looking for.' }) {
  if (!items.length) return <div className="empty-state"><i className="bi bi-search" /><h3>No products found</h3><p>{emptyMessage}</p></div>;
  return <div className="product-grid">{items.map((product) => <ProductCard key={product.id} product={product} />)}</div>;
}
