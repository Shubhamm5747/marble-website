async function Year() {
  'use cache';
  return <span>{new Date().getFullYear()}</span>;
}

export default function Footer() {
  return (
    <footer className="footer" id="contact">
      <div className="container">
        <div className="footer-grid">
          
          {/* Left: Contact Form */}
          <div className="footer-form-col">
            <h2>Contact us for a site visit and quotation of the project</h2>
            <p className="footer-subtitle">Fill out the form below and we will get back to you shortly.</p>
            <form action="https://formsubmit.co/shubhamk5747@gmail.com" method="POST" className="contact-form">
              <input type="hidden" name="_captcha" value="false" />
              <input type="hidden" name="_subject" value="New Marble Project Inquiry!" />
              <input type="text" name="name" placeholder="Your Name" required />
              <input type="tel" name="phone" placeholder="Phone Number" required />
              <textarea name="message" placeholder="Tell us about your project..." rows={4} required></textarea>
              <button type="submit" className="btn btn-primary" style={{ width: '100%', border: 'none', cursor: 'pointer', fontSize: '1.1rem', padding: '1rem' }}>Send Request</button>
            </form>
          </div>

          {/* Right: Direct Contact & Socials */}
          <div className="footer-info-col">
            <h3 className="text-4xl mb-4 leading-tight" style={{ fontFamily: 'var(--font-playfair)' }}>
              Shree Vishwakarma Marble Arts
            </h3>
            
            <p className="flex items-center gap-2 mb-4 text-lg text-slate-200 opacity-90">
              <span className="text-xl">📍</span> Madhavaram, Chennai, Tamil Nadu - 600060
            </p>

            <p className="mb-10 leading-relaxed text-white opacity-80">
              Premium stone surfaces and expert craftsmanship by us. Delivering luxury finishes for homes across Chennai & Hyderabad.
            </p>
            
            <div className="contact-links">
              <a href="mailto:dinesh98407@gmail.com" className="contact-link">
                <span className="icon">✉</span> dinesh98407@gmail.com
              </a>
              <a href="https://wa.me/919840734378?text=Hi%20Dinesh,%20I%20would%20like%20to%20discuss%20a%20marble%20project." target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-[280px] px-6 py-3 font-semibold text-white transition-all duration-300 rounded-lg bg-[#25D366] hover:bg-[#1EBE5D] hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(37,211,102,0.6)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={{marginRight: '8px'}}><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.489-1.761-1.663-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Chat on WhatsApp
              </a>
              <a href="https://www.youtube.com/@Marbleworks_dinesh" target="_blank" rel="noopener noreferrer" className="inline-flex items-center justify-center w-full sm:w-[280px] px-6 py-3 font-semibold text-white transition-all duration-300 rounded-lg bg-[#FF0000] hover:bg-[#CC0000] hover:-translate-y-1 hover:shadow-[0_10px_25px_rgba(255,0,0,0.6)]">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg" style={{marginRight: '8px'}}><path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/></svg>
                Subscribe on YouTube
              </a>
            </div>
          </div>
        </div>
        
        <div style={{ marginTop: '4rem', paddingTop: '2rem', borderTop: '1px solid rgba(255,255,255,0.1)', display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', opacity: 0.7 }}>
          <p style={{ fontSize: '1.1rem', fontFamily: 'var(--font-playfair)' }}>
            Shree Vishwakarma Marble Arts © <Year />
          </p>
          <p style={{ fontSize: '0.9rem', color: '#ccc' }}>Based in Chennai • Founded by Dinesh Suthar</p>
        </div>
      </div>
    </footer>
  );
}
