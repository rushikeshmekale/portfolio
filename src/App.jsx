import { useEffect, useRef, useState } from "react";
import { Github, Linkedin, Mail, ArrowUpRight, Menu, X } from "lucide-react";

const ROLES = ["Full-Stack Developer", "AI/ML Enthusiast", "Trading & Markets", "ENTC Engineer"];

const TICKER_ITEMS = [
  "REACT", "TYPESCRIPT", "NODE.JS", "EXPRESS", "MONGODB", "SUPABASE",
  "TAILWIND CSS", "VITE", "NEXT.JS", "PYTHON", "REST APIS", "JWT AUTH",
];

const SKILLS = [
  { group: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vite"] },
  { group: "Backend", items: ["Node.js", "Express", "MongoDB", "Supabase"] },
  { group: "Tooling", items: ["Python", "Git & GitHub", "JWT Auth", "REST APIs"] },
];

const PROJECTS = [
  {
    symbol: "CBUZ",
    name: "CoinBuzz",
    desc: "Real-time crypto & forex price alerts, delivered by email the instant your target price hits.",
    tech: ["React", "TypeScript", "Supabase", "Binance WebSocket", "Brevo"],
    link: "https://coinbuzz-final.vercel.app",
    code: "https://github.com/rushikeshmekale",
  },
  {
    symbol: "RSMR",
    name: "ResumeRadar",
    desc: "AI-powered resume analysis that scores and rewrites resumes against real job descriptions using the Gemini API.",
    tech: ["React", "TypeScript", "Gemini API"],
    link: "https://resumeradar-one.vercel.app",
    code: "https://github.com/rushikeshmekale",
  },
  {
    symbol: "PYSP",
    name: "PaySplit",
    desc: "Expense-splitting PWA that turns group settle-ups into one-tap UPI payment requests over WhatsApp.",
    tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
    link: "https://paysplit-2-0.vercel.app",
    code: "https://github.com/rushikeshmekale",
  },
  {
    symbol: "LBSY",
    name: "LBS Library System",
    desc: "Role-based library management system with full CRUD, JWT auth, and a from-scratch REST API.",
    tech: ["React", "Express", "MongoDB Atlas"],
    link: null,
    code: "https://github.com/rushikeshmekale",
  },
];

const NAV = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "contact", label: "Contact" },
];

export default function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [typed, setTyped] = useState("");
  const roleIndex = useRef(0);
  const charIndex = useRef(0);
  const deleting = useRef(false);

  // Typing effect for the rotating role line
  useEffect(() => {
    let timeout;
    const tick = () => {
      const role = ROLES[roleIndex.current];
      if (!deleting.current) {
        charIndex.current++;
        setTyped(role.slice(0, charIndex.current));
        if (charIndex.current === role.length) {
          deleting.current = true;
          timeout = setTimeout(tick, 1200);
          return;
        }
      } else {
        charIndex.current--;
        setTyped(role.slice(0, charIndex.current));
        if (charIndex.current === 0) {
          deleting.current = false;
          roleIndex.current = (roleIndex.current + 1) % ROLES.length;
        }
      }
      timeout = setTimeout(tick, deleting.current ? 40 : 75);
    };
    timeout = setTimeout(tick, 400);
    return () => clearTimeout(timeout);
  }, []);

  // Scroll-reveal effect for sections tagged with .rk-reveal
  useEffect(() => {
    const els = document.querySelectorAll(".rk-reveal");
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("rk-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.15 }
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const scrollTo = (id) => {
    setMenuOpen(false);
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <div className="rk">
      <style>{`
        .rk {
          --bg: #0a0e12;
          --surface: #11171e;
          --surface-2: #161d25;
          --border: #232b33;
          --text: #edeff2;
          --muted: #8a94a0;
          --gain: #00d68f;
          --amber: #e8a33d;
          --mono: 'IBM Plex Mono', ui-monospace, monospace;
          --sans: 'Inter', -apple-system, sans-serif;

          background: var(--bg);
          color: var(--text);
          font-family: var(--sans);
          min-height: 100vh;
          line-height: 1.5;
        }
        .rk * { box-sizing: border-box; }
        .rk a { color: inherit; text-decoration: none; }
        .rk section { scroll-margin-top: 90px; }

        /* ---------- ticker ---------- */
        .rk-ticker-wrap {
          position: sticky;
          top: 0;
          z-index: 50;
          background: var(--surface);
          border-bottom: 1px solid var(--border);
          overflow: hidden;
          white-space: nowrap;
          padding: 7px 0;
        }
        .rk-ticker-track {
          display: inline-flex;
          animation: rk-scroll 28s linear infinite;
        }
        @media (prefers-reduced-motion: reduce) {
          .rk-ticker-track { animation: none; }
        }
        .rk-ticker-item {
          font-family: var(--mono);
          font-size: 11px;
          letter-spacing: 0.08em;
          color: var(--muted);
          padding: 0 20px;
          display: inline-flex;
          align-items: center;
          gap: 8px;
        }
        .rk-ticker-item::before {
          content: '●';
          color: var(--gain);
          font-size: 6px;
        }
        @keyframes rk-scroll {
          from { transform: translateX(0); }
          to { transform: translateX(-50%); }
        }

        /* ---------- header/nav ---------- */
        .rk-header {
          position: sticky;
          top: 34px;
          z-index: 49;
          background: rgba(10,14,18,0.85);
          backdrop-filter: blur(8px);
          border-bottom: 1px solid var(--border);
        }
        .rk-header-inner {
          max-width: 1100px;
          margin: 0 auto;
          padding: 16px 24px;
          display: flex;
          align-items: center;
          justify-content: space-between;
        }
        .rk-brand {
          font-family: var(--mono);
          font-size: 15px;
          font-weight: 500;
          cursor: pointer;
        }
        .rk-brand span { color: var(--gain); }
        .rk-nav { display: flex; gap: 28px; }
        .rk-nav button {
          background: none; border: none; cursor: pointer;
          font-family: var(--sans); font-size: 14px; color: var(--muted);
          padding: 4px 0; border-bottom: 2px solid transparent;
          transition: color 0.2s, border-color 0.2s;
        }
        .rk-nav button:hover { color: var(--text); border-color: var(--gain); }
        .rk-menu-btn { display: none; background: none; border: 1px solid var(--border); border-radius: 6px; color: var(--text); padding: 6px; cursor: pointer; }
        .rk-mobile-nav { display: none; flex-direction: column; padding: 8px 24px 16px; gap: 4px; border-bottom: 1px solid var(--border); }
        .rk-mobile-nav button {
          background: none; border: none; text-align: left; color: var(--muted);
          font-size: 15px; padding: 10px 0; cursor: pointer; border-bottom: 1px solid var(--border);
        }
        .rk-mobile-nav.open { display: flex; }

        @media (max-width: 760px) {
          .rk-nav { display: none; }
          .rk-menu-btn { display: inline-flex; }
        }

        .rk-container { max-width: 1100px; margin: 0 auto; padding: 0 24px; }

        /* ---------- hero ---------- */
        .rk-hero {
          padding: 96px 0 72px;
          display: grid;
          grid-template-columns: 1.3fr 0.9fr;
          gap: 48px;
          align-items: center;
        }
        @media (max-width: 860px) {
          .rk-hero { grid-template-columns: 1fr; padding: 56px 0 48px; }
        }
        .rk-eyebrow {
          font-family: var(--mono);
          font-size: 12px;
          color: var(--gain);
          letter-spacing: 0.1em;
          margin-bottom: 16px;
        }
        .rk-hero h1 {
          font-size: clamp(2.4rem, 5vw, 3.6rem);
          font-weight: 700;
          margin: 0 0 12px;
          letter-spacing: -0.02em;
        }
        .rk-role-line {
          font-family: var(--mono);
          font-size: clamp(1rem, 2vw, 1.2rem);
          color: var(--muted);
          margin-bottom: 20px;
          min-height: 1.5em;
        }
        .rk-role-line .rk-caret {
          display: inline-block; width: 8px; height: 1.1em;
          background: var(--gain); margin-left: 3px; vertical-align: text-bottom;
          animation: rk-blink 1s step-end infinite;
        }
        @keyframes rk-blink { 50% { opacity: 0; } }
        .rk-lead { color: var(--muted); font-size: 16px; max-width: 480px; margin-bottom: 32px; }
        .rk-actions { display: flex; align-items: center; gap: 20px; flex-wrap: wrap; }
        .rk-btn {
          font-family: var(--mono);
          font-size: 13px;
          background: var(--gain);
          color: #06120d;
          padding: 12px 22px;
          border-radius: 6px;
          font-weight: 600;
          display: inline-flex;
          align-items: center;
          gap: 8px;
          transition: transform 0.15s, box-shadow 0.15s;
        }
        .rk-btn:hover { transform: translateY(-1px); box-shadow: 0 8px 24px -8px rgba(0,214,143,0.5); }
        .rk-socials { display: flex; gap: 14px; }
        .rk-socials a {
          width: 38px; height: 38px; border: 1px solid var(--border); border-radius: 8px;
          display: flex; align-items: center; justify-content: center; color: var(--muted);
          transition: color 0.2s, border-color 0.2s;
        }
        .rk-socials a:hover { color: var(--gain); border-color: var(--gain); }

        /* hero stat card */
        .rk-statcard {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 22px;
          font-family: var(--mono);
        }
        .rk-statcard-head {
          display: flex; justify-content: space-between; align-items: center;
          padding-bottom: 14px; margin-bottom: 14px; border-bottom: 1px solid var(--border);
          font-size: 11px; color: var(--muted); letter-spacing: 0.08em;
        }
        .rk-statcard-head span.live { color: var(--gain); }
        .rk-stat-row { display: flex; justify-content: space-between; padding: 10px 0; border-bottom: 1px solid var(--border); font-size: 14px; }
        .rk-stat-row:last-child { border-bottom: none; }
        .rk-stat-row .val { color: var(--gain); font-weight: 600; }

        /* ---------- section heading ---------- */
        .rk-sec-head { display: flex; align-items: baseline; gap: 12px; margin-bottom: 36px; }
        .rk-sec-head h2 { font-size: 1.7rem; font-weight: 700; margin: 0; }
        .rk-sec-head .tag { font-family: var(--mono); font-size: 12px; color: var(--muted); }
        .rk-sec { padding: 72px 0; border-top: 1px solid var(--border); }

        /* ---------- about ---------- */
        .rk-about-grid { display: grid; grid-template-columns: 1fr 1fr; gap: 40px; }
        @media (max-width: 760px) { .rk-about-grid { grid-template-columns: 1fr; } }
        .rk-about-grid p { color: var(--muted); font-size: 15.5px; margin-bottom: 16px; }
        .rk-about-grid strong { color: var(--text); }
        .rk-facts { font-family: var(--mono); font-size: 13px; }
        .rk-facts div { display: flex; justify-content: space-between; padding: 12px 0; border-bottom: 1px solid var(--border); color: var(--muted); }
        .rk-facts div b { color: var(--text); font-weight: 500; }

        /* ---------- skills ---------- */
        .rk-skills-grid { display: grid; grid-template-columns: repeat(3, 1fr); gap: 20px; }
        @media (max-width: 760px) { .rk-skills-grid { grid-template-columns: 1fr; } }
        .rk-skill-card { background: var(--surface); border: 1px solid var(--border); border-radius: 12px; padding: 20px; }
        .rk-skill-card h3 { font-family: var(--mono); font-size: 12px; letter-spacing: 0.08em; color: var(--amber); margin: 0 0 14px; text-transform: uppercase; }
        .rk-pill-row { display: flex; flex-wrap: wrap; gap: 8px; }
        .rk-pill { font-size: 13px; padding: 6px 12px; border: 1px solid var(--border); border-radius: 20px; color: var(--text); background: var(--surface-2); }

        /* ---------- projects ---------- */
        .rk-projects { display: flex; flex-direction: column; gap: 14px; }
        .rk-project-row {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 22px;
          display: grid;
          grid-template-columns: 90px 1fr auto;
          gap: 20px;
          align-items: start;
          transition: border-color 0.2s, transform 0.2s, box-shadow 0.2s;
        }
        .rk-project-row:hover { border-color: var(--gain); transform: translateY(-2px); box-shadow: 0 0 30px -8px rgba(0,214,143,0.35); }
        @media (max-width: 700px) {
          .rk-project-row { grid-template-columns: 1fr; }
        }
        .rk-ticker-symbol { font-family: var(--mono); font-size: 20px; font-weight: 700; color: var(--gain); }
        .rk-ticker-symbol::before { content: '$'; color: var(--muted); font-weight: 400; }
        .rk-project-body h3 { margin: 0 0 6px; font-size: 17px; display: flex; align-items: center; gap: 8px; }
        .rk-status-dot { font-size: 9px; color: var(--gain); animation: rk-pulse-dot 1.8s ease-in-out infinite; }
        .rk-project-body p { color: var(--muted); font-size: 14.5px; margin: 0 0 12px; max-width: 560px; }
        .rk-tech-row { display: flex; flex-wrap: wrap; gap: 6px; }
        .rk-tech-tag { font-family: var(--mono); font-size: 11px; color: var(--muted); border: 1px solid var(--border); padding: 3px 8px; border-radius: 4px; }
        .rk-project-links { display: flex; flex-direction: column; gap: 10px; align-items: flex-end; }
        @media (max-width: 700px) { .rk-project-links { flex-direction: row; align-items: center; } }
        .rk-link-btn { font-family: var(--mono); font-size: 12.5px; display: flex; align-items: center; gap: 5px; color: var(--text); white-space: nowrap; }
        .rk-link-btn:hover { color: var(--gain); }

        /* ---------- contact ---------- */
        .rk-contact-box {
          background: var(--surface);
          border: 1px solid var(--border);
          border-radius: 12px;
          padding: 40px;
          font-family: var(--mono);
        }
        .rk-contact-box .prompt { color: var(--gain); }
        .rk-contact-box h2 { font-family: var(--sans); font-size: 1.7rem; margin: 0 0 8px; }
        .rk-contact-box p.sub { color: var(--muted); font-family: var(--sans); margin-bottom: 28px; font-size: 15px; }
        .rk-contact-links { display: flex; gap: 16px; flex-wrap: wrap; }
        .rk-contact-links a {
          display: flex; align-items: center; gap: 8px;
          border: 1px solid var(--border); border-radius: 8px; padding: 12px 18px;
          font-size: 13.5px; color: var(--text); transition: border-color 0.2s, color 0.2s;
        }
        .rk-contact-links a:hover { border-color: var(--gain); color: var(--gain); }

        .rk-footer { text-align: center; padding: 28px 0; color: var(--muted); font-size: 12.5px; font-family: var(--mono); border-top: 1px solid var(--border); }

        /* ---------- glow & motion enhancements ---------- */
        @keyframes rk-pulse-dot {
          0%, 100% { opacity: 1; text-shadow: 0 0 4px var(--gain); }
          50% { opacity: 0.4; text-shadow: 0 0 10px var(--gain); }
        }
        @keyframes rk-glow-pulse {
          0%, 100% { box-shadow: 0 0 0px rgba(0,214,143,0); }
          50% { box-shadow: 0 0 22px rgba(0,214,143,0.35); }
        }
        .rk-btn:hover { animation: rk-glow-pulse 1.6s ease-in-out infinite; }
        .rk-statcard { transition: box-shadow 0.3s; }
        .rk-statcard:hover { box-shadow: 0 0 26px -6px rgba(0,214,143,0.3); }
        .rk-pill { transition: box-shadow 0.2s, border-color 0.2s, transform 0.2s; }
        .rk-pill:hover { border-color: var(--gain); box-shadow: 0 0 12px -2px rgba(0,214,143,0.4); transform: translateY(-2px); }
        .rk-brand span { text-shadow: 0 0 12px rgba(0,214,143,0.6); }

        .rk-reveal { opacity: 0; transform: translateY(24px); transition: opacity 0.7s ease, transform 0.7s ease; }
        .rk-reveal.rk-visible { opacity: 1; transform: translateY(0); }
        @media (prefers-reduced-motion: reduce) {
          .rk-reveal { opacity: 1; transform: none; transition: none; }
        }
      `}</style>

      {/* ticker */}
      <div className="rk-ticker-wrap" aria-hidden="true">
        <div className="rk-ticker-track">
          {[...TICKER_ITEMS, ...TICKER_ITEMS].map((item, i) => (
            <span className="rk-ticker-item" key={i}>{item}</span>
          ))}
        </div>
      </div>

      {/* header */}
      <header className="rk-header">
        <div className="rk-header-inner">
          <div className="rk-brand" onClick={() => scrollTo("home")}>
            rushikesh<span>.mekale</span>
          </div>
          <nav className="rk-nav">
            {NAV.map((n) => (
              <button key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</button>
            ))}
          </nav>
          <button className="rk-menu-btn" onClick={() => setMenuOpen((o) => !o)} aria-label="Toggle menu">
            {menuOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
        <div className={`rk-mobile-nav ${menuOpen ? "open" : ""}`}>
          {NAV.map((n) => (
            <button key={n.id} onClick={() => scrollTo(n.id)}>{n.label}</button>
          ))}
        </div>
      </header>

      <main className="rk-container">
        {/* HERO */}
        <section id="home" className="rk-hero">
          <div>
            <div className="rk-eyebrow">// AVAILABLE FOR INTERNSHIPS & JUNIOR ROLES</div>
            <h1>Rushikesh Mekale</h1>
            <div className="rk-role-line">
              {typed}<span className="rk-caret" />
            </div>
            <p className="rk-lead">
              Self-taught full-stack developer building fintech-adjacent products —
              price alerts, payment flows, AI-driven tools — while finishing my
              engineering degree. I ship, deploy, and iterate fast.
            </p>
            <div className="rk-actions">
              <a className="rk-btn" href="#projects" onClick={(e) => { e.preventDefault(); scrollTo("projects"); }}>
                View Projects <ArrowUpRight size={15} />
              </a>
              <div className="rk-socials">
                <a href="https://github.com/rushikeshmekale" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><Github size={17} /></a>
                <a href="https://linkedin.com/in/rushikesh-mekale" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
                <a href="mailto:rushikeshmekale@gmail.com" aria-label="Email"><Mail size={17} /></a>
              </div>
            </div>
          </div>

          <div className="rk-statcard">
            <div className="rk-statcard-head">
              <span>PROFILE_STATUS</span>
              <span className="live">● ACTIVE</span>
            </div>
            <div className="rk-stat-row"><span>Degree</span><span className="val">B.E. ENTC, 2027</span></div>
            <div className="rk-stat-row"><span>Current role</span><span className="val">Intern @ DevineTech</span></div>
            <div className="rk-stat-row"><span>Shipped projects</span><span className="val">4 live</span></div>
            <div className="rk-stat-row"><span>Also into</span><span className="val">Trading · Cricket</span></div>
          </div>
        </section>

        {/* ABOUT */}
        <section id="about" className="rk-sec rk-reveal">
          <div className="rk-sec-head">
            <h2>About</h2>
            <span className="tag">01 / PROFILE</span>
          </div>
          <div className="rk-about-grid">
            <div>
              <p>
                I'm a third-year <strong>Electronics and Telecommunication Engineering</strong> student
                at Sinhgad Academy of Engineering, Pune — but most of what I know about building
                software, I taught myself outside the classroom.
              </p>
              <p>
                My college doesn't run a campus placement program, so I've built my own path:
                shipping full-stack products end to end, interning at <strong>DevineTech Solutions</strong>,
                and applying directly to startups through LinkedIn, Wellfound, and Unstop.
              </p>
              <p>
                Outside of code, I follow the stock market closely — trading and investing are a
                real interest, not just a portfolio talking point, and it shows up in the kind of
                products I choose to build.
              </p>
            </div>
            <div className="rk-facts">
              <div><span>Institution</span><b>Sinhgad Academy of Engineering</b></div>
              <div><span>Batch</span><b>2023 – 2027</b></div>
              <div><span>Focus areas</span><b>Full-stack, AI/ML tooling</b></div>
              <div><span>Interests</span><b>Trading, Investing, Cricket</b></div>
              <div><span>Open to</span><b>Internships, Junior Dev roles</b></div>
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section id="skills" className="rk-sec rk-reveal">
          <div className="rk-sec-head">
            <h2>Skills</h2>
            <span className="tag">02 / STACK</span>
          </div>
          <div className="rk-skills-grid">
            {SKILLS.map((s) => (
              <div className="rk-skill-card" key={s.group}>
                <h3>{s.group}</h3>
                <div className="rk-pill-row">
                  {s.items.map((i) => <span className="rk-pill" key={i}>{i}</span>)}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* PROJECTS */}
        <section id="projects" className="rk-sec rk-reveal">
          <div className="rk-sec-head">
            <h2>Projects</h2>
            <span className="tag">03 / POSITIONS</span>
          </div>
          <div className="rk-projects">
            {PROJECTS.map((p) => (
              <div className="rk-project-row" key={p.symbol}>
                <div className="rk-ticker-symbol">{p.symbol}</div>
                <div className="rk-project-body">
                  <h3>{p.name} <span className="rk-status-dot">●</span></h3>
                  <p>{p.desc}</p>
                  <div className="rk-tech-row">
                    {p.tech.map((t) => <span className="rk-tech-tag" key={t}>{t}</span>)}
                  </div>
                </div>
                <div className="rk-project-links">
                  {p.link && (
                    <a className="rk-link-btn" href={p.link} target="_blank" rel="noopener noreferrer">
                      Live site <ArrowUpRight size={13} />
                    </a>
                  )}
                  <a className="rk-link-btn" href={p.code} target="_blank" rel="noopener noreferrer">
                    Source <ArrowUpRight size={13} />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact" className="rk-sec rk-reveal">
          <div className="rk-sec-head">
            <h2>Contact</h2>
            <span className="tag">04 / CONNECT</span>
          </div>
          <div className="rk-contact-box">
            <div className="prompt">$ rushikesh --connect</div>
            <h2>Let's build something.</h2>
            <p className="sub">Open to internships, junior developer roles, and interesting freelance work.</p>
            <div className="rk-contact-links">
              <a href="mailto:rushikeshmekale@gmail.com"><Mail size={15} /> rushikeshmekale@gmail.com</a>
              <a href="https://linkedin.com/in/rushikesh-mekale" target="_blank" rel="noopener noreferrer"><Linkedin size={15} /> LinkedIn</a>
              <a href="https://github.com/rushikeshmekale" target="_blank" rel="noopener noreferrer"><Github size={15} /> GitHub</a>
            </div>
          </div>
        </section>
      </main>

      <footer className="rk-footer">
        © {new Date().getFullYear()} Rushikesh Mekale — built with React
      </footer>
    </div>
  );
}