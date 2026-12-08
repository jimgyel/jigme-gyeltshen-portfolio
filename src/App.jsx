
import './App.css'
import React, { useState } from 'react';
import { Navbar } from './Components/NavBar';
import { LoadingScreen } from './Components/LoadingScreen';
import { MobileMenu } from './Components/MobileMenu';
import { Home } from './Components/section/Home';
import { Projects } from './Components/section/Projects';
import { DigitalExperiences } from './Components/section/DigitalExperiences';
import "./index.css"; 

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return(
  <> {!isLoaded &&<LoadingScreen onComplete={() => setIsLoaded(true)}/>} 
  <div className={`min-h-screen transition-opacity duration-700 ${
    isLoaded ? "opacity-100":"opacity-0"
    }bg-black text-gray-100`}
    >
    <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <Home />
    <section className="home-intro" aria-labelledby="home-intro-title">
      <div className="home-intro-label"><span /> ABOUT ME</div>
      <div className="home-intro-content">
        <h2 id="home-intro-title">I create visual identities and digital experiences with purpose.</h2>
        <div className="home-intro-stats">
          <div><strong>1.5+</strong><span>Years of Experience</span></div>
          <div><strong>60+</strong><span>Poster Designs</span></div>
          <div><strong>15+</strong><span>UI/UX Projects</span></div>
        </div>
        <a className="home-intro-link" href={`${import.meta.env.BASE_URL}info.html`}>[ MORE ABOUT ME ]</a>
      </div>
    </section>
    <Projects/>
    <DigitalExperiences />
    <section className="who-footer home-connect-section">
      <div className="who-footer-kicker">[ LET'S CONNECT ]</div>
      <h2>Have an opportunity in mind?<span>Let's create something meaningful.</span></h2>
      <a className="who-footer-link" href={`${import.meta.env.BASE_URL}contact.html`}>[ GET IN TOUCH ]</a>
    </section>
    <footer className="info-site-footer home-site-footer">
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
}

export default App
