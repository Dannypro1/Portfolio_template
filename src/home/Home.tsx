import { useEffect, useRef, useState, type CSSProperties, type FormEvent } from 'react';
import './home.css';
import { Cover } from './Covers';
import { CERTIFICATIONS, FAQ, GREETINGS, PROFILE, SERVICES, SOCIALS, STATS, TIMELINE, WORKS, type Work } from './data';

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;
const year = new Date().getFullYear();
/** Each project's dark-mode cover colour; light mode switches covers to white in home.css. */
const coverBg = (bg: string) => ({ '--cover-dark': bg }) as CSSProperties;

/* ---------------- Preloader: cycles greetings once per session ---------------- */
function Preloader({ onDone }: { onDone: () => void }) {
  const [i, setI] = useState(0);
  const [leaving, setLeaving] = useState(false);
  useEffect(() => {
    const words = GREETINGS.length;
    let n = 0;
    const id = window.setInterval(() => {
      n++;
      if (n < words) setI(n);
      else {
        window.clearInterval(id);
        setLeaving(true);
        window.setTimeout(onDone, 800);
      }
    }, 150);
    return () => window.clearInterval(id);
  }, [onDone]);
  return (
    <div className={`preloader${leaving ? ' leave' : ''}`} aria-hidden="true">
      <p className="preloader-word"><span className="dot" />{GREETINGS[i]}</p>
    </div>
  );
}

/* ---------------- Live clock in your timezone ---------------- */
function useClock(tz: string) {
  const [text, setText] = useState('—');
  useEffect(() => {
    const tick = () => {
      const now = new Date();
      const t = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', timeZone: tz });
      const off = new Intl.DateTimeFormat('en', { timeZone: tz, timeZoneName: 'shortOffset' })
        .formatToParts(now).find(p => p.type === 'timeZoneName');
      setText(t + (off ? '  ' + off.value : ''));
    };
    tick();
    const id = window.setInterval(tick, 20000);
    return () => window.clearInterval(id);
  }, [tz]);
  return text;
}

/* ---------------- Magnetic buttons (pointer devices only) ---------------- */
function useMagnetic() {
  useEffect(() => {
    if (reduceMotion() || !window.matchMedia('(pointer: fine)').matches) return;
    const els = [...document.querySelectorAll<HTMLElement>('[data-magnetic]')];
    const cleanups = els.map(el => {
      const move = (e: PointerEvent) => {
        const r = el.getBoundingClientRect();
        const x = (e.clientX - r.left - r.width / 2) * 0.25;
        const y = (e.clientY - r.top - r.height / 2) * 0.35;
        el.style.transform = `translate(${x}px, ${y}px)`;
      };
      const leave = () => { el.style.transform = ''; };
      el.addEventListener('pointermove', move);
      el.addEventListener('pointerleave', leave);
      return () => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); };
    });
    return () => cleanups.forEach(c => c());
  }, []);
}

export default function Home() {
  const firstVisit = typeof sessionStorage !== 'undefined' && !sessionStorage.getItem('greeted') && !reduceMotion();
  const [preloading, setPreloading] = useState(firstVisit);
  const [loaded, setLoaded] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [theme, setTheme] = useState<'dark' | 'light'>(() => (localStorage.getItem('theme') === 'light' ? 'light' : 'dark'));
  const [openWork, setOpenWork] = useState<Work | null>(null);
  const heroName = useRef<HTMLHeadingElement>(null);
  const clock = useClock(PROFILE.timezone);
  useMagnetic();

  // Intro: play hero animation once the preloader is gone
  useEffect(() => {
    if (preloading) return;
    sessionStorage.setItem('greeted', '1');
    const id = requestAnimationFrame(() => setLoaded(true));
    return () => cancelAnimationFrame(id);
  }, [preloading]);

  // Theme
  useEffect(() => {
    const root = document.documentElement;
    root.dataset.theme = theme;
    root.style.colorScheme = theme;
    localStorage.setItem('theme', theme);
  }, [theme]);

  // Menu: lock scroll, close on Escape
  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setMenuOpen(false); };
    addEventListener('keydown', onKey);
    return () => removeEventListener('keydown', onKey);
  }, [menuOpen]);

  // Hero spotlight follows the pointer, drifts when idle
  useEffect(() => {
    const el = heroName.current;
    if (!el) return;
    if (reduceMotion()) { el.style.setProperty('--mx', '35%'); el.style.setProperty('--my', '40%'); return; }
    let tx = innerWidth * 0.3, ty = innerHeight * 0.4, x = tx, y = ty, lastMove = 0, raf = 0;
    const onMove = (e: PointerEvent) => { tx = e.clientX; ty = e.clientY; lastMove = performance.now(); };
    const frame = (t: number) => {
      if (t - lastMove > 2500) {
        tx = innerWidth * (0.5 + 0.32 * Math.sin(t / 2600));
        ty = innerHeight * (0.45 + 0.2 * Math.cos(t / 3300));
      }
      x += (tx - x) * 0.08; y += (ty - y) * 0.08;
      el.style.setProperty('--mx', x + 'px');
      el.style.setProperty('--my', y + 'px');
      raf = requestAnimationFrame(frame);
    };
    addEventListener('pointermove', onMove, { passive: true });
    raf = requestAnimationFrame(frame);
    return () => { removeEventListener('pointermove', onMove); cancelAnimationFrame(raf); };
  }, []);

  // Scroll reveals
  useEffect(() => {
    // A fully clipped element never counts as intersecting in Chrome, so clip-path
    // reveals are triggered by watching their parent instead.
    const targets = new Map<Element, Element[]>();
    document.querySelectorAll('[data-reveal], .card-reveal, [data-edge]').forEach(el => {
      const watch = el.classList.contains('card-reveal') ? el.parentElement! : el;
      targets.set(watch, [...(targets.get(watch) ?? []), el]);
    });
    const io = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        targets.get(en.target)?.forEach(el => el.classList.add('in'));
        io.unobserve(en.target);
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -8% 0px' });
    targets.forEach((_, watch) => io.observe(watch));
    return () => io.disconnect();
  }, []);

  const securityWorks = WORKS.filter(w => w.cat === 'security');
  const devWorks = WORKS.filter(w => w.cat === 'dev');

  const menuLinks = [
    { href: '#work', label: 'Work' },
    { href: '#services', label: 'Expertise' },
    { href: '#about', label: 'About' },
    { href: '#faq', label: 'FAQ' },
    { href: '#contact', label: 'Contact' },
  ];

  return (
    <div className={`home${loaded ? ' loaded' : ''}`}>
      {preloading && <Preloader onDone={() => setPreloading(false)} />}

      {/* ======================= NAV ======================= */}
      <header className="site-header">
        <nav className="nav-in wrap nav" aria-label="Main">
          <a href="#top" className="brand">{PROFILE.name}</a>
          <div className="nav-actions">
            <a href={PROFILE.cv} download="Danny_HATEGEKIMANA_CV.pdf" className="pill hide-sm" data-magnetic>
              <svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="M6 1v8M2.5 5.5 6 9l3.5-3.5M1 11h10" stroke="currentColor" strokeWidth="1.4" fill="none" strokeLinecap="round" /></svg>
              Download CV
            </a>
            <button className="round" onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')} aria-label={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}>
              {theme === 'dark' ? (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><circle cx="12" cy="12" r="4" /><path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" /></svg>
              ) : (
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" /></svg>
              )}
            </button>
            <button className="pill" onClick={() => setMenuOpen(o => !o)} aria-expanded={menuOpen} aria-controls="menu" data-magnetic>
              <span>{menuOpen ? 'Close' : 'Menu'}</span>
              <span className={`burger${menuOpen ? ' x' : ''}`} aria-hidden="true"><span /><span /></span>
            </button>
          </div>
        </nav>
      </header>

      {/* Full-screen menu */}
      <div id="menu" className={`menu${menuOpen ? ' open' : ''}`} aria-hidden={!menuOpen} inert={!menuOpen}>
        <div className="wrap menu-inner">
          <div className="menu-grid">
            <ul className="menu-list">
              {menuLinks.map((l, i) => (
                <li key={l.label}>
                  <a className="menu-link" href={l.href} onClick={() => setMenuOpen(false)}>
                    <small>0{i + 1}</small>{l.label}
                  </a>
                </li>
              ))}
            </ul>
            <div className="menu-side">
              <div><p className="mute sm">For new projects</p><a className="big-link" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></div>
              <div><p className="mute sm">Chat now</p><a className="big-link" href={PROFILE.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a></div>
              <div><p className="mute sm">Find me online</p>
                <ul className="menu-socials">
                  {SOCIALS.map(s => <li key={s.label}><a className="big-link" href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
                </ul>
              </div>
            </div>
          </div>
          <p className="mute sm">© {year} {PROFILE.name}</p>
        </div>
      </div>

      <main id="top">
        {/* ======================= HERO ======================= */}
        <section className="hero">
          <div className="wrap">
            <p className="hero-fade hero-intro">
              I'm <span className="bone">{PROFILE.name}</span>, a systems administrator and cybersecurity analyst in Kigali.
              I keep Linux servers running, harden them, and watch their logs for the one line that doesn't belong.
            </p>

            <h1 className="hero-name" ref={heroName} aria-label="Build, harden, watch">
              <span className="mask"><span>Build.</span></span>
              <span className="mask"><span>Harden.</span></span>
              <span className="mask"><span>Watch.</span></span>
            </h1>

            <div className="hero-fade hero-meta">
              <a href="#work" className="scroll-cue" aria-label="Scroll to selected work">
                <span className="round static">
                  <svg width="14" height="18" viewBox="0 0 14 18" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 1v15M1.5 10.5 7 16l5.5-5.5" /></svg>
                </span>
                <span className="mute">Scroll down</span>
              </a>
              <div><p className="mute">Local time</p><p className="meta-val">{clock}</p></div>
              <div><p className="mute">Based in</p><p className="meta-val">{PROFILE.city}</p></div>
            </div>
          </div>
        </section>

        {/* ======================= WORK ======================= */}
        <section id="work" className="section">
          <div className="wrap">
            <h2 className="h-xl" data-reveal>
              <span className="reveal-line"><span>Selected</span></span>
              <span className="reveal-line"><span>work</span></span>
            </h2>

            <div className="section-edge" data-edge />

            <h3 className="work-group mute sm">Security &amp; systems</h3>
            <div className="work-grid">
              {securityWorks.map(w => (
                <article key={w.title} className={`work-item span-${w.span}${w.offset ? ' offset' : ''}`}>
                  <button type="button" className="work-link" onClick={() => setOpenWork(w)} aria-haspopup="dialog">
                    <div className="card-reveal work-cover" style={{ aspectRatio: w.ratio, ...coverBg(w.bg) }}>
                      <div className="cover">{w.image ? <img src={w.image} alt="" loading="lazy" /> : <Cover kind={w.cover} />}</div>
                      <span className="view">Read the case study</span>
                    </div>
                    <div className="work-caption">
                      <h3>{w.title}</h3>
                      <p className="mute sm">{w.meta}{w.year ? ` · ${w.year}` : ''}</p>
                    </div>
                  </button>
                </article>
              ))}
            </div>

            <h3 className="work-group mute sm">Development</h3>
            <ul className="dev-list">
              {devWorks.map((w, i) => (
                <li key={w.title}>
                  <button type="button" className="dev-row" onClick={() => setOpenWork(w)} aria-haspopup="dialog">
                    <span className="dev-no mute sm">0{i + 1}</span>
                    <span className="dev-main">
                      <span className="dev-title">{w.title}</span>
                      <span className="mute sm">{w.meta}</span>
                    </span>
                    <span className="dev-stack sm">{w.stack.join(' · ')}</span>
                    <span className="dev-year mute sm">{w.year ?? ''}</span>
                    <span className="round static dev-arrow" aria-hidden="true">
                      <svg width="14" height="14" viewBox="0 0 14 14" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M1 7h12M8 2l5 5-5 5" /></svg>
                    </span>
                  </button>
                </li>
              ))}
            </ul>

            <div className="center">
              <a href="https://github.com/dannypro1" target="_blank" rel="noreferrer" className="pill pill-lg" data-magnetic>More on GitHub ↗</a>
            </div>
          </div>
        </section>

        {/* ======================= SERVICES ======================= */}
        <section id="services" className="section">
          <div className="wrap split">
            <h2 className="h-lg" data-reveal>
              <span className="reveal-line"><span>What I</span></span>
              <span className="reveal-line"><span>do</span></span>
            </h2>
            <ul className="services">
              {SERVICES.map((s, i) => (
                <li key={s.title} className="service">
                  <span className="service-no mute sm">0{i + 1}</span>
                  <h3>{s.title}</h3>
                  <div>
                    <p className="mute">{s.desc}</p>
                    <p className="tools sm">{s.tools}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* ======================= ABOUT ======================= */}
        <section id="about" className="section">
          <div className="wrap">
            <p className="about-lead" data-reveal>
              <span className="reveal-line"><span>I started with a camera.</span></span>
              <span className="reveal-line"><span className="mute">I still spend my days watching.</span></span>
            </p>
            <div className="about-grid">
              <figure className="portrait card-reveal">
                <img src="/danny.jpg" alt={`Portrait of ${PROFILE.name}`} loading="lazy" />
              </figure>
              <div className="about-copy mute">
                <p>Photography taught me to look at a whole frame and find the one detail that's out of place. It's the same
                  skill I use in a SIEM. A server writes thousands of log lines a day; my job is to spot the failed root login, the
                  odd process or the misconfigured rule before it turns into an incident.</p>
                <p>Curiosity about how things work behind the screen pulled me into code. I build backends with Node.js, Express and
                  PostgreSQL at HI Tech Ltd, which taught me how systems are put together. Cyber Hub's SOC training then taught me
                  how they're attacked. Today I work in system administration and cloud ops: I run Linux servers and virtual
                  machines, watch SIEM alerts, respond to incidents and work them through to closure in the ticketing system.</p>                <dl className="stats">
                  {STATS.map(s => <div key={s.label}><dt className="sm">{s.label}</dt><dd>{s.value}</dd></div>)}
                </dl>
              </div>
            </div>

            <ul className="timeline">
              {TIMELINE.map(t => (
                <li key={t.title}>
                  <span className="mute">{t.year}</span>
                  <span className="t-title">{t.title}</span>
                  <span className="mute">{t.place}</span>
                </li>
              ))}
            </ul>

            <div className="certs">
              <h3 className="mute sm">Certifications</h3>
              <ul>
                {CERTIFICATIONS.map(c => <li key={c} className="chip-static">{c}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* ======================= FAQ ======================= */}
        <section id="faq" className="section">
          <div className="wrap split">
            <h2 className="h-lg" data-reveal>
              <span className="reveal-line"><span>Good</span></span>
              <span className="reveal-line"><span>questions</span></span>
            </h2>
            <div className="faq">
              {FAQ.map(f => (
                <details key={f.q}>
                  <summary><span>{f.q}</span><span className="faq-icon" aria-hidden="true" /></summary>
                  <p className="mute">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* ======================= CONTACT ======================= */}
        <Contact />
      </main>

      <ProjectDialog work={openWork} onClose={() => setOpenWork(null)} />

      {/* ======================= FOOTER ======================= */}
      <footer className="footer">
        <div className="wrap">
          <a href="#top" className="footer-mark" aria-label="Back to top">{PROFILE.name}</a>
          <div className="footer-row mute sm">
            <p>© {year} {PROFILE.name}. All rights reserved.</p>
            <ul>
              {SOCIALS.map(s => <li key={s.label}><a href={s.href} target="_blank" rel="noreferrer">{s.label}</a></li>)}
            </ul>
          </div>
        </div>
      </footer>
    </div>
  );
}

/* ---------------- Case study: native <dialog> gives focus trapping and Escape for free ---------------- */
function ProjectDialog({ work, onClose }: { work: Work | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (work && !d.open) d.showModal();
    if (!work && d.open) d.close();
    document.body.classList.toggle('case-open', !!work);
  }, [work]);
  return (
    <dialog ref={ref} className="case" onClose={onClose} onClick={e => { if (e.target === e.currentTarget) onClose(); }}
      aria-labelledby="case-title">
      {work && (
        <div className="case-inner">
          <button type="button" className="round case-close" onClick={onClose} aria-label="Close case study">
            <svg width="14" height="14" viewBox="0 0 14 14" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true"><path d="M1 1l12 12M13 1 1 13" /></svg>
          </button>
          <div className={`case-cover${work.image ? ' shot' : ''}`} style={coverBg(work.bg)}>
            {work.image ? <img src={work.image} alt={`Screenshot of ${work.title}`} /> : <Cover kind={work.cover} />}
          </div>
          <p className="mute sm">{work.meta}{work.year ? ` · ${work.year}` : ''}</p>
          <h2 id="case-title" className="case-title">{work.title}</h2>
          <p className="case-summary">{work.summary}</p>
          {work.did.length > 0 && (
            <>
              <h3 className="mute sm">What I did</h3>
              <ul className="case-list">{work.did.map(d => <li key={d}>{d}</li>)}</ul>
            </>
          )}
          {work.stack.length > 0 && (
            <>
              <h3 className="mute sm">Stack</h3>
              <ul className="case-stack">{work.stack.map(t => <li key={t} className="chip-static">{t}</li>)}</ul>
            </>
          )}
          <a className="pill pill-lg case-link" href={work.href} target="_blank" rel="noreferrer">{work.cta ?? 'Visit live project'} ↗</a>
        </div>
      )}
    </dialog>
  );
}

/* ---------------- Contact form: opens the visitor's email app, pre-filled ---------------- */
const NEEDS = ['Server administration', 'Security monitoring', 'Incident response', 'Penetration test', 'Security consulting', 'Backend or API', 'Something else'];
type Field = 'name' | 'email' | 'message';
const rules: Record<Field, (v: string) => boolean> = {
  name: v => v.trim().length > 0,
  email: v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()),
  message: v => v.trim().length > 0,
};

function Contact() {
  const [values, setValues] = useState({ name: '', email: '', message: '', need: NEEDS[0] });
  const [errors, setErrors] = useState<Partial<Record<Field, boolean>>>({});
  const [sent, setSent] = useState(false);
  const formRef = useRef<HTMLFormElement>(null);
  const successRef = useRef<HTMLDivElement>(null);

  const check = (f: Field) => {
    const ok = rules[f](values[f]);
    setErrors(e => ({ ...e, [f]: !ok }));
    return ok;
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const bad = (Object.keys(rules) as Field[]).filter(f => !check(f));
    if (bad.length) { formRef.current?.querySelector<HTMLElement>(`#${bad[0]}`)?.focus(); return; }
    const subject = `${values.need}: project enquiry from ${values.name.trim()}`;
    const body = `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;
    window.location.href = `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    requestAnimationFrame(() => successRef.current?.focus());
  };

  const err = (f: Field) => errors[f] ? { 'aria-invalid': true as const } : {};

  return (
    <section id="contact" className="section contact">
      <div className="wrap split">
        <div>
          <h2 className="h-xl" data-reveal>
            <span className="reveal-line"><span>Let's work</span></span>
            <span className="reveal-line"><span>together</span></span>
          </h2>
          <p className="contact-lead mute">Hiring for a sysadmin or SOC role, or need a server secured and monitored? Tell me about it. I usually reply within two working days.</p>
          <p className="mute">Prefer email? <a className="ulink" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a></p>
          <p className="mute">Quicker on <a className="ulink" href={PROFILE.whatsapp} target="_blank" rel="noreferrer">WhatsApp</a>,
            or call <a className="ulink" href={`tel:${PROFILE.phone.replace(/\s/g, '')}`}>{PROFILE.phone}</a>.</p>
        </div>

        <div>
          {!sent ? (
            <form ref={formRef} noValidate onSubmit={submit} className="form">
              <div>
                <label htmlFor="name" className="mute sm">Your name</label>
                <input id="name" className="field" autoComplete="name" placeholder="Danny H" value={values.name}
                  onChange={e => setValues(v => ({ ...v, name: e.target.value }))} onBlur={() => check('name')} aria-describedby="name-err" {...err('name')} />
                {errors.name && <p id="name-err" className="error sm" role="alert">Enter your name.</p>}
              </div>
              <div>
                <label htmlFor="email" className="mute sm">Email address</label>
                <input id="email" type="email" className="field" autoComplete="email" placeholder="hat@company.com" value={values.email}
                  onChange={e => setValues(v => ({ ...v, email: e.target.value }))} onBlur={() => check('email')} aria-describedby="email-err" {...err('email')} />
                {errors.email && <p id="email-err" className="error sm" role="alert">Enter a valid email address.</p>}
              </div>
              <fieldset>
                <legend className="mute sm">What do you need?</legend>
                <div className="chips">
                  {NEEDS.map(n => (
                    <label key={n} className="chip">
                      <input className="sr-only" type="radio" name="need" value={n} checked={values.need === n} onChange={() => setValues(v => ({ ...v, need: n }))} />
                      <span>{n}</span>
                    </label>
                  ))}
                </div>
              </fieldset>
              <div>
                <label htmlFor="message" className="mute sm">About the project</label>
                <textarea id="message" rows={4} className="field" placeholder="What are you building, and what does success look like?" value={values.message}
                  onChange={e => setValues(v => ({ ...v, message: e.target.value }))} onBlur={() => check('message')} aria-describedby="message-err" {...err('message')} />
                {errors.message && <p id="message-err" className="error sm" role="alert">Tell me a little about the project.</p>}
              </div>
              <button type="submit" className="btn-primary" data-magnetic>Send message</button>
            </form>
          ) : (
            <div ref={successRef} role="status" tabIndex={-1} className="success">
              <h3>Almost there, {values.name.trim().split(' ')[0]}.</h3>
              <p className="mute">Your email app should now be open with the message ready. Press send there and I'll reply to {values.email.trim()}.
                If nothing opened, write to <a className="ulink" href={`mailto:${PROFILE.email}`}>{PROFILE.email}</a>.</p>
              <button className="pill pill-lg" onClick={() => { setSent(false); setValues({ name: '', email: '', message: '', need: NEEDS[0] }); }}>
                Start a new message
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
