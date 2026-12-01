export default function Services() {
  return (
    <section className="section">
      <div className="container text-center">
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>Our Expertise</h2>
        <p style={{ maxWidth: '650px', margin: '0 auto', color: '#666', fontSize: '1.1rem', lineHeight: '1.6' }}>
          We specialize in transforming spaces with high-end marble installations, ensuring durability, precision, and breathtaking aesthetics.
        </p>
        
        <div className="services-grid text-left">
          <div className="service-card">
            <div className="service-icon">✦</div>
            <h3>Italian Marble Flooring</h3>
            <p>Flawless installation of premium Italian marble, providing a seamless and highly polished finish for your living spaces.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⬡</div>
            <h3>Luxury Countertops</h3>
            <p>Custom-cut marble and granite for kitchen islands and countertops, combining heat resistance with striking natural veins.</p>
          </div>
          <div className="service-card">
            <div className="service-icon">⚱</div>
            <h3>Bathroom Elevations</h3>
            <p>Transform your bathroom into a spa-like retreat with textured travertine or sleek onyx wall cladding and flooring.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
