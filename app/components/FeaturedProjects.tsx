import Image from "next/image";

export default function FeaturedProjects() {
  return (
    <section className="section pow-section">
      <div className="container">
        <h2 style={{ textAlign: 'center', fontSize: 'clamp(2rem, 5vw, 3rem)', marginBottom: '1rem' }}>Featured Projects</h2>
        <p style={{ textAlign: 'center', maxWidth: '650px', margin: '0 auto', color: '#666', fontSize: '1.1rem', lineHeight: '1.6' }}>
          A glimpse into some of the prestigious residences we have had the honor to elevate with our craftsmanship.
        </p>
        
        <div className="pow-grid">
          <div className="pow-card">
            <Image src="/pow-1.jpg" alt="The Sharma Residence" width={800} height={600} className="pow-image" />
            <div className="pow-content">
              <h3>The Sharma Residence</h3>
              <p>Nero Portoro Kitchen Island & Countertops</p>
            </div>
          </div>
          
          <div className="pow-card">
            <Image src="/pow-2.jpg" alt="The Gupta Villa" width={800} height={600} className="pow-image" />
            <div className="pow-content">
              <h3>The Gupta Villa</h3>
              <p>Full Travertine Master Bathroom Makeover</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
