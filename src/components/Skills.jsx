const SKILLS = [
  {
    category: '// Languages',
    tags: ['C++', 'JavaScript', 'Python', 'SQL'],
  },
  {
    category: '// Frontend',
    tags: ['HTML5', 'CSS3', 'Tailwind CSS', 'React.js', 'Next.js', 'Recharts', 'Framer Motion'],
  },
  {
    category: '// Backend',
    tags: ['Node.js', 'Express.js', 'FastAPI', 'Flask', 'REST APIs'],
  },
  {
    category: '// Databases & Cloud',
    tags: ['MongoDB', 'MySQL', 'Mongoose'],
  },
  {
    category: '// AI / ML',
    tags: ['Gemini API', 'Gemini Vision', 'Tesseract OCR', 'OpenAI API'],
  },
  {
    category: '// Tools & Practices',
    tags: ['Git', 'GitHub', 'Postman', 'Vercel', 'Render', 'DSA', 'DBMS', 'OOP'],
  },
];

export default function Skills() {
  return (
    <section className="section fade-in" id="skills">
      <h2 className="section-heading">
        <span>02.</span> My Toolbox
      </h2>

      <div style={{ maxWidth: '800px' }}>
        {SKILLS.map((group) => (
          <div className="skills-category" key={group.category}>
            <div className="skills-category-title">{group.category}</div>
            <div className="skills-tags">
              {group.tags.map((tag) => (
                <span className="skill-tag" key={tag}>{tag}</span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
