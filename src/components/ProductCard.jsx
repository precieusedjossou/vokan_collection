import { formatPrice } from '../data/products.js';

export default function ProductCard({ product, onAdd }) {
  return (
    <article className="product-card">
      <div className="product-image-wrap">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
          onError={(event) => {
            event.currentTarget.style.display = 'none';
            event.currentTarget.nextElementSibling.style.display = 'grid';
          }}
        />
        <div className="product-placeholder" aria-label="Photo du produit non disponible">
          <span>Photo du produit</span>
        </div>
      </div>
      <div className="product-info">
        <h3>{product.name}</h3>
        <p className="product-description">{product.description}</p>
        <p className="product-price">{formatPrice(product.price)}</p>
        <button className="add-button" type="button" onClick={() => onAdd(product)}>
          Ajouter au panier
        </button>
      </div>
    </article>
  );
}
