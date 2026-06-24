import { useState, useRef, useEffect } from 'react';

const ABOUT_DIYA = `
You are Diya Wadhwa's portfolio AI assistant. Answer visitor questions professionally and concisely.

Context about Diya:
- Full-Stack Developer specialising in MERN stack and Next.js
- Currently a MERN Stack Intern at Ubique Technology Pvt. Ltd. (Remote)
- Web Developer at Acropolis Blockchain Club, AITR
- B.Tech Computer Science, Acropolis Institute of Technology & Research, Indore (CGPA 8.1, 2023-2027)
- Skills: React, Next.js, Node.js, Express.js, MongoDB, Python, FastAPI, Flask, Gemini API, Tesseract OCR, Tailwind CSS, Git
- Projects: LabVault (Medical Report AI), SpendNest (FinTech), Varianta (3D Configurator), DeskFlow
- Achievements: IEEE Research Competition Winner, SIH 2025 Semi-Finalist
- 200+ LeetCode problems solved
- Email: diya.wadhwa24@gmail.com
- GitHub: github.com/diyaaw
- LinkedIn: linkedin.com/in/diyawadhwa

Keep answers brief and helpful.
`;

const INITIAL_MESSAGES = [
  { role: 'bot', text: "Hey! I'm Diya's AI assistant 👋\nAsk me anything — skills, projects, experience, or how to get in touch!" },
];

const QUICK_QUESTIONS = ['What are your skills?', 'Tell me about LabVault', 'How to contact you?'];

export default function Chatbot() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState(INITIAL_MESSAGES);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const bottomRef = useRef(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async (text) => {
    if (!text.trim() || loading) return;
    const userMsg = { role: 'user', text };
    setMessages(m => [...m, userMsg]);
    setInput('');
    setLoading(true);

    try {
      // Simple rule-based responses (no API key needed for demo)
      const response = getRuleBasedResponse(text.toLowerCase());
      await new Promise(r => setTimeout(r, 600));
      setMessages(m => [...m, { role: 'bot', text: response }]);
    } catch {
      setMessages(m => [...m, { role: 'bot', text: 'Something went wrong. Please reach out at diya.wadhwa24@gmail.com!' }]);
    } finally {
      setLoading(false);
    }
  };

  const getRuleBasedResponse = (q) => {
    if (q.includes('skill') || q.includes('tech') || q.includes('stack'))
      return "Diya's core stack is React.js, Next.js, Node.js, Express.js, and MongoDB. She also works with Python (FastAPI, Flask), Gemini API, Tailwind CSS, and has strong DSA foundations in C++.";
    if (q.includes('labvault') || q.includes('medical') || q.includes('ocr'))
      return "LabVault is an AI-powered medical report analyser. It uses a 3-tier OCR pipeline (Gemini Vision → PDF parsing → Tesseract fallback) achieving >95% accuracy. Live at lab-vault-webapp.vercel.app!";
    if (q.includes('spendnest') || q.includes('finance') || q.includes('fintech'))
      return "SpendNest is a FinTech platform for freelancers — CSV bank statement ingestion, auto-categorisation, and a dual ledger for tax vs spendable funds. Live at spend-nest-131.vercel.app!";
    if (q.includes('contact') || q.includes('email') || q.includes('hire'))
      return "You can reach Diya at diya.wadhwa24@gmail.com, or connect on LinkedIn at linkedin.com/in/diyawadhwa. She's currently open to SDE opportunities!";
    if (q.includes('experience') || q.includes('intern') || q.includes('work'))
      return "Diya is currently a MERN Stack Intern at Ubique Technology (Remote) and a Web Developer at Acropolis Blockchain Club. She was also a GirlScript Summer of Code contributor.";
    if (q.includes('education') || q.includes('college') || q.includes('university'))
      return "Diya is pursuing B.Tech in Computer Science at Acropolis Institute of Technology & Research, Indore (2023-2027, CGPA 8.1).";
    if (q.includes('leetcode') || q.includes('dsa') || q.includes('algorithm'))
      return "Diya has solved 200+ problems on LeetCode (profile: leetcode.com/u/diya2409). She has strong foundations in DSA and OOP in C++";
    if (q.includes('achievement') || q.includes('award') || q.includes('win'))
      return "Diya is an IEEE district-level research competition winner and SIH 2025 semi-finalist (top 5 from college among 100+ teams)!";
    return "Great question! Feel free to explore the portfolio sections or email Diya directly at diya.wadhwa24@gmail.com for more details 🚀";
  };

  return (
    <>
      {/* Floating Button */}
      <button
        className="chatbot-bubble"
        onClick={() => setOpen(o => !o)}
        title="Chat with Diya's AI assistant"
        aria-label="Open chatbot"
      >
        {open ? '✕' : '💬'}
      </button>

      {/* Chat Window */}
      {open && (
        <div className="chatbot-window">
          <div className="chatbot-header">
            <div>
              <div className="chatbot-header-title">diya.ai_assistant</div>
              <div style={{ fontSize: '0.7rem', color: 'var(--text-muted)', marginTop: '2px' }}>
                <span style={{ color: '#4ade80', marginRight: '4px' }}>●</span>Online
              </div>
            </div>
            <button className="chatbot-close" onClick={() => setOpen(false)}>✕</button>
          </div>

          {/* Quick Questions */}
          <div style={{ padding: '0.5rem 1rem', borderBottom: '1px solid var(--border)', display: 'flex', gap: '0.4rem', flexWrap: 'wrap' }}>
            {QUICK_QUESTIONS.map(q => (
              <button
                key={q}
                onClick={() => sendMessage(q)}
                style={{
                  background: 'rgba(0,229,204,0.08)',
                  border: '1px solid rgba(0,229,204,0.25)',
                  color: 'var(--cyan)',
                  fontSize: '0.7rem',
                  padding: '0.25rem 0.6rem',
                  cursor: 'pointer',
                  fontFamily: 'Fira Code',
                }}
              >
                {q}
              </button>
            ))}
          </div>

          <div className="chatbot-messages">
            {messages.map((msg, i) => (
              <div key={i} className={`message ${msg.role}`} style={{ whiteSpace: 'pre-line' }}>
                {msg.text}
              </div>
            ))}
            {loading && (
              <div className="message bot">
                <span style={{ opacity: 0.5 }}>thinking...</span>
              </div>
            )}
            <div ref={bottomRef} />
          </div>

          <div className="chatbot-input-row">
            <input
              className="chatbot-input"
              type="text"
              placeholder="Ask me anything..."
              value={input}
              onChange={e => setInput(e.target.value)}
              onKeyDown={e => e.key === 'Enter' && sendMessage(input)}
            />
            <button className="chatbot-send" onClick={() => sendMessage(input)}>
              Send
            </button>
          </div>
        </div>
      )}
    </>
  );
}
