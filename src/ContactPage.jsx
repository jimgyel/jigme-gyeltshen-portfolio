import { useState } from 'react';
import { Navbar } from './Components/NavBar';
import { MobileMenu } from './Components/MobileMenu';
import { LoadingScreen } from './Components/LoadingScreen';
import { Contact } from './Components/section/Contact';
import contactArtwork from './assets/info-background.jpg';

export const ContactPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  return (
    <>
    {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
    <div className={`contact-page-shell transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="contact-page-main">
        <section className="contact-hero" style={{ '--contact-art': `url(${contactArtwork})` }}>
          <div className="contact-hero-inner">
            <div className="contact-hero-kicker"><span /> START A CONVERSATION</div>
            <h1>Let’s create<br />something worth<br />remembering.</h1>
            <p>Have an opportunity in mind? I’m available for design and development work. Tell me what you’re working on and let’s create something meaningful.</p>
            <a className="contact-hero-cta" href="#contact">[ SEND A MESSAGE ] <span>↘</span></a>
          </div>
        </section>

        <section className="contact-information" aria-label="Contact information and message form">
          <div className="contact-information-copy">
            <div className="contact-details-label"><span /> CONTACT INFORMATION</div>
            <h2>Say hello. I read<br />every message.</h2>
            <dl className="contact-information-list">
              <div><dt>GENERAL INQUIRIES</dt><dd><a href="mailto:jigme2128@gmail.com">jigme2128@gmail.com</a></dd></div>
              <div><dt>PHONE / WHATSAPP</dt><dd><a href="https://wa.me/97517824022" target="_blank" rel="noreferrer">+975 17824022</a></dd></div>
              <div><dt>LOCATION</dt><dd>Thimphu, Bhutan</dd></div>
            </dl>
            <p className="contact-information-note">Prefer a call? Mention it in your message and we can arrange a time that suits you.</p>
          </div>
          <div className="contact-form-panel">
            <Contact />
          </div>
        </section>
        <section className="who-footer contact-page-connect">
          <div className="who-footer-kicker">[ LET'S CONNECT ]</div>
          <h2>Have an opportunity in mind?<span>Let's create something meaningful.</span></h2>
          <a className="who-footer-link" href="#contact">[ GET IN TOUCH ]</a>
        </section>
      </main>
      <footer className="info-site-footer">
        <div className="info-site-footer-top">
          <div className="info-footer-contact">
            <div className="info-footer-label">START A CONVERSATION</div>
            <a className="info-footer-email" href="mailto:jigme2128@gmail.com">jigme2128@gmail.com</a>
            <a className="info-footer-phone" href="tel:+97517824022">+975 17824022</a>
            <p>Explore my experience, education, and creative work. For professional opportunities or collaboration, feel free to get in touch.</p>
          </div>
          <div className="info-footer-column">
            <div className="info-footer-label">PAGES</div>
            <a href={`${import.meta.env.BASE_URL}#home`}>Home</a>
            <a href={`${import.meta.env.BASE_URL}info.html`}>Info</a>
            <a href={`${import.meta.env.BASE_URL}contact.html`}>Contact</a>
          </div>
          <div className="info-footer-column">
            <div className="info-footer-label">SOCIAL</div>
            <a href="https://www.tiktok.com/@webwispbhutan2025" target="_blank" rel="noreferrer">TikTok</a>
            <a href="https://wa.me/97517824022" target="_blank" rel="noreferrer">WhatsApp</a>
            <a href="https://www.behance.net/jmkelly1" target="_blank" rel="noreferrer">Behance</a>
            <a href="https://www.linkedin.com/in/jigme-gyeltshen-037395284/" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
          <div className="info-footer-column">
            <div className="info-footer-label">STUDIO</div>
            <span>Thimphu, Bhutan</span>
            <span>Collaborating worldwide</span>
            <a href="mailto:jigme2128@gmail.com">jigme2128@gmail.com</a>
          </div>
        </div>
        <a href={`${import.meta.env.BASE_URL}#home`} className="brand-mark info-footer-logo">JIGME<span>®</span></a>
        <div className="info-footer-bottom">
          <span>© 2026 JIGME. ALL RIGHTS RESERVED.</span>
          <span>BASED IN THIMPHU, BHUTAN</span>
        </div>
      </footer>
    </div>
    </>
  );
};
