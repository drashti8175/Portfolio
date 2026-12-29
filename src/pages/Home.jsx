import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import drashtiPhoto from '../assets/drashti.jpeg';

/* ═══════════════════ DATA ═══════════════════ */

const SKILLS_GROUPED = [
  { category: 'Languages',        icon: '⚡', color: '#f59e0b', items: ['Python', 'JavaScript', 'TypeScript', 'HTML', 'CSS', 'SQL'] },
  { category: 'AI / ML',          icon: '🤖', color: '#e879f9', items: ['Generative AI', 'LLMs', 'LangGraph', 'Scikit-learn', 'KNN', 'RAG', 'ChromaDB', 'Embeddings', 'Agentic AI', 'Responsible AI', 'IBM watsonx.ai'] },
  { category: 'Web & Frameworks', icon: '🌐', color: '#34d399', items: ['React.js', 'React Native', 'Next.js', 'Node.js', 'Express.js', 'FastAPI', 'Streamlit', 'Expo', 'Vite', 'WebSockets', 'Tailwind CSS', 'tRPC'] },
  { category: 'Data & Visualization', icon: '📊', color: '#60a5fa', items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Plotly'] },
  { category: 'Databases',        icon: '🗄️', color: '#60a5fa', items: ['MongoDB', 'MySQL', 'Redis', 'SQLite', 'PostgreSQL'] },
  { category: 'Tools & DevOps',   icon: '🔧', color: '#fb7185', items: ['Docker', 'Git', 'GitHub', 'Postman', 'AWS'] },
  { category: 'Core Concepts',    icon: '🧠', color: '#a78bfa', items: ['System Design'] },
];

const PROJECTS = [
  {
    name: 'KNN Interactive Classroom', tag: 'ML · Deployed', cat: 'AI/ML', color: '#e879f9', icon: '📊',
    desc: 'Interactive ML learning tool with 2D/3D/4D visualizations, real-time KNN predictions, adjustable K values, multiple voting methods, automatic K selection, and custom CSV upload.',
    tech: ['Python', 'Streamlit', 'Scikit-learn', 'Pandas', 'NumPy', 'Matplotlib', 'Plotly'],
    github: 'https://github.com/drashti8175/knn-interactive-classroom',
    live: 'https://knn-interactive-classroom-lakhurl9uuwb4vttzaardi.streamlit.app/',
  },
  {
    name: 'VisionFlow AI', tag: 'AI · Meeting Assistant', cat: 'AI/ML', color: '#a78bfa', icon: '🎙️',
    desc: 'AI meeting assistant for uploaded recordings: transcribes audio/video, identifies speakers, summarizes discussions, extracts action items, and supports semantic search over past meetings.',
    tech: ['Python', 'FastAPI', 'Next.js', 'React', 'PostgreSQL', 'ChromaDB', 'Whisper', 'RAG', 'Redis', 'Celery', 'Docker'],
    github: 'https://github.com/drashti8175/VisionFlow-AI',
    live: null,
  },
  {
    name: 'PhishGuard AI', tag: 'ML · Security · Deployed', cat: 'AI/ML', color: '#fb7185', icon: '🛡️',
    desc: 'ML-based phishing detection system analyzing URL and website characteristics with a complete Scikit-learn pipeline, FastAPI backend, and React frontend.',
    tech: ['Python', 'Scikit-learn', 'FastAPI', 'React.js', 'MongoDB', 'Docker'],
    github: 'https://github.com/drashti8175/PhishGuard-AI',
    live: 'https://phishguard-ai-frontend.onrender.com',
  },
  {
    name: 'EcoPolicy AI', tag: 'ClimateTech · Sustainability · Deployed', cat: 'AI/ML', color: '#34d399', icon: '🌿',
    desc: 'Urban climate decision-support simulator for 85+ Indian cities. Adjust five policy levers, compare projected CO₂, AQI, electricity demand and Green Score, and use an optimizer that evaluates 161,051 combinations. Export a three-page brief; results are scenario projections, not predictions.',
    tech: ['React', 'TypeScript', 'Tailwind CSS', 'Express', 'tRPC', 'UN SDGs 7 · 11 · 13'],
    github: 'https://github.com/drashti8175/ecopolicy-ai',
    live: 'https://ecopolicy-ai-1.onrender.com',
  },
  {
    name: 'Power Outage Prediction & Grid Equipment Failure Advisor', tag: 'AI · Grid Reliability · Hackathon', cat: 'AI/ML', color: '#f97316', icon: '⚡',
    desc: 'Team SyntaxX prototype dashboard for 15 simulated grid assets. Combines sensor, weather and historical signals into explainable risk scores, prioritized maintenance and crew plans, and AI-generated briefings; it does not monitor live utility assets.',
    tech: ['Python', 'FastAPI', 'React', 'TypeScript', 'Tailwind CSS', 'Docker', 'SQLite', 'IBM watsonx.ai'],
    github: 'https://github.com/24CS059Aemi/bob-ai-hackathon-SyntaxX',
    live: 'https://grid-advisor-yipp.onrender.com',
  },
  {
    name: 'AI Travel Agent', tag: 'Agentic AI · Travel Planning', cat: 'AI/ML', color: '#34d399', icon: '✈️',
    desc: 'LangGraph agent that turns natural-language travel preferences into day-by-day itineraries, searches flights, hotels, restaurants and attractions, adapts plans to weather, and streams results to an interactive React chat and map.',
    tech: ['Python', 'LangGraph', 'LangChain', 'FastAPI', 'Pydantic', 'React', 'TypeScript', 'Tailwind CSS', 'Leaflet'],
    github: 'https://github.com/Nishra2611/ai-travel-agent',
    live: null,
  },
  {
    name: 'LogicLab', tag: 'College Mathematics Poster · Semester 3', cat: 'AI/ML', color: '#fbbf24', icon: '🧮',
    desc: 'Built by Team G49 for a Semester 3 college Mathematics poster presentation. The TypeScript and Next.js app translates natural-language statements into Boolean expressions, generates truth tables, and visualizes logical relationships. Planned extensions include circuit generation and larger expressions.',
    tech: ['TypeScript', 'Next.js', 'Tailwind CSS', 'Genkit AI'],
    github: null,
    live: null,
  },
  {
    name: 'MediCore — Clinic Management System', tag: 'Full Stack · Sem-4', cat: 'Full Stack', color: '#60a5fa', icon: '🏥',
    desc: 'Full-stack clinic management system with role-based admin, doctor, receptionist and patient flows; JWT authentication; real-time queue updates; patient booking; and digital prescriptions.',
    tech: ['Node.js', 'Express.js', 'SQLite', 'HTML', 'CSS', 'JavaScript', 'Socket.IO', 'JWT'],
    github: 'https://github.com/drashti8175/FINAL_SGP__PROJECT',
    live: null,
  },
  {
    name: 'Foodie App', tag: 'React Native · Expo', cat: 'Mobile', color: '#f97316', icon: '🍲',
    desc: 'Mobile recipe app with 12 browseable categories, recipe details, favorites, and a personal recipe collection with add, edit and delete flows.',
    tech: ['React Native', 'Expo', 'React Navigation', 'React Context'],
    github: 'https://github.com/drashti8175/Foodie-App',
    live: null,
  },
  {
    name: 'BiteBliss', tag: 'Full Stack · Food Ordering', cat: 'Full Stack', color: '#fb7185', icon: '🍽️',
    desc: 'MERN food ordering app with restaurant search and cuisine filters, order status tracking, customer authentication, and a protected admin dashboard.',
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT'],
    github: 'https://github.com/drashti8175/-itue301-exam-24CE079-Batch-D1',
    live: null,
  },
  {
    name: 'SwiftParcel', tag: 'Full Stack · Courier Management', cat: 'Full Stack', color: '#60a5fa', icon: '📦',
    desc: 'Courier management platform for parcel booking and tracking, with customer accounts, hub operations, agent workflows, status updates, and cached hub data.',
    tech: ['React', 'Vite', 'Node.js', 'Express.js', 'MongoDB', 'JWT', 'Node-Cache'],
    github: 'https://github.com/drashti8175/-itue301--exam-24CE079-D1',
    live: null,
  },
  {
    name: 'Student Portfolio', tag: 'React · Vite · Live', cat: 'Full Stack', color: '#34d399', icon: '🌐',
    desc: 'This portfolio — built with React, Vite, Framer Motion, and React Router. Features multi-page routing, GitHub API integration, and a full-stack task manager with Node/Express/MongoDB.',
    tech: ['React.js', 'Vite', 'Framer Motion', 'Node.js', 'Express.js', 'MongoDB'],
    github: 'https://github.com/drashti8175/Portfolio',
    live: 'https://drashti8175.github.io/Portfolio/',
  },
  {
    name: 'SpaceX Falcon 9 Capstone', tag: 'ML · Data Science', cat: 'AI/ML', color: '#60a5fa', icon: '🚀',
    desc: 'Analyzes Falcon 9 launch data and compares classification models to predict first-stage landing success; the repository reports a Decision Tree as its best-performing model.',
    tech: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn', 'Scikit-learn', 'SQL', 'Jupyter'],
    github: 'https://github.com/drashti8175/spacex-falcon9-capstone',
    live: null,
  },
  {
    name: '100 Days 100 Web Projects', tag: 'Web · Challenge · In Progress', cat: 'Full Stack', color: '#a78bfa', icon: '💻',
    desc: '100 mini web projects from basic to intermediate level — covering DOM manipulation, CSS animations, API integrations, games, and UI components. A daily coding challenge series.',
    tech: ['HTML', 'CSS', 'JavaScript'],
    github: 'https://github.com/drashti8175/100_days_100_web_project',
    live: null,
  },
];

const STATS = [
  { value: '14',   label: 'Projects Built' },
  { value: '5',    label: 'Deployed Links' },
  { value: '7.43', label: 'SGPA' },
  { value: '1st',  label: 'Lifelong Learner' },
];

const ACHIEVEMENTS = [
  {
    icon: '🏅', color: '#60a5fa',
    title: '2nd Rank — 10th Board in District',
    org: 'A B School, Navsari · 2022',
    desc: 'Secured 2nd rank in the district in the 10th board examination with 93.00%, along with distinction in Science and Mathematics.',
  },
  {
    icon: '🥇', color: '#fbbf24',
    title: '1st Position — Lifelong Learner Achievement',
    org: 'CSPIT, CHARUSAT — Computer Engineering Dept.',
    desc: 'Earned first place in the Computer Engineering Department’s Lifelong Learner Achievement category, recognizing continuous learning through Coursera.',
  },
  {
    icon: '🏆', color: '#a78bfa',
    title: 'Mathematics Poster Presentation — Semester 3',
    org: 'CHARUSAT · Team G49',
    desc: 'Presented LogicLab, an interactive natural-language-to-Boolean-logic and truth-table project, as part of the college Mathematics poster presentation.',
  },
  {
    icon: '⚡', color: '#f97316',
    title: 'Offline Round Shortlist — IBM BOB AI Innovation Hackathon 2026',
    org: 'Team SyntaxX · CDPC, CHARUSAT × IBM',
    desc: 'Shortlisted among 78 of 600+ teams for the offline round. Built a grid-equipment risk and maintenance-planning prototype; the team was not among the final 15.',
  },
  {
    icon: '🎓', color: '#34d399',
    title: 'AI for Sustainability Virtual Internship',
    org: '1M1B · AICTE · IBM SkillsBuild — Jul–Sep 2026',
    desc: 'Completed a virtual internship supported by AICTE in collaboration with IBM SkillsBuild, focused on Responsible AI, UN SDGs, Agentic AI, and RAG.',
  },
];

const TIMELINE = [
  { year: '2024 – 2028', icon: '🎓', color: '#34d399', title: 'B.Tech, Computer Engineering', org: 'Chandubhai S. Patel Institute of Technology, CHARUSAT', detail: '7.43 SGPA (Semester 3)' },
  { year: 'Jul–Sep 2026',   icon: '🏢', color: '#e879f9', title: 'AI for Sustainability Internship', org: '1M1B · AICTE · IBM SkillsBuild', detail: 'Responsible AI · UN SDGs · Agentic AI · RAG Systems' },
  { year: '2025',           icon: '🥇', color: '#fbbf24', title: '1st Position — Lifelong Learner', org: 'CSPIT, CHARUSAT', detail: 'First place in CE department Lifelong Learner category' },
  { year: '2022',           icon: '📚', color: '#60a5fa', title: 'Class 10, GSEB — 93.00%', org: 'A B School, Navsari', detail: '2nd rank in the district' },
];

const CERTS = [
  { name: 'IBM Data Science', issuer: 'Coursera · Professional Certificate', color: '#34d399' },
  { name: 'IBM Data Analyst', issuer: 'Coursera · Professional Certificate', color: '#fbbf24' },
  { name: 'Google Data Analytics', issuer: 'Coursera · Professional Certificate', color: '#fb7185' },
  { name: 'Google UX Design', issuer: 'Coursera · Professional Certificate', color: '#60a5fa' },
  { name: 'Microsoft Power BI Data Analyst', issuer: 'Coursera · Professional Certificate', color: '#a78bfa' },
  { name: 'React Native: Developing Android and iOS Apps', issuer: 'Coursera', color: '#f97316' },
  { name: 'Introduction to Git and GitHub', issuer: 'Coursera', color: '#34d399' },
  { name: 'Data Visualization with Python', issuer: 'Coursera', color: '#60a5fa' },
  { name: 'Python for Data Science, AI & Development', issuer: 'Coursera', color: '#fbbf24' },
  { name: 'Foundations of Data Structures and Algorithm Analysis', issuer: 'Coursera', color: '#fb7185' },
  { name: 'Foundations: Data, Data, Everywhere', issuer: 'Coursera', color: '#a78bfa' },
  { name: 'Building Web Applications in PHP', issuer: 'Coursera', color: '#f97316' },
  { name: 'Java Class Library', issuer: 'Coursera', color: '#34d399' },
  { name: 'Algorithmic Toolbox', issuer: 'Coursera', color: '#60a5fa' },
  { name: 'Software Product Management', issuer: 'Coursera', color: '#fbbf24' },
  { name: 'JavaScript Complete Guide', issuer: 'Udemy', color: '#fb7185' },
  { name: 'Communication and Interpersonal Skills at Work', issuer: 'FutureLearn', color: '#a78bfa' },
  { name: 'GirlScript Summer of Code 2026 — AI / Agents Track', issuer: 'GirlScript Foundation', color: '#f97316' },
  { name: 'Smartly AI Track', issuer: 'Participation Certificate', color: '#34d399' },
  { name: 'Kaggle Python Coder Badge', issuer: 'Kaggle', color: '#60a5fa' },
  { name: 'Kaggle Pandas Course', issuer: 'Kaggle', color: '#fbbf24' },
  { name: 'LeetCode 50 Days Badge', issuer: 'LeetCode', color: '#fb7185' },
  { name: 'CyberKavach Community Day 2026', issuer: 'CyberKavach', color: '#a78bfa' },
];

/* ═══════════════════ COMPONENT ═══════════════════ */
export default function Home() {
  const [activeSection, setActiveSection] = useState('home');
  const [projFilter, setProjFilter]       = useState('All');

  useEffect(() => {
    const ids = ['home','skills','projects','achievements','journey','contact'];
    const handler = () => {
      for (const id of [...ids].reverse()) {
        const el = document.getElementById(id);
        if (el && window.scrollY >= el.offsetTop - 140) { setActiveSection(id); break; }
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  const fadeUp = (delay = 0) => ({
    initial: { opacity: 0, y: 32 },
    whileInView: { opacity: 1, y: 0 },
    viewport: { once: true, margin: '-80px' },
    transition: { duration: 0.55, delay, ease: [0.22, 1, 0.36, 1] },
  });

  const filtered = PROJECTS.filter(p => projFilter === 'All' || p.cat === projFilter);

  return (
    <div className="port">

      {/* ══ NAV ══ */}
      <nav className="port-nav">
        <div className="nav-brand">
          <span className="brand-dot" />
          <span className="brand-text">Drashti Patel</span>
        </div>
        <ul className="nav-menu">
          {[['home','Home'],['skills','Skills'],['projects','Projects'],['achievements','Achievements'],['journey','Journey'],['contact','Contact']].map(([id, label]) => (
            <li key={id}>
              <a href={`#${id}`} className={`nav-link ${activeSection === id ? 'nav-active' : ''}`}>{label}</a>
            </li>
          ))}
        </ul>
        <a href="https://github.com/drashti8175" target="_blank" rel="noreferrer" className="nav-linkedin">
          GitHub ↗
        </a>
      </nav>

      {/* ══ HERO ══ */}
      <section id="home" className="hero">
        <div className="hero-bg-line" />

        <motion.div className="hero-left"
          initial={{ opacity: 0, x: -60 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.9 }}>
          <span className="badge-pill"><span className="live-dot" /> Open to Internships & Collaborations</span>
          <h1 className="hero-name">
            Drashti <em>Patel</em>
          </h1>
          <div className="hero-typewriter">
            <TypeAnimation sequence={['AI & Full-Stack Developer',2200,'Machine Learning Engineer',2200,'React & Next.js Builder',2200,'LangGraph Agent Developer',2200,'MERN Stack Engineer',2200]}
              wrapper="span" speed={60} repeat={Infinity} />
          </div>
          <p className="hero-bio">
            Computer Engineering student at <strong>CHARUSAT</strong>, building AI-powered systems,
            deployed ML tools, and full-stack applications. Seeking opportunities in web development,
            machine learning, and scalable backend design.
          </p>
          <div className="hero-tags">
            {['📍 Navsari, Gujarat','🎓 B.Tech CE · CHARUSAT · 2024–28','✉️ drashtiipatel2006@gmail.com'].map(t => (
              <span key={t} className="htag">{t}</span>
            ))}
          </div>
          <div className="hero-actions">
            <a href="https://github.com/drashti8175" target="_blank" rel="noreferrer" className="btn-outline">GitHub</a>
            <a href="https://www.linkedin.com/in/drashti-patel-31ba52333/" target="_blank" rel="noreferrer" className="btn-outline">LinkedIn</a>
            <a href="#projects" className="btn-fill">View Projects</a>
          </div>
          <div className="stats-row">
            {STATS.map(s => (
              <div key={s.label} className="stat-box">
                <span className="stat-val">{s.value}</span>
                <span className="stat-label">{s.label}</span>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div className="hero-right"
          initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ duration: 0.8, delay: 0.25 }}>
          <div className="photo-wrap">
            <div className="photo-avatar">
              <img src={drashtiPhoto} alt="Drashti Patel"
                onError={e => { e.target.onerror = null; e.target.src = 'https://avatars.githubusercontent.com/drashti8175'; }} />
            </div>
            <div className="photo-chips">
              <span className="chip">🤖 AI Engineer</span>
              <span className="chip">🥇 1st Position</span>
              <span className="chip">🚀 5 Deployed Links</span>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══ SKILLS ══ */}
      <section id="skills" className="section">
        <motion.div className="sec-header" {...fadeUp()}>
          <div className="sec-tag">Tech Stack</div>
          <h2 className="sec-title">Skills & <span>Technologies</span></h2>
          <p className="sec-sub">From AI/ML pipelines to full-stack web and data science tools.</p>
        </motion.div>
        <div className="skills-categories">
          {SKILLS_GROUPED.map((group, gi) => (
            <motion.div key={group.category} className="skill-group"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-50px' }} transition={{ duration: 0.5, delay: gi * 0.08 }}>
              <div className="skill-group-header" style={{ '--gc': group.color }}>
                <span className="sg-icon">{group.icon}</span>
                <span className="sg-name">{group.category}</span>
              </div>
              <div className="skill-pills">
                {group.items.map(item => (
                  <span key={item} className="skill-pill" style={{ '--gc': group.color }}>{item}</span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ PROJECTS ══ */}
      <section id="projects" className="section">
        <motion.div className="sec-header" {...fadeUp()}>
          <div className="sec-tag">Work Showcase</div>
          <h2 className="sec-title">All <span>Projects</span></h2>
          <p className="sec-sub">14 projects across AI/ML, sustainability, data science, and full-stack development.</p>
        </motion.div>
        <div className="proj-filters">
          {['All','AI/ML','Full Stack','Mobile'].map(cat => (
            <button key={cat}
              className={`proj-filter-btn ${projFilter === cat ? 'proj-filter-active' : ''}`}
              onClick={() => setProjFilter(cat)}>{cat}
            </button>
          ))}
        </div>
        <div className="proj-grid">
          <AnimatePresence>
            {filtered.map((p, i) => (
              <motion.div key={p.name} className="proj-card"
                initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.4, delay: i * 0.05 }}
                style={{ '--pc': p.color }}>
                <div className="proj-head">
                  <span className="proj-emoji">{p.icon}</span>
                  <span className="proj-tag">{p.tag}</span>
                </div>
                <h3 className="proj-name">{p.name}</h3>
                <p className="proj-desc">{p.desc}</p>
                <div className="proj-tech">
                  {p.tech.map(t => <span key={t} className="tech-badge">{t}</span>)}
                </div>
                <div className="proj-actions">
                  {p.github
                    ? <a href={p.github} target="_blank" rel="noreferrer" className="proj-link-btn">GitHub →</a>
                    : <span className="proj-wip-btn">No public repository</span>
                  }
                  {p.live && <a href={p.live} target="_blank" rel="noreferrer" className="proj-live-btn">Live ↗</a>}
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </section>

      {/* ══ ACHIEVEMENTS ══ */}
      <section id="achievements" className="section">
        <motion.div className="sec-header" {...fadeUp()}>
          <div className="sec-tag">Recognition</div>
          <h2 className="sec-title">Achievements & <span>Milestones</span></h2>
          <p className="sec-sub">Awards, internships, academic presentations, and participation.</p>
        </motion.div>
        <div className="ach-grid">
          {ACHIEVEMENTS.map((a, i) => (
            <motion.div key={a.title} className="ach-card"
              initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.5, delay: i * 0.08 }}
              style={{ '--ac': a.color }}>
              <div className="ach-icon-wrap" style={{ background: a.color + '18', border: `1.5px solid ${a.color}40` }}>
                <span className="ach-icon-lg">{a.icon}</span>
              </div>
              <div className="ach-content">
                <h3 className="ach-title">{a.title}</h3>
                <p className="ach-org" style={{ color: a.color }}>{a.org}</p>
                <p className="ach-desc">{a.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ══ JOURNEY ══ */}
      <section id="journey" className="section">
        <motion.div className="sec-header" {...fadeUp()}>
          <div className="sec-tag">Background</div>
          <h2 className="sec-title">Education & <span>Journey</span></h2>
        </motion.div>
        <div className="timeline-wrap">
          {TIMELINE.map((item, i) => (
            <motion.div key={item.title} className="tl-item"
              initial={{ opacity: 0, x: -40 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ duration: 0.5, delay: i * 0.1 }}>
              <div className="tl-icon" style={{ background: item.color + '18', border: `2px solid ${item.color}` }}>{item.icon}</div>
              <div className="tl-body" style={{ '--tc': item.color }}>
                <span className="tl-year">{item.year}</span>
                <h3 className="tl-title">{item.title}</h3>
                <p className="tl-org">{item.org}</p>
                <p className="tl-detail">{item.detail}</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Certifications */}
        <motion.div {...fadeUp(0.1)} style={{ marginTop: 72 }}>
          <div className="sec-header" style={{ marginBottom: 32 }}>
            <div className="sec-tag">Credentials</div>
            <h2 className="sec-title" style={{ fontSize: '2rem' }}>Certifications & <span>Badges</span></h2>
            <p className="sec-sub" style={{ marginTop: 8 }}>Professional certificates, courses, and platform badges.</p>
          </div>
          <div className="cert-grid">
            {CERTS.map(c => (
              <div key={c.name} className="cert-card" style={{ '--cc': c.color }}>
                <div className="cert-dot-lg" style={{ background: c.color }} />
                <div className="cert-text">
                  <div className="cert-name">{c.name}</div>
                  <div className="cert-issuer">{c.issuer}</div>
                </div>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Personal */}
        <motion.div {...fadeUp(0.15)} style={{ marginTop: 72 }}>
          <div className="sec-header" style={{ marginBottom: 32 }}>
            <div className="sec-tag">About Me</div>
            <h2 className="sec-title" style={{ fontSize: '2rem' }}>Personal <span>Profile</span></h2>
          </div>
          <div className="profile-grid">
            <div className="profile-detail-card">
              {[['Date of Birth','14 October 2006'],['Nationality','Indian'],['Gender','Female'],
                ['Languages','Gujarati · Hindi · English'],['Location','Navsari, Gujarat 396430'],
                ['Email','drashtiipatel2006@gmail.com'],['Phone','+91 79902 86668']].map(([k,v]) => (
                <div key={k} className="pd-row">
                  <span className="pd-key">{k}</span>
                  <span className="pd-val">{v}</span>
                </div>
              ))}
            </div>
            <div>
              <h3 className="journey-sub" style={{ marginBottom: 16 }}>Soft Skills</h3>
              <div className="soft-grid">
                {['Problem Solving','Team Collaboration','Quick Learner','Communication','Attention to Detail','Time Management','Leadership','Adaptability'].map(s => (
                  <div key={s} className="soft-chip">{s}</div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* ══ CONTACT ══ */}
      <section id="contact" className="section contact-sec">
        <div className="contact-pulse" />
        <motion.div className="sec-header" {...fadeUp()}>
          <div className="sec-tag">Get In Touch</div>
          <h2 className="sec-title">Let's <span>Connect</span></h2>
          <p className="sec-sub">Open to internships, collaborations, and exciting projects.</p>
        </motion.div>
        <motion.div className="contact-grid" {...fadeUp(0.1)}>
          {[
            { icon: '✉️', label: 'Email',    val: 'drashtiipatel2006@gmail.com', href: 'mailto:drashtiipatel2006@gmail.com' },
            { icon: '📞', label: 'Phone',    val: '+91 79902 86668',             href: 'tel:+917990286668' },
            { icon: '💼', label: 'LinkedIn', val: 'drashti-patel-31ba52333',     href: 'https://www.linkedin.com/in/drashti-patel-31ba52333/' },
            { icon: '🐙', label: 'GitHub',   val: 'github.com/drashti8175',      href: 'https://github.com/drashti8175' },
          ].map(c => (
            <a key={c.label} href={c.href} target="_blank" rel="noreferrer" className="contact-card">
              <div className="cc-icon-wrap">{c.icon}</div>
              <div className="cc-text">
                <span className="cc-label">{c.label}</span>
                <span className="cc-val">{c.val}</span>
              </div>
            </a>
          ))}
        </motion.div>
      </section>

      {/* ══ FOOTER ══ */}
      <footer className="port-footer">
        <div className="footer-inner">
          <p className="footer-copy">Drashti Patel · Computer Engineering · CHARUSAT · 2026</p>
          <div className="footer-links">
            <a href="https://github.com/drashti8175" target="_blank" rel="noreferrer">GitHub</a>
            <span>·</span>
            <a href="https://www.linkedin.com/in/drashti-patel-31ba52333/" target="_blank" rel="noreferrer">LinkedIn</a>
            <span>·</span>
            <a href="mailto:drashtiipatel2006@gmail.com">Email</a>
          </div>
        </div>
      </footer>
    </div>
  );
}
