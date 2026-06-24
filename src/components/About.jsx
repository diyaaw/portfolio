export default function About() {
  return (
    <section className="section fade-in" id="about">
      <h2 className="section-heading">
        <span>01.</span> About Me
      </h2>

      <div className="about-grid">
        {/* Image placeholder */}
        <div className="about-image-wrapper profile-glow">
          <img
            src="https://ui-avatars.com/api/?name=Diya+Wadhwa&size=400&background=1E293B&color=FF6B9D&bold=true&font-size=0.35"
            alt="Diya Wadhwa"
            className="about-image"
          />
        </div>

        {/* Content */}
        <div className="about-content">
          <p>
            I'm <strong style={{ color: '#fff' }}>Diya</strong> — a full-stack developer from Indore
            who builds things that solve real problems.
          </p>

          <p>
            My projects tend to start with a question I couldn't stop thinking about.{' '}
            <strong style={{ color: 'var(--accent)' }}>LabVault</strong> came from noticing how patients
            lose control of their own health data. <strong style={{ color: 'var(--accent)' }}>SpendNest</strong>{' '}
            came from watching freelancers get blindsided by taxes. I build with MERN &amp; Next.js, and
            lately I've been going deep on AI integration — OCR pipelines, LLM-powered analysis,
            multilingual voice summaries.
          </p>

          <p className="about-highlight">
            "When I'm not building, I'm solving DSA problems on LeetCode."
          </p>

          <p>
            Currently in my third year at AITR, Indore — and actively looking for SDE fresher roles.
          </p>

          <div className="about-stat-grid">
            <div className="about-stat">
              <div className="about-stat-num">250+</div>
              <div className="about-stat-label">LeetCode Problems</div>
            </div>
            <div className="about-stat">
              <div className="about-stat-num">2</div>
              <div className="about-stat-label">Production Projects</div>
            </div>
            <div className="about-stat">
              <div className="about-stat-num">1</div>
              <div className="about-stat-label">IEEE Win</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
