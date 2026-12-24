"use client";

import "./CasesSection.css";
import Link from "next/link";
import { useCallback, useEffect, useRef, useState } from "react";

const CASES = [
  {
    no: "01",
    ind: "Jewellery retail",
    title: "Family-run to process-driven",
    desc: "₹1,200 Cr to ₹4,000 Cr, on a new operating model.",
  },
  {
    no: "02",
    ind: "Logistics & shipping",
    title: "Five-year plan, global freight operator",
    desc: "One roadmap across forwarding, logistics and liner agency.",
  },
  {
    no: "03",
    ind: "HR technology",
    title: "360° growth plan",
    desc: "Vision, growth roadmap and process standardisation.",
  },
  {
    no: "04",
    ind: "Auto components",
    title: "Roadmap to 2030",
    desc: "Long-term plan with CAPEX and product-market strategies.",
  },
  {
    no: "05",
    ind: "AgriTech",
    title: "Testing an IoT-led full-stack model",
    desc: "Market research for an aquaculture start-up.",
  },
  {
    no: "06",
    ind: "FMCG & retail",
    title: "Placement & distribution study",
    desc: "For a leading edible oil brand.",
  },
];

export default function CasesSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(25);

  const updateProgress = useCallback(() => {
    const s = trackRef.current;
    if (!s || !s.scrollWidth) return;
    const pct = Math.min(100, ((s.scrollLeft + s.clientWidth) / s.scrollWidth) * 100);
    setProgress(pct);
  }, []);

  useEffect(() => {
    updateProgress();
    window.addEventListener("resize", updateProgress);
    return () => window.removeEventListener("resize", updateProgress);
  }, [updateProgress]);

  const scrollStep = (dir: number) => {
    const s = trackRef.current;
    if (!s || !s.firstElementChild) return;
    const w = (s.firstElementChild as HTMLElement).offsetWidth;
    s.scrollBy({ left: dir * (w + 12), behavior: "smooth" });
  };

  return (
    <section id="cases" className="csf-section">
      <div className="csf-main">
        <header className="csf-header">
          <div>
            <small>CASE STUDIES</small>
            <h2>
              Selected <em>work.</em>
            </h2>
          </div>
          <p>Client names stay confidential. Swipe or use the arrows.</p>
        </header>

        <nav className="csf-nav" aria-label="Case studies navigation">
          <button
            type="button"
            aria-label="Previous"
            onClick={() => scrollStep(-1)}
          >
            ←
          </button>
          <div className="csf-line" aria-hidden="true">
            <i style={{ width: `${progress}%` }} />
          </div>
          <button
            type="button"
            aria-label="Next"
            onClick={() => scrollStep(1)}
          >
            →
          </button>
        </nav>

        <div
          ref={trackRef}
          className="csf-track"
          onScroll={updateProgress}
        >
          {CASES.map((item) => (
            <Link key={item.no} href="#contact" className="csf-card">
              <div className="csf-body">
                <div className="csf-top">
                  <span className="csf-num">{item.no}</span>
                  <span className="csf-tag">{item.ind}</span>
                </div>
                <h3>{item.title}</h3>
                <p>{item.desc}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
