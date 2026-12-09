import { RevealOnScroll } from '../RevealOnScroll';

const projects = [
  {
    title: 'AS Bhutan Travels Website',
    client: 'AS Bhutan Travels',
    date: 'TOURISM WEBSITE',
    description: 'Designed a tourism website experience to help visitors explore Bhutan travel services and plan their journeys.',
    href: 'https://www.asbhutantravels.com/',
  },
  {
    title: 'CRST Website',
    client: 'Royal Monetary Authority',
    date: 'APR — MAY 2025',
    description: 'Designed responsive page layouts and navigation, with interactive details and a consistent visual system.',
  },
  {
    title: 'PThrompay Mobile App',
    client: 'Phuentsholing Thromde',
    date: 'MAY — JUN 2025',
    description: 'Created user flows, wireframes, prototypes and high fidelity screens for a clear digital payment experience.',
  },
  {
    title: 'Blockchain Land Registry Hackathon',
    client: 'GovTech',
    date: 'JUN 2025',
    description: 'Designed core system flows and interfaces during a one day, time constrained hackathon.',
  },
  {
    title: 'iComs System',
    client: 'Royal Monetary Authority (RMA)',
    date: 'JUL — AUG 2025',
    description: 'Developed user flows, wireframes and interface designs for core system modules and workflows.',
  },
  {
    title: 'Nga Yoe App',
    client: 'NPPF · Liveliness Test',
    date: 'SEP — OCT 2025',
    description: 'Designed verification flows and high fidelity screens for a user friendly digital liveliness test.',
  },
  {
    title: 'ERP Core System',
    client: 'NPPF',
    date: 'NOV 2025 — JAN 2026',
    description: 'Designed enterprise modules and business workflows, with reusable components and data interfaces.',
  },
  {
    title: 'Full ERP System',
    client: 'NGN Technologies',
    date: 'FEB — MAR 2026',
    description: 'Designed dashboards, forms, tables and complex workflows across business and administrative modules.',
  },
  {
    title: 'ERP System',
    client: 'Office of the Attorney General',
    date: 'PROJECT EXPERIENCE',
    description: 'Designed administrative workflows and reusable interfaces to simplify complex operational tasks.',
  },
  {
    title: 'Smart Parking',
    client: 'Thimphu Thromde',
    date: 'MAR — APR 2026',
    description: 'Created parking discovery, availability, booking and payment experiences for users and administrators.',
  },
  {
    title: 'Housing System & Website',
    client: 'NPPF',
    date: 'PROJECT EXPERIENCE',
    description: 'Designed responsive housing and property management interfaces, dashboards and reusable components.',
  },
  {
    title: 'Vehicle Tracking System',
    client: 'BCTA',
    date: 'APR 2026',
    description: 'Designed real time vehicle location, status and monitoring views for efficient fleet management.',
  },
  {
    title: 'Smart Driving Test',
    client: 'BCTA',
    date: 'MAY 2026',
    description: 'Designed registration, scheduling, assessment and results flows for users and administrators.',
  },
  {
    title: 'ERP Core System',
    client: 'Thimphu Thromde',
    date: 'JUN 2026',
    description: 'Created consistent interfaces for municipal operations, including dashboards and data heavy workflows.',
  },
  {
    title: 'Mines Administrative System',
    client: 'Ministry of Energy and Natural Resources',
    date: 'JUN 2026',
    description: 'Designed administrative flows and data interfaces to support mining related operations.',
  },
  {
    title: 'Digital System',
    client: 'Bhutan Food & Drug Authority',
    date: 'JUL — AUG 2026',
    description: 'Designed process focused interfaces and reusable patterns for key administrative workflows.',
  },
  {
    title: 'Integrated Financial Management Information System',
    client: 'Ministry of Finance',
    date: 'AUG 2026 — PRESENT',
    description: 'Designing dashboards, approvals and data driven workflows for financial and payroll operations.',
  },
];

export const DigitalExperiences = () => (
  <section id="digital-experiences" className="digital-experiences">
    <RevealOnScroll>
      <div className="digital-experiences-inner">
        <header className="digital-experiences-heading">
          <div className="digital-experiences-kicker"><span /> 03. UI/UX &amp; DIGITAL EXPERIENCES</div>
          <div className="digital-experiences-title-row">
            <h2>Thoughtful interfaces<br />for real world systems.</h2>
            <p>Selected digital products and systems from my professional experience, shaped around clear workflows and useful interactions.</p>
          </div>
        </header>

        <div className="digital-project-list">
          {projects.map((project, index) => {
            const content = (
              <>
                <span className="digital-project-number">{String(index + 1).padStart(2, '0')}</span>
                <div className="digital-project-main">
                  <div className="digital-project-meta"><span>{project.client}</span><time>{project.date}</time></div>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                </div>
                {project.href && <span className="digital-project-mark" aria-hidden="true">↗</span>}
              </>
            );

            return project.href ? (
              <a className="digital-project digital-project-link" href={project.href} target="_blank" rel="noreferrer" key={`${project.title}-${project.client}`} aria-label={`Visit ${project.title}`}>
                {content}
              </a>
            ) : (
              <article className="digital-project digital-project-static" key={`${project.title}-${project.client}`}>
                {content}
              </article>
            );
          })}
        </div>
      </div>
    </RevealOnScroll>
  </section>
);
