import { useState, useEffect, useRef, useCallback } from 'react';
import Hero from './components/Hero';
import About from './components/About';
import Skills from './components/Skills';
import Experience from './components/Experience';
import Projects from './components/Projects';
import Resume from './components/Resume';
import Contact from './components/Contact';
import Chatbot from './components/Chatbot';

const NAV_ITEMS = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Me' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'projects', label: 'Projects' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: "Let's Connect" },
];

export default function App() {
  const [activeSection, setActiveSection] = useState('home');
  const [sidebarOpen, setSidebarOpen] = useState(false);

  // Scroll tracking
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      { rootMargin: '-40% 0px -55% 0px' }
    );

    NAV_ITEMS.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, []);

  const navigateTo = useCallback((id) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
    setSidebarOpen(false);
  }, []);

  return (
    <div>
      {/* Mobile Hamburger */}
      <button
        className="hamburger"
        onClick={() => setSidebarOpen(o => !o)}
        aria-label="Toggle navigation"
      >
        {sidebarOpen ? '✕' : '☰'}
      </button>

      {/* Overlay */}
      <div
        className={`sidebar-overlay ${sidebarOpen ? 'open' : ''}`}
        onClick={() => setSidebarOpen(false)}
      />

      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div
          className="sidebar-logo"
          onClick={() => navigateTo('home')}
          style={{ cursor: 'pointer' }}
        >
          Portfolio
        </div>

        <nav>
          {NAV_ITEMS.map(item => (
            <button
              key={item.id}
              className={`nav-link ${activeSection === item.id ? 'active' : ''}`}
              onClick={() => navigateTo(item.id)}
              style={{ width: '100%', textAlign: 'left', background: 'none', border: 'none' }}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="sidebar-footer">
          © 2026 Diya Wadhwa
        </div>
      </aside>

      {/* Main Content */}
      <main className="main-content">
        <Hero onNavigate={navigateTo} />
        <About />
        <Skills />
        <Experience />
        <Projects />
        <Resume onNavigate={navigateTo} />
        <Contact />
      </main>

      {/* Chatbot */}
      <Chatbot />
    </div>
  );
}
