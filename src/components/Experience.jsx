import { useState } from 'react';

const EXPERIENCES = [
  {
    id: 'ultimez',
    company: 'Ultimez Technology Pvt. Limited',
    companyShort: 'Ultimez Technology',
    role: 'MERN Stack Intern',
    type: 'Remote',
    period: 'April 2026 – May 2026',
    bullets: [
      'Developed an interactive e-commerce product configurator enabling real-time customization, improving user engagement.',
    ],
    tech: ['React.js', 'Node.js', 'Express.js', 'MongoDB', 'REST APIs', 'Git'],
  },
  {
    id: 'acropolis-blockchain',
    company: 'Acropolis Blockchain Club, AITR',
    companyShort: 'Blockchain Club',
    role: 'Web Developer',
    type: 'Indore, India',
    period: 'Aug 2024 – Present',
    bullets: [
      'Built and maintained responsive web interfaces for technical events with 100+ participants, ensuring seamless event registration and real-time updates.',
      'Led front-end development for blockchain-themed project showcases, improving club visibility and member engagement.',
      'Implemented performance-optimised static pages and deployed via Vercel with CI/CD integration.',
    ],
    tech: ['HTML5', 'CSS3', 'JavaScript', 'React.js', 'Vercel'],
  },

];

export default function Experience() {
  const [active, setActive] = useState('ultimez');
  const exp = EXPERIENCES.find(e => e.id === active);

  return (
    <section className="section fade-in" id="experience">
      <h2 className="section-heading">
        <span>03.</span> Experience
      </h2>

      <div className="experience-layout">
        {/* Tabs */}
        <div className="exp-tabs">
          {EXPERIENCES.map(e => (
            <button
              key={e.id}
              className={`exp-tab ${active === e.id ? 'active' : ''}`}
              onClick={() => setActive(e.id)}
            >
              {e.companyShort}
            </button>
          ))}
        </div>

        {/* Content */}
        <div className="exp-content fade-in" key={active}>
          <div className="exp-role">
            {exp.role}{' '}
            <span>@ {exp.company}</span>
          </div>
          <div className="exp-date">
            {exp.period} · {exp.type}
          </div>

          <ul className="exp-bullets">
            {exp.bullets.map((b, i) => (
              <li key={i}>{b}</li>
            ))}
          </ul>

          <div className="exp-tech-tags">
            {exp.tech.map(t => (
              <span className="exp-tech-tag" key={t}>{t}</span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
