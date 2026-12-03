export default function Hero({ heroImageUrl, secondaryLogoUrl }) {
  return (
    <section
      className="hero"
      id="top"
      aria-label="Bannière VOKAN"
      style={heroImageUrl ? { backgroundImage: `url("${heroImageUrl}")` } : undefined}
    >
      <div className="hero-copy">
        {secondaryLogoUrl
          ? <img className="secondary-logo" src={secondaryLogoUrl} alt="Logo VOKAN" />
          : <div className="secondary-wordmark"></div>}
      </div>
    </section>
  );
}
