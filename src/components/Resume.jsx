const ACHIEVEMENTS = [
  '🏆 IEEE District-Level Research Competition Winner',
  '🥇 SIH 2025 Semi-Finalist — Top 5 among 100+ teams from college level',
];

const CERTIFICATIONS = [
  { title: 'The Web Developer Bootcamp', issuer: 'Udemy', year: '2024' },
  { title: 'Machine Learning', issuer: 'NPTEL', year: '2024' },
  { title: 'Data Analytics', issuer: 'NPTEL', year: '2024' },
];

const EDUCATION = [
  {
    degree: 'B.Tech — Computer Science & Engineering',
    institution: 'Acropolis Institute of Technology & Research',
    period: '2023 – 2027',
    detail: 'CGPA: 8.1',
    location: 'Indore, India',
  },
  {
    degree: 'Class XII (CBSE)',
    institution: 'Agarwal Public School',
    period: '2022',
    detail: 'Percentage: 82.6%',
    location: 'Indore, India',
  },
  {
    degree: 'Class X (CBSE)',
    institution: 'Agarwal Public School',
    period: '2020',
    detail: 'Percentage: 88.6%',
    location: 'Indore, India',
  },
];

export default function Resume({ onNavigate }) {
  return (
    <section className="section fade-in" id="resume">
      <h2 className="section-heading">
        <span>05.</span> Resume
      </h2>

      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '2.5rem' }}>
        {/* Left */}
        <div>
          {/* Education */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="skills-category-title" style={{ marginBottom: '1rem' }}>// Education</div>
            {EDUCATION.map((e, i) => (
              <div
                key={i}
                className="achievement-item"
                style={{ flexDirection: 'column', alignItems: 'flex-start', gap: '0.25rem' }}
              >
                <div style={{ color: '#fff', fontWeight: 600, fontSize: '0.88rem' }}>{e.degree}</div>
                <div style={{ color: 'var(--accent)', fontSize: '0.8rem', fontFamily: 'Fira Code' }}>{e.institution}</div>
                <div style={{ color: 'var(--text-muted)', fontSize: '0.75rem' }}>{e.period} · {e.location} · {e.detail}</div>
              </div>
            ))}
          </div>

          {/* Certifications */}
          <div>
            <div className="skills-category-title" style={{ marginBottom: '1rem' }}>// Certifications</div>
            {CERTIFICATIONS.map((c, i) => (
              <div className="achievement-item" key={i}>
                <span className="achievement-icon">📜</span>
                <div>
                  <div className="achievement-text" style={{ color: '#fff', fontWeight: 500 }}>{c.title}</div>
                  <div style={{ color: 'var(--accent)', fontSize: '0.75rem', fontFamily: 'Fira Code', marginTop: '2px' }}>{c.issuer} · {c.year}</div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right */}
        <div>
          {/* Achievements */}
          <div style={{ marginBottom: '2rem' }}>
            <div className="skills-category-title" style={{ marginBottom: '1rem' }}>// Achievements</div>
            {ACHIEVEMENTS.map((a, i) => (
              <div className="achievement-item" key={i}>
                <span className="achievement-text">{a}</span>
              </div>
            ))}
          </div>

          {/* Download Card */}
          <div className="resume-card" style={{ textAlign: 'left', padding: '1.5rem' }}>
            <div style={{ fontSize: '2.5rem', marginBottom: '1rem' }}>📄</div>
            <div className="resume-title" style={{ fontSize: '1.1rem' }}>Download Full Resume</div>
            <div className="resume-subtitle">
              Get the full PDF with all projects, experience, and certifications.
            </div>
            <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
              <a
                href="https://drive.google.com/file/d/1NwK7dxu5-TmiIlRTZKA2hUMUQ3tuvcWb/view?usp=sharing"
                target="_blank"
                rel="noreferrer"
                className="btn-outline"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
              >
                View Resume ↗
              </a>
              <a
                href="https://drive.google.com/uc?export=download&id=1NwK7dxu5-TmiIlRTZKA2hUMUQ3tuvcWb"
                target="_blank"
                rel="noreferrer"
                className="btn-primary"
                style={{ display: 'inline-flex', textDecoration: 'none' }}
              >
                Download PDF ↓
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
