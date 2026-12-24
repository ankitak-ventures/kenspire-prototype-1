"use client";

import "./IndustryExpertise.css";
import { useEffect, useRef } from "react";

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

  return (
    <section ref={sectionRef} id="industries" className="kd-section">
      <div className="kd-pin">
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
