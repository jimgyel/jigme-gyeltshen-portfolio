import { useEffect, useRef, useState } from 'react';
import { Navbar } from './Components/NavBar';
import { MobileMenu } from './Components/MobileMenu';
import { LoadingScreen } from './Components/LoadingScreen';
import infoArtwork from './assets/info-background.jpg';
import practiceArtwork from './assets/jigme-portrait.jpeg';
import javascriptLogo from './assets/JavaScript_shield_logo_(no_text).svg';
import reactLogo from './assets/React_Logo_SVG.svg';
import illustratorLogo from './assets/Adobe_Illustrator_CC_icon.svg';
import photoshopLogo from './assets/Adobe_Photoshop_CC_icon.svg';
import figmaLogo from './assets/Figma-logo.svg';
import angularLogo from './assets/Angular_gradient_logo.png';
import canvaLogo from './assets/Canva_(10).png';

const PracticeStats = () => {
  const statsRef = useRef(null);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setProgress(1);
      return;
    }

    const statsElement = statsRef.current;
    if (!statsElement) return;

    let animationFrame;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();

      let startTime;
      const countUp = (time) => {
        startTime ??= time;
        const elapsed = Math.min((time - startTime) / 1400, 1);
        setProgress(1 - Math.pow(1 - elapsed, 3));
        if (elapsed < 1) animationFrame = requestAnimationFrame(countUp);
      };

      animationFrame = requestAnimationFrame(countUp);
    }, { threshold: 0.35 });

    observer.observe(statsElement);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <div className="practice-stats" ref={statsRef}>
      <div><strong>{(1.5 * progress).toFixed(1)}+</strong><span>Years of Experience</span></div>
      <div><strong>{Math.round(60 * progress)}+</strong><span>Poster Designs</span></div>
      <div><strong>{Math.round(15 * progress)}+</strong><span>UI/UX Prototypes &amp; Projects</span></div>
    </div>
  );
};

const EducationTimeline = () => {
  const timelineRef = useRef(null);
  const [progress, setProgress] = useState(0);
  const education = [
    {
      title: 'National Diploma in ICT',
      school: 'Athang Training Institute · Bhutan',
      period: '6 Aug 2023 – April 2025',
      result: '71.89%',
    },
    {
      title: 'High School',
      school: 'Desi High School',
      level: 'Study Level: 12',
      period: '1 Jan 2022 – 30 Dec 2022',
      description: 'Commerce with Math & Accounts',
      result: '72.00%',
    },
    {
      title: 'Class 10',
      school: 'Chukha Central School',
      level: 'Study Level: 10',
      period: '1 Jan 2019 – 13 Dec 2019',
      description: 'General with Agriculture',
      result: '62.00%',
    },
  ];

  useEffect(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (!('IntersectionObserver' in window)) {
      setProgress(1);
      timeline.querySelectorAll('.education-entry').forEach((entry) => entry.classList.add('is-visible'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        setProgress((current) => Math.max(current, (Number(entry.target.dataset.educationIndex) + 1) / education.length));
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.35 });

    const entries = timeline.querySelectorAll('.education-entry');
    entries.forEach((entry) => observer.observe(entry));
    return () => observer.disconnect();
  }, [education.length]);

  return (
    <div className="education-timeline" ref={timelineRef} style={{ '--education-progress': progress }}>
      {education.map((item, index) => (
        <div className="education-entry" data-education-index={index} key={item.title}>
          <article className="education-card">
            <h4>{item.title}</h4>
            {item.school && <p className="education-school">{item.school}</p>}
            {item.level && <p>{item.level}</p>}
            {item.period && <p className="education-period">{item.period}</p>}
            {item.description && <p>{item.description}</p>}
            {item.result && <p className="education-result">Percentage: {item.result}</p>}
          </article>
          <span className="education-node" aria-hidden="true" />
        </div>
      ))}
    </div>
  );
};

export const InfoPage = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isLoaded, setIsLoaded] = useState(false);

  useEffect(() => {
    const sections = document.querySelectorAll('.info-page-main > section, .info-page-main > footer, .who-followup > .who-section');
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) {
      sections.forEach((section) => section.classList.add('is-in-view'));
      return;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-in-view');
        observer.unobserve(entry.target);
      });
    }, { threshold: 0.01, rootMargin: '0px 0px -4% 0px' });

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  return (
    <>
    {!isLoaded && <LoadingScreen onComplete={() => setIsLoaded(true)} />}
    <div className={`info-page-shell transition-opacity duration-700 ${isLoaded ? 'opacity-100' : 'opacity-0'}`}>
      <Navbar menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <MobileMenu menuOpen={menuOpen} setMenuOpen={setMenuOpen} />
      <main className="info-page-main">
        <section className="info-about-hero" style={{ '--info-art': `url(${infoArtwork})` }}>
          <div className="info-about-inner">
            <div className="info-eyebrow"><span /> A LITTLE ABOUT ME</div>
            <h1>Design with intention.<br />Create <em>with character.</em></h1>
            <div className="info-copy">
              <p className="info-lead">I’m Jigme Gyeltshen, a graphic and UI designer creating visual identities and digital experiences.</p>
              <p className="info-detail">I believe good design goes beyond appearance. It brings clarity to ideas, tells a story, and gives brands a visual language people remember.</p>
            </div>
          </div>
        </section>
        <section className="info-practice">
          <div className="practice-layout">
            <div className="practice-visual">
              <img src={practiceArtwork} alt="Jigme Gyeltshen branding and packaging design" />
              <PracticeStats />
            </div>
            <div className="practice-copy">
              <div className="practice-eyebrow"><span /> 01 — THE PRACTICE</div>
              <h2>A designer from Bhutan, building for the digital world.</h2>
              <div className="who-section">
                <p className="practice-lead">I'm Jigme Gyeltshen, a Graphic and UI/UX Designer based in Thimphu, Bhutan. I work across visual design and digital experiences, combining creativity with technology to create meaningful and functional solutions.</p>
                <p className="practice-detail">My work ranges from visual identities and graphic materials to websites, mobile applications and complex digital systems. I enjoy transforming ideas into thoughtful designs that are not only visually engaging but also practical and easy to use.</p>
              </div>
            </div>
            <div className="who-continuation">
              <div className="who-followup">
                <div className="who-section what-do-section">
                  <div className="practice-eyebrow"><span /> 02 — WHAT I DO</div>
                  <h3>Design with purpose. Build with clarity.</h3>
                  <div className="what-do-grid">
                    <article className="what-do-card what-do-card-static">
                      <div className="what-do-card-image what-do-card-icon-area"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="9" y="9" width="46" height="46" rx="2" /><path d="M9 19h46M16 14h.01M21 14h.01M26 14h.01M19 43l8-17 8 17m-13-6h10m7 4 10-10m-7-3 4 4" /></svg><span>01</span></div>
                      <div className="what-do-card-copy"><h4>Graphic Design</h4><p>Creating visual communication through typography, layout, branding, posters, promotional materials and digital graphics.</p></div>
                    </article>
                    <article className="what-do-card what-do-card-static">
                      <div className="what-do-card-image what-do-card-icon-area"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="10" width="50" height="36" rx="2" /><path d="M7 19h50M15 15h.01M20 15h.01M25 15h.01M18 27h12v12H18zM36 28h14M36 33h11M36 38h8M25 46v7m14-7v7m-20 0h26" /></svg><span>02</span></div>
                      <div className="what-do-card-copy"><h4>UI/UX Design</h4><p>Designing intuitive digital experiences through research, user flows, wireframes, prototypes, interface design and responsive layouts.</p></div>
                    </article>
                    <article className="what-do-card what-do-card-static">
                      <div className="what-do-card-image what-do-card-icon-area"><svg viewBox="0 0 64 64" aria-hidden="true"><rect x="7" y="10" width="50" height="36" rx="2" /><path d="M7 19h50M15 15h.01M20 15h.01M25 15h.01M18 30l-5 5 5 5m28-10 5 5-5 5m-8-13-5 16m0 8v5m-10 0h20" /></svg><span>03</span></div>
                      <div className="what-do-card-copy"><h4>Web Development</h4><p>Bringing designs to life through front-end technologies, translating visual concepts into functional and interactive websites and applications.</p></div>
                    </article>
                  </div>
                </div>

                <div className="who-section who-experience">
                  <div className="practice-eyebrow"><span /> 03 — EXPERIENCE</div>
                  <div className="experience-content">
                    <h3>Design Professionals</h3>
                    <div className="experience-grid">
                      <article className="experience-card">
                        <span className="experience-number">01</span>
                        <div className="experience-role">
                          <h4>Graphic &amp; UI/UX Designer | Web Developer</h4>
                          <p className="experience-meta">NGN Technologies Pvt. Ltd. · Thimphu, Bhutan<br /><em>April 2025 – Present</em></p>
                        </div>
                        <div className="experience-description">
                          <p>Working across graphic design, UI/UX design and web development, contributing to a diverse range of visual communication and digital product projects.</p>
                          <p>My responsibilities include creating promotional and commemorative graphics, including posters celebrating the birth anniversaries of the Druk Gyalpos, important national events of Bhutan, and promotional designs for laptop products.</p>
                          <p>On the digital design side, I have designed UI/UX interfaces and interactive prototypes for government projects and enterprise systems in Bhutan, including websites and mobile applications. My work focuses on creating intuitive user experiences, structured interfaces and visually consistent digital solutions.</p>
                          <p>I also contribute to web development, bringing design concepts to life through functional and interactive digital experiences.</p>
                        </div>
                      </article>
                    <article className="experience-card">
                      <span className="experience-number">02</span>
                      <div className="experience-role">
                        <h4>Freelance Graphic Designer</h4>
                        <p className="experience-meta">WebWisp Bhutan · Independent Creative Brand<br /><em>2025 – Present</em></p>
                      </div>
                      <div className="experience-description">
                        <p>Created visual content for individuals, businesses and event organisers, including esports graphics, concert posters, promotional materials and corporate logos. I also manage the WebWisp Bhutan TikTok account (<a className="experience-link" href="https://www.tiktok.com/@webwispbhutan2025" target="_blank" rel="noreferrer">@webwispbhutan2025</a>), where I showcase selected freelance projects, share completed designs and build an online presence for my creative work.</p>
                      </div>
                    </article>
                    </div>
                  </div>
                </div>

                <div className="who-section who-education">
                  <div className="practice-eyebrow"><span /> 04 — EDUCATION</div>
                  <h3>Building a foundation in technology.</h3>
                  <EducationTimeline />
                </div>

                <div className="who-section who-capabilities">
                  <div className="practice-eyebrow"><span /> 05 — CAPABILITIES</div>
                  <h3>A combination of creative and technical skills.</h3>
                  <div className="software-heading"><strong>SOFTWARE</strong><span>Tools I Use</span></div>
                  <div className="capability-logos" aria-label="Design and development tools">
                    <div className="tool-logo" data-name="Figma"><div className="tool-logo-tile"><img src={figmaLogo} alt="Figma" /></div></div>
                    <div className="tool-logo" data-name="Adobe Photoshop"><div className="tool-logo-tile"><img src={photoshopLogo} alt="Adobe Photoshop" /></div></div>
                    <div className="tool-logo" data-name="Adobe Illustrator"><div className="tool-logo-tile"><img src={illustratorLogo} alt="Adobe Illustrator" /></div></div>
                    <div className="tool-logo" data-name="Canva"><div className="tool-logo-tile"><img src={canvaLogo} alt="Canva" /></div></div>
                    <div className="tool-logo" data-name="JavaScript"><div className="tool-logo-tile"><img src={javascriptLogo} alt="JavaScript" /></div></div>
                    <div className="tool-logo" data-name="React"><div className="tool-logo-tile"><img src={reactLogo} alt="React" /></div></div>
                    <div className="tool-logo" data-name="Angular"><div className="tool-logo-tile"><img src={angularLogo} alt="Angular" /></div></div>
                  </div>
                </div>

                <section className="who-footer">
                  <div className="who-footer-kicker">[ LET'S CONNECT ]</div>
                  <h2>Have an opportunity in mind?<span>Let's create something meaningful.</span></h2>
                  <a className="who-footer-link" href={`${import.meta.env.BASE_URL}contact.html`}>[ GET IN TOUCH ]</a>
                </section>
              </div>
            </div>
          </div>
        </section>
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
      </main>
    </div>
    </>
  );
};
