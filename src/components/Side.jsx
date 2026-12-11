import { site, tabs } from "../content.js";

export default function Side({ tab, onGo }) {
  return (
    <aside className="side">
      <span className="spine-tick" aria-hidden="true" />

      <div className="side-id">
        <h1>
          <span className="name-first">{letters(site.first)}</span>
          <span className="name-last">{letters(site.last)}</span>
        </h1>
        <p className="side-role">{site.role}</p>
        <p className="side-meta">{site.location}</p>
      </div>

      <nav className="side-nav" aria-label="Sections">
        {tabs.map((item, i) => (
          <span className="home-mask" key={item.id}>
            <button
              type="button"
              className={`home-row${tab === item.id ? " is-on" : ""}`}
              style={{ "--i": i }}
              aria-current={tab === item.id ? "page" : undefined}
              onClick={() => onGo(item.id)}
            >
              {item.label}
            </button>
          </span>
        ))}
      </nav>
    </aside>
  );
}

function letters(word) {
  return word.split("").map((ch, i) => (
    <span key={`${ch}-${i}`} style={{ "--i": i }}>
      {ch}
    </span>
  ));
}
