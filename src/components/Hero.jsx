import { useState, useEffect, useRef } from 'react';

const ROLES = [
  'Full-Stack Developer',
  'MERN Stack Engineer'
];

export default function Hero({ onNavigate }) {
  const [displayText, setDisplayText] = useState('');
  const [roleIdx, setRoleIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = ROLES[roleIdx];
    let timeout;

    if (!deleting && charIdx < current.length) {
      timeout = setTimeout(() => setCharIdx(c => c + 1), 80);
    } else if (!deleting && charIdx === current.length) {
      timeout = setTimeout(() => setDeleting(true), 2000);
    } else if (deleting && charIdx > 0) {
      timeout = setTimeout(() => setCharIdx(c => c - 1), 40);
    } else if (deleting && charIdx === 0) {
      setDeleting(false);
      setRoleIdx(r => (r + 1) % ROLES.length);
    }

    setDisplayText(current.slice(0, charIdx));
    return () => clearTimeout(timeout);
  }, [charIdx, deleting, roleIdx]);

  return (
    <section className="section fade-in" id="home" style={{ position: 'relative', overflow: 'hidden' }}>
      {/* Animated pink-purple glow */}
      <div className="hero-glow" />

      <p className="hero-greeting">// Hello, my name is</p>
      <h1 className="hero-name">
        Diya Wadhwa<span className="hero-cursor" />
      </h1>
      <div className="hero-role">
        {displayText}<span className="hero-cursor" style={{ height: '0.9em' }} />
      </div>
      <p className="hero-tagline">
        B.Tech CS '27 · Full-stack developer who ships — 2 production-grade projects (and building more), 1 internship, 250+ LeetCode problems, and one IEEE win.
      </p>
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', alignItems: 'center', position: 'relative', zIndex: 1 }}>
        <button className="btn-primary" onClick={() => onNavigate('projects')}>
          View My Work
        </button>
        <button className="btn-outline" onClick={() => onNavigate('contact')}>
          Get In Touch
        </button>
        <a
          href="https://leetcode.com/u/diya2409/"
          target="_blank"
          rel="noopener noreferrer"
          className="leetcode-btn"
          title="LeetCode Profile"
        >
          {/* LeetCode icon SVG */}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
            <path d="M13.483 0a1.374 1.374 0 0 0-.961.438L7.116 6.226l-3.854 4.126a5.266 5.266 0 0 0-1.209 2.104 5.35 5.35 0 0 0-.125.513 5.527 5.527 0 0 0 .062 2.362 5.83 5.83 0 0 0 .349 1.017 5.938 5.938 0 0 0 1.271 1.818l4.277 4.193.039.038c2.248 2.165 5.852 2.133 8.063-.074l2.396-2.392c.54-.54.54-1.414.003-1.955a1.378 1.378 0 0 0-1.951-.003l-2.396 2.392a3.021 3.021 0 0 1-4.205.038l-.02-.019-4.276-4.193c-.652-.64-.972-1.469-.948-2.263a2.68 2.68 0 0 1 .066-.523 2.545 2.545 0 0 1 .619-1.164L9.13 8.114c1.058-1.134 3.204-1.27 4.43-.278l3.501 2.831c.593.48 1.461.387 1.94-.207a1.384 1.384 0 0 0-.207-1.943l-3.5-2.831c-.8-.647-1.766-1.045-2.774-1.202l2.015-2.158A1.384 1.384 0 0 0 13.483 0zm-2.866 12.815a1.38 1.38 0 0 0-1.38 1.382 1.38 1.38 0 0 0 1.38 1.382H19.79a1.38 1.38 0 0 0 1.38-1.382 1.38 1.38 0 0 0-1.38-1.382z"/>
          </svg>
          LeetCode
        </a>
      </div>
    </section>
  );
}
