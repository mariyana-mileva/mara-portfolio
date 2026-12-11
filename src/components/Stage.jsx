import { useEffect, useLayoutEffect, useRef, useState } from "react";
import Artwork from "./Artwork.jsx";
import { home, kinds, projects, site, skills, skillsFor } from "../content.js";

const ROLES = ["UI/UX", "Front-End", "Visual Craft"];
const ORDER = ["home", "works", "skills", "contact"];
const SPIN_MS = 980;

export default function Stage({ tab, slug, onGo }) {
  const [shown, setShown] = useState({ tab, slug, spun: false });
  const [leaving, setLeaving] = useState(null);
  const [dir, setDir] = useState(1);
  const shownRef = useRef(shown);
  const stageRef = useRef(null);
  shownRef.current = shown;

  useEffect(() => {
    const current = shownRef.current;
    if (tab === current.tab && slug === current.slug) return;

    if (tab === current.tab) {
      if (!!slug !== !!current.slug) setDir(slug ? 1 : -1);
      setLeaving(null);
      setShown({ tab, slug, spun: false });
      return;
    }

    const from = ORDER.indexOf(current.tab);
    const to = ORDER.indexOf(tab);
    setDir(to > from ? 1 : -1);
    setLeaving(current);
    setShown({ tab, slug, spun: true });
  }, [tab, slug]);

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(null), SPIN_MS);
    return () => window.clearTimeout(t);
  }, [leaving]);

  useEffect(() => {
    stageRef.current?.scrollTo({ top: 0 });
  }, [shown.tab, shown.slug]);

  return (
    <section
      id="stage"
      ref={stageRef}
      className={`stage${leaving ? " is-spinning" : ""}${shown.tab === "works" && !shown.slug ? " is-locked" : ""}`}
      style={{ "--slot": dir }}
      aria-live="polite"
    >
      {leaving && (
        <div className="slot-card is-leave" aria-hidden="true">
          <View view={leaving} onGo={onGo} />
        </div>
      )}
      <div
        key={`${shown.tab}-${shown.slug || ""}`}
        className={`slot-card${leaving ? " is-enter" : ""}${shown.spun ? " is-spun" : ""}`}
      >
        <View view={shown} onGo={onGo} />
      </div>
    </section>
  );
}

function View({ view, onGo }) {
  const project = projects.find((p) => p.slug === view.slug);
  if (view.tab === "home") return <HomePanel />;
  if (view.tab === "works" && project) return <CasePanel project={project} onGo={onGo} />;
  if (view.tab === "works") return <WorksPanel onOpen={(s) => onGo("works", s)} />;
  if (view.tab === "skills") return <SkillsPanel active={view.slug} onGo={onGo} />;
  return <ContactPanel />;
}

function HomePanel() {
  return (
    <div className="panel panel-home">
      <Flip />
      <div className="panel-lead">
        <p className="home-line">
          {home.lines.map((row, i) => (
            <span key={row} className="home-mask">
              <span className="home-row" style={{ "--i": i }}>
                {row}
              </span>
            </span>
          ))}
        </p>
        <p className="panel-note">
          {home.note} <span className="home-path">{home.path}</span>
        </p>
      </div>
    </div>
  );
}

function Flip() {
  const [step, setStep] = useState(0);

  useEffect(() => {
    const id = window.setInterval(() => {
      setStep((n) => n + 1);
    }, 2400);
    return () => window.clearInterval(id);
  }, []);

  return (
    <p className="flip" aria-hidden="true">
      <span
        key={step}
        className={step > 0 ? "is-flip" : undefined}
        onAnimationEnd={(e) => e.currentTarget.classList.remove("is-flip")}
      >
        {ROLES[step % ROLES.length]}
      </span>
    </p>
  );
}

const KIND_MS = 620;

function WorksList({ list, onOpen, onHover, leaving }) {
  return (
    <ol className={leaving ? "is-leave" : undefined} aria-hidden={leaving || undefined}>
      {list.map((p, i) => (
        <li key={p.slug} style={{ "--i": i }}>
          <button
            type="button"
            data-cursor="open"
            tabIndex={leaving ? -1 : undefined}
            onMouseEnter={() => onHover(p.index)}
            onFocus={() => onHover(p.index)}
            onClick={() => onOpen(p.slug)}
          >
            <span className="mono">{p.index}</span>
            <strong>{p.title}</strong>
            <em>{p.year}</em>
          </button>
        </li>
      ))}
    </ol>
  );
}

function WorksPanel({ onOpen }) {
  const [kind, setKind] = useState(kinds[0].id);
  const [leaving, setLeaving] = useState(null);
  const [swapped, setSwapped] = useState(false);
  const [dir, setDir] = useState(1);
  const list = projects.filter((p) => p.kind === kind);
  const [hover, setHover] = useState(list[0].index);

  const pick = (next) => {
    if (next === kind) return;
    const from = kinds.findIndex((k) => k.id === kind);
    const to = kinds.findIndex((k) => k.id === next);
    setDir(to > from ? 1 : -1);
    setSwapped(true);
    setLeaving(kind);
    setKind(next);
    const first = projects.find((p) => p.kind === next);
    if (first) setHover(first.index);
  };

  useEffect(() => {
    if (!leaving) return;
    const t = window.setTimeout(() => setLeaving(null), KIND_MS);
    return () => window.clearTimeout(t);
  }, [leaving]);

  return (
    <div className="panel panel-works">
      <p className="works-num" aria-hidden="true">
        {hover}
      </p>
      <nav className="works-kinds" aria-label="Work type">
        {kinds.map((item) => (
          <button
            key={item.id}
            type="button"
            className={kind === item.id ? "is-on" : ""}
            aria-pressed={kind === item.id}
            onClick={() => pick(item.id)}
          >
            {item.label}
          </button>
        ))}
      </nav>
      <div className={`works-lists ${swapped ? "is-swapped" : "is-first"}`} style={{ "--kind-dir": dir }}>
        {leaving && (
          <WorksList
            list={projects.filter((p) => p.kind === leaving)}
            onOpen={onOpen}
            onHover={setHover}
            leaving
          />
        )}
        <WorksList key={kind} list={list} onOpen={onOpen} onHover={setHover} />
      </div>
    </div>
  );
}

function Rise({ children }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.style.opacity = "1";
      el.style.transform = "none";
      return;
    }

    const root = el.closest(".stage");
    if (!root) return;

    const update = () => {
      const box = el.getBoundingClientRect();
      const view = root.getBoundingClientRect();
      const fold = view.bottom;
      const settle = view.bottom - Math.min(260, view.height * 0.32);
      let p = Math.min(1, Math.max(0, (fold - box.top) / Math.max(fold - settle, 1)));
      const atEnd = root.scrollTop + root.clientHeight >= root.scrollHeight - 2;
      if (atEnd && box.top < fold) p = 1;
      el.style.opacity = String(p);
      el.style.transform = `translate3d(0, ${(1 - p) * 48}px, 0)`;
    };

    update();
    root.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      root.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <div ref={ref} className="rise">
      {children}
    </div>
  );
}

function SkillsPanel({ active, onGo }) {
  return (
    <div className="panel panel-skills">
      {kinds.map((kind, g) => (
        <section key={kind.id} className="skill-group" style={{ "--g": g }}>
          <h2 className="mono">{kind.label}</h2>
          <ul>
            {skills
              .filter((s) => s.kind === kind.id)
              .map((s, i) => (
                <li key={s.id} className={active === s.id ? "is-on" : ""} style={{ "--i": i }}>
                  <span className="home-mask">
                    <span className="home-row">
                      <span className="skill-name">{s.label}</span>
                    </span>
                  </span>
                  <span className="skill-works">
                    {s.works.map((slug, j) => {
                      const p = projects.find((item) => item.slug === slug);
                      if (!p) return null;
                      return (
                        <span key={slug} style={{ "--j": j }}>
                          {j > 0 ? <i aria-hidden="true">·</i> : null}
                          <button type="button" data-cursor="open" onClick={() => onGo("works", slug)}>
                            {p.title}
                          </button>
                        </span>
                      );
                    })}
                  </span>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </div>
  );
}

function CasePanel({ project, onGo }) {
  const used = skillsFor(project.slug);

  return (
    <article className="panel panel-case">
      <button type="button" className="back" onClick={() => onGo("works")}>
        works
      </button>
      <header>
        <p className="mono case-meta">
          {kinds.find((k) => k.id === project.kind)?.label} · {project.year}
        </p>
        <h2>
          <span className="home-mask">
            <span className="home-row">{project.title}</span>
          </span>
        </h2>
        <p className="case-sum">{project.summary}</p>
        {used.length > 0 && (
          <p className="case-skills">
            {used.map((s) => (
              <button key={s.id} type="button" onClick={() => onGo("skills", s.id)}>
                {s.label}
              </button>
            ))}
          </p>
        )}
      </header>
      <Rise>
        <div className="case-visual">
          <Artwork kind={project.slug} />
        </div>
      </Rise>
      <div className="case-copy">
        <Rise>
          <section>
            <h3>Problem</h3>
            <p>{project.problem}</p>
          </section>
        </Rise>
        <Rise>
          <section>
            <h3>Insight</h3>
            <p>{project.insight}</p>
          </section>
        </Rise>
        <Rise>
          <section>
            <h3>Approach</h3>
            <ol>
              {project.approach.map((step, i) => (
                <li key={step}>
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {step}
                </li>
              ))}
            </ol>
          </section>
        </Rise>
        <Rise>
          <section>
            <h3>Result</h3>
            <p>{project.outcome}</p>
          </section>
        </Rise>
      </div>
    </article>
  );
}

function ContactPanel() {
  return (
    <div className="panel panel-contact">
      <a className="mail" href={`mailto:${site.email}`}>
        <span className="home-mask">
          <span className="home-row" style={{ "--i": 0 }}>
            {site.email}
          </span>
        </span>
      </a>
      <p className="panel-note">
        <span className="home-mask">
          <span className="home-row" style={{ "--i": 1 }}>
            {site.location}
          </span>
        </span>
      </p>
      <ul className="socials">
        {site.socials.map((s, i) => (
          <li key={s.label}>
            <span className="home-mask">
              <span className="home-row" style={{ "--i": i + 2 }}>
                <a href={s.href} target="_blank" rel="noreferrer">
                  {s.label}
                </a>
              </span>
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}
