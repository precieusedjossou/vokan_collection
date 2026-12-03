import { formatPrice } from '../data/products.js';

export default function Cart({ open, items, onClose, onQuantity, onRemove, onCheckout }) {
  if (!open) return null;
  const total = items.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="modal-backdrop" onMouseDown={(event) => {
      if (event.target === event.currentTarget) onClose();
    }}>
      <section className="cart-panel" role="dialog" aria-modal="true" aria-labelledby="cart-title">
        <div className="cart-heading">
          <h2 id="cart-title">Votre panier</h2>
          <button className="close-button" type="button" onClick={onClose} aria-label="Fermer">×</button>
        </div>
        {items.length === 0 ? <p className="empty-cart">Votre panier est encore vide.</p> : <>
          <div className="cart-items">
            {items.map((item) => <div className="cart-row" key={item.id}>
              <div className="cart-thumb">
                <img src={item.image} alt="" onError={(event) => { event.currentTarget.style.display = 'none'; }} />
              </div>
              <div className="cart-item-details">
                <strong>{item.name}</strong>
                <span>{formatPrice(item.price)}</span>
                <div className="quantity-controls">
                  <button type="button" onClick={() => onQuantity(item.id, -1)} aria-label="Diminuer la quantité">−</button>
                  <span>{item.quantity}</span>
                  <button type="button" onClick={() => onQuantity(item.id, 1)} aria-label="Augmenter la quantité">+</button>
                  <button className="remove-button" type="button" onClick={() => onRemove(item.id)}>Supprimer</button>
                </div>
              </div>
            </div>)}
          </div>
          <div className="cart-total"><span>Total</span><strong>{formatPrice(total)}</strong></div>
          <button className="add-button checkout-button" type="button" onClick={onCheckout}>Passer la commande</button>
        </>}
      </section>
    </div>
  );
}
