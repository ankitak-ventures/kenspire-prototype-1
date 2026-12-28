"use client";

import "./IndustryExpertise.css";
import { useEffect, useRef, useState } from "react";

const DOMAINS = [
  [
    "JWL",
    "Jewellery & precious gems",
    "From family-run houses to process-driven retail chains.",
  ],
  [
    "AUT",
    "Auto components",
    "CAPEX, product-market strategy and roadmaps to 2030.",
  ],
  [
    "APP",
    "Garment & apparel",
    "Margins, working capital and growth for makers and retailers.",
  ],
  [
    "FMC",
    "FMCG & food",
    "Placement, distribution and brands that travel beyond home.",
  ],
  [
    "DUR",
    "Consumer durables",
    "Breaking through growth plateaus with sharper channels.",
  ],
  [
    "BLD",
    "Building products",
    "Cash discipline and structured growth in cyclical markets.",
  ],
  [
    "SHP",
    "Shipping & logistics",
    "Five-year plans across freight, logistics and liner agency.",
  ],
];

export default function IndustryExpertise() {
  const sectionRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const [showSwipeHint, setShowSwipeHint] = useState(false);
  const hasShownHintRef = useRef(false);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const s = sectionRef.current;
    const t = trackRef.current;
    if (!s || !t) return;

    let max = 0;

    const run = () => {
      const top = s.getBoundingClientRect().top;
      const x = -Math.min(max, Math.max(0, -top));
      t.style.transform = `translateX(${x}px)`;
    };

    const size = () => {
      const parent = t.parentElement;
      if (!parent) return;
      max = Math.max(0, t.scrollWidth - parent.clientWidth);
      s.style.height = `${max + window.innerHeight}px`;
      run();
    };

    window.addEventListener("scroll", run, { passive: true });
    window.addEventListener("resize", size);
    size();
    document.fonts?.ready.then(size);

    return () => {
      window.removeEventListener("scroll", run);
      window.removeEventListener("resize", size);
    };
  }, []);

  const triggerSwipeHint = () => {
    if (hasShownHintRef.current) return;
    hasShownHintRef.current = true;
    setShowSwipeHint(true);
    window.setTimeout(() => {
      setShowSwipeHint(false);
      hasShownHintRef.current = false;
    }, 4500);
  };

  return (
    <section
      ref={sectionRef}
      id="industries"
      className="kd-section"
      onPointerDown={(e) => {
        touchStartRef.current = { x: e.clientX, y: e.clientY };
      }}
      onPointerMove={(e) => {
        if (!touchStartRef.current || hasShownHintRef.current) return;
        if (e.pointerType === "mouse" && e.buttons === 0) return;
        const dx = Math.abs(e.clientX - touchStartRef.current.x);
        const dy = Math.abs(e.clientY - touchStartRef.current.y);
        if (dx > 15 && dx > dy) {
          triggerSwipeHint();
        }
      }}
      onTouchStart={(e) => {
        const t = e.touches[0];
        if (t) touchStartRef.current = { x: t.clientX, y: t.clientY };
      }}
      onTouchMove={(e) => {
        if (!touchStartRef.current || hasShownHintRef.current) return;
        const t = e.touches[0];
        if (!t) return;
        const dx = Math.abs(t.clientX - touchStartRef.current.x);
        const dy = Math.abs(t.clientY - touchStartRef.current.y);
        if (dx > 15 && dx > dy) {
          triggerSwipeHint();
        }
      }}
      onTouchEnd={(e) => {
        if (!touchStartRef.current || hasShownHintRef.current) return;
        const t = e.changedTouches[0];
        if (!t) return;
        const dx = Math.abs(t.clientX - touchStartRef.current.x);
        const dy = Math.abs(t.clientY - touchStartRef.current.y);
        if (dx > 15 && dx > dy) {
          triggerSwipeHint();
        }
      }}
      onWheel={(e) => {
        if (hasShownHintRef.current) return;
        if (Math.abs(e.deltaX) > 4 || Math.abs(e.deltaY) > 4) {
          triggerSwipeHint();
        }
      }}
    >
      <div className="kd-pin">
        {showSwipeHint && (
          <div className="kd-swipe-toast" role="status" aria-live="polite">
            <span className="kd-swipe-dot" aria-hidden="true" />
            <span>
              Just like this, Business is unpredictable, scroll down to continue
              reading
            </span>
          </div>
        )}
        <div className="kd-left">
          <p className="kd-eb">Domain Expertise</p>
          <h2>
            <span>Seven</span> <span>domains.</span> <em>Seven</em>{" "}
            <span>playbooks.</span>
          </h2>
          <p className="kd-p">
            We know the margins, the cycles and the politics of each one. Keep
            scrolling →
          </p>
        </div>

        <div className="kd-viewport">
          <div ref={trackRef} className="kd-track">
            {DOMAINS.map((d, i) => (
              <article key={d[0]} className="kd-card">
                <div className="kd-num">
                  <span>0{i + 1}</span>
                  <span>{d[0]}</span>
                </div>
                <div className="kd-watermark" aria-hidden="true">
                  {d[0]}
                </div>
                <h3>{d[1]}</h3>
                <p>{d[2]}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
