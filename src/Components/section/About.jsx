import { RevealOnScroll } from '../RevealOnScroll';

export const About = () => (
  <section id="about" className="about-section">
    <RevealOnScroll>
      <div className="about-layout">
        <div className="about-label"><span /> ABOUT ME</div>
        <div className="about-content">
          <h2>I design brands and digital experiences.</h2>
          <p className="about-intro">I’m Jigme Gyeltshen, a graphic and UI designer focused on clear, thoughtful work that helps brands connect with people.</p>

          <div className="about-specialties">
            <article>
              <h3>GRAPHIC DESIGN</h3>
              <p>Brand identity, logo design, packaging, and advertising.</p>
            </article>
            <article>
              <h3>UI / UX DESIGN</h3>
              <p>Web and mobile interfaces, wireframes, and prototypes.</p>
            </article>
            <article>
              <h3>EXPERIENCE</h3>
              <p>NGN Technologies · Designer<br />2025 — Present</p>
            </article>
          </div>

          <div className="about-bottom">
            <a href={`${import.meta.env.BASE_URL}info.html`}>[ MORE ABOUT ME ]</a>
          </div>
        </div>
      </div>
    </RevealOnScroll>
  </section>
);
