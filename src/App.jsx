
import './App.css'
import React, { useEffect, useRef, useState } from 'react';
import { Navbar } from './Components/NavBar';
import { LoadingScreen } from './Components/LoadingScreen';
import { MobileMenu } from './Components/MobileMenu';
import { Home } from './Components/section/Home';
import { Projects } from './Components/section/Projects';
import { DigitalExperiences } from './Components/section/DigitalExperiences';
import "./index.css"; 

const HomeIntroStats = () => {
  const statsRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return undefined;
    }

    const element = statsRef.current;
    if (!element) return undefined;

    let frameId;
    let startTime;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      const countUp = (time) => {
        startTime ??= time;
        const elapsed = Math.min((time - startTime) / 1400, 1);
        setProgress(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) frameId = requestAnimationFrame(countUp);
      };

      frameId = requestAnimationFrame(countUp);
    }, { threshold: 0.35 });

    observer.observe(element);
    return () => {
      observer.disconnect();
      if (frameId) cancelAnimationFrame(frameId);
    };
  }, []);

  const stats = [
    { target: 1.5, decimals: 1, label: 'Years of Experience' },
    { target: 60, decimals: 0, label: 'Poster Designs' },
    { target: 15, decimals: 0, label: 'UI/UX Projects' },
  ];

  return (
    <div className="home-intro-stats" ref={statsRef}>
      {stats.map(({ target, decimals, label }) => (
        <div key={label}>
          <strong>{`${(target * progress).toFixed(decimals)}+`}</strong>
          <span>{label}</span>
        </div>
      ))}
    </div>
  );
};

function App() {
  const [isLoaded, setIsLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  return(
  <> {!isLoaded &&<LoadingScreen onComplete={() => setIsLoaded(true)}/>} 
  <div className={`min-h-screen transition-opacity duration-700 ${
    isLoaded ? "opacity-100":"opacity-0"
    } bg-black text-gray-100`}
    >
    <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen}/>
    <Home />
    <section className="home-intro" aria-labelledby="home-intro-title">
      <div className="home-intro-label"><span /> ABOUT ME</div>
      <div className="home-intro-content">
        <h2 id="home-intro-title">I create visual identities and digital experiences with purpose.</h2>
        <HomeIntroStats />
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
}

export default App
