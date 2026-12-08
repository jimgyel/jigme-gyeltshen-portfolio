import { RevealOnScroll } from '../RevealOnScroll';

const projects = [
  { title: 'Monochrome', type: 'BRAND IDENTITY · 2025', image: 'photo-1594035910387-fea47794261f', tone: 'project-one' },
  { title: 'Earthbound', type: 'PACKAGING · 2024', image: 'photo-1547887538-e3a2f32cb1cc', tone: 'project-two' },
  { title: 'Quiet Form', type: 'ART DIRECTION · 2024', image: 'photo-1490312278390-ab64016e0aa9', tone: 'project-three' },
  { title: 'Made of Bhutan', type: 'CAMPAIGN · 2023', image: 'photo-1500530855697-b586d89ba3ee', tone: 'project-four' },
];

export const Projects = () => (
  <section id="projects" className="portfolio-work">
    <RevealOnScroll>
      <div className="work-inner">
        <div className="work-heading"><p>01 — SELECTED WORK</p><h2>A few things<br />I’ve made.</h2></div>
        <div className="work-grid">
          {projects.map((project, index) => (
            <article className="work-card" key={project.title}>
              <div className={`work-image ${project.tone}`} style={{ backgroundImage: `url(https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=1200&q=85)` }}>
                <span>0{index + 1}</span><b>↗</b>
              </div>
              <div className="work-meta"><h3>{project.title}</h3><p>{project.type}</p></div>
            </article>
          ))}
        </div>
      </div>
    </RevealOnScroll>
  </section>
);
