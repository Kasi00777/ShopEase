export default function Stars({ rating, label = true }) {
  return <span className="stars" aria-label={`${rating} out of 5 stars`}>{Array.from({ length: 5 }, (_, index) => <i key={index} className={`bi ${index < Math.round(rating) ? 'bi-star-fill' : 'bi-star'}`} />)}{label && <small>{rating}</small>}</span>;
}
