export default function Header({ cartCount, onOpenCart, logoUrl }) {
  return (
    <header className="site-header">
      <div className="header-spacer" />
      <a className="main-logo" href="#top" aria-label="VOKAN, accueil">
        {logoUrl ? <img src={logoUrl} alt="Logo principal VOKAN" /> : <span>V O K A N</span>}
      </a>
      <button className="cart-icon" onClick={onOpenCart} aria-label={`Ouvrir le panier, ${cartCount} article(s)`}>
        <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>
        <span className="cart-count">{cartCount}</span>
      </button>
    </header>
  );
}
