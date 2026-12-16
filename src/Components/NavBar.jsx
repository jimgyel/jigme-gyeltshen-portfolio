import { useEffect } from 'react';

export const Navbar = ({ menuOpen, setMenuOpen }) => {
  const home = import.meta.env.BASE_URL;
  const contact = `${home}contact.html`;
  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => { document.body.style.overflow = ''; };
  }, [menuOpen]);

  return (
    <nav className="portfolio-nav">
      <div className="nav-inner">
        <a href={`${home}#home`} className="brand-mark">JIGME<span>®</span></a>
        <span className="nav-location"><i /> THIMPHU, BHUTAN</span>
        <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">{menuOpen ? 'CLOSE ×' : 'MENU +'}</button>
        <div className="nav-links">
          <a href={`${home}#projects`}>WORK</a><a href={`${home}info.html`}>INFO</a><a href={contact}>CONTACT</a>
          <a className="nav-project" href={`${home}Jigme Gyeltshen CV.pdf`} download="Jigme Gyeltshen CV.pdf">[ DOWNLOAD CV ]</a>
        </div>
      </div>
    </nav>
  );
};
