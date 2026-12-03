export default function OrderForm({ open, onClose, onSubmit }) {
  if (!open) return null;
  return (
    <div className="modal-backdrop">
      <form className="order-panel" onSubmit={onSubmit}>
        <div className="cart-heading"><h2>Finaliser la commande</h2><button type="button" className="close-button" onClick={onClose}>×</button></div>
        <label>Nom et prénom<input name="name" required autoComplete="name" placeholder="Votre nom complet" /></label>
        <label>Numéro WhatsApp<input name="phone" required type="tel" autoComplete="tel" placeholder="+229 ..." /></label>
        <label>Ville<input name="city" required placeholder="Ex. Cotonou" /></label>
        <label>Adresse ou lieu de livraison<textarea name="address" rows="2" placeholder="Votre adresse de livraison" /></label>
        <p className="privacy-note">Ces informations servent uniquement au traitement de votre commande.</p>
        <button className="add-button checkout-button" type="submit">Envoyer ma commande sur WhatsApp</button>
      </form>
    </div>
  );
}
