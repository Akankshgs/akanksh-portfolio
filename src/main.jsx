import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import '../styles.css';
const projects = [['Sigsenz Assist', 'Web application', ['Vue.js', 'TypeScript', 'C# / .NET', 'REST APIs'], 'Ticket workflows, API integration, role based access, validation and defect resolution.'], ['Smart Driver', 'Android application', ['Flutter', 'Dart', 'GPS', 'Firebase'], 'Driver authentication, trip workflows, GPS tracking, acknowledgements, notifications and multilingual support.'], ['Senzi User', 'Android application', ['Flutter', 'Google Maps', 'REST APIs'], 'Live maps, route history, video streaming, playback, dashboards and incident alerts.'], ['SigSenz Shield', 'Android application', ['Flutter', 'Dart', 'Geolocation', 'OTP'], 'Patrol and incident management with OTP login and location tagged evidence uploads.'], ['LMS User', 'Android application', ['Flutter', 'Dart', 'OCR', 'REST APIs'], 'Delivery and loading workflows with tanker checklists, meter readings, OCR validation and confirmation.']];
function Icon({ name }) { return <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">{name === 'github' ? <path d="M9 19c-4 1-4-2-6-2m12 5v-4c0-1 .1-2-1-3 4-.5 7-2 7-6 0-2-.5-3-1.5-4 .2-1 .2-2-.3-3-2 0-3 1-4 1.5a14 14 0 0 0-7 0C7 3 6 2 4 2c-.5 1-.5 2-.3 3C2.5 6 2 7 2 9c0 4 3 5.5 7 6-1 1-1 2-1 3v4" /> : name === 'mail' ? <><rect x="2" y="4" width="20" height="16" rx="3" /><path d="m3 6 9 7 9-7" /></> : name === 'mobile' ? <><rect x="6" y="2" width="12" height="20" rx="3" /><path d="M10 18h4" /></> : name === 'code' ? <path d="m8 6-6 6 6 6m8-12 6 6-6 6m-3-15-2 18" /> : <><rect x="2" y="3" width="20" height="15" rx="2" /><path d="M8 22h8m-4-4v4M2 7h20" /></>}</svg> }
function Socials() { return <div className="socials"><a className="social github" href="https://github.com/Akankshgs" target="_blank" rel="noreferrer" aria-label="Akanksh on GitHub"><Icon name="github" /></a><a className="social mail" href="mailto:akankshashi85@gmail.com" aria-label="Email Akanksh"><Icon name="mail" /></a></div> }
function AnimatedArt({ className, label, children }) {
  return <div className={`${className} animated-art`}><div className="art-canvas" role="img" aria-label={label}>{children}</div></div>;
}
function Illustration() {
  return <AnimatedArt className="illustration workspace-art" label="3D developer workspace">
    <div className="workspace-glow" aria-hidden="true" />
    <div className="workspace-grid" aria-hidden="true" />
    <div className="workspace-scene" aria-hidden="true">
      <div className="workspace-platform" />
      <div className="editor-window"><div className="editor-toolbar"><span className="window-dots"><i /><i /><i /></span><span>akanksh / workspace</span><span className="editor-live">●</span></div><div className="editor-tab">◈ &nbsp; create_something.dart <span>×</span></div><div className="editor-code"><div><em>01</em><span className="syntax-purple">class</span> Developer {'{'}</div><div><em>02</em>&nbsp; name: <span className="syntax-mint">'Akanksh'</span>,</div><div><em>03</em>&nbsp; craft: <span className="syntax-mint">'Web + Mobile'</span>,</div><div><em>04</em>&nbsp; passion: <span className="syntax-peach">Infinity</span>,</div><div><em>05</em>&nbsp; <span className="syntax-purple">build</span>() {'{'}</div><div><em>06</em>&nbsp; &nbsp; ideas.<span className="syntax-peach">bringToLife</span>();</div><div><em>07</em>&nbsp; {'}'}</div><div><em>08</em>{'}'}<span className="code-caret" /></div></div><div className="editor-status"><span>⑂ main</span><span>✦ Made with curiosity</span></div></div>
      <div className="floating-phone"><div className="phone-camera" /><div className="phone-screen"><span className="phone-greeting">Hello, world.</span><div className="phone-app-icon"><Icon name="code" /></div><strong>Idea → reality</strong><div className="phone-skeleton"><i /><i /><i /></div><span className="phone-button">Let's build ↗</span></div><div className="phone-home" /></div>
      <div className="floating-chip chip-code">&lt;/&gt;</div><div className="floating-chip chip-flutter">✦ <span>Flutter</span></div>
      <div className="build-notice"><span>✓</span><div>Build successful<small>One idea closer.</small></div></div>
    </div><div className="workspace-caption" aria-hidden="true"><span /> BUILD. LEARN. REPEAT.</div>
  </AnimatedArt>
}
function SkillsArt() {
  return <AnimatedArt className="skills-art tech-art" label="3D orbiting technology stack">
    <div className="tech-grid" aria-hidden="true" /><div className="tech-halo" aria-hidden="true" />
    <div className="tech-system" aria-hidden="true"><div className="tech-orbit orbit-one" /><div className="tech-orbit orbit-two" /><div className="tech-orbit orbit-three" /><div className="tech-core"><div className="core-top">&lt;/&gt;</div><span>THE STACK</span></div>
      {[['Flutter', 'F', 'MOBILE'], ['Dart', 'D', 'LANGUAGE'], ['Vue.js', 'V', 'FRONTEND'], ['.NET', 'N', 'BACKEND']].map(([name, letter, detail], index) => <div className={`tech-node tech-node-${index}`} key={name}><span className="tech-node-icon">{letter}</span><div><strong>{name}</strong><small>{detail}</small></div><span className="tech-node-dot" /></div>)}
      <span className="orbit-particle particle-one" /><span className="orbit-particle particle-two" /><span className="orbit-particle particle-three" />
    </div><div className="tech-caption" aria-hidden="true">CONNECTED BY CURIOSITY</div>
  </AnimatedArt>
}
const navigationLinks = [['#skills', 'Skills'], ['#experience', 'Work Experience'], ['#projects', 'Projects'], ['#contact', 'Contact Me']];
function Navigation() {
  const [menu, setMenu] = useState(false);
  const [active, setActive] = useState(window.location.hash);
  useEffect(() => {
    const syncSection = () => setActive(window.location.hash);
    window.addEventListener('hashchange', syncSection);
    return () => window.removeEventListener('hashchange', syncSection);
  }, []);
  const drawer = useRef(null);
  const toggle = useRef(null);
  useEffect(() => {
    const screen = window.matchMedia('(max-width: 900px)');
    const onResize = () => { if (!screen.matches) setMenu(false); };
    screen.addEventListener('change', onResize);
    return () => screen.removeEventListener('change', onResize);
  }, []);
  useEffect(() => {
    if (!menu) { drawer.current.close(); return; }
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    drawer.current.showModal();
    return () => { document.body.style.overflow = previousOverflow; };
  }, [menu]);
  const close = () => setMenu(false);
  const followLink = () => { drawer.current.close(); close(); toggle.current.focus({ preventScroll: true }); };
  return <header><nav aria-label="Main navigation">
    <a className="logo" href="#top" aria-label="Akanksh G S home"><span>&lt; </span>Akanksh G S<span> /&gt;</span></a>
    <button ref={toggle} className="menu-toggle" type="button" aria-label="Open navigation" aria-expanded={menu} aria-controls="navigation-drawer" onClick={() => setMenu(true)}><span /><span /><span /></button>
    <div id="navigation" className="nav-links">{navigationLinks.map(([href, label]) => <a key={href} href={href}>{label}</a>)}</div>
  </nav>
    <dialog ref={drawer} id="navigation-drawer" className="navigation-drawer" aria-labelledby="drawer-title" onClose={close} onClick={event => { if (event.target === event.currentTarget) { const rect = event.currentTarget.getBoundingClientRect(); if (event.clientX < rect.left || event.clientX > rect.right || event.clientY < rect.top || event.clientY > rect.bottom) close(); } }}>
      <div className="drawer-heading"><span className="drawer-index"><i aria-hidden="true" /> AK / PORTFOLIO</span><button className="drawer-close" type="button" aria-label="Close navigation" onClick={close} autoFocus>×</button></div>
      <div className="drawer-intro"><span className="drawer-kicker" id="drawer-title">THE EXPLORER</span><h2>Behind the code<span>is a curious mind.</span></h2><p>Take a look around my world.</p><span className="drawer-orbit" aria-hidden="true">✳</span></div>
      <nav className="drawer-links" aria-label="Mobile navigation">{navigationLinks.map(([href, label], index) => <a key={href} href={href} aria-label={label} aria-current={active === href ? 'location' : undefined} onClick={followLink}><span className="drawer-number" aria-hidden="true">0{index + 1}</span><span className="drawer-link-copy"><span className="drawer-link-label">{label}</span><span className="drawer-link-detail">{['My tools & superpowers', 'The journey so far', 'Ideas brought to life', 'Start a conversation'][index]}</span></span><span className="drawer-arrow" aria-hidden="true">↗</span></a>)}</nav>
      <div className="drawer-footer"><span className="drawer-command" aria-hidden="true">&gt; build. learn. repeat.<span className="drawer-cursor">_</span></span><div className="drawer-signoff"><span>Akanksh G S<span className="drawer-signature-dot">.</span></span><a href="https://github.com/Akankshgs" target="_blank" rel="noreferrer" aria-label="Explore Akanksh on GitHub"><Icon name="github" /></a></div></div>
    </dialog></header>;
}
function App() { return <><a className="skip-link" href="#main">Skip to content</a><Navigation /><main id="main"><section id="top" className="hero section"><div className="hero-copy"><h1>Hi, I'm Akanksh <span className="wave" role="img" aria-label="waving hand">👋</span></h1><p>A passionate Software Developer building web and Android applications with <strong>Flutter / Dart / Vue.js / .NET</strong>, connecting thoughtful interfaces with real operational workflows.</p><Socials /><div className="hero-actions"><a className="button" href="#contact">Contact me</a><a className="button button-outline" href={`${import.meta.env.BASE_URL}Akanksh_G_S_Resume.pdf`} target="_blank" rel="noreferrer">See my resume</a></div></div><Illustration /></section><section id="skills" className="section skills"><SkillsArt /><div><h2>What I do</h2><p className="eyebrow">Web & Android development, from interface to integration</p><ul className="tech-list">{['Flutter', 'Dart', 'Vue.js', 'TypeScript', 'C# / .NET', 'REST APIs', 'Firebase', 'Git', 'Google Maps', 'GPS / OCR'].map(t => <li key={t}><Icon name={['Flutter', 'Dart'].includes(t) ? 'mobile' : 'code'} /><span>{t}</span></li>)}</ul><ul className="capabilities"><li>Build Android applications with authentication, live maps, notifications and operational workflows.</li><li>Develop web features and integrate backend APIs with Vue.js, TypeScript and .NET.</li><li>Connect mobile experiences with GPS, OCR, Firebase and REST services.</li></ul></div></section><section id="experience" className="section"><h2>Work Experience</h2><p className="eyebrow">Building software that supports everyday operations</p><article className="experience"><div className="company-mark" aria-hidden="true">S</div><div><p className="company">Sigsenz Technologies Pvt. Ltd.</p><h3>Junior Software Engineer</h3><p>I develop Android applications and contribute to web application features across the Sigsenz product ecosystem.</p><p>My work connects mobile screens, backend APIs, authentication, GPS, notifications and operational workflows.</p></div></article></section><section id="projects" className="section"><h2>Projects</h2><p className="eyebrow">A selection of web and mobile applications I've worked on</p><div className="project-grid">{projects.map(p => <article className="project" key={p[0]}><div className="project-heading"><span className="project-icon"><Icon name={p[1].startsWith('Web') ? 'web' : 'mobile'} /></span><span className="project-type">{p[1]}</span></div><h3>{p[0]}</h3><p>{p[3]}</p><ul className="tags">{p[2].map(t => <li key={t}>{t}</li>)}</ul></article>)}</div><a className="button github-button" href="https://github.com/Akankshgs" target="_blank" rel="noreferrer">View my GitHub</a></section><section id="contact" className="section contact"><div><h2>Contact Me <span role="img" aria-label="telephone">☎️</span></h2><p className="eyebrow">Discuss a project or just want to say hi? My inbox is open.</p><a className="email" href="mailto:akankshashi85@gmail.com">akankshashi85@gmail.com</a><Socials /></div><div className="contact-art" aria-hidden="true"><Icon name="mail" /><span>Let's build something.</span></div></section></main><footer>Made with care by Akanksh G S <span>Web & Android Developer</span></footer></> }
createRoot(document.getElementById('root')).render(<App />);
