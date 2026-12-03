import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence, MotionConfig, useScroll, useSpring } from 'framer-motion';
import './App.css';
import DundieImg from './assets/dundie-removebg-preview.png';
import { LINKS, CATEGORIES, PROJETS, SKILLS } from './data';

const PHOTO = '/photo-aymeric.jpg';
const DRAWERS = [
  { id: 'all', label: 'Tous les dossiers', code: 'A–Z' },
  { id: 'cyber', label: 'Cybersécurité', code: 'C' },
  { id: 'data', label: 'Data & IA', code: 'D' },
  { id: 'dev', label: 'Développement', code: 'E' },
];

const ROOMS = [
  { id: 'bureau', label: 'Bureau' },
  { id: 'archives', label: 'Archives' },
  { id: 'rh', label: 'RH' },
  { id: 'accueil', label: 'Messages' },
];

function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, { stiffness: 140, damping: 30, mass: 0.3 });
  return <motion.div className="progress" style={{ scaleX }} aria-hidden="true" />;
}

const pop = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.5, ease: [0.22, 1, 0.36, 1] },
};

const catLabel = (id) => CATEGORIES.find((c) => c.id === id)?.label;
const num = (i) => String(i + 1).padStart(3, '0');

/* ---------------- Accessoires de bureau ---------------- */

const Dundie = ({ className = '' }) => (
  <span
    className={`dundie ${className}`}
    style={{ WebkitMaskImage: `url(${DundieImg})`, maskImage: `url(${DundieImg})` }}
    aria-hidden="true"
  />
);

const Ceiling = () => (
  <div className="ceiling" aria-hidden="true">
    <span className="tube" />
    <span className="tube tube--flicker" />
    <span className="tube" />
  </div>
);

const Mug = () => (
  <div className="mug" aria-hidden="true">
    <span className="mug__steam" />
    <div className="mug__body">
      <span>WORLD'S</span>
      <strong>BEST</strong>
      <span>STUDENT</span>
    </div>
    <span className="mug__handle" />
  </div>
);

const JelloStapler = () => (
  <div className="jello" title="Encore un coup de Jim…" aria-hidden="true">
    <span className="jello__stapler" />
  </div>
);

function Modal({ onClose, children, className = '' }) {
  return (
    <motion.div className="backdrop" onClick={onClose} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <motion.div
        role="dialog"
        aria-modal="true"
        className={className}
        onClick={(e) => e.stopPropagation()}
        initial={{ opacity: 0, y: 60, rotate: -2 }}
        animate={{ opacity: 1, y: 0, rotate: 0 }}
        exit={{ opacity: 0, y: 40, rotate: 2 }}
        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      >
        <button className="x-btn" onClick={onClose} aria-label="Fermer">✕</button>
        {children}
      </motion.div>
    </motion.div>
  );
}

/* ---------------- Dossier ouvert ---------------- */

function OpenFolder({ projet, onClose }) {
  const i = PROJETS.indexOf(projet);
  return (
    <Modal onClose={onClose} className="open-folder">
      <div className="open-folder__tab">{catLabel(projet.categorie)} · N° {num(i)}</div>
      <div className="sheet">
        <span className="clip" aria-hidden="true" />
        <span className="stamp stamp--approved">Approved</span>
        <p className="sheet__head">EPITECH PAPER COMPANY — MARSEILLE BRANCH<br />DOSSIER PROJET N° {num(i)}</p>
        <h3 className="sheet__title">{projet.titre}</h3>
        <p className="sheet__line"><b>OBJET :</b> {projet.resume}</p>
        <p className="sheet__text">{projet.texte}</p>
        <p className="sheet__line"><b>OUTILS :</b> {projet.techs.join(' · ')}</p>
        {projet.role && (
          <div className="postit postit--modal">
            <span className="postit__title">Mon rôle :</span>
            {projet.role}
          </div>
        )}
      </div>
    </Modal>
  );
}

/* ---------------- Fiche employé (easter egg) ---------------- */

function EmployeeFile({ onClose }) {
  return (
    <Modal onClose={onClose} className="hr-file">
      <p className="hr-file__head">HUMAN RESOURCES — CONFIDENTIAL</p>
      <div className="hr-file__body">
        <div className="polaroid">
          <img src={PHOTO} alt="Aymeric Deroudilhe" />
          <span>Aymeric, 1er jour</span>
        </div>
        <dl>
          <dt>Nom</dt><dd>Aymeric Deroudilhe</dd>
          <dt>Poste</dt><dd>Assistant (to the) Regional Pentester</dd>
          <dt>Branche</dt><dd>Epitech Marseille — Bachelor 2025-2028</dd>
          <dt>Statut</dt><dd className="hl">Recherche un stage de 3 mois — avril 2027</dd>
          <dt>Langues</dt><dd>Anglais C1 · Espagnol B1</dd>
          <dt>Hobbies</dt><dd>Littérature japonaise, basket, jeux vidéo</dd>
          <dt>Remarque</dt><dd className="hand">« Surprisingly competent. Michael gave him a Dundie anyway. »</dd>
        </dl>
      </div>
      <span className="stamp stamp--red">Confidential</span>
    </Modal>
  );
}

/* ---------------- Accueil : la réception ---------------- */

function Reception({ onEnter }) {
  const [name, setName] = useState('');
  const [denied, setDenied] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (name.trim().toLowerCase() === 'aymeric') onEnter();
    else setDenied(true);
  };

  return (
    <div className="reception">
      <Ceiling />
      <div className="reception__wall">
        <div className="wall-sign">
          <span className="wall-sign__small">Welcome to</span>
          <span className="wall-sign__big">Epitech Paper Company</span>
          <span className="wall-sign__small">Marseille Branch</span>
        </div>

        <div className="reception__desk">
          <div className="desk-sign">RECEPTION</div>

          <motion.div
            className={`clipboard ${denied ? 'clipboard--denied' : ''}`}
            initial={{ y: 30, opacity: 0, rotate: -3 }}
            animate={{ y: 0, opacity: 1, rotate: -1.5 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          >
            <span className="clipboard__clip" />
            <div className="clipboard__paper">
              <p className="clipboard__title">VISITOR SIGN-IN SHEET</p>
              <AnimatePresence mode="wait">
                {!denied ? (
                  <motion.form key="f" onSubmit={submit} exit={{ opacity: 0 }}>
                    <label htmlFor="visitor" className="clipboard__label">
                      Quel portfolio venez-vous voir ? (prénom)
                    </label>
                    <input
                      id="visitor"
                      className="clipboard__input"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="indice : Aymeric"
                      autoFocus
                      autoComplete="off"
                    />
                    <div className="clipboard__lines" aria-hidden="true">
                      <span>Jim H. — 9:02 — « pour Dwight »</span>
                      <span>Michael S. — 9:47 — « World's best boss »</span>
                      <span />
                    </div>
                    <button className="btn-ring" type="submit">🛎️ Sonner à l'accueil</button>
                  </motion.form>
                ) : (
                  <motion.div key="d" initial={{ opacity: 0 }} animate={{ opacity: 1, x: [0, -8, 8, -5, 5, 0] }} className="denied">
                    <p className="denied__big">IDENTITY THEFT IS NOT A JOKE, {(name.trim() || 'JIM').toUpperCase()}!</p>
                    <p className="denied__sub">Millions of families suffer every year.</p>
                    <div className="denied__actions">
                      <button className="btn-paper" onClick={() => { setDenied(false); setName(''); }}>Try again, Jim</button>
                      <button className="btn-ring" onClick={onEnter}>Entrer en tant qu'Aymeric</button>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>

          <div className="desk-props" aria-hidden="true">
            <span className="phone" />
            <span className="candy-jar" />
          </div>
        </div>
      </div>
      <div className="carpet" aria-hidden="true" />
    </div>
  );
}

/* ---------------- Le bureau ---------------- */

export default function MyApp() {
  const [entered, setEntered] = useState(false);
  const [projet, setProjet] = useState(null);
  const [showFile, setShowFile] = useState(false);
  const [drawer, setDrawer] = useState('all');
  const [toast, setToast] = useState(null);
  const [active, setActive] = useState('bureau');
  const [scrolled, setScrolled] = useState(false);
  const buffer = useRef('');

  useEffect(() => {
    if (!entered) return undefined;
    const onScroll = () => setScrolled(window.scrollY > 20);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: '-45% 0px -50% 0px' },
    );
    ROOMS.forEach((r) => { const el = document.getElementById(r.id); if (el) io.observe(el); });
    return () => { window.removeEventListener('scroll', onScroll); io.disconnect(); };
  }, [entered]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape') { setProjet(null); setShowFile(false); return; }
      if (e.key.length !== 1) return;
      buffer.current = (buffer.current + e.key.toLowerCase()).slice(-6);
      if (buffer.current === 'dwight') setShowFile(true);
      if (buffer.current.endsWith('bears')) setToast('Bears. Beets. Battlestar Galactica.');
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  useEffect(() => {
    if (!toast) return;
    const id = setTimeout(() => setToast(null), 2600);
    return () => clearTimeout(id);
  }, [toast]);

  useEffect(() => {
    document.body.style.overflow = projet || showFile ? 'hidden' : '';
  }, [projet, showFile]);

  if (!entered) {
    return (
      <MotionConfig reducedMotion="user">
        <Reception onEnter={() => { setEntered(true); window.scrollTo(0, 0); }} />
      </MotionConfig>
    );
  }

  const visibles = drawer === 'all' ? PROJETS : PROJETS.filter((p) => p.categorie === drawer);

  return (
    <MotionConfig reducedMotion="user">
      <div className="office">
        {/* Annuaire des bureaux */}
        <ScrollProgress />
        <header className={`directory ${scrolled ? 'directory--scrolled' : ''}`}>
          <a href="#bureau" className="directory__brand">
            <Dundie className="dundie--xs" /> Epitech Paper Co.
          </a>
          <nav className="directory__links">
            {ROOMS.map((r) => (
              <a key={r.id} href={`#${r.id}`} className={active === r.id ? 'is-active' : ''}>
                {active === r.id && <motion.span layoutId="room-pill" className="directory__pill" />}
                <span>{r.label}</span>
              </a>
            ))}
          </nav>
          <a className="directory__cv" href={LINKS.cv} download="CV_Aymeric_Deroudilhe.pdf">📄 CV</a>
        </header>

        {/* ===== LE BUREAU ===== */}
        <section id="bureau" className="wall">
          <Ceiling />
          <div className="wall__inner">
            <div className="wall__left">
              <div className="wall-plaque">
                <span>Epitech Paper Company, Inc.</span>
                <strong>Marseille Branch</strong>
              </div>

              <motion.h1 {...pop} className="hero-name">
                Aymeric<br />Deroudilhe
              </motion.h1>
              <motion.p {...pop} className="hero-role">
                Assistant <span>(to the)</span> Regional Pentester
              </motion.p>
              <motion.p {...pop} className="hero-text">
                Étudiant en 2ᵉ année à Epitech Marseille, orienté cybersécurité :
                observabilité, détection d'intrusion, tests d'attaque.
              </motion.p>

              <motion.div {...pop} className="postit postit--hero">
                <span className="pin" />
                <span className="postit__title">MEMO</span>
                Cherche un <b>stage de 3 mois</b><br />à partir d'<b>avril 2027</b> !
              </motion.div>

              <div className="hero-actions">
                <a href="#archives" className="btn-ring">📂 Ouvrir les archives</a>
                <a href={`mailto:${LINKS.email}`} className="btn-paper">✉️ Laisser un message</a>
              </div>
            </div>

            <div className="wall__right">
              <button className="frame" onClick={() => setShowFile(true)} aria-label="Ouvrir la fiche employé">
                <div className="frame__inner">
                  <img src={PHOTO} alt="Portrait d'Aymeric Deroudilhe" />
                  <div className="lower-third">
                    <strong>Aymeric Deroudilhe</strong>
                    <span>Student, Epitech Marseille</span>
                  </div>
                </div>
                <span className="frame__plate">EMPLOYEE OF THE MONTH</span>
              </button>

              <div className="whiteboard">
                <span className="whiteboard__label">Days since last bug</span>
                <span className="whiteboard__num">0</span>
                <span className="whiteboard__note">(on travaille dessus)</span>
              </div>
            </div>
          </div>

          {/* bureau en bois */}
          <div className="desk">
            <div className="desk__top">
              <div className="nameplate">
                <strong>AYMERIC D.</strong>
                <span>Assistant (to the) Regional Pentester</span>
              </div>
              <Mug />
              <JelloStapler />
              <div className="shelf-dundie">
                <Dundie className="dundie--md" />
                <span>Dundie 2026<br />« Best Log Detective »</span>
              </div>
            </div>
          </div>
        </section>

        {/* ===== LES ARCHIVES ===== */}
        <section id="archives" className="archives">
          <div className="container">
            <motion.div {...pop} className="section-sign">
              <span className="section-sign__room">Salle 2B</span>
              <h2>Les Archives</h2>
              <p>Tous mes projets, classés par Pam. Ouvrez un tiroir, puis un dossier.</p>
            </motion.div>

            <div className="cabinet" role="group" aria-label="Filtrer les projets">
              {DRAWERS.map((d) => (
                <button
                  key={d.id}
                  className={`drawer ${drawer === d.id ? 'drawer--open' : ''}`}
                  aria-pressed={drawer === d.id}
                  onClick={() => setDrawer(d.id)}
                >
                  <span className="drawer__label">
                    <small>{d.code}</small>
                    {d.label}
                  </span>
                  <span className="drawer__handle" />
                </button>
              ))}
            </div>

            <motion.div layout className="folders">
              <AnimatePresence mode="popLayout">
                {visibles.map((p) => {
                  const i = PROJETS.indexOf(p);
                  return (
                    <motion.button
                      layout
                      key={p.id}
                      className="folder"
                      style={{ '--tilt': `${((i * 37) % 5) - 2}deg`, '--tab': `${(i % 3) * 30}%` }}
                      onClick={() => setProjet(p)}
                      initial={{ opacity: 0, y: 30 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -20 }}
                      transition={{ duration: 0.35 }}
                    >
                      <span className="folder__tab">{p.titre}</span>
                      <span className="folder__paper" aria-hidden="true" />
                      <span className="folder__front">
                        <span className="folder__num">N° {num(i)} · {catLabel(p.categorie)}</span>
                        <span className="folder__title">{p.titre}</span>
                        <span className="folder__resume">{p.resume}</span>
                        <span className="folder__techs">{p.techs.slice(0, 3).join(' · ')}</span>
                        {i < 2 && <span className="stamp stamp--folder">Top secret</span>}
                      </span>
                    </motion.button>
                  );
                })}
              </AnimatePresence>
            </motion.div>
          </div>
        </section>

        {/* ===== RH : PERFORMANCE REVIEW ===== */}
        <section id="rh" className="hr">
          <div className="container">
            <motion.div {...pop} className="section-sign section-sign--dark">
              <span className="section-sign__room">Annexe · Bureau de Toby</span>
              <h2>Performance Review</h2>
            </motion.div>

            <motion.div {...pop} className="review">
              <span className="clipboard__clip" />
              <div className="review__paper">
                <div className="review__head">
                  <div>
                    <p className="review__form">FORM HR-27B · EMPLOYEE SKILLS ASSESSMENT</p>
                    <p><b>Employé :</b> Aymeric Deroudilhe &nbsp; <b>Branche :</b> Marseille</p>
                  </div>
                  <span className="stamp stamp--blue">Reviewed</span>
                </div>
                <table className="review__table">
                  <thead>
                    <tr><th>Domaine</th><th>Compétences constatées</th><th>Validé</th></tr>
                  </thead>
                  <tbody>
                    {SKILLS.map((s) => (
                      <tr key={s.groupe}>
                        <td className="review__cat">{s.groupe}</td>
                        <td>{s.items.join(', ')}</td>
                        <td className="review__check">✔</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
                <p className="review__comments">
                  <b>Commentaires :</b> <span className="hand">Travail en équipe, curieux, persévérant, rigoureux. N'a jamais caché d'agrafeuse dans de la gelée. A priori.</span>
                </p>
                <div className="review__sign">
                  <div><span className="hand sig">Toby F.</span><small>Human Resources</small></div>
                  <div><span className="hand sig">Michael Scott</span><small>Regional Manager</small></div>
                </div>
              </div>
            </motion.div>
          </div>
        </section>

        {/* ===== ACCUEIL : WHILE YOU WERE OUT ===== */}
        <section id="accueil" className="messages">
          <div className="container messages__inner">
            <motion.div {...pop} className="section-sign">
              <span className="section-sign__room">Réception</span>
              <h2>Laisser un message</h2>
              <p>Pam le transmettra. Promis.</p>
            </motion.div>

            <motion.div {...pop} className="memo">
              <p className="memo__title">While You Were Out</p>
              <div className="memo__row"><b>POUR :</b><span className="hand">Aymeric Deroudilhe</span></div>
              <div className="memo__row"><b>DE :</b><span className="hand">Vous, futur·e maître de stage</span></div>
              <div className="memo__checks">
                <a href={`mailto:${LINKS.email}`}><span className="box">✔</span> A écrit un email</a>
                <a href={LINKS.linkedin} target="_blank" rel="noreferrer"><span className="box">✔</span> Passé sur LinkedIn</a>
                <a href={LINKS.github} target="_blank" rel="noreferrer"><span className="box">✔</span> A regardé le GitHub</a>
                <a href={LINKS.cv} download="CV_Aymeric_Deroudilhe.pdf"><span className="box">✔</span> A pris le CV</a>
              </div>
              <div className="memo__msg">
                <b>MESSAGE :</b>
                <a className="hand memo__mail" href={`mailto:${LINKS.email}`}>{LINKS.email}</a>
              </div>
              <p className="memo__sign">Pris par : <span className="hand">Pam B.</span></p>
            </motion.div>
          </div>
          <footer className="foot">
            <span>© 2026 Aymeric Deroudilhe · Un portfolio inspiré de The Office</span>
            <span className="foot__hint">Psst… tapez « dwight » ou « bears ».</span>
          </footer>
        </section>
      </div>

      <AnimatePresence>
        {projet && <OpenFolder key="p" projet={projet} onClose={() => setProjet(null)} />}
        {showFile && <EmployeeFile key="f" onClose={() => setShowFile(false)} />}
        {toast && (
          <motion.div key="t" className="toast" initial={{ y: 40, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 40, opacity: 0 }}>
            🐻 {toast}
          </motion.div>
        )}
      </AnimatePresence>
    </MotionConfig>
  );
}
