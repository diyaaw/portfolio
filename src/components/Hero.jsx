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
      <div style={{ display: 'flex', gap: '1rem', flexWrap: 'wrap', position: 'relative', zIndex: 1 }}>
        <button className="btn-primary" onClick={() => onNavigate('projects')}>
          View My Work
        </button>
        <button className="btn-outline" onClick={() => onNavigate('contact')}>
          Get In Touch
        </button>
      </div>
    </section>
  );
}
