import { useCallback, useEffect, useState } from "react";
import Cursor from "./components/Cursor.jsx";
import Grain from "./components/Grain.jsx";
import Glow from "./components/Glow.jsx";
import Side from "./components/Side.jsx";
import Stage from "./components/Stage.jsx";
import { site, tabs } from "./content.js";

function tabFromHash() {
  const raw = window.location.hash.replace("#", "");
  const [tab, slug] = raw.split("/");
  if (tabs.some((t) => t.id === tab)) return { tab, slug: slug || null };
  return { tab: "home", slug: null };
}

export default function App() {
  const [{ tab, slug }, setView] = useState(tabFromHash);

  const go = useCallback((nextTab, nextSlug = null) => {
    const hash = nextSlug ? `#${nextTab}/${nextSlug}` : `#${nextTab}`;
    window.history.pushState(null, "", hash);
    setView({ tab: nextTab, slug: nextSlug });
  }, []);

  useEffect(() => {
    document.title = `${site.first} ${site.last}`;
    const onPop = () => setView(tabFromHash());
    window.addEventListener("popstate", onPop);
    window.addEventListener("hashchange", onPop);
    if (!window.location.hash) window.history.replaceState(null, "", "#home");
    return () => {
      window.removeEventListener("popstate", onPop);
      window.removeEventListener("hashchange", onPop);
    };
  }, []);

  return (
    <>
      <a className="skip" href="#stage">
        Skip to content
      </a>
      <Grain />
      <Glow />
      <Cursor />

      <div className="shell">
        <Side tab={tab} onGo={go} />
        <Stage tab={tab} slug={slug} onGo={go} />
      </div>
    </>
  );
}
