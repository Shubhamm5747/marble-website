import Image from "next/image";

export default function Hero() {
  return (
    <section className="hero">
      {/* Transparent Navbar */}
      <nav className="absolute top-0 left-0 w-full p-6 md:p-10 z-10">
        <div className="flex items-center justify-between w-full" style={{ maxWidth: '1200px', margin: '0 auto' }}>
          {/* Left Side: Logo */}
          <div 
            className="text-white text-3xl md:text-4xl tracking-widest" 
            style={{ fontFamily: 'var(--font-playfair), serif', fontWeight: 600, textShadow: '0 2px 10px rgba(0,0,0,0.3)' }}
          >
            SVM Arts
          </div>
          
          {/* Right Side: Logo / Image */}
          <div className="flex items-center">
            <div className="relative w-16 h-16 md:w-20 md:h-20 bg-white/10 rounded-full p-2 backdrop-blur-sm border border-white/20 shadow-lg">
              <Image 
                src="/ganesh-1.png" 
                alt="Ganesha Logo" 
                fill
                sizes="(max-width: 768px) 64px, 80px"
                className="object-contain p-1"
              />
            </div>
          </div>
        </div>
      </nav>
      
      <Image 
        src="/hero-bg.jpg" 
        alt="Premium Marble Flooring" 
        fill 
        priority
        className="hero-bg"
      />
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <div className="hero-badge mt-1 relative overflow-hidden">
          {/* Shimmer Effect */}
          <div 
            className="absolute inset-0 z-0 pointer-events-none animate-shimmer" 
            style={{ 
              backgroundImage: 'linear-gradient(120deg, transparent 30%, rgba(255,255,255,0.6) 50%, transparent 70%)',
              backgroundSize: '200% 100%'
            }} 
          />
          
          <span className="relative z-10">📍</span> 
          <span className="relative z-10">Serving Chennai & Hyderabad</span>
        </div>
        <h1 className="hero-title">Shree Vishwakarma Marble Arts</h1>
        <h2 className="hero-tagline">Crafting Timeless Elegance</h2>
        <p className="hero-subtitle">Premium stone surfaces and expert craftsmanship by us. Delivering luxury finishes for homes across Chennai & Hyderabad.</p>
        <a href="#contact" className="btn btn-primary">Get a Free Estimate</a>
      </div>
    </section>
  );
}
