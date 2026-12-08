import { useEffect, useState } from 'react';
import { RevealOnScroll } from '../RevealOnScroll';
import area51Poster from '../../assets/Area 51.png';
import albumCover from '../../assets/Album cover.png';
import dragonTourPoster from '../../assets/Music Poster.png';
import pemaYoginiPoster from '../../assets/Screenshot 2025-05-30 130219.png';
import soyaFamilyPoster from '../../assets/Soya Final.png';
import wednesdayTeaPoster from '../../assets/wednesday final.png';
import backPoster from '../../assets/Back.png';
import group277Poster from '../../assets/Group 277.png';
import kingAnniversaryPoster from '../../assets/kingFinal.png';
import posterAd from '../../assets/Poster Ad.png';
import finalPoster from '../../assets/Final.png';
import zhabdrungPoster from '../../assets/Zhabdrung kuchoe final.png';
import gyalseyPoster from '../../assets/WhatsApp Image 2026-12-08 at 12.44.58 PM.jpeg';
import thirdKingPoster from '../../assets/WhatsApp Image 2026-12-08 at 12.44.58 PM (1).jpeg';
import gyaltsuenPoster from '../../assets/WhatsApp Image 2026-12-08 at 12.44.58 PM (2).jpeg';

const creativeProjects = [
  { title: 'Dragons on Tour', type: 'MUSIC EVENT POSTER', image: dragonTourPoster, alt: 'Dragons on Tour event poster by Higher Perspective Entertainment' },
  { title: 'Soya Family', type: 'PROMOTIONAL POSTER', image: soyaFamilyPoster, alt: 'Soya Family Japan Edition promotional poster' },
  { title: 'Pema Yogini Yuphel', type: 'ARTIST PROMOTION', image: pemaYoginiPoster, alt: 'Pema Yogini Yuphel brand ambassador announcement poster' },
  { title: 'Wednesday', type: 'PRODUCT CAMPAIGN', image: wednesdayTeaPoster, alt: 'Wednesday brown sugar milk tea promotional poster' },
  { title: '3 AM', type: 'MUSIC POSTER', image: albumCover, alt: '3 AM Tsering Tashi music poster' },
  { title: 'Area 51', type: 'ESPORTS PROMOTION', image: area51Poster, alt: 'Area 51 esports promotional poster' },
];

const professionalProjects = [
  { title: 'Birth Anniversary of the Gyalsey', type: 'CORPORATE COMMEMORATION', image: gyalseyPoster, alt: 'NGN Technologies poster celebrating the Gyalsey’s 10th birth anniversary' },
  { title: 'Father of Modern Bhutan', type: 'CORPORATE COMMEMORATION', image: thirdKingPoster, alt: 'NGN Technologies poster honoring the Third King of Bhutan' },
  { title: 'Birth Anniversary of Her Majesty', type: 'CORPORATE COMMEMORATION', image: gyaltsuenPoster, alt: 'NGN Technologies poster celebrating the Gyaltsuen’s 36th birth anniversary' },
  { title: 'Smart Locker', type: 'PRODUCT ADVERTISEMENT', image: posterAd, alt: 'Godrej smart locker product advertisement for NGN Technologies' },
  { title: 'His Majesty the Fourth Druk Gyalpo', type: 'NATIONAL COMMEMORATION', image: kingAnniversaryPoster, alt: 'Commemorative poster for His Majesty the Fourth Druk Gyalpo' },
  { title: 'His Majesty the King', type: 'BIRTHDAY CAMPAIGN', image: group277Poster, alt: 'NGN Technologies poster celebrating His Majesty the King’s 46th birth anniversary' },
  { title: 'Dell Pro 14', type: 'PRODUCT ADVERTISEMENT', image: finalPoster, alt: 'Dell Pro 14 laptop advertisement for NGN Technologies' },
  { title: 'Zhabdrung Kuchoe', type: 'CULTURAL COMMEMORATION', image: zhabdrungPoster, alt: 'Zhabdrung Kuchoe commemorative poster' },
  { title: 'Corporate Campaign', type: 'PROMOTIONAL DESIGN', image: backPoster, alt: 'Corporate promotional poster designed for NGN Technologies' },
];

const WorkSection = ({ id, label, title, description, projects, secondary = false, onOpen }) => (
  <section id={id} className={`portfolio-work${secondary ? ' portfolio-work-secondary' : ''}`}>
    <RevealOnScroll>
      <div className="work-inner">
        <div className="work-heading">
          <div className="work-heading-copy">
            <p><span /> {label}</p>
            <h2>{title}</h2>
          </div>
          <div className="work-heading-description">{description}</div>
        </div>
        <div className="work-grid">
          {projects.map((project, index) => (
            <article className="work-card" key={project.title}>
              <button className="work-image" type="button" onClick={() => onOpen(project)} aria-label={`Open ${project.title} image`}>
                <img src={project.image} alt={project.alt} loading="lazy" />
              </button>
              <div className="work-meta"><h3>{project.title}</h3><span>{String(index + 1).padStart(2, '0')}</span></div>
              <div className="work-card-caption"><p>{project.type}</p><span>{secondary ? 'PROFESSIONAL' : 'FREELANCE'}</span></div>
            </article>
          ))}
        </div>
      </div>
    </RevealOnScroll>
  </section>
);

export const Projects = () => {
  const allProjects = [...creativeProjects, ...professionalProjects];
  const projectCount = allProjects.length;
  const [activeIndex, setActiveIndex] = useState(null);
  const isLightboxOpen = activeIndex !== null;

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setActiveIndex(null);
      if (event.key === 'ArrowRight') setActiveIndex((current) => (current + 1) % projectCount);
      if (event.key === 'ArrowLeft') setActiveIndex((current) => (current - 1 + projectCount) % projectCount);
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, projectCount]);

  const openProject = (project) => {
    setActiveIndex(allProjects.findIndex((item) => item.title === project.title));
  };

  const activeProject = activeIndex === null ? null : allProjects[activeIndex];

  return (
    <>
    <WorkSection
      id="projects"
      label="01. FREELANCE & CREATIVE DESIGNS"
      title={<>A selection of<br />things I’ve made.</>}
      description="A collection of graphic design, campaign visuals and brand identity work."
      projects={creativeProjects}
      onOpen={openProject}
    />
    <WorkSection
      id="professional-designs"
      label="02. PROFESSIONAL & CORPORATE DESIGNS"
      title={<>Designs for business,<br />culture and community.</>}
      description="Professional campaigns, commemorative artwork and product promotions created with NGN Technologies."
      projects={professionalProjects}
      secondary
      onOpen={openProject}
    />
    {activeProject && (
      <div className="work-lightbox" role="dialog" aria-modal="true" aria-label={`${activeProject.title} image viewer`} onClick={() => setActiveIndex(null)}>
        <button className="work-lightbox-close" type="button" onClick={() => setActiveIndex(null)} aria-label="Close image viewer">×</button>
        <button className="work-lightbox-nav work-lightbox-previous" type="button" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex - 1 + projectCount) % projectCount); }} aria-label="Previous image">←</button>
        <figure className="work-lightbox-figure" onClick={(event) => event.stopPropagation()}>
          <img src={activeProject.image} alt={activeProject.alt} />
          <figcaption><span>{activeProject.title}</span><span>{String(activeIndex + 1).padStart(2, '0')} / {String(projectCount).padStart(2, '0')}</span></figcaption>
        </figure>
        <button className="work-lightbox-nav work-lightbox-next" type="button" onClick={(event) => { event.stopPropagation(); setActiveIndex((activeIndex + 1) % projectCount); }} aria-label="Next image">→</button>
      </div>
    )}
    </>
  );
};
