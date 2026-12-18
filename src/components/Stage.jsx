import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { contact, home, kinds, projects, site, skills, skillsFor } from "../content.js";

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
  const available = kinds.filter((item) => projects.some((p) => p.kind === item.id));
  const [kind, setKind] = useState(available[0].id);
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
      {available.length > 1 && (
        <nav className="works-kinds" aria-label="Work type">
          {available.map((item) => (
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
      )}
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

const PHASES = [
  { id: "overview", label: "Overview" },
  { id: "challenge", label: "The challenge" },
  { id: "process", label: "The process" },
  { id: "design", label: "Behind the design" },
  { id: "outcome", label: "The outcome" },
  { id: "contribution", label: "My contribution" },
];

function CasePhase({ project, phase }) {
  if (phase === "overview") {
    return (
      <section className="case-phase">
        {project.overview.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </section>
    );
  }

  if (phase === "challenge") {
    return (
      <section className="case-phase">
        <p>{project.challenge}</p>
        <p>Three things were particularly important:</p>
        <ul className="case-list">
          {project.points.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
      </section>
    );
  }

  if (phase === "process") {
    const section = PHASES.findIndex((item) => item.id === phase) + 1;
    return (
      <section className="case-phase">
        <ol>
          {project.process.map((step, i) => (
            <li key={step.title}>
              <span className="mono">{section}.{i + 1}</span>
              <div>
                <strong>{step.title}</strong>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>
    );
  }

  if (phase === "design") {
    return (
      <section className="case-phase">
        <div className="case-points">
          {project.behind.map((item) => (
            <div key={item.title}>
              <strong>{item.title}</strong>
              <p>{item.text}</p>
            </div>
          ))}
        </div>
      </section>
    );
  }

  if (phase === "outcome") {
    return (
      <section className="case-phase">
        <p>{project.outcome}</p>
        {project.note && <p>{project.note}</p>}
        {project.images?.length > 0 && (
          <div className="case-visual">
            {project.images.map((shot) => (
              <figure key={shot.src}>
                <img src={shot.src} alt={shot.alt} />
                <figcaption>{shot.label}</figcaption>
              </figure>
            ))}
          </div>
        )}
      </section>
    );
  }

  return (
    <section className="case-phase">
      <ul className="case-parts">
        {project.parts.map((part) => (
          <li key={part}>{part}</li>
        ))}
      </ul>
    </section>
  );
}

function CasePanel({ project, onGo }) {
  const used = skillsFor(project.slug);
  const [phase, setPhase] = useState(PHASES[0].id);
  const pinRef = useRef(null);
  const topRef = useRef(null);
  const midRef = useRef(null);
  const flowPhase = useRef(null);
  const ignoreScroll = useRef(false);

  useLayoutEffect(() => {
    const root = document.getElementById("stage");
    const pin = pinRef.current;
    const top = topRef.current;
    const mid = midRef.current;
    const skills = pin?.querySelector(".case-skillline");
    if (!root || !pin || !top || !mid) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let topFull = 0;
    let midFull = 0;
    let full = 0;
    let consumed = 0;
    let lock = false;

    const natural = (el) => {
      const prevDisplay = el.style.display;
      if (getComputedStyle(el).display === "none") el.style.display = "block";
      const prev = el.style.height;
      el.style.height = "auto";
      const inner = el.firstElementChild;
      const h = inner
        ? Math.ceil(inner.getBoundingClientRect().bottom - el.getBoundingClientRect().top)
        : el.offsetHeight;
      el.style.height = prev;
      el.style.display = prevDisplay;
      return h;
    };

    const measure = () => {
      const t = natural(top);
      const m = natural(mid);
      if (t + m === 0) return;
      const next = t + m;
      if (full > 0 && Math.abs(next - full) > 1) consumed = Math.min(next, (consumed / full) * next);
      topFull = t;
      midFull = m;
      full = next;
    };

    const apply = () => {
      const p = full === 0 ? 0 : Math.min(1, consumed / full);
      top.style.height = `${topFull * (1 - p)}px`;
      mid.style.height = `${midFull * (1 - p)}px`;
      const fade = String(Math.max(0, 1 - p * 1.35));
      top.style.opacity = fade;
      mid.style.opacity = fade;
      if (skills) skills.style.marginTop = `${0.35 + p * 1.4}rem`;
      pin.style.paddingBottom = `${0.7 + p * 1.05}rem`;
    };

    // Fold the header with the gesture, then let any leftover delta scroll the page.
    const absorb = (dy) => {
      if (dy > 0 && consumed < full - 0.5) {
        const room = full - consumed;
        const used = Math.min(room, dy);
        consumed += used;
        apply();
        return dy - used;
      }
      if (dy < 0 && root.scrollTop <= 0 && consumed > 0) {
        const used = Math.max(dy, -consumed);
        consumed += used;
        apply();
        return dy - used;
      }
      return dy;
    };

    measure();
    apply();

    const onWheel = (event) => {
      let dy = event.deltaY;
      if (event.deltaMode === 1) dy *= 16;
      else if (event.deltaMode === 2) dy *= root.clientHeight;
      const rest = absorb(dy);
      if (rest === dy) return;
      event.preventDefault();
      if (rest > 0.5) root.scrollTop += rest;
    };

    let touchY = 0;
    const onTouchStart = (event) => {
      touchY = event.touches[0]?.clientY ?? 0;
    };
    const onTouchMove = (event) => {
      const y = event.touches[0]?.clientY ?? touchY;
      const dy = touchY - y;
      touchY = y;
      const rest = absorb(dy);
      if (rest === dy) return;
      event.preventDefault();
      if (rest > 0.5) root.scrollTop += rest;
    };

    const onScroll = () => {
      if (ignoreScroll.current || lock || consumed >= full - 0.5 || root.scrollTop <= 0) return;
      consumed = Math.min(full, consumed + root.scrollTop);
      lock = true;
      root.scrollTop = 0;
      lock = false;
      apply();
    };

    let width = root.clientWidth;
    let frame = 0;
    const onResize = () => {
      if (!root.isConnected) return;
      const ratio = full === 0 ? 0 : consumed / full;
      measure();
      consumed = ratio * full;
      apply();
    };

    root.addEventListener("wheel", onWheel, { passive: false });
    root.addEventListener("touchstart", onTouchStart, { passive: true });
    root.addEventListener("touchmove", onTouchMove, { passive: false });
    root.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);
    const watch = new ResizeObserver(() => {
      const nextWidth = root.clientWidth;
      const hidden = getComputedStyle(top).display === "none";
      const clipped = !hidden && (top.scrollHeight > top.clientHeight + 1 || mid.scrollHeight > mid.clientHeight + 1);
      const contentH = hidden
        ? full
        : (top.firstElementChild?.offsetHeight || 0) + (mid.firstElementChild?.offsetHeight || 0);
      if (!clipped && nextWidth === width && Math.abs(contentH - full) < 2) return;
      width = nextWidth;
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(onResize);
    });
    watch.observe(root);
    if (top.firstElementChild) watch.observe(top.firstElementChild);
    if (mid.firstElementChild) watch.observe(mid.firstElementChild);
    document.fonts?.ready?.then(() => {
      if (root.isConnected) onResize();
    });
    frame = requestAnimationFrame(() => requestAnimationFrame(onResize));
    return () => {
      root.removeEventListener("wheel", onWheel);
      root.removeEventListener("touchstart", onTouchStart);
      root.removeEventListener("touchmove", onTouchMove);
      root.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      cancelAnimationFrame(frame);
      watch.disconnect();
      top.style.height = "";
      mid.style.height = "";
      top.style.opacity = "";
      mid.style.opacity = "";
      if (skills) skills.style.marginTop = "";
      pin.style.paddingBottom = "";
    };
  }, [project.slug]);

  useLayoutEffect(() => {
    const root = document.getElementById("stage");
    const panel = pinRef.current?.parentElement;
    if (!root || !panel) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const sel = [
      ".back",
      ".case-meta",
      "h2 .home-row",
      ".case-sum",
      ".case-facts > div",
      ".case-skillline",
      ".case-sections > li > h3 > button",
      ".case-phase > p",
      ".case-phase li",
      ".case-points > div",
      ".case-visual figure",
    ].join(", ");
    const flowSel = ".case-skillline, .case-phase > p, .case-phase li, .case-points > div, .case-visual figure";
    const step = 0.07;

    const closed = (el) => {
      const reveal = el.closest(".case-reveal");
      return !!reveal && !reveal.closest(".case-sections > li")?.classList.contains("is-open");
    };

    const place = (el) => {
      const box = el.getBoundingClientRect();
      const raw = getComputedStyle(el).transform;
      const shift = !raw || raw === "none" ? 0 : new DOMMatrix(raw).m42;
      const top = box.top - shift;
      return { top, bottom: top + el.offsetHeight };
    };

    const io = new IntersectionObserver(
      (entries) => {
        const hit = entries.filter((entry) => entry.isIntersecting).map((entry) => entry.target);
        hit.sort((a, b) => (a === b ? 0 : a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1));
        hit.forEach((el, i) => {
          el.style.setProperty("--flow", `${i * step}s`);
          el.classList.add("is-shown");
          io.unobserve(el);
        });
      },
      { root, rootMargin: "0px 0px -8% 0px", threshold: 0.16 }
    );

    const innerSel = ".case-sections > li.is-open .case-phase > p, .case-sections > li.is-open .case-phase li, .case-sections > li.is-open .case-points > div, .case-sections > li.is-open .case-visual figure";
    const opening = flowPhase.current !== null && phase && flowPhase.current !== phase;
    flowPhase.current = phase;
    const held = opening ? [...panel.querySelectorAll(innerSel)] : [];
    held.forEach((el) => {
      el.classList.remove("is-flow", "is-shown");
      el.classList.add("enter");
      el.style.removeProperty("--flow");
      el.dataset.hold = "1";
    });
    if (opening) {
      const button = panel.querySelector(".case-sections > li.is-open > h3 > button");
      if (button?.classList.contains("enter")) {
        button.style.setProperty("--flow", "0s");
        button.classList.remove("enter");
        button.classList.add("is-shown");
      }
    }

    const scan = () => {
      const view = root.getBoundingClientRect();
      const ready = [];
      panel.querySelectorAll(sel).forEach((el) => {
        if (closed(el) || el.dataset.hold) return;
        if (el.classList.contains("enter")) {
          io.observe(el);
          return;
        }
        if (el.classList.contains("is-flow") || el.classList.contains("is-shown")) return;
        if (el.style.getPropertyValue("--flow")) return;
        const box = place(el);
        if (box.bottom - box.top < 2) return;
        const inFrame = box.top < view.bottom - 12 && box.bottom > view.top + 8;
        if (inFrame) ready.push(el);
        else {
          el.classList.add("enter");
          io.observe(el);
        }
      });
      const base = panel.closest(".slot-card")?.classList.contains("is-spun") ? 0.34 : 0.04;
      ready.forEach((el, i) => {
        el.style.setProperty("--flow", `${base + i * step}s`);
        io.unobserve(el);
        if (el.matches(flowSel)) el.classList.add("is-flow");
      });
    };

    let frame = 0;
    if (opening) {
      frame = requestAnimationFrame(() => {
        frame = requestAnimationFrame(() => {
          if (!panel.isConnected) return;
          const view = root.getBoundingClientRect();
          const shown = held.filter((el) => {
            const box = place(el);
            return box.bottom - box.top >= 2 && box.top < view.bottom - 12 && box.bottom > view.top + 8;
          });
          shown.forEach((el, i) => {
            el.style.setProperty("--flow", `${0.08 + i * step}s`);
            el.classList.remove("enter");
            delete el.dataset.hold;
            io.unobserve(el);
            el.classList.add("is-flow");
          });
          held.forEach((el) => {
            if (el.classList.contains("is-flow")) return;
            delete el.dataset.hold;
            el.classList.add("enter");
            io.observe(el);
          });
        });
      });
    }

    scan();
    const watch = new ResizeObserver(scan);
    watch.observe(panel);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      watch.disconnect();
    };
  }, [phase, project.slug]);

  const pick = (id) => {
    const next = phase === id ? null : id;
    setPhase(next);
    if (!next) return;
    const root = document.getElementById("stage");
    const row = document.getElementById(`case-${id}`);
    if (!root || !row) return;
    const pin = root.querySelector(".case-pin");
    const offset = (pin?.getBoundingClientRect().height || 0) + 8;
    const top = row.getBoundingClientRect().top - root.getBoundingClientRect().top;
    if (top >= offset - 4 && top < root.clientHeight - 48) return;
    ignoreScroll.current = true;
    root.scrollTo({ top: Math.max(0, root.scrollTop + top - offset), behavior: "auto" });
    requestAnimationFrame(() => {
      requestAnimationFrame(() => {
        ignoreScroll.current = false;
      });
    });
  };

  return (
    <article className="panel panel-case">
      <div className="case-pin" ref={pinRef}>
        <button type="button" className="back" onClick={() => onGo("works")}>
          works
        </button>
        <div className="case-shrink" ref={topRef}>
          <div>
            <p className="mono case-meta">
              {project.kicker || kinds.find((k) => k.id === project.kind)?.label} — {project.year}
            </p>
          </div>
        </div>
        <h2>
          <span className="home-mask">
            <span className="home-row">{project.title}</span>
          </span>
        </h2>
        <div className="case-shrink" ref={midRef}>
          <div>
            <p className="case-sum">{project.summary}</p>
            <dl className="case-facts">
              <div>
                <dt>Role</dt>
                <dd>{project.role}</dd>
              </div>
              {project.client && (
                <div>
                  <dt>Client</dt>
                  <dd>{project.client}</dd>
                </div>
              )}
            </dl>
          </div>
        </div>
        {used.length > 0 && (
          <div className="case-skillline">
            <span className="case-pin-label">Skills</span>
            <p className="case-skills">
              {used.map((s) => (
                <span key={s.id}>{s.label}</span>
              ))}
            </p>
          </div>
        )}
      </div>
      <ol className="case-sections">
        {PHASES.map((item, i) => {
          const open = phase === item.id;
          return (
            <li key={item.id} id={`case-${item.id}`} className={open ? "is-open" : ""} style={{ "--i": i }}>
              <h3>
                <button
                  type="button"
                  className={open ? "is-on" : ""}
                  aria-expanded={open}
                  onClick={() => pick(item.id)}
                >
                  <span className="mono">{String(i + 1).padStart(2, "0")}</span>
                  {item.label}
                </button>
              </h3>
              <div className="case-reveal" inert={open ? undefined : true}>
                <div className="case-reveal-clip">
                  <div className="case-copy">
                    <CasePhase project={project} phase={item.id} />
                  </div>
                </div>
              </div>
            </li>
          );
        })}
      </ol>
    </article>
  );
}

function ContactPanel() {
  return (
    <div className="panel panel-contact">
      <div className="panel-lead">
        <p className="home-line">
          <span className="home-mask">
            <span className="home-row" style={{ "--i": 0 }}>
              {contact.line}
            </span>
          </span>
        </p>
        <a className="mail" href={`mailto:${site.email}`} aria-label={`Email ${site.email}`}>
          <span className="home-mask">
            <span className="home-row" style={{ "--i": 1 }}>
              {contact.write}
            </span>
          </span>
        </a>
        <p className="contact-links">
          {site.socials.map((s, i) => (
            <span key={s.label}>
              {i > 0 ? <i aria-hidden="true">·</i> : null}
              <a href={s.href} target="_blank" rel="noreferrer">
                {s.label}
              </a>
            </span>
          ))}
        </p>
      </div>
    </div>
  );
}
