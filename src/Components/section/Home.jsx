import heroBackground from '../../assets/hero-background.jpg';

const contactPage = `${import.meta.env.BASE_URL}contact.html`;

export const Home = () => (
  <section id="home" className="portfolio-hero" style={{ '--hero-art': `url(${heroBackground})` }}>
    <div className="hero-grain" aria-hidden="true" />
    <div className="hero-inner">
      <div className="hero-kicker"><span /> JIGME GYELTSHEN&nbsp; / &nbsp;GRAPHIC &amp; UI DESIGNER</div>
      <div className="hero-main hero-main-single">
        <div className="hero-copy">
          <h1>Design that<br />makes you<br /><em>feel something.</em></h1>
        </div>
      </div>
      <div className="hero-footer">
        <div className="hero-socials"><a href="https://www.tiktok.com/@webwispbhutan2025" target="_blank" rel="noreferrer">TIKTOK</a><a href="https://www.behance.net/jmkelly1" target="_blank" rel="noreferrer">BEHANCE</a><a href="https://www.linkedin.com/in/jigme-gyeltshen-037395284/" target="_blank" rel="noreferrer">LINKEDIN</a></div>
        <a href={contactPage} className="availability">[ AVAILABLE FOR PROJECTS ]</a>
      </div>
    </div>
    <div className="hero-side-note">BRANDING&nbsp; · &nbsp;DIGITAL&nbsp; · &nbsp;ART DIRECTION</div>
  </section>
);
