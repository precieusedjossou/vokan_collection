import { useMemo, useState } from 'react';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import ProductCard from './components/ProductCard.jsx';
import Cart from './components/Cart.jsx';
import OrderForm from './components/OrderForm.jsx';
import { products, formatPrice } from './data/products.js';

// Remplace ces URL par tes images si tu souhaites en changer.
const logoUrl = 'https://i.postimg.cc/MTdVXRxh/marque-vokan-simple-removebg-preview-(1).png';
const secondaryLogoUrl = '';
const heroImageUrl = 'https://i.postimg.cc/fLWt6C1g/Whats-App-Image-2026-12-03-at-15-59-16.jpg';
// Remplace XXXXXXXXX par ton numéro WhatsApp, sans + ni espaces.
const whatsappNumber = '22963624624';

export default function App() {
  const [cart, setCart] = useState([]);
  const [cartOpen, setCartOpen] = useState(false);
  const [formOpen, setFormOpen] = useState(false);
  const cartCount = useMemo(() => cart.reduce((sum, item) => sum + item.quantity, 0), [cart]);

  function addToCart(product) {
    setCart((current) => {
      const found = current.find((item) => item.id === product.id);
      if (found) {
        return current.map((item) => item.id === product.id
          ? { ...item, quantity: item.quantity + 1 }
          : item);
      }
      return [...current, { ...product, quantity: 1 }];
    });
  }

  function changeQuantity(id, amount) {
    setCart((current) => current
      .map((item) => item.id === id ? { ...item, quantity: item.quantity + amount } : item)
      .filter((item) => item.quantity > 0));
  }

  function removeItem(id) {
    setCart((current) => current.filter((item) => item.id !== id));
  }

  function checkout() {
    setCartOpen(false);
    setFormOpen(true);
  }

  function submitOrder(event) {
    event.preventDefault();
    if (!cart.length) return;
    const data = new FormData(event.currentTarget);
    const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);
    const lines = cart.map((item) =>
      `• ${item.name} — Quantité : ${item.quantity} — ${formatPrice(item.price * item.quantity)}`
    ).join('\n');
    const message = `Bonjour VOKAN, je souhaite passer commande.\n\n${lines}\n\nTotal : ${formatPrice(total)}\n\nNom : ${data.get('name')}\nTéléphone : ${data.get('phone')}\nVille : ${data.get('city')}\nAdresse : ${data.get('address') || 'Non précisée'}`;

    if (whatsappNumber.includes('X')) {
      alert('Ajoute d’abord ton numéro WhatsApp dans src/App.jsx (const whatsappNumber).');
      return;
    }

    window.open(`https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`, '_blank', 'noopener,noreferrer');
    setFormOpen(false);
  }

  return (
    <div className="app">
      <Header cartCount={cartCount} onOpenCart={() => setCartOpen(true)} logoUrl={logoUrl} />
      <main>
        <Hero heroImageUrl={heroImageUrl} secondaryLogoUrl={secondaryLogoUrl} />
        <section className="collection-section" id="collection">
          <h2>DES CRÉATIONS. UNE IDENTITÉ.</h2>
          <div className="product-grid">
            {products.map((product) => <ProductCard key={product.id} product={product} onAdd={addToCart} />)}
          </div>
        </section>
        <section className="values-strip" aria-label="Les valeurs de VOKAN">
          <div><span className="value-symbol">◇</span><span>Qualité et finitions</span></div>
          <div><span className="value-symbol">✳</span><span>Création au Bénin</span></div>
          <div><span className="value-symbol">⌘</span><span>Héritage culturel</span></div>
        </section>
      </main>
      <footer className="site-footer">
        <span>VOKAN</span>
        <p>Tradition en héritage, style en signature.</p>
        <small>© {new Date().getFullYear()} VOKAN. Tous droits réservés.</small>
      </footer>
      <Cart open={cartOpen} items={cart} onClose={() => setCartOpen(false)} onQuantity={changeQuantity} onRemove={removeItem} onCheckout={checkout} />
      <OrderForm open={formOpen} onClose={() => setFormOpen(false)} onSubmit={submitOrder} />
    </div>
  );
}
