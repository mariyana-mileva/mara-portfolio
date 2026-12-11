import { useEffect, useRef } from "react";
import { useFinePointer } from "../hooks/usePointer.js";

export default function Cursor() {
  const fine = useFinePointer();
  const dot = useRef(null);
  const ring = useRef(null);
  const label = useRef(null);

  useEffect(() => {
    if (!fine) return;

    const pos = { x: 0, y: 0 };
    const ringPos = { x: 0, y: 0 };
    let hover = false;
    let text = "";
    let raf = 0;

    const onMove = (e) => {
      pos.x = e.clientX;
      pos.y = e.clientY;
      const t = e.target.closest("[data-cursor]");
      hover = Boolean(t || e.target.closest("a, button, .skill-name"));
      text = t?.getAttribute("data-cursor") || "";
    };

    const loop = () => {
      ringPos.x += (pos.x - ringPos.x) * 0.18;
      ringPos.y += (pos.y - ringPos.y) * 0.18;

      if (dot.current) {
        dot.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
      }
      if (ring.current) {
        ring.current.style.transform = `translate(${ringPos.x}px, ${ringPos.y}px)`;
        ring.current.classList.toggle("is-hover", hover);
      }
      if (label.current) {
        label.current.textContent = text;
        label.current.style.transform = `translate(${pos.x}px, ${pos.y}px)`;
        label.current.classList.toggle("is-on", Boolean(text));
      }
      raf = requestAnimationFrame(loop);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    raf = requestAnimationFrame(loop);
    document.documentElement.classList.add("has-cursor");

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("pointermove", onMove);
      document.documentElement.classList.remove("has-cursor");
    };
  }, [fine]);

  if (!fine) return null;

  return (
    <>
      <div ref={dot} className="cursor-dot" />
      <div ref={ring} className="cursor-ring" />
      <div ref={label} className="cursor-label" />
    </>
  );
}
